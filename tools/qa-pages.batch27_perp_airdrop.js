#!/usr/bin/env node
/* =====================================================================
   Batch 27 (staged 2026-12-21): one hundred crypto answers — perpetual
   futures, funding, margin and liquidation; airdrops, points farming and
   sybil filters; and stablecoins (USDC/USDT/USDe/PYUSD depegs and chain
   standards). Wired into qa-pages.data.js (1000 -> 1100).

   Slugs use three prefixes crypto-futures-*, crypto-airdrop-* and
   crypto-stable-*, disjoint from the earlier batches.
   Schema matches tools/qa-pages.batch24_cex_sec.js.
   ===================================================================== */
"use strict";

module.exports = [
  {
    slug: "crypto-futures-funding-rate-formula-premium-index",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Funding Rate",
    question: "How is the funding rate on a perpetual futures contract calculated?",
    shortQ: "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small interest-rate component, then clamped: Binance-style venues compute F = premium + clamp(interest − premium, −0.05%, +0.05%) for an 8-hour interval, while venues such as Hyperliquid and dYdX sample the premium every few seconds or minutes and charge the scaled rate hourly.",
    title: "How Perpetual Futures Funding Rate Is Calculated | AutoCat",
    desc: "Perpetual funding is the premium index plus a clamped interest-rate spread, settled on a fixed schedule. The formula, the inputs and a worked example.",
    keywords: "funding rate formula, perpetual futures funding rate, premium index funding, binance funding rate formula, clamp interest rate, hyperliquid funding formula, dydx funding rate",
    lede: "A perpetual futures contract has no delivery date, so nothing mechanically pulls its price back to spot. The funding rate is the substitute: a recurring transfer between longs and shorts sized by how far the contract trades from the underlying spot index. The rate is not set by hand. It is computed from an index of executable order-book prices, adjusted by an interest-rate term and bounded by a clamp, and the result is paid on a published schedule.",
    short: [
      {
        b: "Premium index is the core input.",
        t: "The premium compares the perpetual's impact bid and impact ask prices with the spot index price: when the perp trades above spot the premium is positive, and when it trades below spot the premium is negative."
      },
      {
        b: "A clamp caps the interest adjustment.",
        t: "Venues add a fixed interest component — 0.03% per day on Binance, 0.01% per 8 hours on Hyperliquid — but clamp the gap between interest and premium to ±0.05%, so a large premium dominates and a flat market still has a small baseline rate."
      },
      {
        b: "The schedule decides how often it is paid.",
        t: "Binance settles most USDⓈ-M pairs every 8 hours at 00:00, 08:00 and 16:00 UTC, while Hyperliquid and dYdX compute a rate scaled to 8 hours and charge the hourly fraction at the start of every hour."
      }
    ],
    blocks: [
      {
        h: "The funding formula term by term",
        p: [
          "Exchanges publish the exact formula in their help pages, and they are close variants of one design. Binance computes a premium index from the impact bid and ask prices — the average fill you would get on an order of fixed notional — rather than from the last trade, so a single thin print cannot move funding. The interest rate is a small constant and the difference between interest and premium is clamped to a narrow band before being added to the premium.",
          "Hyperliquid samples the same premium every 5 seconds, averages it over the hour, and pays one eighth of the resulting 8-hour rate each hour. dYdX samples its order book roughly once a minute, takes a 60-minute average, divides the premium by 8 and adds an interest component that is zero for cross markets by default. The sign convention is the same everywhere: a positive rate means longs pay shorts."
        ],
        table: {
          head: [
            "Term",
            "What it measures",
            "Typical source"
          ],
          rows: [
            [
              "Premium index (P)",
              "How far the perp's impact prices sit from the spot index",
              "Order book impact bid/ask versus the spot index price"
            ],
            [
              "Interest rate (I)",
              "A fixed baseline reflecting borrowing USD versus spot crypto",
              "0.03% per day on Binance; 0.01% per 8 hours on Hyperliquid; often 0 on dYdX cross markets"
            ],
            [
              "Clamp",
              "Limits the interest adjustment to ±0.05% per interval",
              "Fixed in the contract's funding formula"
            ],
            [
              "Funding rate (F)",
              "P + clamp(I − P, −0.05%, +0.05%) over an 8-hour interval",
              "Recomputed continuously, published as a predicted rate"
            ],
            [
              "Settlement schedule",
              "When the rate is charged and for how much",
              "Every 8 hours on most Binance pairs; hourly at one eighth on Hyperliquid and dYdX"
            ],
            [
              "Rate cap",
              "A ceiling on how extreme one payment can get",
              "Per-pair on exchanges; 0.5% per hour on Hyperliquid"
            ]
          ]
        }
      },
      {
        h: "A worked example on a BTC perpetual",
        p: [
          "Suppose the spot index is 60,000 USDT and the impact bid on the perpetual is 60,300 USDT while the impact ask is also above spot. The positive premium is about 0.5%. With Binance's 0.03% per day interest and an 8-hour interval, I is 0.01%, so I − P is about −0.49%, far below the −0.05% clamp. The clamp bottoms out at −0.05% and the funding rate is 0.5% − 0.05% = 0.45% — still large, and the clamp only stops the interest term from pulling the rate far away from the premium.",
          "On a position of 0.1 BTC at the mark price of roughly 60,000 USDT, the notional is 6,000 USDT and a 0.45% funding rate means the long pays about 27 USDT at that settlement. Hyperliquid would take the premium average over the hour, divide the same 8-hour figure by 8, and charge roughly one eighth of it every hour."
        ],
        code: {
          lines: [
            "# generic perpetual funding rate (Binance-style, 8h interval)",
            "P = premium_index              # from impact bid/ask vs spot index",
            "I = 0.0003 / 3                 # 0.03% per day / 3 intervals = 0.01%",
            "F = P + clamp(I - P, -0.0005, 0.0005)",
            "",
            "# example: spot 60,000 ; impact bid 60,300 -> P = 0.005",
            "I - P = 0.0001 - 0.005 = -0.0049  -> clamp to -0.0005",
            "F = 0.005 - 0.0005 = 0.0045  (0.45% for the 8h interval)",
            "",
            "# payment on 0.1 BTC at mark 60,000 = 6,000 USDT notional:",
            "payment = 6,000 * 0.0045 = 27 USDT   # long pays if F > 0",
            "",
            "# Hyperliquid: hourly payment = position_size * oracle_price * (F / 8)"
          ]
        }
      },
      {
        h: "Where to read the predicted rate before it settles",
        p: [
          "The contract page on every venue shows a predicted funding rate and a countdown to the next settlement. The predicted figure is recalculated as the order book moves, so it can change substantially in the final minutes before the timestamp. Historical rates are published as a chart or a downloadable CSV, which is the right place to check how much a multi-day position has actually cost or earned.",
          "Do not confuse the funding rate with the trading fee. Opening and closing pay the maker or taker commission; funding is a separate line exchanged with the other side of the market. On Hyperliquid the payment is converted to notional with the oracle price rather than the mark price, which is a subtle difference worth remembering when you compare venues."
        ],
        ul: [
          "<b>Check the sign first.</b> Positive means longs pay shorts; negative means shorts pay longs.",
          "<b>Watch the countdown.</b> Funding applies to positions open at the settlement timestamp, not to trades made during the interval.",
          "<b>Use the notional, not the margin.</b> The payment is size × price × rate; leverage only changes how much margin backs that notional.",
          "<b>Compare schedules.</b> An 8-hour rate of 0.05% is not the same daily cost as a 0.01% hourly rate — multiply each by its daily count."
        ],
        warn: "A large positive funding rate on a small-cap pair can wipe out a leveraged long in a few settlements even if the price barely moves. Check the rate history over several days before holding a position through multiple funding timestamps."
      }
    ],
    faq: [
      {
        q: "What is the formula for the funding rate on Binance futures?",
        a: "Binance uses Funding Rate = Premium Index + clamp(Interest Rate − Premium Index, −0.05%, +0.05%), where the interest rate is 0.03% per day and the premium comes from the impact bid and ask prices compared with the spot index. Most pairs settle every 8 hours."
      },
      {
        q: "Why is the funding rate different on Hyperliquid and dYdX?",
        a: "Both scale the premium to an 8-hour rate and then charge it hourly — Hyperliquid pays one eighth of the 8-hour rate each hour after averaging the premium sampled every 5 seconds, and dYdX takes a 60-minute premium average divided by 8 plus an interest component."
      },
      {
        q: "Does leverage change how much funding I pay?",
        a: "No. The payment is position size times price times funding rate, based on notional value. Higher leverage reduces the margin required for the same notional but does not reduce the funding payment."
      },
      {
        q: "Is the predicted funding rate the rate I will pay?",
        a: "The predicted rate is recalculated as the order book changes and can move until the settlement timestamp. The rate printed at the settlement time is the one applied to positions that are open then."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-funding-rate-who-pays-whom.html",
        t: "Who pays whom when funding is positive",
        d: "The sign convention and how to read a funding line in your PnL."
      },
      {
        h: "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        t: "Hyperliquid hourly funding rate",
        d: "How a perp DEX samples premium every five seconds and pays hourly."
      },
      {
        h: "/qa/crypto-futures-funding-rate-cap-clamp-why.html",
        t: "Why the funding rate hits its cap",
        d: "What the clamp and per-pair cap mean when the rate pins at the ceiling."
      }
    ]
  },
  {
    slug: "crypto-futures-funding-rate-who-pays-whom",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Funding Rate",
    question: "When the funding rate is positive, who pays whom on a perpetual futures position?",
    shortQ: "When the funding rate is positive, holders of long positions pay holders of short positions; when it is negative, shorts pay longs. The payment is calculated on the notional value of the position at the settlement timestamp (size × price × rate) and is transferred peer-to-peer, not kept by the exchange.",
    title: "Positive Funding Rate: Who Pays Whom on Perps | AutoCat",
    desc: "A positive funding rate means longs pay shorts and a negative rate means shorts pay longs. See how the payment is sized and when it is charged.",
    keywords: "positive funding rate who pays, funding rate long pays short, negative funding rate short pays long, perpetual funding payment, funding fee direction, perp funding sign",
    lede: "The sign of the funding rate decides which side of the market receives money. It is a common source of confusion because the label on the position screen shows a rate, not a direction: a positive number is a cost to longs and income to shorts, and a negative number is the other way round. Only positions open at the settlement timestamp are charged, and the amount is based on the notional value of the position.",
    short: [
      {
        b: "Positive rate: longs pay shorts.",
        t: "When the perpetual trades above the spot index the rate is positive, so long positions are charged and short positions are credited at the next settlement."
      },
      {
        b: "Negative rate: shorts pay longs.",
        t: "When the perpetual trades below spot the rate turns negative, and the payment moves from short positions to long positions."
      },
      {
        b: "The payment uses notional, not margin.",
        t: "The amount is position size times price times the funding rate at settlement, so a 10x leveraged position pays the same funding as an unleveraged position of the same size."
      }
    ],
    blocks: [
      {
        h: "Direction of the payment at a glance",
        p: [
          "Every venue uses the same convention: the funding rate describes the payment from longs to shorts. A positive rate is a premium on the perpetual, so holding a long costs you and holding a short pays you. A negative rate is a discount on the perpetual, so holding a short costs you and holding a long pays you.",
          "The payment is made between traders, not to the exchange. The venue only calculates and transfers it. That is why the total paid by one side equals the total received by the other side, less any rounding, and why funding does not appear as revenue for the exchange."
        ],
        table: {
          head: [
            "Funding rate",
            "Your position",
            "What happens at settlement"
          ],
          rows: [
            [
              "Positive (e.g. +0.01%)",
              "Long",
              "You pay funding; the amount is subtracted from your wallet balance"
            ],
            [
              "Positive",
              "Short",
              "You receive funding; the amount is added to your wallet balance"
            ],
            [
              "Negative (e.g. −0.01%)",
              "Long",
              "You receive funding from shorts"
            ],
            [
              "Negative",
              "Short",
              "You pay funding to longs"
            ],
            [
              "Zero or no position at the timestamp",
              "Either",
              "No funding payment for that interval"
            ]
          ]
        }
      },
      {
        h: "Sizing the payment before the timestamp",
        p: [
          "Multiply the position notional by the funding rate to estimate one payment. On a 2,000 USDT notional long at a 0.01% rate, the long pays about 0.2 USDT; at a 0.1% rate the same position pays 2 USDT. The rate on the contract page is the predicted rate for the next timestamp and can move until settlement.",
          "Only positions open at the timestamp are charged. Opening after the timestamp means you skip that payment; closing before it means you avoid it. But closing and reopening costs spread and trading fees, which on most pairs exceed one ordinary funding cycle — do the arithmetic before trying to dodge a timestamp."
        ],
        code: {
          lines: [
            "# funding payment estimate:",
            "notional = quantity * mark_price          # or oracle price on Hyperliquid",
            "payment  = notional * funding_rate",
            "",
            "# sign rule:",
            "#   rate > 0  -> long pays short",
            "#   rate < 0  -> short pays long",
            "",
            "# example: long 0.5 ETH at 3,000 USDT -> notional 1,500 USDT",
            "# rate +0.02% -> payment = 1,500 * 0.0002 = 0.30 USDT paid",
            "# rate -0.02% -> payment = 0.30 USDT received",
            "",
            "# check your history: Futures -> Transaction History -> Funding Fee"
          ]
        }
      },
      {
        h: "Why a position can pay funding even when PnL is flat",
        p: [
          "Funding is a separate cash flow from price movement. A trader who is long a perp at a price that has not moved can still see the position value fall by the sum of positive funding payments, because the payments come out of the margin balance. In volatile markets with crowded positioning, rates of 0.05% to 0.1% per 8 hours are common on large-cap pairs and much larger on small caps.",
          "If the funding charge exceeds the available margin, the exchange deducts it from the position's remaining balance and reduces the liquidation buffer. On isolated positions a persistently negative funding drain can bring the liquidation price closer simply by lowering equity."
        ],
        ul: [
          "<b>Read the sign correctly.</b> Positive funding benefits shorts and costs longs.",
          "<b>Time the settlement.</b> A position opened after the timestamp avoids that interval's payment.",
          "<b>Count the daily cost.</b> An 8-hour rate applies three times a day; an hourly rate applies 24 times a day.",
          "<b>Watch small-cap perps.</b> Thin order books produce large premiums and large funding rates in both directions."
        ],
        warn: "Holding a leveraged position through several high positive funding settlements can cost more than the move you expect to capture. Funding is deducted from your margin, so it can trigger liquidation even if the mark price is unchanged."
      }
    ],
    faq: [
      {
        q: "If the funding rate is positive, who pays?",
        a: "Long positions pay short positions. A positive funding rate means the perpetual is trading at a premium to spot, so longs are charged and shorts are credited at settlement."
      },
      {
        q: "What if the funding rate is negative?",
        a: "Short positions pay long positions. A negative rate means the perpetual trades below spot, so holding a short costs funding and holding a long receives it."
      },
      {
        q: "Does the exchange keep the funding fee?",
        a: "No. Funding is transferred between traders on opposite sides of the market. The exchange only calculates the payments; its own revenue comes from trading and liquidation fees."
      },
      {
        q: "Is funding charged on the margin or the position size?",
        a: "On the position's notional value — size times price — at the settlement timestamp. Leverage changes the margin you post, not the funding payment."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        t: "How the funding rate is calculated",
        d: "The premium index, interest component and clamp behind the rate."
      },
      {
        h: "/qa/crypto-futures-funding-rate-cap-clamp-why.html",
        t: "Funding rate caps explained",
        d: "What happens when the rate reaches its ceiling or floor."
      },
      {
        h: "/qa/crypto-futures-realized-vs-unrealized-pnl-average-cost.html",
        t: "Realized vs unrealized PnL",
        d: "How funding payments sit beside price PnL on your statement."
      }
    ]
  },
  {
    slug: "crypto-futures-funding-rate-cap-clamp-why",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Funding Rate",
    question: "Why did the funding rate hit its cap or multiply on my perpetual position?",
    shortQ: "Funding rates are bounded: the interest adjustment is clamped to ±0.05% and each contract has a maximum rate, so in a one-sided market the printed rate pins at the cap or floor instead of going higher. Some venues also shorten the funding interval or apply a multiplier when the rate stays pinned, which is why the same pair can suddenly charge more often.",
    title: "Why Funding Rate Hits Its Cap or Clamp Limit | AutoCat",
    desc: "When a perp's premium stays one-sided, the funding rate pins at its cap or floor and some venues change the interval. What the clamp and cap mean for your position.",
    keywords: "funding rate cap, funding rate clamp, binance funding rate limit, funding rate 0.75%, funding rate multiplier, funding interval change, funding rate floor",
    lede: "A trader looking at a violently one-sided market often expects the funding rate to keep rising with the premium, and then sees it print the same number as the hour before — the cap. Funding formulas are built with two limits: a narrow clamp around the interest-rate term, and a per-contract maximum rate that prevents a single settlement from transferring an extreme amount between traders. Venues also have rules that can change how often the rate is applied when it stays at the limit.",
    short: [
      {
        b: "The clamp limits the interest term, not the premium.",
        t: "The ±0.05% clamp only bounds the difference between the interest rate and the premium; a large premium itself is passed through to the funding rate until the contract's overall cap is reached."
      },
      {
        b: "The contract cap bounds the whole rate.",
        t: "Each exchange sets a maximum and minimum funding rate per pair — for example around ±0.75% per interval on many Binance USDⓈ-M contracts and 0.5% per hour on Hyperliquid — so the rate prints flat at the ceiling during extreme moves."
      },
      {
        b: "Intervals and multipliers can change.",
        t: "Some venues shorten the funding interval or apply a funding rate multiplier on volatile pairs when the rate stays capped, so the same premium is charged more frequently until positioning balances."
      }
    ],
    blocks: [
      {
        h: "Two different limits: clamp and cap",
        p: [
          "It helps to separate the two limits because traders often confuse them. The clamp in the formula bounds only the adjustment term: F = P + clamp(I − P, −0.05%, +0.05%). If the premium P is 1%, the clamp contributes at most −0.05%, so F is 0.95% — the clamp did not stop a high rate. The cap is a separate ceiling on F itself, set per contract in the exchange's risk parameters.",
          "When the premium is large enough that the unclamped formula would exceed the cap, the exchange publishes the cap as the predicted rate. On Binance, USDⓈ-M perpetuals commonly carry a ±0.75% cap per 8-hour interval, though it differs by pair and can be adjusted. Hyperliquid caps funding at 0.5% per hour and applies the same cap and hourly interval to every native perp."
        ],
        table: {
          head: [
            "What you see",
            "Which limit applied",
            "What it means"
          ],
          rows: [
            [
              "Rate stops moving at the same large number",
              "Contract cap or floor reached",
              "The premium is larger than the cap allows; positioning is very one-sided"
            ],
            [
              "Rate changes slightly while premium is huge",
              "Clamp on the interest adjustment",
              "The clamp keeps the interest term within ±0.05% of the premium"
            ],
            [
              "Funding now charges every 4 hours or 1 hour instead of 8",
              "Venue shortened the interval",
              "Some exchanges shorten intervals on volatile contracts to pull the perp back faster"
            ],
            [
              "Rate is capped and the next payment is larger than expected",
              "Shorter interval or multiplier",
              "Read the contract's funding info page for the current interval and cap"
            ],
            [
              "Rate is exactly zero on a quiet pair",
              "Interest and premium cancel or zero-baseline",
              "No payment moves between longs and shorts"
            ]
          ]
        }
      },
      {
        h: "Why a cap exists and what it signals",
        p: [
          "The cap protects both sides from a single catastrophic transfer. Without a ceiling, a manipulated or illiquid order book could push the premium to several percent and move a year's worth of expected carry in one settlement. The cap also limits how much a venue's risk engine has to absorb if many leveraged positions are liquidated in the same direction.",
          "A capped rate is a strong signal that the market is crowded: one side is paying a maximum premium to keep its position open. That is exactly when liquidation cascades are most likely if price moves against the crowded side. For a trader on the receiving side, a capped rate looks attractive, but the price risk of being the counterparty in that trade is correspondingly high."
        ],
        code: {
          lines: [
            "# reading a capped funding rate:",
            "# 1. check the contract page's funding info:",
            "#      current interval (8h / 4h / 1h),",
            "#      cap and floor, next settlement countdown",
            "# 2. compare the printed rate with the cap:",
            "#      if rate == cap -> the premium is above what the venue allows",
            "# 3. convert to a daily cost:",
            "#      daily = rate * (24 / interval_hours)",
            "",
            "# example: Binance BTCUSDT at 0.75% cap, 8h interval",
            "daily = 0.0075 * 3 = 0.0225   # 2.25% per day paid by longs",
            "",
            "# Hyperliquid: cap 0.5% per hour (all native perps)",
            "daily_max = 0.005 * 24 = 12%"
          ]
        }
      },
      {
        h: "What to do when your pair is pinned at the cap",
        p: [
          "First confirm which limit is active on the exchange's contract info page: the current funding interval, the cap and floor, and the predicted rate. Then calculate the daily cost or income: multiply the rate by the number of settlements per day. A pair pinned at 0.75% per 8 hours charges longs 2.25% of notional per day — more than most traders expect from a single position.",
          "If you are paying the capped rate, reducing leverage, trimming the position, or moving to another venue with a lower rate are the direct options. If you are receiving it, remember you earn the rate only while the position stays open and the price does not move against you; a cap-driven carry trade is a crowded trade. Some venues publish adjustments in advance, so check the announcement feed before relying on a fixed interval."
        ],
        ul: [
          "<b>Check the cap and interval.</b> They live on the contract's funding info page, not on the chart.",
          "<b>Convert to a daily number.</b> Rate × settlements per day shows the real carry cost.",
          "<b>Capped rates mean crowding.</b> Expect sharp moves and liquidation cascades.",
          "<b>Read announcements.</b> Interval changes and multiplier adjustments are published by the venue."
        ],
        warn: "A capped funding rate is not a promise that the rate will stay there; it can flip sign quickly when the market turns. Do not build a position that only survives if funding stays at the cap."
      }
    ],
    faq: [
      {
        q: "Why is the funding rate stuck at the same number?",
        a: "It has reached the contract's funding cap or floor. When the premium would push the rate beyond the maximum the venue allows for that pair, the exchange publishes the cap instead of the theoretical rate."
      },
      {
        q: "Does the ±0.05% clamp stop a high funding rate?",
        a: "No. The clamp only limits the difference between the interest rate and the premium — the adjustment term. A large premium still produces a large funding rate until the contract's separate cap is reached."
      },
      {
        q: "Why did my funding interval change from 8 hours to 1 hour?",
        a: "Some venues shorten the funding interval or apply a multiplier on volatile pairs when the rate has been pinned at the cap. The venue's announcement and contract info page show the current interval."
      },
      {
        q: "How do I see the cap for my pair?",
        a: "Open the contract's funding info or risk parameters page on the exchange. Binance lists the funding interval and rate cap per contract; Hyperliquid caps native perps at 0.5% per hour."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        t: "The funding rate formula",
        d: "Where the clamp sits in the formula and how the premium drives the rate."
      },
      {
        h: "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        t: "Hyperliquid hourly funding",
        d: "How the 0.5% per hour cap fits an hourly schedule."
      },
      {
        h: "/qa/crypto-binance-futures-adl-auto-deleveraging.html",
        t: "ADL when the crowd blows up",
        d: "What happens after a one-sided market hits the insurance fund."
      }
    ]
  },
  {
    slug: "crypto-futures-mark-price-vs-index-vs-last",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Pricing",
    question: "What is the difference between mark price, index price and last price in futures?",
    shortQ: "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and mark price is the value derived from the index plus a smoothed premium that the exchange uses for PnL, funding and liquidation — so a thin wick on the perp chart does not move your liquidation trigger.",
    title: "Mark Price vs Index Price vs Last Price in Futures | AutoCat",
    desc: "Last price is the last trade, index price is a multi-venue spot average, and mark price — index plus a smoothed premium — decides PnL, funding and liquidation.",
    keywords: "mark price vs index price, mark price vs last price, futures index price, liquidation mark price, binance mark price, hyperliquid mark price, perp pricing",
    lede: "Three price numbers appear on every futures screen, and only one of them decides whether your position is liquidated. The last price is simply the latest trade on that exchange's contract and can be pushed around on a thin book. The index price aggregates spot prices from multiple exchanges. The mark price blends the two and is the number the risk engine actually uses.",
    short: [
      {
        b: "Last price is the latest trade.",
        t: "It is the price printed on the contract's candle chart; on an illiquid pair a single order can push it far from spot and then leave it there."
      },
      {
        b: "Index price is the multi-venue spot reference.",
        t: "The exchange averages spot prices from several major venues, weighting by volume and dropping outliers, so the index tracks the broader market rather than one order book."
      },
      {
        b: "Mark price drives risk.",
        t: "Mark price combines the index with a smoothed premium for the perpetual; liquidation checks, unrealised PnL and funding are calculated against it, not against the last trade."
      }
    ],
    blocks: [
      {
        h: "How each of the three prices is built",
        p: [
          "The last price is exactly what it sounds like: the most recent matched trade on that venue's contract. It moves on every trade and can gap when liquidity is thin. The index price is assembled from spot markets — for example, a weighted average of spot prices on several exchanges with bounds to exclude anomalous quotes — and is refreshed frequently.",
          "Mark price is the exchange's own construction. On Binance it is the index price plus a moving average basis, where the basis is the perp's premium over the index smoothed over time. On Hyperliquid the mark price combines external CEX prices with the state of Hyperliquid's own order book. On perp DEXs such as dYdX and Drift the oracle price is the index, and the mark price is the contract's order-book mid or AMM mid, used for unrealised PnL."
        ],
        table: {
          head: [
            "Price",
            "Built from",
            "Used for"
          ],
          rows: [
            [
              "Last price",
              "The latest trade on this contract",
              "Chart candles, some trigger conditions, displayed PnL on some venues"
            ],
            [
              "Index price",
              "Weighted spot prices from several exchanges",
              "Reference for the mark price and funding premium"
            ],
            [
              "Mark price",
              "Index plus a smoothed premium or book state",
              "Liquidation, unrealised PnL, funding"
            ],
            [
              "Liquidation price",
              "Derived from mark price, margin and maintenance margin",
              "The level at which the risk engine closes the position"
            ],
            [
              "Hyperliquid oracle price",
              "Validator-computed weighted median of CEX spot prices",
              "Funding notional, liquidation and PnL reference"
            ]
          ]
        }
      },
      {
        h: "Why a wick on the chart did not liquidate you",
        p: [
          "If the last price on your chart briefly trades below your liquidation price and the position survives, the mark price did not follow it. That is the mechanism working as designed: the mark filters a single-venue spike so that a momentary thin print cannot trigger liquidations across the whole market. The reverse also happens: during a genuine multi-venue sell-off, the index and mark move together and the liquidation is triggered even if the perp's own chart looks calm.",
          "To check a liquidation after the fact, open the position history record. It shows the mark price at which the liquidation occurred and the timestamp. Compare it with an index chart and the last-price candle at that moment; most disputes are resolved by the gap between the wick and the index."
        ],
        code: {
          lines: [
            "# what the exchange risk engine uses (typical perpetual venue):",
            "#   mark_price  = index_price + moving_average(basis)",
            "#   basis       = perp_mid_or_impact_price - index_price",
            "#",
            "#   unrealized_pnl = position_size * (mark_price - entry_price)",
            "#   liquidation    = evaluated against mark_price",
            "#   funding        = premium derived from impact prices vs index",
            "",
            "# what the chart shows:",
            "#   last_price = latest trade on this venue",
            "",
            "# check a liquidation:",
            "#   position history -> liquidation record -> mark price + timestamp",
            "#   compare with index price and last price at the same time"
          ]
        }
      },
      {
        h: "Where the differences matter in practice",
        p: [
          "For a trader with a tight stop, the choice of trigger price matters. Some exchange stop orders trigger on the mark price and others can be configured to use the last price; a mark-triggered stop can fire during an index move even when the perp's last price has not printed there. For funding, the premium is measured against the index on CEXs and against the oracle on perp DEXs, so two venues can show different rates for the same coin at the same moment.",
          "On Hyperliquid, the funding payment converts position size to notional with the oracle price, while unrealised PnL is measured against the mark price. On dYdX, the oracle price comes from Chainlink reporters and is used for collateral checks and liquidations, while the index price from exchange spots drives funding. Reading each venue's price definitions once saves a lot of confusion later."
        ],
        ul: [
          "<b>Liquidation uses mark.</b> Compare your liquidation price with the mark or index chart, not the last-price candle.",
          "<b>Stops have a trigger type.</b> Check whether the order triggers on mark, last or index price.",
          "<b>Index is multi-venue.</b> A single exchange's wick will not move the index much.",
          "<b>Perp DEX terminology differs.</b> Oracle price is the index; mark is the book mid."
        ],
        warn: "A mark price is not a guarantee of a fair fill. Liquidations execute as market orders against the book, so during volatility the actual closing price can be far from the mark price that triggered them."
      }
    ],
    faq: [
      {
        q: "What is the difference between mark price and last price?",
        a: "Last price is the most recent trade on the exchange's contract and can be moved by a single order on a thin book. Mark price is derived from a multi-venue spot index plus a smoothed premium and is what the exchange uses for liquidation, PnL and funding."
      },
      {
        q: "What is the index price in crypto futures?",
        a: "An index price is a weighted average of spot prices from several major exchanges, usually with safeguards against outliers. It is the reference the mark price and the funding premium are measured against."
      },
      {
        q: "Why was my position liquidated when the last price didn't reach my liquidation price?",
        a: "Liquidation is evaluated against the mark price, which follows the broader spot index. If spot venues moved while the perp's last trade lagged, the mark crossed the threshold first. The position history shows the mark price at liquidation."
      },
      {
        q: "On Hyperliquid, is mark price the same as oracle price?",
        a: "No. Hyperliquid's oracle price is the validator-computed weighted median of CEX spot prices, while the mark price combines external prices with Hyperliquid's own order book state. Funding notional uses the oracle price."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-index-price-component-exchanges.html",
        t: "Why index prices differ across exchanges",
        d: "How each venue weights its spot sources and why the numbers disagree."
      },
      {
        h: "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        t: "Liquidation price formula",
        d: "How mark price and margin combine into the trigger level."
      },
      {
        h: "/qa/solana-drift-perp-margin-liquidation.html",
        t: "Drift perp margin and liquidation",
        d: "How a Solana perp DEX values positions with its oracle price."
      }
    ]
  },
  {
    slug: "crypto-futures-basis-spot-perp-annualized",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Basis",
    question: "What is crypto futures basis and how is the annualized basis calculated?",
    shortQ: "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a percentage of spot and annualized by multiplying by 365 divided by days to expiry; for a perpetual, the annualized basis is estimated by compounding the funding rate across the settlements in a year.",
    title: "Crypto Futures Basis and Annualized Basis Explained | AutoCat",
    desc: "Futures basis is the gap between futures and spot. See how to compute the percentage, annualize it by days to expiry, and read perp funding as a basis.",
    keywords: "crypto futures basis, annualized basis, basis trading, futures premium spot, contango basis, perpetual funding annualized, cash and carry basis",
    lede: "Futures price and spot price are two quotes for the same asset at different settlement times, and the gap between them is the basis. It is the market's price for carrying the asset forward — the cost of capital, storage, and the demand to be long or short the future. Reading basis correctly lets you compare a three-month contract with a perpetual and see which one is paying you to hold a position.",
    short: [
      {
        b: "Basis is futures minus spot.",
        t: "For a dated contract, basis = futures price − spot price; expressed as a percentage it is divided by the spot price, and annualized by multiplying by 365 and dividing by the days remaining to expiry."
      },
      {
        b: "Perpetual basis is read through funding.",
        t: "A perpetual has no expiry, so its annualized basis is the current funding rate multiplied by the number of settlements in a year (simple) or compounded across them."
      },
      {
        b: "Positive basis is normal in a bullish market.",
        t: "When futures trade above spot the market is in contango and longs pay for the privilege — either in the futures price or in positive funding. A negative basis is backwardation."
      }
    ],
    blocks: [
      {
        h: "The basis formula and its annualized forms",
        p: [
          "For a quarterly or monthly contract, the percentage basis is (F − S) / S. Annualizing uses simple interest: annualized basis = (F − S) / S × 365 / days to expiry. A contract trading 1% above spot with 90 days to expiry has an annualized basis of about 4.05%. The same basis with 30 days left would annualize to about 12.2%, which is why a contract's basis narrows mechanically as expiry approaches if the futures price stays flat.",
          "For a perpetual, there is no expiry. The equivalent is the funding rate annualized: a 0.01% rate every 8 hours is roughly 0.01% × 3 × 365 = 10.95% per year simple, or more when compounded. Because funding changes every interval, the annualized figure is only a snapshot; the realized basis for a past holding period is the sum of the funding payments divided by the notional."
        ],
        table: {
          head: [
            "Instrument",
            "Basis formula",
            "Annualized version"
          ],
          rows: [
            [
              "Dated futures (e.g. quarterly)",
              "(Futures − Spot) / Spot",
              "× 365 / days to expiry"
            ],
            [
              "Perpetual (simple)",
              "Current funding rate per interval",
              "× intervals per day × 365"
            ],
            [
              "Perpetual (compounded)",
              "Funding paid over a period",
              "(1 + rate)^intervals − 1, or realized total / notional"
            ],
            [
              "Basis trade return",
              "Spread captured at convergence",
              "Annualized by holding period, minus fees and funding"
            ]
          ]
        }
      },
      {
        h: "A worked example: quarterly contract vs perpetual",
        p: [
          "Suppose BTC spot is 60,000 USDT, the March quarterly future is 61,200 USDT with 90 days left, and the perpetual funding rate is 0.01% per 8 hours. The quarterly basis is (61,200 − 60,000) / 60,000 = 2%, which annualizes to about 8.1%. The perpetual's simple annualized funding is 0.01% × 3 × 365 = 10.95%. If the funding rate stays at that level, holding a short perp against a spot long would earn more than buying the quarterly basis — but funding can fall, and the short perp carries a liquidation risk the dated futures do not.",
          "Fees matter. A basis trade opens two positions and closes two, paying maker or taker fees on each leg plus margin requirements on the derivative leg. A 2% basis over 90 days on a 4.05% annualized figure can be eaten by fees and slippage if the position is small or the venue charges taker fees on both sides."
        ],
        code: {
          lines: [
            "# dated futures basis:",
            "basis_pct = (futures - spot) / spot",
            "annualized = basis_pct * 365 / days_to_expiry",
            "",
            "# example: spot 60,000 , futures 61,200 , 90 days",
            "basis_pct = (61,200 - 60,000) / 60,000 = 0.02  (2.00%)",
            "annualized = 0.02 * 365 / 90 = 0.0811  (8.11%)",
            "",
            "# perpetual annualized funding (simple):",
            "funding_per_interval = 0.0001          # 0.01%",
            "intervals_per_year  = 3 * 365          # 8h schedule",
            "annualized_perp = funding_per_interval * intervals_per_year  # 10.95%",
            "",
            "# compounded approximation:",
            "compounded = (1 + 0.0001) ** (3 * 365) - 1   # about 11.57%"
          ]
        }
      },
      {
        h: "Reading basis as a sentiment and carry signal",
        p: [
          "Persistently high positive basis means leveraged longs are paying a lot to stay long, which is typical of bull phases and crowded momentum trades. If the basis collapses while spot holds, leveraged demand is leaving. Negative basis — backwardation — is rarer in crypto perps and usually marks stress, forced selling, or a shortage of borrow demand for spot.",
          "For a market-neutral trader, basis is the return stream: buy spot, sell the future (or short the perpetual) and collect the spread as it converges or as funding accrues. The risks are liquidation of the short leg if price spikes, a fall in funding below your cost, and venue or custody risk on the spot side. Size the derivative leg so a wick does not liquidate it."
        ],
        ul: [
          "<b>Use days to expiry.</b> Annualizing a 7-day basis makes small numbers look enormous.",
          "<b>Perp annualized funding is a snapshot.</b> It changes every interval.",
          "<b>Fees hit both legs.</b> Include maker/taker fees and margin costs before calling a basis trade profitable.",
          "<b>Backwardation is stress.</b> Negative basis is unusual and usually short-lived."
        ],
        warn: "Annualized basis figures are estimates, not yields you are guaranteed to receive. A funding rate that is high today can fall to zero tomorrow, and the short leg of a cash-and-carry trade can be liquidated by a sharp rally."
      }
    ],
    faq: [
      {
        q: "What is basis in crypto futures?",
        a: "Basis is the difference between the futures price and the spot price of the same asset. As a percentage it is (futures − spot) / spot; for a dated contract it is annualized by multiplying by 365 and dividing by the days to expiry."
      },
      {
        q: "How do I annualize a perpetual's funding rate?",
        a: "Multiply the funding rate by the number of settlements in a year — for an 8-hour schedule, rate × 3 × 365 — or compound it as (1 + rate) ^ (3 × 365) − 1. Historically realized basis is the sum of funding paid divided by notional."
      },
      {
        q: "What is a cash-and-carry basis trade?",
        a: "Buy the spot asset and sell the futures or short the perpetual to capture the basis as it converges or as positive funding accrues. The main risks are liquidation of the short leg, falling funding, fees and venue risk."
      },
      {
        q: "What does backwardation mean in crypto?",
        a: "Backwardation is when the futures price trades below the spot price — negative basis. In perpetuals it shows up as negative funding. It is less common than contango and usually signals stress or strong selling pressure."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-contango-vs-backwardation.html",
        t: "Contango vs backwardation",
        d: "What the two basis shapes say about the market."
      },
      {
        h: "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        t: "Funding-rate arbitrage trade",
        d: "How the spot-and-short-perp carry trade is put together."
      },
      {
        h: "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        t: "How funding is calculated",
        d: "The premium index behind a perpetual's annualized basis."
      }
    ]
  },

  {
    slug: "crypto-futures-contango-vs-backwardation",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Basis",
    question: "What do contango and backwardation mean in crypto futures markets?",
    shortQ: "Contango means the futures price trades above the spot price (positive basis), which is the normal state when leveraged demand is paying to be long; backwardation means the futures price trades below spot (negative basis), a rarer condition that signals stress, forced selling or a shortage of spot supply.",
    title: "Contango vs Backwardation in Crypto Futures | AutoCat",
    desc: "Contango is futures above spot and backwardation is futures below spot. See what each term means for dated contracts, perpetual funding, and market stress.",
    keywords: "contango vs backwardation crypto, futures contango, backwardation meaning, basis contango, negative funding backwardation, crypto futures term structure",
    lede: "In commodities, contango and backwardation describe the shape of the futures curve — whether later delivery months cost more or less than spot. Crypto inherited the words for its dated contracts and uses them loosely for perpetual funding too. The two shapes are not symmetrical: contango is the everyday condition of a market with leveraged long demand, while backwardation is a warning sign that something is forcing sellers or squeezing spot supply.",
    short: [
      {
        b: "Contango: futures above spot.",
        t: "The futures price is higher than spot (positive basis) because longs pay for forward exposure; in perpetuals this shows up as a positive funding rate where longs pay shorts."
      },
      {
        b: "Backwardation: futures below spot.",
        t: "The futures price is lower than spot (negative basis), so the market is paying holders of spot to sell forward; in perpetuals it appears as negative funding where shorts pay longs."
      },
      {
        b: "The curve can be mixed.",
        t: "Far-dated quarters can trade in contango while the front month or perpetual trades in backwardation, which is why traders look at the whole term structure rather than one contract."
      }
    ],
    blocks: [
      {
        h: "The term structure and what shapes it",
        p: [
          "List the futures contracts for one coin by expiry and you get its term structure: spot, the perpetual, the current month, the next quarter. When each later date is priced higher than the one before it, the curve is in contango. When the curve slopes down toward spot or below it, the market is backwardated. The steepness is a measure of how much leverage demand or spot tightness the market is pricing.",
          "In crypto, contango is driven by three things: the cost of funding a position (the interest-rate component), the demand from leveraged longs who would rather hold a perp or future than post full spot capital, and the difficulty or cost of shorting spot. Backwardation appears when holders of spot refuse to lend or sell it forward, or when forced selling of futures hits a thin book — during exchange failures, deleveraging events, or a squeeze on a token with locked or scarce liquidity."
        ],
        table: {
          head: [
            "Curve shape",
            "Basis",
            "Perpetual funding",
            "Typical meaning"
          ],
          rows: [
            [
              "Contango (normal)",
              "Futures > Spot",
              "Positive; longs pay shorts",
              "Healthy leveraged long demand and carry cost"
            ],
            [
              "Backwardation",
              "Futures < Spot",
              "Negative; shorts pay longs",
              "Stress, forced selling, spot premium or short squeeze"
            ],
            [
              "Flat curve",
              "Futures ≈ Spot",
              "Near zero",
              "Balanced positioning or low leverage demand"
            ],
            [
              "Steep contango",
              "Large positive basis",
              "High positive rate",
              "Crowded longs; risk of a sharp unwind"
            ],
            [
              "Humped curve",
              "Front above spot, back below",
              "Mixed across tenors",
              "Short-term stress with a longer-term normal view"
            ]
          ]
        }
      },
      {
        h: "Reading the curve for a dated futures position",
        p: [
          "A long futures position in contango pays the basis implicitly: the contract is worth more than spot today, but at expiry it converges to the spot price at delivery, so the basis erodes unless spot rises by at least that amount. A short futures position in contango collects that erosion as long as the basis narrows toward zero at expiry. In backwardation the reverse happens: a long future is priced at a discount and earns the basis as it converges upward, while a short pays it.",
          "This convergence is mechanical for dated contracts — the basis must go to zero at delivery — which is why the return from a cash-and-carry trade is often called the basis trade. The convergence is not smooth: margin calls on the derivative leg can force an exit before expiry, and on some venues delivery settlement has its own fees."
        ],
        code: {
          lines: [
            "# reading a futures curve (illustrative numbers):",
            "#   spot 60,000 | perp 60,150 | Q1 60,900 | Q2 61,700",
            "#",
            "# basis:",
            "#   perp basis %  = (60,150 - 60,000) / 60,000 = 0.25%",
            "#   Q1 basis %    = (60,900 - 60,000) / 60,000 = 1.50%",
            "#   Q2 basis %    = (61,700 - 60,000) / 60,000 = 2.83%",
            "#",
            "# curve is upward sloping -> contango",
            "# if Q1 were 59,400 -> 1.00% below spot -> backwardation at the front"
          ]
        }
      },
      {
        h: "What to watch when the curve flips",
        p: [
          "A sudden flip from contango to backwardation on the perpetual usually means shorts are paying longs — often after a sharp drop where leveraged longs have been liquidated and remaining traders want to hedge or be short. It can also happen in a squeeze where spot is aggressively bid and borrowing is hard to find. On a dated contract, a flip to backwardation is rarer and more notable: someone is paying up for spot now rather than waiting.",
          "For a funding-rate trader, the sign of the perp basis is the whole trade: positive funding means a short perp against spot earns carry, negative funding means a long perp against a short spot position earns it. Both legs carry their own risks — liquidation on the derivative, borrow cost and availability on the spot short."
        ],
        ul: [
          "<b>Contango is normal, backwardation is a signal.</b> Read a negative perp funding rate as stress, not as a bargain.",
          "<b>Look across tenors.</b> Front-month and quarter can disagree, and the shape of the whole curve tells more than one point.",
          "<b>Basis converges at expiry.</b> Dated futures lose or gain the basis mechanically as delivery approaches.",
          "<b>Do not confuse perp funding with the dated basis.</b> They are related but set by different mechanisms."
        ],
        warn: "Backwardation on a small-cap token can be extremely volatile and illiquid. A high positive rate for longs receiving funding is compensation for a real risk of a sudden price collapse, not free money."
      }
    ],
    faq: [
      {
        q: "What does contango mean in crypto futures?",
        a: "Contango is when futures trade above spot — positive basis. It is the normal state when leveraged long demand pays to hold forward exposure, and in perpetuals it corresponds to a positive funding rate where longs pay shorts."
      },
      {
        q: "What does backwardation mean in crypto?",
        a: "Backwardation is when futures trade below spot — negative basis. In perpetuals it shows as negative funding where shorts pay longs. It is rarer and usually signals stress, forced selling or a spot squeeze."
      },
      {
        q: "Can a futures curve be in both contango and backwardation?",
        a: "Yes. The front month or perpetual can be backwardated while longer-dated quarters are in contango. Traders look at the whole term structure to see where the stress sits."
      },
      {
        q: "Does contango mean the price will fall?",
        a: "No. Contango describes the relationship between futures and spot prices, not a prediction. A contract in contango can still rise in price; the basis simply converges to zero as delivery approaches."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-basis-spot-perp-annualized.html",
        t: "Basis and annualized basis",
        d: "The formula for basis and how to annualize it across expiries."
      },
      {
        h: "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        t: "Funding-rate arbitrage",
        d: "How the cash-and-carry trade collects the basis and funding."
      },
      {
        h: "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        t: "The funding rate formula",
        d: "How the premium index sets the perp's carry each interval."
      }
    ]
  },
  {
    slug: "crypto-futures-open-interest-meaning-change",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Market Data",
    question: "What does open interest mean in crypto futures, and what does a rise or fall signal?",
    shortQ: "Open interest is the total size of all futures or perpetual positions that are still open — every long has a matching short, so it counts one side, not both. Rising open interest with rising price suggests new leveraged money entering; falling open interest suggests positions are closing, and a liquidation cascade shows up as a fast drop in open interest.",
    title: "Open Interest in Crypto Futures: What It Means | AutoCat",
    desc: "Open interest is the total size of open futures positions. See how it differs from volume and what rising or falling OI with price says about leverage.",
    keywords: "open interest crypto, futures open interest meaning, open interest vs volume, binance open interest, oi rising price falling, open interest liquidation",
    lede: "Open interest (OI) is the number that tells you how much money is currently at risk in a contract. Unlike volume, which counts every trade that changed hands, open interest counts only the positions still standing at the end of the period. Because every contract has a buyer and a seller, open interest is the size of one side of the market — the number of contracts currently outstanding.",
    short: [
      {
        b: "Open interest is outstanding contracts, not volume.",
        t: "A trade that opens a new position increases open interest; a trade that closes one decreases it; a trade where both sides are new or both close nets to zero change in the total."
      },
      {
        b: "It counts one side of the market.",
        t: "Every long has a matching short, so open interest is not a count of both sides added together — it is the size of all longs, which equals the size of all shorts."
      },
      {
        b: "Price plus OI tells the leverage story.",
        t: "Price up with OI up suggests new longs; price up with OI down suggests shorts covering; price down with OI up suggests new shorts; price down with OI down suggests longs closing or being liquidated."
      }
    ],
    blocks: [
      {
        h: "How open interest is counted",
        p: [
          "Each futures exchange reports open interest in the contract's own units (for example BTC or contracts) or in USD notional. On Binance, Bybit and OKX the futures page shows current open interest and a 24-hour change. Perpetual DEXs publish it from the on-chain positions in their market account — Drift, for instance, reports total open interest in the market as the sum of all long and short sizes.",
          "The arithmetic is simple. Opening a new long against a new short adds one contract to open interest. Closing a long against a closing short removes one. A trade between a new long and a closing short leaves open interest unchanged — the contract changes hands. That is why a big volume day does not necessarily raise open interest."
        ],
        table: {
          head: [
            "Price",
            "Open interest",
            "Common interpretation"
          ],
          rows: [
            [
              "Up",
              "Up",
              "New money entering longs; trend strengthening but leverage building"
            ],
            [
              "Up",
              "Down",
              "Short positions closing (short squeeze or profit-taking); rally fueled by covering"
            ],
            [
              "Down",
              "Up",
              "New shorts entering; bearish pressure building"
            ],
            [
              "Down",
              "Down",
              "Longs closing or being liquidated; deleveraging"
            ],
            [
              "Flat",
              "Down sharply",
              "A liquidation cascade: positions forced closed without a large price move"
            ]
          ]
        }
      },
      {
        h: "Reading the open interest dashboard",
        p: [
          "The absolute OI figure means little by itself, because different contracts and venues quote it differently. The useful numbers are the change over time and the ratio of open interest to market cap or to daily volume. A coin whose open interest is larger than its spot market cap is highly leveraged and prone to liquidation cascades. A sudden drop of several percent in OI within minutes usually means liquidations, not voluntary profit-taking.",
          "Exchanges also publish long/short ratios and top-trader positioning alongside OI. Those are survey measures derived from account data, not a direct count of open contracts, and they can disagree with each other — see the dedicated answer on the Binance long/short ratio for why."
        ],
        code: {
          lines: [
            "# open interest change:",
            "#   OI(t) - OI(t-1) = new positions opened - positions closed",
            "#",
            "# per trade:",
            "#   new long  + new short   -> OI +1 contract",
            "#   close long + close short -> OI -1 contract",
            "#   new long  + close short  -> OI unchanged (transfer of contract)",
            "#   close long + new short   -> OI unchanged",
            "#",
            "# liquidation cascade signature:",
            "#   OI drops sharply in minutes, price moves fast, funding often spikes",
            "#",
            "# leverage check:",
            "#   OI notional / spot market cap -> high ratio = fragile positioning"
          ]
        }
      },
      {
        h: "Using OI without over-reading it",
        p: [
          "Open interest is a context indicator, not a signal on its own. A rising OI in a strong uptrend confirms that trend followers are committing new capital; the same rising OI makes the market more vulnerable to a sharp washout when funding is high. On the day of a large unlock or a macro event, a sudden OI drop often marks the moment leveraged positions were purged.",
          "On perp DEXs the number can be calculated from public state, which makes it verifiable: Drift's market account stores total long and short open interest, and the sum of all positions is visible on-chain. On centralised exchanges the figure is published by the venue and should be read as reported, not independently verified."
        ],
        ul: [
          "<b>Watch the change, not the level.</b> OI is most useful over hours and days, and versus market cap.",
          "<b>Pair it with price.</b> The same OI increase means different things in an uptrend and a downtrend.",
          "<b>Sudden drops are liquidations.</b> A fast OI collapse is the clearest footprint of a cascade.",
          "<b>Compare across venues carefully.</b> Contracts, multipliers and notional conventions differ."
        ],
        warn: "Open interest figures published by an exchange can be delayed or adjusted during maintenance. Do not treat a single minute's OI change as proof of liquidation without checking the funding and price candles around it."
      }
    ],
    faq: [
      {
        q: "What is open interest in crypto futures?",
        a: "Open interest is the total size of futures or perpetual positions that remain open. Because every long has a matching short, it counts one side of the market rather than both, and it changes only when positions open or close."
      },
      {
        q: "What is the difference between open interest and volume?",
        a: "Volume counts every contract traded during a period, including trades that just transfer an existing position. Open interest counts only the contracts still outstanding at the end of the period."
      },
      {
        q: "Does rising open interest mean the price will go up?",
        a: "No. Rising open interest means more positions are open. Combined with a rising price it suggests new longs, but the same rise during a falling price suggests new shorts. It is a context signal, not a prediction."
      },
      {
        q: "Why did open interest drop suddenly?",
        a: "A sharp drop in open interest within minutes usually means a liquidation cascade or a wave of stop-losses closed many positions at once. Check the liquidation data and funding rate around that time to confirm."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-long-short-ratio-account-vs-position.html",
        t: "Long/short ratio explained",
        d: "Why the exchange's long/short ratio can disagree with the chart."
      },
      {
        h: "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        t: "Funding-rate carry trade",
        d: "How open interest and funding interact in a crowded market."
      },
      {
        h: "/qa/crypto-binance-futures-adl-auto-deleveraging.html",
        t: "ADL when OI collapses",
        d: "What the exchange does with positions after a liquidation cascade."
      }
    ]
  },
  {
    slug: "crypto-futures-long-short-ratio-account-vs-position",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Market Data",
    question: "Why does the Binance long/short ratio disagree with what the chart shows?",
    shortQ: "Binance publishes several different long/short ratios — accounts long vs accounts short (a count of retail accounts), top-trader accounts, top-trader positions, and taker buy/sell volume — and they measure different things. A count of accounts can look heavily long while a few large accounts hold large short positions, so the positioning ratio and the account ratio point in opposite directions.",
    title: "Binance Long/Short Ratio: Account vs Position | AutoCat",
    desc: "Binance's long/short ratio comes in several versions: account count, top-trader accounts, top-trader positions and taker volume. Why they disagree and which to read.",
    keywords: "binance long short ratio, long short ratio account vs position, top trader long short ratio, long/short ratio explained, coinglass long short ratio, futures positioning",
    lede: "The long/short ratio on a futures data page is an easy number to misread. Binance publishes at least four distinct ratios on its Futures Data page, each built from a different source: the raw count of accounts with a net position, the accounts among top traders, the positions among top traders, and the taker buy/sell volume. They can point in completely different directions at the same moment, and none of them is a direct measure of open interest.",
    short: [
      {
        b: "Account count treats every wallet the same.",
        t: "The basic long/short account ratio counts how many accounts hold more long than short; a thousand small accounts with one tiny long each outweigh one large account holding a huge short."
      },
      {
        b: "Position ratio weighs by size.",
        t: "The top-trader position ratio sums the long and short position sizes of top accounts, so it shows where the large money sits rather than how many people hold it."
      },
      {
        b: "Taker volume is a different question again.",
        t: "The taker buy/sell ratio measures aggressive buying versus aggressive selling over a period; it is a flow measure, not a snapshot of who is positioned which way."
      }
    ],
    blocks: [
      {
        h: "The four ratios Binance publishes",
        p: [
          "Binance's Futures Data page lists long/short ratios for the whole market and for top traders, plus taker buy/sell volume. The whole-market ratio counts accounts by their net position on the contract; the top-trader account ratio does the same for a defined group of large accounts; the top-trader position ratio compares the total long notional and short notional held by those accounts; taker volume compares aggressive buy and sell volume.",
          "Because each has a different denominator and different participants, they disagree by design. A retail crowd can be 70% long by account count while top traders' positions are net short. A taker ratio can sit near 1:1 even while account positioning is heavily skewed, because large orders are split across both sides."
        ],
        table: {
          head: [
            "Ratio",
            "What it counts",
            "What it tells you"
          ],
          rows: [
            [
              "Global long/short account ratio",
              "Accounts with net long vs net short",
              "Retail sentiment by headcount — noisy and easily skewed by tiny accounts"
            ],
            [
              "Top-trader account ratio",
              "Large accounts by net direction",
              "Direction of the larger traders' accounts, still counted not weighted"
            ],
            [
              "Top-trader position ratio",
              "Total notional long vs short of top traders",
              "Where the big money is actually positioned by size"
            ],
            [
              "Taker buy/sell volume",
              "Aggressive buy volume vs sell volume",
              "Short-term flow: who is crossing the spread"
            ],
            [
              "Open interest",
              "Outstanding contracts",
              "Total size of the market, independent of direction"
            ]
          ]
        }
      },
      {
        h: "Why the ratios can contradict each other",
        p: [
          "Imagine a market where 5,000 retail accounts are each long 10 USDT and two market makers are each short 25,000 USDT. The account ratio is almost entirely long, while the position ratio is heavily short. Both figures are correct; they describe different populations. A trader who only reads the account ratio would conclude that the crowd is long and expect a drop, while the size-weighted data shows the opposite.",
          "The second reason is timing. The ratios update on different schedules and sample windows, and a single large order can flip the position ratio while the account ratio barely moves. Third, the definitions of the top-trader cohort are set by the exchange and can change; Binance publishes its methodology on the Futures Data page, including how accounts are ranked and how often the data is refreshed."
        ],
        code: {
          lines: [
            "# toy example:",
            "#   5,000 retail accounts, each long 10 USDT  -> 50,000 USDT long",
            "#   2 top accounts,     each short 25,000 USDT -> 50,000 USDT short",
            "#",
            "# account ratio (all):  5000 long / 0 short -> 99.99% long",
            "# position ratio (top): 0 long / 50,000 short -> 0% long",
            "# open interest:       50,000 USDT on each side",
            "#",
            "# same market, opposite readings."
          ]
        }
      },
      {
        h: "How to read positioning without being misled",
        p: [
          "Treat the long/short ratio as a sentiment gauge and always specify which ratio you mean. The top-trader position ratio is the closest thing to 'what does the large money think', while the account ratio tells you what the crowd of small accounts is doing. If both are extremely skewered in the same direction, the market is crowded and vulnerable to a squeeze; if they disagree, the disagreement itself is the signal that the crowd and the big accounts are on opposite sides.",
          "Cross-check with funding and open interest. High positive funding plus a heavily long account ratio plus increasing open interest describes a crowded long market where longs are paying a premium to stay in. Funding that turns negative while the account ratio stays long is a warning that the large accounts are leaning the other way."
        ],
        ul: [
          "<b>Name the ratio.</b> Account count and position size are different questions.",
          "<b>Weight by size matters.</b> The top-trader position ratio is the size-weighted view.",
          "<b>Look at extremes, not small moves.</b> The ratios are noisy day to day.",
          "<b>Combine with funding and OI.</b> Positioning data means most when it agrees with the carry and leverage picture."
        ],
        warn: "A common retail strategy is to trade opposite the account long/short ratio. That fails when the large accounts are positioned with the crowd or when the ratio is dominated by tiny accounts. Confirm with size-weighted data and funding before using it as a signal."
      }
    ],
    faq: [
      {
        q: "Why does the Binance long/short ratio show mostly long while price falls?",
        a: "The basic ratio counts accounts, not size. Many small accounts can be net long while a few large accounts hold short positions that outweigh them, or the long accounts may simply be early while new shorts keep pressing price down."
      },
      {
        q: "What is the difference between the account and position long/short ratio?",
        a: "The account ratio counts how many accounts are net long versus net short. The position ratio sums the notional size of long and short positions held by top traders, so it reflects where the larger money is positioned."
      },
      {
        q: "Does a high long/short ratio mean the price will drop?",
        a: "No. It means many accounts are positioned long, which can make the market crowded and prone to a squeeze, but it is not a prediction. Large accounts can keep price rising or the crowd can be right."
      },
      {
        q: "What is the taker buy/sell ratio?",
        a: "It compares the volume of aggressive buy orders with aggressive sell orders over a period. It measures short-term order flow, not how accounts are currently positioned."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-open-interest-meaning-change.html",
        t: "Open interest explained",
        d: "Why total outstanding contracts matter more than headcount."
      },
      {
        h: "/qa/crypto-futures-adl-indicator-5-bars.html",
        t: "ADL indicator in futures",
        d: "When crowded positioning ends in auto-deleveraging."
      },
      {
        h: "/qa/crypto-binance-futures-adl-auto-deleveraging.html",
        t: "Binance futures ADL",
        d: "What happens to large opposing positions after liquidations."
      }
    ]
  },
  {
    slug: "crypto-futures-isolated-vs-cross-margin",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Margin Mode",
    question: "Should I use isolated or cross margin for a futures position?",
    shortQ: "Cross margin shares your whole futures wallet balance as collateral across all positions, so a loss or liquidation in one position can draw on — or take — the rest of the account. Isolated margin assigns a fixed amount of margin to a single position, capping what that position can lose at the margin you allocated to it.",
    title: "Isolated vs Cross Margin in Crypto Futures | AutoCat",
    desc: "Cross margin uses your whole account as collateral; isolated margin caps each position to its own allocation. How each mode changes liquidation and risk.",
    keywords: "isolated vs cross margin, cross margin futures, isolated margin meaning, binance isolated margin, bybit cross margin, futures margin mode, cross margin liquidation",
    lede: "Margin mode decides how much of your account is exposed if one position goes wrong. In cross margin, every dollar in the futures wallet backs every position: profits from one can support another, but a large loss or liquidation can touch the entire balance. In isolated margin, each position has its own margin bucket, so the worst case for that position is the margin you put in it. The right choice depends on how many positions you run and how much you want one idea to be able to hurt the rest.",
    short: [
      {
        b: "Cross margin shares collateral account-wide.",
        t: "All available futures balance counts toward every position's margin, which lowers the chance of a single-position liquidation but means one bad position can draw down the whole account."
      },
      {
        b: "Isolated margin caps each position.",
        t: "Only the margin assigned to a position backs it; if it is liquidated, the rest of your futures wallet is untouched — and that position has a higher chance of liquidation for the same net exposure."
      },
      {
        b: "You can mix modes per position.",
        t: "Most exchanges let you choose the mode per symbol or per position, so a long-term hedge can sit in cross margin while a speculative trade uses isolated margin."
      }
    ],
    blocks: [
      {
        h: "How the two modes handle collateral",
        p: [
          "In cross margin, the exchange calculates your account's margin balance as wallet balance plus unrealised PnL across positions, and checks it against the total maintenance margin of all open positions. If the account falls below maintenance, the venue liquidates positions starting with the ones that reduce risk fastest. A profitable position can therefore keep an unprofitable one alive, and an unprofitable one can pull the whole account toward liquidation.",
          "In isolated margin, each position has its own margin allocation. The position's own equity — its assigned margin plus its unrealised PnL — is compared with its maintenance margin. The liquidation price is computed from that allocation, and when it is hit only that position is closed. The rest of the wallet, including other isolated positions and cross positions, is separate."
        ],
        table: {
          head: [
            "Aspect",
            "Cross margin",
            "Isolated margin"
          ],
          rows: [
            [
              "Collateral",
              "Entire available futures wallet balance",
              "Only the margin assigned to that position"
            ],
            [
              "Liquidation risk",
              "Lower for a single position, but a loss can cascade across the account",
              "Higher for the position; can be capped at the assigned margin"
            ],
            [
              "Liquidation price",
              "Depends on the whole account's equity, so it moves as other positions PnL changes",
              "Depends only on the position's own margin and size"
            ],
            [
              "Best for",
              "Hedged books, several positions managed together, low leverage",
              "Single speculative trades, high leverage, income strategies you want capped"
            ],
            [
              "Worst case",
              "Account-wide drawdown or liquidation",
              "Losing the margin allocated to that position"
            ]
          ]
        }
      },
      {
        h: "Liquidation price in each mode",
        p: [
          "For an isolated long, the liquidation price is roughly entry minus (margin − maintenance margin) divided by position size. More margin per unit means a lower liquidation price. For a cross long, the same formula applies but margin available is the whole account's equity minus the maintenance margin required by all positions, so adding a second position or a loss elsewhere moves the first position's liquidation price closer.",
          "This is the hidden risk of cross margin: traders look at one position's displayed liquidation price and forget that it is a moving number driven by the rest of the book. Isolated margin makes the number static (apart from funding and fees), which is easier to reason about when a trade is meant to be a bounded bet."
        ],
        code: {
          lines: [
            "# isolated long liquidation price (simplified):",
            "#   liq = entry - (margin - maintenance_margin) / size",
            "#",
            "# example: long 1 BTC at 60,000 with 6,000 USDT isolated margin,",
            "#          maintenance margin 300 USDT (0.5% of 60,000):",
            "#   liq = 60,000 - (6,000 - 300) / 1 = 54,300 USDT",
            "#",
            "# cross mode:",
            "#   margin_available = account_equity - total_maintenance_margin",
            "#   liq moves whenever another position's PnL changes.",
            "#",
            "# switching to isolated margin:",
            "#   Futures -> position -> Margin Mode -> Isolated (per symbol)",
            "#   set the isolated margin amount before opening the trade"
          ]
        }
      },
      {
        h: "Choosing a mode without guessing",
        p: [
          "Use isolated margin when the trade is a single idea with a defined risk: a high-leverage momentum entry, an event trade, or a hedge leg you want to cap. Use cross margin when you are managing a book of offsetting positions where one leg's profit should support another, or when your leverage is low enough that account-wide liquidation is unlikely.",
          "Whichever mode you choose, remember that isolated margin does not lower the liquidation price for the same amount of money; it only separates that position from the rest. To get a lower liquidation price on an isolated position, assign it more margin or reduce its size. Also check whether the exchange charges different fees or imposes different leverage caps by margin mode — some venues do for certain pairs."
        ],
        ul: [
          "<b>Single high-leverage idea? Isolated.</b> You cap the loss to the margin you assign.",
          "<b>Hedged book? Cross.</b> One leg's gains can support another's losses.",
          "<b>Check the moving liquidation price.</b> In cross mode it depends on the whole account's PnL.",
          "<b>Adding margin is the lever.</b> More isolated margin or smaller size moves the liquidation price."
        ],
        warn: "In cross margin, one extreme gap in a single position can liquidate the entire futures account, including positions that were otherwise profitable. Do not use cross margin for a high-leverage trade you cannot afford to lose."
      }
    ],
    faq: [
      {
        q: "What is the difference between isolated and cross margin?",
        a: "Cross margin uses your whole futures wallet balance as collateral for all positions, so losses can draw on the entire account. Isolated margin assigns a fixed margin to each position, so a liquidation closes only that position and leaves the rest of the account separate."
      },
      {
        q: "Which is safer, isolated or cross margin?",
        a: "Isolated margin caps what a single position can lose at the margin assigned to it, which is safer for speculative trades. Cross margin can avoid unnecessary liquidations when you hold offsetting positions, but one extreme move can take the whole account."
      },
      {
        q: "Can I change margin mode after opening a position?",
        a: "Usually only when no position or open order exists on that symbol. Close or cancel everything on the symbol, switch the mode in the position settings, then reopen with the new mode."
      },
      {
        q: "Does isolated margin give a better liquidation price?",
        a: "No. For the same margin and size, isolated and cross give similar liquidation prices at the moment you open. Cross liquidation moves with the whole account's PnL, while isolated stays tied to that position's assigned margin."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-leverage-liquidation-distance.html",
        t: "Leverage and liquidation distance",
        d: "How leverage changes how far the price can move against you."
      },
      {
        h: "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        t: "Liquidation price formula",
        d: "The exact formula for isolated long and short positions."
      },
      {
        h: "/qa/crypto-futures-multi-assets-mode-collateral-haircut.html",
        t: "Multi-assets mode and haircuts",
        d: "How non-USDT collateral is discounted in Binance futures."
      }
    ]
  },
  {
    slug: "crypto-futures-leverage-liquidation-distance",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Leverage",
    question: "How does leverage change the distance to liquidation on a futures position?",
    shortQ: "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against you (minus maintenance margin and fees), at 20x roughly 5%, and at 50x roughly 2% — before funding and fees shrink the buffer further.",
    title: "Leverage and Liquidation Distance in Futures | AutoCat",
    desc: "Leverage sets how far price can move before liquidation. See the approximate liquidation distance by leverage, why maintenance margin makes it shorter, and what moves it.",
    keywords: "leverage liquidation distance, 10x leverage liquidation, 50x liquidation percentage, futures leverage meaning, maintenance margin leverage, liquidation move percent",
    lede: "Leverage is often described as a multiplier on profit, but its more important effect is on how close the liquidation price sits. Every time you double the leverage, you halve the adverse move the position can survive before it is closed. The exact distance is not simply 1/leverage, because the exchange keeps a maintenance margin and charges fees, so the real trigger is reached earlier than the textbook figure.",
    short: [
      {
        b: "The rough rule is 1 / leverage.",
        t: "At 10x leverage a position is backed by 10% margin, so a move of about 10% against it uses up that margin; at 20x the margin is 5%, and at 100x it is 1%."
      },
      {
        b: "Maintenance margin shortens it.",
        t: "Liquidation happens when equity falls to the maintenance margin, not zero, so the trigger sits closer than 1/leverage by the maintenance rate — for example roughly 10% − 0.5% = 9.5% at 10x with a 0.5% maintenance margin."
      },
      {
        b: "Fees and funding shrink the buffer too.",
        t: "Opening and closing fees and funding payments reduce the equity backing the position, so the real distance is a little smaller than the simple formula shows."
      }
    ],
    blocks: [
      {
        h: "Liquidation distance by leverage",
        p: [
          "For an isolated position with the full margin used to open it, the approximate adverse price move before liquidation is 1/leverage minus the maintenance margin rate, minus fees. The table assumes a simplified isolated position with no extra margin added and ignores the small fee component; the order of magnitude is what matters when choosing a leverage level.",
          "Notice how quickly the distance collapses at high leverage. A 2% buffer at 50x is smaller than the normal intraday noise on a crypto perpetual. With funding and fees also coming out of the margin, a 50x position can be liquidated by a move smaller than the spread on a thin pair."
        ],
        table: {
          head: [
            "Leverage",
            "Margin as % of notional",
            "Approx. adverse move to liquidation (0.5% maintenance)"
          ],
          rows: [
            [
              "2x",
              "50%",
              "about 49.5%"
            ],
            [
              "5x",
              "20%",
              "about 19.5%"
            ],
            [
              "10x",
              "10%",
              "about 9.5%"
            ],
            [
              "20x",
              "5%",
              "about 4.5%"
            ],
            [
              "50x",
              "2%",
              "about 1.5%"
            ],
            [
              "100x",
              "1%",
              "about 0.5%"
            ]
          ]
        }
      },
      {
        h: "Calculating the price, not just the percentage",
        p: [
          "The simplified isolated long formula is: liquidation price ≈ entry × (1 − 1/leverage + maintenance rate). For a long entered at 60,000 USDT with 10x leverage and a 0.5% maintenance margin, that is 60,000 × (1 − 0.10 + 0.005) = 54,300 USDT. The short version is entry × (1 + 1/leverage − maintenance rate). The exchange's own display uses the exact formula including fees and the maintenance tier that applies to the position size.",
          "Adding extra margin to an isolated position moves the liquidation price further away without changing the leverage number shown for the order — margin and leverage are two separate dials. Lowering the leverage number while keeping the same notional is identical to adding margin."
        ],
        code: {
          lines: [
            "# simplified isolated liquidation price:",
            "#   long : liq = entry * (1 - 1/leverage + maintenance_rate)",
            "#   short: liq = entry * (1 + 1/leverage - maintenance_rate)",
            "",
            "# example: long 60,000 USDT entry, 10x, 0.5% maintenance",
            "liq = 60,000 * (1 - 0.10 + 0.005) = 54,300 USDT",
            "adverse move = (60,000 - 54,300) / 60,000 = 9.5%",
            "",
            "# at 20x:",
            "liq = 60,000 * (1 - 0.05 + 0.005) = 57,300 USDT  (4.5% move)",
            "# at 50x:",
            "liq = 60,000 * (1 - 0.02 + 0.005) = 59,100 USDT  (1.5% move)"
          ]
        }
      },
      {
        h: "Ways to widen the distance",
        p: [
          "The direct ways are to lower leverage, add margin to the position, or reduce the position size. Using a stop-loss above the liquidation price is another — it does not widen the distance to liquidation, but it exits before the exchange's engine does, usually at a better price and without the liquidation fee. On volatile pairs, place the stop far enough from the noise and close enough to your risk limit.",
          "Watch the funding cost: a position held through several high positive funding settlements loses equity with each payment, so its liquidation price creeps toward the market even if the price does not move. Check the liquidation price shown in the position panel after a settlement rather than assuming it is static."
        ],
        ul: [
          "<b>Double leverage halves the buffer.</b> The liquidation distance scales inversely with leverage.",
          "<b>Maintenance margin is deducted first.</b> The trigger is closer than 1/leverage by the maintenance rate.",
          "<b>A stop above liquidation is not the same as liquidation.</b> It exits as a normal order before the engine can close you at market.",
          "<b>Re-check after funding.</b> Funding payments change equity and therefore the liquidation price."
        ],
        warn: "High leverage is not a free multiplier. At 50x, a 1.5% move against you is enough for liquidation, and crypto perps routinely move several percent within minutes. Use a stop-loss and size positions so a liquidation would not wipe out money you need."
      }
    ],
    faq: [
      {
        q: "What percentage move liquidates a 10x futures position?",
        a: "Roughly 10% minus the maintenance margin and fees — about 9.5% for an isolated long with a 0.5% maintenance margin. The exchange's displayed liquidation price uses the exact formula for the position."
      },
      {
        q: "Does lower leverage give a better liquidation price?",
        a: "Yes. Lower leverage means more margin per unit of notional, which moves the liquidation price further from the entry price. Adding margin to an existing position has the same effect."
      },
      {
        q: "Why is my liquidation price different from 1/leverage?",
        a: "Because liquidation triggers when equity reaches the maintenance margin, not zero, and fees and funding reduce equity. The trigger is therefore closer than 1/leverage by the maintenance rate plus costs."
      },
      {
        q: "Can I increase leverage after opening a position?",
        a: "On most exchanges you can change leverage for a symbol before opening a position, and adjust isolated margin afterwards. Changing leverage while positions are open is restricted or requires closing them first."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-isolated-vs-cross-margin.html",
        t: "Isolated vs cross margin",
        d: "How the margin mode changes which balance backs the position."
      },
      {
        h: "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        t: "Liquidation price formula",
        d: "The exact long and short formulas with margin and maintenance."
      },
      {
        h: "/qa/solana-jupiter-perps-liquidation-price.html",
        t: "Jupiter Perps liquidation price",
        d: "How a Solana perp DEX calculates its liquidation trigger."
      }
    ]
  },

  {
    slug: "crypto-futures-maintenance-margin-risk-limit-tier",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Margin",
    question: "What is maintenance margin, and how do risk limit tiers change it?",
    shortQ: "Maintenance margin is the minimum equity the exchange requires to keep a futures position open; when equity falls to that level the position is liquidated. Risk limit tiers make it larger for bigger positions: each bracket of notional size carries a higher maintenance margin rate and a lower maximum leverage, so a large position has a smaller buffer than the headline rate suggests.",
    title: "Maintenance Margin and Risk Limit Tiers Explained | AutoCat",
    desc: "Maintenance margin is the equity floor before liquidation. Risk limit tiers raise it as position size grows, cutting max leverage in higher brackets.",
    keywords: "maintenance margin futures, risk limit tier binance, maintenance margin rate, liquidation margin tier, max leverage tier, initial vs maintenance margin",
    lede: "Two margin numbers sit behind every leveraged position: the initial margin needed to open it and the maintenance margin needed to keep it. Traders focus on the first and forget the second, yet the maintenance margin is what decides the liquidation price. Exchanges also split position sizes into risk limit tiers, and crossing into a larger tier raises the maintenance rate and lowers the maximum leverage, which is why a position that was safe at one size can become liquidatable when you add to it.",
    short: [
      {
        b: "Maintenance margin is the equity floor.",
        t: "It is the minimum remaining equity required to hold the position, expressed as a rate of notional value; when margin balance falls to it, the liquidation engine takes over."
      },
      {
        b: "Risk limit tiers raise the rate with size.",
        t: "Exchanges divide notional size into brackets; larger brackets carry a higher maintenance margin rate and a lower maximum leverage, so big positions have less room before liquidation."
      },
      {
        b: "Initial margin opens; maintenance margin keeps.",
        t: "Initial margin is what you must post to enter (1/leverage of notional); maintenance margin is a smaller fraction, typically between about 0.4% and several percent depending on the pair and tier."
      }
    ],
    blocks: [
      {
        h: "Initial margin, maintenance margin and the tier table",
        p: [
          "On Binance USDⓈ-M futures, the risk limit table for each contract maps notional brackets to a maximum leverage and a maintenance margin rate. The lowest BTCUSDT bracket, for example, supports up to 125x with a 0.4% maintenance margin rate, while higher notional brackets step the leverage down and the maintenance rate up. The exact numbers change with the exchange's risk parameters, so read the current table on the contract's risk limit page.",
          "The tier that applies is chosen by the position's notional value at the mark price. If adding to a position pushes its notional into the next bracket, the higher maintenance rate applies to the whole position — not just the extra amount — and the maximum leverage you can set for that symbol drops. That step change is a common surprise for traders scaling into a position."
        ],
        table: {
          head: [
            "Concept",
            "What it is",
            "Where it appears"
          ],
          rows: [
            [
              "Initial margin",
              "Notional / leverage; the equity required to open",
              "Order form leverage selector"
            ],
            [
              "Maintenance margin",
              "Notional × maintenance margin rate; the equity floor before liquidation",
              "Liquidation price calculation and risk limit table"
            ],
            [
              "Risk limit tier",
              "A notional bracket with its own max leverage and maintenance rate",
              "Contract's risk limit page"
            ],
            [
              "Tier step-up",
              "A larger position moves the whole position into a higher bracket",
              "Lower max leverage, higher maintenance rate, closer liquidation"
            ],
            [
              "Margin ratio",
              "Maintenance margin divided by margin balance on Binance futures",
              "Liquidation when it reaches 100%"
            ]
          ]
        }
      },
      {
        h: "How the tier changes the liquidation price",
        p: [
          "Liquidation happens when margin balance equals the maintenance margin. For an isolated long, the price is entry minus (margin − maintenance margin) divided by size. If the maintenance rate rises because the position crossed into a higher tier, the maintenance margin grows and the liquidation price moves toward the entry price. A trader who scales a 10,000 USDT position up to 60,000 USDT can find the liquidation price jumped closer without any change in the price or the leverage selector.",
          "The tier also caps the leverage you can use for that size. If you try to open a position whose notional sits in a bracket limited to 20x while your leverage is set to 50x, the order is rejected or you are asked to lower the leverage. Setting leverage at the order stage, checking the tier table for that notional, and padding the position with extra margin are the ways to avoid the step-up surprise."
        ],
        code: {
          lines: [
            "# reading a risk limit table:",
            "#   bracket   notional range       max leverage   maintenance rate",
            "#   1         0 - 50,000 USDT      125x           0.4%",
            "#   2         50,000 - 250,000     100x           0.5%",
            "#   3         250,000 - 1,000,000  50x            1.0%",
            "#   (illustrative; always read the venue's current table)",
            "",
            "# liquidation check at a tier boundary:",
            "#   maintenance_margin = notional * maintenance_rate",
            "#   margin_balance = wallet_balance + unrealized_pnl",
            "#   liquidated when margin_balance <= maintenance_margin",
            "",
            "# Binance margin ratio = maintenance_margin / margin_balance",
            "# liquidation when margin ratio reaches 100%"
          ]
        }
      },
      {
        h: "Practical steps when sizing a larger position",
        p: [
          "Before increasing size, open the contract's risk limit page and find the bracket your total notional will land in. Note the maximum leverage and maintenance rate for that bracket, then check the position's liquidation price after the order would fill. If the liquidation price is now inside the range you expect the price to trade, lower the size, lower the leverage, or add margin.",
          "For cross-margin accounts the same tier table applies to each position's maintenance margin, and the sum of all positions' maintenance margins is compared with the account equity. A large position in a high tier can therefore consume most of the account's buffer even if it is the only trade."
        ],
        ul: [
          "<b>Read the tier table before scaling.</b> The bracket is set by total notional, not by the size of the add-on order.",
          "<b>The whole position moves tiers.</b> Crossing a boundary re-rates the entire position's maintenance margin.",
          "<b>Higher tier means lower max leverage.</b> The order can be rejected if your leverage setting exceeds it.",
          "<b>Add margin for buffer.</b> Extra isolated margin moves the liquidation price away without changing the tier."
        ],
        warn: "Risk limit tables are updated by exchanges without notice and differ by contract. A liquidation price calculated from an old table can be wrong; always confirm the current maintenance margin rate on the venue's risk limit page."
      }
    ],
    faq: [
      {
        q: "What is maintenance margin in futures?",
        a: "Maintenance margin is the minimum equity required to keep a futures position open, calculated as notional value times the maintenance margin rate. When margin balance drops to that level, the exchange liquidates the position."
      },
      {
        q: "What are risk limit tiers on Binance futures?",
        a: "Risk limit tiers are notional-size brackets for each contract. Larger brackets have lower maximum leverage and a higher maintenance margin rate, so a bigger position has a closer liquidation price for the same margin per unit."
      },
      {
        q: "Why did my liquidation price change when I added to my position?",
        a: "Adding to the position increased its notional value and may have moved the whole position into a higher risk limit tier with a higher maintenance margin rate, which raises the maintenance margin and moves the liquidation price closer."
      },
      {
        q: "What is the difference between initial and maintenance margin?",
        a: "Initial margin is the equity needed to open the position — notional divided by leverage. Maintenance margin is the smaller equity floor needed to keep it open; liquidation triggers when equity falls to that floor."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        t: "Liquidation price formula",
        d: "How margin and maintenance margin produce the trigger price."
      },
      {
        h: "/qa/crypto-futures-leverage-liquidation-distance.html",
        t: "Leverage and liquidation distance",
        d: "How leverage sets the approximate distance to liquidation."
      },
      {
        h: "/qa/crypto-bybit-unified-trading-margin-liq.html",
        t: "Bybit unified account liquidation",
        d: "How a unified account sums margin requirements across positions."
      }
    ]
  },
  {
    slug: "crypto-futures-liquidation-price-formula-long-short",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Liquidation",
    question: "How is the liquidation price of a long or short futures position calculated?",
    shortQ: "For an isolated position, the liquidation price is entry minus (margin minus maintenance margin) divided by position size for a long, and entry plus (margin minus maintenance margin) divided by size for a short. Cross-margin positions replace the position margin with the whole account's available equity, and venues like Hyperliquid add a leverage-tier term to the denominator.",
    title: "Futures Liquidation Price Formula for Long and Short | AutoCat",
    desc: "The isolated liquidation price formulas for longs and shorts, a worked example, and how cross margin and Hyperliquid's tiered formula differ.",
    keywords: "liquidation price formula, futures liquidation price calculation, isolated long liquidation price, short liquidation price, cross margin liquidation price, hyperliquid liquidation formula",
    lede: "The liquidation price shown on a futures position is not arbitrary. It falls out of a formula that compares the equity backing the position with the maintenance margin required to hold it. The isolated version is simple enough to do by hand; the cross-margin version depends on the whole account; and each venue adds small adjustments for fees and tiered maintenance leverage. Knowing the formula lets you check the exchange's number and plan where a stop should go.",
    short: [
      {
        b: "Long: subtract, short: add.",
        t: "For an isolated long, liquidation price = entry − (margin − maintenance margin) / size; for a short it is entry + (margin − maintenance margin) / size, because a short loses when price rises."
      },
      {
        b: "Cross margin uses account equity.",
        t: "In cross mode, the margin term is the account's available equity after subtracting the maintenance margin of all positions, so every other open position shifts this position's liquidation price."
      },
      {
        b: "Venues add fees and tier terms.",
        t: "Hyperliquid's exact formula divides by (1 − l × side), where l is one over the maintenance leverage for the position's tier; exchange UIs also include opening fees and funding adjustments."
      }
    ],
    blocks: [
      {
        h: "The isolated formula with a worked example",
        p: [
          "Take a long of 0.5 BTC entered at 60,000 USDT with 3,000 USDT of isolated margin. The notional is 30,000 USDT, so the initial leverage is 10x. If the maintenance margin rate for that bracket is 0.5%, the maintenance margin is 150 USDT. The liquidation price is 60,000 − (3,000 − 150) / 0.5 = 60,000 − 5,700 = 54,300 USDT. A 9.5% fall from entry would liquidate the position.",
          "The short version flips the sign: 60,000 + 5,700 = 65,700 USDT, a 9.5% rise. If the maintenance rate steps up because the position is larger, the maintenance margin term grows and the liquidation price moves closer to entry. If you add 1,000 USDT of margin, the term becomes (4,000 − 150) / 0.5 = 7,700, moving the long's liquidation price down to 52,300 USDT."
        ],
        table: {
          head: [
            "Input",
            "Long example",
            "Short example"
          ],
          rows: [
            [
              "Entry price",
              "60,000 USDT",
              "60,000 USDT"
            ],
            [
              "Position size",
              "0.5 BTC",
              "0.5 BTC"
            ],
            [
              "Isolated margin",
              "3,000 USDT",
              "3,000 USDT"
            ],
            [
              "Maintenance margin (0.5%)",
              "150 USDT",
              "150 USDT"
            ],
            [
              "Liquidation price",
              "54,300 USDT",
              "65,700 USDT"
            ],
            [
              "Adverse move to liquidation",
              "9.5% down",
              "9.5% up"
            ]
          ]
        }
      },
      {
        h: "Cross margin and venue-specific terms",
        p: [
          "In cross margin the formula is the same shape, but margin becomes the account's available equity: account value minus the total maintenance margin required by all open positions. That number changes whenever any position's unrealised PnL changes or another position is opened, so a cross-margin liquidation price is a live estimate rather than a fixed level. Adding a losing position elsewhere pulls every cross position's liquidation price closer.",
          "Hyperliquid's documented formula is liq_price = price − side × margin_available / position_size / (1 − l × side), where side is 1 for a long and −1 for a short and l is 1 divided by the maintenance leverage for the position value at the liquidation price. For isolated positions margin_available is isolated margin minus maintenance margin; for cross it is account value minus maintenance margin. The extra denominator term reflects the maintenance margin scaling with price on that venue."
        ],
        code: {
          lines: [
            "# isolated formulas (simplified):",
            "#   long : liq = entry - (margin - maintenance_margin) / size",
            "#   short: liq = entry + (margin - maintenance_margin) / size",
            "#   maintenance_margin = notional * maintenance_rate",
            "",
            "# long example:",
            "entry = 60000 ; size = 0.5 ; margin = 3000 ; mmr = 0.005",
            "mm = 60000 * 0.5 * 0.005 = 150",
            "liq = 60000 - (3000 - 150) / 0.5 = 54300",
            "",
            "# Hyperliquid exact form:",
            "#   liq = price - side * margin_available / position_size / (1 - l * side)",
            "#   side = 1 long, -1 short ; l = 1 / maintenance_leverage",
            "",
            "# cross mode:",
            "#   margin_available = account_value - total_maintenance_margin",
            "#   recalculated as other positions change"
          ]
        }
      },
      {
        h: "Why the exchange's number can differ from your calculation",
        p: [
          "The exchange's displayed liquidation price includes the opening fee already deducted, funding paid or received, and the maintenance tier that applies at the liquidation price rather than at entry. On cross margin it also includes the PnL of every other position. So a hand calculation using round numbers will be close but not identical to the figure on screen — use the displayed figure for risk planning and the formula for understanding how it moves.",
          "For a position close to liquidation, the gap between the two matters. If you are relying on the displayed number, refresh it after funding settlements and after adding or closing other positions. And remember that the liquidation executes at market against the book, so the fill can be worse than the trigger price shown."
        ],
        ul: [
          "<b>Use the formula to see the levers.</b> Size, margin and maintenance rate all move the trigger.",
          "<b>Cross liquidation is live.</b> It changes with the rest of your account.",
          "<b>Fees and funding are included.</b> The exchange's displayed price already accounts for them.",
          "<b>Trigger price is not fill price.</b> Liquidation sells into the book and can slip."
        ],
        warn: "A calculated liquidation price is only an estimate if the exchange changes margin tiers or if other positions change. Always keep a buffer — a stop-loss above the liquidation price — rather than relying on the liquidation engine to exit at the exact level."
      }
    ],
    faq: [
      {
        q: "How do I calculate the liquidation price of a long futures position?",
        a: "For an isolated long: liquidation price = entry − (margin − maintenance margin) / position size, where maintenance margin is notional times the maintenance margin rate. A short reverses the sign: entry + (margin − maintenance margin) / size."
      },
      {
        q: "How does cross margin change the liquidation price?",
        a: "In cross margin the position's margin becomes the account's available equity — account value minus the maintenance margin of all positions. That figure moves with every other position's PnL, so the liquidation price is a live estimate rather than a fixed number."
      },
      {
        q: "What is Hyperliquid's liquidation price formula?",
        a: "Hyperliquid documents liq_price = price − side × margin_available / position_size / (1 − l × side), with side = 1 for a long and −1 for a short and l = 1 / maintenance leverage for the position's tier. The extra denominator accounts for maintenance margin scaling."
      },
      {
        q: "Why is my liquidation price higher than 1/leverage suggests?",
        a: "Because liquidation triggers when equity falls to the maintenance margin rather than zero, and fees and funding reduce equity. The trigger is therefore closer to entry by the maintenance rate plus costs."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-leverage-liquidation-distance.html",
        t: "Leverage and liquidation distance",
        d: "A shortcut table of how far price can move at each leverage."
      },
      {
        h: "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        t: "Maintenance margin and tiers",
        d: "How the maintenance rate steps up for larger positions."
      },
      {
        h: "/qa/crypto-futures-hyperliquid-liquidation-mechanism.html",
        t: "Hyperliquid liquidation mechanism",
        d: "How the order-book liquidation and backstop vault work."
      }
    ]
  },
  {
    slug: "crypto-futures-negative-wallet-balance-bankruptcy",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Liquidation",
    question: "Why is my futures wallet balance negative, and what is the bankruptcy price?",
    shortQ: "The bankruptcy price is the price at which a position's remaining margin reaches zero — beyond the liquidation price. Normally the liquidation engine closes the position before that and the insurance fund covers any shortfall, so a negative wallet balance only appears when a position gaps past the bankruptcy price or when fees and funding exceeded the remaining equity.",
    title: "Negative Futures Balance and the Bankruptcy Price | AutoCat",
    desc: "The bankruptcy price is where a position's margin hits zero. What it means, how it differs from the liquidation price, and why a balance can go negative.",
    keywords: "bankruptcy price futures, negative futures balance, liquidation vs bankruptcy price, futures wallet negative, insurance fund shortfall, binance negative balance",
    lede: "Two prices sit close together on a leveraged position: the liquidation price, where the exchange starts closing the position, and the bankruptcy price, where the position's remaining margin would be exactly zero. The gap between them is the liquidation fee and the buffer the exchange uses to pay the insurance fund. Understanding the bankruptcy price explains why a negative balance is rare but possible — and why the exchange does not simply take the loss out of your other assets.",
    short: [
      {
        b: "Liquidation price comes first.",
        t: "The exchange starts closing the position when equity reaches the maintenance margin; that price is before the bankruptcy price by the maintenance margin and fees."
      },
      {
        b: "Bankruptcy price is where equity hits zero.",
        t: "If the position were closed exactly at the bankruptcy price, the remaining margin would cover the loss; the liquidation price is set earlier so the engine has a buffer to close the position and pay the insurance fund."
      },
      {
        b: "A negative balance means a gap past bankruptcy.",
        t: "When price jumps through the bankruptcy price before the engine can fill the order, the deficit is covered by the insurance fund and, if needed, auto-deleveraging — but a fast gap can leave a negative or unpaid amount on the account."
      }
    ],
    blocks: [
      {
        h: "Liquidation price vs bankruptcy price",
        p: [
          "The liquidation price is the level where the position's margin balance falls to its maintenance margin. The bankruptcy price is the level where the position's margin balance would be zero — that is, where the position's loss equals the entire margin posted. Since maintenance margin is positive, the liquidation price is always reached before the bankruptcy price; the distance between them is what the exchange keeps to pay the liquidation fee and the insurance fund.",
          "In the simplified isolated long formula, bankruptcy price = entry − margin / size, while liquidation price = entry − (margin − maintenance) / size. Using the example of a 0.5 BTC long at 60,000 USDT with 3,000 USDT margin: bankruptcy price is 60,000 − 6,000 = 54,000 USDT, while the liquidation price with a 0.5% maintenance rate is 54,300 USDT. The 300 USDT gap is the maintenance margin."
        ],
        table: {
          head: [
            "Concept",
            "Formula (isolated long)",
            "Example (0.5 BTC, entry 60,000, margin 3,000)"
          ],
          rows: [
            [
              "Liquidation price",
              "entry − (margin − maintenance) / size",
              "54,300 USDT (0.5% maintenance)"
            ],
            [
              "Bankruptcy price",
              "entry − margin / size",
              "54,000 USDT"
            ],
            [
              "Gap",
              "maintenance / size",
              "300 USDT — buffer for fee and insurance fund"
            ],
            [
              "Insurance fund",
              "Covers shortfall if fill is worse than bankruptcy",
              "Paid from the venue's liquidation surplus pool"
            ],
            [
              "Negative balance",
              "Gap far past bankruptcy, or fees exceeding equity",
              "Rare; covered by insurance fund or ADL in normal conditions"
            ]
          ]
        }
      },
      {
        h: "What happens when the market gaps",
        p: [
          "The engine tries to close the position when the mark price crosses the liquidation price. In a fast market the book can be far away from that price, so the closing orders fill below the bankruptcy price. The loss beyond the remaining margin is absorbed by the insurance fund. If the fund cannot absorb it, the venue uses auto-deleveraging to close profitable opposing positions, which is why traders on the winning side sometimes see a position closed without having asked for it.",
          "A negative wallet balance is the visible edge case: if the venue allows an account to go below zero after a gap, or charges fees and funding that exceed the remaining equity, the account shows a debt. On most major venues the insurance fund and ADL are designed to prevent this from being passed to other users; check the venue's specific rules on negative balance and whether deposits can cover it."
        ],
        code: {
          lines: [
            "# isolated long example: entry 60,000, size 0.5, margin 3,000",
            "liquidation_price = 60000 - (3000 - 150) / 0.5 = 54300",
            "bankruptcy_price  = 60000 - 3000 / 0.5        = 54000",
            "",
            "# if the engine fills the close at 53,500:",
            "loss = (60000 - 53500) * 0.5 = 3,250 USDT",
            "margin covers 3,000 -> shortfall 250 USDT",
            "#   -> insurance fund covers the 250 USDT deficit",
            "",
            "# if the market gaps to 50,000:",
            "loss = (60000 - 50000) * 0.5 = 5,000 USDT",
            "shortfall = 2,000 USDT -> insurance fund, then ADL"
          ]
        }
      },
      {
        h: "How to keep the engine from needing to step in",
        p: [
          "A stop-loss placed above the liquidation price exits as a regular order before the liquidation engine acts, often at a better price and without the liquidation fee. Monitor kept at 2–3x the distance of your stop, or extra margin added to the isolated position, moves the liquidation price further away. Reducing leverage is equivalent to adding margin for the same size.",
          "If you do see a negative balance after a liquidation, read the position history and liquidation record: they show the liquidation price, the fill prices and whether the insurance fund covered a shortfall. On accounts with multiple positions, check whether a cross-margin position drew on the rest of the wallet. And contact support rather than sending additional funds until the record is clear."
        ],
        ul: [
          "<b>Bankruptcy is past liquidation.</b> The engine closes at liquidation price with a maintenance buffer.",
          "<b>Insurance fund covers gaps.</b> A fill below bankruptcy is absorbed by the fund before ADL.",
          "<b>Stops beat liquidation.</b> A stop above the liquidation price avoids the fee and the gap risk.",
          "<b>Read the record.</b> Position history shows the liquidation and bankruptcy detail for any shortfall."
        ],
        warn: "Extreme gap moves during a black-swan event can fill liquidation orders far from the trigger price. Leverage that looks safe in normal markets can leave you with a liquidation fill well below your calculated price; size positions accordingly."
      }
    ],
    faq: [
      {
        q: "What is the bankruptcy price in futures trading?",
        a: "The bankruptcy price is the price at which a position's margin balance would reach zero — where its loss equals all the margin posted. It sits beyond the liquidation price, because the exchange liquidates earlier to keep a maintenance buffer."
      },
      {
        q: "Can my futures wallet balance go negative?",
        a: "It is rare on major venues because liquidation happens at the maintenance margin and the insurance fund covers any shortfall. It can happen after an extreme gap past the bankruptcy price or when fees and funding exceed the remaining equity."
      },
      {
        q: "What happens if a liquidation fills below the bankruptcy price?",
        a: "The shortfall is paid from the exchange's insurance fund. If the fund cannot cover it, the venue uses auto-deleveraging to close profitable opposing positions, so the loss is not passed to unrelated users."
      },
      {
        q: "How do I avoid liquidation gaps?",
        a: "Use lower leverage, add isolated margin, place a stop-loss above the liquidation price and trade pairs with deep liquidity. These reduce the chance that a fast move fills your liquidation far below the trigger price."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-insurance-fund-purpose.html",
        t: "What the insurance fund covers",
        d: "Where the buffer comes from and when it is used."
      },
      {
        h: "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        t: "Liquidation price formula",
        d: "How the liquidation price is derived from margin and maintenance."
      },
      {
        h: "/qa/crypto-binance-futures-adl-auto-deleveraging.html",
        t: "Binance ADL explained",
        d: "What happens when the insurance fund is not enough."
      }
    ]
  },
  {
    slug: "crypto-futures-insurance-fund-purpose",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Liquidation",
    question: "What is the futures insurance fund, and when is it used?",
    shortQ: "The insurance fund is a venue-owned pool of money that absorbs losses when a liquidated position cannot be closed at a price better than its bankruptcy price. It is built from liquidation fees and surplus from liquidations that closed above bankruptcy, and it sits between the liquidated trader and auto-deleveraging of profitable traders.",
    title: "Futures Insurance Fund: What It Covers | AutoCat",
    desc: "An insurance fund absorbs the shortfall when a liquidation closes below the bankruptcy price. How it is funded, when it pays out, and how to read its balance.",
    keywords: "futures insurance fund, crypto insurance fund explained, binance insurance fund, liquidation shortfall, bankruptcy price insurance fund, adl insurance fund",
    lede: "A liquidation is not always a clean close at the liquidation price. In a fast market the closing orders can fill worse than the bankruptcy price — the point where the trader's margin runs out — leaving a hole that neither the trader nor the counterparty should have to fill. The insurance fund is the pool that plugs that hole. Exchanges display its balance publicly because it is the first line of defence before auto-deleveraging touches profitable traders.",
    short: [
      {
        b: "It covers the liquidation shortfall.",
        t: "When a liquidated position is closed at a price worse than the bankruptcy price, the loss beyond the trader's remaining margin is paid from the insurance fund."
      },
      {
        b: "It is filled by liquidation fees and surplus.",
        t: "Liquidation fees and any surplus when a position closes better than the bankruptcy price go into the fund, so it grows during busy liquidation periods."
      },
      {
        b: "ADL comes after the fund.",
        t: "If the fund cannot absorb the shortfall, the exchange uses auto-deleveraging to reduce profitable opposing positions, which is why traders should watch their ADL indicator."
      }
    ],
    blocks: [
      {
        h: "How the insurance fund is built and spent",
        p: [
          "Every liquidation has a theoretical bankruptcy price where the trader's margin reaches zero. If the engine's market orders fill the position at a better price than bankruptcy, the surplus goes to the insurance fund. If they fill worse, the fund pays the deficit. On top of that, most venues charge a liquidation fee — a percentage of the position's notional or remaining margin — which goes to the fund (or is split with the liquidated trader's remaining collateral returned).",
          "On Binance, the USDⓈ-M insurance fund balance is published and can be viewed on the futures insurance fund page; on Hyperliquid there is no clearance fee and the liquidation profit stream, including backstop liquidations through the liquidator vault (part of HLP), goes to the community vault rather than an operator. The exact mechanics differ, but the function is the same: absorb the loss when the market gaps through the liquidation price."
        ],
        table: {
          head: [
            "Event",
            "What happens to the money",
            "Who bears it"
          ],
          rows: [
            [
              "Liquidation fills better than bankruptcy price",
              "Surplus and liquidation fee go into the insurance fund",
              "Fund grows"
            ],
            [
              "Liquidation fills at bankruptcy price",
              "Trader's remaining margin is used; no surplus or deficit",
              "Trader loses remaining margin"
            ],
            [
              "Liquidation fills worse than bankruptcy price",
              "Insurance fund pays the shortfall",
              "Insurance fund"
            ],
            [
              "Shortfall larger than the fund can absorb",
              "Auto-deleveraging closes profitable opposing positions",
              "Profitable traders on the other side"
            ],
            [
              "Hyperliquid backstop liquidation",
              "Position and margin transferred to the liquidator vault (HLP)",
              "Trader loses maintenance margin; HLP takes the position"
            ]
          ]
        }
      },
      {
        h: "Reading the fund balance as a risk gauge",
        p: [
          "The insurance fund balance is often compared with open interest. A fund that is small relative to the notional at risk gives less protection if a large liquidation cascade happens; a fund that is growing steadily is a sign the venue is collecting more than it is paying out. Venues publish the balance and sometimes a history chart on their transparency or proof-of-reserves pages.",
          "A dwindling insurance fund, or news that a venue activated ADL, is a signal that the market experienced a gap larger than the venue's buffer. It does not mean users' deposits are at risk on a well-run venue, but it does mean the counterparty risk in that market was real and the winning side can be trimmed."
        ],
        code: {
          lines: [
            "# simplified insurance fund accounting per liquidation:",
            "notional = size * mark_price",
            "bankruptcy_loss = 0                          # where margin = 0",
            "fill_loss = (entry - fill_price) * size     # for a long",
            "",
            "if fill_loss < bankruptcy_loss:",
            "    surplus = bankruptcy_loss - fill_loss",
            "    insurance_fund += surplus + liquidation_fee",
            "elif fill_loss > bankruptcy_loss:",
            "    deficit = fill_loss - bankruptcy_loss",
            "    insurance_fund -= deficit",
            "    if insurance_fund <= 0:",
            "        auto_deleverage_opposite_profitable_positions()",
            "",
            "# check a venue: Futures -> Insurance Fund balance page"
          ]
        }
      },
      {
        h: "What this means for your own risk",
        p: [
          "You do not pay into the insurance fund directly, but your liquidation fee does, and you benefit from it when the market gaps against someone else. The main personal consequence is the final fallback: if you hold a profitable position on the winning side of a cascade, you can be auto-deleveraged. The ADL indicator on your position shows how likely that is, and it is scored by profitability and leverage.",
          "Keep an eye on the fund when a pair has very high open interest relative to its spot market cap. A thin spot market plus a small insurance fund is the combination where gap losses end up being socialised through ADL."
        ],
        ul: [
          "<b>It is a buffer, not a guarantee.</b> A large enough gap exhausts it and triggers ADL.",
          "<b>Liquidation fees feed it.</b> Busy liquidation days grow the fund.",
          "<b>Hyperliquid has no clearance fee.</b> Its backstop liquidations go through the HLP liquidator vault.",
          "<b>Watch ADL if you are profitable.</b> The fund running dry is what makes ADL active."
        ],
        warn: "Do not assume the insurance fund will always cover your liquidation shortfall. Its size and coverage rules vary by venue and contract, and a position large enough relative to the book can still close well past the bankruptcy price."
      }
    ],
    faq: [
      {
        q: "What is the futures insurance fund?",
        a: "It is a venue-owned pool that absorbs losses when a liquidated position is closed at a price worse than its bankruptcy price. Liquidation fees and surplus from better-than-bankruptcy closes flow into it."
      },
      {
        q: "When is the insurance fund used?",
        a: "When a liquidation fill is worse than the bankruptcy price, the loss beyond the trader's remaining margin is paid from the fund. If the fund cannot absorb it, auto-deleveraging is used on profitable opposing positions."
      },
      {
        q: "Does Hyperliquid have an insurance fund?",
        a: "Hyperliquid has no clearance fee on liquidations; the liquidation profit stream and backstop liquidations go through the liquidator vault, a component strategy of HLP. Traders below two thirds of maintenance margin can be taken over by the vault."
      },
      {
        q: "How do I check an exchange's insurance fund balance?",
        a: "Major venues publish it on their futures transparency or insurance fund page, sometimes with a history chart. Compare it with the open interest on the same contracts to judge how much protection exists."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-negative-wallet-balance-bankruptcy.html",
        t: "Bankruptcy price and negative balance",
        d: "Where the shortfall comes from when price gaps past bankruptcy."
      },
      {
        h: "/qa/crypto-futures-adl-indicator-5-bars.html",
        t: "ADL indicator explained",
        d: "How the exchange ranks profitable positions for auto-deleveraging."
      },
      {
        h: "/qa/crypto-binance-futures-adl-auto-deleveraging.html",
        t: "Binance futures ADL",
        d: "What auto-deleveraging does when the fund runs short."
      }
    ]
  },
  {
    slug: "crypto-futures-adl-indicator-5-bars",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · ADL",
    question: "Why is my futures ADL indicator showing five bars, and how do I lower the risk?",
    shortQ: "Automatic deleveraging (ADL) ranks profitable positions by how much they would contribute to closing a liquidation shortfall; five filled bars means your position is among the first to be cut if the insurance fund runs short. You lower the rank by reducing leverage, trimming position size, adding margin, or taking profit on the position — any move that reduces its profitability or leverage.",
    title: "Five-Bar ADL Indicator in Futures: How to Lower It | AutoCat",
    desc: "The ADL indicator shows how likely your position is to be auto-deleveraged. Five bars means high priority; lower it by cutting leverage, size or unrealized profit.",
    keywords: "adl indicator 5 bars, auto deleveraging indicator, binance adl indicator meaning, reduce adl rank, adl quantile, futures adl risk",
    lede: "Auto-deleveraging is the exchange's last resort when the insurance fund cannot cover a liquidation shortfall: profitable positions on the winning side are closed at the bankruptcy price to keep the venue whole. The ADL indicator on your position is an estimate of how close you are to being cut. It is shown as a row of bars, and five filled bars is the top of the queue — a warning to manage the position before a cascade arrives.",
    short: [
      {
        b: "ADL ranks profitable positions.",
        t: "The indicator scores open positions by profit and leverage; the most profitable, most leveraged positions are queued first to be closed if the exchange needs to deleverage."
      },
      {
        b: "Five bars is the highest priority.",
        t: "Each bar fills as the position moves up the queue. Five filled bars means that in an ADL event your position would be among the first reduced."
      },
      {
        b: "Reducing profit or leverage lowers it.",
        t: "Taking partial profit, trimming size, adding margin, lowering leverage or opening a hedge that offsets the position all reduce the ADL score."
      }
    ],
    blocks: [
      {
        h: "How the ADL queue is scored",
        p: [
          "Binance's ADL quantile ranks positions separately for longs and shorts. A position's rank rises when it has large unrealised profit and high effective leverage (position notional divided by margin balance). The exchange uses the rank to decide which profitable positions are closed against a bankrupt position when the insurance fund cannot cover the shortfall. The liquidation price of the bankrupt position and the bankruptcy price of the opposing positions determine the price at which the ADL closes them.",
          "The indicator has five bars. One or two bars mean the position is low in the queue; four or five mean it is near the top. The score is recalculated as price, margin and PnL change, so a position can jump from two bars to five bars after a sharp move in its favour — exactly when ADL is most likely."
        ],
        table: {
          head: [
            "ADL bars",
            "Queue position",
            "What it means"
          ],
          rows: [
            [
              "1 bar",
              "Lowest priority",
              "Position is unlikely to be selected in an ADL event"
            ],
            [
              "2–3 bars",
              "Middle",
              "Moderate chance if the insurance fund is stressed"
            ],
            [
              "4 bars",
              "High",
              "Position is close to the top of the queue"
            ],
            [
              "5 bars",
              "Highest",
              "Position would be among the first reduced in an ADL event"
            ],
            [
              "No bars / empty",
              "No position or no profit",
              "Not a candidate for ADL"
            ]
          ]
        }
      },
      {
        h: "Actions that lower your ADL rank",
        p: [
          "Anything that reduces unrealised profit per margin lowers the score. Taking partial profit does two things: it locks in gains and leaves a smaller position with less unrealised profit. Adding isolated margin increases the margin balance and reduces effective leverage, which also lowers the quantile. Reducing leverage or moving the position to cross margin with a larger buffer has the same effect.",
          "If you want to keep the exposure, opening a hedge in the same symbol (in hedge mode) or a correlated perp can reduce the net position that is scored, though it adds its own fees and funding. Many traders simply set an alert when the ADL indicator reaches four bars and trim if the position has become very profitable and highly leveraged."
        ],
        code: {
          lines: [
            "# reducing ADL rank:",
            "#   - take partial profit (smaller size, less unrealized PnL)",
            "#   - add isolated margin (more margin per notional = lower leverage)",
            "#   - lower leverage setting before adding to the position",
            "#   - hedge with an opposing position (hedge mode) to cut net exposure",
            "#   - switch to cross margin with a larger equity buffer",
            "",
            "# check your position:",
            "#   Futures -> Positions -> ADL column (5 bars)",
            "#   Binance publishes the ADL quantile explanation on its help page"
          ]
        }
      },
      {
        h: "What an ADL close looks like if it happens",
        p: [
          "An ADL close fills your position at the bankruptcy price of the liquidated opposing position, not at the market price. That can be slightly different from the current mark price, and you receive your margin plus the PnL up to that price. You do not pay a trading fee for the ADL fill in the way you would for a normal close, but the price may not be the best available on the book.",
          "ADL only happens when the insurance fund cannot absorb a shortfall — typically after a very large or very fast move. Most venues publish an ADL history so you can check whether a closed position was liquidated or auto-deleveraged. If your position is closed unexpectedly at a price near the bankruptcy level of another trader, check that record before assuming a bug."
        ],
        ul: [
          "<b>Five bars means top of the queue.</b> Trim or add margin before a cascade arrives.",
          "<b>Profit plus leverage drives the score.</b> A winning leveraged trade rises quickly.",
          "<b>Partial profit is the simplest fix.</b> It reduces both size and unrealized PnL.",
          "<b>ADL fills at the bankruptcy price.</b> Check the position history if a close looks unusual."
        ],
        warn: "A high ADL indicator is not a reason to close a good trade in a calm market, but it is a reason not to hold a large profitable leveraged position through an event with thin liquidity. The exchange can reduce the position without warning."
      }
    ],
    faq: [
      {
        q: "What does the ADL indicator with five bars mean?",
        a: "Five filled bars is the top of the auto-deleveraging queue. If the insurance fund cannot cover a liquidation shortfall, your position would be among the first profitable positions reduced by the exchange."
      },
      {
        q: "How do I reduce my ADL indicator?",
        a: "Take partial profit, trim the position size, add margin to the position, lower leverage, or hedge the exposure. All of these reduce the position's profit or effective leverage that the ADL score is based on."
      },
      {
        q: "When does auto-deleveraging happen?",
        a: "Only when a liquidated position's shortfall exceeds what the insurance fund can cover. The exchange then closes profitable opposing positions at the bankruptcy price until the venue is whole."
      },
      {
        q: "Does ADL charge a fee?",
        a: "ADL closes your position at the bankruptcy price of the liquidated position rather than through the order book. The fill price can differ slightly from the mark price, and you keep the PnL up to that price."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-insurance-fund-purpose.html",
        t: "Insurance fund before ADL",
        d: "The fund that absorbs shortfalls before auto-deleveraging starts."
      },
      {
        h: "/qa/crypto-futures-negative-wallet-balance-bankruptcy.html",
        t: "Bankruptcy price",
        d: "The price at which ADL closes profitable opposing positions."
      },
      {
        h: "/qa/crypto-binance-futures-adl-auto-deleveraging.html",
        t: "Binance futures ADL",
        d: "The existing explainer on why a position gets auto-deleveraged."
      }
    ]
  },

  {
    slug: "crypto-futures-auto-add-margin-binance-mode",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Margin Mode",
    question: "Is there an auto-add margin feature on Binance futures, and how does it work?",
    shortQ: "Not for a position you open yourself: on Binance USDⓈ-M futures, automatic margin top-up exists only inside Futures Grid and Futures DCA bots, and the separate Auto Top-up feature belongs to spot margin, not futures. Bybit (Auto-Margin Replenishment) and MEXC (Auto Margin Addition) do offer a per-position switch for isolated margin.",
    title: "Binance Futures Auto-Add Margin: Does It Exist? | AutoCat",
    desc: "Binance has no auto-add margin switch for manual USDⓈ-M futures positions — only its Grid and DCA bots do. How it compares with Bybit and MEXC auto top-up.",
    keywords: "binance auto add margin futures, auto margin replenishment bybit, auto add margin binance, futures auto top up, isolated margin auto add, binance auto top-up spot margin",
    lede: "Traders often look for an automatic margin top-up for an isolated futures position so that the exchange will move spare balance in before the liquidation price is reached. On Binance, that switch is not available for positions opened by hand. The feature people remember — Auto Top-up — is a spot margin tool, and automatic margin addition on futures is limited to Binance's Grid and DCA bots. Several other exchanges do offer it, which is where the confusion comes from.",
    short: [
      {
        b: "Manual Binance futures positions have no auto-add switch.",
        t: "For a USDⓈ-M futures position opened by hand, adding margin to an isolated position is a manual step; the exchange does not move funds into it automatically before liquidation."
      },
      {
        b: "Bots are the exception.",
        t: "Binance's Futures Grid and Futures DCA bots have their own automatic margin injection so the bot can keep running; it does not cover positions you open yourself in the regular trading interface."
      },
      {
        b: "Bybit and MEXC do provide a switch.",
        t: "Bybit's Auto-Margin Replenishment and MEXC's Auto Margin Addition add margin from your available balance to an isolated position when it approaches liquidation, repeatedly, until the balance is used up."
      }
    ],
    blocks: [
      {
        h: "What Binance actually offers",
        p: [
          "Binance's USDⓈ-M futures trading interface lets you add or remove margin on an isolated position manually: open the position's margin editor, choose Add, enter the amount and confirm. The money comes from the available balance of the futures wallet and the liquidation price updates immediately. Nothing happens automatically if the mark price approaches the liquidation price.",
          "The Auto Top-up label on Binance belongs to spot margin trading, where it can automatically add collateral to a margin loan. For futures, automatic margin management is built into the Futures Grid and DCA bots, which have their own margin logic. An API bot or a third-party service can emulate auto top-up for manual positions, but that requires giving a bot API access and is not an exchange feature."
        ],
        table: {
          head: [
            "Venue / feature",
            "Auto-add margin for manual futures positions?",
            "How it behaves"
          ],
          rows: [
            [
              "Binance USDⓈ-M futures",
              "No",
              "Manual add/remove margin on isolated positions; Auto Top-up is for spot margin"
            ],
            [
              "Binance Futures Grid / DCA bots",
              "Yes, inside the bot",
              "Bot injects margin according to its own rules"
            ],
            [
              "Bybit",
              "Yes — Auto-Margin Replenishment",
              "Isolated margin only; fires when price reaches the liquidation price and repeats until balance runs out"
            ],
            [
              "MEXC",
              "Yes — Auto Margin Addition",
              "Isolated margin; adds from available balance as the position approaches liquidation"
            ],
            [
              "Third-party service",
              "Only with API access",
              "A bot moves funds on your behalf; requires API keys and its own risk controls"
            ]
          ]
        }
      },
      {
        h: "How exchange auto top-up behaves where it exists",
        p: [
          "Bybit's Auto-Margin Replenishment and MEXC's Auto Margin Addition work in isolated margin: when the mark price reaches the liquidation price, the venue transfers enough of your available balance into the position to move the liquidation price further away, and it does so again at each new liquidation price until no available balance remains. If the balance is exhausted, the position is liquidated as usual.",
          "The important catch is timing and scope. The top-up fires at the liquidation price, not before it, so a gap or a very fast move can skip the chance. Once margin has been added, it stays in the position even if the price later recovers; you have to remove it manually. And the whole available balance can be committed to a losing position, which is exactly what isolated margin is otherwise meant to prevent."
        ],
        code: {
          lines: [
            "# manual margin top-up on Binance USDⓈ-M futures:",
            "#   1. Positions tab -> edit margin next to the isolated position",
            "#   2. choose Add, enter the amount from available balance",
            "#   3. confirm; liquidation price updates immediately",
            "",
            "# effect on an isolated long (simplified):",
            "#   liq = entry - (margin - maintenance_margin) / size",
            "#   more margin -> larger subtraction -> lower liq price",
            "",
            "# before relying on any auto feature:",
            "#   - confirm the venue supports it for your margin mode",
            "#   - remember it fires at the liquidation price, not before",
            "#   - check whether added margin stays after the price recovers"
          ]
        }
      },
      {
        h: "Alternatives that do not depend on an exchange switch",
        p: [
          "The most reliable protection is a stop-loss order placed above the liquidation price. A stop is a normal order that exits before the engine acts, so it works regardless of whether the venue offers auto top-up and whether a bot is running. For an isolated position, extra margin added manually has the same effect as auto top-up without committing the entire balance.",
          "If you run a bot, set explicit limits on how much it may add and when it should close the position instead. A bot that keeps adding margin to a losing position converts a bounded isolated trade into an open-ended one. Many traders set an alert at a margin ratio well below the liquidation threshold and decide manually whether to add margin, cut size, or let the stop handle it."
        ],
        ul: [
          "<b>Check the venue and mode.</b> Auto top-up is common on isolated margin at Bybit and MEXC, absent for manual positions on Binance futures.",
          "<b>It fires at liquidation price.</b> A gap can get there before the top-up can act.",
          "<b>Added margin stays.</b> If the price recovers, remove it manually to restore your intended leverage.",
          "<b>A stop-loss works everywhere.</b> Place it above the liquidation price and size the position for it."
        ],
        warn: "Do not assume an exchange feature will protect a leveraged position in a crash. Auto top-up adds risk capital to a losing trade and stops when your available balance is exhausted; a stop-loss order and smaller size are the controls you actually own."
      }
    ],
    faq: [
      {
        q: "Does Binance have auto-add margin on futures?",
        a: "Not for positions you open manually on USDⓈ-M futures. Automatic margin addition exists inside Binance's Futures Grid and Futures DCA bots. The Auto Top-up feature is part of spot margin trading, not futures."
      },
      {
        q: "Which exchanges have auto margin replenishment?",
        a: "Bybit calls it Auto-Margin Replenishment and MEXC calls it Auto Margin Addition. Both work on isolated margin positions, adding from available balance when the position approaches liquidation until the balance runs out."
      },
      {
        q: "How do I add margin to an isolated position on Binance?",
        a: "Open the Positions tab, use the edit icon next to the position's margin, choose Add, enter the amount from your available balance and confirm. The liquidation price is recalculated immediately."
      },
      {
        q: "Is auto-add margin safer than a stop-loss?",
        a: "No. Auto top-up fires only at the liquidation price, can be skipped by a fast gap, and commits your available balance to a losing trade. A stop-loss placed above the liquidation price exits before the engine and caps the loss."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-isolated-vs-cross-margin.html",
        t: "Isolated vs cross margin",
        d: "Why isolated margin caps the loss at the allocated margin."
      },
      {
        h: "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        t: "Maintenance margin and tiers",
        d: "The equity floor that margin top-ups try to keep you above."
      },
      {
        h: "/qa/crypto-futures-margin-ratio-formula-binance.html",
        t: "Binance margin ratio formula",
        d: "How Binance measures how close a position is to liquidation."
      }
    ]
  },
  {
    slug: "crypto-futures-margin-ratio-formula-binance",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Margin",
    question: "How is the futures margin ratio calculated on Binance?",
    shortQ: "On Binance USDⓈ-M futures the margin ratio is maintenance margin divided by margin balance, shown as a percentage. Margin balance is wallet balance plus unrealised PnL (for isolated positions, the isolated wallet balance plus its PnL), and liquidation starts when the margin ratio reaches 100%.",
    title: "Binance Futures Margin Ratio Formula Explained | AutoCat",
    desc: "Binance futures margin ratio = maintenance margin ÷ margin balance. See how margin balance is defined for cross and isolated positions and when liquidation starts.",
    keywords: "binance margin ratio formula, futures margin ratio, maintenance margin / margin balance, binance liquidation 100%, cross margin ratio isolated, margin level futures",
    lede: "The margin ratio is Binance's headline risk number on a futures position or account. Unlike leverage, which is fixed when you open, it moves with price and equity, and the exchange liquidates when it reaches 100%. Because it is a ratio of maintenance margin to margin balance, the way to lower it is to reduce position size, add margin, or let a losing position recover — and the way to misread it is to forget which balance is in the denominator.",
    short: [
      {
        b: "Margin ratio = maintenance margin ÷ margin balance.",
        t: "The numerator is the maintenance margin the open positions require; the denominator is the equity backing them — wallet balance plus unrealised PnL, adjusted for the margin mode."
      },
      {
        b: "Liquidation at 100%.",
        t: "When the ratio reaches 100%, margin balance has fallen to the maintenance margin and the liquidation engine starts closing positions."
      },
      {
        b: "Cross and isolated use different balances.",
        t: "In cross margin the margin balance is the whole futures wallet plus all positions' PnL; in isolated margin it is the position's isolated wallet plus that position's PnL."
      }
    ],
    blocks: [
      {
        h: "The definitions behind the percentage",
        p: [
          "For a cross-margin account, Binance defines margin balance as the account's wallet balance plus unrealised PnL across all positions. Maintenance margin is the sum of each position's notional times its maintenance margin rate for the risk limit tier it sits in. The margin ratio is maintenance margin divided by margin balance. A ratio of 10% means equity is ten times the maintenance requirement; a ratio of 100% means there is no buffer left.",
          "For an isolated position, the same formula applies with the isolated wallet balance plus that position's unrealised PnL in the denominator and its own maintenance margin in the numerator. Adding margin to the isolated position raises the denominator and lowers the ratio; opening a larger position raises both the numerator (more maintenance) and the notional, usually raising the ratio."
        ],
        table: {
          head: [
            "Term",
            "Cross margin",
            "Isolated margin"
          ],
          rows: [
            [
              "Margin balance",
              "Wallet balance + unrealised PnL of all positions",
              "Isolated wallet balance + that position's unrealised PnL"
            ],
            [
              "Maintenance margin",
              "Sum of each position's maintenance margin",
              "The position's notional × maintenance rate"
            ],
            [
              "Margin ratio",
              "Maintenance margin ÷ margin balance",
              "Maintenance margin ÷ isolated margin balance"
            ],
            [
              "Liquidation trigger",
              "Ratio reaches 100%",
              "Ratio reaches 100%"
            ],
            [
              "What moves the ratio down",
              "Profits, adding funds to the futures wallet, closing positions",
              "Adding isolated margin, reducing size, price moving in your favour"
            ]
          ]
        }
      },
      {
        h: "A worked example",
        p: [
          "Take a cross account with 5,000 USDT wallet balance and one long BTCUSDT position of 20,000 USDT notional at a 0.5% maintenance rate. Maintenance margin is 100 USDT. With no unrealised PnL, the margin ratio is 100 / 5,000 = 2%. If the position loses 4,600 USDT in unrealised PnL, margin balance falls to 400 USDT and the ratio rises to 100 / 400 = 25%. If the loss reaches 4,900 USDT, margin balance is 100 USDT, the ratio hits 100% and liquidation begins.",
          "On Binance's interface the margin ratio and the estimated liquidation price are shown together on the position row. The margin ratio is the more direct warning: a ratio climbing toward 100% during a losing trade is the same information as price approaching the liquidation price, in a form that also accounts for fees and funding."
        ],
        code: {
          lines: [
            "# Binance USDⓈ-M futures margin ratio:",
            "#   margin_ratio = maintenance_margin / margin_balance",
            "#   maintenance_margin = sum(notional_i * maintenance_rate_i)",
            "#   margin_balance (cross) = wallet_balance + sum(unrealized_pnl)",
            "#   margin_balance (isolated) = isolated_wallet + position_unrealized_pnl",
            "",
            "# example (cross):",
            "notional = 20,000 ; maintenance_rate = 0.005 -> mm = 100",
            "wallet = 5,000 ; unrealized = 0   -> ratio = 100 / 5,000 = 2%",
            "unrealized = -4,600 -> balance = 400 -> ratio = 100 / 400 = 25%",
            "unrealized = -4,900 -> balance = 100 -> ratio = 100 / 100 = 100% -> liquidation"
          ]
        }
      },
      {
        h: "Common reasons the number looks wrong",
        p: [
          "Traders comparing their own calculation with Binance's number usually miss one of three things: the maintenance rate of the risk limit tier (larger positions have higher rates), the unrealised PnL of other positions in cross mode, or open orders that reserve margin and reduce available balance. On isolated positions, funding payments and fees change the isolated wallet balance between settlements, so the ratio moves slightly even without price changes.",
          "It also differs from the 'margin level' shown on spot margin accounts, which is equity divided by debt. Futures margin ratio is the inverse kind of measure — higher is worse. If your ratio is rising and you want to bring it down, the options are to add margin (manual transfer to an isolated position or into the cross wallet), reduce position size, or close positions that are losing."
        ],
        ul: [
          "<b>Numerator is maintenance, denominator is equity.</b> Higher ratio means closer to liquidation.",
          "<b>Check the tier.</b> Larger notional raises the maintenance rate and the ratio.",
          "<b>Cross includes other positions.</b> One position's loss raises the whole account's ratio.",
          "<b>Isolated ratio ignores the rest of the wallet.</b> Adding isolated margin lowers it."
        ],
        warn: "A margin ratio that is climbing quickly can reach 100% during a fast move before you can add funds. Use a stop-loss or pre-set margin so the ratio does not decide the outcome for you."
      }
    ],
    faq: [
      {
        q: "What is the formula for the margin ratio on Binance futures?",
        a: "Margin ratio = maintenance margin ÷ margin balance. Maintenance margin is the sum of each position's notional times its maintenance margin rate; margin balance is wallet balance plus unrealised PnL for cross positions, or the isolated wallet plus its PnL for isolated positions."
      },
      {
        q: "At what margin ratio does Binance liquidate?",
        a: "When the margin ratio reaches 100%, margin balance has fallen to the maintenance margin requirement and the liquidation engine begins closing positions. The exact trigger price shown on the position reflects the same calculation with fees."
      },
      {
        q: "Why is my margin ratio higher than I calculated?",
        a: "Check the maintenance margin rate for your risk limit tier, any unrealised PnL on other cross-margin positions, open orders reserving margin, and funding or fees paid since you opened the position."
      },
      {
        q: "Does adding margin lower the margin ratio?",
        a: "Yes. Adding isolated margin raises the denominator for that position, lowering its ratio and moving the liquidation price away. In cross margin, transferring funds into the futures wallet raises the account's margin balance."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        t: "Maintenance margin and tiers",
        d: "How the numerator in the margin ratio is set."
      },
      {
        h: "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        t: "Liquidation price formula",
        d: "How the ratio turns into a price level on the chart."
      },
      {
        h: "/qa/crypto-bybit-unified-trading-margin-liq.html",
        t: "Bybit unified account liquidation",
        d: "How a different venue calculates its margin ratio across positions."
      }
    ]
  },
  {
    slug: "crypto-futures-one-way-vs-hedge-position-mode",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Position Mode",
    question: "What is the difference between one-way mode and hedge mode in futures?",
    shortQ: "In one-way mode you hold a single net position per contract — buying while short reduces the short, and adding more just grows the same position. In hedge mode you can hold a long and a short position on the same contract at the same time, each with its own size, margin, leverage and liquidation price, which is how traders run hedged or grid strategies.",
    title: "One-Way vs Hedge Position Mode in Futures | AutoCat",
    desc: "One-way mode nets everything into one position per contract. Hedge mode keeps separate long and short positions with their own margin and liquidation prices.",
    keywords: "one-way mode vs hedge mode, binance hedge mode, futures position mode, hedge mode long and short same contract, one-way mode futures, position mode change",
    lede: "Position mode decides whether a futures contract can hold one net position or two separate ones. Most beginners trade in one-way mode without noticing it: every buy and sell simply changes one signed position. Hedge mode, used by grid bots and by traders who want to be long and short the same coin at once, splits the contract into independent long and short slots with separate margin and separate liquidation prices.",
    short: [
      {
        b: "One-way mode: one net position per contract.",
        t: "Orders in the opposite direction reduce or flip the single position; there is one entry price, one size and one liquidation price per symbol."
      },
      {
        b: "Hedge mode: separate long and short slots.",
        t: "You can open a long and a short on the same contract simultaneously, each with its own size, margin, leverage and liquidation price, and close them independently with reduce-only orders."
      },
      {
        b: "Switching modes needs a flat position.",
        t: "Exchanges require no open positions or orders on the symbol — or the whole account — before you can switch the position mode; existing positions must be closed first."
      }
    ],
    blocks: [
      {
        h: "How the two modes treat orders",
        p: [
          "In one-way mode, a BUY order on a symbol where you are short reduces the short by that amount (or flips you to long if it is larger), and a SELL reduces a long. There is a single position with a single average entry price. This is the default on Binance, Bybit and OKX and is easiest to reason about for directional trades.",
          "In hedge mode, every order is tagged as opening or closing a long or a short. A buy can open a new long while you already hold a short; a sell can open a new short while you hold a long. Each side has its own margin and leverage settings on some venues, and the two positions do not net against each other for PnL and liquidation. Grid trading bots and market makers use hedge mode to hold both sides at once."
        ],
        table: {
          head: [
            "Feature",
            "One-way mode",
            "Hedge mode"
          ],
          rows: [
            [
              "Positions per contract",
              "One (net long or net short or flat)",
              "Up to two: one long and one short"
            ],
            [
              "Order effect",
              "Opposite orders reduce or flip the position",
              "Orders are marked open-long, close-long, open-short or close-short"
            ],
            [
              "Margin and liquidation",
              "One margin and one liquidation price per contract",
              "Separate margin and liquidation per side (depending on venue)"
            ],
            [
              "Reduce-only orders",
              "Close or reduce the net position",
              "Close or reduce the position on the specified side"
            ],
            [
              "Best for",
              "Directional trading, simple risk",
              "Grid bots, hedged exposure, simultaneous long and short"
            ]
          ]
        }
      },
      {
        h: "Why mode selection causes order errors",
        p: [
          "Most 'order rejected' errors after switching account settings come from the position mode. In hedge mode, an order that does not specify a position side (LONG or SHORT) is rejected; an API client written for one-way mode will send orders without the positionSide field and fail. In one-way mode, sending a positionSide field is rejected or ignored depending on the venue. The same applies to reduce-only orders: in hedge mode they must target the correct side.",
          "Switching modes itself can fail if there is an open position or open order on the contract, or if another account setting is incompatible — Binance, for example, asks you to close all positions and cancel all orders before changing the position mode for a symbol. Some venues require the whole account to be flat, and some make position mode an account-wide setting rather than per symbol."
        ],
        code: {
          lines: [
            "# one-way mode order (Binance futures API):",
            "#   side = BUY or SELL",
            "#   positionSide = BOTH (or omitted)",
            "#   -> affects the single net position",
            "",
            "# hedge mode order:",
            "#   side = BUY or SELL",
            "#   positionSide = LONG or SHORT",
            "#   -> BUY + LONG opens/increases long",
            "#   -> SELL + SHORT opens/increases short",
            "#   -> SELL + LONG closes/reduces long",
            "#   -> BUY + SHORT closes/reduces short",
            "",
            "# switching mode: close positions + cancel orders first,"
          ]
        }
      },
      {
        h: "Choosing a mode",
        p: [
          "For a single directional trade, one-way mode is simpler and avoids the extra tagging errors. Hedge mode is useful when you want to hold a long and a short at the same time — for example a grid bot that buys and sells around a price, a delta-neutral position, or a hedge on an existing spot holding. In hedge mode, remember that the two sides are margined separately on many venues, so the account may hold twice the notional and pay twice the fees and funding.",
          "If you switch modes on an account that is already in use, check your API clients and bots first: position mode is stored in the order payload and a mismatch is a common reason a bot that worked yesterday fails today after someone flipped the setting in the app."
        ],
        ul: [
          "<b>One-way nets everything.</b> A sell against a long reduces it; you cannot hold both sides.",
          "<b>Hedge mode needs side tags.</b> Every order must say whether it is long or short side.",
          "<b>Close before switching.</b> Exchanges require no open positions or orders to change mode.",
          "<b>Check bots after switching.</b> API clients written for one mode fail in the other."
        ],
        warn: "In hedge mode, holding both a long and a short on the same contract does not reduce your fees or funding — each side is charged separately and you can lose on both through fees and funding even when the market moves sideways."
      }
    ],
    faq: [
      {
        q: "What is the difference between one-way and hedge mode in futures?",
        a: "One-way mode keeps a single net position per contract — opposite orders reduce or flip it. Hedge mode allows a separate long and a separate short position on the same contract at the same time, each with its own size, margin and liquidation price."
      },
      {
        q: "Can I hold a long and a short on the same coin in one-way mode?",
        a: "No. In one-way mode the positions net into one. To hold both at the same time you need hedge mode, where orders are tagged with the position side (long or short)."
      },
      {
        q: "Why was my futures order rejected after I changed position mode?",
        a: "In hedge mode every order must include a position side (LONG or SHORT), while one-way mode expects a single net position. An order or API client written for the other mode is rejected or misrouted. Check the position mode and the order payload."
      },
      {
        q: "How do I switch between one-way and hedge mode?",
        a: "Close all open positions and cancel all open orders on the symbol or account (venues differ on whether it is per symbol or account-wide), then change the position mode in the preferences or position mode menu."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-reduce-only-order-rejected.html",
        t: "Reduce-only orders rejected",
        d: "Why reduce-only orders fail in the wrong position mode or side."
      },
      {
        h: "/qa/crypto-futures-post-only-ioc-fok-gtc-orders.html",
        t: "Futures order types",
        d: "Post Only, IOC, FOK and GTC and how they fill."
      },
      {
        h: "/qa/crypto-futures-isolated-vs-cross-margin.html",
        t: "Isolated vs cross margin",
        d: "How margin is allocated per position or account-wide."
      }
    ]
  },
  {
    slug: "crypto-futures-multi-assets-mode-collateral-haircut",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Margin Mode",
    question: "What is multi-assets mode in Binance futures, and how does the collateral haircut work?",
    shortQ: "Multi-Assets Mode lets several assets in your USDⓈ-M futures wallet — USDT, USDC, BTC, ETH, BNB and others — count as shared collateral across USDT- and USDC-margined contracts. Each asset is counted at a collateral value ratio below 100%: BTC, ETH and BNB at 95%, FDUSD at about 98.9%, USDT and USDC near 99.99%; it exists only in cross margin, and negative balances trigger automatic conversion of your other assets.",
    title: "Binance Multi-Assets Mode and Collateral Haircut | AutoCat",
    desc: "Multi-Assets Mode lets BTC, ETH, BNB and stablecoins back USDⓈ-M futures positions at a haircut: 95% for BTC/ETH/BNB, near 100% for USDT and USDC. Cross margin only.",
    keywords: "binance multi-assets mode, collateral value ratio, multi-assets mode haircut, binance futures multi asset collateral, BNB collateral 95%, cross margin only, auto-exchange negative balance",
    lede: "By default a USDT-margined futures position is backed by USDT only. Multi-Assets Mode removes that restriction: eligible coins already in the USDⓈ-M futures wallet count toward margin at a discounted value set by the exchange. The discount, called the collateral value ratio, is the price of letting a volatile coin back your positions — if the coin falls, your margin shrinks along with the position's PnL.",
    short: [
      {
        b: "Several assets become one collateral pool.",
        t: "Multi-Assets Mode counts eligible coins in the USDⓈ-M futures wallet toward margin for both USDT- and USDC-margined contracts, with unrealised PnL able to offset across assets."
      },
      {
        b: "Each asset is discounted.",
        t: "Binance applies a collateral value ratio: BTC, ETH and BNB count at about 95%, FDUSD at about 98.9%, USDT and USDC at about 99.99%, and BNFCR at 100% — so $1,000 of BNB counts as roughly $950 of margin."
      },
      {
        b: "Cross margin only, and negative balances auto-convert.",
        t: "Multi-Assets Mode does not support isolated margin, and if one asset's balance goes negative past a threshold Binance automatically converts other assets in the wallet to cover it, applying a conversion haircut."
      }
    ],
    blocks: [
      {
        h: "How the collateral value ratio works",
        p: [
          "In single-asset mode, a USDT-margined contract is margined in USDT and a USDC-margined contract in USDC, and other coins in the wallet do not help. In multi-assets mode, every eligible coin in the USDⓈ-M futures wallet is valued in USD and multiplied by its collateral value ratio. The sum, plus unrealised PnL, forms the margin balance for all positions, and the account must keep that above the total maintenance margin.",
          "The ratio is a haircut against price volatility and liquidation risk: a coin that can fall 10% while it backs a losing trade gives less protection than a stablecoin. Binance publishes the current ratios and transfer limits on its Multi-Assets trading rules page; the ratios below are an illustration from the published table and can change."
        ],
        table: {
          head: [
            "Asset",
            "Collateral value ratio (illustrative)",
            "$1,000 market value counts as"
          ],
          rows: [
            [
              "USDT / USDC",
              "about 99.99%",
              "about $999.90"
            ],
            [
              "FDUSD",
              "about 98.90%",
              "about $989"
            ],
            [
              "BTC / ETH / BNB",
              "about 95%",
              "about $950"
            ],
            [
              "BNFCR",
              "100%",
              "$1,000"
            ],
            [
              "Liquid staked / yield stablecoins",
              "about 99.9%",
              "about $999"
            ]
          ]
        }
      },
      {
        h: "A worked example of the double hit in a sell-off",
        p: [
          "Suppose the futures wallet holds 1,000 USDT and BNB worth 1,000 USD. Under multi-assets mode at a 95% collateral ratio, the margin balance is 1,000 + 950 = 1,950 USD. Open a 3,000 USD notional long at 5x; initial margin is 600 USD and the account has room to spare. Now the market drops 8% and BNB falls with it to 920 USD, counting at 95% as 874 USD.",
          "The long loses 240 USD of unrealised PnL and the BNB collateral loses 76 USD of counted value. The margin balance falls from 1,950 to 1,634 USD — more than the 240 USD loss the position alone would have caused. In a broad sell-off, the coin backing the trade falls at the same time as the trade loses, which is the extra risk multi-assets mode adds."
        ],
        code: {
          lines: [
            "# multi-assets mode margin balance (illustrative):",
            "margin_balance = sum(asset_qty_i * price_i * collateral_ratio_i) + unrealized_pnl",
            "",
            "# example:",
            "USDT 1,000           * 99.99% = 999.90",
            "BNB  1,000 USD value * 95%    = 950.00",
            "initial margin balance          = 1,949.90 USD",
            "",
            "# market -8%, BNB -8%:",
            "long PnL -240 USD ; BNB value 920 * 95% = 874",
            "new margin balance = 999.90 + 874 - 240 = 1,633.90 USD",
            "# loss from collateral value alone = 76 USD",
            "",
            "# switching: Futures -> Preferences -> Asset Mode -> Single / Multi"
          ]
        }
      },
      {
        h: "Negative balances and automatic conversion",
        p: [
          "In multi-assets mode, PnL is booked in the quote asset of the contract: a USDT-margined contract loses or gains USDT, and a USDC-margined contract loses or gains USDC. If the wallet has no USDT and the USDT balance goes negative past a threshold, Binance automatically converts other assets in the wallet to USDT to cover it. The converted asset is valued with an extra conversion haircut, so the amount taken is slightly larger than the debt.",
          "The auto-conversion thresholds and haircuts depend on the asset and VIP level and are published on Binance's help pages. To avoid a forced conversion, transfer the needed quote asset into the futures wallet yourself before the negative balance reaches the threshold. Turning multi-assets mode off requires no open positions or orders under some venue rules, so plan the switch when flat."
        ],
        ul: [
          "<b>Only cross margin.</b> Isolated positions are not supported in multi-assets mode.",
          "<b>Non-stable collateral is discounted.</b> BTC, ETH and BNB count at about 95%.",
          "<b>Prices move together in a crash.</b> Losing positions and falling collateral shrink margin from both sides.",
          "<b>Negative balances auto-convert.</b> Top up the quote asset yourself to avoid the haircut on conversion."
        ],
        warn: "Multi-assets mode lets a coin you did not plan to sell back a leveraged position. In a sharp market-wide drop, the collateral's value falls at the same time as the position's PnL, which can bring liquidation faster than a single-asset account with the same notional."
      }
    ],
    faq: [
      {
        q: "What is Multi-Assets Mode on Binance futures?",
        a: "It is a USDⓈ-M futures account setting that lets multiple eligible coins (USDT, USDC, BTC, ETH, BNB and others) count as shared collateral for USDT- and USDC-margined contracts. It is available only with cross margin."
      },
      {
        q: "What is the collateral value ratio?",
        a: "It is the haircut Binance applies to each asset when valuing it as collateral: about 95% for BTC, ETH and BNB, about 98.9% for FDUSD and about 99.99% for USDT and USDC. So $1,000 of BNB counts as about $950 of margin."
      },
      {
        q: "Why did Binance convert my BTC to USDT automatically?",
        a: "In multi-assets mode, if a quote-asset balance goes negative past the auto-conversion threshold, Binance converts other wallet assets to cover it. The conversion applies its own haircut, so slightly more than the debt is converted."
      },
      {
        q: "Can I use isolated margin in multi-assets mode?",
        a: "No. Multi-Assets Mode supports only cross margin. To open an isolated position, switch the account back to single-asset mode and close or cancel incompatible positions and orders first."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-isolated-vs-cross-margin.html",
        t: "Isolated vs cross margin",
        d: "Why multi-assets mode only exists in cross margin."
      },
      {
        h: "/qa/crypto-futures-margin-ratio-formula-binance.html",
        t: "Margin ratio on Binance",
        d: "How the discounted collateral value enters the margin ratio."
      },
      {
        h: "/qa/crypto-okx-unified-account-margin-ratio.html",
        t: "OKX unified account margin ratio",
        d: "Another venue's version of a shared multi-currency margin pool."
      }
    ]
  },
  {
    slug: "crypto-futures-realized-vs-unrealized-pnl-average-cost",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · PnL",
    question: "What is the difference between realized and unrealized PnL, and how is the average entry price set?",
    shortQ: "Unrealized PnL is the paper profit or loss on open positions measured against the mark price; realized PnL is locked in when a position is reduced or closed and equals the difference between exit and entry price times size, plus funding and minus fees. The average entry price is the size-weighted average of all fills that opened or added to the position, recalculated whenever you increase it at a different price.",
    title: "Realized vs Unrealized PnL in Futures | AutoCat",
    desc: "Realized PnL is locked in when you close; unrealized PnL is the open position marked to market. How average entry price, fees and funding fit in.",
    keywords: "realized vs unrealized pnl futures, average entry price calculation, unrealized pnl mark price, futures pnl formula, binance realized pnl, position pnl fees funding",
    lede: "Every futures position has two PnL numbers: the profit or loss you would lock in if you closed right now, and the amount already booked from earlier closes. They are calculated on different prices — the mark price for open exposure, the actual fills and settlements for realized amounts — and the average entry price sits underneath both. Misunderstanding which number includes fees and funding is behind most 'my PnL doesn't match my calculation' questions.",
    short: [
      {
        b: "Unrealized PnL moves with the mark price.",
        t: "For an open long, unrealized PnL = (mark price − entry price) × position size; for a short it is (entry price − mark price) × size. It changes continuously and is not yours until closed."
      },
      {
        b: "Realized PnL is booked on closes and funding.",
        t: "Closing or reducing a position realizes the price difference on the closed size; funding payments and trading fees are also booked and are part of your net result."
      },
      {
        b: "Average entry price is a weighted average of opens.",
        t: "Adding to a position at a new price recalculates the entry as (old size × old entry + new size × new price) / total size; reducing a position at most venues leaves the average entry unchanged."
      }
    ],
    blocks: [
      {
        h: "The formulas behind the two numbers",
        p: [
          "Unrealized PnL is marked to the exchange's mark price, not the last trade. On an isolated long of 0.5 BTC entered at 60,000 USDT with the mark at 61,000, the unrealized PnL is (61,000 − 60,000) × 0.5 = 500 USDT. It is a snapshot: every price tick changes it, and it is the number feeding the margin ratio.",
          "Realized PnL is recorded when the position size goes down. If you close 0.2 BTC of that long at 61,500, the realized PnL on the closed part is (61,500 − 60,000) × 0.2 = 300 USDT, and the remaining 0.3 BTC keeps the same 60,000 entry price. Funding payments are booked into realized PnL as they settle, and trading fees are shown separately or netted depending on the venue. Many venues show 'net PnL' which includes all of them and 'price PnL' which does not."
        ],
        table: {
          head: [
            "Term",
            "Formula (long)",
            "When it changes"
          ],
          rows: [
            [
              "Unrealized PnL",
              "(mark price − entry price) × size",
              "Every price tick"
            ],
            [
              "Realized PnL",
              "(exit price − entry price) × closed size",
              "On partial or full close"
            ],
            [
              "Average entry price",
              "(Σ price_i × size_i) / total size for opening fills",
              "When adding size; unchanged on partial close (most venues)"
            ],
            [
              "Funding",
              "Notional × funding rate at settlement",
              "Each funding timestamp while the position is open"
            ],
            [
              "Trading fee",
              "Notional × fee rate",
              "On each fill"
            ],
            [
              "Net PnL",
              "Price PnL − fees ± funding",
              "Continuously and at settlement"
            ]
          ]
        }
      },
      {
        h: "How adding to a position changes the average entry",
        p: [
          "Suppose you open a 1 BTC long at 60,000 USDT and later add 0.5 BTC at 63,000. The new average entry is (1 × 60,000 + 0.5 × 63,000) / 1.5 = 61,000 USDT. The position now shows a single entry price, and its liquidation price and unrealized PnL are calculated from that weighted average. The same applies in reverse when adding to a short: the average entry rises.",
          "Reducing a position without closing it usually does not change the average entry price — the remaining units still carry the same average cost. Some venues offer a 'breakeven price' or 'ROE' display that includes fees and funding; that figure will be worse than the entry price for a long and will drift as funding is paid. If your entry price appears to have changed after a partial close, check whether you actually opened additional size, whether the venue uses a different accounting method, or whether you are looking at the breakeven price instead."
        ],
        code: {
          lines: [
            "# average entry price when adding to a long:",
            "#   new_entry = (size_old * entry_old + size_new * price_new) / (size_old + size_new)",
            "",
            "1.0 BTC @ 60,000 + 0.5 BTC @ 63,000",
            "new_entry = (1 * 60,000 + 0.5 * 63,000) / 1.5 = 61,000 USDT",
            "",
            "# partial close keeps the entry price (most venues):",
            "#   close 0.5 BTC at 62,000 -> realized = (62,000 - 61,000) * 0.5",
            "#   remaining 1.0 BTC still shows entry 61,000",
            "",
            "# unrealized pnl (long) = (mark - entry) * size",
            "# realized pnl (close)  = (exit - entry) * closed_size"
          ]
        }
      },
      {
        h: "Why your PnL differs from the chart arithmetic",
        p: [
          "The most common gaps are the mark price versus last price (unrealized PnL uses mark), fees and funding that are not included in the price PnL line, and the difference between closing part of a position and all of it. A position that was opened in several fills also has an entry price that reflects the weighted average, not the first fill you remember.",
          "For record keeping, use the exchange's transaction history rather than the position screen: it lists each fill, fee and funding entry with timestamps, which is what a tax calculation or a PnL reconciliation needs. The position screen is a live estimate that will change until the position is closed."
        ],
        ul: [
          "<b>Unrealized uses mark price.</b> The last traded price on the chart is not the mark.",
          "<b>Adding changes entry, reducing does not.</b> Opening more size at a new price re-weights the entry price.",
          "<b>Fees and funding are separate.</b> Check whether the number on screen is price PnL or net PnL.",
          "<b>Use transaction history for records.</b> Each fill, fee and funding entry is listed with a timestamp."
        ],
        warn: "A positive unrealized PnL is not cash until the position is closed, and funding settlements and fees can reduce the eventual realized amount. Do not size other obligations on unrealized gains."
      }
    ],
    faq: [
      {
        q: "What is the difference between realized and unrealized PnL in futures?",
        a: "Realized PnL is locked in when a position is closed or reduced and when funding or fees are booked. Unrealized PnL is the paper gain or loss on open positions measured against the mark price."
      },
      {
        q: "How is the average entry price calculated when I add to a position?",
        a: "It is the size-weighted average of the opening fills: (old size × old entry + new size × new price) / total size. Reducing a position without closing it usually leaves the average entry price unchanged."
      },
      {
        q: "Why doesn't my realized PnL match (exit − entry) × size?",
        a: "Because realized PnL includes or excludes fees and funding depending on the figure you read, and the entry price is a weighted average if you opened in several fills. Check the transaction history for the exact fills, fees and funding entries."
      },
      {
        q: "Does unrealized PnL count toward my margin?",
        a: "Yes. Margin balance includes unrealized PnL on open positions, so a loss lowers margin balance and raises the margin ratio, while a profit increases the buffer until it is realized."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-entry-price-changed-after-adding-margin.html",
        t: "Why entry price changed",
        d: "Adding margin versus adding size: which one moves the entry price."
      },
      {
        h: "/qa/crypto-futures-funding-rate-who-pays-whom.html",
        t: "Who pays funding",
        d: "How funding payments become part of realized PnL."
      },
      {
        h: "/qa/crypto-gmx-v2-order-execution-fee.html",
        t: "GMX execution fees",
        d: "How fees and price impact reduce a perp trade's net result."
      }
    ]
  },

  {
    slug: "crypto-futures-entry-price-changed-after-adding-margin",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · PnL",
    question: "Why did my futures entry price change after I added margin or partially closed?",
    shortQ: "Adding margin or a partial close usually does not change the average entry price on most exchanges: adding margin only moves the liquidation price, and reducing size keeps the remaining units at the same average cost. The entry price changes when you add size at a different price — it is recalculated as a weighted average of the opening fills — or when you are looking at a breakeven price that also includes fees and funding.",
    title: "Why Futures Entry Price Changes After Adding Margin | AutoCat",
    desc: "Adding margin moves liquidation price, not entry price. Entry changes when you add size at a new price; breakeven price also absorbs fees and funding.",
    keywords: "futures entry price changed, average entry price after partial close, add margin entry price, breakeven price vs entry price, binance position entry price, bybit entry price change",
    lede: "A trader adds margin to an isolated position to push the liquidation price away and then sees two prices on the position that do not match what they remember. Usually the entry price is unchanged and the display they are reading is either the new liquidation price or a breakeven price that rolls fees and funding into the cost. There are real cases where the entry price does change — adding size at a different price, or a venue-specific accounting rule — and knowing which one applies avoids a lot of confusion.",
    short: [
      {
        b: "Adding margin only moves the liquidation price.",
        t: "Margin is collateral, not a purchase: adding it raises the margin balance and moves the liquidation price away while the average entry price and position size stay the same."
      },
      {
        b: "Adding size recalculates the entry as a weighted average.",
        t: "If you open more of the same position at a different price, the new entry is (old size × old entry + new size × new price) / total size; this is a real change in the average cost."
      },
      {
        b: "A partial close normally keeps the entry.",
        t: "Reducing a position without closing it leaves the remaining units at the same average entry on major venues; a breakeven price shown next to it will drift because it also includes fees and funding."
      }
    ],
    blocks: [
      {
        h: "Which action changes which number",
        p: [
          "A futures position has several numbers that look similar: entry price (average fill price of the opening trades), mark price (current valuation), liquidation price (where the engine closes it), and sometimes breakeven price or opening price with fees. Adding margin touches only the liquidation price. Changing leverage before opening touches the margin required and therefore the liquidation price. Adding to the position touches the entry price and the liquidation price. Reducing the position realizes PnL and leaves the entry price on the remainder on most venues.",
          "The breakeven price is the one most often mistaken for the entry price. It is the price at which closing the position would return exactly zero after the fees already paid and the funding already charged, so it moves every time a funding settlement happens. On a long with positive funding, the breakeven price drifts above the entry price over time; the entry price itself does not move."
        ],
        table: {
          head: [
            "Action",
            "Entry price",
            "Position size",
            "Liquidation price"
          ],
          rows: [
            [
              "Add isolated margin",
              "Unchanged",
              "Unchanged",
              "Moves further from the entry"
            ],
            [
              "Remove isolated margin",
              "Unchanged",
              "Unchanged",
              "Moves closer to the entry"
            ],
            [
              "Add to the position at a new price",
              "Recalculated as weighted average",
              "Increases",
              "Recalculated"
            ],
            [
              "Partial close",
              "Usually unchanged on the remainder",
              "Decreases",
              "Reaches a new level or stays depending on margin mode"
            ],
            [
              "Funding settlement",
              "Unchanged",
              "Unchanged",
              "Slightly changes as equity changes"
            ],
            [
              "Switch isolated to cross (when flat only)",
              "Unchanged on new position",
              "Applies to whole wallet",
              "Based on account equity"
            ]
          ]
        }
      },
      {
        h: "Worked example: adding margin versus adding size",
        p: [
          "Suppose you are long 0.5 BTC at 60,000 USDT with 3,000 USDT isolated margin and a liquidation price around 54,300. Adding 1,000 USDT of margin leaves the entry at 60,000 and the size at 0.5 BTC; the liquidation price falls to about 52,300 because the margin term in the formula grew. Now suppose instead you open another 0.5 BTC at 62,000. The position becomes 1.0 BTC with an average entry of (0.5 × 60,000 + 0.5 × 62,000) / 1.0 = 61,000 USDT, and the liquidation price is recalculated from 61,000 and the new total margin.",
          "If you then close 0.4 BTC at 63,000, the realized PnL is (63,000 − 61,000) × 0.4 = 800 USDT, and the remaining 0.6 BTC still shows an entry of 61,000 on Binance and most other venues. The breakeven price displayed next to it may be slightly above 61,000 because fees and any funding are included."
        ],
        code: {
          lines: [
            "# add margin (no size change):",
            "entry = 60,000 (unchanged) ; liq moves away",
            "",
            "# add size at a new price:",
            "#   existing 0.5 BTC @ 60,000 + new 0.5 BTC @ 62,000",
            "entry = (0.5*60000 + 0.5*62000) / 1.0 = 61,000 USDT",
            "",
            "# partial close:",
            "#   close 0.4 BTC @ 63,000 -> realized = (63,000 - 61,000) * 0.4",
            "#   remaining 0.6 BTC entry still 61,000",
            "",
            "# breakeven price = entry +/- fees and funding per unit (venue display)"
          ]
        }
      },
      {
        h: "When the venue really does change the entry on a reduction",
        p: [
          "Some exchanges or contract types use different accounting — for instance, average cost may be recalculated after a partial close if the venue treats the close as resetting the lot, or when a position is flipped from long to short in one-way mode. In one-way mode, a sell larger than your long closes the long and opens a short; the short starts with the fill price of the excess, so the entry number can look sudden. In hedge mode the long and short sides are separate and closing one does not affect the other's entry.",
          "If you see an unexpected entry price, check the position history and trade history for the fills and the order in which they were booked. The position history shows the average price after each fill, which makes it clear whether a fill increased the size or only reduced it."
        ],
        ul: [
          "<b>Margin vs size.</b> Adding margin changes liquidation price; adding size changes the entry.",
          "<b>Breakeven is not entry.</b> A breakeven price includes fees and funding and drifts over time.",
          "<b>Partial close keeps the entry on major venues.</b> Check position history to confirm the fill sequence.",
          "<b>One-way mode flips can reset the entry.</b> A closing order bigger than the position opens the opposite side at the fill price."
        ],
        warn: "If your exchange's entry price seems wrong after an action, use the position history and transaction log before contacting support. Screenshots of the position before and after the action show which number changed."
      }
    ],
    faq: [
      {
        q: "Why did my entry price change after adding margin?",
        a: "Adding margin normally does not change the entry price — it only raises the margin balance and moves the liquidation price away. If the displayed number changed, check whether you are looking at the breakeven price (which includes fees and funding) or whether the margin add also opened extra size."
      },
      {
        q: "Does a partial close change the average entry price?",
        a: "On Binance and most major venues, a partial close leaves the remaining position at the same average entry price. The realized PnL is booked on the closed portion, and a breakeven price display may reflect fees and funding."
      },
      {
        q: "How is the new entry price calculated when I add to a position?",
        a: "It is the size-weighted average: (old size × old entry + new size × new price) / total size. The resulting entry price is used for unrealized PnL and the liquidation price calculation."
      },
      {
        q: "What is the breakeven price on a futures position?",
        a: "The breakeven price is the price at which closing the position would net zero after the fees and funding already paid. It moves with every funding payment, which is why it differs from the average entry price."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-realized-vs-unrealized-pnl-average-cost.html",
        t: "Realized vs unrealized PnL",
        d: "How the average entry feeds both PnL numbers."
      },
      {
        h: "/qa/crypto-futures-isolated-vs-cross-margin.html",
        t: "Isolated vs cross margin",
        d: "Why adding isolated margin moves the liquidation price."
      },
      {
        h: "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        t: "Maintenance margin and tiers",
        d: "How the maintenance margin term changes the liquidation price."
      }
    ]
  },
  {
    slug: "crypto-futures-liquidation-clearance-fee",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Liquidation",
    question: "How much is the liquidation fee on a futures position, and who receives it?",
    shortQ: "Most futures venues charge a liquidation fee when the engine closes a position, typically a percentage of the remaining margin or notional defined per contract, and it goes to the venue's insurance fund or liquidation engine. Hyperliquid is the notable exception: it charges no clearance fee on liquidations, and when a book liquidation succeeds the trader keeps the remaining margin.",
    title: "Futures Liquidation Fee: How Much and Who Gets It | AutoCat",
    desc: "Exchanges charge a liquidation fee when the engine closes your position — usually a cut of remaining margin or notional going to the insurance fund. Hyperliquid charges none.",
    keywords: "futures liquidation fee, binance liquidation clearance fee, liquidation fee percentage, who gets liquidation fee, hyperliquid no liquidation fee, liquidation fee insurance fund",
    lede: "A liquidated trader rarely walks away with the full remainder of their margin. On most centralised futures exchanges the liquidation engine deducts a liquidation fee — sometimes called a clearance fee — from the collateral that is left, on top of the loss already taken closing the position. The size of the fee depends on the contract and the exchange's risk rules, and its destination is usually the insurance fund that covers shortfalls.",
    short: [
      {
        b: "It is charged on top of the loss.",
        t: "The liquidation fee is a separate deduction from whatever margin remains after the position is closed; the position's price loss and the fee both hit the collateral."
      },
      {
        b: "The rate is set per contract.",
        t: "Each venue publishes a liquidation fee rate — often expressed as a percentage of the position's remaining margin or notional — in its risk parameters or contract specification; it varies by contract and tier."
      },
      {
        b: "It usually feeds the insurance fund.",
        t: "On centralised exchanges the fee goes to the venue's insurance fund or liquidation engine to cover future shortfalls; Hyperliquid has no clearance fee and returns remaining margin when a book liquidation succeeds."
      }
    ],
    blocks: [
      {
        h: "How the fee fits into a liquidation",
        p: [
          "When the mark price reaches the liquidation price, the engine closes the position at market. The trader's remaining equity after that fill is whatever is left. The liquidation fee is then deducted from that remainder — so a position that might have returned a few hundred USDT after closing returns less, or nothing. If the fill was worse than the bankruptcy price, the insurance fund pays the deficit instead of the trader, and the fee is moot because there is no margin left.",
          "Venues describe the fee differently. Some express it as a percentage of the position's notional value, others as a share of the remaining margin, and some cap it at the remaining margin. Binance's risk parameters and help centre define the liquidation fee per contract; always check the current figure on the venue rather than relying on a number from an old blog post. On Hyperliquid, the documentation states there is no clearance fee on liquidations: positions are closed by market orders on the order book and any remaining collateral stays with the trader; backstop liquidations transfer the position and margin to the liquidator vault and the maintenance margin is not returned."
        ],
        table: {
          head: [
            "Venue / mechanism",
            "Liquidation fee",
            "What happens to remaining margin"
          ],
          rows: [
            [
              "Binance USDⓈ-M futures",
              "Per-contract liquidation fee per risk parameters",
              "Fee deducted; remainder returned to wallet or used for shortfall"
            ],
            [
              "Bybit / OKX futures",
              "Liquidation fee per contract rules",
              "Covered by insurance fund mechanics; check each venue's rate"
            ],
            [
              "Hyperliquid — book liquidation",
              "No clearance fee",
              "Remaining collateral stays with the trader"
            ],
            [
              "Hyperliquid — backstop liquidation",
              "No clearance fee, but maintenance margin not returned",
              "Position and margin transferred to the liquidator vault (HLP)"
            ],
            [
              "Gap below bankruptcy price",
              "No fee — there is no margin left",
              "Insurance fund covers the shortfall; ADL if the fund is short"
            ]
          ]
        }
      },
      {
        h: "Why the fee exists",
        p: [
          "Liquidating a large position in a fast market is costly for the venue: the liquidation order pays taker fees, and the book may not be deep enough to fill at the bankruptcy price. The fee funds the insurance buffer that covers those gaps and pays for the risk the liquidation engine takes on. Without it, the shortfall would fall on other traders through auto-deleveraging sooner.",
          "Because the fee is a cost to the liquidated trader, many venues also give a portion to the liquidation engine or insurance fund rather than keeping it as revenue. The accounting differs by venue and is published in the risk documentation."
        ],
        code: {
          lines: [
            "# illustrative liquidation outcome for a long:",
            "entry = 60,000 ; size = 0.5 BTC ; margin = 3,000 USDT",
            "liq fill = 54,200 USDT",
            "loss = (60,000 - 54,200) * 0.5 = 2,900 USDT",
            "remaining margin = 3,000 - 2,900 = 100 USDT",
            "",
            "# if the liquidation fee is, say, 10% of remaining margin:",
            "fee = 10 USDT -> returned 90 USDT",
            "# if the fee exceeds the remainder, nothing is returned",
            "",
            "# Hyperliquid book liquidation:",
            "#   no clearance fee -> remaining collateral stays with trader"
          ]
        }
      },
      {
        h: "What to check after a liquidation",
        p: [
          "Open the position history and liquidation record on the exchange. It lists the liquidation price, the fill price, the fee charged and any amount returned. If the remaining margin is lower than you expected, compare the fill price with the mark price at the time: liquidation closes at market and can slip, especially on thin pairs or during a fast move. Compare the fee with the contract's published liquidation fee rate.",
          "If you believe a fee was misapplied, support will need the position history entry and the timestamp. A stop-loss order placed above the liquidation price avoids the liquidation fee entirely because it exits as a normal trade before the engine acts."
        ],
        ul: [
          "<b>The fee comes out of remaining margin.</b> A position closed near the liquidation price can lose most of what is left.",
          "<b>Rates vary by contract.</b> Check the venue's risk parameters rather than a blog number.",
          "<b>Hyperliquid has no clearance fee.</b> Book liquidations leave the remaining collateral with the trader.",
          "<b>Stops avoid the fee.</b> A stop above the liquidation price exits as a normal order."
        ],
        warn: "A liquidation fee is charged even when the market rebounds right after your position is closed. A stop-loss above the liquidation price is usually cheaper and exits at a price you chose."
      }
    ],
    faq: [
      {
        q: "How much is the liquidation fee on Binance futures?",
        a: "The rate is set per contract in Binance's risk parameters and help centre and varies by contract. It is deducted from the margin remaining after the position is liquidated. Check the current figure on the contract's risk page for your pair."
      },
      {
        q: "Who receives the liquidation fee?",
        a: "On centralised exchanges the fee generally goes to the insurance fund or liquidation engine to cover the cost and risk of closing under-margined positions. Hyperliquid charges no clearance fee on liquidations."
      },
      {
        q: "Does Hyperliquid charge a liquidation fee?",
        a: "No clearance fee. When a liquidation is closed through the order book, the trader keeps any remaining collateral. In a backstop liquidation through the liquidator vault, the maintenance margin is not returned."
      },
      {
        q: "Can I avoid the liquidation fee?",
        a: "Yes — place a stop-loss order above the liquidation price so the position exits as a normal order before the engine liquidates it. Keep enough margin so the stop has room to trigger before the liquidation price."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-negative-wallet-balance-bankruptcy.html",
        t: "Bankruptcy price and shortfall",
        d: "What happens when a liquidation fills worse than the remaining margin."
      },
      {
        h: "/qa/crypto-futures-insurance-fund-purpose.html",
        t: "Insurance fund",
        d: "How liquidation fees and surpluses build the buffer."
      },
      {
        h: "/qa/crypto-futures-stop-loss-vs-liquidation-order.html",
        t: "Stop-loss vs liquidation",
        d: "Why a stop above the liquidation price can save fees."
      }
    ]
  },
  {
    slug: "crypto-futures-stop-loss-vs-liquidation-order",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Orders",
    question: "What is the difference between a stop-loss order and liquidation in futures?",
    shortQ: "A stop-loss is an order you place that enters the book when a trigger price is reached, exiting the position as a normal trade before the exchange's risk engine acts. Liquidation is the exchange forcibly closing the position at market when margin falls to the maintenance requirement, with no choice about timing or price and with a liquidation fee.",
    title: "Stop-Loss vs Liquidation in Futures Trading | AutoCat",
    desc: "A stop-loss is your order, triggered at a price you chose; liquidation is the exchange closing you at the maintenance margin. Why stops usually fill better.",
    keywords: "stop loss vs liquidation, futures stop loss order, stop market vs stop limit futures, liquidation price stop loss, binance stop loss futures, avoid liquidation",
    lede: "Both a stop-loss and a liquidation close a losing futures position, but they are different mechanisms with different control. A stop-loss is an instruction you give the exchange in advance: when the trigger price is reached, it becomes a market or limit order. Liquidation is the exchange's own response to margin running out. The practical difference is who chooses the price, whether a fee is charged, and what happens in a fast market.",
    short: [
      {
        b: "A stop-loss is your order.",
        t: "You choose the trigger price and order type; when the trigger is hit the stop becomes a market or limit order that closes the position like any other trade."
      },
      {
        b: "Liquidation is the exchange's action.",
        t: "When margin balance falls to the maintenance margin, the liquidation engine closes the position at market without asking you, charges a liquidation fee, and can slip far from the trigger in a gap."
      },
      {
        b: "Place the stop above the liquidation price.",
        t: "A stop that triggers before the liquidation price exits the position on your terms; if it is too close to the liquidation price, a fast move can reach liquidation before the stop fills."
      }
    ],
    blocks: [
      {
        h: "How each one closes the position",
        p: [
          "A stop-market order rests off the book until the trigger price is reached, then sends a market order that closes the position at the best available prices. A stop-limit order instead places a limit order at a price you set: it guarantees the worst price only if the market trades there, and can stay unfilled if price gaps past it. On Binance futures, stop orders can trigger on the mark price or the last price depending on the order type, and some have a last-price protection check — read the order form carefully.",
          "Liquidation has no trigger order in the book. The risk engine continuously compares margin balance with maintenance margin; when the ratio reaches 100% it closes the position with market orders (or transfers it to the insurance fund/liquidator vault if the book is too thin). That happens at the liquidation price derived from mark price, independent of whether you placed a stop."
        ],
        table: {
          head: [
            "Feature",
            "Stop-loss order",
            "Liquidation"
          ],
          rows: [
            [
              "Who initiates",
              "You, in advance",
              "The exchange's risk engine"
            ],
            [
              "Trigger price",
              "You choose it",
              "Determined by margin and maintenance margin"
            ],
            [
              "Order type when triggered",
              "Market or limit, your choice",
              "Market order by the engine"
            ],
            [
              "Fee",
              "Normal trading fee",
              "Liquidation fee plus normal costs"
            ],
            [
              "Risk of not executing",
              "Stop-limit can miss in a gap; stop-market fills with slippage",
              "Always executes, possibly far from trigger price"
            ],
            [
              "Where to place it",
              "Above the liquidation price for a long, below for a short",
              "Not applicable"
            ]
          ]
        }
      },
      {
        h: "Choosing the stop price and order type",
        p: [
          "For a long position, the stop trigger must be above the liquidation price to have a chance of executing first. Leave room for the stop's own slippage: a stop-market order in a thin book can fill several percent below its trigger. A stop-limit order protects against a bad fill but risks not filling at all if the price jumps over the limit — many traders use stop-market for risk exits and accept the slippage as the cost of certainty.",
          "The stop trigger also needs to be outside normal noise. Placing a stop at the exact liquidation price guarantees the exchange liquidates you first in a wick; placing it at a level the market normally trades through gets you stopped out on noise. A common approach is to set the stop at a level where the trade idea is invalidated, then size the position so that loss is acceptable."
        ],
        code: {
          lines: [
            "# long position example:",
            "#   entry 60,000 ; liquidation price 54,300",
            "#   stop-market trigger at 55,500 (above liquidation)",
            "#   -> trigger hits first, order sells at market",
            "",
            "# short position example:",
            "#   entry 60,000 ; liquidation price 65,700",
            "#   stop-market trigger at 64,500 (below liquidation)",
            "",
            "# order types on Binance futures:",
            "#   STOP_MARKET -> market order after trigger (slippage possible)",
            "#   STOP (stop-limit) -> limit order after trigger (may not fill)",
            "#   TAKE_PROFIT_MARKET / TAKE_PROFIT -> profit-side versions",
            "",
            "# verify the trigger price type: mark price or last price"
          ]
        }
      },
      {
        h: "Edge cases where a stop does not save you",
        p: [
          "A stop cannot protect against a price that gaps straight past the trigger and the liquidation price in one print — the exchange will close the position at whatever fills are available. A stop-limit order that is skipped can leave the position open to be liquidated. And funding payments that reduce equity can move the liquidation price closer without the price moving, so a stop that had room at entry can become closer to liquidation over a long hold.",
          "Check that your stop order is actually accepted after you place it — it should appear in the open orders list. Reduce-only stops are the right choice for exiting a position, because they cannot accidentally open the opposite side in one-way mode or open a new position in hedge mode."
        ],
        ul: [
          "<b>Stop before liquidation.</b> Put the trigger on the safe side of the liquidation price.",
          "<b>Stop-market is certain but can slip.</b> Stop-limit protects the price but can miss.",
          "<b>Use reduce-only.</b> It closes the position and cannot flip you to the other side.",
          "<b>Re-check after funding.</b> Equity changes can move the liquidation price closer over time."
        ],
        warn: "A stop-loss does not guarantee the price you see on the chart. In a gap or a thin order book, a stop-market order can fill far below its trigger, and a stop-limit may not fill at all. Size positions so a gap loss is still survivable."
      }
    ],
    faq: [
      {
        q: "What is the difference between a stop-loss and liquidation?",
        a: "A stop-loss is an order you place that triggers at a price you chose and exits the position as a normal trade. Liquidation is the exchange closing the position at market when margin falls to the maintenance requirement, with a liquidation fee and no choice about timing."
      },
      {
        q: "Should my stop-loss be above or below the liquidation price?",
        a: "For a long position, above the liquidation price; for a short, below it. That way the stop triggers first and closes the position before the liquidation engine acts."
      },
      {
        q: "Why didn't my stop-limit order fill?",
        a: "A stop-limit order places a limit order at your price after the trigger. If the market gaps past that limit in a fast move, the order can sit unfilled while the price continues. A stop-market order fills but can slip."
      },
      {
        q: "Can a stop-loss prevent liquidation completely?",
        a: "It reduces the chance by exiting before the liquidation price, but a gap straight through the trigger and the liquidation price, or a stop that was never placed or cancelled, can still result in liquidation. Re-check open orders after placing them."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        t: "Liquidation price formula",
        d: "How the liquidation price is calculated so a stop can sit above it."
      },
      {
        h: "/qa/crypto-futures-trailing-stop-how-triggers.html",
        t: "Trailing stop orders",
        d: "How a stop that follows the price behaves."
      },
      {
        h: "/qa/crypto-binance-futures-adl-auto-deleveraging.html",
        t: "What happens after liquidation",
        d: "How the engine closes positions and when ADL is used."
      }
    ]
  },
  {
    slug: "crypto-futures-trailing-stop-how-triggers",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Orders",
    question: "How does a trailing stop order work in crypto futures?",
    shortQ: "A trailing stop keeps a stop price a fixed distance behind the market as it moves in your favour: for a long, the stop follows the highest price upward by a callback rate (a percentage), and triggers if price falls back by that percentage from the peak. It locks in gains as the trend runs without fixing a target, but it does not trigger until the market has moved in your favour first.",
    title: "Trailing Stop Orders in Crypto Futures Explained | AutoCat",
    desc: "A trailing stop follows price by a set callback percentage, tightening gains as a trend runs. How it trails for longs and shorts, and when it does or doesn't trigger.",
    keywords: "trailing stop futures, trailing stop order crypto, binance trailing stop, callback rate trailing stop, trailing stop how it works, trailing stop long short",
    lede: "A trailing stop is a stop order whose trigger moves with the market. Instead of a fixed price, you set a distance — the callback rate — and the exchange keeps the stop that far behind the best price reached since the order was placed. For a long, the stop rises as price rises and never moves down; if price turns and falls by the callback rate, the stop triggers. For a short, the direction is reversed.",
    short: [
      {
        b: "The stop trails the best price by a set distance.",
        t: "You set a callback rate in percent or points; the exchange moves the stop in your favour as the price makes new highs (for a long) and leaves it alone when price pulls back."
      },
      {
        b: "It triggers on a pullback of that size.",
        t: "For a long, the order becomes a market order when the price falls by the callback rate from the highest price reached; for a short, when price rises by that rate from the lowest point."
      },
      {
        b: "It needs a favourable move to activate.",
        t: "If price only moves against you after placement, the trailing stop's trigger never moves from its initial level and it behaves like an ordinary stop or may not trigger at all depending on the activation conditions."
      }
    ],
    blocks: [
      {
        h: "How the trailing distance is applied",
        p: [
          "On Binance futures a trailing stop order is configured with a callback rate — for example 1% for BTCUSDT — and an activation price or immediate start. For a sell trailing stop protecting a long, the initial trigger is set at the market price adjusted by the callback rate, and as the mark price rises the trigger is recalculated higher. It never moves lower. If the price falls by the callback rate from the highest level reached, the order fires and submits a market order to close the position.",
          "For a short position, a buy trailing stop follows the lowest price downward and fires if price rises by the callback rate from that low. Some venues also offer a trailing take-profit or trailing stop with a limit price after the trigger; check the order form to see whether the resulting order is a market order or a limit order, because that decides whether a fast reversal fills."
        ],
        table: {
          head: [
            "Order direction",
            "Tracks",
            "Trigger fires when"
          ],
          rows: [
            [
              "Sell trailing stop (protects a long)",
              "Highest price since placement",
              "Price falls by the callback rate from the highest level"
            ],
            [
              "Buy trailing stop (protects a short)",
              "Lowest price since placement",
              "Price rises by the callback rate from the lowest level"
            ],
            [
              "Trailing stop with activation price",
              "Best price after the activation is reached",
              "Only starts trailing once the activation price has traded"
            ],
            [
              "Trailing stop-limit (if offered)",
              "Same trailing logic",
              "Trigger places a limit order at a price you set — may not fill"
            ]
          ]
        }
      },
      {
        h: "A worked example",
        p: [
          "You are long 1 BTC at 60,000 USDT and place a sell trailing stop with a 2% callback rate, starting immediately. The initial trigger is around 58,800 (2% below the market). Price rises to 63,000: the trigger rises with it to about 61,740 (2% below the new high). Price then falls to 61,700: the trigger fires and a market sell closes the position at roughly 61,700 — locking in about 1,700 USDT of profit without needing to predict the top.",
          "If price had fallen from 60,000 straight after placement, the trigger at 58,800 behaves like an ordinary stop: it fires when price reaches it. If the market gaps through the trigger, the market order fills at whatever the book offers, so the realized exit can be worse than the trigger level. A larger callback rate gives the trade room to breathe but gives back more profit before exiting."
        ],
        code: {
          lines: [
            "# sell trailing stop for a long, callback rate = 2%:",
            "entry = 60,000",
            "initial trigger = 60,000 * (1 - 0.02) = 58,800",
            "",
            "price rises to 63,000 -> trigger rises to 63,000 * 0.98 = 61,740",
            "price falls to 61,700 -> trigger fires -> market sell",
            "",
            "# worst case: price only falls after entry:",
            "#   trigger stays at 58,800 and behaves like a normal stop",
            "",
            "# buy trailing stop for a short is the mirror image",
            "# (tracks the low, fires on a rise of the callback rate)"
          ]
        }
      },
      {
        h: "When to use it and what to watch",
        p: [
          "Trailing stops suit traders who expect a trend but do not want to pick a target, and traders who cannot watch the screen. They are less useful in choppy ranges: a tight callback rate gets triggered by normal noise before the trend develops. Pick the callback rate from the pair's typical volatility — a percentage smaller than the normal hourly range will fire on noise.",
          "Check whether the order is reduce-only so that it closes the position and cannot flip it. Also remember that a trailing stop held on the exchange is visible in the open orders list and can be cancelled or modified; a stop you run yourself (via an alert or a bot) has no such protection if your connection drops. And on venues that support only certain callback ranges (for example 0.1% to 5%), an out-of-range value is rejected."
        ],
        ul: [
          "<b>Trailing distance is your trade-off.</b> Tight locks in more, but triggers on noise; wide gives room, but gives back profit.",
          "<b>It only moves in your favour.</b> For a long it rises with the high and never lowers.",
          "<b>It may not trigger if price only goes against you.</b> Starting immediately turns it into an ordinary stop.",
          "<b>Use reduce-only and check the order type.</b> Confirm the triggered order is a market order if you want certainty of exit."
        ],
        warn: "A trailing stop does not guarantee the trigger price. If the market gaps through the trigger, the resulting market order fills at the next available prices, which can be far from the level shown in the order panel."
      }
    ],
    faq: [
      {
        q: "How does a trailing stop work on crypto futures?",
        a: "It keeps a stop a set callback distance behind the best price reached. For a long, the trigger rises as price rises and fires if price falls by the callback rate from the peak; for a short, it tracks the low and fires on a rise of that size."
      },
      {
        q: "What is a callback rate in a trailing stop?",
        a: "It is the distance the stop trails the market, set as a percentage (for example 1% or 2%). The venue recalculates the trigger as price moves in your favour and never moves it against you."
      },
      {
        q: "Does a trailing stop trigger if the price only falls after I place it?",
        a: "If the stop starts immediately, the initial trigger is already set at the callback distance from the market, so the order behaves like an ordinary stop and fires if price falls to it. If an activation price was set and never reached, the order does not trail."
      },
      {
        q: "Is a trailing stop better than a fixed stop-loss?",
        a: "Neither is universally better. A trailing stop lets a winning trade run and protects accumulated profit, but it can exit on normal noise in a choppy market. A fixed stop-loss is predictable and better for a defined risk level."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-stop-loss-vs-liquidation-order.html",
        t: "Stop-loss vs liquidation",
        d: "How an ordinary stop differs from the exchange's liquidation engine."
      },
      {
        h: "/qa/crypto-futures-post-only-ioc-fok-gtc-orders.html",
        t: "Futures order types",
        d: "How GTC, IOC, FOK and Post Only orders behave after triggering."
      },
      {
        h: "/qa/crypto-futures-last-price-protection-trigger.html",
        t: "Stop triggers and last price protection",
        d: "Why a stop may not fire when the chart touches its trigger."
      }
    ]
  },
  {
    slug: "crypto-futures-post-only-ioc-fok-gtc-orders",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Orders",
    question: "What do Post Only, IOC, FOK and GTC mean in futures order types?",
    shortQ: "GTC (good till cancelled) rests in the order book until filled or cancelled; IOC (immediate or cancel) fills whatever it can right away and cancels the rest; FOK (fill or kill) fills in full immediately or not at all; Post Only is a maker-only order that is rejected or cancelled if it would take liquidity from the book.",
    title: "Post Only, IOC, FOK, GTC: Futures Order Types | AutoCat",
    desc: "GTC rests, IOC fills then cancels, FOK is all-or-nothing, Post Only guarantees maker fees. What each futures time-in-force and execution rule does.",
    keywords: "post only meaning, ioc order futures, fok order meaning, gtc order binance, time in force futures, maker taker post only, binance futures order types",
    lede: "Every futures order carries an execution instruction besides price and size. The instruction decides whether the order rests in the book, how much of it must fill immediately, and whether it is allowed to take liquidity. Choosing the right one affects fees, fill certainty and whether an order can accidentally cross the spread.",
    short: [
      {
        b: "GTC rests until cancelled.",
        t: "A good-till-cancelled limit order stays in the book at your price until it fills, you cancel it, or the venue's maximum resting time expires; it pays maker fees when it fills as a resting order."
      },
      {
        b: "IOC and FOK are immediate.",
        t: "IOC fills whatever is available at the time and cancels the remainder; FOK either fills the whole amount immediately or cancels the entire order."
      },
      {
        b: "Post Only guarantees maker status.",
        t: "A post-only order enters the book only if it would not match any resting order; if it would take liquidity it is cancelled (or rejected) instead of crossing the spread."
      }
    ],
    blocks: [
      {
        h: "The four order instructions side by side",
        p: [
          "On Binance futures, most limit orders default to GTC. IOC is useful for taking a price immediately without leaving a resting remainder that later fills at a worse moment. FOK is used by market makers and traders who need the full size or nothing — for example to close an entire position in one order without leaving a partial position behind. Post Only is the opposite of a taker order: it protects the maker fee tier and avoids paying the taker fee or crossing the spread by accident.",
          "Venues also use some additional options: GTD (good till date) with an expiry, and reduce-only as an attribute that can be combined with any of the above so the order can only reduce an existing position. In hedge mode, the position side (long or short) is part of the instruction as well."
        ],
        table: {
          head: [
            "Instruction",
            "Rests in the book?",
            "Fills",
            "Typical use"
          ],
          rows: [
            [
              "GTC",
              "Yes, until filled or cancelled",
              "Whole or partial as orders match",
              "Standard limit order (maker)"
            ],
            [
              "IOC",
              "No",
              "Whatever is available immediately; remainder cancelled",
              "Take a price now without leftover resting size"
            ],
            [
              "FOK",
              "No",
              "All or nothing immediately",
              "Close a full size in one shot or not at all"
            ],
            [
              "Post Only",
              "Yes (maker only)",
              "Only if it adds liquidity; cancelled if it would take",
              "Guarantee maker fees; avoid accidental taker fill"
            ],
            [
              "Reduce Only (attribute)",
              "Depends on the base order",
              "Only reduces or closes an existing position",
              "Exits and stop-losses that cannot open new exposure"
            ]
          ]
        }
      },
      {
        h: "Fees and slippage: why the instruction matters",
        p: [
          "Maker orders add liquidity to the book and usually pay a lower fee — sometimes a rebate on higher VIP tiers — while taker orders remove liquidity and pay more. Post Only is the way to guarantee you are a maker. A plain GTC limit order that crosses the spread at the moment of placement is filled immediately as a taker even though it was a limit order. If your strategy depends on maker fees or rebates, Post Only prevents that surprise.",
          "IOC and FOK are taker instructions when they fill immediately. They are the right tool when you need certainty of execution for a full size: an IOC on a thin book may fill only part of the order, while FOK guarantees you will not be left with a partial position. The trade-off is that FOK can fail and leave the position open if the available liquidity is just short."
        ],
        code: {
          lines: [
            "# binance futures order fields (simplified):",
            "#   type = LIMIT",
            "#   timeInForce = GTC | IOC | FOK | GTX (post only)",
            "#   reduceOnly = true | false",
            "#   price, quantity",
            "",
            "# examples:",
            "#   maker limit:   LIMIT + GTX (post only)",
            "#   immediate:     LIMIT + IOC  (partial fill ok)",
            "#   all-or-none:   LIMIT + FOK  (full fill or cancel)",
            "#   resting limit: LIMIT + GTC",
            "",
            "# market orders are IOC-like by nature and always taker"
          ]
        }
      },
      {
        h: "Common order rejections and what they mean",
        p: [
          "Post Only orders are often cancelled by the system the moment they would cross the book — that is working as designed, not a venue error. A FOK order that fails to fill because liquidity is insufficient disappears rather than resting. IOC orders that fill nothing are also simply cancelled. GTC orders can be rejected if the price is outside the allowed price band, if the size is below the minimum notional, or if the margin is insufficient.",
          "If an order keeps failing, check the venue's error message and the contract's filters: minimum quantity, minimum notional, price band and tick size. On Binance these appear as filter failure errors; the order form usually shows the minimum and step size for the contract."
        ],
        ul: [
          "<b>GTC rests, IOC/FOK don't.</b> Only resting orders can later fill at your limit price.",
          "<b>Post Only protects the maker fee.</b> If it would take, it is cancelled.",
          "<b>FOK guarantees no partial fill.</b> It may fail if liquidity is short.",
          "<b>Combine with reduce-only.</b> An exit order cannot open new exposure."
        ],
        warn: "A GTC limit order that sits in the book can fill during a fast move at a price that is no longer favourable. Cancel stale orders or use IOC if you only want to trade at the current market."
      }
    ],
    faq: [
      {
        q: "What do GTC, IOC and FOK mean in futures?",
        a: "GTC (good till cancelled) rests in the order book until filled or cancelled. IOC (immediate or cancel) fills whatever is available right away and cancels the rest. FOK (fill or kill) fills the whole order immediately or cancels it entirely."
      },
      {
        q: "What is a Post Only order?",
        a: "A Post Only (GTX) order is maker-only: it enters the book only if it would not match any existing order. If it would take liquidity, it is cancelled or rejected, which guarantees you pay maker fees rather than taker fees."
      },
      {
        q: "When should I use IOC instead of GTC?",
        a: "Use IOC when you want to trade at the current price without leaving a resting order that could fill later at an unfavourable moment. Use GTC when you want the order to wait in the book for your price."
      },
      {
        q: "Why was my Post Only order cancelled immediately?",
        a: "Because its price would have crossed the spread and taken liquidity from the book. A Post Only order is cancelled by the system when it cannot rest as a maker; adjust the price so it sits on your side of the book."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-trailing-stop-how-triggers.html",
        t: "Trailing stop orders",
        d: "How a stop that follows the market is configured and triggered."
      },
      {
        h: "/qa/crypto-futures-reduce-only-order-rejected.html",
        t: "Reduce-only orders",
        d: "Why reduce-only orders get rejected and how to use them safely."
      },
      {
        h: "/qa/crypto-binance-filter-failure-min-notional.html",
        t: "Binance filter failure",
        d: "How minimum notional and tick size reject an order."
      }
    ]
  },

  {
    slug: "crypto-futures-reduce-only-order-rejected",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Orders",
    question: "Why was my reduce-only futures order rejected or cancelled?",
    shortQ: "A reduce-only order is only allowed to shrink or close an existing position. It is rejected or cancelled when there is no position to reduce, when its quantity is larger than the open position on that side, when the wrong position side is selected in hedge mode, or when a partial fill has already reduced the position so the rest of the order would flip it to the opposite side.",
    title: "Why a Reduce-Only Futures Order Is Rejected | AutoCat",
    desc: "Reduce-only orders can only close or shrink a position. Why they get rejected: no position, size bigger than the position, wrong hedge-mode side, or a flip after partial fill.",
    keywords: "reduce only order rejected, binance reduce only error, -2022 reduceonly order rejected, reduce only cancelled futures, hedge mode reduce only, reduce only stop loss",
    lede: "A reduce-only flag tells the exchange that an order may only decrease an existing position — it can close it, but it must never open or increase exposure on the other side. That restriction is the point: it lets you leave stop-losses and take-profits resting without worrying that they might flip you long when you meant to exit a short. The same restriction is why the order disappears when the position is already closed or the size does not match.",
    short: [
      {
        b: "No position, no reduce-only order.",
        t: "If the position on that side is already closed — by another order, a stop or a liquidation — a reduce-only order has nothing to reduce and is rejected or cancelled."
      },
      {
        b: "The size cannot exceed the position.",
        t: "A reduce-only sell larger than your long position would flip you short, so the exchange rejects it or cancels the order. Partial fills by an earlier order can cause the rest of a resting reduce-only order to be cancelled."
      },
      {
        b: "In hedge mode the side must match.",
        t: "Reduce-only orders must target the correct position side (LONG or SHORT); in one-way mode they target the single net position. A mismatched positionSide causes a rejection."
      }
    ],
    blocks: [
      {
        h: "What reduce-only means mechanically",
        p: [
          "A reduce-only order carries a flag that the matching engine checks against the current position. For a one-way position, a reduce-only SELL is allowed only up to the size of the open long; a reduce-only BUY only up to the size of the open short. In hedge mode the check is applied to the specified position side: a reduce-only SELL on the LONG side closes the long, and a reduce-only BUY on the SHORT side closes the short.",
          "The check is repeated as the order sits in the book. If another order closes part of the position, the remaining reduce-only order is automatically reduced or cancelled so it cannot exceed what is left. That is why a reduce-only limit order can shrink or vanish without you touching it — it is the exchange protecting you from a flip."
        ],
        table: {
          head: [
            "Situation",
            "What happens",
            "What to check"
          ],
          rows: [
            [
              "Position is already closed",
              "Order rejected (e.g. Binance -2022 ReduceOnly Order is rejected)",
              "Check positions and open orders; the exit may already have happened"
            ],
            [
              "Order size > open position",
              "Rejected, or truncated/cancelled to the position size by some venues",
              "Use the close-position button or match the size to the position"
            ],
            [
              "Partial fill reduced the position",
              "Resting reduce-only remainder is cancelled or reduced",
              "Re-place an exit for the remaining size if needed"
            ],
            [
              "Hedge mode wrong position side",
              "Rejected — side does not match an existing position",
              "Set positionSide to LONG or SHORT to match the position"
            ],
            [
              "Order placed before opening the position",
              "Ignored or rejected because there is no position to reduce yet",
              "Place the stop after the entry fills"
            ]
          ]
        }
      },
      {
        h: "Common error codes and messages",
        p: [
          "On Binance USDⓈ-M futures the classic rejection is error -2022, 'ReduceOnly Order is rejected'. Bybit and OKX return similar messages ('reduce-only order rejected', 'order size exceeds position'). The phrasing differs but the cause is the same: the order as submitted would not leave the position smaller. A stop-loss or take-profit marked reduce-only can also fail to trigger if the position has already been closed by another order.",
          "In hedge mode, another frequent cause is submitting an order with the wrong position side or omitting it. API clients written for one-way mode send orders without positionSide and work until someone switches the account to hedge mode; then every reduce-only order is rejected. Check the account's position mode and the order payload's positionSide field together."
        ],
        code: {
          lines: [
            "# reduce-only checks (one-way mode):",
            "#   SELL reduceOnly -> allowed quantity <= long position size",
            "#   BUY  reduceOnly -> allowed quantity <= short position size",
            "",
            "# hedge mode:",
            "#   SELL + positionSide=LONG + reduceOnly -> closes long",
            "#   BUY  + positionSide=SHORT + reduceOnly -> closes short",
            "",
            "# Binance API error example:",
            "#   {\"code\": -2022, \"msg\": \"ReduceOnly Order is rejected.\"}",
            "",
            "# safer exit options:",
            "#   - close-position order (closePosition=true) closes whatever is left",
            "#   - check position size right before placing the exit"
          ]
        }
      },
      {
        h: "How to exit a position without reduce-only rejections",
        p: [
          "The simplest exit is the market close button on the position row, which sizes the order to the exact current position. For resting exits, use the close-position option if the venue offers it (it closes whatever is open when triggered), or place the reduce-only stop after the entry fills and re-check its size if you add to the position later.",
          "If you add to a position after placing a reduce-only stop, the stop still only closes the size it was created with unless you edit it — a second position remains unprotected. Edit the stop size or cancel and replace it whenever the position size changes. If you are using an API, read the position's size and side immediately before submitting the exit, and handle a -2022 response by re-reading the position rather than retrying the same order in a loop."
        ],
        ul: [
          "<b>Reduce-only cannot flip you.</b> That is its purpose and the reason for the rejection.",
          "<b>Match the side in hedge mode.</b> positionSide must name the existing position.",
          "<b>Update stops after adding.</b> A resting reduce-only stop does not grow with the position.",
          "<b>On -2022, re-read the position.</b> The exit may have already filled or the size may have changed."
        ],
        warn: "Do not remove the reduce-only flag just to make a rejected exit order go through. Without it, an exit order larger than the position can open a new position on the opposite side and leave you exposed twice."
      }
    ],
    faq: [
      {
        q: "Why does Binance say ReduceOnly Order is rejected (-2022)?",
        a: "The order would not reduce an existing position: the position is already closed, the order size exceeds the position, or the position side does not match in hedge mode. Check the current position size and side before re-submitting."
      },
      {
        q: "What happens to a reduce-only order when the position closes?",
        a: "The exchange cancels or reduces the resting reduce-only order so it cannot open a new position in the opposite direction. That is why a stop-loss can disappear after you close the position manually."
      },
      {
        q: "Can I use reduce-only in hedge mode?",
        a: "Yes, but the order must include the correct position side (LONG or SHORT). A reduce-only sell with positionSide=LONG closes a long; the same order with positionSide=SHORT would try to close a short and be rejected if none exists."
      },
      {
        q: "Should I set stop-losses as reduce-only?",
        a: "Yes. Reduce-only stops close or shrink the position and cannot accidentally flip it in one-way mode or open a new position in hedge mode. Remember to update the size if you add to the position."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-stop-loss-vs-liquidation-order.html",
        t: "Stop-loss vs liquidation",
        d: "Why exit orders should be reduce-only and sit before the liquidation price."
      },
      {
        h: "/qa/crypto-futures-one-way-vs-hedge-position-mode.html",
        t: "One-way vs hedge mode",
        d: "Why positionSide mismatches reject reduce-only orders."
      },
      {
        h: "/qa/crypto-futures-post-only-ioc-fok-gtc-orders.html",
        t: "Futures order types",
        d: "How time-in-force and reduce-only attributes combine."
      }
    ]
  },
  {
    slug: "crypto-futures-last-price-protection-trigger",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Orders",
    question: "Why didn't my Binance futures stop order trigger when the price touched it?",
    shortQ: "On Binance USDⓈ-M futures the trigger price can be either the mark price or the last price; stop-market orders trigger on mark price by default while stop-limit orders trigger on last price by default, and API orders default to last price unless workingType is set. On top of that, Price Protection blocks a trigger when the gap between last price and mark price is too wide, so a wick on your chart may not fire the stop.",
    title: "Last Price Protection and Futures Stop Triggers | AutoCat",
    desc: "Why a Binance stop order did not trigger: mark vs last price trigger types, API workingType defaults, and Price Protection blocking triggers when the gap is wide.",
    keywords: "binance stop order not triggering, mark price vs last price stop, last price protection binance, workingType mark price, priceProtect stop loss, stop limit trigger default",
    lede: "A trader sees the chart price touch the stop level and assumes the stop should have fired. On Binance futures there are two prices an order can watch — the last traded price and the mark price — and three layers of rules around when a trigger counts. The default depends on the order type and on whether the order was placed in the app or through the API, which is why the same stop level can behave differently for two people.",
    short: [
      {
        b: "Stop-market and stop-limit use different defaults.",
        t: "On Binance USDⓈ-M futures, stop-market orders are triggered by mark price by default and stop-limit orders by last price; the trigger type can be changed per order or in settings."
      },
      {
        b: "API orders default to last price.",
        t: "Through the API the trigger type is the workingType field; its default is CONTRACT_PRICE (the last price), so a script that does not set MARK_PRICE runs a different trigger than the app's default stop-market."
      },
      {
        b: "Price Protection can hold a trigger back.",
        t: "With Price Protection enabled, a stop or take-profit does not trigger while the gap between the last price and the mark price exceeds the contract's threshold, which protects against abnormal wicks but can delay an exit in a fast market."
      }
    ],
    blocks: [
      {
        h: "Which price each order watches",
        p: [
          "Liquidation always uses the mark price. For stop orders the exchange lets you choose: a mark-price trigger watches the same number as the liquidation engine and is less easily hit by a single thin trade; a last-price trigger watches the actual trades on the contract and reacts to the price you can exit into. Binance's stop-order FAQ states that stop-limit orders trigger on last price by default while stop-market orders trigger on mark price by default, and that a mark-price trigger is compared after truncating the mark price to the contract's price precision.",
          "Two practical consequences follow. First, if your stop was a stop-market on mark price and the chart (last price) wicked to the level while the mark stayed above it, the stop rightly did not fire. Second, a stop placed on the wrong side of the current trigger price is rejected immediately with the 'Order would immediately trigger' error (-2021), so check the trigger is on the correct side of the chosen price."
        ],
        table: {
          head: [
            "Order / context",
            "Trigger price default",
            "How to change"
          ],
          rows: [
            [
              "Stop-market (app)",
              "Mark price",
              "Choose last price or mark price when placing the order"
            ],
            [
              "Stop-limit (app)",
              "Last price",
              "Change the trigger type in the order form"
            ],
            [
              "API stop order without workingType",
              "Last price (CONTRACT_PRICE)",
              "Set workingType = MARK_PRICE or CONTRACT_PRICE explicitly"
            ],
            [
              "Price Protection on",
              "Blocks trigger if last-vs-mark gap exceeds the contract threshold",
              "Toggle per order in the app or priceProtect in the API"
            ],
            [
              "Liquidation",
              "Mark price, always",
              "No setting"
            ]
          ]
        }
      },
      {
        h: "Price Protection and the gap between last and mark",
        p: [
          "Binance's Price Protection is a safeguard on top of the trigger type. When enabled, a stop-loss or take-profit is not triggered if the gap between the last price and the mark price exceeds the contract's threshold — around 5% for BTCUSDT, ETHUSDT and SOLUSDT and often around 15% for smaller contracts in the exchange's exchangeInfo at the time of writing. It is meant to stop abnormal trades from firing orders at nonsense prices, but it applies exactly when the market is moving fastest.",
          "In the app the toggle is part of the order settings; through the API it is the priceProtect field, and Binance's documentation says orders placed via API are not affected by the app setting unless priceProtect is sent. There is also a separate mechanism called Last Price Protected: when stable index data cannot be obtained from the reference exchanges, Binance temporarily updates the index within a set range using the futures last traded price, so the mark price keeps moving instead of freezing."
        ],
        code: {
          lines: [
            "# Binance USDⓈ-M stop order fields (API):",
            "#   workingType = MARK_PRICE | CONTRACT_PRICE   (default CONTRACT_PRICE)",
            "#   priceProtect = true | false                (default false)",
            "#   triggerPrice / stopPrice",
            "#   reduceOnly or closePosition",
            "",
            "# app defaults:",
            "#   STOP_MARKET   -> mark price trigger",
            "#   STOP (limit)  -> last price trigger",
            "",
            "# error -2021: order would immediately trigger (wrong side of the trigger)",
            "# price gap threshold: triggerProtect in GET /fapi/v1/exchangeInfo"
          ]
        }
      },
      {
        h: "Setting a stop you can rely on",
        p: [
          "Decide what the stop is for. If it is a risk exit before liquidation, use the mark price trigger — it watches the same number as the liquidation engine, so it will fire before the engine does. If it is a take-profit or a loss cap near a precise level, a last-price trigger lands closer to the price you can actually exit into. Some traders place two exits: one on last price for a precise loss level and one on mark price to avoid liquidation.",
          "After placing a stop, confirm the trigger type, the trigger price and whether Price Protection is on. Check the open orders list to see that the order is active. If you added to the position afterwards, re-check the stop's size (it may be reduce-only for the old size). And remember Price Protection's trade-off: in a genuine crash where last price and mark price separate widely, a protected stop may wait while the market keeps moving."
        ],
        ul: [
          "<b>Mark trigger matches liquidation.</b> Use mark price for an exit meant to beat the liquidation engine.",
          "<b>Last trigger matches the chart.</b> Use it for a precise level or take-profit, accepting wick risk.",
          "<b>Check workingType on API orders.</b> The default is last price, not the app's stop-market default.",
          "<b>Know where Price Protection stands.</b> It can delay a trigger when last and mark prices diverge."
        ],
        warn: "Price Protection is not a guarantee that a stop will fill later at a good price. It delays the trigger when the gap is wide; once the gap closes the price may already be far past your level. For exits that must happen before liquidation, place a mark-price reduce-only stop above the liquidation price."
      }
    ],
    faq: [
      {
        q: "Why didn't my stop order trigger when the price touched my trigger?",
        a: "Check which price the order watches. On Binance stop-market orders trigger on mark price by default and stop-limit on last price; an API order defaults to last price. If the chart (last price) touched the level but the mark price did not, a mark-triggered stop did not fire. Price Protection can also hold a trigger when the gap is too wide."
      },
      {
        q: "What is the default trigger price for Binance futures stop orders?",
        a: "In the app, stop-market orders trigger on mark price and stop-limit orders trigger on last price. Through the API the workingType field defaults to CONTRACT_PRICE, the last price — so set workingType explicitly if you want mark price."
      },
      {
        q: "What is Price Protection on Binance futures?",
        a: "It prevents a stop-loss or take-profit from triggering when the gap between the last price and the mark price exceeds the contract's threshold (around 5% for BTC/ETH/SOL and often 15% for smaller contracts). It protects against abnormal wicks but can delay an exit in a fast market."
      },
      {
        q: "Why do I get error -2021 'Order would immediately trigger'?",
        a: "The stop trigger price is already on the wrong side of the chosen reference price (last or mark), so the order would fire the moment it is placed. Move the trigger to the correct side of the current price."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        t: "Mark vs index vs last price",
        d: "How the mark price differs from the last traded price on the chart."
      },
      {
        h: "/qa/crypto-futures-price-limit-up-down-band.html",
        t: "Price limit bands",
        d: "Why an order outside the allowed band is rejected."
      },
      {
        h: "/qa/crypto-futures-stop-loss-vs-liquidation-order.html",
        t: "Stop-loss vs liquidation",
        d: "How to place a stop that exits before the liquidation engine."
      }
    ]
  },
  {
    slug: "crypto-futures-price-limit-up-down-band",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Orders",
    question: "Why is a futures order rejected for being outside the price limit?",
    shortQ: "Every futures contract has a price band around its mark price — on Binance the PERCENT_PRICE filter multiplies the mark price by a multiplier up and down that differ by contract. A limit order priced above the cap or below the floor is rejected, and a market order whose best counterparty price falls outside the band is refused or cancelled as partially filled.",
    title: "Futures Price Limit Bands: Why an Order Is Rejected | AutoCat",
    desc: "Futures orders are checked against a percentage band around the mark price. What PERCENT_PRICE filter errors mean and how to place an order that passes the band.",
    keywords: "futures price limit, binance percent price filter, -4131 market order reject, -4016 price higher than multiplier up, exchange price band, price limit up down futures",
    lede: "Exchanges do not accept any price. Each futures contract has a price limit band computed from the current mark price — for example ±5% on some large-cap contracts and ±10% or ±15% on others — and an order that would trade outside it is refused. The band exists to stop fat-finger errors and abnormal trades from printing far from fair value, and it shows up most often on thin books and during fast moves.",
    short: [
      {
        b: "The band is anchored to the mark price.",
        t: "Binance's PERCENT_PRICE filter requires a buy price no higher than mark price × multiplierUp and a sell price no lower than mark price × multiplierDown; the multipliers are set per contract."
      },
      {
        b: "Limit and market orders fail differently.",
        t: "A limit order outside the band is rejected outright (errors -4016 and -4024 on Binance), while a market order is refused with -4131 if the best counterparty price is outside the band, or expires partially filled once the band is reached."
      },
      {
        b: "The band moves with the mark price.",
        t: "As the mark price changes, the allowed upper and lower prices change with it, so an order that passed a minute ago can be rejected now if the band has moved."
      }
    ],
    blocks: [
      {
        h: "How the price band is calculated",
        p: [
          "On Binance USDⓈ-M futures the PERCENT_PRICE filter defines the valid range from the mark price: a buy order's price must be at or below markPrice × multiplierUp, and a sell order's price at or above markPrice × multiplierDown. The multipliers are published per symbol in GET /fapi/v1/exchangeInfo; examples on Binance's page use 1.15 and 0.85 for a ±15% band. The market-order version is the Market Order Price Cap/Floor Ratio, and the API also carries a marketTakeBound value for the maximum price difference a market order can make from the mark price.",
          "The ratios differ by contract and change over time. Binance's trading-rules page lists the Market Order Price Cap/Floor Ratio per symbol — for example 5% for XRPUSDT and 10% for DASHUSDT when read in late 2026 — and the exchange may tighten them further during extreme moves."
        ],
        table: {
          head: [
            "Order type / situation",
            "Binance error",
            "What it means"
          ],
          rows: [
            [
              "Buy limit above the cap",
              "-4016 PRICE_HIGHTER_THAN_MULTIPLIER_UP",
              "Limit price is higher than mark price × multiplierUp"
            ],
            [
              "Sell limit below the floor",
              "-4024 PRICE_LOWER_THAN_MULTIPLIER_DOWN",
              "Limit price is lower than mark price × multiplierDown"
            ],
            [
              "Market order, best price outside the band",
              "-4131 MARKET_ORDER_REJECT",
              "Counterparty's best price does not meet the PERCENT_PRICE filter"
            ],
            [
              "Market order runs out of in-band liquidity",
              "Partially filled, then expires",
              "Unfilled remainder is cancelled once the price cap/floor ratio is exceeded"
            ],
            [
              "Bybit equivalent",
              "Order price limit exceeded",
              "Venue-specific price limit message for the same concept"
            ]
          ]
        }
      },
      {
        h: "What to do when an order is refused",
        p: [
          "Look at the order book and the mark price together. If the best ask is far above the mark price, a market buy will be refused until the gap closes or new sell orders arrive inside the band. Waiting a few seconds usually helps in a transient spike; a smaller order needs fewer price levels and is less likely to run into the edge of the band.",
          "For a limit order, price it inside the band. If the order is meant to close a position, note that the filter applies to any order request even if it would reduce the position — the exchange does not exempt exits. In a thin market where the book is outside the band, an IOC limit order priced at the edge of the band can take everything a market order would have been allowed to take, and it tells you how much was filled."
        ],
        code: {
          lines: [
            "# Binance PERCENT_PRICE filter (per symbol, from exchangeInfo):",
            "#   BUY : price <= markPrice * multiplierUp",
            "#   SELL: price >= markPrice * multiplierDown",
            "",
            "# example: mark price 2.0000, band +/-5% -> 1.9000 to 2.1000",
            "#   buy limit at 2.1200 -> rejected -4016",
            "#   buy market when best ask 2.1300 -> rejected -4131",
            "#   buy market 1,000 units, 300 offered up to 2.05 -> 300 filled, rest expires",
            "",
            "# bot pattern: read depth + mark price, send LIMIT IOC at band edge"
          ]
        }
      },
      {
        h: "Why the band matters on thin contracts",
        p: [
          "On liquid large-cap contracts the band is rarely noticed because the book sits close to the mark price. On small-cap perpetuals the spread can be wide and the book can lag the mark price by several percent, so market orders are refused more often and liquidations can be affected too. During fast moves the mark price comes from the spot index while the perp's book can be far away, widening the gap.",
          "Do not retry the same rejected market order in a loop — the answer will be the same until the book changes, and each attempt counts against the exchange's order rate limits. For a bot, read the order book, compute the band, and send a limit order with IOC time-in-force; handle partial fills explicitly."
        ],
        ul: [
          "<b>The band uses mark price, not last price.</b> A book that moved away from mark can be outside the band.",
          "<b>Limit orders are rejected; market orders refused or expired.</b> Both fail differently.",
          "<b>Exits are not exempt.</b> Closing a position can hit the same filter on a thin book.",
          "<b>Use limit IOC at the edge.</b> It fills what the band allows and returns the rest."
        ],
        warn: "During an extreme move Binance can tighten the price cap or suspend trading in a contract. A stop or liquidation order may not fill at the expected price if the book is outside the band; keep leverage modest on thin contracts."
      }
    ],
    faq: [
      {
        q: "What is the price limit on Binance futures orders?",
        a: "Each contract has a PERCENT_PRICE filter band around the mark price: buy prices cannot be above markPrice × multiplierUp and sell prices cannot be below markPrice × multiplierDown. The multipliers are published per symbol in exchangeInfo and listed on the trading-rules page."
      },
      {
        q: "What does Binance error -4131 mean?",
        a: "MARKET_ORDER_REJECT: the best counterparty price is outside the PERCENT_PRICE band around the mark price, so the market order is refused. Wait for the book to move, reduce the size, or use a limit order priced inside the band."
      },
      {
        q: "Why was my limit buy rejected with -4016?",
        a: "The limit price is higher than mark price × multiplierUp, outside the allowed band. Lower the price so it sits within the band, or use the BBO price from the order book."
      },
      {
        q: "Does the price band apply to closing orders?",
        a: "Yes. The filter applies to any order request, including reduce-only and position-closing orders. On a thin book where the best price is outside the band, place a limit IOC order at the edge of the band instead."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-last-price-protection-trigger.html",
        t: "Stop triggers and price protection",
        d: "How mark and last price govern stop triggers and protections."
      },
      {
        h: "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        t: "Mark vs index vs last price",
        d: "Why the band's anchor, the mark price, can diverge from the last trade."
      },
      {
        h: "/qa/crypto-bybit-order-price-limit-exceeded.html",
        t: "Bybit order price limit",
        d: "The same price-band concept on another exchange."
      }
    ]
  },
  {
    slug: "crypto-futures-index-price-component-exchanges",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Pricing",
    question: "Why is the same coin's index price different on Binance, Bybit and OKX?",
    shortQ: "Each exchange builds its own index from a different set of spot venues, with different weights, outlier rules and refresh timing, so the index prices differ by a few tenths of a percent in normal markets and by more during fast moves or when one venue's spot market is dislocated. Since mark price and liquidation are anchored to each venue's index, the same position can have different liquidation prices on different exchanges.",
    title: "Why Index Prices Differ Across Exchanges | AutoCat",
    desc: "Binance, Bybit and OKX each compute their own index from different spot venues and weights. Why the numbers differ and what that means for mark price and liquidation.",
    keywords: "index price difference exchanges, binance index price components, bybit index price, okx index price, mark price index formula, crypto index price weighting",
    lede: "The index price is supposed to represent the fair spot value of a coin, but there is no single official price. Every derivatives exchange runs its own index: it picks a set of spot exchanges, weights their prices by volume or liquidity, discards outlier quotes and averages them. Change the list of venues or the weights and the resulting index moves a little. Traders comparing charts across exchanges see small gaps every day and bigger ones when the spot market is stressed.",
    short: [
      {
        b: "Different spot venues in the basket.",
        t: "Each exchange selects its own reference venues for an index — major spot exchanges and sometimes its own spot market — so the input prices are not identical."
      },
      {
        b: "Different weights and outlier rules.",
        t: "Venues weight components by volume or liquidity and exclude quotes that deviate too far from the median; the exact weights and deviation limits differ, which changes how the index reacts to one venue's move."
      },
      {
        b: "Mark price and liquidation follow each venue's index.",
        t: "Because each exchange's mark price is built from its own index, the same coin can have a slightly different mark price and liquidation trigger on Binance, Bybit and OKX."
      }
    ],
    blocks: [
      {
        h: "How an exchange index is built",
        p: [
          "An index price is a weighted average of the spot prices on a list of reference exchanges. Exchanges publish the list for each asset — typically a handful of large spot venues — and describe the weighting as proportional to volume or liquidity. To keep a single bad quote from moving the index, most venues compare each component with the median or with the previous index and drop or down-weight components that deviate more than a set percentage, or they use a median rather than a mean.",
          "dYdX v4 illustrates the design in its documentation: its oracle price is the median of reports from a set of independent Chainlink nodes, and its index price (used for funding and trigger orders) is the median of several exchanges' spot prices, with each exchange's price taken as the median of its best bid, best ask and last trade. Hyperliquid's oracle is computed by each validator as a weighted median of CEX spot prices, with weights depending on the CEX's liquidity. Binance, Bybit and OKX run their own baskets and weights and publish the component lists on their index pages."
        ],
        table: {
          head: [
            "Venue",
            "Index construction (as documented)",
            "Used for"
          ],
          rows: [
            [
              "Binance",
              "Weighted average of reference spot exchange prices with deviation handling",
              "Mark price, funding, liquidation"
            ],
            [
              "Bybit",
              "Own basket of spot exchanges with weights",
              "Mark price, funding, liquidation"
            ],
            [
              "OKX",
              "Own basket of spot exchanges with weights",
              "Mark price, funding, liquidation"
            ],
            [
              "Hyperliquid",
              "Validator-computed weighted median of CEX spot prices, weights by liquidity",
              "Oracle price for funding notional and liquidation reference"
            ],
            [
              "dYdX v4",
              "Oracle: median of Chainlink node reports; index: median of exchange spot prices",
              "Oracle for collateral and liquidation; index for funding and trigger orders"
            ]
          ]
        }
      },
      {
        h: "How big the difference can get",
        p: [
          "In calm markets the gaps are small — a few basis points to a few tenths of a percent — because all baskets contain the same large venues and arbitrage keeps spot prices close. The gap widens when one venue's spot market is dislocated by a large order, an outage, a withdrawal suspension or a regional premium, or when a coin trades mainly on one exchange and only thinly on the others in the basket. During a crash, venues can also differ in how quickly they drop an outlier component, so one index lags while another follows the falling price.",
          "Because mark price is index plus a premium, and liquidation is evaluated on mark price, a position in the same coin can be liquidated on one exchange before another. The gap is one reason cross-exchange hedges do not liquidate at the same time, and one reason traders should watch the index chart of the venue where their position actually lives."
        ],
        code: {
          lines: [
            "# simplified index construction:",
            "#   raw_i = spot price on reference exchange i",
            "#   if |raw_i - median(raw)| / median(raw) > deviation_limit -> drop or cap",
            "#   index = sum(weight_i * raw_i) / sum(weight_i)",
            "",
            "# on each venue the same coin can produce a different index:",
            "#   exchange A: venues [1,2,3,4] weights by volume -> index 100.00",
            "#   exchange B: venues [1,2,3,5] different weights -> index 100.07",
            "",
            "# mark price = index + smoothed premium;",
            "# liquidation evaluated on mark price of that venue."
          ]
        }
      },
      {
        h: "What to do with the difference",
        p: [
          "First, read the index page of the exchange where your position is held rather than comparing a chart from another venue. Binance, Bybit and OKX all publish multi-exchange index price pages showing the index and the component prices. Second, when trading a thin coin, check that the index is not dominated by a venue you cannot access or that has a wide spread; a derailed component can drag the settlement and liquidation prices of your venue.",
          "For cross-exchange strategies such as basis trades or hedges, remember that the two legs liquidate against different marks. A sharp move can take out one leg's liquidation price before the other's, leaving the hedge one-sided. Keep extra margin on both legs or use lower leverage when the venues' indices are visibly diverging."
        ],
        ul: [
          "<b>Each venue has its own basket.</b> The index is not a single global number.",
          "<b>Compare on the venue you trade.</b> Read that exchange's index page and component list.",
          "<b>Wide gaps signal stress.</b> A large divergence between venues usually means one spot market is dislocated.",
          "<b>Hedges liquidate at different times.</b> Two marks, two liquidation prices."
        ],
        warn: "A large gap between an exchange's index and the spot price on other venues can persist for minutes during an outage or a manipulation attempt. Do not assume the gap will close before your liquidation price is reached on that venue."
      }
    ],
    faq: [
      {
        q: "Why does the index price differ between Binance and Bybit?",
        a: "Each exchange computes its own index from its own list of reference spot exchanges, with its own weights and outlier rules. The input prices and weights differ, so the results differ slightly — more during fast moves or when a reference venue is dislocated."
      },
      {
        q: "What exchanges are in Binance's index price for BTC?",
        a: "Binance publishes the component list and weights on its index price page for each asset, and the list can change over time. Read the current component table on Binance rather than relying on an older list."
      },
      {
        q: "Does the index price differ from the mark price?",
        a: "Yes. The mark price is derived from the index plus a smoothed premium for the perpetual contract. The index is the spot reference; the mark is the contract's fair-value estimate used for liquidation and PnL."
      },
      {
        q: "Can index price differences cause a position to be liquidated on one exchange but not another?",
        a: "Yes. Liquidation is evaluated against each venue's own mark price, which is built from its own index. In a fast or dislocated market the two marks can differ enough to trigger one venue first."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        t: "Mark vs index vs last price",
        d: "How the index feeds the mark price that triggers liquidation."
      },
      {
        h: "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        t: "Hyperliquid oracle and funding",
        d: "How a perp DEX builds its oracle from a weighted median of CEX prices."
      },
      {
        h: "/qa/solana-pyth-oracle-price-stale-error.html",
        t: "Pyth stale price error",
        d: "Why an oracle price can stop updating on a Solana venue."
      }
    ]
  },
  {
    slug: "crypto-futures-hyperliquid-funding-hourly-formula",
    group: "crypto",
    date: "2026-12-21",
    tag: "Perp DEX · Hyperliquid",
    question: "How does Hyperliquid calculate its hourly funding rate?",
    shortQ: "Hyperliquid computes an 8-hour-style funding rate from the average premium index — sampled every 5 seconds over the hour and measured against the spot oracle — plus a clamped interest component of 0.01% per 8 hours, then pays one eighth of that rate every hour. The payment is position size × oracle price × hourly rate, capped at 0.5% per hour, so the oracle price rather than the mark price sets the notional.",
    title: "Hyperliquid Hourly Funding Rate Explained | AutoCat",
    desc: "Hyperliquid pays funding every hour at one eighth of an 8-hour rate built from a 5-second premium sample and a clamped interest component, capped at 0.5%/hour.",
    keywords: "hyperliquid funding rate, hyperliquid hourly funding, hyperliquid funding formula, hyperliquid premium index, hyperliquid funding cap 0.5%, hyperliquid oracle price funding",
    lede: "Hyperliquid uses the same conceptual funding design as a centralised perpetual exchange but on an hourly schedule. The premium is measured from the order book's impact prices against the spot oracle every five seconds and averaged over the hour; the interest component is fixed at 0.01% per 8 hours; and the resulting 8-hour rate is divided by eight and charged hourly. The documentation spells out every term, which makes it possible to reproduce the payment yourself.",
    short: [
      {
        b: "The rate is paid hourly at one eighth.",
        t: "Hyperliquid applies the funding rate every hour at 1/8 of the computed 8-hour rate, so the hourly rate is the number to multiply by notional for the payment."
      },
      {
        b: "Premium is sampled every 5 seconds.",
        t: "The premium is the difference between the order book's impact bid/ask and the oracle price divided by the oracle price, averaged over the hour; the interest component is 0.01% per 8 hours (0.00125% per hour) and the gap between it and the premium is clamped to ±0.05%."
      },
      {
        b: "Notional uses the oracle price, and the cap is 0.5% per hour.",
        t: "The payment is position size × oracle price × hourly funding rate, capped at 0.5% per hour for every native perp — a much looser cap than centralised exchanges."
      }
    ],
    blocks: [
      {
        h: "The formula from the Hyperliquid docs",
        p: [
          "Hyperliquid documents the 8-hour funding rate as: Funding Rate (F) = Average Premium Index (P) + clamp(interest rate − Premium Index (P), −0.0005, 0.0005). The interest rate is fixed at 0.01% every 8 hours (0.00125% per hour), described as the difference between borrowing USD and borrowing spot crypto. The premium index is impact_price_difference divided by oracle_price, where impact_price_difference = max(impact_bid_px − oracle_px, 0) − max(oracle_px − impact_ask_px, 0), sampled every 5 seconds and averaged over the hour.",
          "The funding rate is paid hourly at one eighth of the computed 8-hour rate. The payment at the end of each hour is position_size × oracle_price × funding_rate, so the spot oracle price converts position size into notional — not the mark price. The funding rate is capped at 0.5% per hour, and the cap and hourly interval are the same across native perps. HIP-3 builder-deployed perps use a more responsive premium formula and parameters set by the deployer."
        ],
        table: {
          head: [
            "Term",
            "Hyperliquid value",
            "Note"
          ],
          rows: [
            [
              "Interest rate component",
              "0.01% per 8 hours = 0.00125% per hour",
              "Fixed for native perps"
            ],
            [
              "Clamp on (interest − premium)",
              "±0.05% (0.0005)",
              "Limits the interest adjustment"
            ],
            [
              "Premium sampling",
              "Every 5 seconds, averaged over the hour",
              "From impact bid/ask versus oracle price"
            ],
            [
              "Payment frequency",
              "Every hour at 1/8 of the 8-hour rate",
              "Paid peer-to-peer, no fees collected"
            ],
            [
              "Funding cap",
              "0.5% per hour",
              "Same for all native perps"
            ],
            [
              "Payment notional",
              "position_size × oracle_price",
              "Uses the oracle price, not mark price"
            ]
          ]
        }
      },
      {
        h: "A worked example",
        p: [
          "Take a long of 10 contracts where each contract is 1 BTC and the oracle price is 10,000 USD, with the impact bid at 10,100 USD (a 1% premium). The premium index is 0.01. The clamped difference is clamp(0.0001 − 0.01, −0.0005, 0.0005) = −0.0005, so the 8-hour funding rate is 0.01 − 0.0005 = 0.0095, or 0.95%. The hourly rate is 0.95% / 8 = 0.11875%. Because the rate is positive, the long pays: payment = 10 × 10,000 × 0.0011875 = 118.75 USD for that hour.",
          "In a flat market where the impact prices equal the oracle, the premium is zero, so the clamp contributes +0.0005 and the 8-hour rate is 0.05% (0.00625% per hour) — the interest component paid to shorts. The cap only matters when the premium is extreme: 0.5% per hour is very high, and Hyperliquid's documentation notes its cap is less aggressive than centralised exchange caps."
        ],
        code: {
          lines: [
            "# Hyperliquid funding (from the docs):",
            "premium = impact_price_difference / oracle_price",
            "impact_price_difference = max(impact_bid - oracle, 0) - max(oracle - impact_ask, 0)",
            "F_8h = average_premium + clamp(0.0001 - average_premium, -0.0005, 0.0005)",
            "hourly_rate = F_8h / 8",
            "payment = position_size * oracle_price * hourly_rate   # long pays if positive",
            "",
            "# example: long 10 BTC, oracle 10,000, impact bid 10,100",
            "premium = 0.01",
            "clamp(0.0001 - 0.01, -0.0005, 0.0005) = -0.0005",
            "F_8h = 0.01 - 0.0005 = 0.0095",
            "hourly_rate = 0.0095 / 8 = 0.0011875",
            "payment = 10 * 10,000 * 0.0011875 = 118.75 USD"
          ]
        }
      },
      {
        h: "What is different from a centralised exchange",
        p: [
          "Three details stand out. First, funding is hourly, not 8-hourly, so the headline rate on the page is much smaller than an 8-hour rate even though the daily cost can be similar. Second, the payment uses the oracle price for notional, not the mark price, so the amount you pay does not change just because the order book's mid moves. Third, the oracle itself is computed by validators as a weighted median of CEX spot prices — a permissionless design that depends on the validator set and its CEX price feeds.",
          "The premium is sampled every 5 seconds rather than every minute, making Hyperliquid's rate responsive to order book pressure within the hour. For HIP-3 markets deployed by builders, the premium formula uses the midpoint of the impact bid and ask instead of the bid/ask difference, and the deployer sets a funding multiplier, interest rate and clamp. Always check whether a market is a native perp or an HIP-3 market before comparing its rate."
        ],
        ul: [
          "<b>Hourly settlement, 8-hour-scaled rate.</b> Multiply the hourly rate by 24 for the daily cost.",
          "<b>Oracle price sets notional.</b> The payment is size × oracle price × hourly rate.",
          "<b>Cap is 0.5% per hour.</b> That is a daily ceiling of 12% at the extreme.",
          "<b>HIP-3 markets differ.</b> Their premium and parameters come from the deployer."
        ],
        warn: "An hourly funding rate of 0.5% at the cap is a daily cost of 12% of notional for the paying side. On a leveraged position a few hours at such rates can wipe out the margin faster than price moves. Check the rate history before holding through a crowded market."
      }
    ],
    faq: [
      {
        q: "How often is funding paid on Hyperliquid?",
        a: "Every hour. Hyperliquid computes an 8-hour-style funding rate and pays one eighth of it each hour, using the oracle price to convert position size into notional."
      },
      {
        q: "What is Hyperliquid's funding rate formula?",
        a: "F = Average Premium Index + clamp(interest rate − premium, −0.05%, +0.05%), where the interest rate is 0.01% per 8 hours and the premium is sampled every 5 seconds from impact prices versus the spot oracle. The hourly payment is F / 8."
      },
      {
        q: "What is the maximum funding rate on Hyperliquid?",
        a: "Funding is capped at 0.5% per hour for every native perp. The cap and hourly interval do not depend on the asset; HIP-3 builder-deployed markets set their own parameters."
      },
      {
        q: "Does Hyperliquid use mark price or oracle price for funding?",
        a: "The payment notional uses the oracle price: payment = position_size × oracle_price × funding_rate. The oracle is the validator-computed weighted median of CEX spot prices."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        t: "Funding rate formula on CEXs",
        d: "How the 8-hour Binance-style formula compares with Hyperliquid's."
      },
      {
        h: "/qa/crypto-futures-hyperliquid-cross-vs-isolated-margin.html",
        t: "Hyperliquid margin modes",
        d: "How cross and isolated margin work on the same venue."
      },
      {
        h: "/qa/crypto-hyperliquid-usdc-arbitrum-bridge.html",
        t: "Hyperliquid USDC bridge",
        d: "How USDC gets onto Hyperliquid from Arbitrum."
      }
    ]
  },

  {
    slug: "crypto-futures-hyperliquid-cross-vs-isolated-margin",
    group: "crypto",
    date: "2026-12-21",
    tag: "Perp DEX · Hyperliquid",
    question: "How do cross and isolated margin work on Hyperliquid?",
    shortQ: "On Hyperliquid, cross margin shares the whole account's value across all cross positions, so one losing trade can draw on the rest of the account and the cross liquidation price does not depend on the leverage setting — lower leverage simply uses more collateral. Isolated margin assigns a fixed margin to one asset's position; only that margin backs it and its liquidation price depends on the leverage chosen for that position.",
    title: "Hyperliquid Cross vs Isolated Margin Explained | AutoCat",
    desc: "Hyperliquid cross margin uses the whole account as collateral and ignores the leverage setting for liquidation. Isolated margin caps each position to its own allocation.",
    keywords: "hyperliquid cross margin, hyperliquid isolated margin, hyperliquid leverage, hyperliquid liquidation price leverage, hyperliquid margin mode, hyperliquid cross isolated difference",
    lede: "Hyperliquid distinguishes margin modes more sharply than a centralised exchange's label suggests. A cross-margin position is backed by the whole account value, so its liquidation price is set by account equity minus total maintenance margin rather than by the leverage slider you chose. An isolated position has its own margin allocation, so the leverage you pick there really does decide how much margin is reserved and where the liquidation price sits.",
    short: [
      {
        b: "Cross margin pools the account.",
        t: "All cross positions share the account's collateral; account value minus the total maintenance margin required is the margin available. The cross liquidation price is independent of the leverage setting — a lower leverage just uses more collateral for the same position."
      },
      {
        b: "Isolated margin reserves a slice per position.",
        t: "An isolated position is backed only by the isolated margin allocated to it, calculated from the notional and the leverage you set. Its liquidation price depends on that leverage, and a backstop liquidation leaves the cross account untouched."
      },
      {
        b: "Maintenance margin is tied to max leverage.",
        t: "On Hyperliquid maintenance margin is half of the initial margin at the asset's maximum leverage — between 1.25% for 40x-max assets and 16.7% for 3x-max assets — and the liquidation formula uses the tier at the liquidation price."
      }
    ],
    blocks: [
      {
        h: "How the two modes calculate margin available",
        p: [
          "Hyperliquid's documented liquidation formula is liq_price = price − side × margin_available / position_size / (1 − l × side), where side is 1 for a long and −1 for a short, and l is 1 divided by the maintenance leverage for the position tier. For a cross position, margin_available = account_value − maintenance_margin_required (across all positions). For an isolated position, margin_available = isolated_margin − maintenance_margin_required for that position.",
          "That single difference explains the behaviour traders notice. In cross margin, changing the leverage slider does not move the liquidation price much because the same account value backs the same position; the setting mostly affects how much margin is shown as used. In isolated margin, lowering leverage allocates more isolated margin to the position, which directly moves the liquidation price further away."
        ],
        table: {
          head: [
            "Aspect",
            "Cross margin",
            "Isolated margin"
          ],
          rows: [
            [
              "Collateral",
              "Whole account value",
              "Margin allocated to that position"
            ],
            [
              "Margin available term",
              "account_value − total maintenance margin",
              "isolated_margin − position maintenance margin"
            ],
            [
              "Effect of leverage slider",
              "Liquidation price largely unchanged; more/less collateral shown",
              "Directly sets the isolated margin and liquidation price"
            ],
            [
              "Liquidation scope",
              "Cross positions and cross margin transferred together on backstop",
              "Only that isolated position and margin are affected"
            ],
            [
              "Best for",
              "Portfolio of cross positions, hedges",
              "Bounded single-asset speculation"
            ]
          ]
        }
      },
      {
        h: "A worked example using the documented formula",
        p: [
          "Take a BTC long with price 60,000, position size 0.5 BTC, side 1, and maintenance leverage 50x so l = 1/50 = 0.02 (maintenance margin 2%, an illustrative tier). In cross mode with account value 4,000 USDC and maintenance margin required 600 USDC, margin_available = 3,400. The liquidation price is 60,000 − 1 × 3,400 / 0.5 / (1 − 0.02 × 1) = 60,000 − 6,800 / 0.98 ≈ 53,061 USDC.",
          "In isolated mode with the same 0.5 BTC position and 4,000 USDC of isolated margin, maintenance margin required is the same 600 USDC, so the formula gives the same starting liquidation price. If you lower the isolated leverage so that 6,000 USDC of isolated margin is allocated, margin_available becomes 5,400 and the liquidation price falls to roughly 48,980. In cross mode, allocating that extra 2,000 USDC to the account would also help, but the leverage slider alone would not do it."
        ],
        code: {
          lines: [
            "# Hyperliquid liquidation price (from the docs):",
            "#   liq = price - side * margin_available / position_size / (1 - l * side)",
            "#   side = 1 long, -1 short ; l = 1 / maintenance_leverage",
            "#   margin_available (cross)    = account_value - total_maintenance_margin",
            "#   margin_available (isolated) = isolated_margin - position_maintenance_margin",
            "",
            "# example (long 0.5 BTC at 60,000, l = 0.02):",
            "#   cross: account 4,000, mm req 600 -> available 3,400",
            "liq = 60000 - 1 * 3400 / 0.5 / 0.98 = 53,061",
            "#   isolated with 6,000 margin, mm 600 -> available 5,400",
            "liq = 60000 - 5400 / 0.5 / 0.98 = 48,980"
          ]
        }
      },
      {
        h: "Choosing a mode and what to watch",
        p: [
          "Use cross margin when you run several positions whose PnL can offset, or when you want the whole account to buffer a trade. Use isolated margin when a single speculative position should have a known maximum loss or when you do not want one asset's losses to touch the rest of the account. Note that a cross backstop liquidation transfers all cross positions and cross margin together, so if you have no isolated positions the account ends up at zero.",
          "On Hyperliquid the maintenance margin is not returned in a backstop liquidation, so placing a stop-loss or exiting before the mark price reaches the liquidation price is the way to keep it. Also remember that mark price combines external CEX prices with Hyperliquid's own book state, so the liquidation price shown can differ from the book price during volatility."
        ],
        ul: [
          "<b>Cross margin ignores leverage for liquidation.</b> Only account value and maintenance margin matter.",
          "<b>Isolated leverage matters.</b> Lower leverage allocates more isolated margin and moves the trigger away.",
          "<b>Backstop keeps the maintenance margin.</b> Exit with a stop before the mark reaches the liquidation price.",
          "<b>Cross backstop moves everything.</b> All cross positions and margin transfer together."
        ],
        warn: "A cross position on Hyperliquid can be liquidated by losses in another cross position. If you want a trade to be isolated from the rest of your account, choose isolated margin before opening it; switching later may require closing positions."
      }
    ],
    faq: [
      {
        q: "What is the difference between cross and isolated margin on Hyperliquid?",
        a: "Cross margin shares the whole account value across all cross positions, so the liquidation price depends on account equity rather than the leverage setting. Isolated margin reserves a fixed margin per position; only that margin backs it, and its liquidation price depends on the leverage chosen."
      },
      {
        q: "Does changing leverage on Hyperliquid change my liquidation price?",
        a: "In isolated margin it does, because leverage sets how much isolated margin is allocated to the position. In cross margin the liquidation price is largely independent of the leverage setting, since the whole account value backs the position either way."
      },
      {
        q: "What is Hyperliquid's maintenance margin?",
        a: "Hyperliquid sets maintenance margin at half of the initial margin at the asset's maximum leverage — 1.25% for assets with 40x max leverage up to 16.7% for 3x-max assets. Margin tiers apply for larger position values."
      },
      {
        q: "What happens when a cross position is backstop liquidated on Hyperliquid?",
        a: "The trader's cross positions and cross margin are transferred to the liquidator vault, and if there are no isolated positions the account ends with zero equity. The maintenance margin is not returned."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-hyperliquid-liquidation-mechanism.html",
        t: "Hyperliquid liquidation mechanism",
        d: "Book liquidation, partial liquidations and the backstop vault."
      },
      {
        h: "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        t: "Hyperliquid hourly funding",
        d: "How funding is calculated and paid on Hyperliquid."
      },
      {
        h: "/qa/crypto-hyperliquid-usdc-arbitrum-bridge.html",
        t: "Bridging USDC to Hyperliquid",
        d: "How USDC collateral reaches the venue from Arbitrum."
      }
    ]
  },
  {
    slug: "crypto-futures-hyperliquid-hlp-vault-how-it-works",
    group: "crypto",
    date: "2026-12-21",
    tag: "Perp DEX · Hyperliquid",
    question: "What is the Hyperliquid HLP vault, and how does it earn or lose money?",
    shortQ: "HLP (Hyperliquidity Provider) is Hyperliquid's community-owned protocol vault: depositors supply USDC and the vault runs market-making strategies, performs liquidations through its liquidator vault, supplies USDC in Earn and accrues a share of trading fees. Deposits have a 4-day lock-up, the vault has no profit-share fee, and it can lose money when market-making inventory moves against it.",
    title: "Hyperliquid HLP Vault: How It Works and Risks | AutoCat",
    desc: "HLP is Hyperliquid's community-owned vault: market making, liquidations, Earn and fee share. How it earns, how it loses, and the 4-day deposit lock-up.",
    keywords: "hyperliquid HLP, HLP vault explained, hyperliquid liquidator vault, hyperliquid earn, HLP lockup 4 days, HLP risk",
    lede: "HLP is the vault that keeps Hyperliquid liquid. It is not a passive yield product in the ordinary sense: depositors put USDC into a protocol vault that runs multiple market-making strategies, takes over positions the order book cannot liquidate and lends USDC through Earn. Its returns come from spreads, fees and liquidation profits; its losses come from inventory the market moves against. The vault is fully community-owned and charges no profit share, which is why it is popular — and why its drawdowns are worth understanding before depositing.",
    short: [
      {
        b: "It is a protocol vault, community-owned.",
        t: "Anyone can deposit USDC into HLP and share its profit and loss; the vault has no fee or profit-share cut for a leader because it is a protocol vault, and deposits have a 4-day lock-up from the most recent deposit."
      },
      {
        b: "It earns from market making, liquidations and fees.",
        t: "HLP supplies liquidity across Hyperliquid's books with multiple strategies, acts as the backstop liquidator through its liquidator vault, supplies USDC in Earn and accrues a portion of trading fees."
      },
      {
        b: "It can lose money.",
        t: "Market-making inventory loses when prices move sharply against it, and backstop liquidations are profitable only on average — HLP's share price falls in bad markets and recovers over time."
      }
    ],
    blocks: [
      {
        h: "What HLP does with deposited USDC",
        p: [
          "Hyperliquid's documentation describes HLP as a protocol vault that provides liquidity through multiple market-making strategies, performs liquidations, supplies USDC in Earn and accrues a portion of trading fees. Depositors receive vault shares whose value moves with the vault's profit and loss. The deposit lock-up is 4 days: you can withdraw 4 days after your most recent deposit, so a deposit made on the 14th can be withdrawn on the 18th at the same time.",
          "The liquidation function is the part most traders interact with without knowing it. When a trader's account equity drops below maintenance margin, Hyperliquid first attempts to close the positions with market orders on the book. If equity falls below two-thirds of the maintenance margin without a successful book liquidation, a backstop liquidation happens through the liquidator vault — a component strategy of HLP. Positions that are below two-thirds of maintenance margin can be taken over by the vault, and on average backstop liquidations are profitable for the liquidator."
        ],
        table: {
          head: [
            "Activity",
            "How it earns",
            "How it loses"
          ],
          rows: [
            [
              "Market making",
              "Spread and maker rebates on both sides of the books",
              "Inventory moves against the vault in a sharp trend"
            ],
            [
              "Liquidator vault (backstop)",
              "Takes over positions below 2/3 maintenance margin at a discount",
              "Adverse moves before the position is exited"
            ],
            [
              "Earn / USDC supply",
              "Interest paid by borrowers of USDC",
              "Borrower default or liquidity squeeze"
            ],
            [
              "Trading fee share",
              "A portion of trading fees accrues to the vault",
              "Not a loss source directly"
            ]
          ]
        }
      },
      {
        h: "Key parameters depositors should know",
        p: [
          "HLP has no profit-share fee because it is a protocol vault; individual (legacy) user vaults charge their leader a profit share of typically 10% and have a 1-day lock-up. Reports show HLP's vault value per share changes continuously with its PnL; the vault page shows PnL, volume and positions. Hyperliquid's docs warn that all strategies carry risk and past performance is not a guarantee.",
          "Because HLP is the backstop liquidator, its performance is correlated with market stress: it tends to make money when liquidations are profitable (volatile but mean-reverting markets) and lose money when a strong directional move runs over its market-making inventory. A large sell-off can take a visible bite out of the share price before the vault recovers."
        ],
        code: {
          lines: [
            "# HLP deposit / withdrawal mechanics (from the docs):",
            "#   - protocol vault: no leader fee, no profit share",
            "#   - deposit lock-up: 4 days (from your most recent deposit)",
            "#   - share price = vault value / shares outstanding",
            "#   - PnL sources: market making, liquidations, Earn, fee share",
            "",
            "# legacy user vaults (for comparison):",
            "#   - lock-up: 1 day",
            "#   - leader profit share: typically 10%",
            "#   - leader must keep >= 5% of the vault",
            "",
            "# API action: { type: 'vaultTransfer', vaultAddress, isDeposit, usd }"
          ]
        }
      },
      {
        h: "Risks and who HLP is for",
        p: [
          "HLP is not a savings account. Its APY is not guaranteed, the share price can fall, and the lock-up means you may wait up to four days to withdraw after you decide to leave — in a market crash that delay is exactly when you might want out. The vault also concentrates strategy risk: if a market-making strategy takes a large loss, all depositors share it proportionally.",
          "For traders, the more important consequence is on the other side: if your position goes below two-thirds of the maintenance margin and the book cannot liquidate it, the position and margin transfer to the liquidator vault and the maintenance margin is not returned. Placing a stop-loss above the liquidation price is the way to avoid that outcome. For depositors, treat HLP as a high-risk strategy allocation proportional to the risk you accept."
        ],
        ul: [
          "<b>4-day lock-up.</b> You can withdraw only 4 days after your most recent deposit.",
          "<b>No profit share.</b> Protocol vault, community-owned; legacy user vaults are different.",
          "<b>Correlated with stress.</b> HLP is the backstop liquidator, so its PnL swings in volatile markets.",
          "<b>Share price can fall.</b> Read the vault's PnL and drawdown history before depositing."
        ],
        warn: "A four-day lock-up means an HLP deposit cannot be exited instantly in a crash. Only deposit funds you will not need for at least that long, and remember that the vault's strategies can lose money."
      }
    ],
    faq: [
      {
        q: "What is HLP on Hyperliquid?",
        a: "HLP (Hyperliquidity Provider) is Hyperliquid's community-owned protocol vault. Depositors supply USDC and share the vault's PnL from market making, liquidations, USDC supply in Earn and a share of trading fees."
      },
      {
        q: "What is the HLP lock-up period?",
        a: "4 days. You can withdraw 4 days after your most recent deposit. Legacy user vaults have a 1-day lock-up."
      },
      {
        q: "Does HLP charge a fee?",
        a: "HLP is a protocol vault with no fee or profit share. Individual user vaults, by contrast, typically pay their leader a profit share of about 10%."
      },
      {
        q: "How does the liquidator vault relate to HLP?",
        a: "The liquidator vault is a component strategy of HLP. When a position falls below two-thirds of its maintenance margin and cannot be liquidated on the book, it is transferred to the liquidator vault, and the liquidated user's maintenance margin is not returned."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-hyperliquid-liquidation-mechanism.html",
        t: "Hyperliquid liquidation mechanism",
        d: "How book liquidations and the backstop vault work."
      },
      {
        h: "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        t: "Hyperliquid hourly funding",
        d: "How the venue's hourly funding is calculated."
      },
      {
        h: "/qa/crypto-hyperliquid-usdc-arbitrum-bridge.html",
        t: "Bridging USDC to Hyperliquid",
        d: "How the USDC deposited into HLP reaches Hyperliquid."
      }
    ]
  },
  {
    slug: "crypto-futures-hyperliquid-liquidation-mechanism",
    group: "crypto",
    date: "2026-12-21",
    tag: "Perp DEX · Hyperliquid",
    question: "How does liquidation work on Hyperliquid?",
    shortQ: "Hyperliquid liquidates a position when account equity falls below maintenance margin — half of the initial margin at the asset's max leverage, from 1.25% to 16.7%. It first sends market orders for the full position to the order book; positions larger than 100k USDC are partially liquidated in 20% chunks. If equity falls below two-thirds of maintenance margin without a successful book liquidation, the position is backstop-liquidated by the liquidator vault (part of HLP), with no clearance fee but the maintenance margin not returned.",
    title: "How Liquidation Works on Hyperliquid | AutoCat",
    desc: "Hyperliquid liquidates on mark price at maintenance margin, tries the order book first, partially liquidates large positions, and backstops to the HLP liquidator vault.",
    keywords: "hyperliquid liquidation, hyperliquid liquidation price, hyperliquid backstop liquidation, hyperliquid liquidator vault, hyperliquid partial liquidation, no liquidation fee hyperliquid",
    lede: "Liquidation on Hyperliquid is designed around the order book rather than a centralised liquidation engine. Most liquidations are sent as market orders that anyone can fill, which lets the liquidated trader keep whatever collateral remains and avoids a clearance fee. Only when the book cannot close the position before equity falls below two-thirds of the maintenance margin does the liquidator vault — part of HLP — take over the position and the remaining margin.",
    short: [
      {
        b: "Trigger is equity below maintenance margin.",
        t: "Maintenance margin is half of the initial margin at the asset's maximum leverage: 1.25% for assets with 40x max leverage up to 16.7% for 3x-max assets, with tiers for larger position values."
      },
      {
        b: "Book liquidation comes first.",
        t: "The venue sends market orders for the full position to the order book; if the fill closes enough of the position to meet maintenance margin, the remaining collateral stays with the trader and there is no clearance fee."
      },
      {
        b: "Backstop liquidator vault takes the rest.",
        t: "If equity falls below 2/3 of maintenance margin without a successful book liquidation, the position and its margin transfer to the liquidator vault (a strategy of HLP) and the maintenance margin is not returned."
      }
    ],
    blocks: [
      {
        h: "The liquidation process step by step",
        p: [
          "Liquidation is evaluated using the mark price, which Hyperliquid docs describe as combining external CEX prices with Hyperliquid's book state — more robust than a single instantaneous book price. When account equity falls below the maintenance margin, the venue attempts to close the entire position with market orders to the book. The orders may be fully or partially filled; if maintenance margin is met afterwards, the process stops and remaining collateral stays with the trader.",
          "For a liquidatable position larger than 100k USDC (10k USDC on testnet), only 20% of the position is sent as a market order to the book; after that block there is a 30-second cooldown during which all market liquidation orders for that user are for the entire position. If equity drops below two-thirds of the maintenance margin without a successful book liquidation, a backstop liquidation happens through the liquidator vault. A cross backstop transfers all cross positions and cross margin; an isolated backstop transfers only that isolated position and margin."
        ],
        table: {
          head: [
            "Stage",
            "Condition",
            "What happens"
          ],
          rows: [
            [
              "Maintenance breach",
              "Equity < maintenance margin at mark price",
              "Market orders for the full position sent to the book"
            ],
            [
              "Partial liquidation",
              "Position > 100k USDC",
              "20% sent as market order; 30s cooldown then full-size orders if still liquidatable"
            ],
            [
              "Book liquidation succeeds",
              "Maintenance margin met after fills",
              "Trader keeps remaining collateral; no clearance fee"
            ],
            [
              "Backstop liquidation",
              "Equity < 2/3 of maintenance margin and book liquidation failed",
              "Position and margin transferred to the liquidator vault (HLP); maintenance margin not returned"
            ],
            [
              "Cross vs isolated backstop",
              "Depends on the position's mode",
              "Cross: all cross positions and cross margin; isolated: only that position"
            ]
          ]
        }
      },
      {
        h: "Liquidation price and the partial-liquidation rule",
        p: [
          "The documented liquidation formula is liq_price = price − side × margin_available / position_size / (1 − l × side), with side 1 for long and −1 for short, and l = 1 / maintenance_leverage for the tier at the liquidation price. For cross positions margin_available = account_value − maintenance_margin_required; for isolated positions it is isolated_margin − position maintenance margin. The docs note that the estimated liquidation price shown when entering can differ from the actual one because liquidity on the book changes, and that the actual price can move with funding and other positions' PnL.",
          "Because a large position is only partially liquidated in 20% chunks, a trader with a position over 100k USDC may see a partial close, then a 30-second pause, then further liquidations if the price keeps moving. The maintenance margin is not returned in a backstop liquidation: the docs explain that the liquidator vault needs a buffer to be profitable on average."
        ],
        code: {
          lines: [
            "# Hyperliquid liquidation trigger and formula:",
            "#   maintenance margin = 0.5 * initial margin at max leverage",
            "#     40x max -> 1.25% ; 3x max -> 16.7% (varies by asset, tiers)",
            "#   liq_price = price - side * margin_available / size / (1 - l * side)",
            "#     side = 1 long, -1 short ; l = 1 / maintenance_leverage",
            "",
            "# process:",
            "#   1) equity < maintenance margin -> market orders to the book",
            "#   2) position > 100k USDC -> 20% partial, 30s cooldown",
            "#   3) equity < (2/3) * maintenance margin -> liquidator vault backstop",
            "#   -> no clearance fee on book liquidation"
          ]
        }
      },
      {
        h: "How to avoid the backstop",
        p: [
          "The docs are explicit: to avoid losing the maintenance margin, place stop-loss orders or exit positions before the mark price reaches the liquidation price. A stop placed above the liquidation price exits as a normal order on the book, usually at a better price and without the backstop transfer. Also check the mark price rather than the book price when monitoring — in volatile markets the mark price can differ significantly from the book price on the venue.",
          "If you see unexpected partial closes on a large position, that is the 20% partial-liquidation rule at work. If a position is transferred to the liquidator vault, the position history will show the backstop liquidation. Watch the ADL/insurance mechanics on other venues as a comparison: Hyperliquid has no clearance fee and no separate ADL, relying on the book and the liquidator vault instead."
        ],
        ul: [
          "<b>Mark price is the trigger.</b> Monitor the mark price, not just the book price.",
          "<b>Book first, vault second.</b> Backstop only if equity goes below 2/3 of maintenance margin.",
          "<b>Large positions close in 20% steps.</b> A 30-second cooldown follows a partial liquidation.",
          "<b>Stops protect the maintenance margin.</b> Backstop liquidations do not return it."
        ],
        warn: "During high volatility the mark price may differ significantly from the book price, so the liquidation price shown can be reached without the book showing the same level. Use a stop-loss above the liquidation price rather than relying on the book price as a reference."
      }
    ],
    faq: [
      {
        q: "How does liquidation work on Hyperliquid?",
        a: "When account equity falls below maintenance margin at the mark price, Hyperliquid sends market orders for the position to the order book. If equity falls below two-thirds of maintenance margin without a successful book liquidation, the position is transferred to the liquidator vault (part of HLP)."
      },
      {
        q: "What is the maintenance margin on Hyperliquid?",
        a: "It is half of the initial margin at the asset's maximum leverage — 1.25% for 40x-max assets up to 16.7% for 3x-max assets — with tiers applied to larger position values."
      },
      {
        q: "Does Hyperliquid charge a liquidation fee?",
        a: "No clearance fee. When a liquidation is closed through the order book, remaining collateral stays with the trader. In a backstop liquidation through the liquidator vault, the maintenance margin is not returned."
      },
      {
        q: "What is a partial liquidation on Hyperliquid?",
        a: "For positions larger than 100k USDC, only 20% is sent as a market liquidation order to the book at first. A 30-second cooldown follows, during which further liquidation orders for that user are for the entire position."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-hyperliquid-cross-vs-isolated-margin.html",
        t: "Hyperliquid margin modes",
        d: "How cross and isolated margin decide what a liquidation touches."
      },
      {
        h: "/qa/crypto-futures-liquidation-clearance-fee.html",
        t: "Liquidation fees compared",
        d: "How Hyperliquid's no-clearance-fee model differs from centralised venues."
      },
      {
        h: "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        t: "Liquidation price formula",
        d: "The general long and short formulas for liquidation price."
      }
    ]
  },
  {
    slug: "crypto-futures-hyperliquid-orderbook-onchain-vs-amm",
    group: "crypto",
    date: "2026-12-21",
    tag: "Perp DEX · Hyperliquid",
    question: "Is Hyperliquid's order book on-chain, and how does it differ from an AMM perp?",
    shortQ: "Yes: Hyperliquid's HyperCore runs fully on-chain perpetual and spot order books with price-time priority, margin checks in the clearinghouse and one-block finality from HyperBFT consensus — no off-chain order book crutch. That contrasts with AMM-style perp DEXs, where a virtual AMM or liquidity pool quotes prices from a curve or oracle rather than resting limit orders.",
    title: "Hyperliquid Order Book: On-Chain vs AMM Perps | AutoCat",
    desc: "Hyperliquid runs fully on-chain central-limit order books on HyperCore with HyperBFT consensus. How that differs from vAMM and oracle-pool perp DEX designs.",
    keywords: "hyperliquid on-chain order book, hypercore, hyperbft, hyperliquid vs amm perp, onchain clob, drift vamm vs hyperliquid, perp dex architecture",
    lede: "Perpetual DEXs have taken two broad approaches. One puts an order book on-chain — users post limit orders and a matching engine fills them by price-time priority. The other uses an AMM or liquidity pool that quotes prices from a curve or an oracle: there are no resting orders, just a formula the trader trades against. Hyperliquid belongs firmly to the first group, and its architecture explains its speed and its fee model.",
    short: [
      {
        b: "HyperCore has fully on-chain order books.",
        t: "Each asset has an order book held in HyperCore state, with orders matched in price-time priority; every order, cancel, trade and liquidation is processed on-chain with one-block finality from HyperBFT consensus."
      },
      {
        b: "Margin lives in the clearinghouse.",
        t: "Order-book operations reference the clearinghouse, which performs margin checks when a new order is placed and again for the resting side on each match, so risk is consistent despite oracle price changes."
      },
      {
        b: "AMM perps price from a curve or oracle.",
        t: "A vAMM or pool-based venue (Drift's backstop AMM, GMX's pools) quotes trades from a constant-product curve or oracle price with a spread rather than from resting limit orders; liquidity is formulaic rather than a book."
      }
    ],
    blocks: [
      {
        h: "Two architectures for a perpetual DEX",
        p: [
          "Hyperliquid's documentation is direct: HyperCore includes fully on-chain perpetual futures and spot order books, and does not rely on off-chain order books. Within a block, actions are sorted in categories — actions that do not send GTC or IOC orders, then cancels, then actions that send orders — before price-time matching. HyperBFT consensus gives one-block finality, and the docs quote median end-to-end latency of 0.2 seconds and throughput around 200k orders per second.",
          "An AMM perp works differently. A virtual AMM holds virtual reserves and quotes a price along a constant-product curve (x × y = k), with a spread that adjusts as the AMM's inventory changes; there are no patient limit orders on the other side, the AMM is the counterparty. Oracle-pool designs like GMX quote from an oracle price plus a price impact formula based on pool balances and open interest. Traders compare the two designs on spread, liquidity depth, counterparty risk and fee structure."
        ],
        table: {
          head: [
            "Design",
            "How price is set",
            "Who is the counterparty",
            "Examples"
          ],
          rows: [
            [
              "On-chain CLOB",
              "Resting limit orders matched by price-time priority",
              "Other traders' limit orders",
              "Hyperliquid (also dYdX v4 off-chain book with on-chain settlement)"
            ],
            [
              "vAMM",
              "Constant-product curve with inventory-adjusted spread",
              "The protocol's virtual AMM",
              "Drift's backstop AMM; older perp DEXs"
            ],
            [
              "Oracle pool",
              "Oracle price plus price-impact formula on a pool",
              "The liquidity pool",
              "GMX V2"
            ],
            [
              "Hybrid CLOB + AMM",
              "Order book first, AMM as backstop",
              "Traders or the pool",
              "Drift (DLOB + JIT auction + AMM)"
            ]
          ]
        }
      },
      {
        h: "What the order-book design means for traders",
        p: [
          "Because orders rest in an on-chain book, a trader can be a maker and earn a rebate or pay a lower fee, and the displayed depth is real resting liquidity rather than a formula. Limit orders work as on a centralised exchange, and the clearinghouse re-checks the resting side's margin on every match so a maker cannot be left under-margined by an oracle move. Stop and take-profit orders, liquidations and funding are all processed in the same on-chain state machine.",
          "The trade-offs are that the book requires active market makers to be deep, and the chain's validator set is the trust anchor for finality and the oracle. Hyperliquid's oracle prices are computed by validators as a weighted median of CEX spot prices with weights by liquidity, so the venue still depends on external price feeds for liquidations and funding. Latency is low but not zero: the docs quote 0.2s median for a geographically co-located client."
        ],
        code: {
          lines: [
            "# within a Hyperliquid block, actions are sorted by category:",
            "#   1) actions that do not send GTC or IOC orders to any book",
            "#   2) cancels",
            "#   3) actions that send at least one GTC or IOC order",
            "# then matched in price-time priority per asset book",
            "",
            "# margin checks:",
            "#   - on opening a new order",
            "#   - again for the resting side at each match",
            "#   (clearinghouse handles positions and margin)",
            "",
            "# contrast: vAMM price = f(reserves) with inventory-adjusted spread",
            "#           oracle pool price = oracle + price impact formula"
          ]
        }
      },
      {
        h: "Comparing costs and risks",
        p: [
          "On an order-book venue, execution cost is the spread plus maker/taker fees; on a vAMM or pool venue it is the curve spread, price impact and borrowing/execution fees. A book can be thin on a new market until makers arrive; a pool can offer instant liquidity on any listed asset but the pool takes the other side of your trade and can be run over in a trend. Some venues combine the two: Drift runs a decentralized order book with a just-in-time auction and a vAMM as the backstop when no maker fills the order.",
          "For a trader, the question is which counterparty risk you accept. On Hyperliquid you trade against other users' orders and the clearinghouse, with the validator set securing the chain; on a pool venue you trade against a liquidity pool whose solvency depends on its risk parameters. Reading the venue's documentation on oracle, funding and liquidation is more useful than the label 'on-chain' — both designs are on-chain."
        ],
        ul: [
          "<b>Hyperliquid is a real order book.</b> Price-time matching in HyperCore state, not an AMM formula.",
          "<b>Margin checks happen twice.</b> On order placement and again at each match for the resting side.",
          "<b>AMM perps are formulaic.</b> The curve or oracle pool is the counterparty.",
          "<b>Hybrids exist.</b> Drift fills from a DLOB via JIT auction with a vAMM backstop."
        ],
        warn: "An AMM or pool perp can quote any size but its price impact grows with the trade and the pool can become under-collateralised in a trend. An order book can be thin on a new asset. Check the venue's depth, oracle and liquidation rules rather than assuming one design is always better."
      }
    ],
    faq: [
      {
        q: "Is Hyperliquid's order book on-chain?",
        a: "Yes. HyperCore includes fully on-chain perpetual and spot order books with price-time priority matching and one-block finality from HyperBFT consensus; the documentation states it does not rely on off-chain order books."
      },
      {
        q: "How is Hyperliquid different from an AMM perp DEX?",
        a: "Hyperliquid matches resting limit orders from other traders on an on-chain central-limit order book. An AMM perp uses a virtual AMM curve or oracle-based pool as the counterparty, quoting trades from a formula rather than a book of orders."
      },
      {
        q: "Where does Hyperliquid get its oracle prices?",
        a: "Each validator computes oracle prices as a weighted median of CEX spot prices, with weights depending on the exchange's liquidity. They are used for funding notional, liquidations and PnL reference."
      },
      {
        q: "What is a hybrid CLOB and AMM perp?",
        a: "A venue like Drift routes orders through a just-in-time auction and a decentralized order book, with a virtual AMM providing backstop liquidity when no market maker fills the order. It combines a book with formulaic liquidity."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-drift-vamm-jit-auction.html",
        t: "Drift vAMM and JIT auction",
        d: "How a hybrid perp DEX fills orders with an auction and a backstop AMM."
      },
      {
        h: "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        t: "Hyperliquid hourly funding",
        d: "How the venue uses its oracle and order book for funding."
      },
      {
        h: "/qa/crypto-hyperliquid-usdc-arbitrum-bridge.html",
        t: "Hyperliquid USDC bridge",
        d: "How USDC collateral is bridged into Hyperliquid."
      }
    ]
  },
  {
    slug: "crypto-futures-drift-vamm-jit-auction",
    group: "crypto",
    date: "2026-12-21",
    tag: "Perp DEX · Drift",
    question: "How do Drift's vAMM and JIT auction fill a perp order on Solana?",
    shortQ: "Drift routes market orders and limit orders with auction parameters through a just-in-time Dutch auction: the acceptable price starts aggressive and walks linearly toward the order's limit over the auction window while market makers and the vAMM compete to fill it. Whatever is not filled by the auction falls back to Drift's virtual AMM, a constant-product backstop whose spread adjusts with its inventory; resting orders live in an on-chain order book (DLOB) assembled by keepers.",
    title: "Drift vAMM and JIT Auction Explained | AutoCat",
    desc: "Drift fills orders through a Dutch just-in-time auction where makers and the vAMM compete, with a decentralized order book for resting limit orders. How it works on Solana.",
    keywords: "drift vamm, drift jit auction, drift protocol solana, drift dlob orderbook, drift perp liquidity, drift auction duration, solana perp dex explained",
    lede: "Drift is a Solana perpetual and spot DEX whose liquidity is a hybrid: a decentralized order book for resting limit orders, a just-in-time Dutch auction that every taker order runs, and a virtual AMM as the backstop. The design lets a market launch without a crowd of market makers — the vAMM quotes continuously — while giving makers a fair window to beat the AMM price.",
    short: [
      {
        b: "Taker orders run a JIT Dutch auction.",
        t: "Market orders and limit orders with auction parameters walk the fillable price linearly from an aggressive start price to the order's limit over the auction duration; a maker who fills early pays the better price and nobody has to fill until the end."
      },
      {
        b: "The vAMM is the backstop counterparty.",
        t: "Drift's virtual AMM holds virtual reserves rather than deposited tokens, quotes along a constant-product curve (x × y = k) with a spread that adjusts with its inventory, and fills whatever the auction and order book do not."
      },
      {
        b: "Resting orders live in an on-chain DLOB.",
        t: "Limit orders are stored on-chain in user accounts; keepers assemble them into a sorted decentralized order book (DLOB) off-chain, and a keeper (filler) matches a taker order against a maker or the AMM."
      }
    ],
    blocks: [
      {
        h: "The three liquidity layers",
        p: [
          "Drift's documentation describes a portfolio of liquidity sources. Resting limit orders are held on-chain and viewed through the DLOB — a sorted order book each keeper builds from the on-chain order accounts; the orders and fills are on-chain, the book view is not authoritative in one place. Market orders and auction-enabled limit orders run a just-in-time auction: a Dutch auction where the price at which the order can be filled walks linearly from auctionStartPrice (the most aggressive price) to auctionEndPrice (the least aggressive, typically the order's limit) over auctionDuration. The auction duration counts wall-clock units of 400 ms and is not a slot count.",
          "If no market maker steps in during the auction, the order can still fill at its limit against Drift's AMM. The vAMM is a virtual construction — its reserves are accounting quantities, not tokens anybody deposited — which lets a market quote a price without holding the underlying. It uses a constant-product curve with an in-built bid-ask spread that adjusts based on the inventory it holds. Post-only limit orders and any order with auctionDuration == 0 skip the auction and rest immediately at their limit."
        ],
        table: {
          head: [
            "Layer",
            "What it is",
            "Who provides it"
          ],
          rows: [
            [
              "JIT auction",
              "Dutch auction from aggressive start price to limit over a short window",
              "Market makers competing to fill the taker order"
            ],
            [
              "DLOB",
              "Sorted view of on-chain resting limit orders, built by keepers",
              "Makers who post resting limit orders"
            ],
            [
              "vAMM",
              "Virtual constant-product AMM with inventory-adjusted spread",
              "The protocol as backstop counterparty"
            ],
            [
              "Keeper (filler)",
              "Submits the transaction matching a taker order to a maker or the AMM",
              "Anyone; paid a filler reward"
            ],
            [
              "Liquidator",
              "Keeper that takes over part of an under-margined account's position",
              "Anyone; paid the liquidation fee"
            ]
          ]
        }
      },
      {
        h: "How an auction price walk works",
        p: [
          "In an auction the taker's acceptable price starts at the aggressive end — close to the oracle price for a market order, giving the taker the best chance of a fill — and moves toward the order's limit as time passes. A maker who wants the fill takes it early and pays the better price; if nobody does, the price reaches the limit and the remaining size can fill against the AMM or rest as a limit order. The auction duration is set in wall-clock units of 400 ms; a 10-unit auction is 4 seconds.",
          "Drift's fee and funding parameters are per market: the funding period (seconds) controls how often funding is applied, a funding clamp threshold defines a dead zone around zero where mark-to-oracle spread produces no funding premium, and a funding ramp slope sets how hard the premium leans once the spread clears the dead zone. Margin requirements are summed within each subaccount: the initial margin ratio gates opening or increasing risk, while the maintenance margin ratio plus a liquidation buffer ratio is what triggers liquidation."
        ],
        code: {
          lines: [
            "# Drift JIT auction (conceptual):",
            "#   price(t) = start_price + (end_price - start_price) * (t / duration)",
            "#   duration counted in 400 ms wall-clock units (not Solana slots)",
            "",
            "# order routing:",
            "#   market order / oracle order -> JIT auction -> maker or vAMM",
            "#   post-only limit or auctionDuration = 0 -> rests in DLOB at limit",
            "#   limit with auction params -> auction first, then limit",
            "",
            "# margin (per subaccount):",
            "#   initial margin req     = sum(notional * initial_margin_ratio)",
            "#   maintenance margin req = sum(notional * maintenance_margin_ratio)",
            "#   maintenance health ratio = total_collateral / maintenance_margin_req",
            "#   liquidatable when health ratio < 1 (subject to buffer)"
          ]
        }
      },
      {
        h: "What this means for a trader on Drift",
        p: [
          "A market order on Drift is not a pure AMM swap: it gets a chance to be filled by a market maker at a better price during the auction, and only falls through to the vAMM if no maker takes it. Post-only orders and zero-duration limits rest in the book and skip the auction. Because the DLOB is assembled off-chain by keepers from on-chain orders, an order is only as visible as the keepers' view — but the orders and fills are on-chain, so the state is verifiable.",
          "Risk is managed per subaccount: all positions in one subaccount share collateral and margin requirements. Liquidation is gated on the maintenance requirement, not the initial one; a liquidator closes positions at the oracle price or seizes collateral until the account is back above maintenance, with a liquidation fee split among the liquidator, the insurance fund and the protocol pool. Health ratios and market parameters are read from the on-chain market account, not assumed."
        ],
        ul: [
          "<b>Market orders get an auction.</b> The price walks from aggressive to your limit to let makers fill.",
          "<b>The vAMM is the fallback.</b> Constant-product curve with an inventory-adjusted spread.",
          "<b>Make sure your order type.</b> Post-only and zero-duration limits rest in the DLOB.",
          "<b>Margin is per subaccount.</b> Initial margin gates opening; maintenance margin triggers liquidation."
        ],
        warn: "A market order in a fast market can fill across the auction and the vAMM at a wide effective spread, and the vAMM's inventory-adjusted spread can widen when the market is one-sided. Check the estimated fill price and slippage on the order form."
      }
    ],
    faq: [
      {
        q: "What is Drift's JIT auction?",
        a: "A just-in-time Dutch auction that market, oracle and auction-enabled limit orders run before filling. The acceptable price walks from an aggressive start price toward the order's limit over the auction duration while market makers and the vAMM compete to fill it."
      },
      {
        q: "What is a vAMM on Drift?",
        a: "A virtual AMM: its reserves are accounting quantities rather than deposited tokens, letting it quote a price along a constant-product curve without holding the underlying. It has an inventory-adjusted spread and acts as the backstop liquidity provider when no maker fills an order."
      },
      {
        q: "What is the DLOB on Drift?",
        a: "The decentralized order book is a sorted view of on-chain resting limit orders that each keeper builds off-chain. The orders and fills are on-chain; keepers assemble the book to match taker orders."
      },
      {
        q: "How often is funding paid on Drift?",
        a: "Each market sets a funding period in seconds, with a clamp threshold dead zone around zero and a ramp slope that governs how strongly the premium moves funding once the mark-to-oracle spread clears the dead zone."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-hyperliquid-orderbook-onchain-vs-amm.html",
        t: "Order book vs AMM perps",
        d: "How Drift's hybrid compares with a pure on-chain order book."
      },
      {
        h: "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        t: "Hyperliquid hourly funding",
        d: "Another perp DEX's funding formula for comparison."
      },
      {
        h: "/qa/solana-drift-perp-margin-liquidation.html",
        t: "Drift margin and liquidation",
        d: "How Drift values collateral and liquidates at its oracle price."
      }
    ]
  },

  {
    slug: "crypto-futures-dydx-v4-hourly-funding-rate",
    group: "crypto",
    date: "2026-12-21",
    tag: "Perp DEX · dYdX",
    question: "How does dYdX v4 set its hourly funding rate?",
    shortQ: "dYdX v4 samples a premium from its order book roughly once a minute — comparing the impact bid and impact ask against the index price — then averages the 60 samples at the end of the hour. The hourly funding rate is Premium / 8 plus an interest component (0% for cross markets by default, 0.125 bps per hour for isolated markets), and the payment is (−1) × size × oracle price × rate, so a positive rate means longs pay shorts.",
    title: "dYdX v4 Hourly Funding Rate Explained | AutoCat",
    desc: "dYdX v4 funds hourly: a one-minute-sampled order-book premium, averaged over 60 minutes, divided by 8 plus a small interest component, with a tier-based cap.",
    keywords: "dydx v4 funding rate, dydx hourly funding, dydx premium formula, dydx funding cap, dydx isolated market interest rate, dydx funding payment",
    lede: "dYdX v4 is its own Cosmos chain, so its funding is computed by the protocol itself from votes by block proposers rather than by an exchange's risk team. The design follows the standard premium-plus-interest pattern but with its own sampling cadence, its own cap formula tied to margin requirements, and a payment formula that uses the oracle price. The result is an hourly funding rate that anyone can reproduce from the published parameters.",
    short: [
      {
        b: "Premium comes from the order book every minute.",
        t: "For each market a premium is calculated roughly once per minute using the impact bid and impact ask prices compared with the index price; the 60 samples over the hour are averaged into one hourly premium."
      },
      {
        b: "Hourly rate = premium / 8 + interest.",
        t: "The hour's premium is divided by 8 and an interest rate component is added: 0% for cross markets by default, and 0.125 bps per hour (1 bp per 8 hours) for isolated markets under governance vote 220."
      },
      {
        b: "Payment uses the oracle price.",
        t: "At the start of each hour the payment is F = (−1) × S × P × R, where S is the signed position size, P the oracle price and R the hourly funding rate; a positive rate makes longs pay shorts."
      }
    ],
    blocks: [
      {
        h: "The premium sampling and formula",
        p: [
          "dYdX's documentation defines the premium for each market as (max(0, Impact Bid Price − Index Price) − max(0, Index Price − Impact Ask Price)) / Index Price, where the impact bid and ask are the average execution prices for a market sell or buy of the impact notional. The impact notional amount is 500 USDC divided by the market's initial margin fraction — at a 10% initial margin fraction that is 5,000 USDC, and at 5% it is 10,000 USDC.",
          "Each block proposer submits a FundingPremiumVote based on their view of the order book; at the end of each funding-sample period (default one minute) the median vote is taken as the sample. At the funding-tick (default one hour) the average of the past 60 samples becomes the premium component. The hourly funding rate is Funding Rate = (Premium Component / 8) + Interest Rate Component."
        ],
        table: {
          head: [
            "Parameter",
            "dYdX v4 value (defaults)",
            "Note"
          ],
          rows: [
            [
              "Premium sample interval",
              "About 1 minute (median of proposer votes)",
              "Averaged over 60 samples per hour"
            ],
            [
              "Funding tick",
              "Every hour at the start of the hour",
              "Rate applied to positions open then"
            ],
            [
              "Interest component (cross markets)",
              "0%",
              "Default v4 software"
            ],
            [
              "Interest component (isolated markets)",
              "0.125 bps per hour (1 bp per 8 hours)",
              "Introduced by governance vote 220"
            ],
            [
              "Premium divisor",
              "/ 8",
              "Scales the 8-hour-style premium to the hourly tick"
            ],
            [
              "Cap",
              "8-hour rate capped at 600% × (IMF − MMF)",
              "BTC example: 600% × (5% − 3%) = 12% per 8h"
            ]
          ]
        }
      },
      {
        h: "Payment formula and a worked example",
        p: [
          "At the start of each hour an account receives USDC if F is positive or pays if F is negative, where F = (−1) × S × P × R, S is the position size (positive for a long, negative for a short), P is the oracle price and R is the hourly funding rate. For a long with S = 0.5 BTC, oracle price 60,000 USDC and an hourly rate of 0.001% (0.00001), F = (−1) × 0.5 × 60,000 × 0.00001 = −0.30 USDC: the long pays 0.30 USDC for that hour.",
          "Equivalently, a premium of 0.08% averaged over the hour becomes a funding rate of 0.01% per hour before the interest component, because the premium is divided by 8. The interest component is a default parameter that governance can change; it was introduced for isolated markets to reflect the cost difference between the base and quote assets. The cap is computed from the market's margin tier: the 8-hour rate is capped at 600% × (initial margin fraction − maintenance margin fraction), which for a large-cap market with a 5% IMF and 3% MMF gives a 12% per 8-hour cap."
        ],
        code: {
          lines: [
            "# dYdX v4 funding:",
            "premium = (max(0, impact_bid - index) - max(0, index - impact_ask)) / index",
            "impact_notional = 500 USDC / initial_margin_fraction",
            "hourly_premium = average of 60 one-minute premium samples",
            "hourly_rate = hourly_premium / 8 + interest_component",
            "",
            "# payment at start of each hour:",
            "F = (-1) * S * P * R",
            "#   S > 0 long, S < 0 short ; P = oracle price ; R = hourly rate",
            "",
            "# example: long 0.5 BTC, oracle 60,000, R = 0.00001",
            "F = -1 * 0.5 * 60,000 * 0.00001 = -0.30 USDC  -> long pays",
            "",
            "# cap: 8h rate <= 600% * (IMF - MMF)  -> BTC 100k-cap: 12% per 8h"
          ]
        }
      },
      {
        h: "What affects the rate on dYdX",
        p: [
          "Because the premium is probed from the order book at the impact notional size, a market with thinner liquidity produces larger premiums for the same imbalance, and larger impact notionals (lower initial margin fraction markets) probe deeper into the book. The one-minute sampling and 60-minute average smooth out single-block spikes, but a sustained order-book imbalance over the hour shows up in the hourly rate.",
          "The index price used in the premium is the median of several exchanges' spot prices, while the oracle price used for the payment and for collateral checks is the median of reports from independent Chainlink nodes. If you are tracking your cost or income, read the historical funding API for the market rather than estimating from the order book, and remember that positions opened or closed after the start of the hour do not pay or receive that hour's funding."
        ],
        ul: [
          "<b>Hourly payment.</b> The rate is charged at the start of each hour on positions open then.",
          "<b>Premium / 8 + interest.</b> The 8-hour-scaled premium is divided by 8 for the hourly tick.",
          "<b>Interest is zero for cross markets by default.</b> Isolated markets default to 0.125 bps per hour.",
          "<b>Cap scales with margin tier.</b> 600% × (IMF − MMF) per 8 hours."
        ],
        warn: "The default parameters are governance-controlled and can change. The v4 documentation notes that funding parameters such as the clamp, interval and tiers can be adjusted by governance, so use the live market parameters rather than a cached formula."
      }
    ],
    faq: [
      {
        q: "How is the funding rate calculated on dYdX v4?",
        a: "A premium is sampled about once a minute from the impact bid/ask compared with the index price, averaged over 60 samples, then divided by 8 and added to an interest component (0% for cross markets by default, 0.125 bps per hour for isolated markets). The payment is (−1) × size × oracle price × hourly rate."
      },
      {
        q: "How often is funding paid on dYdX v4?",
        a: "Every hour, at the start of the hour. Positions open at that moment pay or receive the hourly funding based on the average premium from the previous 60 minutes."
      },
      {
        q: "What is the funding rate cap on dYdX?",
        a: "The 8-hour rate is capped at 600% × (initial margin fraction − maintenance margin fraction). For a large-cap market with 5% initial and 3% maintenance margin, the cap is 12% per 8 hours, or 1.5% per hour."
      },
      {
        q: "What is the interest rate component on dYdX v4?",
        a: "It is 0% for cross markets in the default v4 software, and 0.125 bps per hour (1 bp per 8 hours) for isolated markets following governance vote 220. Governance can adjust it."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        t: "Hyperliquid hourly funding",
        d: "A second hourly perp DEX funding formula for comparison."
      },
      {
        h: "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        t: "Funding rate formula on CEXs",
        d: "The Binance-style 8-hour formula dYdX's design mirrors."
      },
      {
        h: "/qa/crypto-dydx-v4-usdc-ibc-deposit.html",
        t: "dYdX v4 USDC deposit",
        d: "How USDC reaches dYdX v4 over IBC for margin."
      }
    ]
  },
  {
    slug: "crypto-futures-gmx-v2-borrowing-fee-price-impact",
    group: "crypto",
    date: "2026-12-21",
    tag: "Perp DEX · GMX",
    question: "What is GMX's borrowing fee, and how does price impact affect a GMX perp position?",
    shortQ: "On GMX V2 the borrowing fee accrues per second on open positions, charged only to the side with the larger open interest and calculated from pool utilization; a separate adaptive funding rate also moves between longs and shorts. Opening a perp position has no price impact at entry — the entry uses the oracle price — but net price impact is applied when you close or reduce: a trade that reduces the long/short imbalance earns a positive price impact, and one that increases it pays a negative price impact, capped per market.",
    title: "GMX Borrowing Fee and Price Impact Explained | AutoCat",
    desc: "GMX V2 borrowing fees accrue per second on the larger side; adaptive funding balances longs and shorts; net price impact helps or hurts when you close, not on entry.",
    keywords: "gmx borrowing fee, gmx price impact, gmx v2 fees, gmx adaptive funding, gmx perp fees explained, gmx pool imbalance",
    lede: "GMX V2 is an oracle-pool perp DEX, so its costs do not look like an order book's trading fee. Traders pay a borrowing fee that accrues every second while a position is open, participate in an adaptive funding rate that shifts with the long/short imbalance, and see a net price impact when they close or reduce — which can be a rebate if their trade helps rebalance the pool. Opening a trade itself is priced at the oracle, not at a book level.",
    short: [
      {
        b: "Borrowing fee accrues per second on the larger side.",
        t: "GMX charges a borrow fee to the side with larger open interest — longs if longs exceed shorts, otherwise shorts — at a rate that rises with pool utilization, settled when you modify or close the position."
      },
      {
        b: "Adaptive funding moves with the imbalance.",
        t: "A separate funding factor adjusts over time: when long open interest dominates, longs pay shorts and the rate rises until the imbalance falls; when the imbalance is small the rate decays toward its floor."
      },
      {
        b: "Net price impact is applied on close.",
        t: "Opening a position incurs no price impact — the entry price is the oracle price. On close or decrease, net price impact is calculated from the change in long/short imbalance: reducing imbalance pays you, increasing it costs you, within a market-specific cap."
      }
    ],
    blocks: [
      {
        h: "The three cost components on a GMX V2 perp",
        p: [
          "GMX V2 positions carry a position fee on open and close (plus a keeper execution fee, covered separately), a borrowing fee that accrues continuously, and funding. The borrowing fee exists so a trader cannot reserve all of the pool's liquidity cheaply with matched long and short positions; it is charged only to the side with the larger open interest. It accrues per second and is settled when the position is modified or closed.",
          "The funding rate is adaptive. A signed state variable, savedFundingFactorPerSecond, is updated on every market transaction: positive means longs pay shorts, negative means shorts pay longs. The imbalance ratio is compared with two thresholds: above the stable-funding threshold the rate increases each second; between the thresholds it stays constant; below the decrease threshold it decays toward a floor. If the imbalance reverses, the rate immediately begins moving in the opposite direction."
        ],
        table: {
          head: [
            "Cost",
            "Who pays",
            "How it is applied"
          ],
          rows: [
            [
              "Position fee",
              "Trader on open and close",
              "Percentage of position size (plus keeper execution fee)"
            ],
            [
              "Borrowing fee",
              "The side with larger open interest",
              "Accrues per second, based on pool utilization; settled on modify/close"
            ],
            [
              "Adaptive funding",
              "The dominant side (longs pay when long OI > short OI)",
              "Rate adjusts per second based on the imbalance ratio, with a cap"
            ],
            [
              "Net price impact",
              "Trader on close/decrease (rebate or cost)",
              "Function of the change in long/short imbalance, capped per market"
            ],
            [
              "Execution fee",
              "Trader",
              "Paid to the keeper that executes the order"
            ]
          ]
        }
      },
      {
        h: "How the borrowing fee and price impact are calculated",
        p: [
          "The borrowing fee is borrowingFeeUsd = positionSizeUsd × (cumulativeBorrowingFactor − positionBorrowingFactor), where cumulativeBorrowingFactor increases over time at borrowingFactorPerSecond and the position stores a snapshot from its last update. The per-second factor comes from a rate model per market and side — a kink model (linear up to an optimal utilization, steeper above it), a no-kink linear model or a power model. The trade interface shows the current borrow rate as a percentage per hour applied to position size. Of the borrow fee collected, the documentation says 63% goes to the pool and 37% to the protocol fee receiver.",
          "Price impact is priceImpact = (initialImbalance ^ exponent × factor) − (finalImbalance ^ exponent × factor), where the imbalance is the absolute difference between long and short open interest (for perps), and factor and exponent are per-market parameters. When a trade reduces the imbalance the result is positive — the trader receives a better price; when it increases the imbalance it is negative. If a trade crosses the balance point the calculation splits: the portion toward balance uses the positive factor and the portion past balance the negative one. For position operations the impact adjusts the entry or exit price rather than deducting from collateral, preserving the leverage ratio."
        ],
        code: {
          lines: [
            "# GMX V2 borrowing fee:",
            "borrowingFeeUsd = positionSizeUsd * (cumulativeBorrowingFactor - positionBorrowingFactor)",
            "#   accrues per second; only the larger-OI side pays",
            "#   rate per hour shown on the trade interface",
            "",
            "# net price impact (applied on close/decrease):",
            "priceImpact = (initialImbalance ^ exponent * factor)",
            "             - (finalImbalance ^ exponent * factor)",
            "#   reduces imbalance -> positive (better price / rebate)",
            "#   increases imbalance -> negative (worse price), capped per market",
            "",
            "# funding: savedFundingFactorPerSecond > 0 -> longs pay shorts"
          ]
        }
      },
      {
        h: "What this means for holding or hedging a GMX position",
        p: [
          "A position that sits on the smaller side of the open interest pays no borrowing fee, receives adaptive funding while the other side dominates, and may earn positive price impact when it closes into a still-imbalanced pool. A position on the crowded side pays the borrowing fee and funding and may pay negative price impact on exit. Those incentives are deliberate: GMX's documentation describes arbitraging the imbalance as a supported strategy — opening a short when longs dominate can earn a better entry (positive price impact) and funding.",
          "Because price impact applies on close, the entry price you see is the oracle price (maxPrice for longs, minPrice for shorts) with no price impact at entry. The cost or rebate shows up when you close; the trade history shows the mark price at execution, and the net price impact is listed as a separate adjustment to the collateral you receive. Remember the cap: unlike an order book, price impact is capped per market, so very large trades cannot move the fill arbitrarily far from the oracle."
        ],
        ul: [
          "<b>Borrow fee hits the crowded side.</b> Only the larger open-interest side pays it, per second.",
          "<b>Adaptive funding moves slowly.</b> A sudden OI shift does not reverse the rate immediately.",
          "<b>Price impact applies on close.</b> Entry uses the oracle price; net impact adjusts your exit.",
          "<b>Helping rebalance is paid.</b> Positive price impact and funding go to the minority side."
        ],
        warn: "Borrowing fees accrue continuously and can be material on a long-held position, especially when utilization is above the optimal threshold where the kink curve steepens. Check the current borrow rate per hour and the market's utilization before opening a multi-day position."
      }
    ],
    faq: [
      {
        q: "How is the borrowing fee calculated on GMX V2?",
        a: "It accrues per second as positionSizeUsd × (cumulativeBorrowingFactor − positionBorrowingFactor) and is charged only to the side with the larger open interest. The rate comes from the market's utilization model and is shown as a percentage per hour on the trade interface."
      },
      {
        q: "Does GMX charge price impact when opening a position?",
        a: "No. The entry price of a position is the oracle price (maxPrice for longs, minPrice for shorts) with no price impact. Net price impact is calculated from the change in long/short imbalance and applied when you close or decrease the position."
      },
      {
        q: "How does GMX's adaptive funding work?",
        a: "A funding factor moves per second based on the long/short open interest imbalance. When longs dominate, longs pay shorts and the rate rises; when the imbalance is small the rate decays toward its floor; if the imbalance reverses the rate immediately starts moving the other way."
      },
      {
        q: "Can I earn money from GMX price impact?",
        a: "Yes. When you open or close a position that reduces the pool's imbalance, the net price impact is positive and improves your price. GMX documents this as an arbitrage opportunity, alongside earning adaptive funding when your side is the minority."
      }
    ],
    links: [
      {
        h: "/qa/crypto-gmx-v2-order-execution-fee.html",
        t: "GMX V2 execution fee",
        d: "How the keeper execution fee is charged on every GMX order."
      },
      {
        h: "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        t: "Funding-rate arbitrage",
        d: "How carrying a position to collect funding is structured."
      },
      {
        h: "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        t: "Funding rate formula",
        d: "How order-book CEX funding compares with GMX's adaptive funding."
      }
    ]
  },
  {
    slug: "crypto-futures-okx-contract-face-value-pnl",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Contracts",
    question: "How do OKX futures contract size and face value affect my order and PnL?",
    shortQ: "On OKX every futures or swap order is placed in contracts, not coins: each contract has a face value (for example 0.01 BTC for BTC-USDT-SWAP), so the notional is number of contracts × face value × price. Your PnL is the price change multiplied by contracts and face value, and the margin and fees are calculated on that notional — a common source of orders that are ten or a hundred times the size a trader intended.",
    title: "OKX Futures Contract Size and Face Value | AutoCat",
    desc: "OKX orders are in contracts: notional = contracts × face value × price. How contract value affects PnL, margin and why order size surprises traders.",
    keywords: "okx contract size, okx futures face value, okx contract value BTC-USDT-SWAP, okx per contract PnL, okx order contracts meaning, coin-margined contract value",
    lede: "On a centralised futures venue the order form asks for a number of contracts, and the contract's face value turns that number into an amount of the underlying. OKX publishes the contract value for every instrument — 0.01 BTC for a BTC-USDT perpetual swap, for example, or a fixed USD amount for coin-margined contracts. Mistaking contracts for coins is one of the most common reasons a trader ends up with a position far larger or smaller than intended.",
    short: [
      {
        b: "Orders are in contracts, not coins.",
        t: "The quantity field on OKX is a number of contracts; each contract's face value (contract value) tells you how much of the underlying one contract represents."
      },
      {
        b: "Notional = contracts × face value × price.",
        t: "Margin, fees and funding are calculated on that notional, so changing the contract count changes risk and cost proportionally."
      },
      {
        b: "PnL = price change × contracts × face value.",
        t: "For linear (USDT-margined) contracts PnL is in the quote currency; for coin-margined contracts the contract value is quoted in USD and the PnL is settled in the base coin."
      }
    ],
    blocks: [
      {
        h: "Reading OKX's contract specification",
        p: [
          "Every OKX instrument has a contract value published on its instrument page. For USDT-margined swaps, the face value is an amount of the base coin — BTC-USDT-SWAP has historically been 0.01 BTC per contract while ETH-USDT-SWAP has been 0.1 ETH per contract, with other pairs sized to give a convenient contract notional. For coin-margined contracts the face value is quoted in USD (for example 100 USD per contract) and PnL is settled in the base coin.",
          "The order form shows the contract value and converts your contract count into an estimated notional. Buying 10 contracts of a 0.01 BTC swap is 0.1 BTC of exposure; at 60,000 USDT that is 6,000 USDT notional and needs, at 10x leverage, 600 USDT of initial margin (plus fees). If you typed 1,000 contracts thinking of 1,000 USDT, you actually ordered 10 BTC — a mistake the order form's notional preview is designed to catch."
        ],
        table: {
          head: [
            "Instrument type",
            "Contract value unit",
            "PnL formula"
          ],
          rows: [
            [
              "USDT-margined swap (linear)",
              "Base coin per contract (e.g. 0.01 BTC)",
              "(exit − entry) × contracts × contract value, in USDT"
            ],
            [
              "USDT-margined dated future",
              "Base coin per contract",
              "Same linear formula; settles at expiry"
            ],
            [
              "Coin-margined swap / future (inverse)",
              "USD per contract (e.g. 100 USD)",
              "Contracts × contract value × (1/entry − 1/exit), in base coin"
            ],
            [
              "Margin requirement",
              "Based on notional",
              "Notional / leverage, with maintenance margin from the tier table"
            ],
            [
              "Fee",
              "Based on notional",
              "Notional × maker or taker fee rate"
            ]
          ]
        }
      },
      {
        h: "A worked PnL example in contracts",
        p: [
          "Suppose you buy 20 contracts of BTC-USDT-SWAP with a 0.01 BTC contract value at 60,000 USDT. Your exposure is 20 × 0.01 = 0.2 BTC, notional 12,000 USDT. If the price rises to 61,500 USDT and you close, the PnL is (61,500 − 60,000) × 20 × 0.01 = 300 USDT. If instead the contract were coin-margined with a 100 USD face value, 120 contracts would represent 12,000 USD of exposure at entry and the PnL would be settled in the base coin using the inverse formula.",
          "Fees and funding follow the same notional: a 0.05% taker fee on the 12,000 USDT notional is 6 USDT per side. A funding rate of 0.01% on the same notional is 1.2 USDT per settlement. Getting the contract count right therefore fixes three numbers at once — margin, fee and funding."
        ],
        code: {
          lines: [
            "# USDT-margined (linear) swap:",
            "#   contracts = 20 ; contract_value = 0.01 BTC ; entry = 60,000",
            "exposure_btc = 20 * 0.01 = 0.2 BTC",
            "notional = 0.2 * 60,000 = 12,000 USDT",
            "#   exit 61,500:",
            "pnl = (61,500 - 60,000) * 20 * 0.01 = 300 USDT",
            "",
            "# coin-margined (inverse), contract_value = 100 USD:",
            "contracts = 120 -> 12,000 USD exposure",
            "pnl_in_coin = contracts * contract_value * (1/entry - 1/exit)",
            "#   (for a long; sign flips for a short)"
          ]
        }
      },
      {
        h: "Where contract size trips up new users",
        p: [
          "The first place is the order quantity: contracts are integers (or lot multiples), so a small account may not be able to trade a fraction of a contract and must accept a minimum notional larger than intended. The second is cross-instrument comparison: a BTC contract of 0.01 BTC and an ETH contract of 0.1 ETH have very different notional values, so the same number of contracts is not the same risk. The third is APIs and bots: OKX's order API takes the size in contracts, so code ported from a venue that takes base-coin size will be off by the contract multiplier.",
          "Check the instrument's contract value and the minimum order size before sizing a trade, and use the order form's notional preview to confirm. On OKX you can switch the display to show the size in contracts or in the base coin if the interface offers it; either way the exchange calculates the position, margin and PnL from contracts × contract value."
        ],
        ul: [
          "<b>Contracts, not coins.</b> Read the contract value for each instrument.",
          "<b>Notional drives margin, fees and funding.</b> Get the contract count right and they follow.",
          "<b>Same count ≠ same risk.</b> Contract values differ by instrument.",
          "<b>APIs take contracts.</b> Porting code from a base-coin venue needs the multiplier."
        ],
        warn: "A quantity mistake in contracts is magnified by leverage. Before sending a large order, confirm the notional preview on the order form and start with a small size when trading an unfamiliar instrument."
      }
    ],
    faq: [
      {
        q: "What is contract size on OKX futures?",
        a: "Contract size (contract value) is the amount of the underlying one contract represents — for example 0.01 BTC for BTC-USDT-SWAP. Orders are placed in contracts, so notional = contracts × contract value × price."
      },
      {
        q: "How is PnL calculated on an OKX USDT-margined swap?",
        a: "For a linear contract: PnL = (exit price − entry price) × number of contracts × contract value, in USDT (sign reversed for a short). Coin-margined inverse contracts use the inverse formula and settle PnL in the base coin."
      },
      {
        q: "Why did my OKX order open a much larger position than I expected?",
        a: "The quantity field is in contracts, not coins. If you entered a number thinking of USDT or coins, multiply it by the contract value to see the real exposure — 1,000 contracts of a 0.01 BTC swap is 10 BTC."
      },
      {
        q: "Where do I find the contract value for an OKX instrument?",
        a: "On the instrument's information page or contract specification on OKX, which lists the contract value, tick size, minimum order size and leverage limits for the pair."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-coin-margined-inverse-vs-usdt.html",
        t: "Coin-margined vs USDT-margined",
        d: "Why inverse contracts settle PnL in the base coin."
      },
      {
        h: "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        t: "Liquidation price formula",
        d: "How position size and margin combine into the liquidation price."
      },
      {
        h: "/qa/crypto-okx-insufficient-margin-mode.html",
        t: "OKX insufficient margin",
        d: "Why OKX rejects an order for margin despite a balance elsewhere."
      }
    ]
  },
  {
    slug: "crypto-futures-coin-margined-inverse-vs-usdt",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Contracts",
    question: "What is the difference between coin-margined (inverse) and USDT-margined futures?",
    shortQ: "A USDT-margined (linear) futures contract is priced and settled in the stablecoin, so PnL is linear in the price move. A coin-margined (inverse) contract is collateralised, priced and settled in the base coin — its contract value is quoted in USD, and PnL is calculated as contracts × contract value × (1/entry − 1/exit) in the coin, so a long gains coin when price rises and the coin value of your margin moves with the price too.",
    title: "Coin-Margined vs USDT-Margined Futures | AutoCat",
    desc: "Linear USDT-margined and inverse coin-margined futures differ in collateral, PnL formula and risk. How inverse contracts work and when each suits a trader.",
    keywords: "coin-margined vs usdt-margined, inverse futures contract, linear vs inverse perpetual, coin-margined pnl formula, BTCUSD coin-margined, inverse contract explained",
    lede: "Futures exchanges offer two families of contracts for the same coin. The linear kind is quoted and settled in USDT or USDC: you post stablecoin margin and profit or lose a linear amount of it. The inverse kind is quoted in USD but collateralised and settled in the coin itself: you post BTC to trade a BTC/USD contract, and your PnL is paid in BTC. The two formulas behave differently when price moves, especially for short positions and for the value of your collateral.",
    short: [
      {
        b: "Linear: stablecoin margin, linear PnL.",
        t: "USDT-margined contracts post USDT margin and pay PnL in USDT: (exit − entry) × size. The coin quantity is fixed for a given contract count."
      },
      {
        b: "Inverse: coin margin, PnL in coin.",
        t: "Coin-margined contracts post the base coin as margin and settle PnL in that coin: PnL = contracts × contract value × (1/entry − 1/exit), so the payout is non-linear in the price change."
      },
      {
        b: "Collateral and position move together in inverse.",
        t: "In an inverse long, a rising price makes the position gain coin while the coin you posted as margin also gains USD value; in a falling market both the position and the margin lose, which makes inverse longs riskier and inverse shorts more attractive for coin holders."
      }
    ],
    blocks: [
      {
        h: "How the two contract types differ",
        p: [
          "A linear contract (USDT- or USDC-margined) has a size in the base coin. PnL in quote currency = (exit − entry) × size for a long; the same amount of coin is bought regardless of price, so the USD value of the position at entry is size × entry price. Margin is posted in the stablecoin and the liquidation price follows the standard formula.",
          "An inverse contract (coin-margined, also called COIN-M on Binance or coin-margined on OKX/Bybit) is quoted in USD but has a fixed contract value in USD and settles PnL in the base coin. For a long, PnL in coin = contracts × contract value × (1/entry − 1/exit). Margin is posted in the coin itself, so the USD value of the collateral fluctuates with the same price that drives the position."
        ],
        table: {
          head: [
            "Aspect",
            "Linear (USDT-margined)",
            "Inverse (coin-margined)"
          ],
          rows: [
            [
              "Margin asset",
              "USDT / USDC",
              "Base coin (BTC, ETH, etc.)"
            ],
            [
              "Contract value unit",
              "Base coin per contract",
              "USD per contract (e.g. 100 USD)"
            ],
            [
              "PnL formula (long)",
              "(exit − entry) × size, in quote",
              "contracts × contract value × (1/entry − 1/exit), in base coin"
            ],
            [
              "USD value of margin",
              "Stable",
              "Moves with the coin's price"
            ],
            [
              "Typical use",
              "Most directional trading, stablecoin accounts",
              "Coin holders hedging, mining/treasury hedging, inverse shorts"
            ]
          ]
        }
      },
      {
        h: "A worked example of the inverse formula",
        p: [
          "Take a coin-margined BTC/USD long with a 100 USD contract value and 50 contracts at entry 60,000 USD. Exposure is 5,000 USD. If price rises to 66,000 USD, PnL in BTC = 50 × 100 × (1/60,000 − 1/66,000) = 5,000 × (0.000016667 − 0.000015152) ≈ 0.00758 BTC, worth about 500 USD at 66,000. If the same trade had been linear 5,000 USD notional, the profit would be 5,000 × (66,000/60,000 − 1) = 500 USD also — at the moment of the move they match, but the coin paid out is worth more if price rises further.",
          "The difference shows when the price falls. If price drops to 54,000 USD, the inverse long loses 50 × 100 × (1/54,000 − 1/60,000) ≈ 0.00926 BTC, which is worth about 500 USD at 54,000 — the loss in coin is larger in USD terms because each BTC is worth less. Meanwhile the BTC collateral posted as margin is also worth 10% less in USD, so the account's USD equity falls from both sides."
        ],
        code: {
          lines: [
            "# linear (USDT-margined) long:",
            "#   size = 0.0833 BTC at 60,000 -> notional 5,000 USDT",
            "pnl_usdt = (66,000 - 60,000) * 0.0833 = 500 USDT",
            "",
            "# inverse (coin-margined) long:",
            "#   contracts 50, contract value 100 USD, entry 60,000",
            "pnl_btc = 50 * 100 * (1/60,000 - 1/66,000) = 0.007576 BTC",
            "value_at_66k = 0.007576 * 66,000 = 500 USD",
            "",
            "# price falls to 54,000:",
            "loss_btc = 50 * 100 * (1/54,000 - 1/60,000) = 0.009259 BTC",
            "value_at_54k = 0.009259 * 54,000 = 500 USD  (plus collateral fell in USD)"
          ]
        }
      },
      {
        h: "When each contract type makes sense",
        p: [
          "Linear contracts are simpler for most traders: margin, PnL and fees are all in a stablecoin, the USD value of the account does not drift with the coin, and the liquidation formula is the standard one. For a trader who thinks in dollars, linear is the default.",
          "Inverse contracts suit holders of the base coin who want to hedge or trade without selling their coin: a BTC holder can short a coin-margined contract to hedge downside while keeping BTC exposure, and a winning inverse short pays out in BTC (more BTC as price falls). They are also used by miners and treasuries that hold the coin and want USD-denominated exposure. The catch is that collateral and position are correlated: a coin-margined long loses on both legs in a sell-off, while an inverse short can win on both in a falling market. Check the venue's contract specifications for the contract value and settlement currency before trading an inverse instrument."
        ],
        ul: [
          "<b>Linear is simpler.</b> Stablecoin margin, linear PnL, standard liquidation formula.",
          "<b>Inverse pays in coin.</b> PnL = contracts × contract value × (1/entry − 1/exit).",
          "<b>Collateral moves with price.</b> In a sell-off, an inverse long loses on the position and on the margin's USD value.",
          "<b>Check the contract value.</b> Coin-margined contracts are quoted in USD per contract."
        ],
        warn: "Coin-margined longs carry double exposure in a falling market: the position loses coin and the coin collateral is worth less. Do not carry over the leverage and sizing habits from a USDT-margined account without recalculating the liquidation price."
      }
    ],
    faq: [
      {
        q: "What is a coin-margined (inverse) futures contract?",
        a: "A contract quoted in USD but collateralised and settled in the base coin. The contract value is fixed in USD (for example 100 USD per contract), and PnL is paid in the base coin using the inverse formula: contracts × contract value × (1/entry − 1/exit)."
      },
      {
        q: "How is PnL calculated on an inverse perpetual?",
        a: "For a long: PnL in coin = contracts × contract value × (1/entry price − 1/exit price). For a short the sign is reversed. The result is settled in the base coin, so its USD value depends on the coin price at the time."
      },
      {
        q: "Is coin-margined riskier than USDT-margined?",
        a: "For a long, a coin-margined position is riskier in a sell-off because the collateral's USD value falls at the same time as the position loses. For a short, coin-margined can be attractive to coin holders because a falling price gains coin."
      },
      {
        q: "Why do miners or coin holders use coin-margined futures?",
        a: "They hold the base coin and want to hedge USD price risk or trade without selling the coin. An inverse short can gain coin when price falls while the collateral stays in the coin they already hold."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-okx-contract-face-value-pnl.html",
        t: "OKX contract size and PnL",
        d: "How contracts × contract value gives exposure on each instrument type."
      },
      {
        h: "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        t: "Liquidation price formula",
        d: "How liquidation price is derived for linear positions and why inverse differs."
      },
      {
        h: "/qa/crypto-futures-realized-vs-unrealized-pnl-average-cost.html",
        t: "Realized vs unrealized PnL",
        d: "How PnL is booked and what counts toward margin."
      }
    ]
  },
  {
    slug: "crypto-futures-funding-rate-arbitrage-cash-carry",
    group: "crypto",
    date: "2026-12-21",
    tag: "Futures · Strategy",
    question: "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
    shortQ: "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while staying roughly delta-neutral. When funding is positive, the long spot position's value is unchanged by price moves (the short hedges it) and the short perp pays the long perp each settlement — but the trade carries liquidation risk on the short leg, funding that can turn negative, fees, margin requirements and venue risk.",
    title: "Funding-Rate Arbitrage (Cash and Carry) in Perps | AutoCat",
    desc: "Cash-and-carry buys spot and shorts a perpetual to collect positive funding while staying delta-neutral. How the trade is structured, what it earns and its real risks.",
    keywords: "funding rate arbitrage, cash and carry crypto, perp basis trade, delta neutral funding trade, spot short perp, funding arbitrage risks",
    lede: "When a perpetual's funding rate is positive, longs pay shorts every settlement. A trader can position themselves on the receiving side without taking a price view by buying the coin on the spot market and shorting the same notional in the perpetual. The two positions offset each other's price exposure, and the short perp collects funding. The trade is simple to describe and less simple to run safely: the short leg can be liquidated, funding can flip, and both legs pay fees and tie up capital.",
    short: [
      {
        b: "Buy spot, short the perp.",
        t: "The spot long and the short perpetual have opposite price exposure, so the pair is roughly delta-neutral; the short perp receives funding when the rate is positive."
      },
      {
        b: "The return is the funding stream minus costs.",
        t: "Profit comes from funding received over the holding period minus spot and perp trading fees, borrowing costs, and the opportunity cost of the margin locked on both legs; annualized yield is the funding rate annualized."
      },
      {
        b: "The main risk is the short leg.",
        t: "A sharp rally can liquidate the short perp before the spot gain can be used as collateral, because the two legs sit in different accounts; higher margin or lower leverage on the short is required."
      }
    ],
    blocks: [
      {
        h: "Structuring the trade",
        p: [
          "The classic cash-and-carry: buy the asset on spot (or hold it already), and open a short perpetual of the same notional. With funding positive, the short receives the funding payment each settlement; the spot long's price changes are offset by the short's PnL. The same idea can use a dated futures contract instead of a perp: sell the future at a premium to spot (positive basis) and hold spot to delivery, collecting the basis as it converges.",
          "The position needs collateral on the derivative leg. If the short is on a centralised exchange and the spot is in a wallet, the two legs are not cross-margined, so a price rally produces a loss on the short that must be covered from other funds while the spot gain sits in the wallet. Keeping extra margin on the short or using a lower leverage is what prevents a liquidation during a spike."
        ],
        table: {
          head: [
            "Trade leg",
            "Position",
            "Earns / loses"
          ],
          rows: [
            [
              "Spot leg",
              "Long the coin",
              "Price moves offset the short leg; no funding"
            ],
            [
              "Perp leg (short)",
              "Short same notional",
              "Receives positive funding; margin locked; liquidation risk"
            ],
            [
              "Dated future alternative",
              "Short the quarterly future",
              "Collects positive basis as it converges to spot at expiry"
            ],
            [
              "Costs",
              "Fees on both legs, margin, borrowing",
              "Reduce the net carry"
            ],
            [
              "Annualized return",
              "Funding × settlements per year (or basis × 365/days)",
              "Changes as funding changes"
            ]
          ]
        }
      },
      {
        h: "Estimating the return and the risks",
        p: [
          "If the funding rate is 0.01% every 8 hours, the simple annualized figure is 0.01% × 3 × 365 = 10.95%; the realized return is the sum of funding payments over the holding period divided by notional, minus costs. A basis trade on a dated future uses the annualized basis: (F − S)/S × 365/days to expiry. Neither is guaranteed: funding changes every settlement and can turn negative, and the basis converges mechanically only at expiry.",
          "Risks to list: liquidation of the short leg on a rally; funding turning negative (the short then pays the long); fees and slippage on both legs; margin and collateral efficiency; stablecoin or exchange risk; and for a dated future, delivery settlement details. Some exchanges offer portfolio-margin or unified accounts that let spot collateral offset derivative losses, which reduces the margin needed but not the market risk."
        ],
        code: {
          lines: [
            "# simple cash-and-carry on a perpetual:",
            "#   spot: buy 1 BTC at 60,000",
            "#   perp: short 1 BTC at 60,000, margin 6,000 USDT (10x)",
            "#   funding rate 0.01% per 8h -> payment = 60,000 * 0.0001 = 6 USDT",
            "#   daily = 6 * 3 = 18 USDT -> 0.03% per day on 60,000 notional",
            "#   simple annualized = 0.0001 * 3 * 365 = 10.95%",
            "",
            "# break-even: funding received must exceed fees + funding costs",
            "#   on both legs (spot buy + perp open/close).",
            "",
            "# liquidation check: short perp liq price must sit far above",
            "#   any plausible spike; keep extra margin on the short."
          ]
        }
      },
      {
        h: "Making it safer in practice",
        p: [
          "Size the short leg so its liquidation price sits well above the market — a 3x–5x leverage on the short rather than 10x or more — and keep margin available on the venue to defend it. On venues with a unified or portfolio margin account, spot holdings can serve as collateral for the short, reducing the cash tied up and the chance of a margin call on one leg alone.",
          "Monitor funding instead of assuming it stays positive. When funding turns negative, the trade loses carry; some traders close the short or flip the structure. And check the fee tier: taker fees on both legs can eat weeks of funding on a small position, so maker orders or a fee tier that fits the notional matter. The trade is a carry strategy, not a free yield — treat its risks as seriously as a directional position of the same notional."
        ],
        ul: [
          "<b>Two legs, two accounts.</b> Spot gains do not automatically cover perp losses unless the venue cross-margins them.",
          "<b>Funding can flip negative.</b> The carry is not a fixed rate.",
          "<b>Low leverage on the short.</b> Give the short leg room for spikes.",
          "<b>Fees matter.</b> Two legs open and close; maker fees and tier matter for small notionals."
        ],
        warn: "A cash-and-carry position is not risk-free. A sharp rally can liquidate the short perpetual before the spot position can be sold to cover it, turning a carry trade into a large loss. Keep excess margin on the derivative leg and check liquidation prices regularly."
      }
    ],
    faq: [
      {
        q: "How does funding-rate arbitrage work in perpetual futures?",
        a: "Buy the asset on spot and short the same notional in the perpetual. The two legs offset price exposure, and the short perp collects the funding payment whenever the funding rate is positive."
      },
      {
        q: "Is cash-and-carry risk-free?",
        a: "No. The short leg can be liquidated by a sharp rally because spot gains may sit in a different account, funding can turn negative, both legs pay fees, and venue or stablecoin risk exists. It is a carry trade with real risks."
      },
      {
        q: "How much can a funding-rate arbitrage earn?",
        a: "The return is the funding received over the holding period minus costs. A 0.01% rate every 8 hours annualizes to about 10.95% simple before fees; the realized figure is the sum of payments divided by notional, and it changes as funding changes."
      },
      {
        q: "What leverage should the short leg use?",
        a: "Low enough that a sharp spike will not liquidate it — many traders use 3x to 5x and keep extra margin on the venue. The goal is to survive the move while the spot leg holds the offsetting gain."
      }
    ],
    links: [
      {
        h: "/qa/crypto-futures-basis-spot-perp-annualized.html",
        t: "Basis and annualized basis",
        d: "How to annualize funding and compare it with a dated future's basis."
      },
      {
        h: "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        t: "Funding rate formula",
        d: "What drives the rate you are trying to collect."
      },
      {
        h: "/qa/crypto-futures-funding-rate-who-pays-whom.html",
        t: "Who pays whom",
        d: "The sign convention behind a positive funding carry."
      }
    ]
  },

  {
    slug: "crypto-airdrop-points-program-how-works",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Points",
    question: "How do crypto points programs work before a token launch?",
    shortQ: "A points program is an off-chain ledger that rewards wallet activity — trading volume, deposits, lending, referrals, quests — with points that the project says may convert into a future token allocation. Points are not tokens: they are not transferable or on-chain until a token exists, the conversion rate and eligibility are announced later, and the program's terms can change or disqualify wallets the project considers sybil.",
    title: "Crypto Points Programs Before a Token Launch | AutoCat",
    desc: "Points programs track wallet activity off-chain and promise a possible future token allocation. How points are earned, why they are not tokens, and what the risks are.",
    keywords: "crypto points program, points farming, what are crypto points, pre-token points, points airdrop how it works, points to token conversion",
    lede: "Points have become the default way for a project without a token to reward users and build usage. A points program is essentially a loyalty ledger: the project records what each wallet did — volume traded, liquidity provided, funds deposited, referrals made — and awards points according to published or semi-published rules. When a token eventually launches, the project converts points into an allocation. Between now and then, the points are only a promise in a spreadsheet and a set of terms that the project controls.",
    short: [
      {
        b: "Points are an off-chain ledger.",
        t: "The project records each wallet's activity and credits points in its own database; points do not exist on-chain, are not transferable between wallets, and usually cannot be sold before a token launch."
      },
      {
        b: "Activity and multipliers set the score.",
        t: "Common inputs are trading volume or fees paid, deposits or liquidity supplied, time-weighted balances, referrals and quests; multipliers can boost certain assets, products or early users."
      },
      {
        b: "Conversion is announced later.",
        t: "The points-to-token ratio, eligibility snapshot, vesting and sybil rules are published around the token launch; the program's terms usually reserve the right to change rules or disqualify wallets."
      }
    ],
    blocks: [
      {
        h: "What a points program measures",
        p: [
          "Points programs are designed to reward the behaviour the project wants: liquidity, trading volume, borrowing, long-term deposits, or simply using a new chain. The scoring formula is often published in docs or a blog post, but the exact weights and any per-wallet caps are frequently adjusted. Some programs use time-weighted balances (a balance held for longer earns more), others use fee-based scoring so that wash trading is expensive.",
          "Points are not a security or a token in the legal sense at the time they are earned, and the project is careful to say that points carry no guarantee of value. When a token launch approaches, the project publishes the conversion — how many points equal how many tokens, the snapshot block, vesting cliffs and any allocation to specific user groups — and the points ledger is used for the claim."
        ],
        table: {
          head: [
            "Program element",
            "Typical rule",
            "What to check"
          ],
          rows: [
            [
              "Earning actions",
              "Volume, fees, deposits, lending, liquidity, referrals",
              "Which actions count and which are excluded or capped"
            ],
            [
              "Weighting",
              "Time-weighted balances, multipliers, early-user boosts",
              "Whether small balances or late entries can still earn"
            ],
            [
              "Transferability",
              "Points stay with the wallet or account; no trading",
              "Whether points survive a wallet migration or merge"
            ],
            [
              "Conversion",
              "Announced at token launch (rate, snapshot, vesting)",
              "Snapshot date and claim window"
            ],
            [
              "Sybil and disqualification rules",
              "Project can remove wallets it deems sybil or abusive",
              "Whether appeals are offered and how"
            ]
          ]
        }
      },
      {
        h: "How points become tokens",
        p: [
          "At token launch the project typically takes a snapshot of the points ledger and computes each wallet's share of a fixed allocation. Some projects distribute directly to wallets, others open a claim contract with a Merkle-proof list, and many apply vesting — a portion unlocked at TGE and the rest over months. The conversion may differ by user group: early users, active traders, liquidity providers or referral earners can have different multipliers or separate pools.",
          "Because points are off-chain, the snapshot is the project's record, not the blockchain's. Wallets that changed addresses, used a smart-contract wallet, or interacted through a different chain can find their points listed under an address they no longer use, or missing if the project did not track that route. Keep a record of the wallet addresses you used for the program, and read the terms for how wallets are linked."
        ],
        code: {
          lines: [
            "# typical points lifecycle:",
            "#   1) activity tracked by the project (off-chain)",
            "#   2) points ledger updated (rules can change)",
            "#   3) snapshot at token launch (date/block published)",
            "#   4) conversion: points -> token allocation",
            "#   5) claim window (often 90-180 days) via claim contract",
            "#   6) vesting: TGE unlock + linear/cliff schedule",
            "",
            "# things points are NOT:",
            "#   - on-chain tokens",
            "#   - transferable or sellable before launch",
            "#   - a guarantee of any allocation or price"
          ]
        }
      },
      {
        h: "Risks and sensible expectations",
        p: [
          "Points programs carry three risks beyond price. The first is rule risk: the project can change the scoring formula, retroactively cap wallets or decide that certain activity was sybil. The second is eligibility risk: wallets funded from the same source, wallets created or used by scripts, or wallets that only did minimum-size transactions can be filtered out at snapshot. The third is cost risk: farming points costs gas, trading fees, funding and sometimes impermanent loss, and the token may be worth less than the cost.",
          "Treat points as a speculative yield on activity you would do anyway or can afford to lose. Use a single wallet you control rather than a cluster of wallets, avoid wash-trading patterns that cost fees for little gain, and keep records. If a project offers no written terms or changes them without notice, price that risk in."
        ],
        ul: [
          "<b>Points are not tokens.</b> They exist in the project's ledger until a launch.",
          "<b>Read the scoring rules.</b> Know which actions count, caps and multipliers before spending fees.",
          "<b>Conversion is announced late.</b> Rate, snapshot and vesting come with the token launch.",
          "<b>Rules can change or disqualify.</b> Keep activity genuine and keep records of wallet addresses."
        ],
        warn: "A points program is not a contract that guarantees value. Projects have changed conversion ratios, disqualified wallets as sybil and delayed or cancelled launches. Do not spend money on fees and gas that you could not afford to lose if the allocation were zero."
      }
    ],
    faq: [
      {
        q: "What are crypto points in a pre-token program?",
        a: "Points are an off-chain ledger that records wallet activity — volume, deposits, liquidity, referrals — and is intended to convert into a future token allocation. They are not tokens, not transferable, and carry no guarantee of value."
      },
      {
        q: "How do points convert to tokens?",
        a: "At token launch the project snapshots the points ledger, publishes a conversion rate and allocation, and usually opens a claim window via a claim contract. The allocation may be vested, with part unlocked at TGE and the rest over time."
      },
      {
        q: "Can I transfer or sell my points?",
        a: "Usually not. Points live in the project's database tied to your wallet or account. Some projects allow transferring points or wallets only if the terms say so; most prohibit it and can disqualify transfers."
      },
      {
        q: "Why were my points reduced or removed?",
        a: "Projects adjust scoring rules, apply caps, or filter wallets suspected of sybil activity before a snapshot. Check the program's announcements and terms; some projects run an appeal or self-report process."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-retroactive-vs-points-ex-ante.html",
        t: "Retroactive vs ex-ante airdrops",
        d: "How a points program differs from a surprise retroactive airdrop."
      },
      {
        h: "/qa/crypto-airdrop-restaking-points-on-points-double-count.html",
        t: "Points on top of points",
        d: "How stacking protocols multiplies the points earned."
      },
      {
        h: "/qa/crypto-airdrop-sybil-filter-how-detected.html",
        t: "How sybil wallets are detected",
        d: "What gets a points wallet filtered out before the snapshot."
      }
    ]
  },
  {
    slug: "crypto-airdrop-sybil-filter-how-detected",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Sybil",
    question: "How do crypto airdrops detect sybil wallets?",
    shortQ: "Projects cluster wallets by on-chain and off-chain evidence: common funding sources (the same wallet or exchange withdrawal funding many addresses), timing and amount fingerprints, repeated identical transactions, gas-money patterns, shared bridges or farming tools, and referral graphs. Analysts such as Chaos Labs and Nansen add behavioural heuristics, and projects sometimes offer self-report or bounty phases to refine the list.",
    title: "How Airdrops Detect Sybil Wallets | AutoCat",
    desc: "Sybil detection clusters wallets by funding source, timing, identical behaviour and farming tools. How projects like LayerZero used analysis, self-report and bounties.",
    keywords: "sybil detection crypto, airdrop sybil filter, sybil wallet analysis, wallet clustering, layerzero sybil, airdrop eligibility sybil, common funding source",
    lede: "Sybil farming is creating many wallets to claim more than one share of an airdrop. Defence starts with graph analysis: if ten wallets were funded from one address, or bridged the same amount at the same minute through the same route, they are probably one owner. Projects combine on-chain clustering with off-chain signals and a bit of behavioural inference, then publish a list and often give suspected farmers a chance to self-report or be doxxed by bounty hunters.",
    short: [
      {
        b: "Funding sources and clusters.",
        t: "Analysts trace where each wallet got its first gas or tokens — the same funder, the same exchange withdrawal batch, or a common bridge — and group wallets that share a source into a cluster."
      },
      {
        b: "Behavioural fingerprinting.",
        t: "Identical amounts, synchronised transaction times, the same route or protocol sequence, and the use of known farming tools (e.g. Merkly, L2Pass, L2Marathon in LayerZero's 2024 filter) are strong signals."
      },
      {
        b: "Self-report and bounties refine the list.",
        t: "LayerZero offered suspected sybils 15% of their allocation to self-report within 14 days, identified 803,093 addresses with Chaos Labs and Nansen, then ran a bounty where reports earned 10% of the sybil's intended allocation."
      }
    ],
    blocks: [
      {
        h: "Signals that flag a wallet cluster",
        p: [
          "The strongest signal is a shared origin. A new wallet needs native gas to do anything; if that gas came from the same funder, or from the same exchange withdrawal hot wallet in the same batch, the wallets are linked. Analysts build a graph of transfers and cluster addresses that fund each other, with special attention to one-to-many patterns where a single address seeds dozens of wallets.",
          "Behaviour adds evidence. Wallets that transact at nearly the same time, use identical amounts, follow the same sequence of protocols and bridges, and stop at the same thresholds look scripted. Patterns that games a specific metric are especially easy to spot: bridging the same small amount back and forth only to have touched a chain, minting a valueless NFT to move it across chains, or using known sybil-farming applications."
        ],
        table: {
          head: [
            "Signal",
            "Example",
            "Why it flags a cluster"
          ],
          rows: [
            [
              "Common funding source",
              "One wallet sends gas to 50 new addresses",
              "One owner controls the wallets"
            ],
            [
              "Exchange withdrawal batch",
              "Many addresses funded from the same exchange withdrawal in minutes",
              "Same person or script withdrawing in bulk"
            ],
            [
              "Timing correlation",
              "Transactions minutes apart across wallets",
              "Automated or coordinated behaviour"
            ],
            [
              "Identical amounts and routes",
              "Same bridge, same amount, same sequence",
              "Copycat or scripted wallets"
            ],
            [
              "Farming-tool contracts",
              "Interactions with known farming apps",
              "Purpose-built for qualification, not use"
            ],
            [
              "Threshold hugging",
              "Every wallet stops exactly at the minimum qualifying amount",
              "Optimising for the rule, not genuine activity"
            ]
          ]
        }
      },
      {
        h: "Case study: LayerZero's 2024 sybil filter",
        p: [
          "LayerZero's 2024 process is a clear example of the full toolkit. The project defined sybil activity to include industrial farming with many addresses, minting valueless NFTs only to move them across chains, using popular sybil-farming applications such as Merkly, L2Pass and L2Marathon, and bridging tiny amounts back and forth to tick a chain. Suspected sybils were given 14 days to self-report in exchange for 15% of their intended allocation, no questions asked.",
          "After the self-report phase, LayerZero said it identified 803,093 addresses as potential sybils in work with Chaos Labs and Nansen, down from an initial list of over two million after refining criteria to reduce false positives. It then opened a bounty phase: hunters who reported at least 20 addresses with a clear methodology could receive 10% of a sybil's intended allocation, with the rest redistributed to eligible users. The process shows both the scale of farming and how projects try to balance false positives against leakage."
        ],
        code: {
          lines: [
            "# typical sybil-analysis pipeline:",
            "#   1) collect all addresses that interacted with the protocol",
            "#   2) trace funding graph (first funder, exchange withdrawal, bridge)",
            "#   3) cluster addresses sharing a funder or withdrawal batch",
            "#   4) score behaviour: timing, amounts, routes, tools, thresholds",
            "#   5) compare against known farming-tool contracts",
            "#   6) refine to reduce false positives; publish list",
            "#   7) self-report window (e.g. 15% of allocation) / bounty",
            "",
            "# LayerZero 2024 numbers:",
            "#   self-report window: 14 days, 15% of intended allocation",
            "#   identified: 803,093 addresses (Chaos Labs + Nansen)",
            "#   bounty: 10% of sybil allocation, min 20 addresses reported"
          ]
        }
      },
      {
        h: "What this means for a legitimate user",
        p: [
          "A genuine user can still be flagged by mistake: using a shared exchange withdrawal address, receiving gas from a friend, or using a bridge that many farmers used can put a wallet near a cluster. Most projects examine each cluster rather than disqualifying on a single signal, and some provide an appeal form. If a filter has wrongly hit you, gather evidence of genuine use — trading history, positions held, time on the protocol — and follow the project's appeal instructions.",
          "The safest approach is boring: use one wallet you actually control, fund it from your own exchange account in normal amounts, do activities you would do anyway, avoid known farming tools, and don't create a fan of wallets funded from one source. There is no reward for elaborate anti-detection tricks, and they often look more suspicious than honest activity."
        ],
        ul: [
          "<b>Shared funders link wallets.</b> Fund each wallet from its own genuine source or use one wallet.",
          "<b>Avoid threshold hugging.</b> Stopping at exactly the qualifying minimum is a pattern.",
          "<b>Skip farming tools.</b> Known tools are on the analysts' lists.",
          "<b>Appeals exist for mistakes.</b> Keep records of genuine activity and follow the project's process."
        ],
        warn: "Projects can disqualify wallets after the fact and their terms usually allow it. Do not rely on an airdrop allocation you have not yet claimed, and do not try to outsmart filters with more wallets — clusters are usually caught as a group."
      }
    ],
    faq: [
      {
        q: "How do crypto projects detect sybil wallets?",
        a: "They cluster wallets by a common funding source, exchange withdrawal batches, timing and amount fingerprints, identical routes and known farming tools, plus behavioural heuristics. Analysts such as Chaos Labs and Nansen often assist, and some projects add self-report or bounty phases."
      },
      {
        q: "Can a legitimate user be flagged as a sybil by mistake?",
        a: "Yes. Sharing an exchange withdrawal address, receiving gas from another wallet, or using a bridge also used by farmers can put a wallet near a cluster. Projects usually review clusters rather than a single signal, and some offer an appeal process."
      },
      {
        q: "What happened with LayerZero's sybil filter?",
        a: "In 2024 LayerZero offered suspected sybils 14 days to self-report for 15% of their intended allocation, identified 803,093 addresses with Chaos Labs and Nansen, then opened a bounty paying 10% of a sybil's allocation for reports of at least 20 addresses."
      },
      {
        q: "Does using multiple wallets always fail the sybil filter?",
        a: "Not always — a wallet cluster must show evidence of common control or unnatural behaviour to be flagged. But multiple wallets funded from one source or operated together carry a clear risk of being grouped and disqualified."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-sybil-cluster-same-funding-source.html",
        t: "Same funding source and sybil clusters",
        d: "Why a common funder is the strongest cluster signal."
      },
      {
        h: "/qa/crypto-airdrop-sybil-appeal-false-positive.html",
        t: "Appealing a sybil flag",
        d: "What to do if your genuine wallet was wrongly filtered."
      },
      {
        h: "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        t: "Bundled wallets vs organic buyers",
        d: "How on-chain wallet clustering looks on Solana tokens."
      }
    ]
  },
  {
    slug: "crypto-airdrop-sybil-cluster-same-funding-source",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Sybil",
    question: "Does funding many wallets from the same source flag them as sybil?",
    shortQ: "Yes. A shared funding source is the strongest clustering signal: if one address sends gas or tokens to dozens of wallets, or many wallets receive funds from the same exchange withdrawal in a short window, analysts group them as one controller. Even funding from a large exchange can link wallets if the withdrawals share rare amounts, timing or a unique intermediate wallet.",
    title: "Same Funding Source and Sybil Clustering | AutoCat",
    desc: "Funding many wallets from one address or one exchange withdrawal is the strongest sybil cluster signal. How analysts trace funders and how to avoid looking like one.",
    keywords: "sybil same funding source, airdrop wallet clustering, common funder sybil, exchange withdrawal batch sybil, wallet funding tree, airdrop sybil funding graph",
    lede: "Every new wallet needs native gas before it can do anything, and that first funding transaction is the breadcrumb analysts follow. A single address that seeds fifty wallets is practically a label saying one person owns them all. Centralised exchange withdrawals are less direct but still linkable when many wallets withdraw in a batch or through the same hot wallet. Understanding the funding graph explains why some airdrop farms are caught as a block.",
    short: [
      {
        b: "One funder to many wallets is a cluster.",
        t: "A wallet sending small amounts of native gas to many new addresses creates a star-shaped graph that clustering tools read directly as one owner."
      },
      {
        b: "Exchange withdrawals can link wallets too.",
        t: "Withdrawals from the same exchange in the same batch, with identical or unusual amounts and timing, are grouped by analytics firms; mixing in an intermediate wallet does not always break the link."
      },
      {
        b: "Indirect links still count.",
        t: "Funding through a bridge, a paymaster or a second wallet adds hops but the graph still connects the addresses; reviewers also use timing and amount fingerprints."
      }
    ],
    blocks: [
      {
        h: "How funding-graph clustering works",
        p: [
          "Analysts build a directed graph of native and token transfers and look for community structure: groups of addresses that transact mainly among themselves or share a common ancestor. A funder that sends gas to 50 addresses creates a clear star. Wallet software that creates sub-wallets or uses a relayer may hide the direct transfer, but the gas often comes through a common paymaster or a small number of relayers that are themselves clustered.",
          "Exchange withdrawal linkage is softer. A large exchange's hot wallet funds thousands of users, so 'same exchange' alone does not prove one owner. What links wallets is narrower: withdrawals in a tight time window, identical amounts (especially non-round amounts), the same destination chain and bridge, or an intermediate transfer from one new address to several others. Analysts score these co-occurrences rather than treating a shared exchange as a hard flag."
        ],
        table: {
          head: [
            "Funding pattern",
            "How strong a link",
            "Notes"
          ],
          rows: [
            [
              "One wallet sends gas to many new wallets",
              "Very strong",
              "Star-shaped graph; direct evidence of common control"
            ],
            [
              "Same exchange withdrawal batch",
              "Medium to strong when combined with timing/amount patterns",
              "Exchange hot wallets are shared; clusters need more evidence"
            ],
            [
              "Intermediate wallet(s) between funder and users",
              "Still linked",
              "Graph hops do not break a cluster; timing and amounts help"
            ],
            [
              "Same bridge route and amount",
              "Medium to strong",
              "Common in farming scripts and known farming tools"
            ],
            [
              "Unrelated funders, varied amounts and timing",
              "Weak",
              "Looks like independent users"
            ]
          ]
        }
      },
      {
        h: "Why a legitimate user can end up near a cluster",
        p: [
          "A real person may receive gas from a friend, withdraw from the same exchange at a popular time, or use a bridge that many others use. That puts their wallet near clusters without being part of one. Most projects try to reduce false positives by looking at the full picture: genuine trading history, positions held over time, distinct amounts and routes, and an absence of scripted timing.",
          "The practical advice is simple. If you use multiple wallets for legitimate reasons (for example a cold wallet and a trading wallet), fund each from a distinct, explainable source and do not operate them in synchronised transactions. If you are one person with one wallet, there is nothing to cluster — the safest strategy is to keep it that way."
        ],
        code: {
          lines: [
            "# simplified funding-graph features analysts look at:",
            "#   - in-degree of a funder (how many wallets it seeded)",
            "#   - time gaps between funding transfers",
            "#   - identical or rare amounts",
            "#   - shared bridge / relayer / paymaster contracts",
            "#   - transacting patterns after funding (same protocol sequence)",
            "",
            "# e.g. one funder -> 20 new wallets in 10 minutes:",
            "#   strong cluster -> likely one owner"
          ]
        }
      },
      {
        h: "What to do if your wallets share a funder",
        p: [
          "If you genuinely control several wallets and they were funded from one address, you cannot undo the on-chain record. What you can do is use the wallets for real, distinct activity over time, keep records that show why they exist (e.g. a treasury wallet and an operating wallet for a small business), and respond through the project's appeal channel if a filter flags them. Projects that offer self-report or appeals usually ask for evidence of distinct ownership or genuine use.",
          "For future programs, avoid creating a fan of new wallets funded from one source. Fund each wallet from a separate exchange withdrawal or a separate legitimate source, use varied amounts and timing, and never use a wallet-seeding script — the scripts themselves are what analysts detect most easily."
        ],
        ul: [
          "<b>A common funder is hard evidence.</b> It is the first thing clustering tools look at.",
          "<b>Exchange batches need more evidence.</b> Shared hot wallets alone are not a hard flag.",
          "<b>Scripts leave fingerprints.</b> Synchronised timing and identical amounts stand out.",
          "<b>Use wallets genuinely.</b> Distinct history and records help appeals."
        ],
        warn: "Splitting one person's activity across many wallets funded from the same source is the classic sybil pattern, and filters are built to catch it as a group. Spreading activity does not make a cluster independent."
      }
    ],
    faq: [
      {
        q: "Does funding multiple wallets from the same address count as sybil?",
        a: "Yes. One address sending gas or tokens to many new wallets creates a star-shaped funding graph that analysts treat as strong evidence of common control. Those wallets are likely to be grouped and filtered as a cluster."
      },
      {
        q: "Are wallets funded from the same exchange flagged as sybil?",
        a: "Not automatically — an exchange hot wallet funds thousands of users. They are flagged when combined with other signals such as withdrawals in the same short window, identical or unusual amounts, or the same bridge route."
      },
      {
        q: "Can I break a cluster by sending funds through another wallet?",
        a: "Usually not. Graph analysis follows the chain through intermediate wallets, and timing and amount fingerprints remain. Adding hops makes activity look more suspicious rather than independent."
      },
      {
        q: "What if my wallets were flagged by mistake?",
        a: "Follow the project's appeal or self-report process and provide evidence of genuine, distinct use. Keep records showing why each wallet exists and how it was funded."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-sybil-filter-how-detected.html",
        t: "How sybil detection works",
        d: "The full set of signals projects and analysts use."
      },
      {
        h: "/qa/crypto-airdrop-fresh-wallet-cex-withdrawal-sybil.html",
        t: "Fresh wallets funded from an exchange",
        d: "When an exchange-funded new wallet looks like a sybil."
      },
      {
        h: "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        t: "Bundled wallets vs organic buyers",
        d: "How clustered wallets look in on-chain token data."
      }
    ]
  },
  {
    slug: "crypto-airdrop-fresh-wallet-cex-withdrawal-sybil",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Sybil",
    question: "Is a fresh wallet funded from an exchange withdrawal flagged as sybil?",
    shortQ: "Not by itself — millions of real users create a new wallet and withdraw from an exchange. It becomes a sybil signal when many fresh wallets are funded from the same exchange withdrawal batch, in a tight window, with identical or unusual amounts, or follow the same scripted activity afterwards. A single fresh wallet with genuine, varied use is normal.",
    title: "Fresh Wallet Funded from an Exchange and Sybil Risk | AutoCat",
    desc: "A new wallet funded by an exchange withdrawal is normal. It looks like sybil when dozens of wallets share the same batch, timing and amounts, or scripted behaviour after funding.",
    keywords: "fresh wallet exchange withdrawal sybil, new wallet airdrop eligibility, exchange withdrawal batch, airdrop farming new wallets, binance withdrawal sybil, wallet age airdrop",
    lede: "A common worry is whether withdrawing from an exchange to a brand-new wallet will get an airdrop claim rejected as sybil. The answer depends on the pattern, not the act. A new wallet funded by one exchange withdrawal is how most people start using a chain. What analytics firms flag is the industrial version: dozens of fresh wallets from one withdrawal batch, timed together, funded with the same odd amount, and then executing the same scripted transactions.",
    short: [
      {
        b: "A single new wallet is normal.",
        t: "Creating a wallet and funding it from an exchange is standard practice; wallet age alone is rarely a disqualifier, and many programs count activity after the wallet was funded."
      },
      {
        b: "Batches and patterns are the red flag.",
        t: "Many fresh wallets withdrawing from the same exchange in a short period, with identical or unusual amounts and the same destination chain, are clustered as one operator."
      },
      {
        b: "Behaviour after funding matters.",
        t: "Wallets that fund, then perform the exact same sequence of swaps, bridges or deposits in the same order and size look scripted even if their funding came from a shared hot wallet."
      }
    ],
    blocks: [
      {
        h: "What makes an exchange-funded wallet look sybil",
        p: [
          "The exchange's hot wallet is shared by millions of users, so the withdrawal source alone is weak evidence. Analysts narrow it with three things: timing (withdrawals clustered within minutes), amounts (same or non-round identical amounts across many wallets), and the path afterwards (same bridge, same protocol, same order of operations). A fresh wallet that behaves like a unique person — different amounts, different timing, activity spread over time — is just a new user.",
          "Automation makes the pattern obvious. Withdrawal scripts create a burst of similar transactions, usually around the same hour, to wallets that then do the minimum to qualify. If the program has a wallet-age requirement or a time-weighted balance, a fresh wallet that appears just before the snapshot to perform a handful of transactions also looks like it was created for the snapshot rather than for use."
        ],
        table: {
          head: [
            "Feature",
            "Looks normal",
            "Looks sybil"
          ],
          rows: [
            [
              "Number of fresh wallets",
              "One or a few",
              "Dozens or hundreds from the same operator"
            ],
            [
              "Withdrawal timing",
              "Spread over days/weeks",
              "Burst within minutes"
            ],
            [
              "Amounts",
              "Round or varied amounts",
              "Identical or unusual repeated amounts"
            ],
            [
              "Activity after funding",
              "Varied, organic use over time",
              "Same scripted sequence, minimum size"
            ],
            [
              "Wallet age at snapshot",
              "Months of activity",
              "Created days before the snapshot"
            ]
          ]
        }
      },
      {
        h: "Why your single wallet is fine",
        p: [
          "A single fresh wallet withdrawn from an exchange has none of the cluster signals. Its funder is a shared exchange hot wallet that cannot be tied to you uniquely, and its behaviour is varied. Many projects explicitly want new users: airdrops are often designed to attract them, and criteria such as 'interacted before snapshot' do not exclude a wallet just because it is new.",
          "If the program has a specific wallet-age or minimum-history rule (for example 'wallet older than 30 days' or 'at least N transactions before the snapshot date'), that is published in the eligibility criteria and applies to everyone. A fresh wallet created after the snapshot does not qualify for that snapshot; a wallet created before it and used genuinely does."
        ],
        code: {
          lines: [
            "# a fresh wallet funded from an exchange is normally fine;",
            "# the red flags are patterns, e.g.:",
            "#   30 withdrawals from the same exchange hot wallet",
            "#   within 15 minutes, identical 0.0073 ETH each,",
            "#   to 30 new addresses, then the same bridge swap on each",
            "#",
            "# normal single user:",
            "#   one withdrawal, one new wallet, varied activity over time"
          ]
        }
      },
      {
        h: "Practical steps for a new wallet",
        p: [
          "Fund the wallet with the amount you need rather than a minimum, use it for real activity over time, and avoid sending identical amounts to many wallets. If you withdraw from an exchange, the withdrawal itself is not public beyond the chain — the exchange hot wallet sends to many users, so keep your activity varied and do not coordinate with other wallets. Do not use a script to replicate the same sequence across wallets.",
          "If a project filters your wallet as part of a cluster despite genuine use, use the appeal process and show the activity history. Projects that run a self-report or bounty phase, like LayerZero in 2024, usually publish how to appeal or verify."
        ],
        ul: [
          "<b>One fresh wallet is normal.</b> Wallet age is not a sybil flag by itself.",
          "<b>Batches look like farms.</b> Many withdrawals in minutes with identical amounts.",
          "<b>Behaviour seals it.</b> Scripted, identical transactions after funding.",
          "<b>Check the snapshot date.</b> Activity must occur before the eligibility snapshot."
        ],
        warn: "Do not create a burst of fresh wallets to maximise an airdrop. Exchange-funded bursts with identical amounts are among the easiest clusters to detect, and all the wallets in the cluster are typically disqualified together."
      }
    ],
    faq: [
      {
        q: "Is a new wallet funded from an exchange flagged as sybil?",
        a: "Not by itself. Many genuine users start with a fresh wallet funded by an exchange withdrawal. It becomes a sybil signal when many wallets share the same withdrawal batch, timing and amounts, or run the same scripted activity afterwards."
      },
      {
        q: "Does wallet age matter for airdrop eligibility?",
        a: "Only if the project publishes an age or history requirement. Many programs simply snapshots activity before a date; a wallet created before the snapshot and used genuinely is eligible regardless of age."
      },
      {
        q: "Can I withdraw from an exchange to 10 new wallets for my own use?",
        a: "It is risky. Ten fresh wallets funded in a short window with similar amounts can be clustered as one operator and filtered. Use one wallet with genuine activity unless you can explain distinct ownership."
      },
      {
        q: "What should I do if my new wallet was flagged?",
        a: "Use the project's appeal or verification process with your genuine activity history. Keep records of withdrawals, trades and positions showing the wallet was used normally, not scripted."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-sybil-cluster-same-funding-source.html",
        t: "Same funding source clusters",
        d: "How funding graphs link wallets to one owner."
      },
      {
        h: "/qa/crypto-airdrop-sybil-filter-how-detected.html",
        t: "How sybil filters work",
        d: "The signals projects combine to filter wallets."
      },
      {
        h: "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        t: "Bundled vs organic wallets",
        d: "How clustered fresh wallets look on-chain."
      }
    ]
  },
  {
    slug: "crypto-airdrop-bridge-back-forth-volume-farming",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Farming",
    question: "Does bridging the same funds back and forth count toward airdrop volume?",
    shortQ: "It might count toward a naive volume metric, but it is a classic sybil pattern and projects routinely exclude it. LayerZero's 2024 filter explicitly named bridging tiny amounts back and forth just to touch a chain as sybil activity, and wash-style transfers are easy to spot from repeated identical amounts, round trips and the same route. Real cross-chain use — holding funds on the destination, using different apps — is what programs reward.",
    title: "Bridge Volume Farming and Airdrop Eligibility | AutoCat",
    desc: "Bridging the same funds back and forth may tick a volume metric but is a textbook sybil pattern. What LayerZero and other filters excluded and what counts as genuine use.",
    keywords: "bridge volume farming airdrop, bridging back and forth sybil, airdrop volume farming, layerzero sybil bridging, wash trading bridge, cross chain airdrop eligibility",
    lede: "When a bridge or chain runs a points program for volume, the temptation is to ping the same funds back and forth to inflate the number. Projects know this. Volume-based metrics are the easiest to game and the easiest to filter: round trips with identical amounts and the same route look exactly like what they are, and airdrop filters explicitly call out tiny touch-the-chain bridges. The activity that survives a filter is varied, one-way or purposeful, and held over time.",
    short: [
      {
        b: "Naive volume can be gamed, so filters exist.",
        t: "Bridging the same funds back and forth may raise a raw volume counter, but programs either score unique users, net flows or time-weighted balances, or filter round trips out before the snapshot."
      },
      {
        b: "Back-and-forth bridging is a named sybil pattern.",
        t: "LayerZero's 2024 sybil criteria explicitly included bridging $0.01 back and forth across chains just to have touched a chain; those wallets were filtered."
      },
      {
        b: "Genuine cross-chain use looks different.",
        t: "Funds that move once and stay, get used on the destination for swaps, lending or liquidity, and come from varied amounts and timing look like real users and survive filters."
      }
    ],
    blocks: [
      {
        h: "Why round-trip bridging gets filtered",
        p: [
          "A bridge volume metric that simply sums outgoing value can be inflated by sending the same 0.01 ETH back and forth ten times. Analysts detect it from the repetition: identical amounts, alternating directions, short intervals, the same bridge and the same gas wallet funding each trip. Once a wallet is flagged for this pattern, the whole cluster connected to it is usually filtered too.",
          "Projects have moved toward metrics that are harder to game — unique-user counts, net value bridged and kept, time-weighted balances, or fees paid — and reserve the right to exclude 'sybil or abusive activity' in the terms. Even where a round trip temporarily raises a points number, the snapshot conversion can exclude the wallet with no appeal on the raw metric."
        ],
        table: {
          head: [
            "Behaviour",
            "Volume metric effect",
            "Sybil filter view"
          ],
          rows: [
            [
              "Bridge the same small amount back and forth",
              "Raises transaction/volume counters",
              "Named sybil pattern (LayerZero: '$0.01 back and forth')"
            ],
            [
              "Bridge once, hold and use on the destination",
              "Real net flow and activity",
              "Normal user behaviour"
            ],
            [
              "Bridge through many routes with varied amounts",
              "Volume plus diversity",
              "More organic, though still check for clustering"
            ],
            [
              "Move funds across chains to chase yield",
              "Volume and balances",
              "Legitimate use, especially with varied timing"
            ]
          ]
        }
      },
      {
        h: "What 'genuine' looks like for a cross-chain program",
        p: [
          "For a bridge or interoperability protocol, the users it wants are those who actually use the chain or app on both sides. That means moving funds once with a purpose — to trade, lend, provide liquidity or hold — and leaving them there for a period. Using the bridge with varied amounts, different routes and natural timing, and interacting with the destination ecosystem, gives a history that no single rule can label as farming.",
          "If you are a real cross-chain user, your activity already has these properties. If you are trying to qualify for an airdrop, the cost of gas and bridge fees for repeated round trips is real money; a single purposeful transfer and genuine use is both cheaper and more likely to survive the filter."
        ],
        code: {
          lines: [
            "# filtered pattern (LayerZero 2024 criteria example):",
            "#   bridge 0.01 ETH A->B, B->A, A->B ... just to touch chains",
            "#   identical amounts, same route, tight timing, one gas funder",
            "",
            "# genuine pattern:",
            "#   bridge funds once with a purpose (trade, lend, hold)",
            "#   use the destination app; varied amounts and timing",
            "#   keep records of transactions and positions"
          ]
        }
      },
      {
        h: "Points programs and cross-chain metrics today",
        p: [
          "Most cross-chain points programs publish what they count: bridged value, unique users, destination activity, time held, or fees. Before spending money on fees to farm a metric, read the metric. If the program counts net bridged value kept over time, round trips do nothing. If it counts unique destination addresses, a round trip to your own wallet does nothing. If it counts transaction count, the round trip is still the first thing a filter removes.",
          "Also watch the interaction between programs: bridging through a farm-favourite route can place your wallet in a known tool's graph even if your own activity is genuine. Prefer bridges and routes you would use anyway, and avoid tools marketed specifically as airdrop farmers."
        ],
        ul: [
          "<b>Round trips are the textbook pattern.</b> They get filtered and can contaminate a cluster.",
          "<b>Read what the metric counts.</b> Net value, unique users and time-weighted balances resist farming.",
          "<b>Hold and use on the destination.</b> Genuine activity is varied and purposeful.",
          "<b>Avoid farming-tool routes.</b> Known tools are on analysts' lists."
        ],
        warn: "Repeated bridging costs gas and bridge fees on every round trip and may still be excluded at the snapshot. Do not spend more on fees than an allocation could plausibly return."
      }
    ],
    faq: [
      {
        q: "Does bridging back and forth count for airdrops?",
        a: "It may increase a raw volume counter, but it is a named sybil pattern that projects filter out. LayerZero's 2024 criteria explicitly included bridging tiny amounts back and forth just to touch a chain."
      },
      {
        q: "What cross-chain activity counts as genuine for airdrops?",
        a: "A purposeful transfer that stays on the destination and is used there — swaps, lending, liquidity, holding — with varied amounts and timing. Programs that count net value, unique users or time-weighted balances reward real use over round trips."
      },
      {
        q: "Can round-trip bridging get my whole wallet cluster disqualified?",
        a: "Yes. Analysts cluster wallets that show the same pattern or share funding sources, and a filter may remove the whole cluster rather than just the wallet that repeated the bridge."
      },
      {
        q: "What metrics are harder to game?",
        a: "Net bridged value kept over time, unique destination users, time-weighted balances and fees paid are harder to farm than raw transaction or volume counts. Read the program's published metric before spending fees."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-sybil-filter-how-detected.html",
        t: "How sybil filters work",
        d: "The patterns analysts look for, including round-trip bridging."
      },
      {
        h: "/qa/crypto-airdrop-tvl-loophole-borrow-deposit-loop.html",
        t: "Deposit-borrow loops",
        d: "Another way farming inflates a metric without adding real capital."
      },
      {
        h: "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        t: "Fake airdrop sites",
        d: "Avoid claim sites that ask you to burn or sign for a fake airdrop."
      }
    ]
  },

  {
    slug: "crypto-airdrop-tvl-loophole-borrow-deposit-loop",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Farming",
    question: "Why doesn't looping the same funds across protocols count as real TVL for airdrops?",
    shortQ: "Depositing collateral, borrowing against it, and redepositing the borrow into the same or another protocol inflates TVL and points on paper, but the funds are leveraged and counted more than once. Programs increasingly count net deposits, unique capital, time-weighted balances or fees paid, and sybil filters flag recursive loops that depend on borrowed money; looping also carries real liquidation risk if collateral prices fall.",
    title: "Deposit-Borrow Loops and Airdrop TVL Rules | AutoCat",
    desc: "Looping collateral to borrow and redeposit multiplies TVL and points on paper, but it is leveraged, double-counted and increasingly filtered. How to spot the risk.",
    keywords: "airdrop tvl farming loop, borrow deposit loop airdrop, leveraged points farming, recursive lending loop, airdrop double counting tvl, defi points loop risk",
    lede: "A common farming tactic is to deposit an asset as collateral, borrow a stablecoin against it, deposit the borrowed stablecoin, borrow again and repeat. Each turn adds a deposit and a borrow, so protocol TVL and points counters rise — with the same initial capital reused several times. It is leverage dressed as liquidity. Protocols know the pattern, and the combination of liquidation risk and filter rules means loops rarely pay off the way the raw counters suggest.",
    short: [
      {
        b: "Looping is leverage, not new liquidity.",
        t: "Each round trip creates a deposit backed by a borrow; the same starting capital supports several times its value in deposits, and a small adverse price move can liquidate the collateral."
      },
      {
        b: "Programs score net or time-weighted amounts.",
        t: "Many points programs count net deposited value, time-weighted balances or fees paid rather than gross TVL, so borrowed-and-redeposited funds earn less or nothing, and wash-like loops can be excluded."
      },
      {
        b: "Loops are visible on-chain.",
        t: "Repeated borrow and deposit in the same block or day, identical amounts and the same wallet pair are easy to trace; filters can treat recursive self-loops as abusive activity."
      }
    ],
    blocks: [
      {
        h: "How a deposit-borrow loop works",
        p: [
          "Start with 10,000 USDC. Supply it on a lending market, borrow 8,000 USDC (at an 80% loan-to-value ratio) against it, supply the borrowed 8,000 again, borrow 6,400, supply again, and so on. After several turns the protocol shows roughly 50,000 USDC of deposits backed by 40,000 USDC of borrowing — three to five times the original capital. If the program awards points per dollar of deposit without discounting borrows, the loop multiplies points.",
          "The costs and risks multiply too. The position pays borrow interest on every borrowed amount, the health factor sits near one, and a fall in the collateral price or a rise in the borrow rate triggers a wave of liquidations. The protocol's TVL is real only in the sense that the loans exist; the net liquidity provided by the user is the original 10,000 USDC minus the net borrow, which is far smaller than the headline deposit."
        ],
        table: {
          head: [
            "Metric the program might use",
            "Effect of looping",
            "Comment"
          ],
          rows: [
            [
              "Gross deposits / TVL",
              "Multiplied several times",
              "What loopers target; least resistant to gaming"
            ],
            [
              "Net deposit (supply − borrow)",
              "Roughly the original capital",
              "Loop provides little net liquidity"
            ],
            [
              "Time-weighted balance",
              "Modest gain unless held long",
              "Loop is expensive to hold because of borrow interest"
            ],
            [
              "Fees paid / revenue",
              "Loop pays real borrow interest and swap fees",
              "Some programs reward fees, which loopers do generate"
            ],
            [
              "Unique users / genuine positions",
              "No gain",
              "Loop is one wallet with one recursive position"
            ]
          ]
        }
      },
      {
        h: "A worked loop and its liquidation math",
        p: [
          "With 10,000 USDC of ETH collateral at 80% LTV and a 2% supply/borrow spread, a loop to 3x leverage puts about 30,000 USDC of supply against 20,000 USDC of debt. If the collateral's price drops 15%, the value of the collateral falls to about 25,500 USDC against 20,000 of debt plus interest; the health factor is near 1 and a liquidation penalty on the collateral pushes the loss higher. In a fast move the liquidator closes collateral at a discount and the leaver is left with little or nothing of the original capital.",
          "A points program that pays on gross deposit might show a large points balance right up until the liquidation happens, after which the position is closed and the deposit is gone. Many programs also snapshot only at a fixed time, so a loop that is unwound before the snapshot earns nothing."
        ],
        code: {
          lines: [
            "# recursive supply loop (illustrative, 80% LTV):",
            "#   supply 10,000 -> borrow 8,000 -> supply 8,000",
            "#   -> borrow 6,400 -> supply 6,400 -> ...",
            "#   total supplied after 4 turns  = 10,000 + 8,000 + 6,400 + 5,120 = 29,520",
            "#   total borrowed                = 8,000 + 6,400 + 5,120 + 4,096 = 23,616",
            "#   net capital                   = 29,520 - 23,616 = 5,904 (plus original equity)",
            "#   leverage                      = gross / equity ~ 3x",
            "#",
            "# risk: health factor ~ 1; a 15% collateral drop can trigger liquidation",
            "# cost: borrow interest on every borrowed dollar for the whole hold"
          ]
        }
      },
      {
        h: "What programs do about loops",
        p: [
          "Airdrop and points designers are aware of recursive loops. Common defences are scoring net deposits, capping the contribution of borrowed funds, weighting by time, requiring fees paid or volume, and explicitly excluding self-referential borrow/deposit patterns as abusive. Some programs rank wallets by independent capital or unique users rather than TVL. In a transparent on-chain protocol, a loop appears as a chain of transactions between the same wallet and the same pool, which is simple to detect.",
          "If you are considering a loop purely to farm, weigh the real costs: borrow interest accrues for as long as the position is open, gas is paid on every turn, the liquidation risk is material, and the scoring rules may discount the very deposits you are multiplying. Running leveraged positions safely is a different skill from holding spot; the loop is a high-risk position dressed as liquidity provision."
        ],
        ul: [
          "<b>Loop is leverage.</b> The same capital backs several times its value in deposits.",
          "<b>Net deposit is what matters.</b> Gross TVL overstates the contribution of a loop.",
          "<b>Borrow interest eats returns.</b> The longer the loop is held, the higher the cost.",
          "<b>Liquidation is the main risk.</b> A moderate price drop closes the whole stack."
        ],
        warn: "A deposit-borrow loop can be liquidated in a single sharp move, taking the original capital and any accumulated points with it. Do not run loops with money you cannot afford to lose, and check whether the program discounts borrowed funds before paying borrow interest to farm."
      }
    ],
    faq: [
      {
        q: "Does looping deposits and borrows count for airdrop points?",
        a: "It may raise a gross TVL counter, but many programs score net deposits, time-weighted balances or fees paid instead, and some exclude recursive self-loops as abusive activity. Even where it counts, the loop pays borrow interest and carries liquidation risk."
      },
      {
        q: "What is a supply-borrow loop in DeFi?",
        a: "Supplying collateral, borrowing against it, supplying the borrowed asset again and repeating. Each turn adds deposits and debt, multiplying TVL and points on paper while the actual net capital stays close to the original amount."
      },
      {
        q: "How risky is a leveraged loop?",
        a: "Risk rises quickly: at 80% loan-to-value and 3x leverage the health factor is near one, so a moderate fall in collateral price or a rise in borrow rates can trigger liquidation of the entire position."
      },
      {
        q: "What do points programs count instead of TVL?",
        a: "Common alternatives are net deposited value, time-weighted balances, unique users, fees paid and trading volume. These metrics reward genuine use rather than recursive deposits of borrowed funds."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-bridge-back-forth-volume-farming.html",
        t: "Bridge volume farming",
        d: "Another metric-gaming pattern that filters exclude."
      },
      {
        h: "/qa/crypto-airdrop-sybil-filter-how-detected.html",
        t: "How sybil filters work",
        d: "Signals that flag looped and scripted wallets."
      },
      {
        h: "/qa/crypto-erc4626-vault-share-price-donation-attack.html",
        t: "Vault share price manipulation",
        d: "How deposit accounting can be gamed in DeFi vaults."
      }
    ]
  },
  {
    slug: "crypto-airdrop-testnet-sybil-farming-risk",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Testnet",
    question: "Can testnet activity get me an airdrop, and does sybil filtering apply there too?",
    shortQ: "Some projects reward testnet participants, but testnet activity is usually a small or capped part of an allocation and it is filtered for sybil exactly like mainnet activity — often more aggressively, because free test tokens make mass wallet farming cheap. Testnets also reset, so the project's own records and snapshot rules decide eligibility, not the on-chain testnet state you see later.",
    title: "Testnet Farming and Sybil Filtering | AutoCat",
    desc: "Testnet activity can qualify for some airdrops but is usually small and heavily filtered. Why free test tokens invite sybil farms and how projects score testnet users.",
    keywords: "testnet airdrop, testnet farming sybil, testnet eligibility crypto, free test tokens airdrop, testnet points program, devnet airdrop risk",
    lede: "Testnets are where new chains and protocols let users try features before launch, and many promise that early testers will be remembered. The promise attracts farmers, because test tokens are free and wallets are cheap to mass-produce. Projects respond by filtering testnet activity for sybil patterns, capping how much testnet counts relative to mainnet, or excluding it altogether. For a genuine tester, the activity is worth doing; for a farmer, the economics are usually poor.",
    short: [
      {
        b: "Testnet activity may count, but rarely dominates.",
        t: "Some programs allocate a portion to testnet participants, but mainnet deposits, volume and balances usually carry most of the weight; testnet-only wallets often receive little or nothing."
      },
      {
        b: "Sybil filtering is at least as strict.",
        t: "Free test tokens let one person run hundreds of wallets at near zero cost, so projects filter testnet activity with the same funding-graph, timing and behaviour analysis — frequently with stricter thresholds."
      },
      {
        b: "Snapshots and resets matter.",
        t: "Testnets can be reset or decommissioned; eligibility usually depends on the project's own records or a published snapshot date, not on whether the testnet explorer still shows your transactions."
      }
    ],
    blocks: [
      {
        h: "Why testnet farming is heavily filtered",
        p: [
          "On a testnet there is no real capital at risk, so a farmer can create hundreds of wallets, request faucet tokens from multiple sources and execute the same script on each. That is precisely the industrial sybil pattern projects filter. Analysts look at faucet claims, funding sources, whether transactions came in batches, whether wallets performed only the minimum to qualify, and whether the wallet is also present on mainnet with real activity.",
          "Genuine testers usually have distinctive behaviour: they interact with several features over time, report bugs, have related mainnet activity or a public identity, and do not run identical sequences across many addresses. A project's testnet programme often has a form or Discord role that records participation separately from the chain, which can matter more than the transactions themselves."
        ],
        table: {
          head: [
            "Signal",
            "Genuine tester",
            "Testnet farmer"
          ],
          rows: [
            [
              "Faucet usage",
              "One or a few claims over time",
              "Many claims to many wallets"
            ],
            [
              "Transaction pattern",
              "Explores different features",
              "Minimum scripted interactions"
            ],
            [
              "Mainnet history",
              "Often active on mainnet",
              "Testnet-only or brand-new"
            ],
            [
              "Feedback / community",
              "Reports bugs, joins forms or roles",
              "None"
            ],
            [
              "Funding",
              "Untraceable faucet or own funds",
              "One funder or shared faucet batches"
            ]
          ]
        }
      },
      {
        h: "What testnet participation can realistically earn",
        p: [
          "A testnet allocation is typically a small slice of a token distribution, sometimes capped per wallet or given to a class of testers the team selects. Some high-profile chains ran public testnets and later rewarded users, while others explicitly said testnet activity would not be counted or that the token would have no public sale or airdrop at all. Before spending time on a testnet, read the programme's published terms: what counts, how it is recorded, and whether there is any stated allocation.",
          "Beware of fake testnet airdrops. A claim site that asks for your seed phrase, asks you to sign a transaction that transfers a valuable asset, or demands a fee to receive test tokens is a scam. Real test token faucets do not ask for mainnet private keys or real money."
        ],
        code: {
          lines: [
            "# testnet eligibility checklist:",
            "#   - does the project publish an allocation to testnet users?",
            "#   - how is participation recorded (chain, form, role)?",
            "#   - is there a snapshot date?",
            "#   - are testnet tokens free (never pay for them)?",
            "#   - does the claim site ask for seed phrases or a signature over",
            "#     valuable assets? -> scam, stop",
            "",
            "# sybil checks on testnet:",
            "#   faucet claim clustering, funding graph, scripted tx patterns"
          ]
        }
      },
      {
        h: "Should you bother?",
        p: [
          "For someone interested in the project, using a testnet is useful regardless of airdrops: you learn the product and may find bugs worth reporting. For pure farming, the expected return is usually low relative to the time, and the chance of being filtered is high. If you do test, use one genuine wallet, explore the features honestly, record your participation with the project's own form or role, and do not mass-produce wallets.",
          "Also keep your mainnet assets separate: do not import a seed phrase from a wallet holding funds into a random testnet dApp, and never enter a private key into a testnet claim page. Testnets are lower-stakes environments, but the habits you use there protect your real wallet later."
        ],
        ul: [
          "<b>Testnet counts little.</b> Mainnet capital and activity dominate most allocations.",
          "<b>Filters are strict.</b> Free tokens make wallet farms cheap and easy to spot.",
          "<b>Check the terms first.</b> Some projects state testnet has no allocation at all.",
          "<b>Never pay or share a seed.</b> Real testnets are free; claim scams are not."
        ],
        warn: "A message or website promising testnet tokens in exchange for a fee, a seed phrase or a wallet signature is a scam. Testnet tokens have no monetary value and genuine faucets never ask for your private key."
      }
    ],
    faq: [
      {
        q: "Does testnet activity qualify for crypto airdrops?",
        a: "Sometimes, but usually as a small or capped part of an allocation. Many projects do not reward testnet activity at all, and those that do weight mainnet activity and genuine participation more heavily."
      },
      {
        q: "Why are testnet wallets filtered as sybil?",
        a: "Because test tokens are free, one person can run hundreds of wallets cheaply and script the same activity. Projects apply the same funding-graph, timing and behaviour analysis as on mainnet, often more strictly."
      },
      {
        q: "Does testnet state count if the testnet is reset?",
        a: "Eligibility usually depends on the project's own records or a published snapshot taken before any reset or shutdown. Check the programme's terms and keep your own records of participation and forms submitted."
      },
      {
        q: "Is a paid testnet token or airdrop claim real?",
        a: "No. Testnet tokens are free, and a claim site asking for money, a seed phrase or a signature over real assets is a scam. Never enter a wallet's private key or seed phrase on a testnet claim page."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-sybil-filter-how-detected.html",
        t: "How sybil filters work",
        d: "The signals projects use on mainnet and testnet alike."
      },
      {
        h: "/qa/crypto-airdrop-wallet-age-transaction-criteria.html",
        t: "Wallet age and activity criteria",
        d: "How projects weigh history and transactions in eligibility."
      },
      {
        h: "/qa/solana-devnet-airdrop-faucet-410.html",
        t: "Solana devnet faucet 410",
        d: "Why the public devnet faucet stopped serving RPC airdrops."
      }
    ]
  },
  {
    slug: "crypto-airdrop-wallet-age-transaction-criteria",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Eligibility",
    question: "Does wallet age or transaction count matter for airdrop eligibility?",
    shortQ: "Only if the project's published criteria say so. Some programs require a wallet to exist before a snapshot date or to have a minimum number of transactions or interaction months to exclude brand-new wallets created for the snapshot. Others ignore age entirely and score activity, net value or time-weighted balances. A new wallet used genuinely before the snapshot is usually fine unless an age rule is stated.",
    title: "Wallet Age and Transaction Count in Airdrops | AutoCat",
    desc: "Wallet age and transaction count only matter when a program publishes them as eligibility rules. How snapshot dates, minimum history and anti-farming rules actually work.",
    keywords: "wallet age airdrop, transaction count airdrop eligibility, snapshot date airdrop, new wallet airdrop, airdrop eligibility criteria, wallet history airdrop",
    lede: "Airdrop eligibility is set by the project's criteria, not by a universal rule about how old a wallet should be. Some programs publish 'wallet created before' or 'at least N transactions' thresholds to exclude wallets made right before the snapshot; others only care about the snapshot date and the activity measured before it. Confusing the two leads to people buying aged wallets or spamming transactions for no reason.",
    short: [
      {
        b: "Only published criteria count.",
        t: "Read the eligibility section: if it says a snapshot date or minimum history, that is the rule; if it does not, wallet age is not a criterion."
      },
      {
        b: "Snapshot date is the real line.",
        t: "What matters most is whether the qualifying activity happened before the snapshot block and whether the wallet is the one the project recorded; a new wallet active before the snapshot can qualify."
      },
      {
        b: "Manufactured history is a sybil signal.",
        t: "Wallets created just before the snapshot and filled with minimal transactions look like paid farming; many filters exclude snapshot-hugging activity."
      }
    ],
    blocks: [
      {
        h: "How eligibility criteria are usually written",
        p: [
          "Projects publish criteria around a snapshot: a date and block when balances, positions or activity were measured. Criteria often include minimum values (for example a minimum balance or volume before the snapshot), sometimes a minimum number of months of activity, and sometimes a specific list of actions. A wallet created after the snapshot cannot qualify; a wallet created before it and used genuinely can, unless a rule specifically requires older history.",
          "The reason some programs add age or history thresholds is to make farming harder: a farmer can create a wallet the day before the snapshot and run a few transactions. A 'wallet older than 30 days' or 'at least 10 transactions in different months' rule raises the cost of that behaviour. Those rules are published so genuine users can check whether they qualify."
        ],
        table: {
          head: [
            "Criterion style",
            "What it requires",
            "Impact on a new genuine wallet"
          ],
          rows: [
            [
              "Snapshot date only",
              "Activity before the snapshot",
              "Can qualify if used before the date"
            ],
            [
              "Minimum balance or volume",
              "Value held or traded before snapshot",
              "Can qualify with real deposits/trades"
            ],
            [
              "Wallet age minimum",
              "Wallet created N days before snapshot",
              "Does not qualify if created late — rule published"
            ],
            [
              "Transaction count / months",
              "Minimum history across time",
              "Needs genuine activity spread over time"
            ],
            [
              "Time-weighted balance",
              "Balance held over a period",
              "A late wallet earns little weight"
            ]
          ]
        }
      },
      {
        h: "Buying or manufacturing wallet age is a trap",
        p: [
          "There is a market for 'aged wallets' from people selling old addresses with some transaction history, and for services that drip small transactions into new wallets. Both are risky: buying a wallet means trusting the seller not to keep the seed phrase, and the buyers' wallets are often clustered together by the same seller or script, which is exactly what sybil filters detect. A purchased wallet can be flagged and disqualified along with the whole cluster.",
          "Manufactured transaction history is also expensive and easy to detect: repeated tiny self-transfers, round-trip swaps and transfers between your own wallets have characteristic patterns. A genuine new wallet with genuine use is simpler, safer and more likely to pass review."
        ],
        code: {
          lines: [
            "# check eligibility before worrying about age:",
            "#   1. read the criteria: snapshot date? minimum balance? age rule?",
            "#   2. compare your wallet activity with the snapshot block/time",
            "#   3. confirm the wallet address you used is the one recorded",
            "#",
            "# red flags for 'aged wallet' purchases:",
            "#   - seller retains the seed phrase",
            "#   - bought wallets share a seller or script cluster",
            "#   - manufacture patterns: tiny self-transfers, round trips"
          ]
        }
      },
      {
        h: "What to do with a newer wallet",
        p: [
          "If the project has no age rule, use your wallet normally before the snapshot and keep records. If there is an age rule and your wallet is too new, you cannot change its creation date; the honest option is to use an older wallet you already control and genuinely use it on the protocol going forward. For future programs, using a consistent main wallet with real activity across time is the simplest way to satisfy almost any criterion.",
          "Watch out for scams that promise to 'make your wallet eligible' for a fee or that ask for your seed phrase to check your eligibility. Official eligibility checkers ask only for a public address or a signature; they never need your seed phrase or private key."
        ],
        ul: [
          "<b>Read the criteria.</b> Age only matters when a rule says so.",
          "<b>Snapshot is the line.</b> Qualifying activity must be before the snapshot date.",
          "<b>Don't buy aged wallets.</b> Seller clusters and risk of seed retention.",
          "<b>Use one real wallet over time.</b> Genuine history satisfies most rules."
        ],
        warn: "Never enter your seed phrase or private key into an 'airdrop eligibility checker'. A legitimate checker needs only your public address or a signature that does not move assets; anything else is a drain attempt."
      }
    ],
    faq: [
      {
        q: "Does wallet age affect airdrop eligibility?",
        a: "Only when the project publishes an age requirement. Many programs snapshot activity before a date without any age rule, while some add a minimum wallet age or history to make snapshot farming harder."
      },
      {
        q: "Is there a minimum transaction count for airdrops?",
        a: "Only if the criteria state one. Some programs set thresholds such as a minimum number of transactions or months of activity; others score net value, volume or time-weighted balances instead."
      },
      {
        q: "Should I buy an aged wallet for airdrop farming?",
        a: "No. The seller may keep the seed phrase, and bought wallets are often clustered by the seller or script — exactly the pattern sybil filters look for. Genuine use of a wallet you control is safer."
      },
      {
        q: "My wallet is new — can I still qualify?",
        a: "If there is no age rule, yes: use it genuinely before the snapshot date. If the program requires older wallets, that wallet cannot qualify; use an older wallet you already control for the activity."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-points-program-how-works.html",
        t: "How points programs work",
        d: "How activity is scored before a token launch."
      },
      {
        h: "/qa/crypto-airdrop-fresh-wallet-cex-withdrawal-sybil.html",
        t: "Fresh wallet from an exchange",
        d: "Why a new exchange-funded wallet is normal on its own."
      },
      {
        h: "/qa/solana-account-does-not-exist-new-wallet.html",
        t: "New Solana wallet on-chain",
        d: "What a fresh wallet looks like before its first transaction."
      }
    ]
  },
  {
    slug: "crypto-airdrop-claim-window-deadline-unclaimed",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Claiming",
    question: "What happens if I miss an airdrop claim deadline?",
    shortQ: "In most airdrops the claim window is fixed — often 90 to 180 days after launch — and unclaimed tokens after the deadline are returned to the project's treasury or burned according to the published terms. A few projects reopen claims or extend the window for late claimants, but that is the exception; once the claim contract or backend closes, the allocation is usually gone for good.",
    title: "Missed Airdrop Claim Deadline: What Happens | AutoCat",
    desc: "Unclaimed airdrop tokens usually return to the treasury or are burned when the claim window closes. How claim deadlines work and what to check if you missed one.",
    keywords: "airdrop claim deadline, missed airdrop claim, unclaimed airdrop tokens, airdrop claim window, claim expired airdrop, airdrop deadline extension",
    lede: "An airdrop allocation is a promise with an expiry date. Projects publish a claim window — often around three to six months after the token launch — and a claim contract or a front-end that checks your Merkle proof or off-chain allocation. When the window closes, the claim mechanism stops accepting claims and the unclaimed tokens follow the rules in the project's terms: typically they move to the treasury, to future rewards, or are burned. Missing the window is one of the most common ways people lose an allocation they were entitled to.",
    short: [
      {
        b: "Claim windows are published and finite.",
        t: "The claim page and docs state the start and end dates; on-chain Merkle claim contracts often carry an expiry in the contract or simply get disabled once the project closes the window."
      },
      {
        b: "Unclaimed tokens go to the treasury or are burned.",
        t: "Most terms say unclaimed allocations return to the DAO treasury, future emissions or are burned after the deadline; the tokens are not usually left claimable indefinitely."
      },
      {
        b: "Extensions are rare, not guaranteed.",
        t: "Some projects extend or reopen a window after complaints, especially if a claim site had problems, but no terms promise this. Check official announcements before assuming it is too late."
      }
    ],
    blocks: [
      {
        h: "How a claim window is enforced",
        p: [
          "There are two common designs. In a Merkle airdrop, a claim contract stores a Merkle root and accepts a proof from the claimant; the contract may have an expiry parameter or the project may pause it after the deadline. In an off-chain or front-end-gated airdrop, a claim site checks your address against a database and submits a transaction for you. In both cases the claim needs a transaction from the eligible wallet before the cutoff.",
          "The window dates are published with the airdrop announcement and usually repeated on the claim page. Because the window is often tied to the contract's rules and not to a server that keeps checking, waiting until the last minute has risks: network congestion, RPC issues, a claim site outage, or simply forgetting. Claim early if you are eligible."
        ],
        table: {
          head: [
            "Design",
            "How claim works",
            "What happens at deadline"
          ],
          rows: [
            [
              "Merkle claim contract",
              "Submit proof to the contract; tokens transfer to your wallet",
              "Contract closed or expiry reached; claim no longer accepted"
            ],
            [
              "Front-end claim (off-chain list)",
              "Connect wallet, site checks list, sends claim transaction",
              "Site disables claims; list remains off-chain"
            ],
            [
              "Direct distribution",
              "Tokens sent automatically, no claim needed",
              "No deadline; tokens are in your wallet"
            ],
            [
              "Treasury recovery of unclaimed tokens",
              "Project acts per published terms",
              "Tokens return to treasury, future rewards or burned"
            ]
          ]
        }
      },
      {
        h: "What to do if you missed the deadline",
        p: [
          "First check the project's official documentation and announcements for any extension, reopening or late-claim process. Some projects have run a second window or allowed late claims with a reduced amount after a claim site problem. Second, confirm that you were actually eligible before the snapshot — a missed claim and a non-eligible wallet feel the same but are different problems. Third, be cautious of anyone offering to 'recover' an unclaimed airdrop for a fee or by asking for your seed phrase: those are scams targeting people who missed deadlines.",
          "Keep the eligible wallet and its key safe even after the deadline. If a project reopens claims or distributes leftover tokens to holders, the tokens go to that address. Do not move the wallet's assets away or sell the key just because the claim page says the window is closed."
        ],
        code: {
          lines: [
            "# before the deadline:",
            "#   - claim as soon as you are eligible",
            "#   - verify the official claim URL from the project's docs/X",
            "#   - use a hardware wallet; never enter a seed phrase",
            "#",
            "# after the deadline:",
            "#   - check official announcements for extension/reopening",
            "#   - verify eligibility via official docs (not third-party 'recovery')",
            "#   - keep the eligible wallet and key; do not pay recovery fees"
          ]
        }
      },
      {
        h: "How to avoid missing the window",
        p: [
          "When an airdrop is announced, put the deadline in a calendar with a reminder a week before and again on the last day. Check the claim page from the official source and confirm that the claim transaction succeeded in a block explorer — a 'submitted' message is not a confirmation. Keep the eligible wallet's gas funded so a claim does not fail on the last day because there is no ETH or SOL for fees.",
          "If you hold the wallet in a hardware wallet or a smart-contract wallet, confirm the claim site supports that wallet type before the deadline. Claim transactions from smart accounts or multisigs can behave differently and need enough time to sort out."
        ],
        ul: [
          "<b>Claim early.</b> Last-day congestion and site outages happen.",
          "<b>Verify the official URL.</b> Phishing pages mimic claim sites, especially near deadlines.",
          "<b>Confirm on-chain.</b> Check the transaction in a block explorer after claiming.",
          "<b>Keep the wallet funded.</b> A claim needs gas in the chain's native token."
        ],
        warn: "Anyone who contacts you after a deadline offering to recover an unclaimed airdrop for a fee, or asking for your seed phrase to 'verify eligibility', is running a scam. Official projects communicate through their own channels and never need your seed phrase."
      }
    ],
    faq: [
      {
        q: "What happens to unclaimed airdrop tokens after the deadline?",
        a: "Most projects return unclaimed allocations to the treasury, future rewards or burn them, according to the published terms. The claim mechanism stops accepting claims after the window closes."
      },
      {
        q: "Can I claim an airdrop after the deadline?",
        a: "Only if the project reopens or extends the claim window, which is rare and announced officially. Check the project's official channels and docs before assuming it is impossible — and ignore anyone offering a paid recovery."
      },
      {
        q: "How long is an airdrop claim window?",
        a: "Often around 90 to 180 days after the token launch, but it varies by project and is stated on the claim page and docs. Some airdrops are distributed automatically with no claim window at all."
      },
      {
        q: "Is it safe to wait until the last day to claim?",
        a: "Risky. Network congestion, claim site outages, unsupported wallet types or missing gas can prevent a last-minute claim. Claim as soon as you are eligible and confirm the transaction on-chain."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-merkle-tree-proof-mechanism.html",
        t: "How Merkle claims work",
        d: "Why a claim needs a proof and a transaction from the eligible wallet."
      },
      {
        h: "/qa/crypto-airdrop-claim-says-not-eligible-but-listed.html",
        t: "Not eligible despite being listed",
        d: "Why an eligible wallet can fail to claim before the deadline."
      },
      {
        h: "/qa/solana-airdrop-claim-failed.html",
        t: "Solana airdrop claim failed",
        d: "Common reasons a Solana claim transaction fails."
      }
    ]
  },
  {
    slug: "crypto-airdrop-merkle-tree-proof-mechanism",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Mechanics",
    question: "How does a Merkle-tree airdrop let me claim without a list on-chain?",
    shortQ: "The project builds a Merkle tree from leaves — usually index + wallet address + amount — and stores only the 32-byte Merkle root in the claim contract. To claim, you submit your leaf's data and the sibling hashes along the path (the Merkle proof); the contract hashes them, checks the result equals the stored root, and marks your index as claimed so the same allocation cannot be claimed twice.",
    title: "Merkle Tree Airdrops: How the Proof Works | AutoCat",
    desc: "A Merkle airdrop stores one root hash on-chain and lets each wallet prove its allocation with a short proof. How leaves, roots, indices and double-claim guards work.",
    keywords: "merkle airdrop, merkle tree proof, merkle root airdrop, airdrop claim proof, merkle distributor, how merkle airdrop works, double claim index",
    lede: "Putting hundreds of thousands of recipient addresses and amounts on-chain would be expensive. A Merkle airdrop instead commits to the whole list with one hash: the Merkle root. Each recipient's allocation becomes a leaf in a tree of hashes, and the path from that leaf to the root is the proof. The claim contract stores the root and verifies proofs, so it can honour a list of any size for the cost of a single hash.",
    short: [
      {
        b: "One root commits to the whole list.",
        t: "The project hashes each allocation into a leaf, pairs leaves into a binary tree, and stores only the final root hash in the claim contract; the list itself stays off-chain."
      },
      {
        b: "A proof shows your leaf belongs to the root.",
        t: "You submit your address, amount and a short array of sibling hashes; the contract recomputes the path and accepts if the final hash equals the stored root."
      },
      {
        b: "Indices prevent double claims.",
        t: "Each leaf includes an index (and often a bitmap in the contract marks it claimed), so the same allocation cannot be claimed twice even if the proof is reused."
      }
    ],
    blocks: [
      {
        h: "From list to root to claim",
        p: [
          "A common leaf format is keccak256(abi.encode(index, account, amount)) — the index makes each leaf unique even if two recipients have the same amount, and the account binds the allocation to the wallet. Leaves are hashed together in pairs (often sorted before hashing so the tree is order-independent) up the tree until one root remains. The project writes the root into the claim contract and publishes the full list and proofs on a website or IPFS.",
          "When you claim, the site gives your account, amount, index and the Merkle proof (the sibling hashes along the path). The contract recomputes: hash your leaf, combine it with the first proof element, hash the result, combine with the next element, and so on; if the final value equals the root and the index has not been claimed, it records the claim in a bitmap or claimed mapping and transfers the tokens. Some designs add a vesting schedule where claimed tokens go to a vesting contract and unlock over time."
        ],
        table: {
          head: [
            "Component",
            "What it is",
            "Where it lives"
          ],
          rows: [
            [
              "Leaf",
              "Hash of index, account and amount (and sometimes other fields)",
              "Computed from the published list"
            ],
            [
              "Merkle tree",
              "Binary tree of hashes over all leaves",
              "Off-chain, reproducible from the list"
            ],
            [
              "Merkle root",
              "32-byte hash at the top of the tree",
              "Stored in the claim contract"
            ],
            [
              "Merkle proof",
              "Sibling hashes along the path from leaf to root",
              "Published for each address on the claim site"
            ],
            [
              "Claimed bitmap / mapping",
              "Marks indices already claimed",
              "Claim contract storage"
            ]
          ]
        }
      },
      {
        h: "Why a claim can fail even with a proof",
        p: [
          "A proof can fail verification if the leaf data does not exactly match what the project hashed: a different leaf encoding (for example a different hash of the tuple), a changed amount or index, or a different contract version. If the project updated the list (removed sybil wallets, added late eligible users) and stored a new root, the old proofs stop matching. Connecting a different wallet than the one the allocation is bound to also fails, because the account is part of the leaf.",
          "On top of proof verification, the contract checks the index is not already claimed and that the claim is within any time window or vesting schedule. A wallet that is listed can still see 'not eligible' on the front end if the site reads a different snapshot, the wrong chain, or an old API. Checking the contract directly or the block explorer's read functions settles whether the proof or the front end is the problem."
        ],
        code: {
          lines: [
            "# simplified Merkle airdrop:",
            "leaf_i = keccak256(encode(leaf_index, account, amount))",
            "node = keccak256(sorted_concat(left, right))  # repeatedly",
            "root = top node, stored in the claim contract",
            "",
            "# claim(leaf_index, account, amount, merkle_proof):",
            "#   1. require merkle_root stored == recomputed root",
            "#   2. require not claimed[leaf_index]",
            "#   3. claimed[leaf_index] = true",
            "#   4. transfer tokens (or vest)",
            "",
            "# check on chain: read the contract's root, claimed(index),",
            "# and the published list entry for your address."
          ]
        }
      },
      {
        h: "Other use cases and variants",
        p: [
          "Merkle trees appear in many airdrops, including UNI-style claim contracts and newer Merkle Distributor implementations with cumulative amounts so holders can claim multiple rounds. Some projects use a Merkle tree for allowlists (mint passes, token-gated sales) rather than token distributions. The mechanics are the same: a root commits to a set, and a short proof shows membership without revealing the whole set on-chain.",
          "Because the list and proofs are published by the project, a claim site is only a convenience — the contract itself is the authority. If a claim site is down or looks suspicious, the data (list, proofs, contract address, root) can be checked on the block explorer and a claim sent directly. Always confirm the contract address from the project's official docs before interacting with it."
        ],
        ul: [
          "<b>Root on-chain, list off-chain.</b> The contract stores one hash and verifies proofs.",
          "<b>Your leaf binds your address and amount.</b> Connect the exact eligible wallet.",
          "<b>One claim per index.</b> Double claims are blocked by a bitmap or mapping.",
          "<b>Verify contract and root.</b> Confirm the address from the project's docs, not a search ad."
        ],
        warn: "A claim site that asks for a signature over assets, a seed phrase, or an approval of an unrelated token is not a Merkle claim. Real Merkle claims submit a proof and receive tokens; they never need access to your wallet beyond connecting it."
      }
    ],
    faq: [
      {
        q: "How does a Merkle tree airdrop work?",
        a: "Each allocation becomes a leaf in a hash tree; only the root is stored in the claim contract. To claim, you submit your leaf data and a proof of sibling hashes; the contract verifies the path to the root and marks the index claimed before transferring tokens."
      },
      {
        q: "What is a Merkle proof in an airdrop?",
        a: "A short list of sibling hashes that lets the contract recompute your path to the stored Merkle root. If the recomputed root matches and your index is unclaimed, the claim succeeds."
      },
      {
        q: "Why does my Merkle claim fail with a valid-looking proof?",
        a: "The leaf data may not match exactly (encoding, amount, index, wallet), the project may have updated the root, the index may already be claimed, or the claim window may have closed. Check the contract's root and claimed mapping directly."
      },
      {
        q: "Can the same wallet claim a Merkle airdrop twice?",
        a: "No. The claim contract marks the leaf index as claimed (a bitmap or mapping) so the same allocation cannot be claimed again, even with the same proof."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-claim-window-deadline-unclaimed.html",
        t: "Missing the claim deadline",
        d: "What happens to unclaimed allocations after the window closes."
      },
      {
        h: "/qa/crypto-airdrop-claim-says-not-eligible-but-listed.html",
        t: "Listed but not eligible",
        d: "Why a listed wallet fails the claim check on the front end."
      },
      {
        h: "/qa/solana-airdrop-claim-failed.html",
        t: "Solana airdrop claim failed",
        d: "Common reasons a claim transaction fails on Solana."
      }
    ]
  },

  {
    slug: "crypto-airdrop-claim-says-not-eligible-but-listed",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Claiming",
    question: "Why does an airdrop say my wallet is not eligible when my address is on the list?",
    shortQ: "Being on the published list and passing the claim check are two different things: the front end may be reading a different snapshot or chain, the list may have been updated with a new Merkle root after sybil filtering, the allocation may be bound to a different wallet or vesting contract, or your address may be on a watch list for blocked regions. Check the contract's stored root and claimed mapping directly instead of trusting the page.",
    title: "Airdrop Says Not Eligible Despite Being on the List | AutoCat",
    desc: "Why a listed wallet still sees not eligible: updated Merkle roots, wrong chain or wallet, snapshot mismatch, vesting, sybil removals or region blocks. How to check on-chain.",
    keywords: "airdrop not eligible even though listed, airdrop address on list but not eligible, merkle root updated airdrop, airdrop claim check failed, airdrop eligibility checker wrong",
    lede: "A wallet appearing on an airdrop spreadsheet and the claim contract accepting its transaction are separate facts. The spreadsheet is a snapshot published at one moment by the project's front end; the claim contract is the authority. Between the two, the project may have replaced the list, filtered wallets, switched chains, or bound the allocation to a specific wallet type. A mismatch is frustrating but usually has a concrete cause that can be checked.",
    short: [
      {
        b: "The list may have been updated.",
        t: "Projects often publish a preliminary list, then replace the Merkle root after sybil filtering, appeal corrections or late additions; a proof from the old list no longer matches the contract's new root."
      },
      {
        b: "The wallet, chain or record may differ.",
        t: "The allocation is bound to a specific address on a specific chain; connecting a different wallet, a smart-contract wallet or a different network makes the check fail even if your address appears on a spreadsheet."
      },
      {
        b: "Vesting and region rules can block claims.",
        t: "Some allocations need a vesting setup or are restricted to certain jurisdictions; the front end may show ineligible for a wallet in a blocked region or one that has already claimed a partial allocation."
      }
    ],
    blocks: [
      {
        h: "Where the mismatch comes from",
        p: [
          "An airdrop list is usually generated from a snapshot and published before the claim contract goes live. In the days between, the project may remove sybil clusters, add users missed by an RPC indexer, or fix recording errors. Each change requires a new Merkle tree and a new root in the contract. The website may show an old CSV for a while; the contract only recognises proofs matching its current root.",
          "Wallet binding is another cause. If the allocation is recorded for a wallet address, connecting a different address — even another wallet you own — fails. On EVM chains a smart-contract wallet (Safe, ERC-4337 account) has a contract address that may not be the address the snapshot recorded, and claiming through a wallet that has since been migrated or recovered can fail. On Solana, the wallet address must match the recorded pubkey and the claim may need the associated token account or rent-exempt SOL."
        ],
        table: {
          head: [
            "Symptom",
            "Likely cause",
            "How to check"
          ],
          rows: [
            [
              "List shows your address, claim page says not eligible",
              "Front end reading an old snapshot or new root not yet reflected",
              "Read the contract's root and query the list/proof from the contract's official source"
            ],
            [
              "Proof fails verification",
              "Project updated the list after sybil filtering or corrections",
              "Check the claim site's latest list and the contract's current root"
            ],
            [
              "Wrong wallet connected",
              "Allocation bound to a specific address or chain",
              "Connect the exact eligible wallet on the right network"
            ],
            [
              "Already claimed",
              "Partial or previous claim recorded on-chain",
              "Read claimed(index) or the claimed bitmap on the contract"
            ],
            [
              "Region or jurisdiction block",
              "Project restricts certain countries",
              "Read the terms; VPN workarounds can invalidate the claim and violate terms"
            ],
            [
              "Vesting not initialised",
              "Claim requires setting up a vesting schedule first",
              "Read the claim flow instructions"
            ]
          ]
        }
      },
      {
        h: "Checking the claim contract directly",
        p: [
          "Copy the claim contract address from the project's official documentation, not from a search engine or a DM. On the block explorer open the contract's read functions: look for the stored Merkle root, the claimed function or mapping and any expiry or paused flag. Compare the root with the one published with the latest list. If they match and your index is unclaimed, the problem is on the front end or the wallet connection; if the root differs, you need the updated proof.",
          "For a Merkle claim, the proof and the leaf data (index, account, amount) come from the project's published list. Compare the account and amount with the contract's expected encoding; some projects use different leaf formats across versions. On Solana, check the claim program ID and the allocation account, and make sure the wallet has enough SOL for the claim transaction."
        ],
        code: {
          lines: [
            "# EVM Merkle claim checks:",
            "#   root = contract.merkleRoot()  -> compare with published root",
            "#   claimed = contract.isClaimed(index)  (or a bitmap)",
            "#   claim(index, account, amount, proof) -> reverts if proof invalid",
            "",
            "# verify your proof yourself:",
            "#   leaf = keccak256(abi.encode(index, account, amount))",
            "#   recompute root from leaf + proof (sorted pair hashing)",
            "#   if recomputed root != contract root -> your proof is stale",
            "",
            "# always copy the contract address from official docs"
          ]
        }
      },
      {
        h: "What to do next",
        p: [
          "First compare the contract's root with the published list and check that you are connecting the correct wallet on the correct chain. Second, look at the project's official announcements for a list update, a re-snapshot, or an appeal window; many projects publish a revised list with a new claim date after filtering. Third, if the claim site has a cache problem, try again later or use the direct on-chain claim with the updated proof.",
          "Do not fall for sites or DMs offering to 'fix' your eligibility for a fee or asking for your seed phrase. If the official project says your wallet is not eligible after filtering, only the project's own appeal process can change that. Keep evidence of your activity (transactions, positions, previous claims) in case an appeal is offered."
        ],
        ul: [
          "<b>Contract root is the authority.</b> Compare it with the list you are using.",
          "<b>Use the exact wallet and chain.</b> Binding is by address and network.",
          "<b>Look for a revised list.</b> A new root needs a new proof.",
          "<b>Ignore paid 'fixers'.</b> Only the project's official appeal can change eligibility."
        ],
        warn: "Search ads and DM links to 'airdrop claim' sites are a common phishing route. Always reach the claim page from the project's official docs or verified account, and never enter a seed phrase or sign an asset transfer to claim."
      }
    ],
    faq: [
      {
        q: "Why does the airdrop say not eligible when my address is on the list?",
        a: "The published list and the claim contract can differ: the project may have updated the Merkle root after sybil filtering or corrections, the front end may be reading an old snapshot, you may be connected with a different wallet or chain, or the allocation may already be claimed."
      },
      {
        q: "What does it mean if my Merkle proof fails?",
        a: "The proof does not match the root stored in the claim contract. The usual cause is that the list was updated after the proof was generated; get the latest proof from the project's official claim page or check the contract's current root."
      },
      {
        q: "Can I claim from a different wallet I own?",
        a: "Usually no. The allocation is bound to the recorded address and chain; connecting a different wallet fails the check even if you own both. Use the exact eligible wallet on the correct network."
      },
      {
        q: "The project says my wallet was filtered — what now?",
        a: "Only the project's official appeal or verification process can change that. Gather evidence of genuine activity and follow its instructions. Ignore anyone offering paid eligibility fixes."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-merkle-tree-proof-mechanism.html",
        t: "How Merkle claims work",
        d: "How the root, proof and index check produce the eligible/not eligible result."
      },
      {
        h: "/qa/crypto-airdrop-claim-window-deadline-unclaimed.html",
        t: "Claim window and deadline",
        d: "What happens if the claim window closed before you resolved the issue."
      },
      {
        h: "/qa/solana-airdrop-claim-failed.html",
        t: "Solana airdrop claim failed",
        d: "Common reasons a Solana claim transaction fails."
      }
    ]
  },
  {
    slug: "crypto-airdrop-tax-how-taxed",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Tax",
    question: "How are crypto airdrops taxed?",
    shortQ: "It depends on your country, but the common pattern is two steps: the airdrop tokens are treated as ordinary income at their fair market value when you receive them (creating a cost basis equal to that value), and a later sale produces a capital gain or loss against that basis. Rates, thresholds and whether airdrops are income at receipt differ by jurisdiction, so keep records of the date, amount and value at receipt.",
    title: "How Are Crypto Airdrops Taxed? | AutoCat",
    desc: "Airdrops are commonly taxed as ordinary income at fair market value when received, then as capital gains on sale. Record dates, amounts and values by jurisdiction.",
    keywords: "crypto airdrop tax, how are airdrops taxed, airdrop ordinary income, airdrop cost basis, crypto tax korea airdrop, airdrop fmv tax",
    lede: "Tax rules for airdrops vary by country and are still changing. The most common framework treats the receipt of an airdrop as ordinary income equal to the fair market value of the tokens at the time you gain control over them, giving you a cost basis equal to that value; when you later sell, the difference between the sale price and that basis is a capital gain or loss. Some jurisdictions treat certain airdrops differently — as capital assets at receipt, as gifts, or not taxed until sale — so the general pattern is a starting point, not advice for your situation.",
    short: [
      {
        b: "Receipt is often ordinary income.",
        t: "In the United States, for example, airdrops are generally treated as ordinary income at fair market value when you receive them and can control them; that value becomes your cost basis."
      },
      {
        b: "Sale produces capital gain or loss.",
        t: "When you sell or swap the tokens, the difference between the sale proceeds and the cost basis is a capital gain or loss, with the holding period running from receipt."
      },
      {
        b: "Rules differ by country and keep changing.",
        t: "Korea's virtual asset taxation has been delayed and amended repeatedly, and other countries vary from no tax to full income treatment; confirm the current law with a local tax professional."
      }
    ],
    blocks: [
      {
        h: "The two-step pattern most commonly applied",
        p: [
          "In the US framework, an airdrop of tokens is generally ordinary income at the fair market value at the moment you gain control over the tokens, reported on your tax return for the year of receipt. That fair market value becomes the cost basis. When you later sell, swap or spend the tokens, you compute capital gain or loss = proceeds − basis, and the holding period starts the day after receipt for long-term/short-term treatment. Rewards that are staking or interest-style may be treated as ordinary income when received or earned.",
          "In Korea, the taxation of virtual assets has been postponed several times, and airdrop receipt has been discussed as other income (기타소득) under the virtual asset rules while capital gains taxation has been scheduled for a later year. Because the rules and effective dates have changed repeatedly, check the law in effect for the tax year and consult a Korean tax adviser before filing. Other countries range from treating airdrops as ordinary income to taxing only on disposal, or not taxing them at all."
        ],
        table: {
          head: [
            "Event",
            "Common tax treatment",
            "Record to keep"
          ],
          rows: [
            [
              "Receiving the airdrop",
              "Ordinary income at fair market value when control is received",
              "Date, token amount, price at receipt and exchange rate"
            ],
            [
              "Cost basis",
              "Equals the fair market value reported at receipt",
              "The same value and its source"
            ],
            [
              "Selling or swapping",
              "Capital gain or loss = proceeds − cost basis",
              "Sale date, amount, price, fees"
            ],
            [
              "Holding period",
              "Starts at receipt",
              "Receipt date and sale date"
            ],
            [
              "Staking / farming rewards",
              "Usually income when earned; check local rules",
              "Reward dates and amounts"
            ]
          ]
        }
      },
      {
        h: "Valuing the airdrop at receipt",
        p: [
          "Fair market value at receipt is usually taken from a reputable exchange price for that moment — often the opening or daily volume-weighted average price on the day the tokens became transferable. If the token was not yet trading at the snapshot date, the first tradable date may be used; document the source you used and be consistent. For multiple wallets and claim dates, each receipt is a separate income event with its own value.",
          "Record quantities in full token units and prices in your local currency, including the exchange rate on the date. For a claim with vesting, the taxable event is commonly when tokens are received or become available to you, not when they are claimed in a contract you cannot yet withdraw — but the exact timing depends on the rules. A spreadsheet or portfolio tracker export is much easier to defend than screenshots."
        ],
        code: {
          lines: [
            "# records to keep per airdrop receipt:",
            "#   date/time of receipt (UTC + local)",
            "#   wallet address and token contract/mint",
            "#   quantity of tokens",
            "#   fair market value per token in local currency",
            "#   source of the price (exchange, date, time)",
            "#   tx hash / claim proof reference",
            "",
            "# on sale:",
            "#   proceeds = quantity sold * price - fees",
            "#   gain/loss = proceeds - (quantity * cost basis per token)"
          ]
        }
      },
      {
        h: "Common mistakes and planning notes",
        p: [
          "The most common mistake is treating an airdrop as tax-free until sold. If the receipt is income, the tax is due for the year of receipt even if you have not sold — and if the token's price later collapses, the loss is a capital loss on sale that may be subject to limits. Another mistake is forgetting the cost basis: without recording the value at receipt, you may pay tax twice on the same gain.",
          "Keep records per wallet, per claim and per sale, and reconcile them with on-chain history rather than relying on a single exchange's export. If you farm across chains, gather transaction hashes and prices from the relevant block explorers. When in doubt, consult a tax professional in your jurisdiction — this page explains the common pattern, not the rules that apply to your specific year and country."
        ],
        ul: [
          "<b>Receipt and sale are separate events.</b> Income at receipt, capital gain or loss on sale.",
          "<b>Record value at receipt.</b> That becomes your cost basis and avoids double taxation.",
          "<b>Jurisdiction matters.</b> Korea's rules have been delayed and amended; check the current law.",
          "<b>Document sources.</b> Keep the price source and exchange rate for each receipt."
        ],
        warn: "This is general information, not tax advice. Tax treatment of airdrops depends on your country, tax year and personal situation, and rules have changed repeatedly. Confirm with a qualified tax professional before filing."
      }
    ],
    faq: [
      {
        q: "Are crypto airdrops taxable when I receive them?",
        a: "In many jurisdictions, including the US framework, airdrops are generally ordinary income at fair market value when you receive control of the tokens. Some countries treat them differently or tax only on sale, so check your local rules."
      },
      {
        q: "What is the cost basis of an airdropped token?",
        a: "Under the ordinary-income-at-receipt approach, the cost basis equals the fair market value you reported as income at receipt. When you sell, capital gain or loss is the sale proceeds minus that basis."
      },
      {
        q: "How are crypto airdrops taxed in Korea?",
        a: "Korean virtual asset taxation has been delayed and amended several times, and airdrop receipt has been discussed as other income under the virtual asset rules. Check the law in effect for the tax year and consult a Korean tax adviser."
      },
      {
        q: "What records should I keep for airdrop taxes?",
        a: "For each receipt: date, wallet address, token and quantity, fair market value in local currency with the price source, and transaction hash. For each sale: date, quantity, price, fees and the cost basis used."
      }
    ],
    links: [
      {
        h: "/qa/crypto-crypto-tax-fifo-cost-basis-error.html",
        t: "FIFO cost basis errors",
        d: "How cost basis is matched to lots when you sell."
      },
      {
        h: "/qa/crypto-koinly-api-sync-missing-tx.html",
        t: "Missing transactions in tax software",
        d: "Why API sync can miss airdrops and on-chain claims."
      },
      {
        h: "/qa/crypto-airdrop-points-program-how-works.html",
        t: "How points become tokens",
        d: "When a points ledger converts into a taxable token receipt."
      }
    ]
  },
  {
    slug: "crypto-airdrop-official-contract-check-fake-site",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Safety",
    question: "How do I verify that an airdrop claim site is the official one?",
    shortQ: "Reach the claim page only from the project's official documentation or verified social account, then verify the contract address and chain against those docs before connecting a wallet. Check the domain letter by letter, treat search ads and DM links as hostile, and remember that a real claim needs only a wallet connection and a claim transaction — never a seed phrase or an approval of an unrelated asset.",
    title: "How to Verify an Airdrop Claim Site Is Official | AutoCat",
    desc: "Verify an airdrop claim site by starting from official docs, checking the contract address and domain, and knowing what a real claim never asks for.",
    keywords: "verify airdrop claim site, fake airdrop claim site, official airdrop contract address, airdrop phishing, how to check airdrop legitimacy, fake airdrop scam",
    lede: "Airdrop season is phishing season. Scammers copy the project's branding, buy lookalike domains, place search ads and spam DMs with links to fake claim pages. The real claim page is one of hundreds of lookalikes; the difference is usually a single character in a domain or contract address. Verifying the official source before connecting a wallet is the single most effective protection, and it takes less than a minute.",
    short: [
      {
        b: "Start from the official source.",
        t: "Open the project's official website, documentation or verified X account and follow the link to the claim page from there — do not use search results, ads, DMs or links from a Telegram group."
      },
      {
        b: "Check the contract address and chain.",
        t: "Compare the claim contract or token mint address with the one in the project's docs, and confirm the network matches; scammers deploy lookalike contracts on the same chain and fake sites on lookalike domains."
      },
      {
        b: "Know what a real claim never does.",
        t: "A legitimate claim asks you to connect a wallet and submit a claim transaction. It never asks for your seed phrase or private key, and it does not ask you to approve an unrelated token or sign a transfer of your assets."
      }
    ],
    blocks: [
      {
        h: "A verification checklist before you connect",
        p: [
          "First, get the claim URL from the project's own channels: the official website, docs, blog or verified X account. Type the domain yourself or use a bookmark you created from the official source. Search engines often show paid ads above the real result, and scammers buy domains that differ by one character, a hyphen, or a different top-level domain (.xyz, .io, .app). Check the padlock and the exact domain, not just the page design.",
          "Second, verify the contract. The project's docs should list the claim contract address (EVM) or claim program and token mint (Solana). Open that address on a block explorer and check that the contract's root or allocation matches what the claim page is using. A lookalike site will point your wallet at a different contract that drains funds when you approve or sign. If the docs do not list an address, treat the claim as unverified until the project publishes one."
        ],
        table: {
          head: [
            "Check",
            "Official claim",
            "Red flag"
          ],
          rows: [
            [
              "Source of the link",
              "Official website, docs, verified X account",
              "Search ad, DM, Telegram message, comment reply"
            ],
            [
              "Domain",
              "Exact official domain",
              "Lookalike with one changed character, hyphen or odd TLD"
            ],
            [
              "Contract address",
              "Matches the address in official docs",
              "New or unknown contract, or different from docs"
            ],
            [
              "Wallet request",
              "Connect + claim transaction",
              "Seed phrase, private key, approval of unrelated token, blind signature"
            ],
            [
              "Urgency",
              "Normal claim window",
              "Countdown timer, 'claim in the next 10 minutes' pressure"
            ]
          ]
        }
      },
      {
        h: "What a malicious claim page does",
        p: [
          "A phishing claim page typically asks you to connect your wallet, then presents a transaction or signature that is not what it appears. It might be an approval for a token you hold (permitting the attacker to transfer it), a Permit2 or EIP-2612 signature, a transfer of your ETH or SOL, or a 'claim' that actually calls a contract function draining your wallet. Some pages ask for a seed phrase directly under the pretext of verifying eligibility or restoring a wallet.",
          "Because the transaction is what matters, read it in your wallet before signing. A real claim transaction interacts with the known claim contract, transfers nothing from you except maybe a small gas fee, and does not ask for an approval of your other tokens. If the wallet popup shows a different contract or an approval, cancel and re-check the source."
        ],
        code: {
          lines: [
            "# before signing an airdrop claim:",
            "#   1. URL: typed from official docs/X; exact domain",
            "#   2. contract address: matches official docs (explorer check)",
            "#   3. wallet popup: 'Claim' / transfer of airdrop token to you",
            "#      - no seed phrase, no approval of unrelated tokens",
            "#      - no 'permit' for assets you did not intend",
            "#      - gas cost small",
            "#   4. if anything differs -> cancel",
            "",
            "# after a suspicious approval: revoke it (e.g. revoke.cash) and",
            "# move funds from the wallet if a seed phrase was entered."
          ]
        }
      },
      {
        h: "If you think you interacted with a fake site",
        p: [
          "If you only connected and rejected the prompt, no funds moved; disconnect the site in your wallet's connected apps and check your approvals. If you approved a token or signed a permit, revoke the allowance immediately with a reputable revocation tool and move any remaining valuable assets to a new wallet. If you entered a seed phrase, treat the wallet as compromised: create a new wallet with a fresh phrase and move the assets before the attacker drains them.",
          "Report the fake domain to the project's official channels so other users are warned, and to the hosting provider or search engine if possible. Remember that attackers monitor wallets and act quickly once a seed phrase or unlimited approval is exposed — speed matters."
        ],
        ul: [
          "<b>Official source only.</b> Docs, website or verified account — never a search ad or DM.",
          "<b>Check the exact domain and contract.</b> One character or a different contract is enough for theft.",
          "<b>Read the wallet prompt.</b> A claim never needs a seed phrase or an unrelated approval.",
          "<b>Revoke and move fast.</b> If you signed something bad, revoke and move funds to a new wallet."
        ],
        warn: "A site can show the project's real logo, real claim information and a valid-looking chat before asking for one malicious signature. Design proves nothing; the domain, contract address and the transaction you are asked to sign are what matter."
      }
    ],
    faq: [
      {
        q: "How can I tell if an airdrop claim site is real?",
        a: "Open it from the project's official docs or verified account, check the exact domain letter by letter, and compare the contract address with the one the project publishes. If the page is reached from a search ad or DM, treat it as suspicious."
      },
      {
        q: "What does a legitimate airdrop claim ask for?",
        a: "A wallet connection and a claim transaction that sends you your allocation. It never asks for your seed phrase or private key, never asks you to approve an unrelated token, and never requires you to send funds to claim."
      },
      {
        q: "I approved a token on a fake airdrop site — what do I do?",
        a: "Revoke the approval immediately using a revocation tool, move your valuable assets to a fresh wallet, disconnect the dApp and report the site. If you entered a seed phrase, consider the wallet compromised and move everything."
      },
      {
        q: "Why is a search ad for an airdrop dangerous?",
        a: "Scammers buy ads on the project's name that point to lookalike claim sites. The ad can appear above the official result. Type the official URL yourself or use a bookmark, and check the contract address before connecting."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-hardware-wallet-claim-safety.html",
        t: "Claiming with a hardware wallet",
        d: "How a hardware wallet makes a bad claim signature visible before it is signed."
      },
      {
        h: "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        t: "Fake airdrop NFT burn scam",
        d: "Why a burn-to-claim airdrop is almost always a drainer."
      },
      {
        h: "/qa/crypto-google-search-ad-fake-wallet-site.html",
        t: "Search ads to fake wallet sites",
        d: "How search ads lead users to fake wallet and claim pages."
      }
    ]
  },
  {
    slug: "crypto-airdrop-hardware-wallet-claim-safety",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Safety",
    question: "Can I claim an airdrop safely with a hardware wallet?",
    shortQ: "Yes, and it is the safer way if you verify the claim contract first. A hardware wallet keeps the private key offline and shows the transaction or signature on its own screen, so a phishing claim site cannot quietly send a different transaction — but it can still ask you to sign a bad one, so read the device display, confirm the contract address, and use clear signing where supported. Note that claiming from a hardware wallet may need blind signing enabled for some contracts.",
    title: "Claiming Airdrops with a Hardware Wallet | AutoCat",
    desc: "Hardware wallets make airdrop claims safer by showing the transaction on the device. How to verify the claim contract, read the device screen, and avoid blind signing risks.",
    keywords: "airdrop hardware wallet, claim airdrop ledger, claim airdrop trezor, hardware wallet claim safety, blind signing airdrop claim, seed phrase airdrop safe",
    lede: "A hardware wallet does not make an airdrop safe by itself, but it removes the most dangerous failure: a phishing site silently sending a transaction that drains your wallet. Because the private key stays on the device and the transaction must be confirmed on its screen, the attacker must trick you into approving something you can see. That turns the question from 'is my key safe?' into 'am I reading what I am signing?' — which is the right question for airdrop claims.",
    short: [
      {
        b: "The device shows what you sign.",
        t: "A hardware wallet displays the contract address, function and amount on its own screen, so a malicious claim site cannot substitute a hidden transaction without it appearing on the device."
      },
      {
        b: "The risk is signing a bad one.",
        t: "The site can still request an approval, a permit or a transfer that looks like a claim; read the device display carefully and compare the contract address with the project's official address before confirming."
      },
      {
        b: "Blind signing can hide details.",
        t: "Some claim contracts are not decoded by the hardware wallet's app, which requires enabling blind signing or contract data. That reveals less on the device — enable it only for a claim you verified, and turn it off afterwards."
      }
    ],
    blocks: [
      {
        h: "Why a hardware wallet helps with airdrops",
        p: [
          "Phishing claim sites usually drain wallets through the browser: the user connects a software wallet, the page sends a transaction or a permit signature, and the user clicks approve without reading. With a hardware wallet the browser only prepares the transaction; the device displays it and requires a physical confirmation button press. A contract address that is not the official claim contract shows up on the device screen, giving the user a chance to cancel.",
          "The hardware wallet also protects the seed phrase. A claim site has no way to read the key from the device; even if the website is malicious, the most it can do is propose transactions. The device's screen and buttons are the trust boundary, which is why reading them is the whole security model."
        ],
        table: {
          head: [
            "Threat",
            "Software wallet",
            "Hardware wallet"
          ],
          rows: [
            [
              "Phishing site prepares a hidden drain transaction",
              "User may approve it in the browser without seeing details",
              "Device screen shows the transaction; user must confirm physically"
            ],
            [
              "Malicious signature request (permit / setApprovalForAll)",
              "Can be signed in one click",
              "Shown on device; can be rejected"
            ],
            [
              "Seed phrase entered on a fake site",
              "Funds drained instantly",
              "Seed phrase never leaves the device"
            ],
            [
              "Blind signing required for an unrecognised contract",
              "Not applicable",
              "Enable only after verifying the contract; turn off afterwards"
            ]
          ]
        }
      },
      {
        h: "The claim procedure with a hardware wallet",
        p: [
          "Start from the official claim page and verify the contract address from the project's docs. Connect the hardware wallet through the wallet software (MetaMask, Rabby, Ledger Live, Phantom for Solana, etc.) and confirm that the address shown by the site matches the eligible wallet. When the claim transaction is prepared, read the device screen: the destination contract should be the official claim contract, the function should be a claim-like call and the value should be zero or a tiny amount.",
          "If the hardware wallet app does not recognise the contract's function, it may ask you to enable blind signing (Ledger's Ethereum app setting) or contract data (Trezor). Enabling it lets you sign without the device decoding the call details, which is riskier. Only enable it for a contract you have verified in the project's docs, confirm the claim, and turn the setting back off when done."
        ],
        code: {
          lines: [
            "# hardware wallet airdrop claim checklist:",
            "#   1. claim URL from official docs; check domain",
            "#   2. contract address on device == official docs address",
            "#   3. value = 0 (or tiny fee); no token approval in the prompt",
            "#   4. read the device screen before pressing confirm",
            "#   5. enable blind signing / contract data only if needed,",
            "#      for the verified contract, and disable it afterwards",
            "#   6. confirm the claim transaction on a block explorer"
          ]
        }
      },
      {
        h: "Solana and smart-contract wallet notes",
        p: [
          "On Solana, a hardware wallet used through Phantom or Solflare signs the transaction shown on the device; a claim often involves multiple instructions (claim plus token account creation) and the device displays them. Check that the program ID matches the official claim program. If rent-exempt SOL or an associated token account is needed, the wallet may ask you to approve creating the account as part of the claim.",
          "If your eligible wallet is a smart-contract wallet (Safe, ERC-4337 account), a hardware wallet is a signer for the smart account; the claim mechanics depend on the smart wallet's support for the claim contract. Some claim sites assume an EOA and fail with a smart wallet — verify before the claim deadline and keep the eligible address backed up."
        ],
        ul: [
          "<b>Read the device.</b> The hardware wallet screen is the real security boundary.",
          "<b>Verify the contract.</b> Compare the device's destination address with the official docs.",
          "<b>Blind signing off when done.</b> Enable only for the verified claim.",
          "<b>Confirm on a block explorer.</b> A device confirmation is not the same as a successful claim."
        ],
        warn: "A hardware wallet cannot stop you from signing a malicious transaction if you do not read the screen. A phishing claim site can request an approval or permit that looks like a claim; if the device shows something other than the verified claim contract or asks for an approval, cancel."
      }
    ],
    faq: [
      {
        q: "Is it safe to claim airdrops with a hardware wallet?",
        a: "Yes, it is safer than a software wallet because the transaction must be confirmed on the device and the private key stays offline. You still need to verify the claim contract and read what the device shows before confirming."
      },
      {
        q: "Why does my hardware wallet ask for blind signing on a claim?",
        a: "The wallet's app may not recognise the claim contract's function and cannot decode its parameters. Enabling blind signing lets you sign without the device showing details, so only enable it for a contract you verified in the project's official docs and turn it off afterwards."
      },
      {
        q: "Do I need a hardware wallet to claim an airdrop?",
        a: "No, but it reduces the chance that a phishing site drains your wallet. If you use a software wallet, verify the claim contract and read the transaction details in the confirmation popup before approving."
      },
      {
        q: "Can a fake claim site steal my seed phrase from a hardware wallet?",
        a: "No. The seed phrase never leaves the device. A site can only ask you to sign transactions; the device displays them and requires physical confirmation. Never type the seed phrase into a website anyway."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-official-contract-check-fake-site.html",
        t: "Verify the official claim site",
        d: "The URL, domain and contract checks to do before connecting."
      },
      {
        h: "/qa/crypto-airdrop-merkle-tree-proof-mechanism.html",
        t: "How a claim transaction works",
        d: "What a real Merkle claim asks your wallet to do."
      },
      {
        h: "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        t: "Seed phrase phishing",
        d: "What to do if a seed phrase was entered on a site."
      }
    ]
  },
  {
    slug: "crypto-airdrop-why-need-native-gas-to-claim",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Claiming",
    question: "Why does an airdrop claim fail when I have no gas?",
    shortQ: "A claim is an on-chain transaction: the claim contract must be called and the token transfer recorded, which costs gas on that chain in its native token — ETH on Ethereum, POL on Polygon, SOL on Solana. A wallet with an airdrop allocation but a zero native balance cannot pay the fee, so the claim fails or stays pending. Some sponsored claims let a relayer pay, but most require you to bring a small amount of native gas.",
    title: "Why an Airdrop Claim Needs Gas (ETH or SOL) | AutoCat",
    desc: "A claim is an on-chain transaction that needs native gas: ETH, POL, BNB or SOL. Why allocations fail with a zero balance and how much gas a claim actually costs.",
    keywords: "airdrop claim no gas, airdrop claim fails insufficient funds, need eth for gas airdrop, solana airdrop claim rent, gas fee airdrop claim, airdrop claim sponsored",
    lede: "An airdrop allocation that sits in a claim contract is not in your wallet yet. To move it, you have to send a transaction that calls the contract's claim function, and every transaction pays a fee to the network in its native token. That fee is the reason a wallet can show an eligible allocation and still fail to claim: it has the allocation but not the few dollars of ETH, POL or SOL needed to pay for the transaction.",
    short: [
      {
        b: "Claiming is an on-chain transaction.",
        t: "The claim contract call and the token transfer are recorded by the network, and the network charges gas in its native token: ETH on Ethereum and L2s, POL on Polygon, BNB on BNB Chain, SOL on Solana."
      },
      {
        b: "A zero native balance blocks the claim.",
        t: "Even an eligible wallet cannot send the claim transaction without native gas; the transaction fails before it reaches the contract, or sits pending until it is dropped."
      },
      {
        b: "Sponsored claims are the exception.",
        t: "Some airdrops use a relayer or paymaster to pay gas on the user's behalf, or batch claims into a distribution; in those cases the claim can succeed without native gas."
      }
    ],
    blocks: [
      {
        h: "Why gas is needed and where it goes",
        p: [
          "Ethereum, its L2s, Polygon, BNB Chain and Solana all have their own native asset that pays for network computation. Calling a claim contract on a Merkle distributor involves hashing a proof, updating a claimed bitmap and transferring tokens — tens of thousands to a few hundred thousand gas on an EVM chain, plus an L2's L1 data fee. On Solana the claim involves one or more instructions, a base fee of 5,000 lamports per signature and possibly rent for an associated token account if that account does not exist yet.",
          "The fee is paid by the sender of the transaction, not deducted from the airdrop. A wallet with a large token allocation and zero native balance is stuck until the native token arrives. The amount needed is usually small — a few dollars on L2s and Solana, more on Ethereum mainnet during busy periods — but you need it on the right chain and in the right token."
        ],
        table: {
          head: [
            "Chain",
            "Native gas token",
            "Claim notes"
          ],
          rows: [
            [
              "Ethereum mainnet",
              "ETH",
              "Highest gas; claim during low-fee periods if possible"
            ],
            [
              "Ethereum L2s (Arbitrum, Base, Optimism, etc.)",
              "ETH",
              "Execution gas plus an L1 data fee; small amounts of ETH cover it"
            ],
            [
              "Polygon PoS",
              "POL",
              "Formerly MATIC; polymarket-style claims on Polygon need POL"
            ],
            [
              "BNB Smart Chain",
              "BNB",
              "Claims on BSC need BNB for gas"
            ],
            [
              "Solana",
              "SOL",
              "Base fee per signature, plus rent for a new token account if needed"
            ],
            [
              "Sponsored / relayer claim",
              "None from user",
              "App or paymaster pays; check the claim page's terms"
            ]
          ]
        }
      },
      {
        h: "How to get the gas there safely",
        p: [
          "Send a small amount of the native token from an exchange or another wallet you control to the eligible wallet on the right chain. On an L2, make sure you send ETH on that L2, not ETH on Ethereum mainnet or another L2 — bridging the wrong asset adds time and cost. On Solana, send SOL directly to the wallet address; the claim may create an associated token account costing a small rent deposit.",
          "Never send more than needed, and do not buy gas from an unknown site or a 'gas station' that asks for your seed phrase. A legitimate exchange withdrawal to your own wallet address is the normal route. If the claim page offers a sponsored or gasless option, read its terms before relying on it, and check whether the claim transaction actually succeeded on a block explorer."
        ],
        code: {
          lines: [
            "# gas needed for an EVM Merkle claim (rough):",
            "#   ~80,000 - 250,000 gas on L2 + L1 data fee",
            "#   on Ethereum mainnet: gas units * base fee + priority fee",
            "#   a few dollars on L2s; more on mainnet at peak",
            "",
            "# on Solana:",
            "#   5,000 lamports per signature base fee",
            "#   + optional rent (~0.00204 SOL) if a token account is created",
            "",
            "# steps:",
            "#   1. send native token to the eligible wallet on the right chain",
            "#   2. connect that wallet and submit the claim",
            "#   3. check the transaction on the block explorer"
          ]
        }
      },
      {
        h: "When the claim fails for other reasons",
        p: [
          "If the wallet has gas and the claim still fails, the cause is usually the claim itself: the proof is stale (the list was updated), the wallet is not the bound address, the claim window closed, or the contract is paused. A 'not enough gas' message can also mean the gas limit is set too low for the contract call, especially on L2s or when a token account has to be created. Wallets usually estimate gas automatically; increasing it slightly helps when the estimate is tight.",
          "If a transaction is pending for a long time, the network fee may have dropped or the transaction was underpriced; on EVM chains it can be sped up or replaced with a higher fee, on Solana it may expire after its blockhash and need resubmission. Check the block explorer for the transaction status before retrying."
        ],
        ul: [
          "<b>Claiming costs native gas.</b> ETH, POL, BNB or SOL on the claim's chain.",
          "<b>Send the right token to the right chain.</b> L2 ETH is not Ethereum mainnet ETH.",
          "<b>Solana needs rent too.</b> A new token account costs a small deposit.",
          "<b>Check the explorer.</b> A submitted claim is not complete until it is confirmed."
        ],
        warn: "Never buy gas from a site that asks for your seed phrase or private key. A claim needs only a small amount of the chain's native token sent to your own wallet from an exchange or another wallet you control."
      }
    ],
    faq: [
      {
        q: "Why does my airdrop claim fail with no gas?",
        a: "A claim is an on-chain transaction, and the network charges gas in its native token — ETH on Ethereum or an L2, POL on Polygon, BNB on BNB Chain, SOL on Solana. An eligible wallet with zero native balance cannot send the claim transaction."
      },
      {
        q: "How much ETH or SOL do I need to claim an airdrop?",
        a: "Usually a small amount: a few dollars on L2s and Solana, more on Ethereum mainnet during busy periods. On Solana include a little extra for rent if the claim creates a token account (about 0.002 SOL)."
      },
      {
        q: "Can I claim an airdrop without paying gas?",
        a: "Only if the project sponsors the claim through a relayer or paymaster, or distributes tokens directly. Most Merkle-claim designs require the claimant to pay gas for the claim transaction."
      },
      {
        q: "I have gas but the claim still fails — why?",
        a: "Check whether the list was updated (stale proof), whether you are connected with the exact eligible wallet and chain, whether the claim window is still open, and whether the gas limit is high enough. Some claim sites also pause claiming temporarily."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-claim-window-deadline-unclaimed.html",
        t: "Claim deadline",
        d: "Why claiming early leaves time to fix a gas or transaction problem."
      },
      {
        h: "/qa/crypto-airdrop-claim-frontrun-mev-slippage.html",
        t: "Claim fails: MEV and slippage",
        d: "Other reasons a claim transaction fails or gets front-run."
      },
      {
        h: "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        t: "Insufficient funds for gas",
        d: "What the wallet error means and how much native gas is needed."
      }
    ]
  },

  {
    slug: "crypto-airdrop-claim-frontrun-mev-slippage",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Claiming",
    question: "Why did my airdrop claim transaction fail or get front-run?",
    shortQ: "Most Merkle claims bind the allocation to your address, so a bot cannot take your tokens by front-running the claim — at worst it pays the gas and the tokens still go to you. Claims that fail usually do so for other reasons: network congestion and gas spikes at launch, a stale proof after the list changed, a revert from the contract (already claimed, paused, expired), or a claim-and-swap function with slippage that a MEV bot can sandwich.",
    title: "Airdrop Claim Fails: MEV, Gas and Slippage | AutoCat",
    desc: "Can an airdrop claim be front-run? Merkle claims bind tokens to your address. Why claims fail: congestion, stale proofs, reverts, and claim-and-swap MEV.",
    keywords: "airdrop claim front-run, airdrop claim failed, claim transaction revert, airdrop mev, claim and swap slippage, airdrop claim gas spike, transaction underpriced claim",
    lede: "Airdrop launch days are the busiest minutes on many chains. Everyone tries to claim at once, gas spikes, RPC endpoints lag and transactions fail. The word front-running comes up because people see wallets in the block explorer claiming before theirs — but in a standard Merkle claim that is not theft: the proof is bound to your address, so the only person who can claim your allocation is you. Failures have different, more mundane causes.",
    short: [
      {
        b: "Your allocation is bound to your address.",
        t: "In a standard Merkle claim the leaf includes your account and the tokens are transferred to the claimant bound in the proof; another address cannot claim your allocation by going first."
      },
      {
        b: "Launch congestion causes failures.",
        t: "At claim open, gas spikes and RPCs lag; transactions sent with a low fee can sit pending, drop, or revert when the chain is congested, especially on Ethereum mainnet."
      },
      {
        b: "Claim-and-swap adds slippage and MEV risk.",
        t: "If a claim page offers to swap your airdrop into another token in the same transaction, that swap has a minimum-output check like any trade and can be sandwiched or fail if the price moves."
      }
    ],
    blocks: [
      {
        h: "What front-running can and cannot do to a claim",
        p: [
          "A Merkle proof includes the recipient account, so the claim contract pays that account. A bot that copies your transaction and submits it first would pay the gas for the same claim and the tokens would still go to you — not a profitable attack. Some airdrops use signature-based claims where a relayer submits your signed message; again the recipient is fixed in the signature. The only case where ordering matters is when a claim function also performs a trade, mints or adds liquidity and the attacker can trade around it.",
          "Real claim failures usually come from one of four places: the proof is stale because the project updated the list and root; the contract reverts because the index is already claimed, the claim is paused or the window closed; the gas limit or fee was too low for a congested block, so the transaction never mined; or the wallet is connected to the wrong chain or address. Reading the revert reason on the explorer distinguishes them quickly."
        ],
        table: {
          head: [
            "Symptom",
            "Cause",
            "What to do"
          ],
          rows: [
            [
              "Transaction reverted with 'invalid proof'",
              "Stale proof after a list/root update",
              "Get the latest proof from the official claim page"
            ],
            [
              "Reverted with 'already claimed'",
              "Index already claimed",
              "Check claimed(index) on the contract; the tokens may already be in your wallet"
            ],
            [
              "Reverted with 'paused' / 'expired'",
              "Claim closed or paused",
              "Check official announcements for reopening"
            ],
            [
              "Transaction stuck pending or dropped",
              "Gas fee too low during launch congestion",
              "Speed up/replace with a higher fee or resubmit when the network is calmer"
            ],
            [
              "Claim-and-swap fails with slippage error",
              "Price moved past minimum output",
              "Raise slippage tolerance slightly or claim without swapping"
            ]
          ]
        }
      },
      {
        h: "Claim-and-swap and why MEV bots appear",
        p: [
          "Some airdrop pages offer a 'claim and swap' or 'claim to liquidity' option. That bundles your claim with a DEX trade in one transaction (or two quickly), and the trade carries a minimum-output amount and a deadline. MEV bots monitor pending transactions and can sandwich the swap, pushing the price against you and taking the difference. If the slippage tolerance is tight the swap reverts and the whole claim transaction may revert with it.",
          "The fix is to claim without swapping, then trade separately on a DEX with a sensible slippage setting, or raise the minimum-output tolerance only enough for the trade to succeed. On Solana, claim-and-swap transactions can likewise be front-run by validators or bots if the slippage is loose; claiming the tokens first keeps the claim independent of the trade."
        ],
        code: {
          lines: [
            "# when a claim transaction fails, check on the explorer:",
            "#   1. status: success / reverted / pending / dropped",
            "#   2. if reverted: read the revert reason from the contract",
            "#   3. if pending: check gas price vs current network fee",
            "#   4. check contract state: claimed(index), paused, window end",
            "",
            "# safe order of operations:",
            "#   - claim the tokens only (no swap in the same tx)",
            "#   - then swap separately with an explicit minimum output"
          ]
        }
      },
      {
        h: "Timing your claim to avoid the rush",
        p: [
          "If the claim window is open for days or weeks, waiting a few hours after launch avoids the worst congestion and the highest gas. If you claim at launch, use a fee that matches current network conditions and verify the transaction in a block explorer rather than trusting the site's success message. On Ethereum mainnet, claims around major launches can cost more in gas than the smallest allocations are worth — check the fee before confirming.",
          "Keep a record of the claim transaction hash. If a claim-and-swap fails and reverts, no tokens moved and you can claim again cleanly. If a claim succeeds, the tokens are bound to your address regardless of what other transactions appeared in the same block."
        ],
        ul: [
          "<b>Front-running does not take your Merkle claim.</b> The proof binds the recipient.",
          "<b>Failures are usually stale proofs or gas.</b> Read the revert reason on the explorer.",
          "<b>Claim separately from swapping.</b> Claim-and-swap introduces MEV and slippage risk.",
          "<b>Wait out the launch rush.</b> A calm block is cheaper than a launch block."
        ],
        warn: "Beware of fake 'speed up your claim' sites or bots that ask for your seed phrase or a wallet signature to resubmit your claim. A legitimately failed transaction can simply be retried from the official claim page."
      }
    ],
    faq: [
      {
        q: "Can someone front-run and steal my airdrop claim?",
        a: "Not in a standard Merkle claim: the proof binds the allocation to your address and the tokens are paid to that address. A bot could only pay the gas to claim for you. Front-running risk appears in claim-and-swap transactions that include a trade with slippage."
      },
      {
        q: "Why did my airdrop claim transaction fail?",
        a: "Common causes are a stale proof after the project updated the list, the index already being claimed, the claim being paused or expired, or a gas fee too low during launch congestion. The revert reason on the block explorer usually says which."
      },
      {
        q: "What does 'invalid proof' mean on a claim?",
        a: "The Merkle proof does not match the root stored in the claim contract, usually because the project replaced the list (sybil filtering, corrections, a new snapshot). Get the latest proof from the official claim page."
      },
      {
        q: "Is it better to claim and swap in one step?",
        a: "Usually not. Bundling a swap with the claim adds slippage, deadline and MEV risk, and a failed swap can revert the whole claim. Claim the tokens first, then swap separately with a sensible minimum output."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-why-need-native-gas-to-claim.html",
        t: "Claiming needs gas",
        d: "Why a zero native balance blocks a claim transaction."
      },
      {
        h: "/qa/crypto-airdrop-merkle-tree-proof-mechanism.html",
        t: "How Merkle claims work",
        d: "Why the proof binds the allocation to your address."
      },
      {
        h: "/qa/crypto-ethereum-mev-sandwich-slippage.html",
        t: "How MEV sandwiches work",
        d: "The bot behaviour behind failed claim-and-swap transactions."
      }
    ]
  },
  {
    slug: "crypto-airdrop-vesting-cliff-unlock-sell-pressure",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Tokenomics",
    question: "What is an airdrop vesting cliff, and how does an unlock affect price?",
    shortQ: "A vesting cliff is a period during which a recipient's tokens are locked and release nothing; at the cliff date, a tranche unlocks and then the rest usually vests linearly over months. An unlock increases circulating supply and can add sell pressure, but its price impact depends on how large it is relative to daily volume and liquidity, who is receiving it, and whether the market already expected it.",
    title: "Airdrop Vesting Cliff and Unlock Sell Pressure | AutoCat",
    desc: "A vesting cliff locks tokens until a date, then releases a tranche and linear vesting after. How unlock size, recipients and liquidity decide sell pressure on price.",
    keywords: "airdrop vesting cliff, token unlock sell pressure, cliff unlock meaning, airdrop linear vesting, token unlock price impact, vesting schedule airdrop",
    lede: "Airdrops often arrive with strings attached: the tokens are yours, but you cannot move them yet. Vesting schedules split an allocation into a cliff — nothing unlocks before a date — and a linear portion that releases over time after. For the market, every unlock adds to the circulating supply, and traders watch unlock calendars to anticipate sell pressure. For a recipient, understanding the schedule tells you when you can actually sell and how much of your allocation becomes liquid at each step.",
    short: [
      {
        b: "Cliff means no tokens until a date.",
        t: "During the cliff the allocation is locked: nothing vests, and at the cliff date a lump (often a percentage of the allocation) becomes liquid, followed by linear releases."
      },
      {
        b: "Unlocks add circulating supply.",
        t: "Newly unlocked tokens can be sold, so an unlock raises supply; whether it pushes price down depends on its size versus daily volume, liquidity depth and whether holders want to sell."
      },
      {
        b: "Recipients and expectations matter.",
        t: "Team and investor unlocks are watched more closely than community airdrop unlocks; an unlock that is already announced and well known is often priced in before the date."
      }
    ],
    blocks: [
      {
        h: "How vesting schedules are structured",
        p: [
          "A typical schedule has a cliff and a linear vesting period. For example, a team allocation might have a 12-month cliff (no tokens until month 12) followed by 36 months of linear release, or a TGE unlock of 10% with the remaining 90% vesting over 2–4 years. Community airdrop allocations are often fully unlocked at launch, or have a short cliff followed by a few months of linear release to discourage immediate selling.",
          "At the cliff date the cliff tranche becomes claimable (if the project uses a claim) or is transferred to the wallet. After the cliff, linear vesting usually releases tokens continuously or monthly. Some schedules also include milestone-based unlocks or governance votes. The schedule for each group — team, investors, foundation, community, liquidity — is published in the tokenomics; the sum across groups determines the total circulating supply over time."
        ],
        table: {
          head: [
            "Schedule element",
            "Meaning",
            "Effect on circulating supply"
          ],
          rows: [
            [
              "TGE unlock",
              "Tokens liquid at token generation event",
              "Initial float; large share means immediate supply"
            ],
            [
              "Cliff",
              "Period with zero release before it ends",
              "Supply flat until the cliff date"
            ],
            [
              "Cliff unlock",
              "Tranche released at the cliff date",
              "Step increase in supply — the event traders watch"
            ],
            [
              "Linear vesting",
              "Continuous or monthly release after the cliff",
              "Gradual supply increase"
            ],
            [
              "Fully unlocked",
              "All tokens circulating",
              "No future unlock pressure"
            ]
          ]
        }
      },
      {
        h: "Estimating whether an unlock will pressure the price",
        p: [
          "The simple comparison is unlock value versus daily trading volume and liquidity. An unlock of 1 million tokens on a coin with 50 million tokens of daily volume is a tiny fraction; the same unlock on a coin with 2 million tokens of daily volume is huge. Also look at depth: how much can be sold in the order book before the price falls several percent. Illiquid coins feel an unlock far more than liquid ones.",
          "Recipients matter too. Team and investor tokens are usually large and may be sold to fund operations or realise gains; community airdrop recipients are numerous and may sell small amounts, although a large cohort selling at once can still overwhelm a thin book. Finally, an unlock is usually announced in advance: the market may have priced it in, and the reaction often comes before the date rather than on it. Announcements of changes to a schedule — delays or accelerations — move price more than mechanical unlocks."
        ],
        code: {
          lines: [
            "# rough unlock pressure check:",
            "unlock_value_usd = unlock_tokens * price",
            "ratio_to_daily_volume = unlock_value_usd / daily_volume_usd",
            "ratio_to_liquidity   = unlock_value_usd / depth_within_2pct",
            "",
            "# example:",
            "#   10,000,000 tokens unlock at $0.50 -> $5,000,000",
            "#   daily volume $20,000,000 -> 25% of daily volume (large)",
            "#   daily volume $200,000,000 -> 2.5% of daily volume (moderate)",
            "",
            "# schedule example:",
            "#   10% at TGE, 12-month cliff, then linear over 24 months"
          ]
        }
      },
      {
        h: "What a recipient should watch",
        p: [
          "Check the vesting terms for your own allocation: when the cliff ends, how much unlocks, whether you need to claim vested tokens (some projects require periodic claims), and whether Unclaimed vesting tokens are forfeited. A vesting contract with a claim function might not auto-transfer; failing to claim could cost you if there is a deadline.",
          "If you plan to sell, remember that everyone with the same schedule receives their tokens at the same moment; selling into a crowded unlock can get a worse price than waiting. Also consider taxes: in jurisdictions where the airdrop was income at receipt, selling later creates a capital gain or loss against the receipt value, and the unlock date does not change that."
        ],
        ul: [
          "<b>Check your cliff and release dates.</b> Know when your tokens become movable.",
          "<b>Claim vested tokens if the contract requires it.</b> Some schedules have claim windows.",
          "<b>Compare unlock to volume and liquidity.</b> Big supply on a thin book is the risk.",
          "<b>Expectations are priced in.</b> The reaction can come before the unlock date."
        ],
        warn: "A large cliff unlock can meet a thin order book and push the price sharply lower. If your allocation unlocks together with many others, plan how and when to sell rather than selling at the open of the unlock."
      }
    ],
    faq: [
      {
        q: "What is a vesting cliff in a crypto airdrop?",
        a: "A period during which tokens are locked and nothing releases. At the cliff date a tranche unlocks, after which the remaining allocation usually vests linearly over time. It keeps recipients from selling immediately."
      },
      {
        q: "Do token unlocks always make the price fall?",
        a: "No. An unlock adds sellable supply, but the impact depends on its size relative to daily volume and liquidity, who gets the tokens and whether the market already expected it. Many unlocks are announced and partly priced in."
      },
      {
        q: "What is the difference between a cliff unlock and linear vesting?",
        a: "A cliff unlock releases a lump sum at a specific date; linear vesting releases tokens gradually over a period after the cliff. Both increase circulating supply; the cliff creates a step change traders watch."
      },
      {
        q: "Do I have to claim vested tokens?",
        a: "Some vesting contracts require a claim transaction to move unlocked tokens to your wallet and may have deadlines. Check the project's vesting terms and claim instructions so unclaimed tokens are not forfeited."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-tge-circulating-supply-fdv.html",
        t: "Circulating supply and FDV",
        d: "How the float after TGE relates to the fully diluted valuation."
      },
      {
        h: "/qa/crypto-airdrop-points-program-how-works.html",
        t: "Points programs and conversion",
        d: "How points convert into an allocation with its own vesting."
      },
      {
        h: "/qa/crypto-pendle-pt-yt-maturity-redemption.html",
        t: "Pendle PT/YT maturity",
        d: "How tokenised vesting and yield periods are split in DeFi."
      }
    ]
  },
  {
    slug: "crypto-airdrop-tge-circulating-supply-fdv",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Tokenomics",
    question: "Why is a token's FDV so much larger than its market cap after an airdrop?",
    shortQ: "Market cap is the price multiplied by the tokens currently circulating; FDV (fully diluted valuation) multiplies the price by the total supply, including tokens still locked for team, investors, treasury and future emissions. After an airdrop the circulating supply is often only 10–30% of the total, so FDV looks several times bigger — the gap is the dilution that future unlocks will bring.",
    title: "TGE Circulating Supply, Market Cap and FDV | AutoCat",
    desc: "Market cap uses circulating supply; FDV uses total supply. After an airdrop the float is small, so FDV can be many times market cap — and future unlocks dilute holders.",
    keywords: "fdv vs market cap, circulating supply vs total supply, token fdv high float low, tge circulating supply, fully diluted valuation crypto, token unlock dilution",
    lede: "A newly listed token often shows a market cap of a few hundred million dollars and an FDV in the billions. Both numbers are correct; they use different supplies. Market cap counts only the tokens that exist in circulation today — those sold, airdropped or in liquidity pools. FDV counts every token that will ever exist, including ones locked in vesting contracts and others not yet minted. The ratio between them tells you how much future dilution is scheduled.",
    short: [
      {
        b: "Market cap = price × circulating supply.",
        t: "Circulating supply is the number of tokens actually available to trade today: airdropped tokens, liquidity, community distributions and any unlocked allocations."
      },
      {
        b: "FDV = price × total (max) supply.",
        t: "FDV counts all tokens that exist or will be minted, including locked team and investor allocations and future emissions; it shows what the current price implies if every token were liquid."
      },
      {
        b: "The gap is future dilution.",
        t: "A low float with high FDV means most supply will unlock later; each unlock increases circulating supply and, all else equal, spreads the same valuation over more tokens."
      }
    ],
    blocks: [
      {
        h: "Why the two numbers diverge after a token launch",
        p: [
          "An airdrop distributes only a fraction of the total supply, and team, investor and treasury allocations are usually locked for months or years. At TGE the circulating supply might be 10% to 30% of the max supply (even less for tokens with large future emissions). With price P, market cap is P × float while FDV is P × total supply, so FDV can be 3x to 10x the market cap.",
          "Projects sometimes quote FDV in tokenomics charts because it reflects the total size of the network, but for valuing a token today the market cap matters more: it is what the circulating float is worth. Comparing FDVs across projects is misleading when their float percentages differ — a token with 10% float at a $1B FDV has only $100M of market cap, while one with 80% float at the same FDV has $800M of liquid value."
        ],
        table: {
          head: [
            "Measure",
            "Formula",
            "What it tells you"
          ],
          rows: [
            [
              "Circulating supply",
              "Tokens available to trade today",
              "The float; grows with each unlock"
            ],
            [
              "Total / max supply",
              "All tokens that exist or will exist",
              "Includes locked and future emissions"
            ],
            [
              "Market cap",
              "Price × circulating supply",
              "Value of the tokens in the market today"
            ],
            [
              "FDV",
              "Price × total supply",
              "Implied value if all supply were liquid"
            ],
            [
              "Float ratio",
              "Circulating / total supply",
              "Low float = high future dilution"
            ]
          ]
        }
      },
      {
        h: "A worked example",
        p: [
          "Suppose a token launches at $0.50 with a total supply of 1,000,000,000 and 150,000,000 tokens circulating at TGE (15% float). Market cap = $0.50 × 150M = $75M. FDV = $0.50 × 1B = $500M. The FDV is about 6.7 times the market cap. If all 1B tokens were eventually liquid at the same price, the market would have to absorb $500M of value instead of $75M; that is the dilution already priced into FDV.",
          "If the price stays at $0.50 and every future unlock is sold, the extra supply requires new buyers. In practice the price adjusts to balance supply and demand. A useful sanity check is the 'unlock-adjusted' valuation: how much new supply arrives over the next 12 months, and whether daily volume and new demand can absorb it."
        ],
        code: {
          lines: [
            "# example:",
            "price = 0.50",
            "circulating = 150,000,000",
            "total_supply = 1,000,000,000",
            "",
            "market_cap = price * circulating = 75,000,000",
            "fdv = price * total_supply = 500,000,000",
            "float_ratio = circulating / total_supply = 0.15  (15%)",
            "fdv / market_cap = 1 / float_ratio = 6.67x",
            "",
            "# check the unlock schedule: how many tokens unlock in 12 months?"
          ]
        }
      },
      {
        h: "Why it matters when reading tokenomics",
        p: [
          "When you see an FDV claim like 'this token is valued at $2 billion', check the float: if only 10% is circulating, the liquid market cap is $200M and the other $1.8B depends on future buyers absorbing unlocks. High FDV and low float is a common launch structure — sometimes a red flag when paired with aggressive team unlocks, sometimes normal for tokens with long emission schedules.",
          "Projects disclose the allocation and unlock schedule in their tokenomics; cross-check it against on-chain vesting contracts and the circulating supply figures on trackers, which can be slow to update or exclude locked tokens inconsistently. When comparing tokens, compare market cap to market cap for today's value, and use FDV only as a measure of total supply overhang."
        ],
        ul: [
          "<b>Market cap is today's value.</b> Price × tokens actually in circulation.",
          "<b>FDV includes future supply.</b> Locked team, investor and emission tokens are counted.",
          "<b>Float ratio explains the gap.</b> Low float means high future dilution.",
          "<b>Read the unlock schedule.</b> How much supply arrives in the next 12 months is the real overhang."
        ],
        warn: "A high FDV with a small float can make a token look smaller or larger than it is depending on which number you read. Use market cap for the value of the liquid float and FDV plus the unlock schedule for future supply pressure."
      }
    ],
    faq: [
      {
        q: "What is the difference between market cap and FDV?",
        a: "Market cap is price × circulating supply (tokens trading today). FDV is price × total supply, including tokens that are locked or will be minted later. FDV shows the dilution still to come."
      },
      {
        q: "Why is FDV so much higher than market cap right after an airdrop?",
        a: "Because only a small share of the total supply is circulating at token launch — often 10% to 30%. The rest is locked for team, investors and future emissions, so FDV divided by market cap is roughly one divided by the float ratio."
      },
      {
        q: "Which number should I use to value a token?",
        a: "Use market cap for the value of the liquid tokens today, and FDV together with the unlock schedule to judge future supply pressure. Comparing FDVs across tokens with different float ratios is misleading."
      },
      {
        q: "Does a high FDV mean the price must fall?",
        a: "No. It means future supply will increase; whether the price falls depends on new demand, the pace of unlocks and how much was already priced in. Many unlocks are announced and partly anticipated."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-vesting-cliff-unlock-sell-pressure.html",
        t: "Vesting cliffs and unlocks",
        d: "How the schedule releases the supply counted in FDV."
      },
      {
        h: "/qa/crypto-airdrop-points-program-how-works.html",
        t: "Points to token conversion",
        d: "How the airdrop allocation fits into the TGE float."
      },
      {
        h: "/qa/crypto-airdrop-retroactive-vs-points-ex-ante.html",
        t: "Retroactive vs points airdrops",
        d: "How ex-ante programs change who receives the float at TGE."
      }
    ]
  },
  {
    slug: "crypto-airdrop-binance-launchpool-megadrop-rules",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Launchpool",
    question: "How do Binance Launchpool and Megadrop airdrops work?",
    shortQ: "Launchpool lets users stake designated assets — usually BNB, FDUSD or USDT — into a pool for a farming period and share the new token's rewards pro rata to what they staked. Megadrop adds Web3 quests: users lock BNB in Simple Earn fixed-term products for a score and complete quests in Binance Wallet for a multiplier plus bonus, with total score deciding the allocation; HODLer Airdrops are a third, passive snapshot-based program.",
    title: "Binance Launchpool and Megadrop Airdrop Rules | AutoCat",
    desc: "Launchpool shares a new token pro rata to staked assets. Megadrop combines locked BNB with Web3 quests in a points formula. How Binance's three airdrop programs work.",
    keywords: "binance launchpool how it works, binance megadrop rules, binance hodler airdrops, launchpool APY, megadrop score formula, binance new token airdrop",
    lede: "Binance runs three related token-distribution programs for new listings: Launchpool, Megadrop and HODLer Airdrops. They differ in what you have to do — simply stake assets, lock BNB and complete Web3 quests, or just hold BNB in the right product — and how rewards are calculated. All of them have restricted regions and per-user caps, and rewards are paid in the new token, whose price can fall sharply after listing.",
    short: [
      {
        b: "Launchpool: stake and share the pool.",
        t: "Users stake eligible assets (BNB, FDUSD, USDT and others depending on the campaign) for the farming period; rewards accrue in the new token and are paid pro rata to the staker's share of the total staked in each pool."
      },
      {
        b: "Megadrop: locked BNB plus Web3 quests.",
        t: "Total score = (locked BNB score × Web3 quest multiplier) + Web3 quest bonus. Only fixed-term BNB in Simple Earn counts toward the BNB score, and the quests are done in Binance Wallet; rewards are distributed after the campaign."
      },
      {
        b: "HODLer Airdrops: hold BNB in Simple Earn.",
        t: "No lock-up or tasks: users who hold BNB in Simple Earn (flexible or locked) or On-Chain Yields at the snapshot qualify, subject to a per-user cap and regional restrictions; tokens are sent to the spot wallet."
      }
    ],
    blocks: [
      {
        h: "Launchpool mechanics",
        p: [
          "Launchpool is a staking farm for an upcoming token. Binance announces the pools — for example a BNB pool and a stablecoin pool — and the total reward allocated to each pool. During the farming period, rewards accrue hourly based on your share: your reward = pool reward × (your staked amount / total staked in that pool). You can usually farm and redeem your principal during the period, and rewards are settled to your spot account.",
          "Because the pool's total staked amount changes as users come and go, your share changes daily. Early staking can capture a larger share before others join, but the new token's listing price is unknown until trading opens and can fall below the farming-day price. There is also an opportunity cost: BNB or stablecoins locked in the pool are not earning elsewhere."
        ],
        table: {
          head: [
            "Program",
            "What you do",
            "How rewards are calculated"
          ],
          rows: [
            [
              "Launchpool",
              "Stake BNB, FDUSD, USDT or other designated assets",
              "Pool reward × your stake / total pool stake; accrued hourly"
            ],
            [
              "Megadrop",
              "Lock BNB in Simple Earn fixed-term + complete Web3 quests",
              "Total score = (locked BNB score × quest multiplier) + quest bonus"
            ],
            [
              "HODLer Airdrops",
              "Hold BNB in Simple Earn or On-Chain Yields at snapshot",
              "Based on BNB balance at snapshots, subject to a per-user cap"
            ],
            [
              "Common conditions",
              "Eligible region, KYC, per-user caps",
              "Check each campaign's announcement"
            ]
          ]
        }
      },
      {
        h: "Megadrop's score formula in practice",
        p: [
          "Megadrop combines Binance Earn and Binance Wallet. The BNB score comes from BNB subscribed to Simple Earn Locked Products — flexible balances do not count — and depends on the amount and the lock duration; longer terms get a higher multiplier. Web3 quests completed in Binance Wallet multiply that score and add a bonus when all quests are done. A missing quest means no multiplier, which can halve or worse the total score for the same BNB.",
          "Snapshots of locked BNB are time-weighted over the day (UTC 00:00 to 00:00): locking partway through a day earns only a fraction of the daily score. Locked BNB positions used for Megadrop can also count for Launchpool rewards, so the same BNB can earn both. The final score is calculated after the participation period and rewards are distributed to the spot wallet during the distribution period."
        ],
        code: {
          lines: [
            "# Megadrop score (from Binance docs):",
            "#   Total Score = (Locked BNB Score * Web3 Quest Multiplier) + Web3 Quest Bonus",
            "#",
            "# example (illustrative):",
            "#   Locked BNB score = 1,200",
            "#   Web3 quest multiplier = 3 (only if ALL quests completed)",
            "#   Web3 quest bonus = 50",
            "#   Total = 1,200 * 3 + 50 = 3,650",
            "#",
            "# if quests skipped: Total = 1,200 * 1 = 1,200",
            "#",
            "# only fixed-term BNB in Simple Earn counts; flexible BNB does not",
            "# daily snapshot is time-weighted over the UTC day"
          ]
        }
      },
      {
        h: "Practical points and risks",
        p: [
          "Check the regional restrictions and KYC requirements for each campaign; the announcement lists excluded countries and each program has per-user caps (especially HODLer Airdrops). Confirm which products count — for example, BNB pledged as loan collateral does not count for HODLer Airdrops, and spot balances do not count either. For Megadrop, you need a Binance Wallet created inside the app; imported external wallets do not qualify for the quests.",
          "The reward is in a new token whose price is volatile. Farming with stablecoins avoids BNB price risk but earns whatever share of the pool; farming with BNB exposes the principal to BNB's price. Locking BNB in fixed-term products reduces liquidity for the lock period. Treat these programs as low-friction token distributions, not guaranteed income."
        ],
        ul: [
          "<b>Launchpool shares pro rata.</b> Your share depends on total staked in the pool.",
          "<b>Megadrop needs fixed-term BNB and all quests.</b> Flexible BNB and skipped quests cut the score.",
          "<b>HODLer Airdrops need BNB in Simple Earn.</b> Spot balances and collateral do not count.",
          "<b>Check region, KYC and caps.</b> Not every user qualifies for every campaign."
        ],
        warn: "New tokens often fall sharply after listing, so the dollar value of farming rewards can drop below what the campaign page implies. Locked BNB also cannot be sold during the lock period — consider the price risk as well as the reward."
      }
    ],
    faq: [
      {
        q: "How does Binance Launchpool calculate rewards?",
        a: "Each pool has a total reward pool for the farming period. Your reward is pool reward × (your staked amount / total staked in that pool), accrued hourly while you are staked. Rewards are paid in the new token."
      },
      {
        q: "How does Binance Megadrop work?",
        a: "You lock BNB in Simple Earn Locked Products for a score based on amount and term, and complete Web3 quests in Binance Wallet for a multiplier and bonus. Total score = (locked BNB score × quest multiplier) + quest bonus. Rewards are distributed after the campaign."
      },
      {
        q: "What is the difference between Launchpool, Megadrop and HODLer Airdrops?",
        a: "Launchpool shares rewards pro rata to staked assets over a farming period. Megadrop combines locked BNB and Web3 quests into a score. HODLer Airdrops are passive: hold BNB in Simple Earn or On-Chain Yields at snapshot, subject to caps."
      },
      {
        q: "Do Megadrop and Launchpool rewards stack?",
        a: "BNB locked in Simple Earn Locked Products can count for both Megadrop score and Launchpool rewards; when two Launchpools run at once, the BNB rewards are split between them. Megadrop rewards are calculated separately."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-points-program-how-works.html",
        t: "How points programs work",
        d: "How periodic scores turn into token allocations."
      },
      {
        h: "/qa/crypto-airdrop-multiple-wallets-one-person-allowed.html",
        t: "Multiple accounts and airdrops",
        d: "Why sub-accounts and multi-account farming get filtered on exchanges."
      },
      {
        h: "/qa/crypto-airdrop-claim-says-not-eligible-but-listed.html",
        t: "Not eligible despite being listed",
        d: "Why an eligible-looking account can fail a claim check."
      }
    ]
  },
  {
    slug: "crypto-airdrop-retroactive-vs-points-ex-ante",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Points",
    question: "What is the difference between a retroactive airdrop and a points program?",
    shortQ: "A retroactive airdrop is decided after the fact: the project looks back at past on-chain activity, chooses criteria and surprise-distributes tokens to wallets that used the protocol. A points program is ex-ante: the project publishes the scoring rules in advance, users earn points for specified actions, and the points convert to tokens at a future launch. Retroactive rewards genuine early use but creates guessing games; points give certainty about what counts but are easier to farm.",
    title: "Retroactive Airdrops vs Points Programs | AutoCat",
    desc: "Retroactive airdrops reward past usage chosen after the fact; points programs publish scoring rules in advance. How the two models differ in fairness and farming.",
    keywords: "retroactive airdrop vs points, ex ante points program, retroactive airdrop meaning, points program crypto, airdrop farming strategy, surprise airdrop",
    lede: "Airdrops come in two main flavours. The retroactive kind arrives as a surprise: a protocol that never mentioned a token takes a snapshot of past users and distributes tokens to reward them. The points kind is announced up front: the project says 'use these features, earn points, and we plan to convert points at launch'. Each model leads to different user behaviour — retroactive drops encourage speculative usage across many protocols, while points programs attract volume that is optimised for the published rules.",
    short: [
      {
        b: "Retroactive: criteria decided afterwards.",
        t: "The project looks at historical usage — deposits, trades, volume, early adoption — after the fact and assigns allocations; nobody knew the exact rules when they used the protocol."
      },
      {
        b: "Points: rules published in advance.",
        t: "The scoring formula is announced, users earn points for specified actions, and the project later converts points to tokens; participants know what counts but farmers can optimise for it."
      },
      {
        b: "The models trade certainty for farming.",
        t: "Retroactive drops reward genuine early users and resist optimisation but feel arbitrary; points programs are transparent but attract scripted, metric-shaped activity and require sybil filters."
      }
    ],
    blocks: [
      {
        h: "How each model works in practice",
        p: [
          "A retroactive airdrop happens when a project that already has users decides to launch a token and reward them. The team or DAO defines eligibility from on-chain history — a minimum number of transactions, volume, deposits held during a period, governance participation — and often applies multipliers for early users or specific behaviours. Because the criteria were not published, users could not target them precisely; this is meant to reward genuine usage, though it also produces speculation about which protocols might airdrop.",
          "A points program is announced before the token exists. The project publishes (or continually updates) a formula — points per dollar of volume, per day of deposit, per referral — and tracks wallets in an off-chain ledger. Users know roughly what to do, and at token launch the points are converted to an allocation. The rules can be adjusted during the program, which keeps some of the retroactive flexibility, and the project can filter sybil wallets at the snapshot."
        ],
        table: {
          head: [
            "Aspect",
            "Retroactive airdrop",
            "Points program (ex-ante)"
          ],
          rows: [
            [
              "When rules are known",
              "After the activity, at launch",
              "Before and during the activity"
            ],
            [
              "What drives behaviour",
              "Genuine use and speculation about future drops",
              "Optimising for the published scoring rules"
            ],
            [
              "Who is rewarded",
              "Past users chosen by the project",
              "Anyone who earns points under the rules"
            ],
            [
              "Farming risk",
              "Hard to target precisely; sybil still filtered",
              "High — rules invite scripts and loops; filters needed"
            ],
            [
              "Examples of style",
              "Surprise distribution to historical users",
              "Seasonal points ledgers with conversion at TGE"
            ]
          ]
        }
      },
      {
        h: "What this means for a participant",
        p: [
          "For a retroactive drop, you cannot guarantee eligibility by chasing a rumour, and spreading activity thin across many protocols often produces small allocations or none. The best position is to use protocols you actually find useful, keep activity genuine, and avoid paying fees solely to hope for a drop. If a drop does happen, check the official claim page and deadlines — retroactive drops often come with short claim windows.",
          "For a points program, read the scoring rules carefully and calculate the cost of earning points: gas, trading fees, funding, borrow interest, impermanent loss. Points that cost more in fees than the eventual allocation are a loss. Watch for rule changes and caps, use one genuine wallet rather than a cluster, and treat the conversion rate as unknown until announced."
        ],
        code: {
          lines: [
            "# comparing the two for a user:",
            "# retroactive airdrop:",
            "#   - no guaranteed eligibility",
            "#   - genuine use over time is the best signal",
            "#   - check official claim page after announcement",
            "#",
            "# points program:",
            "#   - published scoring (volume, balances, time, referrals)",
            "#   - cost = fees + gas + funding + opportunity cost",
            "#   - rules can change; sybil filter at snapshot",
            "#   - conversion rate announced at TGE"
          ]
        }
      },
      {
        h: "Hybrids and the trend toward seasons",
        p: [
          "Many projects now mix the two: a points program with seasons and multipliers that are adjusted retroactively based on what farmers do. That gives the project the flexibility of a retroactive drop and the engagement of a points program, but it also means participants cannot rely on early rules staying fixed. Some projects also reserve a surprise allocation for early users outside the points system, rewarding activity from before the program existed.",
          "For a trader, the practical takeaway is to treat points as a bonus tied to activity you would do anyway, not a guaranteed return. Diversifying activity across many protocols to chase retroactive drops is expensive in fees and time, and the projects that do distribute usually filter sybil clusters first."
        ],
        ul: [
          "<b>Retroactive rewards the past.</b> You cannot target rules that were not published.",
          "<b>Points reward the published rules.</b> Read them and calculate the cost before farming.",
          "<b>Both filter sybils.</b> One genuine wallet beats a cluster in either model.",
          "<b>Hybrids change rules.</b> Seasons let projects adjust multipliers mid-program."
        ],
        warn: "Do not pay fees or gas expecting a retroactive airdrop that has not been announced. An allocation that never comes, or is smaller than the fees, leaves you with a loss."
      }
    ],
    faq: [
      {
        q: "What is a retroactive airdrop?",
        a: "An airdrop decided after the fact: a project looks back at past on-chain activity, chooses criteria and distributes tokens to wallets that used the protocol before the announcement. Users cannot know the exact rules in advance."
      },
      {
        q: "What is a points program airdrop?",
        a: "An ex-ante program where the project publishes scoring rules — volume, deposits, time-weighted balances, referrals — and users earn points that convert into a token allocation at launch. The rules are known in advance but can be adjusted."
      },
      {
        q: "Which is better for users?",
        a: "Retroactive drops reward genuine early use without inviting optimisation; points programs are more transparent about what counts but are easier for farmers to game and require sybil filters. Both can yield little or nothing after fees."
      },
      {
        q: "Why do projects adjust points rules mid-program?",
        a: "To respond to farming behaviour (loops, wash trading, sybil clusters) and rebalance rewards toward genuine use. The flexibility protects the project but means participants should not assume early rules are final."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-points-program-how-works.html",
        t: "How points programs work",
        d: "The mechanics of an ex-ante points ledger and its conversion."
      },
      {
        h: "/qa/crypto-airdrop-vesting-cliff-unlock-sell-pressure.html",
        t: "Vesting and unlocks",
        d: "Why an airdrop allocation may not be liquid immediately."
      },
      {
        h: "/qa/crypto-airdrop-binance-launchpool-megadrop-rules.html",
        t: "Binance Launchpool and Megadrop",
        d: "Exchange-run token distribution programs with published rules."
      }
    ]
  },

  {
    slug: "crypto-airdrop-snapshot-block-timing-check",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Eligibility",
    question: "At which block is an airdrop snapshot taken, and how do I check if I was included?",
    shortQ: "A snapshot is taken at a specific block height (or timestamp) published by the project, and eligibility depends on what your wallet held or did at that exact block — transactions after it do not count and transactions before it do. Some programs use several snapshots or time-weighted averages instead of a single block. To check, read the on-chain state at that block with an archive RPC or block explorer, and confirm against the project's published list.",
    title: "Airdrop Snapshot Block: How to Check Inclusion | AutoCat",
    desc: "An airdrop snapshot is a block number or time published by the project. How to check your balance and activity at that block with an archive node or explorer, and what changes after it.",
    keywords: "airdrop snapshot block, snapshot block height, how to check airdrop snapshot, token balance at block, time-weighted snapshot airdrop, archive node snapshot",
    lede: "When a project says eligibility is based on a snapshot, it means the state of the chain at a specific moment: a block number on EVM chains or a slot/block on Solana. Your balance, positions or transactions before that moment count; anything after does not. Because the snapshot is a fixed point in the past, you can check your inclusion yourself by querying the chain at that block — provided you know the number and have a node that keeps historical state.",
    short: [
      {
        b: "One block decides.",
        t: "Eligibility is judged at the published block height or timestamp; moving funds in after the block cannot help, and moving them out before it removes them from the snapshot."
      },
      {
        b: "Some programs use multiple or average snapshots.",
        t: "Time-weighted programs take several snapshots or average balances over a period, so holding through the whole window matters rather than being present at one block."
      },
      {
        b: "You can verify yourself with archive state.",
        t: "An archive RPC call or a block explorer's balance-at-block view shows what your address held at the snapshot block; compare it with the project's published list and criteria."
      }
    ],
    blocks: [
      {
        h: "How a snapshot is defined and taken",
        p: [
          "On EVM chains a snapshot is usually a block number. The project reads token balances, LP positions, staking deposits or transaction history at that block from an archive node — a node that retains historical state — and builds the eligible list. On Solana it is a slot or timestamp, and the project reads token accounts or program state at that slot, often via a dedicated indexer or RPC with historical data.",
          "Projects publish the snapshot block or date in the announcement, sometimes in advance (so users know the deadline for activity) and sometimes retroactively (a surprise retroactive airdrop). Some snapshots are randomized or hidden to prevent last-minute gaming, and many programs average balances over multiple blocks or weight by time held to stop a wallet from borrowing funds just for the snapshot block."
        ],
        table: {
          head: [
            "Snapshot type",
            "How it works",
            "What it rewards"
          ],
          rows: [
            [
              "Single block",
              "State read at one published block height",
              "Balances and positions at that moment"
            ],
            [
              "Multiple blocks",
              "Several snapshots at random blocks in a window",
              "Holding through the period"
            ],
            [
              "Time-weighted average",
              "Average balance across blocks/minutes",
              "Duration and size of holdings"
            ],
            [
              "Activity window",
              "Transactions between two dates/blocks",
              "Genuine use over a period"
            ],
            [
              "Hidden / retroactive",
              "Block chosen after the fact and announced later",
              "Early users without targeted farming"
            ]
          ]
        }
      },
      {
        h: "Checking your own inclusion",
        p: [
          "For an EVM token balance at a past block, an archive RPC or a block explorer's 'balance at block' view can call the token's balanceOf(address) with that block number in the call. For DeFi positions (LP, lending, staking), you need to read the protocol's state at the block — deposits, debts, staked amounts — which often requires the protocol's subgraph, a Dune-style query or the project's own eligibility checker. For transaction-based criteria, filter the address's transactions before the snapshot block.",
          "Compare what you find with the project's published eligibility criteria and any list. Remember that the snapshot is the chain state: if a bridge or exchange credited your wallet after the snapshot block, it was not there at the block. If you withdrew and redeposited around the snapshot, only the balance at the exact block counts (or the average, for time-weighted programs)."
        ],
        code: {
          lines: [
            "# check an EVM token balance at a past block (archive RPC):",
            "#   eth_call to token.balanceOf(yourAddress) with block number B",
            "#   or use a block explorer 'balance at block' view",
            "",
            "# ERC-20 balanceOf selector: 0x70a08231 + padded address",
            "# call: { to: token, data: selector+address, block: B }",
            "",
            "# Solana: read token accounts / program state at slot S",
            "# (requires an archive-capable RPC or an indexer)",
            "",
            "# then: compare with project criteria and published list"
          ]
        }
      },
      {
        h: "Common snapshot surprises",
        p: [
          "Funds in transit at the snapshot block are the classic surprise: a bridge withdrawal that was pending or an exchange withdrawal that arrived later leaves the wallet empty at the block. Staked or lent tokens may or may not count depending on the criteria — if the program counts 'holding the token', tokens deposited in a lending pool are not in your wallet, while the receipt token might be. Read whether the criteria count receipt tokens, LP tokens or deposits in specific protocols.",
          "Smart-contract wallets and exchange accounts: if your eligible address was an exchange account, the exchange holds the tokens in its own wallet and the project's snapshot of your on-chain address will not include them. Some programs exclude exchange wallets, and some distribute through exchange partners separately. Always check where the asset actually sat at the snapshot block."
        ],
        ul: [
          "<b>Before the block counts, after does not.</b> Read the snapshot number in the announcement.",
          "<b>Funds in transit miss it.</b> Bridges and exchange withdrawals must have landed before the block.",
          "<b>Check where the asset sat.</b> Wallet, LP, lending deposit or exchange account.",
          "<b>Time-weighted programs measure the whole window.</b> One block of balance is not enough."
        ],
        warn: "Do not move funds around right before a snapshot to game it — time-weighted averages and multiple random snapshots are designed to neutralise that, and scripts that move funds between wallets are sybil patterns. Funds in transit at the snapshot block can also be excluded entirely."
      }
    ],
    faq: [
      {
        q: "What is an airdrop snapshot block?",
        a: "A specific block height (or slot/timestamp) at which the project reads the chain state to decide eligibility. Only balances and transactions before or at that block count; activity after it does not."
      },
      {
        q: "How do I check if my wallet was in an airdrop snapshot?",
        a: "Use an archive RPC or block explorer to read your token balance and protocol positions at the published block, then compare with the project's criteria and published list. For activity-based criteria, check your transactions before the snapshot block."
      },
      {
        q: "Do tokens in a lending pool or LP count for the snapshot?",
        a: "It depends on the criteria. If the program counts holding the token in your wallet, deposited tokens are not there; some programs count receipt tokens or LP tokens, and some exclude them. Read the eligibility rules."
      },
      {
        q: "Can I get included by moving funds just before the snapshot?",
        a: "Time-weighted averages and multiple random snapshots are designed to stop last-minute gaming, and transfers between your own wallets look like sybil behaviour. Hold the position through the window if the program measures duration."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-wallet-age-transaction-criteria.html",
        t: "Wallet age and activity criteria",
        d: "How snapshot dates and history thresholds are used in eligibility."
      },
      {
        h: "/qa/crypto-airdrop-claim-says-not-eligible-but-listed.html",
        t: "Listed but not eligible",
        d: "Why the front end can disagree with the contract about eligibility."
      },
      {
        h: "/qa/solana-airdrop-claim-failed.html",
        t: "Solana airdrop claim failed",
        d: "What stops a claim transaction after you are eligible."
      }
    ]
  },
  {
    slug: "crypto-airdrop-sybil-appeal-false-positive",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Sybil",
    question: "My wallet was flagged as sybil by mistake — can I appeal?",
    shortQ: "Sometimes, depending on the project. Some airdrops run an appeal or verification form during a short window where flagged users can present evidence of genuine use; others only offer a self-report process or publish a final list with no appeal. There is no universal right to appeal, so act quickly through the project's official channel and never pay a third party to 'fix' eligibility.",
    title: "Wrongly Flagged as Sybil? Appeal Options | AutoCat",
    desc: "If your genuine wallet was flagged as sybil, appeal through the project's official process: what evidence to prepare, how LayerZero-style self-reporting worked, and what to avoid.",
    keywords: "airdrop sybil appeal, wrongly flagged sybil, sybil false positive airdrop, airdrop appeal form, layerzero self report sybil, prove wallet is not sybil",
    lede: "Sybil filters are heuristics, and heuristics make mistakes. A genuine user can share an exchange withdrawal batch with farmers, receive gas from another wallet, or use a bridge that farming tools used, and end up on a list. Whether there is a way back depends entirely on what the project offers: some open an appeal form for a window after publishing the list, some let suspected farmers self-report for a reduced allocation, and some simply publish a final list and stop responding.",
    short: [
      {
        b: "Look for the project's official appeal process.",
        t: "Check the project's official blog, docs, X account and claim page for an appeal or verification form and its deadline; if none is published, there is no official route."
      },
      {
        b: "Prepare evidence of genuine use.",
        t: "Transaction history showing real activity over time, varied amounts and routes, positions held, distinct funding sources and any public identity or social proof help distinguish a person from a farming cluster."
      },
      {
        b: "Beware paid 'eligibility fixers'.",
        t: "Anyone who contacts you offering to remove a sybil flag for a fee, or asking for your seed phrase to 'verify', is a scam. Only the project's own process can change its list."
      }
    ],
    blocks: [
      {
        h: "What appeal processes exist in practice",
        p: [
          "LayerZero's 2024 process shows the common structure. Suspected sybils were given a 14-day self-report window: a wallet could confirm its own sybil status and receive 15% of its intended allocation, with the rest redistributed. After that, a list of 803,093 addresses was published, and a bounty phase let people report other sybils. In that model there was no general 'I was wrongly flagged' appeal, but some projects do open a verification form where flagged users submit evidence and the team reviews it before the final list.",
          "Other projects run an appeals window for a week or two after publishing a preliminary sybil list. The form usually asks for the wallet address, the reason you believe the flag is wrong and evidence links (block explorer transaction hashes, screenshots of positions, a public profile). Some projects only reconsider wallets in specific categories — for example, those who used a shared exchange withdrawal but have substantial genuine trading history."
        ],
        table: {
          head: [
            "Process",
            "How it works",
            "What the user does"
          ],
          rows: [
            [
              "Self-report",
              "Confirm sybil status for a reduced allocation (LayerZero: 15%)",
              "Connect wallet, sign message, accept reduced allocation"
            ],
            [
              "Appeal / verification form",
              "Flagged users submit evidence for review",
              "Provide address, reason and evidence links before the deadline"
            ],
            [
              "Bounty report",
              "Community reports sybil clusters (LayerZero: 10% of allocation)",
              "Report at least the required number of addresses with methodology"
            ],
            [
              "No process",
              "Final list published with no appeal",
              "No official route; do not pay third parties"
            ]
          ]
        }
      },
      {
        h: "Building an evidence file",
        p: [
          "If a form exists, the evidence that helps is the evidence that shows you are a person using a protocol rather than a script running a farm. Gather a list of your wallet's transactions with dates and hashes, showing varied amounts, different protocols and activity spread over time. Show positions held (LP, lending deposits, staking), a history of related wallets you own with distinct funding, and any public identity link (social accounts, ENS name, portfolio page) that ties the wallet to you.",
          "Be honest and concise. If you did use multiple wallets for legitimate reasons, explain the reason and show they were funded and used distinctly. If you did farm, the self-report route may be the only option. Do not fabricate evidence; the data is on-chain and falsifying it only weakens your case."
        ],
        code: {
          lines: [
            "# evidence checklist for a sybil appeal:",
            "#   wallet address(es) involved",
            "#   transaction list with hashes and dates",
            "#   positions held over time (LP / lending / staking)",
            "#   funding sources for each wallet (distinct, explainable)",
            "#   public identity link (social profile, ENS, portfolio)",
            "#   statement of what the activity was and why it was genuine",
            "#",
            "# channels: use the project's official form/blog/X only",
            "# never pay a 'fixer' or share a seed phrase"
          ]
        }
      },
      {
        h: "What to do if there is no appeal",
        p: [
          "If the project has published a final list with no appeal route, accept that your wallet is not eligible for this distribution and be wary of anyone who says otherwise. In particular, ignore DMs offering to whitelist your address for a fee, Telegram 'support' agents asking for a wallet verification signature, and sites that promise to restore eligibility. A signature can be used to drain your wallet, and no third party can change a project's eligibility list.",
          "Keep the wallet and its history intact for potential future distributions, follow the project's official channels in case a second round or appeal opens, and adjust your future farming habits — use distinct funding sources, avoid known farming tools, and keep activity varied — so future filters are less likely to catch you."
        ],
        ul: [
          "<b>Check official channels for an appeal window.</b> It is often short.",
          "<b>Evidence over argument.</b> On-chain history, positions and funding show genuine use.",
          "<b>Self-report is for actual farmers.</b> Reduced allocation versus nothing.",
          "<b>Ignore paid fixers.</b> Only the project can change its list."
        ],
        warn: "Scammers monitor sybil-list announcements and contact flagged users pretending to be project support offering to 'whitelist' them. No legitimate appeal asks for your seed phrase, a payment, or a signature that transfers assets."
      }
    ],
    faq: [
      {
        q: "Can I appeal if my wallet was wrongly flagged as sybil?",
        a: "Only if the project offers an appeal process. Check the project's official blog, docs and claim page for a form and deadline. Some projects run appeals for a short window; others publish a final list with no appeal."
      },
      {
        q: "What evidence should I provide in a sybil appeal?",
        a: "Transaction history with hashes and dates showing varied, genuine activity; positions held over time; distinct funding sources for each wallet; and any public identity link. Be concise and accurate, since the underlying data is on-chain."
      },
      {
        q: "What was LayerZero's sybil self-report process?",
        a: "In 2024 LayerZero gave suspected sybils 14 days to self-report for 15% of their intended allocation, then published a list of 803,093 addresses and opened a bounty phase paying 10% of a sybil's allocation for reports of at least 20 addresses."
      },
      {
        q: "Someone offered to fix my airdrop eligibility for a fee — is that real?",
        a: "No. It is a scam. Only the project can change its eligibility list, and no legitimate appeal asks for payment, a seed phrase or a signature that transfers assets."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-sybil-filter-how-detected.html",
        t: "How sybil filters work",
        d: "The signals that can put a genuine wallet near a cluster."
      },
      {
        h: "/qa/crypto-airdrop-claim-says-not-eligible-but-listed.html",
        t: "Listed but not eligible",
        d: "Checking whether the issue is a stale proof rather than a filter."
      },
      {
        h: "/qa/crypto-fake-exchange-support-telegram-dm.html",
        t: "Fake support DMs",
        d: "How scammers impersonate support to steal wallets."
      }
    ]
  },
  {
    slug: "crypto-airdrop-quest-platform-galxe-zealy-value",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Quests",
    question: "Are quest-platform airdrops like Galxe and Zealy worth doing?",
    shortQ: "Usually they are low-value and heavily filtered: quests reward social tasks and on-chain actions with points or OATs, and projects know that quest-only wallets are numerous and cheap to create, so airdrop allocations to quest participants are often small, capped or excluded. The bigger risks are the wallet connections and signatures quests request, and the time cost relative to a modest allocation.",
    title: "Galxe and Zealy Quest Airdrops: Are They Worth It? | AutoCat",
    desc: "Quest platforms like Galxe and Zealy reward tasks with points or badges, but quest-only wallets are filtered and allocations are small. How to judge the value and safety.",
    keywords: "galxe airdrop worth it, zealy airdrop value, quest platform airdrop, galxe quests reward, zealy quest airdrop, layer3 quests airdrop, airdrop quest farming",
    lede: "Quest platforms such as Galxe, Zealy and Layer3 host campaigns where a project asks users to follow an account, join a Discord, mint a badge or make a small on-chain transaction in exchange for points or completion records. They are a cheap way for projects to build an audience, and many airdrop hunters spend hours on them. The rewards for quest-only participation are typically small, and projects increasingly discount or exclude wallets whose only activity is quests.",
    short: [
      {
        b: "Quest-only wallets are filtered.",
        t: "A wallet whose only activity is claiming quest badges or doing minimum transactions looks like a farmer; projects often require mainnet activity, deposits or volume beyond quests to qualify for a meaningful allocation."
      },
      {
        b: "Allocations are small and capped.",
        t: "Quest points or OATs are usually an entry-level tier: rewards are small amounts per wallet, capped per user, or a share of a small quest pool rather than a large airdrop."
      },
      {
        b: "Quests carry wallet risk.",
        t: "Quests ask you to connect a wallet, sign messages or make transactions; a malicious campaign can request an approval or signature that drains funds, and some fake quest pages imitate real platforms."
      }
    ],
    blocks: [
      {
        h: "What quest platforms actually measure",
        p: [
          "Galxe (now often referred to as Galxe or Galxe Passport/Quest), Zealy and Layer3 host campaigns run by projects. Users complete tasks — social follows, Discord joins, token holdings, a mint or a swap — and the platform records completion in a profile, often as an NFT badge (OAT) or points. The project defines the reward: sometimes a whitelist spot, sometimes a small token allocation, sometimes entries into a raffle.",
          "The problem for farmers is supply: thousands of wallets can complete the same social tasks in minutes, so the project learns little about who is genuine and the per-wallet reward is usually small. Projects that do airdrop to quest participants often tie it to a separate on-chain activity threshold (deposit, trade, hold) so that the quest is only a bonus, not the qualification itself."
        ],
        table: {
          head: [
            "Quest type",
            "Effort",
            "Likely value"
          ],
          rows: [
            [
              "Social follows / Discord join",
              "Minutes; no on-chain cost",
              "Very low; heavily farmed and discounted"
            ],
            [
              "Badge / OAT mint",
              "Small gas fee",
              "Low; badge alone rarely qualifies for a large allocation"
            ],
            [
              "On-chain swap / deposit / bridge",
              "Gas + real funds at risk",
              "Higher; also counts as genuine activity if done purposefully"
            ],
            [
              "Quiz / educational task",
              "Minutes",
              "Bonus points at most"
            ],
            [
              "Raffle entry",
              "Small cost",
              "Expected value low; occasionally a win"
            ]
          ]
        }
      },
      {
        h: "How to judge a campaign before spending time",
        p: [
          "Read the campaign page for the reward: is it a guaranteed allocation, a points multiplier, a raffle or a whitelist spot? Is there a token or product behind the project, or just a claim? Check the project's official channels to confirm the campaign is real — fake quest pages imitate Galxe/Zealy interfaces to capture wallet connections. Look at whether the campaign requires an on-chain deposit or swap: if it does, the cost is real and the reward may not cover it.",
          "Also check the platform's own security: connecting a wallet to a quest platform grants a connection, not access to funds, but the campaign's dApp may request signatures or approvals. Use a dedicated low-balance wallet for quests, never a main wallet with large balances, and revoke approvals after quests."
        ],
        code: {
          lines: [
            "# evaluating a quest campaign:",
            "#   1. reward type: allocation / points / raffle / whitelist",
            "#   2. is the project real? confirm via its official X / site",
            "#   3. on-chain cost: gas, deposit, swap fees, price risk",
            "#   4. expected value = reward value * probability - cost",
            "#   5. wallet hygiene: separate low-balance wallet; revoke after",
            "",
            "# red flags:",
            "#   - quest asks for seed phrase or a blind signature",
            "#   - 'claim' page from a direct message or search ad",
            "#   - requires a large deposit for a small reward"
          ]
        }
      },
      {
        h: "What to do instead if you want an airdrop",
        p: [
          "A real protocol's airdrop typically rewards genuine use: deposits, trading, liquidity, holding over time. Pursuing that with one main wallet is more likely to qualify than collecting badges across dozens of campaigns. Use quests as a small bonus on top of genuine activity, not as the strategy itself. If you do quests, keep them on a dedicated wallet with only the gas needed and never mix them with the wallet that holds your main assets.",
          "Watch the cost: completing a hundred quests with small swap or bridge transactions costs gas and fees and leaves a long trail of tiny identical transactions — exactly the pattern filters discount. Time spent on quests may be worth more spent learning one protocol well and using it meaningfully."
        ],
        ul: [
          "<b>Quest-only is low value.</b> Reward pools are small and filtered.",
          "<b>Check the reward type.</b> Guaranteed allocation, points, raffle or whitelist.",
          "<b>Use a dedicated wallet.</b> Low balance, revoke approvals after.",
          "<b>Verify the campaign.</b> Fake quest pages imitate real platforms."
        ],
        warn: "Fake quest pages and malicious campaigns are common on and off legitimate platforms. Connecting a wallet and signing a transaction or approval on a campaign you have not verified can drain the wallet. Use a small dedicated wallet and never enter a seed phrase."
      }
    ],
    faq: [
      {
        q: "Are Galxe and Zealy quests worth doing for airdrops?",
        a: "Usually the allocation for quest-only participation is small and heavily discounted, because thousands of wallets complete the same tasks. You can do them as a bonus, but the cost in time, gas and wallet risk may exceed the reward."
      },
      {
        q: "Do quest badges qualify for airdrops?",
        a: "Sometimes as one small factor, but most meaningful allocations are tied to on-chain activity such as deposits, trading volume or holdings. A wallet whose only activity is claiming quest badges is often filtered out."
      },
      {
        q: "Are quest platforms safe to connect my wallet to?",
        a: "Connecting to a reputable quest platform does not hand over funds, but the campaign's dApp may ask for signatures, approvals or transactions. Use a dedicated low-balance wallet, verify the campaign from official channels, and revoke approvals afterwards."
      },
      {
        q: "How do I spot a fake quest campaign?",
        a: "Check whether the campaign is listed on the project's official channels; beware links from DMs, search ads or comments; reject anything asking for a seed phrase or a signature over assets; and be suspicious of campaigns promising a large payout for a small deposit."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-points-program-how-works.html",
        t: "How points programs work",
        d: "How quest points fit into a project's scoring and conversion."
      },
      {
        h: "/qa/crypto-airdrop-official-contract-check-fake-site.html",
        t: "Verify an official claim site",
        d: "How to check a campaign or claim page is genuine."
      },
      {
        h: "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        t: "Fake airdrop NFT burn scam",
        d: "Why quest-like mint and burn requests can be drainers."
      }
    ]
  },
  {
    slug: "crypto-airdrop-referral-multi-account-farming",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Referral",
    question: "Is it safe to open multiple accounts to farm a referral airdrop bonus?",
    shortQ: "No — it usually violates the terms and is one of the easiest patterns to detect. Self-referral loops and clusters of accounts created to farm referral bonuses show up in referral graphs, funding sources and KYC data, and programs commonly claw back bonuses and disqualify every account in the cluster. On exchanges, multiple accounts also risk a permanent ban and forfeiture of balances.",
    title: "Multi-Account Referral Farming: Airdrop Risk | AutoCat",
    desc: "Opening multiple accounts to farm referral bonuses is easy to detect and usually violates terms. How referral graphs expose self-referral and the downside of disqualification.",
    keywords: "airdrop referral farming, self referral multi account, multi account airdrop ban, referral bonus farming risk, exchange multiple accounts terms, referral sybil",
    lede: "Referral bonuses are designed to bring new, independent users. A common shortcut is to create the 'referred' accounts yourself, using the same computer, the same funding or the same identity. Programs anticipate this: the referral graph shows one referrer with dozens of accounts that share funding, timing and behaviour, and the terms usually forbid multiple accounts and self-referral. The expected value is poor because the downside is losing all the bonuses and possibly the whole account.",
    short: [
      {
        b: "The referral graph makes it visible.",
        t: "A referrer linked to many accounts whose funding, timing or device patterns match is the textbook shape of a self-referral cluster; analytics tools and project teams read referral graphs directly."
      },
      {
        b: "Terms prohibit it and allow clawbacks.",
        t: "Exchange and airdrop terms typically limit one account per person and ban self-referral; when detected, programs void the bonuses, disqualify the accounts and may freeze or close exchange accounts."
      },
      {
        b: "KYC links exchange accounts.",
        t: "On exchanges, each account must pass identity verification, so opening several accounts in one name is a terms violation discovered at KYC or at withdrawal; the consequence is heavier than on a pure on-chain program."
      }
    ],
    blocks: [
      {
        h: "Why multi-account referral farming is easy to spot",
        p: [
          "A referral program creates a graph: each new user points back to a referrer. A legitimate referrer has a spread of independent accounts with different funding sources, different time patterns and different behaviour. A self-referrer usually shows a star: many accounts funded from the same wallet or exchange withdrawal, created in a short period, transacting in similar amounts and often using the same IP or device fingerprints.",
          "Projects and analytics firms also look at identity data where available: exchange KYC, self-reported regional restrictions, email domains, wallet-connect sessions. On-chain, the same signals as any sybil filter apply — common funder, timing correlation, identical amounts, farming tools. Referral bonuses are often specifically flagged for review before payout precisely because they are a known target."
        ],
        table: {
          head: [
            "Signal",
            "Legitimate referrals",
            "Self-referral farming"
          ],
          rows: [
            [
              "Funding source",
              "Different sources for each user",
              "Same wallet or exchange withdrawal funds many"
            ],
            [
              "Timing",
              "Spread across days/weeks",
              "Accounts created in a burst"
            ],
            [
              "Behaviour",
              "Varied amounts and activity",
              "Similar minimum activity on each account"
            ],
            [
              "Identity / KYC",
              "Distinct verified identities",
              "Same identity, same device or IP"
            ],
            [
              "Payout outcome",
              "Bonuses paid normally",
              "Clawback, disqualification, account closure"
            ]
          ]
        }
      },
      {
        h: "Consequences if detected",
        p: [
          "In a pure airdrop program, the project can remove the cluster from the allocation — the referrer and the referred accounts lose eligibility — and there is usually no appeal for terms violations. In an exchange referral program, the exchange can reverse the bonuses, freeze the account pending review, close the account and forfeit balances, and it can share risk signals across related accounts. On some venues, multiple accounts are grounds for a permanent ban.",
          "Referral farming also creates real risk for the honest referrer: a link shared publicly can be used by farmers and bots; if those sign-ups later get flagged, the referrer's rewards may be reviewed or clawed back. If you share a referral link, share it with people you actually know rather than spamming public channels."
        ],
        code: {
          lines: [
            "# how a self-referral cluster looks in the graph:",
            "#   referrer R",
            "#     ├─ A1 funded from R's wallet",
            "#     ├─ A2 funded from same exchange batch",
            "#     ├─ A3 created 2 minutes after A2",
            "#     └─ ... all doing the same minimum action",
            "#",
            "# vs legitimate referral:",
            "#   R -> independent users with their own funding/timing"
          ]
        }
      },
      {
        h: "What to do instead",
        p: [
          "If you want to benefit from a referral program, refer real people you know who are genuinely interested, and make sure they sign up and use the product for their own purposes. For your own activity, use a single account and one main wallet; the modest extra bonus from fake accounts is not worth the risk of losing all eligibility and access.",
          "If you manage a community or a team that legitimately runs multiple accounts (for example a business treasury and an operating wallet), check the program's terms for whether multiple entities are allowed and how to register them. Some programs have business or institutional tiers that allow distinct accounts with disclosure; acting within the terms is safer than hoping not to be caught."
        ],
        ul: [
          "<b>Terms ban it.</b> One account per person is standard; violations allow clawbacks.",
          "<b>Referral graphs are transparent.</b> Shared funding and timing expose the cluster.",
          "<b>KYC makes exchange farming riskier.</b> Multiple accounts in one name can mean a ban.",
          "<b>Refer real people.</b> Honest referrals are paid without clawback risk."
        ],
        warn: "Opening multiple accounts to farm referral bonuses can cost you all the bonuses and the account itself. On exchanges, a ban can mean forfeiting access to your balances — a far larger loss than the referral bonus."
      }
    ],
    faq: [
      {
        q: "Is it allowed to create multiple accounts for a referral airdrop?",
        a: "Usually not. Terms commonly limit one account per person and prohibit self-referral. Programs can detect clusters through funding, timing and identity signals, and claw back bonuses or disqualify the accounts."
      },
      {
        q: "How do projects detect self-referral?",
        a: "The referral graph shows a referrer connected to many accounts that share funding sources, creation timing and activity patterns. KYC data, device and IP fingerprints and on-chain cluster analysis add evidence."
      },
      {
        q: "What happens if an exchange finds multiple accounts?",
        a: "The exchange can reverse referral bonuses, freeze the account for review, close it and forfeit balances, and may ban the person permanently. Multiple accounts in one name are a terms violation discovered at KYC or withdrawal."
      },
      {
        q: "Can a genuine referrer lose rewards if their referrals get flagged?",
        a: "Yes. If referred accounts are filtered as sybil, the referrer's related rewards can be reviewed or clawed back. Refer people you actually know rather than sharing links in public channels."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-sybil-cluster-same-funding-source.html",
        t: "Same funding source and clusters",
        d: "Why shared funding exposes multi-account clusters."
      },
      {
        h: "/qa/crypto-airdrop-sybil-filter-how-detected.html",
        t: "How sybil filters work",
        d: "The signals behind referral and cluster disqualifications."
      },
      {
        h: "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        t: "Bundled vs organic wallets",
        d: "On-chain clustering in token launches."
      }
    ]
  },
  {
    slug: "crypto-airdrop-hyperliquid-hype-distribution-history",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Case Study",
    question: "How did Hyperliquid distribute HYPE at its token launch?",
    shortQ: "HYPE's genesis event on 29 November 2024 distributed 31% of the 1 billion max supply — 310 million tokens, fully unlocked — to eligible points holders as the genesis airdrop. Another 38.888% went to future emissions and community rewards, 23.8% to core contributors locked for a year after genesis, 6.0% to the Hyper Foundation budget, 0.3% to community grants and 0.012% to HIP-2, with no allocations for private investors, centralised exchanges or market makers.",
    title: "How Hyperliquid Distributed HYPE at Launch | AutoCat",
    desc: "Hyperliquid's HYPE genesis on 29 Nov 2024 sent 31% of 1B supply to points holders, fully unlocked, with no private investor or market maker allocations. The tokenomics.",
    keywords: "hyperliquid hype airdrop, hype genesis distribution, hype tokenomics, hyperliquid points airdrop, hype launch allocation, hyperliquid sybil points",
    lede: "Hyperliquid's HYPE launch is one of the most cited community airdrops in crypto. The Hyper Foundation announced the genesis event for 07:30 UTC on 29 November 2024 with a max supply of 1 billion HYPE, and 31% of it — 310 million tokens — went to eligible points holders, fully unlocked at launch. There were no allocations for private investors, centralised exchanges or market makers, a structure meant to make the distribution genuinely community-owned.",
    short: [
      {
        b: "31% went to points holders.",
        t: "310,000,000 HYPE were allocated to eligible participants in the genesis event, fully unlocked at launch; undistributed genesis tokens moved to future emissions and community rewards."
      },
      {
        b: "38.888% reserved for future emissions and community rewards.",
        t: "388,880,000 unminted HYPE are reserved for future emissions and community rewards, the largest single allocation in the distribution."
      },
      {
        b: "No private investor, CEX or market maker allocation.",
        t: "Core contributors received 23.8% locked for one year after genesis, the Hyper Foundation 6.0%, community grants 0.3% and HIP-2 0.012%; there were no allocations to private investors, centralised exchanges or market makers."
      }
    ],
    blocks: [
      {
        h: "The genesis distribution at a glance",
        p: [
          "The Hyper Foundation's HYPE Genesis announcement (28 November 2024) set the genesis event at 07:30 UTC on 29 November 2024 and the max supply at 1,000,000,000 HYPE. The distribution: 38.888% to future emissions and community rewards; 31.0% to the genesis distribution; 23.8% to current and future core contributors; 6.0% to the Hyper Foundation budget; 0.3% to community grants; 0.012% to HIP-2 (Hyperliquidity). The foundation said 76.2% of tokens go to the community.",
          "Core contributor tokens were locked for one year after genesis, with most vesting schedules completing between 2027 and 2028 and some continuing after 2028. The genesis distribution strictly excluded core contributors. The foundation stated there were no allocations for private investors, centralised exchanges or market makers. Reports around the launch also noted that some ~100 sybil farmers had points reduced before the distribution."
        ],
        table: {
          head: [
            "Allocation",
            "Share",
            "Tokens",
            "Notes"
          ],
          rows: [
            [
              "Future emissions & community rewards",
              "38.888%",
              "388,880,000",
              "Unminted, reserved for future rewards"
            ],
            [
              "Genesis distribution (points holders)",
              "31.0%",
              "310,000,000",
              "Fully unlocked at launch; undistributed portion to future emissions"
            ],
            [
              "Core contributors",
              "23.8%",
              "238,000,000",
              "Locked for 1 year after genesis; vesting 2027–2028+"
            ],
            [
              "Hyper Foundation budget",
              "6.0%",
              "60,000,000",
              "Operational budget"
            ],
            [
              "Community grants",
              "0.3%",
              "3,000,000",
              "Grants for builders"
            ],
            [
              "HIP-2 (Hyperliquidity)",
              "0.012%",
              "120,000",
              "Liquidity commitment"
            ]
          ]
        }
      },
      {
        h: "How the points ledgers worked",
        p: [
          "Before HYPE existed, Hyperliquid rewarded usage with points rather than a token. Traders earned points through activity on the platform — trading volume, using different features, holding assets and later vault and staking activity — and the points were tracked off-chain in the project's ledger. When the token launched, the genesis distribution converted points into HYPE for eligible participants, with the distribution excluding core contributors and filtering sybil farmers.",
          "Because the points were off-chain and the conversion happened at launch, the process was closer to a retroactive airdrop than to an ex-ante points program with a published rate. Users could see their points on the platform, but the conversion ratio and final eligibility were announced at the genesis. This is a common pattern: early users are rewarded based on recorded activity, and the project retains the ability to filter abuse before distribution."
        ],
        code: {
          lines: [
            "# HYPE genesis summary (Hyper Foundation, Nov 2024):",
            "#   max supply     = 1,000,000,000 HYPE",
            "#   genesis event  = 2024-11-29 07:30 UTC",
            "#   genesis dist.  = 31.0% = 310,000,000 (points holders, unlocked)",
            "#   future emissions/community = 38.888% (388,880,000)",
            "#   core contributors = 23.8% (1-year lock, vesting 2027-2028+)",
            "#   Foundation = 6.0% ; grants = 0.3% ; HIP-2 = 0.012%",
            "#   no allocations: private investors, CEX, market makers"
          ]
        }
      },
      {
        h: "Lessons from the distribution",
        p: [
          "The HYPE launch is a case study in how a large, transparent community distribution can build goodwill: a single fully unlocked allocation to users, no private investor tranche and a substantial reserve for future community rewards. It also shows the importance of sybil filtering even for a points-based distribution — the project reduced points for suspected farmers before launch — and the concentration of a large share in future emissions that will be distributed over time.",
          "For a trader looking at similar launches, the questions are the same as for any tokenomics: what share is circulating at launch, who holds the locked allocations and when they unlock, and how the future-emissions pool will be distributed. HYPE's circulating supply at genesis was the 310 million genesis allocation plus the small HIP-2 and grants amounts; the larger future-emissions pool is released over time under the protocol's rules."
        ],
        ul: [
          "<b>31% fully unlocked to users.</b> The genesis distribution went to points holders at launch.",
          "<b>No private investors or market makers.</b> A distribution designed to be community-owned.",
          "<b>Contributor tokens locked a year.</b> Vesting extends into 2028 and beyond.",
          "<b>Sybil filtering before launch.</b> Points of farmed wallets were reduced."
        ],
        warn: "A large community airdrop does not guarantee price. HYPE's value depends on the protocol's continued use, and the future-emissions pool of 38.888% is supply that will enter circulation over time. Judge any airdrop by its float and unlock schedule, not only its headline percentage."
      }
    ],
    faq: [
      {
        q: "How much HYPE was airdropped at launch?",
        a: "310,000,000 HYPE — 31% of the 1 billion max supply — was allocated to eligible points holders in the genesis distribution on 29 November 2024, fully unlocked at launch."
      },
      {
        q: "Who got HYPE in the genesis distribution?",
        a: "Eligible participants who had earned Hyperliquid points through activity on the platform. Core contributors were excluded from the genesis distribution; some sybil farmers had points reduced before launch."
      },
      {
        q: "Were there private investor allocations for HYPE?",
        a: "No. The Hyper Foundation stated there were no allocations for private investors, centralised exchanges or market makers. Core contributors received 23.8% locked for one year, the Foundation 6.0%, grants 0.3% and HIP-2 0.012%."
      },
      {
        q: "What is the HYPE future emissions allocation?",
        a: "38.888% of the supply — 388,880,000 unminted HYPE — is reserved for future emissions and community rewards. Undistributed genesis tokens were also moved to that pool."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-points-program-how-works.html",
        t: "How points become tokens",
        d: "How off-chain points ledgers convert into a launch allocation."
      },
      {
        h: "/qa/crypto-airdrop-retroactive-vs-points-ex-ante.html",
        t: "Retroactive vs points airdrops",
        d: "How HYPE's points-based genesis compares with ex-ante programs."
      },
      {
        h: "/qa/crypto-hyperliquid-usdc-arbitrum-bridge.html",
        t: "Hyperliquid USDC bridge",
        d: "How USDC reaches the Hyperliquid venue where points were earned."
      }
    ]
  },

  {
    slug: "crypto-airdrop-dydx-trading-rewards-epochs",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Rewards",
    question: "How do dYdX v4 trading rewards work?",
    shortQ: "dYdX v4 pays trading rewards automatically to traders in DYDX, per block, with no claim step: the formula multiplies taker or maker volume by the applicable fee rate (after maker rebates and affiliate fee share), applies a governance-set constant C and a protocol revenue-share adjustment, and pays out of the Rewards Treasury. Governance voted to set C to 0, so direct trading rewards are effectively off while fee rebates and revenue share continue to apply; check the live parameters.",
    title: "dYdX v4 Trading Rewards Explained | AutoCat",
    desc: "dYdX v4 trading rewards are paid per block in DYDX from a Rewards Treasury, proportional to fees paid, with a governance-set C constant now voted to 0.",
    keywords: "dydx v4 trading rewards, dydx trading rewards how it works, dydx rewards treasury, dydx C constant, dydx maker rebate, dydx trading rewards 0",
    lede: "dYdX v4's trading rewards are protocol-level, not a campaign: the chain continuously distributes DYDX from a Rewards Treasury to traders based on the fees they pay, with no need to claim. The rules are open source and governed by DYDX holders, which means the parameters — including a constant C that scales the rewards — can change by vote. At the time of writing, governance had set C to zero, so the direct trading-reward stream pays nothing while other fee mechanics such as maker rebates remain in place.",
    short: [
      {
        b: "Rewards are automatic and per block.",
        t: "The protocol calculates a trader's reward after each successful trade and distributes DYDX directly to the trader's dYdX Chain address per block; there is no manual claim step."
      },
      {
        b: "The formula is fee-based.",
        t: "Taker rewards use taker volume × (taker fee rate − max maker rebate − max affiliate share) × C × (1 − protocol revenue share); maker rewards use maker volume × positive maker fees × C × (1 − revenue share)."
      },
      {
        b: "Governance sets C — currently 0.",
        t: "The constant C scales the reward stream and the community has voted to set it to 0, so direct trading rewards are effectively paused; fee rebates and revenue share still apply. Query the network or docs for the live value."
      }
    ],
    blocks: [
      {
        h: "The mechanics from the dYdX docs",
        p: [
          "dYdX's documentation describes trading rewards as a protocol module funded from a Rewards Treasury account, into which tokens vest from a vesting account. Each block the protocol transfers new tokens into the treasury and distributes an amount A to traders proportional to their rewards score, which is derived from the fees they paid in that block. The design goals were that self-trading should not be profitable, rewards should be proportional to fees paid, deterministic, settled every block, and capped at the protocol's net trading fees for the block.",
          "The formula has components for taker and maker volume, fee rate, maker rebates, affiliate fee share, protocol revenue share and the constants C. Taker rewards = taker volume × (taker fee rate − max maker rebate − max possible affiliate taker fee share) × C × (1 − protocol revenue share rate). Maker rewards = maker volume × (positive maker fees) × C × (1 − revenue share rate). The constant C is set by governance; the docs note the community voted to set C to 0, so direct trading rewards from this formula are currently zero."
        ],
        table: {
          head: [
            "Term",
            "Meaning",
            "Set by"
          ],
          rows: [
            [
              "Rewards Treasury (T)",
              "Account holding tokens available for distribution",
              "Governance / vester account parameters"
            ],
            [
              "DYDX denom",
              "Token paid as trading rewards",
              "Governance"
            ],
            [
              "Constant C",
              "Proportion (ppm) that fees are multiplied by to get max rewards",
              "Governance — currently 0"
            ],
            [
              "Protocol revenue share",
              "Share routed to MegaVault / Treasury subDAO / market mapper",
              "Governance"
            ],
            [
              "Maker rebate",
              "Max rebate subtracted from taker fee before rewards",
              "Governance / fee schedule"
            ],
            [
              "Distribution",
              "Per block, automatic to the trader's dYdX address, no claim",
              "Protocol"
            ]
          ]
        }
      },
      {
        h: "A worked example and what C = 0 means",
        p: [
          "The docs give an illustrative calculation with C = 0.4: a taker with $1M of 30-day volume at a 0.04% taker fee, a 0.011% max maker rebate and a 50% affiliate fee share has a reward of $1M × (0.0004 − 0.00011 − 0.0002) × 0.4 × (1 − 0.6) = $18 in DYDX against about $400 of fees. With C = 0, the same formula gives zero direct rewards. The docs add that with C reduced to 0, traders now get rebates directly instead of C-constant trading rewards.",
          "That means a trader looking at dYdX should check the live fee schedule and rebates rather than expecting a trading-reward payout. The parameters are on-chain and can be queried through the network's API or the docs; the governance forum records any proposal to change C or the revenue share. Because rewards were designed to be at most a share of net trading fees, they were never a profit source on their own — trading costs were always the dominant factor."
        ],
        code: {
          lines: [
            "# dYdX v4 trading rewards (from the docs):",
            "#   taker reward = taker_volume * (taker_fee - max_maker_rebate",
            "#                  - max_affiliate_share) * C * (1 - revenue_share)",
            "#   maker reward = maker_volume * positive_maker_fees * C * (1 - revenue_share)",
            "",
            "# example (illustrative, C = 0.4):",
            "#   taker volume $1,000,000 ; taker fee 0.0004",
            "#   maker rebate 0.00011 ; affiliate share 0.0002 ; revenue share 0.6",
            "#   reward = 1,000,000 * (0.0004 - 0.00011 - 0.0002) * 0.4 * 0.4",
            "#          = 18 USDC equivalent in DYDX",
            "#",
            "# current: C has been voted to 0 -> direct trading rewards are 0"
          ]
        }
      },
      {
        h: "Where the rewards went and how to check the current state",
        p: [
          "Because the parameters live on-chain, the authoritative source is the network itself: query the rewards module parameters or read the dYdX docs and governance proposals for the current values of C, the revenue share and the denom. The dYdX blog also explains the reasoning behind setting C to 0: the rewards were designed to avoid the protocol overspending on trading incentives, and the community ultimately chose to give traders fee rebates directly rather than inflation-funded rewards.",
          "For a trader comparing venues, this means dYdX's cost should be evaluated on its fee schedule, maker rebates and the value of staking DYDX (fees are distributed to validators and stakers), rather than on a trading-reward APY. Staking rewards from trading fees are separate from trading rewards: all trading fees collected by the protocol are distributed to validators and stakers, and DYDX holders who stake can claim their staking rewards."
        ],
        ul: [
          "<b>Automatic per block.</b> No claim step; rewards went straight to the trader's dYdX address.",
          "<b>Fee-proportional by design.</b> Rewards were capped by fees paid, not a fixed yield.",
          "<b>C is currently 0.</b> Governance voted to set the multiplier to zero; check current values.",
          "<b>Staking rewards are separate.</b> Trading fees go to validators and DYDX stakers."
        ],
        warn: "Trading rewards parameters are governance-controlled and can change by vote. A formula or APY you read on a blog may be out of date — query the network or the current dYdX docs before relying on any reward figure."
      }
    ],
    faq: [
      {
        q: "How do dYdX v4 trading rewards work?",
        a: "The protocol calculates a reward each block from the fees a trader paid, applies a governance-set constant C and revenue-share adjustment, and distributes DYDX directly to the trader's dYdX Chain address — no claim needed."
      },
      {
        q: "Do dYdX trading rewards still pay?",
        a: "The docs note that governance voted to set the C constant to 0, so direct trading rewards are effectively zero while fee rebates and revenue share apply. Check the live on-chain parameters for the current state."
      },
      {
        q: "What is the C constant on dYdX?",
        a: "C is a governance-set multiplier (in ppm) that scales the maximum trading reward relative to fees paid. It was initially configured to a positive value and later voted to 0, changing the reward stream."
      },
      {
        q: "Do dYdX trading rewards need to be claimed?",
        a: "No. Trading rewards are distributed automatically per block to the trader's dYdX Chain address. Staking rewards, which come from protocol trading fees, are claimed by stakers from the distribution module."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-retroactive-vs-points-ex-ante.html",
        t: "Retroactive vs points airdrops",
        d: "How ongoing protocol rewards differ from a one-time airdrop."
      },
      {
        h: "/qa/crypto-airdrop-points-program-how-works.html",
        t: "How points programs work",
        d: "How pre-token ledgers convert to allocations."
      },
      {
        h: "/qa/crypto-dydx-v4-usdc-ibc-deposit.html",
        t: "dYdX v4 USDC deposit",
        d: "How USDC reaches dYdX v4 over IBC."
      }
    ]
  },
  {
    slug: "crypto-airdrop-restaking-points-on-points-double-count",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Points",
    question: "Why do restaking and LP positions earn points on top of points?",
    shortQ: "Points stack because several programs reward the same capital at different layers: depositing ETH into a liquid restaking token can earn EigenLayer points, the LRT's own points, the DeFi protocol's points where the LRT is used as collateral or liquidity, and a Pendle yield-token multiplier if you split the position. Each program counts the same underlying capital in its own ledger — which is why stacking is attractive and also why the programs cap, discount or filter stacked and leveraged positions.",
    title: "Restaking Points on Points and Double Counting | AutoCat",
    desc: "Restaking and LP positions can earn EigenLayer points, LRT points, DeFi points and Pendle multipliers on one deposit. How point stacking works and its risks.",
    keywords: "restaking points on points, eigenlayer points stacking, lrt points airdrop, pendle yt points leverage, points double counting restaking, lrt airdrop farming",
    lede: "A deposit of ETH can earn rewards in more than one program at once. Restake it through a liquid restaking token and you may earn EigenLayer points for the restaked ETH, points from the LRT issuer, points from a lending market that accepts the LRT as collateral, and a yield-token multiplier if you put the position into Pendle. Each ledger is separate and each may convert to its own future airdrop — which is why 'points on points' became the defining farming strategy of the restaking era.",
    short: [
      {
        b: "Each layer runs its own ledger.",
        t: "EigenLayer rewards restaked ETH with its own points; the LRT issuer (ether.fi, Renzo, Puffer and others) tracks its own points; the lending or DEX protocol using the LRT adds its own points — all counting the same deposited capital."
      },
      {
        b: "Yield tokens can multiply the exposure.",
        t: "Splitting a yield-bearing position into principal and yield tokens (Pendle PT/YT) can concentrate the points or yield exposure in the yield token, letting a smaller capital earn a larger share of a points program — at the cost of higher risk."
      },
      {
        b: "Stacked positions get capped or filtered.",
        t: "Projects know stacked and leveraged positions can multiply points without adding new capital, so many programs cap the contribution of borrowed or LRT-collateral funds, apply multipliers only up to a limit, or filter recursive loops as sybil or abusive."
      }
    ],
    blocks: [
      {
        h: "How the layers stack",
        p: [
          "EigenLayer lets ETH holders restake their ETH (or liquid staking tokens) to secure actively validated services (AVSs) and earn restaking rewards and points. A liquid restaking token (LRT) issuer accepts ETH or stETH, restakes it via EigenLayer and issues a token (e.g. eETH/weETH, ezETH, pufETH) that represents the restaked position and can be used in DeFi. Using an LRT as collateral on a lending market or in an LP earns that protocol's points or yield. Each layer records its own activity in its own off-chain points ledger.",
          "Pendle adds a further layer by tokenizing a yield-bearing asset into PT (principal token, redeemable 1:1 for the underlying at maturity) and YT (yield token, which captures the yield until maturity). Points programs sometimes follow the YT or the underlying balance, so a trader can buy YT to get points exposure with less capital — or sell the principal side to a buyer who wants a fixed yield. The leverage on points comes from the fact that the same underlying capital can back a larger YT position than a direct deposit would allow."
        ],
        table: {
          head: [
            "Layer",
            "What it counts",
            "Converted to"
          ],
          rows: [
            [
              "EigenLayer",
              "Restaked ETH securing AVSs",
              "Restaking rewards / future program allocations"
            ],
            [
              "LRT issuer",
              "ETH deposited into the LRT protocol",
              "Issuer points / token allocation"
            ],
            [
              "DeFi protocol (lending, DEX)",
              "LRT deposited as collateral or liquidity",
              "Protocol points / yield"
            ],
            [
              "Pendle YT",
              "Yield-bearing position until maturity",
              "Points and yield exposure with leverage"
            ],
            [
              "Recursive loops",
              "Borrowed funds redeposited",
              "Often discounted or excluded"
            ]
          ]
        }
      },
      {
        h: "Risks that stack with the points",
        p: [
          "Every layer adds a smart-contract risk: an LRT, a lending market, a Pendle contract and EigenLayer's slashing conditions are separate failure points. Restaking also carries slashing risk — if the AVSs an operator serves are penalised, the restaked ETH can lose a portion. LRTs can trade below their fair value in stress (a depeg) because withdrawals are queued and the market discounts the delay. Leveraged loops on the LRT multiply both the points and the liquidation risk.",
          "The points themselves are uncertain: each program can change its rules, cap multipliers, convert at a low rate or filter stacked and leveraged wallets. A position built to maximise points across five programs can end up with five small allocations, some possibly zero, while paying fees, borrow interest and taking depeg risk throughout. Treat the points as one uncertain component of the return and size the position for the underlying risks."
        ],
        code: {
          lines: [
            "# stacked points example (illustrative):",
            "#   ETH -> restake via EigenLayer             -> EigenLayer points",
            "#   -> receive LRT (e.g. weETH)               -> LRT issuer points",
            "#   -> deposit LRT on lending market          -> lending protocol points",
            "#   -> deposit receipt token in Pendle YT     -> yield/points leverage",
            "#",
            "# risk checklist:",
            "#   smart contract risk per layer, slashing, LRT depeg,",
            "#   borrow interest on loops, rule changes, caps, sybil filters"
          ]
        }
      },
      {
        h: "How to think about the value",
        p: [
          "Estimate the points value as a range, not a number: the eventual token, its price and the conversion rate are unknown, and the program can change. Compare the cost (gas, borrow interest, swap and Pendle fees, the discount on PT/YT trades) with the expected value of the stacked points plus the underlying yield. If the position only makes sense if several programs all pay well, it is a high-variance bet.",
          "For most holders, a simpler position — restake for EigenLayer and LRT points without a leveraged loop — captures much of the stacking benefit with far less liquidation and depeg risk. If you do use Pendle or a lending loop, monitor the health factor and the LRT's market price, and remember that the points multipliers are usually applied to a capped base, so pouring borrowed funds in may earn nothing extra."
        ],
        ul: [
          "<b>Points stack, risks stack.</b> Each layer is a separate contract and failure point.",
          "<b>YT leverages points but adds price risk.</b> A smaller capital earns a larger YT exposure with liquidation and expiry risk.",
          "<b>Loops may earn nothing.</b> Many programs cap or discount borrowed and recursive funds.",
          "<b>Value is uncertain.</b> Token, price and conversion rate are all unknown until launch."
        ],
        warn: "Restaking and leveraged LRT positions can be slashed, depeg or be liquidated, and the points may convert to little or nothing. Do not loop borrowed funds into points farming without checking the program's caps and your liquidation buffer."
      }
    ],
    faq: [
      {
        q: "Why do restaking positions earn points from multiple programs?",
        a: "Because each program tracks the same deposited capital in its own off-chain ledger: EigenLayer rewards restaked ETH, the LRT issuer rewards deposits into its protocol, and the DeFi protocol using the LRT adds its own points. The layers stack on one deposit."
      },
      {
        q: "What does 'points on points' mean?",
        a: "It describes earning points from several protocols on the same capital — for example EigenLayer points, LRT issuer points and lending protocol points from one ETH deposit — and sometimes using Pendle YT to leverage the points exposure."
      },
      {
        q: "Are stacked points guaranteed to convert to tokens?",
        a: "No. Each program's conversion, rate and eligibility are announced later and can change, and stacked or leveraged wallets may be capped or filtered. Treat points as an uncertain bonus, not a guaranteed return."
      },
      {
        q: "What are the main risks of restaking for points?",
        a: "Smart-contract risk in each layer, EigenLayer slashing risk, LRT depeg risk if withdrawals are queued, borrow interest and liquidation risk on leveraged loops, and the risk that the points convert at a low value or not at all."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-points-program-how-works.html",
        t: "How points programs work",
        d: "How each layer's ledger converts to a future allocation."
      },
      {
        h: "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        t: "EigenLayer 7-day escrow",
        d: "Why restaked ETH takes a week to withdraw."
      },
      {
        h: "/qa/crypto-pendle-pt-yt-maturity-redemption.html",
        t: "Pendle PT/YT maturity",
        d: "How splitting a yield-bearing position into PT and YT works."
      }
    ]
  },
  {
    slug: "crypto-airdrop-proof-of-personhood-verification",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Sybil",
    question: "What is proof of personhood, and how do airdrops use it to stop sybils?",
    shortQ: "Proof of personhood is a way to show that a wallet belongs to a unique human without revealing who they are. Examples include World ID's zero-knowledge proof from an iris scan, Gitcoin/Human Passport's web-of-trust stamps and BrightID's social graph verification. Airdrops can require a proof-of-personhood credential so that each person claims once, rather than filtering sybil clusters after the fact.",
    title: "Proof of Personhood and Airdrop Sybil Defense | AutoCat",
    desc: "Proof of personhood — World ID, Human Passport, BrightID — proves a wallet is a unique human without revealing identity. How airdrops use it to block sybils.",
    keywords: "proof of personhood crypto, world id airdrop, human passport gitcoin, brightid verification, sybil resistance airdrop, proof of humanity",
    lede: "Sybil filters try to spot fake accounts after the fact, but a proof-of-personhood credential tries to prevent them up front: each wallet proves it is backed by a distinct human, once. The proof is usually a zero-knowledge credential that reveals only 'this is a unique person' rather than a name. Projects can then distribute one share per verified human, which changes the economics of farming dramatically — a farmer needs a real person for every allocation.",
    short: [
      {
        b: "It proves uniqueness without identity.",
        t: "A person verifies once (iris scan, social graph or document stamps) and receives a credential their wallet can present; a zero-knowledge proof shows the wallet is backed by a verified human without revealing who."
      },
      {
        b: "Airdrops can require it instead of filtering.",
        t: "Instead of detecting sybil clusters, a program can require a proof-of-personhood credential to claim, capping allocations at one per verified person and making mass wallet farming impractical."
      },
      {
        b: "It has privacy and coverage trade-offs.",
        t: "Verification asks for a biometric, social or document check that some users will not accept; coverage is limited to users who can access a verification point, and credentials can be sold or rented unless the program guards against it."
      }
    ],
    blocks: [
      {
        h: "Common proof-of-personhood systems",
        p: [
          "Worldcoin/World ID verifies a person's uniqueness through an iris scan at an Orb device and issues a World ID credential; a wallet proves membership in the set of verified humans with a zero-knowledge proof, so the application learns only that the person is unique and verified. Gitcoin Passport (now Human Passport) builds a score from verified web2 and web3 identity stamps (social accounts, ENS, exchange attestations) to estimate whether a wallet is a real person. BrightID verifies identity through a social graph of connections and verifications. Other approaches include government ID attestations and biometric liveness checks.",
          "Each system makes a different trade-off between privacy, accessibility, forgery resistance and coverage. World ID has strong uniqueness but requires physical Orb verification and raises biometric privacy concerns. Passport is accessible online but gives a probabilistic score rather than a binary uniqueness proof. Social-graph systems are accessible but can be gamed by clusters. Airdrop programs choose the system that fits their users and jurisdiction — or skip proof of personhood and rely on post-hoc sybil filtering."
        ],
        table: {
          head: [
            "System",
            "How it verifies",
            "Trade-off"
          ],
          rows: [
            [
              "World ID (Worldcoin)",
              "Iris scan at an Orb; ZK proof of membership",
              "Strong uniqueness; physical access and biometric privacy concerns"
            ],
            [
              "Human Passport (Gitcoin)",
              "Score from identity stamps (social, web3)",
              "Accessible; probabilistic score, not binary uniqueness"
            ],
            [
              "BrightID",
              "Social graph of connections and verifications",
              "Accessible; depends on graph honesty"
            ],
            [
              "Government ID / KYC via exchange",
              "Document and liveness check by a provider",
              "Strong identity; requires disclosure and is jurisdiction-bound"
            ]
          ]
        }
      },
      {
        h: "How an airdrop uses the proof",
        p: [
          "In a proof-of-personhood airdrop, eligibility is conditioned on the wallet presenting a valid credential — for example, a World ID proof verified on-chain or by the claim backend, or a Passport score above a threshold. The claim then checks that the credential has not already been used for another claim by another wallet, which gives the program a one-person-one-allocation rule. This allows the project to be more generous per verified user because the total recipient count is bounded by real people.",
          "The design also raises new questions: how the project prevents credential rental or sales, whether one person can verify in multiple jurisdictions or with multiple systems, whether the proof is on-chain or held by the claim server, and how people outside the coverage of the verification system can participate. Many programs combine proof of personhood with activity criteria, so a verified human still needs genuine on-chain history."
        ],
        code: {
          lines: [
            "# proof-of-personhood claim flow (concept):",
            "#   1. user verifies once with the identity system (World ID, Passport)",
            "#   2. wallet receives a credential / proof",
            "#   3. claim contract or backend verifies the proof:",
            "#        - valid credential",
            "#        - this credential has not claimed before (nullifier)",
            "#   4. allocation released once per verified human",
            "#",
            "# key property: nullifier prevents the same human claiming twice",
            "# without revealing who the human is."
          ]
        }
      },
      {
        h: "Practical notes for users",
        p: [
          "If a program requires proof of personhood, verify with the official app or site linked from the project's docs — fake verification pages that harvest biometrics or seed phrases are a real risk. Understand what the verification system stores: World ID keeps biometric data on the person's device and issues a proof; Passport stores stamps in a wallet; KYC providers store documents. Only verify if you are comfortable with that system's privacy model.",
          "If you cannot or do not want to verify, you may still qualify through on-chain criteria in programs that offer multiple paths, or you may not be eligible for the personhood-gated portion. Do not buy or rent verified credentials — it violates the terms and can get the allocation clawed back, and credentials are often tied to a nullifier that flags reuse."
        ],
        ul: [
          "<b>Uniqueness, not identity.</b> A proof shows one person per wallet without revealing the person.",
          "<b>Nullifiers stop double claims.</b> The same credential cannot claim twice.",
          "<b>Verify only through official apps.</b> Fake verification pages harvest data and funds.",
          "<b>Coverage varies.</b> Not every region or user can access an Orb or a KYC provider."
        ],
        warn: "Never buy or rent a proof-of-personhood credential or share your verification code. Programs detect reused credentials with nullifiers, claw back allocations, and may ban the wallet. Fake verification sites can steal your biometrics or wallet."
      }
    ],
    faq: [
      {
        q: "What is proof of personhood in crypto?",
        a: "A credential that shows a wallet belongs to a unique human without revealing who they are. It can be a zero-knowledge proof from World ID, a score from Human Passport or a social-graph verification like BrightID."
      },
      {
        q: "How do airdrops use proof of personhood?",
        a: "They require a valid credential to claim and use a nullifier so the same person cannot claim twice. This caps allocations at one per verified human and makes mass wallet farming impractical without detecting sybil clusters after the fact."
      },
      {
        q: "Is World ID safe to use?",
        a: "World ID's design keeps biometric data on the user's device and issues zero-knowledge proofs of uniqueness, but it requires an iris scan at an Orb and raises biometric privacy questions. Verify only through the official app and understand what the system stores."
      },
      {
        q: "Can I buy a verified Passport or World ID?",
        a: "No. Buying or renting credentials violates program terms, credentials are tied to nullifiers that flag reuse, and the allocation can be clawed back. Verify yourself if you choose to participate."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-sybil-filter-how-detected.html",
        t: "How sybil filters work",
        d: "The after-the-fact alternative to proof of personhood."
      },
      {
        h: "/qa/crypto-airdrop-multiple-wallets-one-person-allowed.html",
        t: "Multiple wallets for one person",
        d: "Why one-person-one-allocation rules collide with multi-wallet farming."
      },
      {
        h: "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        t: "Bundled vs organic wallets",
        d: "How wallet clustering reveals one controller."
      }
    ]
  },
  {
    slug: "crypto-airdrop-wash-trading-volume-detection",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Sybil",
    question: "How do projects spot wash trading in airdrop volume?",
    shortQ: "Wash trading is trading with yourself or a colluding cluster to inflate volume. Projects and analytics firms detect it by finding trades between linked wallets (common funder, same exchange withdrawal, timing, identical amounts), round trips that leave balances unchanged, orders that cross between the same few addresses, funding that comes only from one source, and activity that spikes around a snapshot. Wash volume is then excluded from scoring, and the wallets involved can be disqualified.",
    title: "Wash Trading Detection in Airdrop Volume | AutoCat",
    desc: "Wash trading inflates volume by trading between linked wallets. How projects detect it — clusters, round trips, timing, funding — and why wash volume is excluded.",
    keywords: "wash trading detection crypto, airdrop wash trading, wash trading volume farming, fake volume defi, airdrop volume sybil, self trading detection",
    lede: "Volume-based airdrop points invite a simple exploit: trade back and forth between wallets you control, or between yourself and a friendly counterparty, and the volume counter climbs while the market exposure nets out. Exchanges and analytics firms have spent years building ways to spot it. The telltale is rarely the volume itself — it is the network around the trades: who is on the other side, where the money came from, and how the trades are timed.",
    short: [
      {
        b: "The counterparty graph gives it away.",
        t: "Wash trades happen between wallets that share a funder, an exchange withdrawal, a device fingerprint or a tight timing pattern; clustering the counterparties of trades reveals the same small group trading with itself."
      },
      {
        b: "Round trips and identical amounts stand out.",
        t: "Buying and selling the same amount in a short period, leaving the balance unchanged, or repeating a pattern across wallets is a signature of volume manufactured without net exposure."
      },
      {
        b: "Wash volume is excluded.",
        t: "Projects discount or filter wash-traded volume before the snapshot, and terms often treat it as abusive activity; the wallets can lose eligibility, and known wash patterns can contaminate a whole cluster."
      }
    ],
    blocks: [
      {
        h: "What wash trading looks like on-chain",
        p: [
          "In its simplest form, a trader uses two wallets they control to trade a token or perp back and forth: wallet A buys from B, then B buys from A, and the volume counter rises while the net position stays flat. More elaborate versions use a small ring of wallets, a market-making script on a perp DEX, or matching orders in a thin order book on a centralised exchange. The point is always the same: generate the volume metric without taking real market risk.",
          "Detection starts from the counterparty graph. If the top counterparties of a wallet's trades are wallets funded from the same source, created at the same time, or withdrawing to the same address, the trades are likely self-trades. Round-trip patterns — buy then sell the same quantity within minutes — and matched order sizes are additional signals. On centralised exchanges, the exchange can see matched orders between accounts with the same KYC or IP; on-chain, the analysis relies on clustering."
        ],
        table: {
          head: [
            "Signal",
            "What it suggests",
            "How analysts check"
          ],
          rows: [
            [
              "Trades mostly against linked wallets",
              "Self-trading cluster",
              "Counterparty clustering via funding graph and timing"
            ],
            [
              "Round trips with unchanged balance",
              "Volume manufactured without net exposure",
              "Trade history matching buy/sell quantities and timing"
            ],
            [
              "Identical amounts repeated",
              "Scripted trading",
              "Amount distribution analysis across wallets"
            ],
            [
              "Activity concentrated around snapshot",
              "Farming for a specific date",
              "Time-series of volume versus announcement dates"
            ],
            [
              "Funding from one source",
              "Common controller",
              "First-funder and withdrawal-batch clustering"
            ],
            [
              "Volume far above open interest or liquidity",
              "Wash volume inflating a metric",
              "Compare volume to OI, book depth and unique users"
            ]
          ]
        }
      },
      {
        h: "Why wash trading hurts the trader too",
        p: [
          "Wash trading costs fees: taker fees on every leg, funding on perp positions, and gas. A farmer pays those fees to generate volume that may be discounted entirely at the snapshot. Worse, the pattern is a sybil signal — wallets that wash trade are often part of the same cluster as wallet-farming operations and get filtered as a group, so wash volume can cost eligibility instead of earning it.",
          "Projects also design metrics to resist it: counting fees paid or unique counterparts, using time-weighted balances, scoring open interest or net deposits, or requiring genuine positions held for a period. When a program announces that it will exclude wash trading, it usually means it has already run the clustering and will discount the volume before conversion."
        ],
        code: {
          lines: [
            "# detecting wash trading (conceptual features):",
            "#   - counterparty overlap: fraction of volume with linked wallets",
            "#   - round-trip ratio: buys matched by equal sells within a window",
            "#   - net position change versus volume (high volume, ~0 net)",
            "#   - amount entropy: identical sizes across many trades",
            "#   - time clustering: bursts around announcements/snapshots",
            "#   - funding graph: shared funder/exchange withdrawal",
            "",
            "# result: wash volume excluded from points; cluster may be filtered"
          ]
        }
      },
      {
        h: "How to earn volume credit legitimately",
        p: [
          "Trade with independent counterparties in real size and hold positions for a reasonable period. If you are using a perp or spot DEX, varied sizes, different assets and natural timing look like a real trader. Trying to game volume with self-trades costs fees and risks disqualification; the same effort spent using the protocol genuinely — for example providing liquidity or holding a position over weeks — is both cheaper and more likely to survive a filter.",
          "If you are a market maker or run a legitimate strategy with high turnover, be prepared to show that the counterparties are independent and that the positions are real. Exchanges and analytics firms distinguish professional market making from wash trading by looking at whether the accounts are independent, whether the strategy is economically rational, and whether there is genuine risk transfer."
        ],
        ul: [
          "<b>Wash volume is detected by clustering.</b> The counterparties being the same group is the giveaway.",
          "<b>Round trips are a signature.</b> High volume with no net position change.",
          "<b>Wash trading costs real fees.</b> Fees paid for volume that may be discounted.",
          "<b>Trade genuinely.</b> Independent counterparties, varied sizes, held positions."
        ],
        warn: "Wash trading between your own wallets can get the whole cluster disqualified and is not profitable even before that — you pay fees for volume that is usually excluded. Do not build a farming strategy around self-trades."
      }
    ],
    faq: [
      {
        q: "How do projects detect wash trading for airdrops?",
        a: "They cluster wallets and analyse counterparties: trades between wallets sharing a funder, exchange withdrawal or timing, round trips with unchanged balances, identical amounts and activity spikes around snapshots. Wash volume is then excluded from the score."
      },
      {
        q: "Does wash trading count toward airdrop volume?",
        a: "Usually not. Programs discount or filter wash-traded volume and treat it as abusive activity in their terms. The wallets involved can lose eligibility for the whole cluster."
      },
      {
        q: "Can I trade back and forth with my own wallet to farm points?",
        a: "It costs taker fees and gas on every leg, the volume is likely to be excluded, and the pattern is a sybil signal for your cluster. It is usually a net loss."
      },
      {
        q: "What is a round-trip trade in wash-trading detection?",
        a: "Buying and then selling the same quantity shortly after so the net position is unchanged. Repeated round trips produce high volume with no market exposure, which is a classic wash-trading signature."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-bridge-back-forth-volume-farming.html",
        t: "Bridge volume farming",
        d: "Round-trip bridging is the cross-chain version of the same pattern."
      },
      {
        h: "/qa/crypto-airdrop-tvl-loophole-borrow-deposit-loop.html",
        t: "Deposit-borrow loops",
        d: "Another way to inflate a metric without new capital."
      },
      {
        h: "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        t: "Bundled vs organic wallets",
        d: "How on-chain clustering exposes linked wallets."
      }
    ]
  },
  {
    slug: "crypto-airdrop-multiple-wallets-one-person-allowed",
    group: "crypto",
    date: "2026-12-21",
    tag: "Airdrop · Sybil",
    question: "Is it allowed to farm an airdrop with several wallets owned by one person?",
    shortQ: "Usually it violates the program's spirit and often its terms: airdrops are meant to distribute to distinct users, and a cluster of wallets controlled by one person — sharing funding, timing or behaviour — is the definition of sybil activity that filters are built to catch. Some programs explicitly allow multiple wallets for distinct users; none intend one person to claim multiple allocations, and the cluster is typically disqualified together.",
    title: "Multiple Wallets for One Airdrop: Is It Allowed? | AutoCat",
    desc: "Using several wallets you own to farm an airdrop is sybil activity when the wallets are clustered. Why it is filtered, what the terms say, and when multiple wallets are legitimate.",
    keywords: "multiple wallets airdrop allowed, sybil multiple wallets one person, can I use multiple wallets airdrop, airdrop wallet cluster rules, one wallet per person airdrop",
    lede: "A common question in airdrop farming is whether using several wallets you control is allowed. The honest answer is that it depends on the program's terms, but the prevailing design is one allocation per distinct user: projects want to reward many different people, and a cluster of wallets funded and operated by one person defeats that. The filters described elsewhere are aimed precisely at grouping those wallets and disqualifying them together.",
    short: [
      {
        b: "One person, many wallets looks like sybil.",
        t: "Wallets you control share a funder, timing and behaviour patterns, which is exactly the evidence analysts use to group addresses into one cluster and exclude them."
      },
      {
        b: "Terms usually define users, not wallets.",
        t: "Airdrop and points terms often limit participation per person or entity and reserve the right to disqualify sybil or abusive behaviour; using multiple wallets to claim multiple shares falls under that."
      },
      {
        b: "Legitimate multi-wallet use is distinct.",
        t: "Separate wallets for genuinely separate users (family, a business and its treasury, a DAO) or for security (cold vs trading) are normal — the problem is operating them together to multiply an allocation."
      }
    ],
    blocks: [
      {
        h: "Why the answer is usually no",
        p: [
          "Airdrops distribute a fixed allocation across eligible participants. If one person can claim with ten wallets, the per-person share rises and the distribution becomes concentrated in farmers rather than genuine users — the opposite of the project's goal. Projects therefore treat clusters of self-controlled wallets as sybil and design filters around the signals that expose them: common funding sources, synchronised timing, identical amounts and routes, and known farming tools.",
          "Terms of service for points programs and airdrops almost always include language against sybil, multiple accounts or abusive behaviour, and reserve the right to disqualify wallets and adjust the list. Even where the terms do not say 'one wallet per person' explicitly, the intent and the filter are both aimed at multi-wallet farming. There is no reliable way to hide a cluster from a competent analyst."
        ],
        table: {
          head: [
            "Situation",
            "Allowed?",
            "Why"
          ],
          rows: [
            [
              "One person using several wallets to claim more",
              "No (sybil)",
              "Cluster signals expose the shared controller; allocations disqualified"
            ],
            [
              "Family members each with their own verified wallet",
              "Usually yes",
              "Distinct persons with distinct funding and identity"
            ],
            [
              "Business and personal wallets",
              "Depends on terms",
              "Distinct entities; check how the program treats organizations"
            ],
            [
              "Cold storage + trading wallet for one person",
              "Fine for holding",
              "Not used to claim multiple allocations"
            ],
            [
              "DAO or multisig treasury",
              "Depends on terms",
              "Disclose as an entity if the program allows it"
            ]
          ]
        }
      },
      {
        h: "What multi-wallet farmers get wrong",
        p: [
          "Many farmers assume that using separate wallets with separate funding makes them independent. In practice the funding still traces back to one source — often the same exchange withdrawal, the same bridge, or a wallet that seeds gas to each address — and the timing and activity match. Analysts also use off-chain signals in some cases (exchange KYC, IP, device) and the project's own terms can disqualify wallets without needing on-chain proof.",
          "Even if a cluster slips through an initial filter, a later appeal or bounty phase can remove it. Projects have run public bounty programs where third parties report sybil clusters for a share of the allocation. The risk of losing everything in the cluster, after paying gas and fees across all the wallets, is high."
        ],
        code: {
          lines: [
            "# multi-wallet cluster signals:",
            "#   - same funder seeds gas to wallets",
            "#   - same exchange withdrawal batch",
            "#   - synchronised or scripted transactions",
            "#   - identical amounts and protocol routes",
            "#   - known farming tools",
            "#",
            "# outcome: cluster grouped -> allocations removed"
          ]
        }
      },
      {
        h: "If you already use multiple wallets",
        p: [
          "If you have several wallets for genuine reasons — a hardware wallet for savings, a hot wallet for trading, a wallet for a business — keep their activity genuinely separate and documented. Fund them from distinct sources where possible, use them for different purposes, and do not operate them in synchronised transactions. If a program offers an entity account or disclosure mechanism, use it.",
          "For airdrop farming specifically, the safer strategy is one wallet with genuine activity. Spreading effort across many wallets multiplies fees and risks losing everything in a cluster filter, while the expected gain over a single well-used wallet is small after the filter takes its share."
        ],
        ul: [
          "<b>Multiple wallets for one person is sybil.</b> The cluster is filtered together.",
          "<b>Terms define users, not wallets.</b> One person means one allocation.",
          "<b>Genuine separate use is fine.</b> Distinct entities with distinct funding and purpose.",
          "<b>One wallet is safer.</b> Genuine activity beats a cluster that can be removed."
        ],
        warn: "Do not assume splitting funds across wallets hides ownership. Funding graphs, timing and cross-wallet transfers link clusters, and a filter removes the whole group — including the gas and fees you paid across every wallet."
      }
    ],
    faq: [
      {
        q: "Can I use multiple wallets to claim an airdrop?",
        a: "Usually not. Programs intend one allocation per distinct user, and wallets controlled by one person share funding, timing and behaviour signals that filters group into a sybil cluster and disqualify together."
      },
      {
        q: "Is it sybil if I use a cold wallet and a trading wallet?",
        a: "Not if they are used for genuinely different purposes and not operated together to claim multiple allocations. The issue is a cluster used to multiply an allocation, not simply owning more than one wallet."
      },
      {
        q: "Do airdrop terms forbid multiple accounts?",
        a: "Most terms reserve the right to disqualify sybil or abusive behaviour and define participation per person or entity. Check the program's terms for the exact wording; even when it is not explicit, the filters target multi-wallet clusters."
      },
      {
        q: "Can a family each claim with their own wallet?",
        a: "Yes, if each person has their own wallet with distinct funding and genuine activity and meets the program's verification requirements. The wallets are independent users, not a cluster controlled by one operator."
      }
    ],
    links: [
      {
        h: "/qa/crypto-airdrop-sybil-cluster-same-funding-source.html",
        t: "Same funding source clusters",
        d: "How shared funders link the wallets you control."
      },
      {
        h: "/qa/crypto-airdrop-referral-multi-account-farming.html",
        t: "Multi-account referral farming",
        d: "Why self-referral clusters get clawed back."
      },
      {
        h: "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        t: "Bundled vs organic wallets",
        d: "How clustered wallets show up on-chain."
      }
    ]
  },

  {
    slug: "crypto-stable-usdc-depeg-svb-cause",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Depeg",
    question: "Why did USDC depeg from the dollar in March 2023?",
    shortQ: "On 10–11 March 2023 Silicon Valley Bank was closed by US regulators, and Circle disclosed that about $3.3 billion of USDC's reserves — roughly 8% — was held at SVB. Fear that the reserves would not be fully recovered pushed USDC to around $0.87 on some exchanges, until the FDIC confirmed all SVB depositors would be protected and Circle resumed minting; USDC returned to $1 within days.",
    title: "Why USDC Depegged in March 2023 (SVB Exposure) | AutoCat",
    desc: "USDC fell to about $0.87 in March 2023 after Silicon Valley Bank failed and Circle disclosed $3.3B of reserves at SVB. How the depeg started and why it recovered.",
    keywords: "usdc depeg 2023, usdc svb, why did usdc depeg, usdc silicon valley bank, circle usdc reserve, usdc peg restored, usdc black swan",
    lede: "The March 2023 USDC depeg is the textbook case of a fiat-backed stablecoin's reserve risk. The failure was not in the token contract or its peg mechanism — it was in one bank holding a slice of the reserves. When that slice was frozen, the market priced the worst case: a partial loss on USDC's backing. The depeg lasted about three days, and the recovery came from regulators guaranteeing the bank's deposits rather than from the peg mechanism itself.",
    short: [
      {
        b: "Reserves sat at a failed bank.",
        t: "Circle disclosed that about $3.3 billion of USDC's reserves were held at Silicon Valley Bank, which regulators closed on 10 March 2023; the market could not immediately know how much would be recovered."
      },
      {
        b: "The price fell to around $0.87.",
        t: "On 11 March 2023 USDC traded as low as roughly $0.87 on some exchanges; other stablecoins and DeFi pools that valued USDC at $1 became unbalanced."
      },
      {
        b: "Recovery came from the deposit guarantee.",
        t: "US regulators announced that all SVB depositors would be protected; Circle said the $3.3 billion would be fully available, resumed minting, and USDC returned to $1 within days."
      }
    ],
    blocks: [
      {
        h: "The timeline of the depeg",
        p: [
          "USDC is issued by Circle and its reserves are held in cash and short-dated US Treasuries, mostly through the Circle Reserve Fund managed by BlackRock, with some cash held at partner banks. On 10 March 2023 Silicon Valley Bank was closed by the California Department of Financial Protection and Innovation and placed into FDIC receivership. Circle had about $3.3 billion of its reserves in cash at SVB — roughly 8% of USDC's backing at the time.",
          "Because the FDIC's standard protection covers a fraction of deposits above the insurance limit, the market could not be sure the $3.3 billion would be recovered. USDC traded below $1 over the weekend, and the FDIC announced on 12 March 2023 that it would fully protect all depositors including uninsured ones. Circle said the remaining $3.3 billion would be available, and from 13 March USDC gradually recovered, resuming minting. The entire episode lasted about a weekend."
        ],
        table: {
          head: [
            "Date (2023)",
            "Event",
            "USDC market price"
          ],
          rows: [
            [
              "10 March",
              "Silicon Valley Bank closed; Circle discloses about $3.3B of reserves at SVB",
              "Peg wobbles after disclosure"
            ],
            [
              "11 March",
              "Weekend fear of partial loss on reserves",
              "Falls to roughly $0.87 on some venues"
            ],
            [
              "12 March",
              "US regulators announce all SVB depositors will be protected",
              "Recovery begins"
            ],
            [
              "13 March",
              "Circle confirms the $3.3B will be available; minting resumes",
              "USDC near $1 again"
            ],
            [
              "Following days",
              "Redeem and mint arbitrage restore the peg",
              "Back to $1"
            ]
          ]
        }
      },
      {
        h: "Why the peg mechanism did not prevent it",
        p: [
          "USDC's peg relies on redemption at $1 through Circle for eligible customers and arbitrage: when USDC trades below $1, traders buy it cheap and redeem with Circle for $1. During the SVB weekend, the question was whether Circle could redeem at $1 if a slice of its reserves was frozen. If the market fears a haircut on the reserves, the fair value of the token is below $1 regardless of the issuer's promise, and arbitrage cannot close the gap until confidence in the reserves returns.",
          "The lesson is that fiat-backed stablecoin risk is concentrated in the banks and custodians holding the reserves. A stablecoin can be perfectly coded and still depeg if its reserves are at a failing institution. After SVB, Circle and others diversified reserve custody and moved the bulk of USDC backing into the Circle Reserve Fund (a US government money market fund); the composition is published in monthly attestations."
        ],
        code: {
          lines: [
            "# depeg arithmetic (illustrative):",
            "#   USDC reserves at SVB: ~$3.3 billion",
            "#   total USDC backing at the time: ~$43 billion",
            "#   exposure share: ~8%",
            "#   if the market feared a 50% loss on that slice:",
            "#     expected haircut ~4% -> fair price ~$0.96",
            "#   actual low on some venues: ~$0.87 (panic premium in thin books)",
            "#",
            "# recovery: full deposit protection -> expected loss back to 0"
          ]
        }
      },
      {
        h: "What this means for holding a fiat-backed stablecoin",
        p: [
          "A fiat-backed stablecoin is a claim on reserves held at banks and in securities, not a guarantee. Check the issuer's reserve report for where the money is (cash at banks vs government money market funds vs Treasuries), and how concentrated the banking relationships are. USDC's post-SVB attestations show most reserves in the Circle Reserve Fund; the monthly attestations list the composition.",
          "In a depeg, holding through it is a bet on the real value of the reserves. USDC holders who sold at $0.87 took a 13% loss and missed the full recovery; those who bought at $0.87 profited. Diversifying across issuers and using a self-custody wallet (so the token itself is safe) reduces the reserve risk per issuer, but does not eliminate it."
        ],
        ul: [
          "<b>Reserve risk is bank and custody risk.</b> A well-coded stablecoin still depegs if its bank fails.",
          "<b>Read the reserve report.</b> Cash at banks vs government money market funds vs Treasuries.",
          "<b>Weekend depegs can be thin-book panic.</b> USDC's low of about $0.87 exceeded the 8% exposure.",
          "<b>Recovery depends on confidence.</b> Here it came from a full deposit guarantee."
        ],
        warn: "A stablecoin that depegs is not necessarily a failed stablecoin, but it can stay below $1 for longer if the issuer's reserves are uncertain. Avoid borrowing against or selling assets at a depegged price in panic, and check the issuer's own disclosures before acting."
      }
    ],
    faq: [
      {
        q: "Why did USDC lose its peg in March 2023?",
        a: "Silicon Valley Bank failed and Circle disclosed about $3.3 billion of USDC reserves held there. Worry that the reserves would not be fully recovered pushed USDC to around $0.87 on some exchanges until regulators guaranteed all SVB deposits."
      },
      {
        q: "How low did USDC go in the 2023 depeg?",
        a: "USDC traded as low as roughly $0.87 on some venues on 11 March 2023, well below the ~8% reserve exposure at SVB, reflecting thin-book panic. It returned to $1 within days after the deposit guarantee."
      },
      {
        q: "Did Circle lose money on SVB?",
        a: "No. US regulators announced that all SVB depositors, including uninsured ones, would be fully protected. Circle said the $3.3 billion would be fully available and resumed minting."
      },
      {
        q: "Can USDC depeg again?",
        a: "Yes, if a bank or custodian holding reserves fails, or if there is a loss of confidence in the reserves. Reading the reserve reports — most USDC reserves are now in the Circle Reserve Fund — helps assess the risk."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        t: "Attestation vs audit",
        d: "How reserve reports for USDC and USDT are produced."
      },
      {
        h: "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        t: "USDC reserves and the Circle Reserve Fund",
        d: "Where USDC's backing sits and who holds it."
      },
      {
        h: "/qa/crypto-stable-peg-arbitrage-how-it-works.html",
        t: "How depeg arbitrage restores a peg",
        d: "Why arbitrage works only when reserve confidence holds."
      }
    ]
  },
  {
    slug: "crypto-stable-usdt-depeg-below-dollar-cause",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Depeg",
    question: "Why does USDT sometimes trade below $1 on exchanges?",
    shortQ: "USDT is redeemable 1:1 with Tether only for customers with a Tether account and meeting minimums, so for most people its price is set by order books on exchanges. In stress — fear about Tether's reserves, a big redemption wave, or a choppy market — sellers push the exchange price below $1; the discount tends to appear on particular exchanges or pairs and narrows when confidence returns and arbitrageurs buy the cheap USDT.",
    title: "Why USDT Trades Below $1: Causes Explained | AutoCat",
    desc: "USDT trades below $1 when exchange order books price reserve fear, or when redemptions are limited. Why the discount is usually local, brief and arbitrage-driven.",
    keywords: "usdt below $1, usdt depeg, why is usdt cheaper, tether discount, usdt peg price, usdt redeem $1 tether, usdt premium korea",
    lede: "USDT is the largest stablecoin, and most of it never touches Tether's redemption desk. It changes hands on exchanges, where its price moves with supply and demand like any other asset. When holders worry about the reserves, or a lot of people sell USDT at once, the exchange price can dip below $1 — sometimes only on one venue or one pair. It is a different mechanism from a broken peg, but it looks similar to a holder watching their USDT balance.",
    short: [
      {
        b: "Redemption is limited to Tether account holders.",
        t: "Tether redeems USDT at $1 directly only for verified customers that meet minimum thresholds, so retail holders can't arbitrage the peg themselves; the price is set by exchange order books."
      },
      {
        b: "Discounts appear in stress.",
        t: "During market stress or reserve worries, holders sell USDT on exchanges for other assets, pushing its price below $1 on some venues; in May 2022 USDT briefly fell to around $0.95 in the UST collapse."
      },
      {
        b: "Arbitrage closes the gap when confidence returns.",
        t: "Large traders buy discounted USDT and redeem it with Tether for $1 (or use it to buy other dollars at par), narrowing the discount; if redemption were closed or reserves were doubted, the discount could persist."
      }
    ],
    blocks: [
      {
        h: "Where the exchange price of USDT comes from",
        p: [
          "Tether's terms allow direct redemption at $1 for verified customers, subject to minimum amounts and fees; most retail users never redeem directly. On an exchange, USDT trades against USD, USDC, other stablecoins and crypto pairs, so its price reflects local supply and demand. A sudden wave of selling — because traders want other assets or want out of USDT during a scare — pushes the price below $1 on that venue until buyers step in.",
          "Different venues can show different prices. A discount on one exchange's USDT/USD pair can coexist with USDT near $1 elsewhere. On Korean exchanges the opposite phenomenon, a premium, is common because of local capital controls and KRW/USDT pair liquidity; that is not a depeg but a local price difference. When people say 'USDT depegged', they usually mean an exchange price below $1 caused by stress, not a change in Tether's redemption terms."
        ],
        table: {
          head: [
            "Cause of price below $1",
            "Mechanism",
            "How it resolves"
          ],
          rows: [
            [
              "Market stress / sell-off",
              "Traders dump USDT for other assets or stablecoins",
              "Buyers and arbitrageurs buy the discount; price recovers"
            ],
            [
              "Reserve fear",
              "Worries about Tether's backing or attestations",
              "Depends on confidence and disclosures; can persist"
            ],
            [
              "Exchange-specific liquidity",
              "Thin order book on one venue or one pair",
              "Buyers appear or the venue rebalances"
            ],
            [
              "Redemption friction",
              "Minimal retail redemption limits arbitrage",
              "Large players arbitrage if confident"
            ],
            [
              "Korean premium (opposite sign)",
              "Local capital controls and KRW liquidity",
              "Not a depeg; local price difference"
            ]
          ]
        }
      },
      {
        h: "Historical dips and how deep they went",
        p: [
          "USDT has traded below $1 several times during market upheaval. In May 2022, as the UST algorithmic stablecoin collapsed, fear spread to other stablecoins and USDT fell to around $0.95 on some venues before recovering within days. In October 2023 a brief dip toward $0.97 appeared during a nervous period of high leverage and broader market stress. In each case the discount was short-lived and concentrated on exchanges rather than at Tether's redemption desk.",
          "The pattern matters for holders: selling USDT at $0.95 to avoid a worse outcome can lock in a 5% loss if the peg recovers — as it did in these episodes. Conversely, a holder who needs dollars immediately may accept the discount. Keeping some reserves in a second stablecoin or in a self-custody asset reduces the risk of being forced to sell at the low."
        ],
        code: {
          lines: [
            "# how an arbitrageur closes a USDT discount:",
            "#   1. buy USDT on exchange at $0.97",
            "#   2. redeem with Tether at $1 (verified customer, min amount)",
            "#      -> profit $0.03 per USDT minus fees",
            "#   3. or buy assets / USDC at par value with cheap USDT",
            "#",
            "# when arbitrage fails:",
            "#   - redemption closed or minimums too high",
            "#   - reserve doubt -> nobody wants to hold USDT at par",
            "#   - exchange withdrawal suspended"
          ]
        }
      },
      {
        h: "What a USDT holder should watch",
        p: [
          "Read Tether's reserve attestations and its terms on redemption and fees; the reserve composition and the excess reserve cookie are published quarterly. If a discount appears on your exchange, check whether it is local (one venue, one pair) or broad across venues, and whether the exchange has paused USDT withdrawals. A local, thin-book discount is usually temporary; a broad discount plus redemption limits is more serious.",
          "While a discount persists, avoid new borrow positions that assume USDT is worth exactly $1 if your lending protocol values it differently, and avoid panic-selling at the bottom. If you hold USDT on an exchange rather than in self-custody, also weigh the exchange's own solvency risk, which is a separate risk from Tether's."
        ],
        ul: [
          "<b>USDT price is an exchange price.</b> Retail holders cannot redeem with Tether at $1 directly.",
          "<b>Stress creates discounts.</b> Sell-offs and reserve fears push exchange prices below $1.",
          "<b>Discounts are often local and brief.</b> Check whether the discount is on one venue or broad.",
          "<b>Don't panic-sell the bottom.</b> Past dips recovered within days."
        ],
        warn: "A persistent, broad discount on USDT across venues with redemption limits is a warning sign about confidence, not just a thin order book. Check Tether's disclosures and your exchange's withdrawal status before assuming the peg will return."
      }
    ],
    faq: [
      {
        q: "Why is USDT trading below $1?",
        a: "Its price is set by exchange order books, and in stress or reserve worry sellers push it below $1. Tether redeems at $1 only for verified customers meeting minimums, so retail holders cannot directly arbitrage the peg."
      },
      {
        q: "Has USDT depegged before?",
        a: "It has traded below $1 during market upheaval — around $0.95 in May 2022 during the UST collapse and a brief dip toward $0.97 in October 2023 — before recovering within days."
      },
      {
        q: "What is the difference between a USDT discount and a Korean premium?",
        a: "A discount is USDT trading below $1 because of selling or reserve fear on exchanges. A Korean premium is USDT trading above the global dollar price on Korean exchanges because of local capital controls and KRW pair liquidity — a local price difference, not a depeg."
      },
      {
        q: "Can I redeem USDT directly with Tether for $1?",
        a: "Tether redeems USDT 1:1 for verified customers through its platform, subject to minimum amounts and fees. Most retail holders use exchanges instead, which is why the exchange price can deviate from $1."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        t: "What USDT is backed by",
        d: "Tether's reserves and attestations behind the peg."
      },
      {
        h: "/qa/crypto-stable-peg-arbitrage-how-it-works.html",
        t: "How depeg arbitrage works",
        d: "Why retail redemption limits slow the return to $1."
      },
      {
        h: "/qa/crypto-tainted-usdt-exchange-freeze.html",
        t: "Tainted USDT exchange freeze",
        d: "A different reason USDT can be frozen or locked at an exchange."
      }
    ]
  },
  {
    slug: "crypto-stable-usde-delta-neutral-funding-negative",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · USDe",
    question: "Why does Ethena's USDe depeg when funding rates turn negative?",
    shortQ: "USDe is backed by a delta-neutral portfolio: crypto collateral (ETH, staking tokens, BTC) held against short perpetual futures positions. When perpetual funding is positive, those shorts receive funding and the backing grows; when funding turns negative, the shorts pay longs, so the backing earns less or shrinks and USDe can trade below $1 — along with concerns about the collateral, staking yield and custody of the positions.",
    title: "USDe Depeg When Funding Turns Negative | AutoCat",
    desc: "USDe is backed by crypto collateral plus short perp positions. Positive funding pays the shorts; negative funding drains the backing, so USDe can trade below $1.",
    keywords: "usde depeg, ethena usde funding negative, usde backing explained, ethena delta neutral, susde yield, usde below peg, usde risk",
    lede: "USDe is not a fiat-reserve stablecoin. Ethena mints USDe against crypto collateral and hedges the price with short perpetual futures, so the position is delta-neutral: if ETH falls, the short gains, and if ETH rises, the short loses offsetting the collateral gain. The yield comes from funding paid to the shorts and from staking rewards. That is also the weakness: funding can turn negative, which means the short side pays, and USDe's backing can shrink rather than grow.",
    short: [
      {
        b: "USDe is backed by a hedged crypto position.",
        t: "Collateral such as ETH, liquid staking tokens and BTC is held while an equivalent short perpetual position hedges the price, so the portfolio's value is meant to stay stable in dollar terms."
      },
      {
        b: "Negative funding makes the hedge pay.",
        t: "When perp funding is negative, short positions pay longs; the backing loses money on the hedge, and if the loss is large or confidence falls, USDe trades below $1."
      },
      {
        b: "Other risks add to the pressure.",
        t: "Custody and counterparty risk for the off-exchange positions, staking yield changes, crypto market stress and redemption mechanics (a cooldown for direct redemption) all affect the peg."
      }
    ],
    blocks: [
      {
        h: "How USDe's backing generates yield",
        p: [
          "Ethena holds crypto collateral — ETH, staking tokens like stETH, and BTC — and opens short perpetual futures positions of matching notional on centralised exchanges and venues via custodians. If the collateral price falls, the short gains and offsets the fall; if it rises, the short loses and the collateral gain offsets. The portfolio is delta-neutral, so its dollar value is meant to stay close to the amount of USDe issued.",
          "The yield comes mainly from two sources: funding payments received by the short perps when funding is positive, and staking rewards on the staked ETH portion of collateral. That yield is what makes sUSDe (the staked version) attractive. When funding is high — during bull markets with crowded longs — the yield is high; when funding turns negative or falls toward zero, the yield disappears and the hedge costs money instead."
        ],
        table: {
          head: [
            "Component",
            "What it does",
            "Effect on USDe backing"
          ],
          rows: [
            [
              "Crypto collateral (ETH/LSTs/BTC)",
              "Long exposure to crypto prices",
              "Loses in a sell-off, gains in a rally"
            ],
            [
              "Short perpetual futures",
              "Hedges the collateral's price",
              "Gains when collateral falls; loses when it rises"
            ],
            [
              "Positive funding",
              "Shorts receive funding from longs",
              "Backing grows — yield"
            ],
            [
              "Negative funding",
              "Shorts pay longs",
              "Backing shrinks — cost to the hedge"
            ],
            [
              "Staking rewards",
              "Yield on staked ETH",
              "Backing grows"
            ],
            [
              "Custody / exchange risk",
              "Off-exchange settlement and venue risk",
              "A loss or freeze can impair backing"
            ]
          ]
        }
      },
      {
        h: "What happens to the peg when funding turns negative",
        p: [
          "When funding is negative on the major venues for an extended period, the short leg pays funding every settlement. The backing loses value relative to the USDe supply, which means the reserves per USDe fall below $1. If the market expects this to continue, USDe can trade below $1 because buyers need a discount to compensate for the negative carry and the uncertainty. If redemptions are processed at $1 through Ethena for eligible users, arbitrage should pull the price back toward $1, but the cooldown and access limits slow that process.",
          "Ethena's documentation describes USDe as a synthetic dollar backed by delta-neutral positions with risks including funding risk, custody risk, exchange risk and liquidation risk on the short positions. The protocol has mechanisms — including reserve funds and the ability to adjust strategy — but the fundamental point is that USDe's backing is a portfolio whose return can be negative, unlike a fiat-backed stablecoin whose backing is cash and Treasuries."
        ],
        code: {
          lines: [
            "# delta-neutral backing (illustrative):",
            "#   collateral: 1,000 USDe worth of ETH + 1,000 USDe short ETH perp",
            "#   price of ETH +10%:",
            "#     collateral gains +100 ; short loses -100 -> net ~0",
            "#   funding each day:",
            "#     positive 0.01%/8h -> short receives -> backing grows",
            "#     negative 0.01%/8h -> short pays    -> backing shrinks",
            "",
            "# if backing per USDe falls below $1:",
            "#   USDe trades below $1 until redemption/arbitrage or funding recovers"
          ]
        }
      },
      {
        h: "How to assess USDe risk as a holder",
        p: [
          "Look at the funding rate environment on the venues Ethena uses: sustained negative funding is the main driver of backing losses. Look at the composition of collateral (ETH and staking tokens are volatile, BTC is volatile) and the insured/custody arrangements for the positions held off-exchange. Look at the redemption mechanism: direct redemption by eligible users has a cooldown, so in a stress the secondary market price can fall before redemptions clear.",
          "USDe is often held through sUSDe, which accrues the yield but also shares the backing risk. Treat USDe as a yield-bearing synthetic dollar whose peg depends on funding and counterparties, not as a bank-deposit equivalent. Size it as one part of a portfolio, check the collateralization ratio and funding history, and do not assume the yield is risk-free."
        ],
        ul: [
          "<b>USDe is backed by positions, not cash.</b> Its value depends on the hedge and funding.",
          "<b>Negative funding drains the backing.</b> The short leg pays longs.",
          "<b>Custody and exchange risk are real.</b> Positions sit with custodians and venues.",
          "<b>Redemption has a cooldown.</b> Secondary market price can fall first in stress."
        ],
        warn: "USDe can trade below $1 when funding is negative or when confidence in the backing or custodians falls. Its yield reflects that risk — high sUSDe yields in bull markets come with the chance that funding reverses and the peg weakens."
      }
    ],
    faq: [
      {
        q: "Why does USDe depeg when funding rates are negative?",
        a: "USDe is backed by crypto collateral hedged with short perpetual futures. Negative funding means the short positions pay longs, so the backing shrinks instead of growing; if the market expects losses or doubts the backing, USDe trades below $1."
      },
      {
        q: "How is USDe backed?",
        a: "By a delta-neutral portfolio: crypto collateral such as ETH, staking tokens and BTC held long, offset by short perpetual futures positions of matching notional. Yield comes from positive funding received by the shorts and staking rewards."
      },
      {
        q: "Is USDe the same as a fiat-backed stablecoin?",
        a: "No. USDC and USDT are backed by cash and Treasuries; USDe is backed by a hedged crypto portfolio plus positions at venues and custodians. Its backing can shrink when funding turns negative or a counterparty fails."
      },
      {
        q: "What risks does Ethena list for USDe?",
        a: "Funding risk (negative funding costs the short leg), custody and exchange risk for the off-exchange positions, liquidation risk on the short positions, staking and collateral risk, and redemption mechanics with a cooldown."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usde-mint-redeem-arbitrage-peg.html",
        t: "How Ethena keeps USDe near $1",
        d: "Mint and redeem arbitrage and the cooldown that slows it."
      },
      {
        h: "/qa/crypto-ethena-usde-cooldown-7-days.html",
        t: "USDe 7-day cooldown",
        d: "Why direct redemption takes about a week."
      },
      {
        h: "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        t: "Types of stablecoins",
        d: "How crypto-backed stablecoins differ from fiat-backed ones."
      }
    ]
  },
  {
    slug: "crypto-stable-usde-mint-redeem-arbitrage-peg",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · USDe",
    question: "How does Ethena keep USDe near $1 through mint and redeem arbitrage?",
    shortQ: "Ethena's protocol mints USDe 1:1 against approved collateral (stablecoins or crypto assets) for eligible users and redeems USDe back to stablecoins at $1, after a cooldown of about seven days. When USDe trades below $1, arbitrageurs buy it on the market and redeem for $1, or mint new USDe when it trades above $1 and sell it. The cooldown, KYC/whitelist limits and transaction costs mean the peg is enforced with some delay rather than instantly.",
    title: "How Ethena Keeps USDe Near $1 | AutoCat",
    desc: "Ethena mints USDe 1:1 against collateral and redeems it at $1 after a cooldown. Arbitrageurs close any premium or discount, but redemption access and the 7-day delay slow the peg.",
    keywords: "usde mint redeem, ethena usde peg mechanism, usde arbitrage, usde cooldown redeem $1, how usde stays at $1, ethena mint usde",
    lede: "USDe's peg is maintained by a redemption promise rather than by a bank account full of cash: Ethena's contracts let approved participants mint USDe by depositing collateral and redeem USDe for stablecoins at $1. That creates the arbitrage that pulls the market price back to $1 — buy below $1 and redeem at par, mint at par and sell above $1. The important caveats are who can redeem, how long it takes and what happens in a market stress when both the price and the queue move at once.",
    short: [
      {
        b: "Mint at $1 with approved collateral.",
        t: "Eligible users deposit approved collateral (stablecoins or supported crypto assets) with Ethena's protocol and receive USDe worth $1 per unit; the protocol then hedges the exposure."
      },
      {
        b: "Redeem at $1 after a cooldown.",
        t: "USDe holders who are eligible can redeem for stablecoins at $1, but the request enters a cooldown of roughly seven days before the assets are released, which slows the arbitrage."
      },
      {
        b: "Arbitrage closes discounts and premiums.",
        t: "When USDe trades below $1, traders buy it cheap and redeem at $1; when it trades above $1, they mint at $1 and sell. Access limits, fees and the cooldown mean the peg is enforced with lag."
      }
    ],
    blocks: [
      {
        h: "The mint and redeem cycle",
        p: [
          "Ethena's protocol accepts approved collateral and mints USDe against it. The collateral is held in custody and hedged with short perpetual positions so that the protocol's portfolio remains delta-neutral. On the other side, a user can request redemption of USDe for stablecoins at $1; the request starts a cooldown (about seven days) during which the protocol unwinds the hedge and prepares the assets, after which the stablecoins are claimable.",
          "For market makers and large holders with access to the mint/redeem function, this creates a near-arbitrage: if USDe trades at $0.99, buying it and requesting redemption at $1 earns a profit after the cooldown; if USDe trades at $1.01, minting at $1 and selling at $1.01 earns the spread. In normal conditions these flows keep USDe within a small band around $1."
        ],
        table: {
          head: [
            "Market price of USDe",
            "Arbitrage action",
            "Effect on price"
          ],
          rows: [
            [
              "Below $1 (discount)",
              "Buy USDe on market, redeem at $1 after cooldown",
              "Buying pressure lifts the price; redemption reduces supply"
            ],
            [
              "Above $1 (premium)",
              "Mint USDe at $1 with collateral, sell on market",
              "Selling pressure lowers the price; supply increases"
            ],
            [
              "At $1",
              "No arbitrage profit after fees and cooldown risk",
              "Price stabilises"
            ],
            [
              "Stress with redemption queue",
              "Arbitrage capital ties up for ~7 days and bears backing risk",
              "Discount can persist longer"
            ]
          ]
        }
      },
      {
        h: "Why the peg can lag in stress",
        p: [
          "The cooldown is the key difference from a fiat stablecoin that redeems same-day. An arbitrageur who buys USDe at $0.97 must wait about a week to redeem at $1, during which the backing could lose more value (negative funding, collateral moves, custody issues) or the redemption could be delayed. That risk makes arbitrageurs demand a larger discount before stepping in, so USDe can trade below $1 for longer than a fiat-backed stablecoin would.",
          "Access is another constraint: minting and redeeming directly with Ethena is open to eligible participants (often whitelisted or subject to KYC and terms), while most retail users trade on secondary markets. If the set of eligible arbitrageurs is small or hesitant, the secondary price can deviate. Ethena has published details of its redemption process, cooldown and reserve fund; reading those terms tells you who can redeem and under what conditions."
        ],
        code: {
          lines: [
            "# USDe arbitrage (simplified):",
            "#   discount: buy USDe at 0.97 -> request redeem -> wait ~7 days",
            "#             -> receive $1 equivalent -> gross profit 3% (annualized very high,",
            "#                but carries backing risk during the cooldown)",
            "#   premium:  deposit $1 collateral -> mint USDe -> sell at 1.01",
            "#             -> gross profit ~1%",
            "",
            "# constraints: eligibility/whitelist, fees, cooldown, backing risk,"
          ]
        }
      },
      {
        h: "What to watch as a USDe holder",
        p: [
          "Track the market price premium or discount and the cooldown status on Ethena's app. A small persistent discount is normal when funding is negative or when the cooldown keeps arbitrage capital out; a large discount suggests the market doubts the backing or the redemption process. Check the protocol's collateralization and the reserve fund disclosures as well.",
          "Do not assume USDe is redeemable at $1 instantly. If you need dollars quickly, the secondary market price is what you can get; the $1 redemption is a process with a queue. Holding sUSDe adds the yield but also the same backing risk, and the yield itself is a signal of the funding environment — high yields mean positive funding that can reverse."
        ],
        ul: [
          "<b>Mint at $1, redeem at $1.</b> The protocol promise anchors the peg.",
          "<b>The cooldown slows arbitrage.</b> About seven days ties up arbitrage capital.",
          "<b>Eligibility is limited.</b> Direct mint/redeem is for approved participants.",
          "<b>Stress widens the discount.</b> Backing risk during the cooldown makes arbitrageurs cautious."
        ],
        warn: "A USDe discount can persist for days in stress because the redemption cooldown ties up arbitrage capital. If you need to exit to dollars quickly, the secondary market price — not the $1 redemption value — is what you will get."
      }
    ],
    faq: [
      {
        q: "How does Ethena keep USDe at $1?",
        a: "By letting eligible users mint USDe at $1 with approved collateral and redeem it at $1 for stablecoins after a cooldown. Arbitrageurs buy USDe when it trades below $1 and redeem at par, or mint at $1 and sell when it trades above."
      },
      {
        q: "Why does USDe redemption take about 7 days?",
        a: "Ethena's redemption process includes a cooldown of roughly seven days while the protocol unwinds its hedged positions and prepares the assets. That delay is a key reason the peg can lag in stress."
      },
      {
        q: "Can anyone mint or redeem USDe directly with Ethena?",
        a: "Direct minting and redemption are available to eligible participants under Ethena's terms, which can include KYC or whitelisting. Most retail users trade USDe on secondary markets."
      },
      {
        q: "Is USDe always worth $1?",
        a: "No. USDe is backed by a hedged crypto portfolio and can trade below $1 when funding is negative, when confidence in the backing or custodians falls, or when the cooldown slows arbitrage."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usde-delta-neutral-funding-negative.html",
        t: "Why USDe depegs on negative funding",
        d: "The hedge and funding risks behind the backing."
      },
      {
        h: "/qa/crypto-ethena-usde-cooldown-7-days.html",
        t: "USDe 7-day cooldown",
        d: "The direct redemption queue and how to exit sooner."
      },
      {
        h: "/qa/crypto-stable-peg-arbitrage-how-it-works.html",
        t: "Peg arbitrage in general",
        d: "How redemption-based pegs work across stablecoin designs."
      }
    ]
  },
  {
    slug: "crypto-stable-pyusd-paxos-backing-chains",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · PYUSD",
    question: "What backs PayPal's PYUSD, and which chains does it run on?",
    shortQ: "PYUSD is issued by Paxos Trust Company (a national trust bank under the OCC since December 2025) and branded by PayPal. It is backed 1:1 by US dollar deposits, US Treasuries and cash equivalents, with monthly reserve reports examined by KPMG. It runs on Ethereum (ERC-20), Solana, Arbitrum, Polygon PoS, Stellar, X Layer and other listed networks; PYUSD is 6 decimals on all of them.",
    title: "PYUSD: PayPal Stablecoin Backing and Chains | AutoCat",
    desc: "PYUSD is issued by Paxos, backed 1:1 by dollar deposits and US Treasuries with monthly KPMG reserve reports, and runs on Ethereum, Solana, Arbitrum, Polygon and more.",
    keywords: "pyusd backing, pyusd chains, paxos pyusd, paypal usd stablecoin, pyusd ethereum solana, pyusd reserves kpmg, pyusd decimals",
    lede: "PayPal USD (PYUSD) is a dollar stablecoin that PayPal distributes and Paxos issues. Paxos holds the reserves, mints and redeems PYUSD, and publishes monthly reserve reports; PayPal brings the distribution through its apps and wallets. For users, the key facts are who the issuer is, what backs the token, which chains it lives on, and how it can be redeemed — because those determine the risk and how to move it safely.",
    short: [
      {
        b: "Paxos issues, PayPal brands.",
        t: "PYUSD is issued by Paxos Trust Company, N.A., which holds the reserves and handles minting and redemption; PayPal distributes the token and lets US users hold and transfer it."
      },
      {
        b: "Backed 1:1 by dollars and Treasuries.",
        t: "Reserves are US dollar deposits, US Treasuries and cash equivalents, with monthly reserve reports examined by KPMG listing repurchase agreements, Treasuries and cash by chain."
      },
      {
        b: "Multi-chain with 6 decimals.",
        t: "PYUSD is deployed on Ethereum, Solana, Arbitrum, Polygon PoS, Stellar, X Layer and other listed networks; it uses 6 decimals, and on Solana it is a Token-2022 mint."
      }
    ],
    blocks: [
      {
        h: "Issuer, backing and reports",
        p: [
          "PYUSD is a regulated stablecoin issued by Paxos Trust Company. Paxos became a nationally chartered trust bank under the Office of the Comptroller of the Currency (OCC) in December 2025 and applies the GENIUS Act reserve requirements to PYUSD. The reserves are held 1:1 against US dollar deposits, US Treasuries and cash equivalents, and KPMG examines the reserves monthly; each report lists repurchase agreements, Treasuries and cash held against the tokens in circulation, chain by chain.",
          "PayPal's role is distribution: US PayPal users can hold PYUSD and transfer it to external wallets, and PYUSD is integrated into PayPal and Venmo products where available. Availability varies by jurisdiction, account type and platform partner, and sending PYUSD on the wrong network can lose funds, as with any stablecoin."
        ],
        table: {
          head: [
            "Fact",
            "PYUSD"
          ],
          rows: [
            [
              "Issuer",
              "Paxos Trust Company, N.A. (OCC-chartered national trust bank since Dec 2025)"
            ],
            [
              "Brand / distribution",
              "PayPal (and Venmo where available)"
            ],
            [
              "Backing",
              "1:1 US dollar deposits, US Treasuries and cash equivalents"
            ],
            [
              "Reserve reports",
              "Monthly, examined by KPMG"
            ],
            [
              "Decimals",
              "6"
            ],
            [
              "Networks (Paxos list)",
              "Ethereum, Solana, Arbitrum, Polygon PoS, Stable, Stellar, X Layer"
            ],
            [
              "Solana mint",
              "2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo (Token-2022)"
            ]
          ]
        }
      },
      {
        h: "Moving PYUSD between chains",
        p: [
          "PYUSD exists as separate token contracts on each supported network: an ERC-20 on Ethereum, Arbitrum and Polygon, a Token-2022 SPL mint on Solana, and deployments on Stellar and other chains. Each chain's balance is independent; sending PYUSD on one network to an address expecting another network can lose the funds, just like any stablecoin transfer. Exchanges list PYUSD deposit networks individually — pick the network that matches the sender and recipient.",
          "To move PYUSD across chains, use a bridge or CCTP-style route that supports it, or withdraw from an exchange that supports the destination network. Check the contract address from Paxos's official documentation rather than from a search result — fake PYUSD contracts exist on every popular chain. On Solana, note that PYUSD is a Token-2022 token with extensions including a permanent delegate (see the separate PYUSD Token-2022 answer)."
        ],
        code: {
          lines: [
            "# before sending PYUSD:",
            "#   1. sender network == recipient network",
            "#   2. contract / mint address matches Paxos official docs",
            "#      - Ethereum ERC-20: 0x6c3ea9036406852006290770BEdFcAbA0e23A0e8",
            "#      - Solana Token-2022 mint:",
            "#        2b1kV6DkPAnxd5ixcfnxCpjxmKwqjjaYmCZfHsFu24GXo",
            "#   3. exchange deposit network matches",
            "#   4. amount + fee; decimals = 6",
            "",
            "# cross-chain: use a supported bridge or exchange withdrawal"
          ]
        }
      },
      {
        h: "Risks and how PYUSD compares",
        p: [
          "PYUSD's main risks are issuer/custody risk (Paxos holds the reserves at banks and in Treasuries), regulatory risk, smart-contract risk of the token and the networks it runs on, and the perpetual-delegate extension on Solana that lets the issuer transfer or burn tokens from any account for legal compliance. Like USDC and USDT, it is a fiat-backed stablecoin that can depeg if reserves are doubted or a custodian fails.",
          "Compared with USDC and USDT, PYUSD is smaller and less widely accepted on DeFi venues, so liquidity and exit routes may be thinner. Its support on Solana (including Token-2022) makes it useful in Solana payments and apps, and PayPal's distribution gives it a consumer on-ramp. For a holder, the choice comes down to issuer trust, network support and liquidity on the venues you use."
        ],
        ul: [
          "<b>Paxos is the issuer.</b> Reserves, minting and redemption sit with Paxos; PayPal distributes.",
          "<b>Monthly KPMG reports.</b> Reserves are dollar deposits and US Treasuries.",
          "<b>Check the network and contract.</b> PYUSD is deployed separately on each chain.",
          "<b>Solana is Token-2022.</b> It has a permanent delegate extension; see the dedicated answer."
        ],
        warn: "Sending PYUSD over a network your recipient does not support can lose the funds, and fake PYUSD contracts exist. Confirm the contract or mint address from Paxos's official documentation and the recipient's supported network before sending."
      }
    ],
    faq: [
      {
        q: "What backs PYUSD?",
        a: "Paxos Trust Company holds reserves of US dollar deposits, US Treasuries and cash equivalents equal to 1:1 of the PYUSD in circulation. KPMG examines the reserves monthly."
      },
      {
        q: "Which blockchains does PYUSD support?",
        a: "Paxos lists PYUSD on Ethereum, Solana, Arbitrum, Polygon PoS, Stable, Stellar and X Layer. Availability can vary by platform; always check the network your recipient supports."
      },
      {
        q: "Who issues PYUSD?",
        a: "Paxos Trust Company, N.A., a national trust bank under the OCC since December 2025, issues PYUSD and holds the reserves. PayPal brands and distributes it."
      },
      {
        q: "Is PYUSD the same as USDC or USDT?",
        a: "No. It is a separate stablecoin with a different issuer (Paxos), reserve report and contracts. It is smaller and less widely integrated than USDC and USDT, with liquidity that varies by chain and venue."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-pyusd-solana-token-2022.html",
        t: "PYUSD on Solana as Token-2022",
        d: "Its extensions, permanent delegate and wallet compatibility."
      },
      {
        h: "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        t: "Attestation vs audit",
        d: "What a monthly reserve examination by KPMG does and does not prove."
      },
      {
        h: "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        t: "How USDC reserves are held",
        d: "A comparison with the largest regulated stablecoin's backing."
      }
    ]
  },

  {
    slug: "crypto-stable-pyusd-solana-token-2022",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · PYUSD",
    question: "Why is PYUSD on Solana a Token-2022 token, and what difference does that make?",
    shortQ: "On Solana, PYUSD is issued under the Token-2022 program (the mint address 2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo) rather than the legacy SPL Token program. That lets Paxos attach extensions: a metadata pointer storing name and logo on the mint, an active permanent delegate allowing the issuer to transfer or burn from any account, and initialized-but-off transfer fee, transfer hook and confidential transfer settings. Wallets and apps must derive token accounts with the Token-2022 program ID, and transfers should use transferChecked.",
    title: "PYUSD on Solana: Token-2022 Details | AutoCat",
    desc: "PYUSD on Solana is a Token-2022 mint with a permanent delegate and metadata pointer. What Token-2022 means for wallets, dApps and transfers.",
    keywords: "pyusd solana token-2022, pyusd token extensions, paxos pyusd permanent delegate, solana pyusd mint, token-2022 stablecoin, pyusd solana wallet",
    lede: "PYUSD chose Solana's Token-2022 program for its Solana deployment, which lets the issuer attach built-in extensions to the token instead of writing a separate smart contract. For the issuer that means compliance features and on-mint metadata; for wallet and dApp developers it means using the Token-2022 program ID and handling the extensions that are active or could be switched on later. Most wallets handle it, but tools built only for legacy SPL Token can miss it.",
    short: [
      {
        b: "Token-2022 allows embedded extensions.",
        t: "PYUSD's Solana mint uses the Token-2022 program so it can carry extensions: a metadata pointer (name, symbol, logo on the mint), a permanent delegate, and initialized-but-off transfer fee, transfer hook and confidential transfers."
      },
      {
        b: "The permanent delegate lets the issuer seize or burn.",
        t: "The permanent delegate extension is active: Paxos can transfer or burn PYUSD from any account, for example to comply with a legal order. The mint also has a freeze authority."
      },
      {
        b: "Tools must use the Token-2022 program.",
        t: "Associated token accounts for PYUSD must be derived with the Token-2022 program ID, and transfers should use transferChecked because the transfer fee extension exists and its configuration must be read rather than assumed to stay at zero."
      }
    ],
    blocks: [
      {
        h: "The extensions on the PYUSD Solana mint",
        p: [
          "Solana's Token-2022 (Token Extensions) lets a mint initialize extensions at creation. PYUSD on Solana is a Token-2022 mint with 6 decimals and an active permanent delegate, an active metadata pointer and mint close authority, plus a transfer fee extension initialized to 0 basis points, a transfer hook extension initialized with no hook program, and confidential transfers initialized with new accounts not approved by default. Solana's documentation notes that initialized extensions may be switched on later, so integrators should handle all of them.",
          "The metadata pointer makes wallets read the name, symbol and logo directly from the mint without a separate Metaplex metadata account. The permanent delegate is the compliance feature: it gives Paxos the unlimited ability to transfer or burn PYUSD from any account, which is how the issuer can comply with legal orders. The transfer fee extension currently charges zero but means a transfer should use transferChecked and read the fee configuration rather than assume it stays zero."
        ],
        table: {
          head: [
            "Extension",
            "Status on PYUSD (as documented)",
            "What it means for users and developers"
          ],
          rows: [
            [
              "Permanent delegate",
              "Active",
              "Issuer can transfer or burn PYUSD from any account (compliance)"
            ],
            [
              "Metadata pointer",
              "Active",
              "Name, symbol and logo stored on the mint; wallets read them directly"
            ],
            [
              "Transfer fee",
              "Initialized, 0 bps",
              "Use transferChecked; read the fee config instead of assuming zero"
            ],
            [
              "Transfer hook",
              "Initialized, no program",
              "If a hook is added later, transfers need its extra accounts"
            ],
            [
              "Confidential transfers",
              "Initialized, off by default",
              "New accounts not approved by default; public transfers unaffected"
            ],
            [
              "Mint close authority",
              "Initialized",
              "Allows the mint account to be closed if ever needed"
            ]
          ]
        }
      },
      {
        h: "Why this matters in a wallet or app",
        p: [
          "A Solana token account is owned by the token program that created it. PYUSD's accounts are owned by the Token-2022 program, so deriving an associated token account requires the Token-2022 program ID rather than the legacy SPL Token program ID. A dApp or wallet that assumes legacy SPL Token will create the wrong account or fail to find the balance. Wallets like Phantom and Solflare support Token-2022, but custom scripts and older tools may need updating.",
          "When sending PYUSD, use transferChecked (which takes the mint's decimals) and read the transfer fee configuration; a transfer fee of zero today does not guarantee it stays zero because the issuer controls the extension. For confidential transfers, new accounts are not approved by default, so standard public transfers are the norm. If a transfer hook is ever set, transfers will require the hook program's extra accounts, so clients that build transactions manually should check the mint's extensions."
        ],
        code: {
          lines: [
            "# derive a PYUSD associated token account (Token-2022):",
            "#   PYUSD_MINT = 2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo",
            "#   TOKEN_2022_PROGRAM = TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb",
            "#   use findAssociatedTokenPda({ mint, owner, tokenProgram: TOKEN_2022 })",
            "",
            "# check the mint's extensions via getAccountInfo / getMint (jsonParsed):",
            "#   - permanentDelegate: active",
            "#   - metadataPointer: active",
            "#   - transferFeeConfig: 0 bps (read it)",
            "#   - transferHook: none",
            "#   - confidentialTransferMint: off",
            "",
            "# transfer: use transferChecked with the mint decimals (6)"
          ]
        }
      },
      {
        h: "What the extensions mean for holders",
        p: [
          "The permanent delegate is the feature to understand: PYUSD on Solana is not just a bearer token. Paxos can freeze, transfer or burn PYUSD from any account under its authority, typically for legal or compliance reasons. That is similar in spirit to USDC's blacklisting on EVM chains or Tether's blacklist, but implemented as a Token-2022 extension built into the mint. If your business or app requires a token the issuer cannot confiscate, PYUSD is not that token.",
          "The up side is compliance and programmability: metadata travels with the mint, the fee and hook extensions are available if the issuer needs them, and the stablecoin is backed by Paxos's reserves with monthly KPMG examinations. For Solana users, PYUSD works with Token-2022-aware wallets and dApps; check that the exchange or dApp you are using supports Token-2022 PYUSD before depositing or swapping."
        ],
        ul: [
          "<b>Token-2022 program ID.</b> PYUSD accounts are owned by Token-2022, not legacy SPL Token.",
          "<b>Permanent delegate is active.</b> Paxos can transfer or burn PYUSD from any account.",
          "<b>Use transferChecked.</b> Read the transfer fee config; it is 0 now but configurable.",
          "<b>Wallets vary.</b> Confirm the receiving wallet or exchange supports the Token-2022 PYUSD mint."
        ],
        warn: "A wallet or exchange that only supports legacy SPL tokens may not see or accept PYUSD on Solana. Confirm the mint address 2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo and Token-2022 support before sending funds."
      }
    ],
    faq: [
      {
        q: "Is PYUSD on Solana a Token-2022 token?",
        a: "Yes. PYUSD's Solana mint is issued under the Token-2022 program with extensions, including an active permanent delegate, a metadata pointer and initialized-but-off transfer fee, transfer hook and confidential transfers."
      },
      {
        q: "What does the permanent delegate on PYUSD mean?",
        a: "It gives Paxos the ability to transfer or burn PYUSD from any account, for example to comply with a legal order. It is a compliance feature similar to a blacklist; the issuer can also freeze accounts via the freeze authority."
      },
      {
        q: "Why do I need transferChecked for PYUSD?",
        a: "Because PYUSD has the transfer fee extension initialized. transferChecked reads the mint's decimals and fee configuration; today the fee is 0 bps, but the issuer could change it, so clients should read the config."
      },
      {
        q: "Why doesn't my wallet show my PYUSD on Solana?",
        a: "The wallet may only support legacy SPL tokens or may not have derived the associated token account with the Token-2022 program ID. Use a wallet that supports Token-2022 and the PYUSD mint address."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-pyusd-paxos-backing-chains.html",
        t: "PYUSD backing and chains",
        d: "Paxos reserves, monthly KPMG reports and supported networks."
      },
      {
        h: "/qa/solana-token-2022-vs-spl-token-swap-fails.html",
        t: "Token-2022 vs SPL Token swaps",
        d: "Why a Token-2022 balance can show but fail to swap."
      },
      {
        h: "/qa/solana-token-2022-account-type-byte-165.html",
        t: "Token-2022 account layout",
        d: "Why Token-2022 accounts are larger than 165 bytes."
      }
    ]
  },
  {
    slug: "crypto-stable-fdusd-first-digital-backing",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · FDUSD",
    question: "What backs FDUSD, and why does it trade at a discount sometimes?",
    shortQ: "FDUSD is a US dollar stablecoin issued by First Digital Labs (Hong Kong), backed 1:1 by cash and US Treasuries held in segregated accounts and attested by an independent auditor. It has traded below $1 during confidence shocks — notably in April 2025 after a public dispute over its backing — because secondary-market holders cannot redeem directly and fear of reserve impairment pushes exchange prices down.",
    title: "FDUSD Backing and Depeg Discounts Explained | AutoCat",
    desc: "FDUSD is issued by First Digital Labs and backed by cash and US Treasuries. Why it trades at a discount in confidence shocks and how holders should read the risk.",
    keywords: "fdusd backing, fdusd depeg, first digital usd, fdusd reserves attestation, why is fdusd below $1, fdusd risk, fdusd april 2025",
    lede: "FDUSD is a fiat-backed stablecoin issued by First Digital Labs, a Hong Kong-based company, and it found a large role on Binance after BUSD was wound down. Its reserves are cash and US Treasuries in segregated accounts, with attestations from an independent auditor. It is smaller and less systemically important than USDC and USDT, which also makes its secondary-market price more sensitive to confidence shocks.",
    short: [
      {
        b: "Backed by cash and US Treasuries.",
        t: "First Digital says FDUSD is backed 1:1 by cash and US Treasury bills held in segregated accounts, with attestations by an independent auditor; reserve composition and attestations are published periodically."
      },
      {
        b: "Discounts come from confidence shocks.",
        t: "Most holders cannot redeem directly with the issuer, so when claims about the reserves circulate, sellers on exchanges push FDUSD below $1 until the issuer responds or arbitrage steps in."
      },
      {
        b: "The April 2025 episode is the example.",
        t: "In April 2025 a public dispute over FDUSD's backing pushed its price well below $1 for a time; First Digital denied the claims and said reserves were intact, and the peg recovered."
      }
    ],
    blocks: [
      {
        h: "Issuer, reserves and attestations",
        p: [
          "FDUSD is issued by First Digital Labs (part of First Digital Group, Hong Kong) and is backed by cash and US Treasury bills held in segregated accounts with a qualified custodian. The issuer publishes reserve attestations by an independent auditor; the reports list the composition of the reserves and the total FDUSD in circulation. The design is similar to other fiat-backed stablecoins: dollars and short-term government debt in custody, tokens minted against them.",
          "Its growth came largely from Binance, which adopted FDUSD as a replacement stablecoin after winding down BUSD and offered zero-fee trading on FDUSD pairs at times. Being concentrated on one exchange makes its liquidity and price sensitive to events on that venue and to confidence in the issuer, more so than USDC or USDT with broader markets."
        ],
        table: {
          head: [
            "Item",
            "FDUSD"
          ],
          rows: [
            [
              "Issuer",
              "First Digital Labs (Hong Kong)"
            ],
            [
              "Backing",
              "Cash and US Treasury bills in segregated accounts"
            ],
            [
              "Attestations",
              "Periodic independent auditor reports"
            ],
            [
              "Main venue",
              "Binance (adopted after BUSD wind-down)"
            ],
            [
              "Example stress event",
              "April 2025 public dispute over backing; price fell well below $1 before recovery"
            ]
          ]
        }
      },
      {
        h: "Why the secondary-market price can fall below $1",
        p: [
          "Direct redemption of FDUSD with First Digital is available to eligible customers, not to every exchange user. For most holders the exit is selling on an exchange, so the price reflects fear and liquidity. When a public figure claimed FDUSD was insolvent in April 2025, many holders sold on Binance and other venues faster than the issuer could respond, pushing the price well below $1; First Digital rejected the claims and said the reserves were intact.",
          "Confidence shocks matter more for a smaller stablecoin because fewer arbitrageurs are willing to buy the discount when the issuer's reserves are in question, and the redemption channel is less accessible. Once the issuer responded and confidence returned, arbitrage pulled the price back toward $1. Holders who sold at the bottom took a loss on a stablecoin that later recovered its peg."
        ],
        code: {
          lines: [
            "# what to check when a smaller stablecoin trades below $1:",
            "#   1. issuer statement / official channels",
            "#   2. latest attestation report (reserves vs supply)",
            "#   3. redemption terms: who can redeem, minimum, fees",
            "#   4. whether the discount is on one venue or broad",
            "#   5. exchange withdrawal status",
            "",
            "# April 2025 (FDUSD): public dispute -> price fell below $1 ->",
            "#   issuer denied claims -> peg recovered"
          ]
        }
      },
      {
        h: "How to treat FDUSD as a holder",
        p: [
          "Read the latest attestation and check the reserve composition and the ratio of reserves to supply. Remember that an attestation is a point-in-time examination, not a continuous audit of every transaction. Diversifying across stablecoin issuers and keeping only working balances on exchanges reduces the impact of any single issuer's stress event.",
          "If FDUSD trades below $1 while you hold it, the choice is between selling at a discount and waiting for recovery or redemption. If the issuer's reserves are intact and the discount is panic in a thin order book, selling locks in the loss; if there is a genuine reserve problem, waiting may be worse. The answer depends on the evidence from the attestation and the issuer's disclosures, not on the price alone."
        ],
        ul: [
          "<b>Cash and Treasuries, attested.</b> Read the latest report for composition and supply coverage.",
          "<b>Smaller issuer, thinner arbitrage.</b> Confidence shocks move the price more than for USDC.",
          "<b>Direct redemption is limited.</b> Most holders exit via exchanges.",
          "<b>Don't panic-sell before checking.</b> The April 2025 discount reversed after the issuer responded."
        ],
        warn: "A smaller stablecoin can trade well below $1 for hours or days in a confidence shock even when its reserves are intact. Holding large idle balances in a single smaller stablecoin concentrates issuer and venue risk."
      }
    ],
    faq: [
      {
        q: "What backs FDUSD?",
        a: "First Digital says FDUSD is backed 1:1 by cash and US Treasury bills held in segregated accounts, with periodic attestations by an independent auditor. The attestation reports list reserve composition and supply."
      },
      {
        q: "Why did FDUSD fall below $1 in April 2025?",
        a: "A public dispute over FDUSD's backing caused a wave of selling on exchanges. First Digital denied the claims and said reserves were intact, and the price recovered toward $1 as confidence returned and arbitrage stepped in."
      },
      {
        q: "Can I redeem FDUSD directly with the issuer?",
        a: "Direct redemption is available to eligible customers under First Digital's terms; most retail holders trade FDUSD on exchanges such as Binance instead, which is why the exchange price can deviate from $1."
      },
      {
        q: "Is FDUSD as safe as USDC?",
        a: "It is a different issuer with a smaller reserve base and less market depth, so its secondary-market price is more sensitive to confidence shocks. Read its attestations and treat it as one issuer among several rather than a risk-free equivalent."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        t: "USDC vs USDT",
        d: "How the two largest stablecoins compare on reserves and risk."
      },
      {
        h: "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        t: "Attestation vs audit",
        d: "What an independent attestation does and does not prove."
      },
      {
        h: "/qa/crypto-stable-pyusd-paxos-backing-chains.html",
        t: "PYUSD backing and chains",
        d: "Another smaller regulated stablecoin's backing structure."
      }
    ]
  },
  {
    slug: "crypto-stable-usdc-vs-usdt-which-safer",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Comparison",
    question: "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
    shortQ: "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and short-dated US Treasuries, largely through the BlackRock-managed Circle Reserve Fund, and publishes monthly attestations; Tether (USDT) holds a broader mix including Treasuries, secured loans, gold and Bitcoin, publishes quarterly attestations, is larger, and is more widely used for trading across many chains. They also differ on regulation (USDC is MiCA-compliant in the EU), freeze policies and chain support.",
    title: "USDC vs USDT: The Real Differences | AutoCat",
    desc: "USDC and USDT compared: issuer, reserves, attestation frequency, regulation, freeze policies and chain support. What actually differs and what is similar.",
    keywords: "usdc vs usdt, usdc or usdt difference, circle vs tether, usdc reserves vs usdt reserves, mica usdt delist, stablecoin comparison, which stablecoin is safer",
    lede: "USDC and USDT both promise one dollar per token and both are redeemable with their issuers, but they are different institutions with different reserve portfolios, reporting cadences, regulatory positions and chain footprints. USDT is the largest and most liquid trading stablecoin across many networks; USDC is the most widely integrated in regulated DeFi and is MiCA-compliant in the EU. The right choice depends on which venue, chain and jurisdiction you are using them in.",
    short: [
      {
        b: "Reserves: Treasuries and cash, with different mixes.",
        t: "Circle holds USDC reserves mostly in cash and short-dated US Treasuries, largely in the Circle Reserve Fund managed by BlackRock; Tether holds US Treasuries, cash equivalents, secured loans, gold and Bitcoin among its reserves."
      },
      {
        b: "Reporting cadence differs.",
        t: "Circle publishes monthly reserve attestations; Tether publishes quarterly attestations. Neither is a full audit of financial statements, but the frequency and composition differ."
      },
      {
        b: "Regulation, freezes and chains differ.",
        t: "USDC is MiCA-compliant in the EU, while USDT was delisted by some EU exchanges; both issuers can freeze addresses; USDT is more widely deployed across chains and trading pairs."
      }
    ],
    blocks: [
      {
        h: "The main differences in a table",
        p: [
          "USDC is issued by Circle Internet Group, a US-listed company, and its reserves are held in cash and short-dated US Treasuries, with the majority in the Circle Reserve Fund (USDXX), a US government money market fund managed by BlackRock. Circle publishes monthly attestations by Deloitte and daily reserve disclosures on its website. USDT is issued by Tether, whose reserves include US Treasuries, cash and cash equivalents, secured loans, gold, Bitcoin and other investments; Tether publishes quarterly attestations by BDO and reports substantial excess reserves.",
          "Regulation is a visible difference. USDC is compliant with the EU's MiCA framework, and Circle has a French e-money licence; USDT was not MiCA-compliant as of 2024–2025 and some EU exchanges delisted it for EU users. Both issuers operate blacklist/freeze functions on their contracts, and both cooperate with law enforcement; the practical difference is the contractual and regulatory framework around each."
        ],
        table: {
          head: [
            "Aspect",
            "USDC (Circle)",
            "USDT (Tether)"
          ],
          rows: [
            [
              "Issuer",
              "Circle Internet Group (US-listed)",
              "Tether Limited"
            ],
            [
              "Reserves",
              "Cash and short-dated US Treasuries; mostly Circle Reserve Fund (BlackRock)",
              "Treasuries, cash equivalents, secured loans, gold, Bitcoin, other"
            ],
            [
              "Attestation",
              "Monthly (Deloitte); daily reserve page",
              "Quarterly (BDO); reserve reports"
            ],
            [
              "Regulation",
              "MiCA-compliant in the EU",
              "Not MiCA-compliant; delisted by some EU exchanges"
            ],
            [
              "Freeze ability",
              "Blacklister/pauser roles in the contract",
              "Owner can blacklist and burn funds (Ethereum, Tron and others)"
            ],
            [
              "Chain footprint",
              "Wide, native issuance through Circle on many chains",
              "Very wide, especially Tron TRC-20 and Ethereum"
            ],
            [
              "Market size / liquidity",
              "Second largest; deep DeFi integration",
              "Largest; deepest trading liquidity"
            ]
          ]
        }
      },
      {
        h: "What is the same",
        p: [
          "Both are fiat-backed stablecoins whose peg depends on trust in the issuer's reserves and on redemption access. Both have depegged briefly during stress: USDC fell to about $0.87 in March 2023 when Silicon Valley Bank failed and held $3.3 billion of its reserves; USDT dipped to around $0.95 in May 2022 during the UST collapse. Both issuers can freeze tokens on their blacklists, and both tokens trade at a small premium or discount on individual exchanges depending on local liquidity.",
          "Both are also subject to issuer and custody risk — a failure of a bank or custodian holding reserves, or a loss of confidence in the issuer's disclosures, can move the price. Diversifying across both issuers is a common way to reduce single-issuer risk, at the cost of holding two tokens and managing two sets of chain deployments."
        ],
        code: {
          lines: [
            "# quick comparison checklist:",
            "#   reserves:      Circle cash+Treasuries (monthly attestation)",
            "#                  Tether diversified incl. gold/BTC/loans (quarterly)",
            "#   regulation:    USDC MiCA-compliant; USDT not (some EU delistings)",
            "#   freeze:        both issuers can blacklist addresses",
            "#   chains:        USDT especially on Tron + Ethereum; USDC native on many",
            "#   depeg history: USDC Mar 2023 ~$0.87; USDT May 2022 ~$0.95",
            "#",
            "# choose based on venue, chain, jurisdiction and issuer diversification"
          ]
        }
      },
      {
        h: "Choosing between them",
        p: [
          "For DeFi on Ethereum L2s, Solana and regulated markets, USDC is often the most integrated and, in the EU, the compliant choice. For trading pairs and liquidity, especially on Tron and across many exchanges, USDT is the default. If you hold a large idle balance, splitting between USDC and USDT reduces single-issuer risk, and keeping the balance in self-custody rather than on an exchange separates the stablecoin risk from exchange solvency risk.",
          "Whichever you use, check the chain and contract address before sending, read the issuer's latest reserve report, and remember that a stablecoin is a credit instrument on its issuer — not a bank deposit. The label 'stable' describes the target price, not a guarantee."
        ],
        ul: [
          "<b>USDC: Treasuries and cash, monthly reports, MiCA.</b> Strong regulated DeFi integration.",
          "<b>USDT: largest liquidity, more diverse reserves, quarterly reports.</b> Default for trading pairs.",
          "<b>Both can freeze addresses.</b> Issuer compliance powers are built into the contracts.",
          "<b>Both have depegged in stress.</b> Diversify and keep self-custody."
        ],
        warn: "Neither stablecoin is risk-free: both depend on their issuer's reserves and both have traded below $1 during market stress. Do not treat either as a bank deposit, and check which issuer and chain your exchange or protocol supports."
      }
    ],
    faq: [
      {
        q: "What is the main difference between USDC and USDT?",
        a: "The issuer and reserves: USDC is issued by Circle and backed mostly by cash and short-dated US Treasuries held largely in the BlackRock-managed Circle Reserve Fund, with monthly attestations; USDT is issued by Tether with a broader reserve mix including Treasuries, loans, gold and Bitcoin, with quarterly attestations."
      },
      {
        q: "Which is safer, USDC or USDT?",
        a: "Both are fiat-backed stablecoins with issuer and custody risk, and both have briefly depegged in stress. USDC has more frequent reporting and MiCA compliance; USDT has larger liquidity and a more diversified reserve base. Many holders split between them."
      },
      {
        q: "Why was USDT delisted in Europe?",
        a: "USDT was not compliant with the EU's MiCA regulation, so some EU exchanges delisted it for EU users. USDC is MiCA-compliant and Circle holds an EU e-money licence."
      },
      {
        q: "Can Circle or Tether freeze my stablecoins?",
        a: "Yes. Both issuers have blacklist/freeze functions in their contracts and cooperate with law enforcement. Funds at a blacklisted address can be frozen or burned by the issuer."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        t: "USDC reserves and Circle Reserve Fund",
        d: "What backs USDC and who holds it."
      },
      {
        h: "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        t: "USDT reserves",
        d: "What Tether's reserves contain and how they are reported."
      },
      {
        h: "/qa/crypto-stable-usdc-depeg-svb-cause.html",
        t: "USDC's March 2023 depeg",
        d: "How a bank failure pushed USDC to about $0.87."
      }
    ]
  },
  {
    slug: "crypto-stable-dai-peg-stability-module-psm",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · DAI",
    question: "How does DAI keep its $1 peg with the Peg Stability Module?",
    shortQ: "The Peg Stability Module (PSM) lets anyone swap DAI for approved stablecoins such as USDC (and others, depending on the current configuration) at a 1:1 rate minus a fee, and swap back. When DAI trades below $1, traders buy cheap DAI and redeem it through the PSM for $1 of USDC; when DAI trades above $1, they mint DAI through the PSM with USDC and sell it. The PSM holds the stablecoins as collateral, making DAI partly a wrapper on other stablecoins and on the collateral in Maker/Sky vaults.",
    title: "DAI Peg Stability Module (PSM) Explained | AutoCat",
    desc: "DAI's Peg Stability Module swaps DAI 1:1 with USDC and other stablecoins minus a fee, creating the arbitrage that holds DAI near $1. How the PSM works and its risks.",
    keywords: "dai psm, peg stability module makerdao, dai peg mechanism, dai usdc 1:1 swap, sky usds psm, how dai stays at $1, dai collateral",
    lede: "DAI has no bank account of dollars behind it. It is backed by crypto collateral in vaults and, increasingly, by other stablecoins through the Peg Stability Module. The PSM is the arbitrage channel that anchors DAI to $1: users can swap DAI for USDC at par (minus a small fee) and back, which caps how far DAI can trade from the dollar. It is simple and effective, but it means DAI's stability is connected to the stablecoins held in the PSM.",
    short: [
      {
        b: "The PSM swaps DAI 1:1 with stablecoins.",
        t: "Users deposit approved stablecoins (such as USDC) into the PSM and mint DAI at 1:1 minus a fee, or return DAI to get the stablecoin back; the fee and the allowed stablecoins are set by governance."
      },
      {
        b: "It anchors the peg through arbitrage.",
        t: "If DAI trades below $1, buy it cheap and swap it through the PSM for $1 of USDC; if DAI trades above $1, mint DAI with USDC at par and sell it. The PSM holds the deposited stablecoins as collateral."
      },
      {
        b: "It links DAI to the stablecoins inside it.",
        t: "Because the PSM holds USDC and other stablecoins, a depeg of one of those (for example USDC in March 2023) pulls DAI's market price and its collateral value together, which is why DAI also relies on vaults, RWA and the surplus buffer."
      }
    ],
    blocks: [
      {
        h: "How the PSM works",
        p: [
          "In MakerDAO (now Sky), the Peg Stability Module is a contract that accepts approved stablecoins and issues DAI against them at a fixed 1:1 ratio minus a fee. When a user deposits USDC, the PSM mints DAI to them; when a user returns DAI, the PSM burns the DAI and returns the stablecoin. The PSM holds the stablecoin reserves in its own contract, and governance sets parameters such as the fee (sometimes zero, sometimes a small spread) and which stablecoins are accepted.",
          "This creates a simple arbitrage band: DAI cannot trade much below $1 because anyone can buy DAI on the market and redeem it for $1 of stablecoin through the PSM (minus the fee); it cannot trade much above $1 because anyone can deposit stablecoin and mint DAI at $1 (plus the fee) to sell. The band is bounded by the fee and by the PSM's available capacity; if the PSM is full or empty, the arbitrage channel narrows and DAI's peg depends on the other collateral types and market makers."
        ],
        table: {
          head: [
            "Trade",
            "PSM action",
            "Effect"
          ],
          rows: [
            [
              "Deposit USDC (or approved stablecoin)",
              "Mint DAI at 1:1 minus fee",
              "New DAI supply backed by the stablecoin in the PSM"
            ],
            [
              "Return DAI",
              "Burn DAI and withdraw the stablecoin at 1:1 minus fee",
              "Reduces DAI supply; releases PSM collateral"
            ],
            [
              "DAI below $1",
              "Buy DAI, redeem via PSM for $1 stablecoin",
              "Buying lifts DAI toward $1"
            ],
            [
              "DAI above $1",
              "Mint DAI with stablecoin at $1, sell DAI",
              "Selling lowers DAI toward $1"
            ],
            [
              "PSM capacity full/empty",
              "Arbitrage channel limited",
              "Peg relies on other collateral and market makers"
            ]
          ]
        }
      },
      {
        h: "A worked example and the March 2023 stress test",
        p: [
          "If DAI trades at $0.99 and the PSM fee is 0%, a trader buys 1,000 DAI for $990, deposits it in the PSM, receives about $1,000 of USDC, and earns $10 minus gas and slippage. The buying pressure on DAI in the market and the redemption through the PSM pull the price back to $1. The reverse happens when DAI trades at $1.01: deposit $1,000 USDC to mint 1,000 DAI and sell it for $1,010.",
          "In March 2023, when USDC briefly depegged to about $0.87 after the SVB failure, DAI traded below $1 too — because a large share of DAI's backing was USDC in the PSM, so DAI's collateral was worth less at the same time. The lesson is that a PSM-backed peg is only as strong as the stablecoins in the PSM; diversification of collateral (crypto vaults, real-world assets and other stablecoins) and the surplus buffer matter."
        ],
        code: {
          lines: [
            "# PSM arbitrage:",
            "#   DAI market price 0.99, PSM fee 0%:",
            "#     buy 1,000 DAI for $990 -> swap via PSM -> receive ~1,000 USDC",
            "#     profit ~$10 minus gas/slippage",
            "#   DAI market price 1.01:",
            "#     deposit 1,000 USDC -> mint 1,000 DAI -> sell for $1,010",
            "",
            "# peg band ~ 1 +/- fee",
            "# risk: if USDC in PSM depegs, DAI's backing falls with it"
          ]
        }
      },
      {
        h: "What the PSM means for a DAI holder",
        p: [
          "DAI's peg is supported by two layers: the PSM arbitrage band around $1, and the collateral in Maker/Sky vaults and real-world assets behind the rest of the supply. The PSM's fee parameters can be changed by governance, including fees that discourage using the facility when the backing stablecoins are stressed or when the system wants to reduce exposure.",
          "For holders, the practical points are the same as for other stablecoins: check the collateral composition (how much is USDC or other stablecoins versus crypto vaults and RWAs), watch what happens to DAI in stress, and remember that DAI can be upgraded to USDS in the Sky rebrand. DAI is not a bank deposit; it is a claim on a diversified collateral pool with a $1 target."
        ],
        ul: [
          "<b>PSM is the arbitrage channel.</b> Swap DAI 1:1 with approved stablecoins minus a fee.",
          "<b>Fees and capacity bound the peg.</b> Governance can set the fee and pause or limit the PSM.",
          "<b>DAI inherits the PSM's risks.</b> A depeg of USDC dragged DAI below $1 in March 2023.",
          "<b>Collateral is diversified.</b> Vaults, RWAs and other stablecoins sit alongside the PSM."
        ],
        warn: "DAI's peg is only as strong as the collateral behind it. In a stress event affecting the stablecoins held in the PSM, DAI can trade below $1 alongside them. Read the collateral composition before treating DAI as a risk-free dollar."
      }
    ],
    faq: [
      {
        q: "What is the DAI Peg Stability Module?",
        a: "A contract that lets users swap DAI 1:1 with approved stablecoins such as USDC minus a fee. It holds the stablecoins as collateral and provides the arbitrage channel that anchors DAI to $1."
      },
      {
        q: "How does the PSM keep DAI at $1?",
        a: "When DAI trades below $1, traders buy it and redeem it through the PSM for $1 of stablecoin; when it trades above $1, they mint DAI with stablecoin at $1 and sell it. The fee sets a narrow band around $1."
      },
      {
        q: "Why did DAI depeg when USDC did in March 2023?",
        a: "A large share of DAI's backing was USDC held in the PSM. When USDC fell to about $0.87, DAI's collateral was worth less at the same time, so DAI also traded below $1 until USDC recovered."
      },
      {
        q: "What collateral backs the rest of DAI?",
        a: "Beyond the PSM's stablecoins, DAI is backed by crypto collateral in Maker/Sky vaults, real-world assets and other collateral types, with a surplus buffer. Governance sets the risk parameters and the PSM fees."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-dai-collateral-liquidation-risk.html",
        t: "DAI collateral and liquidation risk",
        d: "What happens if vault collateral falls sharply."
      },
      {
        h: "/qa/crypto-makerdao-sky-usds-upgrade.html",
        t: "Sky and USDS upgrade",
        d: "How DAI converts to USDS in the MakerDAO rebrand."
      },
      {
        h: "/qa/crypto-curve-3pool-imbalance-slippage.html",
        t: "Curve 3pool imbalance",
        d: "How stable swaps react when a stablecoin depegs."
      }
    ]
  },
  {
    slug: "crypto-stable-dai-collateral-liquidation-risk",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · DAI",
    question: "Can DAI lose its peg if MakerDAO vaults are liquidated?",
    shortQ: "A sharp drop in crypto collateral can produce bad debt in Maker/Sky vaults if liquidations cannot cover the debt, which erodes DAI's backing and can weaken the peg. The system's defences are overcollateralization, the surplus buffer, MKR/ SKY backstop minting, the PSM and the diversification into real-world assets; a liquidation cascade by itself does not break the peg, but a loss larger than the buffer would.",
    title: "DAI Collateral, Liquidation and Peg Risk | AutoCat",
    desc: "How DAI could lose its peg if Maker vault liquidations leave bad debt: overcollateralization, surplus buffer, MKR backstop, PSM and RWA diversification.",
    keywords: "dai depeg risk, makerdao liquidation bad debt, dai collateral liquidation, dai surplus buffer, mkr backstop, dai peg risk",
    lede: "DAI is a crypto-backed stablecoin: most of its supply is minted by borrowers who lock collateral in vaults and borrow DAI against it. If the collateral falls, the vault is liquidated and the collateral sold to cover the debt. The peg is threatened only if a fall is so fast or the collateral so illiquid that liquidations leave debt uncovered — bad debt that no one repaid. Maker/Sky has a layered set of buffers for exactly that case.",
    short: [
      {
        b: "Liquidations cover most drops.",
        t: "Each vault is overcollateralized; when the collateral value falls below the liquidation ratio, the position is liquidated and the collateral auctioned to repay the DAI debt plus a penalty."
      },
      {
        b: "Bad debt is the real risk.",
        t: "If the collateral gaps down faster than liquidators can sell it, the auction proceeds fall short of the debt and the system records bad debt, reducing the backing per DAI."
      },
      {
        b: "Buffers absorb losses first.",
        t: "The surplus buffer (Sky/Maker's capital), the ability to mint MKR/SKY to recapitalise, the PSM's stablecoin collateral and real-world assets are the layers meant to absorb bad debt before DAI holders are affected."
      }
    ],
    blocks: [
      {
        h: "How vault liquidations work",
        p: [
          "A borrower locks collateral (ETH, stETH, wstETH, WBTC and others) in a vault and mints DAI up to a maximum loan-to-value. If the collateral price falls so the vault's ratio reaches the liquidation ratio, keepers liquidate it: they repay the DAI debt and receive the collateral at a penalty. The system's stability fee is the interest on the debt; liquidation penalties add to the surplus buffer.",
          "Liquidations are designed to leave the system whole: the penalty and the overcollateralization protect against ordinary price moves. The dangerous scenario is a gap — a collateral that falls 40% in minutes on a thin market, or an asset that loses liquidity — where auctions cannot sell the collateral for enough to cover the debt. That shortfall is bad debt, and it reduces the value backing the remaining DAI."
        ],
        table: {
          head: [
            "Protection layer",
            "How it works",
            "Limits"
          ],
          rows: [
            [
              "Overcollateralization",
              "Borrowers lock more collateral than the DAI they mint",
              "Protects against normal drops, not gaps"
            ],
            [
              "Liquidation penalty",
              "Keepers pay a penalty when liquidating",
              "Feeds the surplus buffer"
            ],
            [
              "Surplus buffer",
              "Protocol capital set aside from fees and penalties",
              "Absorbs bad debt up to its size"
            ],
            [
              "MKR/SKY backstop",
              "Governance can mint and auction the governance token to recapitalise",
              "Dilutes governance token holders, not DAI holders directly"
            ],
            [
              "PSM stablecoins",
              "DAI backed 1:1 by USDC and other stablecoins",
              "Safe as the stablecoins in it"
            ],
            [
              "Real-world assets",
              "Treasury and credit exposure diversifies collateral",
              "Different risks (credit, custody, legal)"
            ]
          ]
        }
      },
      {
        h: "Historical stress: March 2020 and beyond",
        p: [
          "In March 2020, during the COVID crash, ETH fell sharply and MakerDAO suffered bad debt when liquidation auctions failed because keepers could not bid — the system survived through debt auctions that minted MKR and an emergency shutdown mechanism. That event led to major changes: the PSM, the surplus buffer, new liquidation systems and collateral diversification.",
          "In March 2023, when USDC depegged after the SVB failure, DAI traded below $1 because much of its backing was USDC in the PSM; it recovered when USDC did. Those episodes show the two channels of peg risk: collateral bad debt in vaults, and the quality of the stablecoins held in the PSM. The system's response has been to diversify collateral, hold real-world assets and build buffers."
        ],
        code: {
          lines: [
            "# simplified vault liquidation:",
            "#   collateral value C, DAI debt D, liquidation ratio LR",
            "#   liquidated when C / D < LR",
            "#   keeper repays D and takes collateral worth C (plus penalty)",
            "#",
            "# bad debt occurs when C < D at liquidation (gap):",
            "#   shortfall = D - C -> absorbed by surplus buffer,",
            "#   then MKR/SKY backstop if needed",
            "#",
            "# emergency shutdown: governance can trigger a global settlement",
            "#   letting DAI holders redeem collateral pro rata"
          ]
        }
      },
      {
        h: "What a DAI holder should watch",
        p: [
          "Check the collateral composition and the size of the surplus buffer relative to potential bad debt. A large share in crypto vaults means more exposure to a crypto crash; a large share in RWA and PSM stablecoins means more exposure to credit and stablecoin risk. Watch governance decisions on debt ceilings, liquidation parameters and the emergency shutdown module.",
          "If DAI trades below $1, the PSM is usually the first arbitrage channel; if the discount persists despite the PSM, the market is doubting the backing — check the collateral and buffers. DAI's emergency shutdown is a last-resort mechanism that lets holders redeem their share of the collateral, which is a protection but can take time and may not return exactly $1."
        ],
        ul: [
          "<b>Overcollateralization absorbs normal drops.</b> Vaults are liquidated before losses reach DAI.",
          "<b>Bad debt is the tail risk.</b> A gap faster than liquidations can leave debt uncovered.",
          "<b>Buffers come before DAI holders.</b> Surplus buffer, MKR/SKY backstop, PSM and RWAs.",
          "<b>Watch collateral composition.</b> Crypto vaults, stablecoins and RWAs carry different risks."
        ],
        warn: "In a severe crypto crash or a depeg of the stablecoins in the PSM, DAI can trade below $1 while the system works through liquidations. DAI is a collateralised credit instrument, not a bank deposit."
      }
    ],
    faq: [
      {
        q: "Can DAI lose its peg if MakerDAO vaults are liquidated?",
        a: "Ordinary liquidations leave the system whole through overcollateralization and penalties. The peg is at risk only if a fast crash creates bad debt larger than the surplus buffer and backstop — or if the stablecoins held in the PSM depeg."
      },
      {
        q: "What happened to DAI in March 2020?",
        a: "During the COVID crash ETH fell sharply and liquidation auctions failed, leaving MakerDAO with bad debt. The system recapitalised through MKR debt auctions and later added the PSM, a surplus buffer and better liquidation systems."
      },
      {
        q: "What is the Maker/Sky surplus buffer?",
        a: "Protocol capital accumulated from stability fees and liquidation penalties that absorbs bad debt before DAI holders are affected. If it is insufficient, governance can mint and sell MKR/SKY to recapitalise."
      },
      {
        q: "What is emergency shutdown for DAI?",
        a: "A governance-triggered global settlement that freezes the system and lets DAI holders redeem their pro-rata share of the collateral. It is a last-resort protection, not a quick guarantee of exactly $1."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-dai-peg-stability-module-psm.html",
        t: "DAI Peg Stability Module",
        d: "The stablecoin swap channel that anchors the DAI peg."
      },
      {
        h: "/qa/crypto-makerdao-sky-usds-upgrade.html",
        t: "Sky and USDS upgrade",
        d: "How the MakerDAO rebrand and USDS change the stablecoin."
      },
      {
        h: "/qa/crypto-stable-algorithmic-ust-collapse.html",
        t: "Why algorithmic stablecoins fail",
        d: "The contrast with a collateralised stablecoin like DAI."
      }
    ]
  },

  {
    slug: "crypto-stable-algorithmic-ust-collapse",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Algorithmic",
    question: "Why did UST and LUNA collapse, and are algorithmic stablecoins safe?",
    shortQ: "UST was an algorithmic stablecoin backed by its sister token LUNA: redeeming 1 UST minted $1 of LUNA and burning LUNA minted UST. When large UST withdrawals began in May 2022, UST slipped below $1, the arbitrage minted enormous amounts of LUNA, LUNA's price collapsed, and the falling LUNA made it impossible to defend the UST peg — a reflexive death spiral that erased about $40 billion. Pure algorithmic stablecoins backed by a floating token are not safe; the collapse is the textbook lesson.",
    title: "Why Algorithmic Stablecoins Like UST Collapsed | AutoCat",
    desc: "UST relied on minting and burning LUNA to hold $1. When confidence broke in May 2022, the arbitrage hyperinflated LUNA and the peg collapsed in a reflexive spiral.",
    keywords: "ust luna collapse, algorithmic stablecoin risk, terra ust depeg, why did ust fail, death spiral stablecoin, algorithm stablecoin explained, anchor protocol 20%",
    lede: "Algorithmic stablecoins try to hold a dollar peg without holding a dollar of reserves per token. The model that failed most spectacularly was Terra's UST, which was convertible 1:1 into the sister token LUNA at a fixed $1 accounting value. The peg depended on the market believing LUNA was worth the backing. Once withdrawals became large enough that the arbitrage had to mint more LUNA than the market could absorb, the price of LUNA fell, the backing shrank, and the peg broke in days.",
    short: [
      {
        b: "UST was backed by LUNA, not dollars.",
        t: "Anyone could burn 1 UST to mint $1 of LUNA or burn $1 of LUNA to mint 1 UST; the peg held only as long as LUNA's market value could absorb the redemptions."
      },
      {
        b: "The death spiral.",
        t: "In May 2022 large UST withdrawals pushed UST below $1; arbitrageurs burned UST to mint LUNA and sold it, LUNA's price collapsed, so each UST was backed by less value, which pushed UST lower still."
      },
      {
        b: "Pure algorithmic pegs are not safe.",
        t: "A stablecoin backed by a floating token is reflexive: the mechanism works only while confidence holds. Fully collateralised fiat or crypto-backed designs carry different risks but do not depend on a sister token's price to defend the peg."
      }
    ],
    blocks: [
      {
        h: "How UST was supposed to hold $1",
        p: [
          "Terra's UST was a seigniorage-style algorithmic stablecoin. Its sister token, LUNA, was used to absorb volatility: burning 1 UST minted $1 worth of LUNA (at the protocol's accounting price) and burning $1 of LUNA minted 1 UST. If UST traded below $1, traders could buy cheap UST, burn it for $1 of LUNA and sell the LUNA for a profit, which reduced UST supply and lifted its price; if UST traded above $1, traders could burn LUNA to mint UST and sell it.",
          "The demand for UST was boosted by Anchor Protocol, a savings product on Terra that paid a headline ~20% yield on UST deposits. That yield attracted large deposits, and for a time the system worked: UST held its peg and LUNA's price rose, increasing the value of the backing. The critical weakness was that the backing was the same asset that the defence mechanism would have to dilute in a crisis."
        ],
        table: {
          head: [
            "Mechanism",
            "Intended effect",
            "Crisis behaviour"
          ],
          rows: [
            [
              "Burn 1 UST -> mint $1 of LUNA",
              "Arbitrage lifts UST below $1 by reducing supply",
              "Mints ever more LUNA as UST falls; LUNA price collapses"
            ],
            [
              "Burn $1 of LUNA -> mint 1 UST",
              "Arbitrage lowers UST above $1 by adding supply",
              "Irrelevant once confidence breaks"
            ],
            [
              "Anchor 20% yield",
              "Drives demand for UST deposits",
              "Withdrawals from Anchor started the run"
            ],
            [
              "LUNA market cap as backing",
              "Backing grows when LUNA rises",
              "Backing shrinks as LUNA is diluted and sold"
            ]
          ]
        }
      },
      {
        h: "The May 2022 spiral",
        p: [
          "In early May 2022 large withdrawals from Anchor and other UST venues pushed UST below $1. Arbitrageurs began burning UST to mint LUNA and selling it; the LUNA price fell, which reduced the value backing each UST and made holders more willing to exit. The protocol's LUNA supply expanded dramatically as more UST was redeemed — hyperinflation in days — and the price of LUNA collapsed toward zero. With LUNA nearly worthless, the arbitrage could no longer mint enough value to support UST, and UST fell far below $1.",
          "Estimates put the value destroyed at around $40 billion or more across UST and LUNA. The after-effects spread to lenders and funds exposed to UST, contributing to the failures of several crypto firms later in 2022. The episode is the standard reference for why algorithmic pegs backed by a floating token can fail catastrophically: the defence mechanism is reflexive and disappears exactly when it is needed."
        ],
        code: {
          lines: [
            "# the reflexive loop (conceptual):",
            "#   UST < $1 -> arbitrage: burn 1 UST, mint $1 of LUNA, sell LUNA",
            "#   -> more LUNA supply -> LUNA price falls",
            "#   -> backing value per UST falls -> more selling of UST",
            "#   -> repeat until LUNA ~ 0 and UST ~ 0",
            "",
            "# contrast:",
            "#   fiat-backed: reserves (cash/Treasuries) > supply",
            "#   crypto-backed: overcollateralized vaults + liquidation + buffers",
            "#   algorithmic: backing = a floating sister token"
          ]
        }
      },
      {
        h: "Are any algorithmic stablecoins safe?",
        p: [
          "A pure algorithmic stablecoin whose backing is a floating native token has the same structural weakness as UST, no matter how clever the mechanism. Hybrid designs are more nuanced: some 'algorithmic' or 'synthetic' stablecoins hold substantial collateral (crypto or real-world assets) and use an algorithm only for part of the supply or for yield, and fully collateralised crypto-backed stablecoins like DAI, GHO and crvUSD do not rely on a sister token to defend the peg — they rely on overcollateralization and liquidation.",
          "The lesson for holders is to ask what the stablecoin is redeemable for and who bears the loss if the peg breaks. A token backed by actual assets in custody can still depeg if the assets are doubted (USDC in March 2023), but it has something to redeem for. A token backed by a floating sister token has only confidence."
        ],
        ul: [
          "<b>UST's backing was LUNA.</b> The defence mechanism diluted the backing itself.",
          "<b>Anchor's 20% yield pulled in deposits.</b> Large withdrawals started the run.",
          "<b>Reflexive pegs fail in stress.</b> The arbitrage collapses exactly when needed.",
          "<b>Ask what backs the token.</b> Real reserves vs a floating sister token."
        ],
        warn: "High advertised yields on a stablecoin are a warning sign if the yield is funded from token issuance or incentives rather than real revenue. UST's ~20% Anchor yield was the demand engine that made the collapse so large."
      }
    ],
    faq: [
      {
        q: "Why did UST and LUNA collapse?",
        a: "UST was redeemable for $1 of the floating sister token LUNA. When large UST withdrawals in May 2022 pushed UST below $1, arbitrage minted huge amounts of LUNA, its price collapsed, the backing shrank, and the peg broke in a death spiral."
      },
      {
        q: "What is a death spiral in algorithmic stablecoins?",
        a: "A reflexive loop where a depeg causes the protocol to mint more of its sister token to defend the peg, which lowers the sister token's price and therefore the backing value, driving more selling of the stablecoin until both collapse."
      },
      {
        q: "Are all algorithmic stablecoins unsafe?",
        a: "Pure designs backed only by a floating native token share UST's structural weakness. Hybrid and collateralised stablecoins (DAI, GHO, crvUSD, USDe) carry different risks — liquidation, funding, counterparty — but do not depend on a sister token's price to defend the peg."
      },
      {
        q: "How much was lost in the UST collapse?",
        a: "Estimates put the value destroyed at roughly $40 billion or more across UST and LUNA, with follow-on failures at crypto lenders and funds exposed to UST later in 2022."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        t: "Three types of stablecoins",
        d: "How algorithmic designs compare with fiat-backed and crypto-backed ones."
      },
      {
        h: "/qa/crypto-stable-peg-arbitrage-how-it-works.html",
        t: "How peg arbitrage works",
        d: "Why arbitrage failed to save UST when confidence broke."
      },
      {
        h: "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        t: "Stablecoin depeg on Curve",
        d: "How a depeg unbalances stable swap pools and causes slippage."
      }
    ]
  },
  {
    slug: "crypto-stable-stablecoin-types-fiat-crypto-algo",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Basics",
    question: "What are the three types of stablecoins and how do their pegs work?",
    shortQ: "Fiat-backed stablecoins (USDC, USDT, PYUSD, FDUSD) hold cash and short-term government debt in custody and redeem at $1. Crypto-backed stablecoins (DAI, GHO, crvUSD, USDe) are backed by overcollateralized crypto positions or delta-neutral hedges and defend the peg through liquidation or redemption. Algorithmic stablecoins rely on mint-and-burn rules and a floating sister token, which is why the pure model (UST) failed catastrophically.",
    title: "Three Types of Stablecoins and How Their Pegs Work | AutoCat",
    desc: "Fiat-backed, crypto-backed and algorithmic stablecoins: what backs each one, how the peg is defended, and the specific risks of each design.",
    keywords: "types of stablecoins, fiat backed stablecoin, crypto collateralized stablecoin, algorithmic stablecoin, stablecoin peg mechanism, usdc usdt dai usde comparison",
    lede: "Stablecoins all target $1, but they get there in very different ways. A fiat-backed token is a claim on cash and government debt in a bank or money market fund. A crypto-backed token is a loan against crypto collateral with liquidation rules. An algorithmic token tries to hold the peg with supply rules and a sister token. Each design has a different failure mode, and knowing which you hold tells you what to watch.",
    short: [
      {
        b: "Fiat-backed: claims on reserves.",
        t: "USDC, USDT, PYUSD and FDUSD hold dollars, US Treasuries and cash equivalents with custodians and redeem at par through the issuer; their main risks are reserve custody, issuer trust and redemption access."
      },
      {
        b: "Crypto-backed: loans against collateral.",
        t: "DAI, GHO and crvUSD are minted against overcollateralized crypto positions and defended by liquidation and buffers; USDe is backed by crypto collateral hedged with short perpetual futures. Their risks are collateral crashes, liquidation and funding."
      },
      {
        b: "Algorithmic: supply rules and a sister token.",
        t: "Pure algorithmic designs (UST) backed the stablecoin with a floating sister token and collapsed in a reflexive spiral; hybrid and collateralised designs fall back on real collateral."
      }
    ],
    blocks: [
      {
        h: "The three designs side by side",
        p: [
          "Fiat-backed stablecoins are the largest category. The issuer holds reserves in cash, bank deposits and short-dated US Treasuries and promises to redeem tokens at $1. The peg is defended by redemption and arbitrage: when the market price falls, traders buy and redeem with the issuer. The primary risks are the quality and custody of the reserves (a bank failure or a loss), the issuer's solvency and disclosures, and whether redemption is accessible.",
          "Crypto-backed stablecoins are minted by borrowers who lock crypto collateral (ETH, LSTs, BTC) in vaults or lending markets and borrow the stablecoin against it. The peg is defended by overcollateralization, liquidation of undercollateralized vaults and arbitrage through redemption or a stability module. USDe is a variant: crypto collateral hedged with short perps so the portfolio is delta-neutral. Risks include collateral crashes, liquidation bad debt, funding rates and counterparty custody."
        ],
        table: {
          head: [
            "Type",
            "Examples",
            "Backing",
            "Main risk"
          ],
          rows: [
            [
              "Fiat-backed",
              "USDC, USDT, PYUSD, FDUSD",
              "Cash, bank deposits, US Treasuries",
              "Reserve custody, issuer trust, redemption access"
            ],
            [
              "Crypto-backed (vaults)",
              "DAI, GHO, crvUSD",
              "Overcollateralized crypto loans",
              "Collateral crash, bad debt, liquidation"
            ],
            [
              "Synthetic delta-neutral",
              "USDe",
              "Crypto collateral + short perps",
              "Negative funding, counterparty/custody"
            ],
            [
              "Algorithmic (pure)",
              "UST (failed)",
              "Floating sister token",
              "Reflexive death spiral"
            ],
            [
              "Hybrid",
              "FRAX current design and others",
              "Mostly collateral plus some algorithm",
              "Depends on the collateral share"
            ]
          ]
        }
      },
      {
        h: "How each defends the peg",
        p: [
          "Fiat-backed pegs are defended by redemption: the issuer exchanges tokens for dollars at par for eligible holders, and arbitrageurs close any market discount. The mechanism is only as strong as the reserves and the willingness to redeem; when reserve doubt appears (USDC and SVB, 2023) the market can price a haircut before redemption resumes normally.",
          "Crypto-backed pegs are defended by liquidation and redemption channels: if the collateral falls, vaults are liquidated to repay the debt; arbitrage through a stability module or direct redemption closes market discounts. Algorithmic pegs are defended by mint-and-burn rules that depend on the market value of the sister token; when that value collapses, the defence disappears. Understanding which mechanism defends your stablecoin tells you which data to watch: reserve reports for fiat-backed, collateral and liquidation health for crypto-backed, and the sister token and confidence for algorithmic."
        ],
        code: {
          lines: [
            "# peg defence by design:",
            "#   fiat-backed    : redeem at issuer -> arbitrage closes discount",
            "#   crypto-backed  : liquidate vaults + redeem/stability module",
            "#   delta-neutral  : redemption (cooldown) + funding-driven backing",
            "#   algorithmic    : mint/burn with sister token -> fails if token falls",
            "",
            "# what to monitor:",
            "#   fiat   -> reserve report, custodian banks, redemption terms",
            "#   crypto -> collateral ratio, liquidation buffer, oracle",
            "#   algo   -> sister token price and confidence (avoid pure designs)"
          ]
        }
      },
      {
        h: "Practical guidance for holders",
        p: [
          "Most users should hold fiat-backed or well-collateralised stablecoins and diversify across a couple of issuers. Read the reserve report for fiat-backed tokens (composition, custody, attestation frequency) and the collateral composition for crypto-backed ones. Be sceptical of high yields on a stablecoin: if the yield comes from token incentives or from a floating sister token, it is a risk premium, not free income.",
          "Whatever the type, keep the stablecoin in a self-custody wallet for large balances so exchange insolvency is a separate risk from the stablecoin's own risk, and check the chain and contract address before sending. 'Stablecoin' is a design goal, not a guarantee — each type has a failure mode that has happened at least once."
        ],
        ul: [
          "<b>Read what backs it.</b> Cash and Treasuries, crypto vaults, or a sister token.",
          "<b>Know the defence.</b> Redemption, liquidation or mint-and-burn.",
          "<b>Yield is a risk signal.</b> High stablecoin yields come from somewhere.",
          "<b>Diversify and self-custody.</b> Separate issuer risk from exchange risk."
        ],
        warn: "Pure algorithmic stablecoins backed by a floating token have failed catastrophically. Even fiat-backed and crypto-backed designs can trade below $1 in stress; do not treat any stablecoin as a bank deposit."
      }
    ],
    faq: [
      {
        q: "What are the three main types of stablecoins?",
        a: "Fiat-backed (USDC, USDT, PYUSD, FDUSD) backed by cash and Treasuries; crypto-backed (DAI, GHO, crvUSD, USDe) backed by crypto collateral or hedged positions; and algorithmic (UST) backed by supply rules and a floating sister token."
      },
      {
        q: "How does a fiat-backed stablecoin keep its peg?",
        a: "The issuer holds reserves in cash and short-term government debt and redeems tokens for $1 through eligible channels. Arbitrageurs buy any market discount and redeem, pulling the price back to $1 as long as the reserves are trusted."
      },
      {
        q: "How is a crypto-backed stablecoin different?",
        a: "It is minted as a loan against overcollateralized crypto collateral and defended by liquidation of vaults, stability modules and buffers rather than by a bank account of dollars. DAI, GHO and crvUSD are examples; USDe is a delta-neutral synthetic variant."
      },
      {
        q: "Why did algorithmic stablecoins fail?",
        a: "UST was backed by its floating sister token LUNA. When redemptions grew, the arbitrage minted so much LUNA that its price collapsed, shrinking the backing and triggering a reflexive death spiral."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-algorithmic-ust-collapse.html",
        t: "Why UST collapsed",
        d: "The death spiral of a pure algorithmic stablecoin."
      },
      {
        h: "/qa/crypto-stable-usde-delta-neutral-funding-negative.html",
        t: "USDe delta-neutral backing",
        d: "How a synthetic crypto-backed stablecoin works and when it depegs."
      },
      {
        h: "/qa/crypto-ethena-usde-cooldown-7-days.html",
        t: "Ethena USDe cooldown",
        d: "How direct redemption of USDe is processed."
      }
    ]
  },
  {
    slug: "crypto-stable-peg-arbitrage-how-it-works",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Depeg",
    question: "How does arbitrage bring a depegged stablecoin back to $1?",
    shortQ: "When a stablecoin trades below $1, anyone who can redeem it with the issuer at $1 can buy it cheaply on the market and redeem, earning the difference; when it trades above $1, anyone who can mint it at $1 can mint and sell. That buying or selling pressure pulls the market price toward $1 — but only if redemption is open, accessible and trusted, which is why limited redemption (UST) or reserve doubt (USDC in 2023) lets a discount persist.",
    title: "How Depeg Arbitrage Restores a Stablecoin Peg | AutoCat",
    desc: "Depeg arbitrage: buy below $1 and redeem at par, or mint at $1 and sell above it. Why access, cooldowns and trust decide whether the peg recovers quickly.",
    keywords: "stablecoin peg arbitrage, how stablecoin returns to $1, depeg arbitrage, stablecoin redemption arbitrage, usdc usdt peg mechanism, stablecoin arbitrage how it works",
    lede: "A stablecoin's peg is held by an arbitrage trade that is usually boring and small: buy the token for $0.999 and redeem for $1, or mint for $1 and sell for $1.001. The trade is tiny when the peg works, and it becomes the entire market's focus when the price drops. Whether it succeeds depends less on the size of the discount than on whether the exit — redemption with the issuer — is open, fast and believed to be worth $1.",
    short: [
      {
        b: "Below $1: buy and redeem.",
        t: "If the token can be redeemed with the issuer for $1, an arbitrageur buys it at $0.99, redeems at $1 and earns the difference, lifting the market price through buying pressure."
      },
      {
        b: "Above $1: mint and sell.",
        t: "If the token can be minted for $1, an arbitrageur mints and sells at $1.01, adding supply and pushing the price down."
      },
      {
        b: "Arbitrage fails when redemption is closed or doubted.",
        t: "Limited redemption access, cooldowns, fees or doubt about the reserves make arbitrageurs demand a larger discount. UST had no real reserve to redeem for; USDC's redemption worked but reserve doubt still pushed it to about $0.87 temporarily."
      }
    ],
    blocks: [
      {
        h: "The two sides of the arbitrage",
        p: [
          "On the discount side, the arbitrageur needs a redemption channel: a way to exchange the token for $1 of real value. For fiat-backed stablecoins that is the issuer's redemption desk (Circle, Tether, Paxos, First Digital), which may require KYC, a minimum amount and a bank account. For crypto-backed stablecoins it is a stability module (DAI's PSM) or direct redemption against collateral, sometimes with a cooldown (USDe's roughly seven-day cooldown).",
          "On the premium side, the arbitrageur needs a minting channel: deposit collateral with the issuer, receive the stablecoin at $1 and sell it on the market. Minting is usually easier than redeeming because the collateral can be a stablecoin or crypto and the issuer wants supply; but it still requires access and a fee. The size of the fee (and the time to clear) sets how tight the peg band is in normal times: a 0.05% fee means the market price should stay within a fraction of a percent of $1."
        ],
        table: {
          head: [
            "Stablecoin",
            "Redemption channel",
            "Friction / limits"
          ],
          rows: [
            [
              "USDC (Circle)",
              "Issuer redemption via Circle account",
              "KYC/business account, banking rails, fees"
            ],
            [
              "USDT (Tether)",
              "Tether platform redemption",
              "Verified customer, minimum thresholds, fees"
            ],
            [
              "PYUSD / FDUSD",
              "Issuer redemption (Paxos / First Digital)",
              "Eligibility, minimums, banking rails"
            ],
            [
              "DAI",
              "Peg Stability Module swap for USDC/stablecoins",
              "PSM fee, available capacity"
            ],
            [
              "USDe (Ethena)",
              "Protocol redemption for stablecoins",
              "Cooldown about 7 days, eligibility"
            ],
            [
              "UST (Terra)",
              "Mint/burn with LUNA",
              "No real reserve; failed when LUNA collapsed"
            ]
          ]
        }
      },
      {
        h: "Why a discount can persist despite arbitrage",
        p: [
          "Arbitrage is not instantaneous when it is risky. If redemption takes days (USDe cooldown) or requires trust that the issuer will pay $1 (USDC during the SVB weekend), the arbitrageur is taking on risk during the wait and demands a bigger discount. If redemption is limited to a small set of eligible institutions (as with Tether's direct redemption), the arbitrage capital available is smaller and slower to act.",
          "In a panic, the market can overshoot the fundamental value: USDC's reserves had about 8% exposure to SVB, but USDC traded as low as about $0.87 on some venues — a discount larger than the worst-case loss — because thin books and fear dominated. The arbitrageur who bought at $0.87 and redeemed at $1 after the deposit guarantee made a large profit, and the buying helped pull the price back. In UST, there was no $1 reserve to redeem for at all, so the arbitrage was self-defeating."
        ],
        code: {
          lines: [
            "# arbitrage math:",
            "#   discount: buy at P < 1, redeem at 1 after delay T",
            "#     profit = (1 - P) - fees - risk premium for waiting T",
            "#   premium: mint at 1, sell at P > 1",
            "#     profit = (P - 1) - fees",
            "",
            "# USDC Mar 2023: reserves ~8% at SVB, traded ~$0.87 on some venues",
            "#   -> after full deposit guarantee, redeem at $1 -> large arbitrage profit",
            "# UST May 2022: redemption via LUNA -> self-defeating as LUNA fell"
          ]
        }
      },
      {
        h: "What a holder should take from this",
        p: [
          "The peg holds while the redemption promise is credible and accessible. When you see a stablecoin trading below $1, ask: can eligible arbitrageurs actually redeem at $1, how long does it take, and is there a real reserve backing it? If the answer is yes and the discount is driven by thin-book panic, the discount is more likely to close; if redemption is closed or the reserve is doubted, holding through could be expensive.",
          "For your own safety, do not borrow against a depegged stablecoin at its $1 face value, and avoid protocols that hardcode $1 when the market price is lower. If you hold a stablecoin across issuers, a discount in one can be an opportunity for arbitrage capital you already hold — but only if you can redeem and you understand the reserve risk."
        ],
        ul: [
          "<b>Discount -> buy and redeem.</b> Requires an open redemption channel at $1.",
          "<b>Premium -> mint and sell.</b> Requires an open minting channel at $1.",
          "<b>Speed and trust set the band.</b> Cooldowns and reserve doubt widen the discount.",
          "<b>No reserve, no arbitrage.</b> Algorithmic UST had nothing real to redeem for."
        ],
        warn: "A stablecoin trading below $1 is not automatically a buying opportunity. If redemption is closed, delayed or backed by uncertain reserves, the discount can deepen. Check the redemption terms and reserve disclosures before trading the peg."
      }
    ],
    faq: [
      {
        q: "How does arbitrage restore a stablecoin peg?",
        a: "When a stablecoin trades below $1, traders buy it and redeem it with the issuer for $1, earning the difference and lifting the market price. When it trades above $1, they mint at $1 and sell it, adding supply and lowering the price."
      },
      {
        q: "Why doesn't arbitrage always work instantly?",
        a: "Redemption may require KYC, minimums, fees or a cooldown (USDe's ~7 days), and reserve doubt makes arbitrageurs demand a bigger discount. If redemption is limited or the reserves are uncertain, the discount can persist."
      },
      {
        q: "Did arbitrage work during the USDC depeg?",
        a: "Eventually. USDC traded as low as about $0.87 on some venues while its reserves were doubted; after regulators guaranteed all SVB deposits and Circle resumed normal redemption, arbitrageurs who bought the discount redeemed at $1 and the price recovered."
      },
      {
        q: "Why couldn't arbitrage save UST?",
        a: "UST was redeemed by minting LUNA, a floating token. As redemptions grew, LUNA's price collapsed and the value of the redemption collapsed with it, so there was no credible $1 exit to arbitrage toward."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdc-depeg-svb-cause.html",
        t: "USDC's March 2023 depeg",
        d: "How reserve doubt pushed USDC to about $0.87 and how it recovered."
      },
      {
        h: "/qa/crypto-stable-usdt-depeg-below-dollar-cause.html",
        t: "Why USDT trades below $1",
        d: "Limited direct redemption and exchange order books."
      },
      {
        h: "/qa/crypto-curve-3pool-imbalance-slippage.html",
        t: "Curve 3pool imbalance",
        d: "How depegs unbalance stable swap pools and cause slippage."
      }
    ]
  },
  {
    slug: "crypto-stable-attestation-vs-audit-reserves",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Reserves",
    question: "What is the difference between a stablecoin attestation and a full audit?",
    shortQ: "An attestation is a point-in-time report by an accounting firm on management's assertion about reserves — for example that cash and Treasuries held exceed the tokens in circulation at a date — using agreed-upon procedures or a limited examination. A full audit is an opinion on complete financial statements, including internal controls and liabilities, under auditing standards. Tether publishes quarterly attestations (BDO); Circle publishes monthly attestations (Deloitte) and daily reserve disclosures; neither is the same as a full audit.",
    title: "Stablecoin Attestation vs Full Audit of Reserves | AutoCat",
    desc: "Attestations check reserves at a point in time against an issuer's assertion; audits give an opinion on full financial statements. What USDC and USDT reports really show.",
    keywords: "stablecoin attestation vs audit, tether attestation bdo, circle attestation deloitte, usdt reserves audit, usdc monthly attestation, proof of reserves meaning",
    lede: "Reserve reports are the main evidence backing a fiat stablecoin's peg, and the words on the cover matter. An attestation says an accounting firm checked management's assertion about specific balances at a specific time; an audit gives an opinion on complete financial statements and internal controls. Marketers sometimes blur the two. Knowing what a report actually covers helps you judge how much assurance you are getting.",
    short: [
      {
        b: "Attestation is a point-in-time check.",
        t: "A CPA firm performs agreed-upon procedures or a limited examination on management's assertion — for example, that reserves exceed tokens in circulation as of a date — and reports the findings without expressing an opinion on the whole company."
      },
      {
        b: "An audit is an opinion on financial statements.",
        t: "A full audit covers the income statement, balance sheet, cash flows and internal controls under auditing standards and provides an opinion on whether the financial statements are fairly presented."
      },
      {
        b: "What USDC and USDT publish.",
        t: "Circle publishes monthly attestations by Deloitte and daily reserve disclosures for USDC; Tether publishes quarterly attestations by BDO for USDT. Both show reserves versus supply at a date, but neither publishes a full GAAP/IFRS audit opinion on the issuer."
      }
    ],
    blocks: [
      {
        h: "What each report type actually says",
        p: [
          "An attestation is typically an agreed-upon procedures (AUP) engagement or an examination of management's assertion. The firm tests specific items — bank statements, custodian reports, Treasury holdings — at a specified date and reports what it found. It does not evaluate the issuer's internal controls or express an opinion on its overall financial condition, and the date is a snapshot: reserves can change the next day.",
          "A full audit, by contrast, is an opinion on the issuer's financial statements prepared under an accounting framework (US GAAP or IFRS), covering assets, liabilities, revenue and internal control over financial reporting. Auditors have to assess management's estimates and disclosures, which is a much broader and more expensive engagement. A company that says it is 'audited' when it has only attestations is overstating the assurance."
        ],
        table: {
          head: [
            "Feature",
            "Attestation / examination",
            "Full audit"
          ],
          rows: [
            [
              "Scope",
              "Specific assertion or balances at a date",
              "Complete financial statements and controls"
            ],
            [
              "Conclusion",
              "Findings on the procedures / limited opinion",
              "Opinion on fair presentation"
            ],
            [
              "Time",
              "Point in time (monthly or quarterly)",
              "Annual / period covered"
            ],
            [
              "Covers liabilities and operations?",
              "Usually no",
              "Yes"
            ],
            [
              "USDC",
              "Monthly (Deloitte); daily reserve page",
              "Not the same as a full issuer audit"
            ],
            [
              "USDT",
              "Quarterly (BDO)",
              "Not the same as a full issuer audit"
            ]
          ]
        }
      },
      {
        h: "How to read a stablecoin reserve report",
        p: [
          "Look at the date, the total in circulation and the composition: cash at banks, cash equivalents, US Treasuries, and any other assets such as secured loans, gold or Bitcoin. Check whether reserves exceed supply (overcollateralization) and whether the report lists liabilities besides the tokens. For USDC, the monthly attestations list the reserve composition and the Circle Reserve Fund holdings; for Tether, the quarterly reports list categories and, in recent years, a longer list of investments and a large excess reserve.",
          "Check who the custodian is and whether the reserves are in segregated accounts or in the issuer's own name. An attestation that says 'reserves exist at a date' does not guarantee they will be there tomorrow or that they are legally ring-fenced for token holders in a bankruptcy — that depends on the legal structure, which is described in the issuer's terms, not the attestation."
        ],
        code: {
          lines: [
            "# reading a reserve attestation:",
            "#   - as-of date and attestation period",
            "#   - tokens in circulation",
            "#   - composition: bank cash, Treasuries, money market funds,",
            "#     other assets (loans, gold, BTC, equity)",
            "#   - reserve total vs supply (coverage ratio)",
            "#   - custodian names and legal ownership wording",
            "#   - auditor and procedures performed",
            "#",
            "# remember: point-in-time, not an opinion on the whole business"
          ]
        }
      },
      {
        h: "Why the distinction matters for holding risk",
        p: [
          "Attestations give comfort about the existence of reserves but not the full picture of an issuer's finances, controls or governance. A stablecoin could pass a monthly attestation and still have operational, custody or legal risks. The USDC depeg of March 2023 happened despite monthly attestations: the risk was a bank custody relationship that the market learned about suddenly.",
          "For a holder, the practical takeaway is to read the latest report for composition and coverage, check the redemption terms, and not over-weight the word 'audited'. Diversify across issuers and keep balances in self-custody. If a project or influencer claims a stablecoin is 'fully audited', check whether the report is actually an audit opinion on financial statements or an attestation of reserves."
        ],
        ul: [
          "<b>Attestation = point-in-time check.</b> Not an opinion on the whole issuer.",
          "<b>Audit = opinion on full financial statements.</b> Broader and rarer in stablecoins.",
          "<b>Read the composition.</b> Cash, Treasuries, loans, gold, Bitcoin — and who holds them.",
          "<b>Terms matter as much as reports.</b> Redemption rights and bankruptcy treatment."
        ],
        warn: "An attestation does not guarantee the reserve composition will stay the same or that the issuer is solvent in every scenario. Do not read 'attested' or 'audited' as a guarantee that a stablecoin cannot depeg."
      }
    ],
    faq: [
      {
        q: "What is a stablecoin reserve attestation?",
        a: "A report by an accounting firm on management's assertion about reserves at a specific date — for example that cash and Treasuries equal or exceed the tokens in circulation — using agreed-upon procedures or a limited examination. It is a point-in-time check, not a full audit opinion."
      },
      {
        q: "Does Tether or Circle have a full audit?",
        a: "Their reserve reports are attestations (Tether quarterly with BDO, Circle monthly with Deloitte) plus, for Circle, daily reserve disclosures. Neither is the same as a full GAAP/IFRS audit opinion on the issuer's complete financial statements."
      },
      {
        q: "What does a stablecoin attestation prove?",
        a: "That the specified balances existed at a date and that the procedures found them consistent with management's assertion. It does not prove internal controls, liabilities beyond the tokens or future reserve quality."
      },
      {
        q: "How often are reserve reports published?",
        a: "Circle publishes monthly USDC attestations (by Deloitte) and daily reserve disclosures; Tether publishes quarterly USDT attestations (by BDO). Other issuers publish with their own cadence, such as KPMG's monthly examinations for PYUSD."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        t: "USDT reserve composition",
        d: "What Tether's quarterly attestations report."
      },
      {
        h: "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        t: "USDC reserves and Circle Reserve Fund",
        d: "How Circle holds and reports USDC's backing."
      },
      {
        h: "/qa/crypto-stable-usdc-depeg-svb-cause.html",
        t: "USDC's 2023 depeg",
        d: "How a custodial bank failure hit a stablecoin with monthly attestations."
      }
    ]
  },
  {
    slug: "crypto-stable-usdt-treasury-reserves-composition",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Reserves",
    question: "What is USDT backed by, and how do Tether's reserves work?",
    shortQ: "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold, Bitcoin and other investments, with reserves exceeding liabilities and a substantial excess buffer. The figures come from quarterly attestations by BDO, not full audits; composition changes over time, so read the latest report rather than an old headline.",
    title: "What USDT Is Backed By: Tether Reserves | AutoCat",
    desc: "Tether's USDT is backed by US Treasuries, cash equivalents, secured loans, gold, Bitcoin and other investments, attested quarterly by BDO with reserves above liabilities.",
    keywords: "what backs usdt, tether reserves composition, usdt treasury bills, tether gold bitcoin reserves, tether attestation bdo, tether excess reserves, usdt backing",
    lede: "USDT is the largest stablecoin, and its reserves are the most scrutinised in crypto. Tether reports that the reserves exceed the tokens in circulation, with the bulk in US Treasuries and cash equivalents and smaller allocations to secured loans, gold, Bitcoin and other investments. The evidence is a quarterly attestation from BDO and regular reserve summaries — enough to show what categories the backing sits in, but not a full audit of the company.",
    short: [
      {
        b: "Mostly Treasuries and cash equivalents.",
        t: "Tether reports that the largest share of USDT's reserves is US Treasury bills and cash equivalents, with additional categories including secured loans, gold, Bitcoin and other investments."
      },
      {
        b: "Reserves exceed liabilities.",
        t: "Tether's reports show reserve assets above the USDT in circulation (an excess reserve buffer), which has grown substantially as interest income on Treasuries accumulated."
      },
      {
        b: "Evidence is a quarterly attestation.",
        t: "BDO performs a quarterly attestation on Tether's reserves and published reserve reports detail the categories; this is a point-in-time examination, not a full audit of the financial statements."
      }
    ],
    blocks: [
      {
        h: "The reserve categories",
        p: [
          "Tether publishes periodic reserve reports with categories that have evolved over time. In recent reports the largest components are direct and indirect exposure to US Treasuries and cash equivalents, followed by secured loans, gold, Bitcoin, other investments and a separate category for the token's own reserve. The company also reports its profit from interest on reserves and its equity, describing it as part of the excess reserves above the USDT liability.",
          "The important comparison is reserve assets versus the USDT liability (tokens in circulation). Tether reports total assets exceeding total liabilities, with the excess growing over time. Because the categories and percentages change each quarter, read the most recent report and the reserve summary on Tether's transparency page rather than trusting an old pie chart."
        ],
        table: {
          head: [
            "Reserve category",
            "What it is",
            "Risk characteristic"
          ],
          rows: [
            [
              "US Treasuries & cash equivalents",
              "Direct and indirect T-bill exposure, cash, money market funds",
              "Lowest risk, liquid; largest share"
            ],
            [
              "Secured loans",
              "Lending backed by collateral",
              "Credit risk if collateral falls"
            ],
            [
              "Gold",
              "Physical gold bullion",
              "Price risk, custody"
            ],
            [
              "Bitcoin and other investments",
              "BTC holdings and other assets",
              "Price volatility"
            ],
            [
              "Excess reserves / equity",
              "Assets above USDT liabilities",
              "Buffer for losses and redemptions"
            ]
          ]
        }
      },
      {
        h: "How the reserve reporting works",
        p: [
          "BDO performs quarterly attestations that Tether's management's assertion about the reserves at a date is accurate. The reports list reserve categories and totals and the tokens in circulation. Tether also publishes regular reserve summaries and information about its profits and equity, which it says are available to absorb any losses. These are not full audits under auditing standards, and the attestation is a snapshot; criticise or praise, the level of disclosure is what it is.",
          "The reserves have shifted over the years from commercial paper to Treasury bills after the 2021–2022 reforms, and the excess reserve buffer grew as Tether earned interest on its Treasury holdings. For a holder, the key questions are the proportion of liquid Treasuries and cash equivalents, the size of the excess buffer relative to the less liquid categories, and the custody and legal structure of the reserves."
        ],
        code: {
          lines: [
            "# reading Tether's reserve report:",
            "#   1. tokens in circulation (USDT liability)",
            "#   2. total reserve assets and composition",
            "#      - US Treasuries + cash equivalents (largest)",
            "#      - secured loans, gold, BTC, other investments",
            "#   3. excess reserves (assets - liabilities)",
            "#   4. as-of date and BDO attestation",
            "#",
            "# compare with the latest report on Tether's transparency page"
          ]
        }
      },
      {
        h: "What backs the peg in practice",
        p: [
          "Tether redeems USDT directly at $1 for verified customers, subject to minimums and fees, and the reserve portfolio is what stands behind that promise. The excess reserves and Treasury holdings are the buffer that lets Tether absorb redemptions and any losses on the riskier categories. When a secondary-market discount appears — as in May 2022 or October 2023 — it reflects exchange liquidity and confidence, not necessarily a change in the reserves reported.",
          "For a USDT holder, the reserve composition suggests a low-risk core (Treasuries and cash) and a smaller higher-risk tail (loans, gold, Bitcoin). That is different from USDC's almost entirely cash and Treasury reserve fund, and it is why some traders split between the two issuers. As with any stablecoin, read the latest report and remember that an attestation is not a full audit."
        ],
        ul: [
          "<b>Treasuries dominate.</b> The core of the reserves is US T-bills and cash equivalents.",
          "<b>Tail assets exist.</b> Secured loans, gold and Bitcoin are smaller, riskier holdings.",
          "<b>Excess reserves buffer losses.</b> Assets above liabilities have grown with interest income.",
          "<b>Quarterly attestation by BDO.</b> Point-in-time, not a full audit."
        ],
        warn: "Reserve composition changes each quarter and Tether's riskier categories (loans, gold, Bitcoin) can lose value in a stress event. Read the latest attestation rather than relying on an old composition table."
      }
    ],
    faq: [
      {
        q: "What is USDT backed by?",
        a: "Tether reports reserves consisting mainly of US Treasuries and cash equivalents, plus secured loans, gold, Bitcoin and other investments, with total reserves exceeding the USDT in circulation."
      },
      {
        q: "Is Tether audited?",
        a: "Tether publishes quarterly attestations by BDO on its reserves, plus reserve reports and information about its equity. These are attestations and reserve summaries, not a full audit opinion on the company's financial statements."
      },
      {
        q: "What are Tether's excess reserves?",
        a: "The amount by which reserve assets exceed the USDT liability (tokens in circulation). Tether reports it as a buffer that has grown substantially with interest income on its Treasury holdings and can absorb losses or redemptions."
      },
      {
        q: "How does USDT's backing differ from USDC's?",
        a: "USDC's reserves are almost entirely cash and short-dated US Treasuries, largely in the Circle Reserve Fund managed by BlackRock, with monthly attestations. USDT's reserves are mostly Treasuries and cash equivalents but also include secured loans, gold and Bitcoin, with quarterly attestations."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        t: "Attestation vs audit",
        d: "What BDO's quarterly attestation does and does not cover."
      },
      {
        h: "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        t: "USDC vs USDT",
        d: "How the two largest stablecoins compare on reserves and risk."
      },
      {
        h: "/qa/crypto-tainted-usdt-exchange-freeze.html",
        t: "Tainted USDT froze at an exchange",
        d: "How Tether's blacklist affects USDT deposits."
      }
    ]
  },

  {
    slug: "crypto-stable-usdc-reserves-blackrock-fund",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Reserves",
    question: "How are USDC's reserves invested, and who holds them?",
    shortQ: "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government money market fund managed by BlackRock and registered under SEC Rule 2a-7. Circle holds the remaining cash at partner banks, publishes monthly reserve attestations by Deloitte and a daily reserve page, and earns the interest on the reserves as its revenue.",
    title: "How USDC Reserves Are Held and Invested | AutoCat",
    desc: "Most USDC reserves sit in the Circle Reserve Fund, a BlackRock-managed government money market fund, with the rest cash at banks. Monthly Deloitte attestations and daily disclosures.",
    keywords: "usdc reserves, circle reserve fund, blackrock usdc, usdc treasuries, circle reserve attestation deloitte, usdc backing composition, usdc blackrock money market",
    lede: "USDC's backing is designed to be as close to cash as a regulated fund can be: short-dated US Treasuries and cash, with the bulk inside a government money market fund created for Circle and managed by BlackRock. The remaining cash sits at partner banks. Circle publishes a monthly attestation and a daily reserve page showing the composition — the March 2023 SVB episode is why the banking slice is now small and the fund slice is large.",
    short: [
      {
        b: "Most reserves are in the Circle Reserve Fund.",
        t: "The Circle Reserve Fund (USDXX) is a government money market fund managed by BlackRock and registered under SEC Rule 2a-7; it holds short-dated US Treasuries and cash and makes up the bulk of USDC's reserves."
      },
      {
        b: "A small cash slice sits at banks.",
        t: "Circle holds the remaining reserve cash at a small number of partner banks; after the 2023 SVB failure, this slice was reduced and the fund share increased."
      },
      {
        b: "Monthly attestations and daily disclosures.",
        t: "Circle publishes a monthly attestation by Deloitte covering USDC's reserves versus tokens in circulation, and a daily reserve page with the composition; these are point-in-time attestations, not a full audit."
      }
    ],
    blocks: [
      {
        h: "The structure behind USDC",
        p: [
          "Circle holds the reserves that back USDC in two main buckets: the Circle Reserve Fund and cash at banks. The Circle Reserve Fund (USDXX) was created for Circle and is managed by BlackRock as a US government money market fund under SEC Rule 2a-7, which limits it to high-quality short-term government securities and cash. The fund's holdings are published daily and are largely US Treasury bills and repo backed by Treasuries and government agency securities maturing within a short period.",
          "Circle earns interest on the reserves — the fund's yield and any bank interest — and reports it as revenue, which is the economic model of a fiat-backed stablecoin. The reserves are held to equal or exceed the USDC in circulation; monthly attestations by Deloitte report on the reserve accounts and the tokens outstanding, and Circle publishes a daily page listing the fund holdings and bank cash."
        ],
        table: {
          head: [
            "Component",
            "Held where",
            "Risk / feature"
          ],
          rows: [
            [
              "Circle Reserve Fund (USDXX)",
              "Government money market fund managed by BlackRock (Rule 2a-7)",
              "Short-dated US Treasuries, repo, cash; daily holdings disclosed"
            ],
            [
              "Bank cash",
              "Partner banks",
              "Deposit risk; kept small after SVB"
            ],
            [
              "Reserve attestation",
              "Deloitte, monthly",
              "Reserves vs tokens outstanding at a date"
            ],
            [
              "Revenue",
              "Interest on reserves",
              "Accrues to Circle, the issuer"
            ],
            [
              "Redemption",
              "Circle account for eligible customers",
              "KYC/business account, banking rails"
            ]
          ]
        }
      },
      {
        h: "Why the structure changed after SVB",
        p: [
          "Before March 2023, Circle held a larger share of USDC's reserves as cash at banks, including about $3.3 billion at Silicon Valley Bank. When SVB failed, that slice was frozen and the market priced a partial loss on the reserves, pushing USDC to around $0.87 on some venues. The FDIC guarantee resolved that episode, but the design lesson was clear: bank deposits are a concentrated counterparty risk, while a government money market fund with daily disclosure is more transparent and diversified.",
          "Since then, Circle has moved the bulk of the reserves into the Circle Reserve Fund and reduced the banking slice. The fund's holdings are visible daily on BlackRock's and Circle's pages, which gives holders more timely information than a monthly attestation alone. The remaining bank cash is spread across partner banks and is a small fraction of the total."
        ],
        code: {
          lines: [
            "# USDC reserve check:",
            "#   1. monthly attestation (Deloitte): reserves vs USDC outstanding",
            "#   2. daily reserve page: Circle Reserve Fund holdings",
            "#   3. bank cash: small slice at partner banks",
            "#",
            "# before Mar 2023: larger bank cash slice incl. ~$3.3B at SVB",
            "# after: bulk in Circle Reserve Fund (BlackRock, Rule 2a-7)"
          ]
        }
      },
      {
        h: "What a USDC holder should know",
        p: [
          "USDC's reserve portfolio is among the most conservative and transparent of the major stablecoins: government money market fund holdings with daily disclosure plus monthly attestations. Its remaining risks are issuer risk (Circle's operations, governance and legal structure), bank deposit risk on the small cash slice, smart-contract risk on the token and its chains, and regulatory changes. The attestation is not a full audit of Circle's financial statements.",
          "USDC is also MiCA-compliant in the EU and native-issued through Circle on many chains (via the CCTP protocol for cross-chain transfers). For holders, checking the daily reserve page and monthly attestation gives a current view of the backing; the March 2023 episode is a reminder that even a conservative reserve structure can depeg briefly when a custodian fails."
        ],
        ul: [
          "<b>Money market fund core.</b> The Circle Reserve Fund holds short-dated Treasuries and cash.",
          "<b>Daily disclosure.</b> Fund holdings are published daily, alongside monthly Deloitte attestations.",
          "<b>Small bank slice.</b> Bank cash was reduced after the SVB episode.",
          "<b>Interest goes to Circle.</b> Reserve yield is the issuer's revenue."
        ],
        warn: "Monthly attestations and daily fund disclosures show the reserves at a point in time and are not a full audit of Circle. USDC remains exposed to issuer, bank, legal and smart-contract risks, and traded near $0.87 briefly in March 2023."
      }
    ],
    faq: [
      {
        q: "Who holds USDC's reserves?",
        a: "Most USDC reserves are held in the Circle Reserve Fund, a US government money market fund managed by BlackRock and registered under SEC Rule 2a-7. The remaining cash is held at partner banks."
      },
      {
        q: "What is the Circle Reserve Fund?",
        a: "A government money market fund (ticker USDXX) created for Circle and managed by BlackRock under SEC Rule 2a-7. It holds short-dated US Treasuries, repo and cash, and its holdings are disclosed daily."
      },
      {
        q: "How often does Circle report USDC reserves?",
        a: "Circle publishes monthly reserve attestations by Deloitte and a daily reserve page showing the Circle Reserve Fund holdings and bank cash."
      },
      {
        q: "Did Circle change its reserves after the SVB failure?",
        a: "Yes. After SVB failed in March 2023 and about $3.3 billion of USDC reserves were frozen there, Circle shifted the bulk of the reserves into the Circle Reserve Fund and reduced the cash held at banks."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdc-depeg-svb-cause.html",
        t: "USDC's March 2023 depeg",
        d: "What happened when SVB held part of USDC's reserves."
      },
      {
        h: "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        t: "Attestation vs audit",
        d: "What Circle's monthly Deloitte attestation does and does not cover."
      },
      {
        h: "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        t: "USDC vs USDT",
        d: "How USDC's reserve structure compares with Tether's."
      }
    ]
  },
  {
    slug: "crypto-stable-usdc-circle-freeze-blacklist",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Freeze",
    question: "Can Circle freeze or blacklist USDC in my wallet?",
    shortQ: "Yes. The USDC token contract gives Circle's blacklister role the power to add any address to a blacklist, after which USDC transfers from or to that address are blocked, and a pauser role can pause the contract. Circle uses this to comply with legal orders and sanctions; tokens at a blacklisted address can also be burned by the issuer. It applies on every chain where Circle controls the contract, not just Ethereum.",
    title: "Can Circle Freeze or Blacklist Your USDC? | AutoCat",
    desc: "Circle can blacklist addresses in the USDC contract and block transfers; it also has a pause role and can burn blacklisted funds. How the mechanism works and how to check.",
    keywords: "circle freeze usdc, usdc blacklist, can usdc be frozen, usdc blacklisted address, circle blacklister, usdc pause contract, usdc confiscate burn",
    lede: "USDC is not a bearer instrument that the issuer cannot touch. The USDC contract on Ethereum and on the other chains where Circle controls issuance includes compliance functions: a blacklister can block specific addresses, a pauser can halt transfers, and blacklisted funds can be burned. Circle uses these powers when required by law enforcement, sanctions or court orders. For most holders it never comes up — until a wallet receives funds linked to a sanctioned address or a legal case.",
    short: [
      {
        b: "Blacklisting blocks transfers.",
        t: "Circle's blacklister role can add an address to the USDC blacklist, after which the contract rejects transfers of USDC to or from that address; the address's balance remains visible but frozen."
      },
      {
        b: "Other powers exist in the contract.",
        t: "The USDC contract also has a pauser role that can pause all transfers and the ability to burn USDC held by a blacklisted address, which Circle has used for sanctioned or court-ordered funds."
      },
      {
        b: "It applies to issuer-controlled contracts on every chain.",
        t: "Circle can blacklist on Ethereum, L2s, Solana and other supported chains where it controls the token program or contract; USDC bridged by other issuers (USDC.e) is governed by the bridge, not directly by Circle's blacklist."
      }
    ],
    blocks: [
      {
        h: "How the blacklist mechanism works",
        p: [
          "The USDC contract (FiatToken) on Ethereum has an owner with roles including blacklister and pauser. The blacklister can call blacklist(address) to add an address and unBlacklist(address) to remove it. When an address is blacklisted, the token's transfer functions check the blacklist for both sender and recipient and revert if either is listed — so the balance is frozen in place. Where the contract version allows, the blacklister can also burn the USDC held by a blacklisted address.",
          "The pauser role lets the owner pause all transfers of the token in an emergency — a function distinct from blacklisting a single address and intended for systemic events. On other chains, Circle's USDC is deployed through its own contracts or programs (including the Solana SPL token with a freeze authority, and the bridged USDC.e standard on some chains) with equivalent compliance capabilities controlled by Circle or the bridge operator."
        ],
        table: {
          head: [
            "Function",
            "Who controls it",
            "Effect"
          ],
          rows: [
            [
              "blacklist(address) / unBlacklist",
              "Circle blacklister role",
              "Blocks USDC transfers to and from that address"
            ],
            [
              "destroyBlackFunds (where supported)",
              "Circle blacklister/owner",
              "Burns USDC held at a blacklisted address"
            ],
            [
              "pause / unpause",
              "Circle pauser role",
              "Halts all transfers of the token temporarily"
            ],
            [
              "Solana freeze authority",
              "Circle (freeze authority on the USDC mint)",
              "Freezes a token account; USDC cannot move"
            ],
            [
              "Bridged USDC.e",
              "Bridge operator, not Circle's USDC contract",
              "Has its own bridge contracts and admin functions"
            ]
          ]
        }
      },
      {
        h: "When and why Circle freezes addresses",
        p: [
          "Circle's terms allow it to freeze or block funds when required by law, sanctions or a valid legal order. It has blacklisted addresses tied to sanctioned entities, hacks and court cases, and has burned funds at some blacklisted addresses. The company publishes occasional blog posts and transparency notes about its compliance actions, and on-chain analysts track blacklist events.",
          "A holder can be affected in two common ways: receiving USDC from a tainted source (a scam, a sanctioned entity or a stolen-funds address) can lead to the address being blacklisted during an investigation, and a court or law enforcement order naming the wallet can freeze it. Exchanges also screen deposits for tainted USDC, which is a separate mechanism — the exchange refuses or freezes the deposit even if Circle has not blacklisted the address yet."
        ],
        code: {
          lines: [
            "# to check whether an EVM address is blacklisted for USDC:",
            "#   call the USDC contract's isBlacklisted(address) (view function)",
            "#   or look for Blacklisted / UnBlacklisted events in the explorer",
            "#",
            "# on Solana: check the token account's frozen state",
            "#   (getAccountInfo jsonParsed -> state: frozen)",
            "#",
            "# if blacklisted: transfers revert; contact Circle via official channels",
            "#   only Circle can unblacklist (typically per legal process)"
          ]
        }
      },
      {
        h: "What to do if your USDC is frozen",
        p: [
          "If transfers fail or an explorer shows your address as blacklisted, contact Circle through its official support or compliance channels — do not use a random 'usdc recovery' service, which is a scam. Circle can unblacklist an address when a legal review clears it, and legitimate holders have had funds released after providing documentation. The same applies to a frozen Solana token account: Circle's freeze authority must unfreeze it.",
          "To avoid the problem, be careful about the source of USDC you receive: avoid accepting USDC from unknown counterparties for off-platform trades, and if a payment is flagged, keep the transaction history showing the legitimate reason and the sender. For cross-chain transfers, remember that bridged USDC.e and native USDC are different tokens with different issuers and freeze rules."
        ],
        ul: [
          "<b>USDC can be blacklisted.</b> Transfers to and from the address are blocked.",
          "<b>Funds can be burned.</b> Circle has destroyed USDC at blacklisted addresses.",
          "<b>Freezes follow legal orders.</b> Circle unblacklists through its official compliance process.",
          "<b>Bridged USDC.e is different.</b> Its admin is the bridge, not Circle's USDC contract."
        ],
        warn: "Never pay a 'USDC recovery agent' or share your seed phrase with anyone offering to unfreeze funds. Only Circle (or the bridge operator for USDC.e) can unblacklist an address, and only through official legal channels."
      }
    ],
    faq: [
      {
        q: "Can Circle freeze my USDC?",
        a: "Yes. The USDC contract gives Circle's blacklister role the power to block specific addresses, and a pauser role to halt transfers in an emergency. Circle uses these powers when required by law enforcement, sanctions or court orders."
      },
      {
        q: "Can Circle burn frozen USDC?",
        a: "The contract provides the ability to destroy funds held at a blacklisted address where supported, and Circle has burned USDC from blacklisted addresses in compliance actions."
      },
      {
        q: "Does USDC on Solana have the same freeze ability?",
        a: "Yes, through the mint's freeze authority: Circle can freeze a Solana token account, preventing the USDC from moving. Solana token accounts show a frozen state in the explorer."
      },
      {
        q: "How do I check if my address is blacklisted?",
        a: "For EVM chains, call isBlacklisted(address) on the USDC contract or look for Blacklisted events on the block explorer. On Solana, check the token account's frozen state. If frozen, contact Circle through its official channels."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        t: "Can Tether freeze USDT?",
        d: "Tether has similar blacklist and burn powers on its contracts."
      },
      {
        h: "/qa/solana-token-account-frozen-usdc-blacklist.html",
        t: "Frozen USDC token account on Solana",
        d: "How a freeze authority blocks a Solana token account."
      },
      {
        h: "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        t: "USDC reserves",
        d: "The reserve structure behind USDC's redemption promise."
      }
    ]
  },
  {
    slug: "crypto-stable-usdt-tether-freeze-trc20",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Freeze",
    question: "Can Tether freeze USDT in a personal wallet, and how would I know?",
    shortQ: "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it can add an address to the blacklist so USDT cannot move, and destroy USDT held at a blacklisted address. Tether has frozen billions of dollars of USDT at law enforcement and sanctions requests. On Tron, a frozen address shows as blacklisted in the contract and its transfers revert.",
    title: "Can Tether Freeze USDT in Your Wallet? | AutoCat",
    desc: "Tether can blacklist addresses and destroy USDT under its contract powers on Ethereum, Tron and other chains. How freezing works, how to check, and what to do.",
    keywords: "tether freeze usdt, usdt blacklist, can usdt be frozen, tether burn blacklisted usdt, usdt frozen tron, tether blacklist address, usdt seized",
    lede: "USDT has a compliance switch built into its smart contracts. Tether, as the contract owner, can blacklist any address so that its USDT cannot be transferred, and can destroy the USDT held at such an address. Tether says it does this in response to law enforcement and sanctions requests. For a normal holder it is invisible; for a wallet that receives tainted funds or is named in a case, it freezes the balance where it sits.",
    short: [
      {
        b: "Tether can blacklist addresses.",
        t: "The USDT contracts on Ethereum, Tron and other chains have addBlackList and related functions controlled by Tether; a blacklisted address cannot send or receive USDT."
      },
      {
        b: "Tether can destroy blacklisted funds.",
        t: "The contract includes destroyBlackFunds, letting Tether burn USDT held at a blacklisted address; Tether has reported billions of dollars frozen and some burned at law-enforcement and sanctions requests."
      },
      {
        b: "On Tron the same powers exist.",
        t: "TRC-20 USDT's contract on Tron also has freeze and blacklist controls; a frozen address's transfers fail, and its balance is effectively locked until Tether acts."
      }
    ],
    blocks: [
      {
        h: "The powers in the USDT contracts",
        p: [
          "USDT on Ethereum is a contract owned by Tether with functions such as addBlackList(address), removeBlackList(address) and destroyBlackFunds(address), along with ownership controls. When an address is blacklisted, the contract's transfer and transferFrom functions reject operations involving it. destroyBlackFunds burns the balance at a blacklisted address, reducing total supply. Tether reports its frozen and destroyed amounts in its transparency and compliance communications.",
          "On Tron, the large TRC-20 USDT contract similarly has blacklist/freeze controls under Tether's control, and Tether has frozen many Tron addresses in cooperation with law enforcement. USDT on other chains uses Tether's contracts with equivalent compliance capabilities to the extent they implement them. So the answer is the same on Tron and Ethereum: the issuer can lock a specific address's USDT."
        ],
        table: {
          head: [
            "Chain / action",
            "What Tether can do",
            "How you notice"
          ],
          rows: [
            [
              "Ethereum USDT",
              "addBlackList, removeBlackList, destroyBlackFunds",
              "Transfers revert; an explorer or isBlackListed check shows it"
            ],
            [
              "Tron TRC-20 USDT",
              "Freeze / blacklist address; Tether has frozen many addresses",
              "Transfers fail; address appears blacklisted in contract data"
            ],
            [
              "Other chains",
              "Equivalent compliance controls where the contract implements them",
              "Transfer failure or explorer blacklist status"
            ],
            [
              "Recovery",
              "Only Tether can remove the blacklist after legal review",
              "Contact Tether official support with case details"
            ]
          ]
        }
      },
      {
        h: "Why Tether freezes funds",
        p: [
          "Tether states that it freezes addresses when directed by law enforcement or required by sanctions rules, and that it cooperates with agencies investigating fraud, hacks and sanctions evasion. The volume of frozen USDT has grown over the years to billions of dollars, and the company has reported destroying some funds from blacklisted addresses. It also screens addresses against risk lists and can refuse to service funds linked to certain entities.",
          "For a holder, the practical risks are receiving USDT from a tainted source — a scam, a sanctioned entity, a stolen-funds address or a P2P counterparty with a bad history — and having an address involved in a legal case. Exchanges also screen deposits and may freeze or reject tainted USDT even before Tether does; this is a separate layer of the same risk."
        ],
        code: {
          lines: [
            "# checking USDT blacklist status (Ethereum):",
            "#   call USDT.isBlackListed(address) (view function)",
            "#   or look for AddedBlackList / RemovedBlackList events",
            "#   transfers revert for a blacklisted address",
            "#",
            "# on Tron: inspect the TRC-20 contract state or try a tiny transfer",
            "#",
            "# if frozen: contact Tether via its official support channels with docs;",
            "#   never pay a third-party 'recovery' service"
          ]
        }
      },
      {
        h: "What to do if your USDT is frozen",
        p: [
          "If transfers fail and the explorer shows your address blacklisted, contact Tether's official support with your case details and proof of how you obtained the funds. Tether has unblacklisted addresses after a legal review cleared them; the process can take time and requires documentation. Keep the transaction history of where the USDT came from, since it is the main evidence of legitimate ownership.",
          "To reduce the risk, avoid receiving USDT from unknown parties for off-platform trades, especially on P2P or Telegram deals, and check large incoming payments against public risk tools or the sender's history. If you handle business payments, use an exchange with compliance screening rather than personal wallets. And be aware that the same taint risk applies to USDC (Circle's blacklist) and to exchange deposits of any major stablecoin."
        ],
        ul: [
          "<b>Tether can freeze any address.</b> Blacklist controls exist on Ethereum, Tron and other USDT contracts.",
          "<b>Funds can be burned.</b> destroyBlackFunds destroys USDT at blacklisted addresses.",
          "<b>Taint is the usual trigger.</b> Receiving funds from a flagged source is the common risk.",
          "<b>Recovery is through Tether only.</b> Official support and legal review; never pay a fixer."
        ],
        warn: "Never use a 'USDT recovery' service that asks for payment or a seed phrase. Only Tether can remove a blacklist, and it does so only through its official compliance process."
      }
    ],
    faq: [
      {
        q: "Can Tether freeze USDT in a personal wallet?",
        a: "Yes. Tether's USDT contracts include blacklist functions; a blacklisted address cannot send or receive USDT. Tether can also destroy USDT held at a blacklisted address."
      },
      {
        q: "Can Tether freeze USDT on Tron (TRC-20)?",
        a: "Yes. The TRC-20 USDT contract on Tron has equivalent freeze and blacklist controls controlled by Tether, and Tether has frozen many Tron addresses in cooperation with law enforcement."
      },
      {
        q: "How do I know if my address is blacklisted for USDT?",
        a: "On Ethereum, call isBlackListed(address) on the USDT contract or look for AddedBlackList events. A transfer that reverts despite sufficient gas and balance is another sign. Exchanges also screen deposits separately."
      },
      {
        q: "Can a frozen USDT address be unfrozen?",
        a: "Only Tether can remove the blacklist, typically after a legal review and supporting documentation through its official support channels. Third-party 'recovery' services are scams."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        t: "Can Circle freeze USDC?",
        d: "The equivalent blacklist and pause powers in the USDC contract."
      },
      {
        h: "/qa/crypto-tainted-usdt-exchange-freeze.html",
        t: "Tainted USDT at an exchange",
        d: "How exchanges freeze USDT deposits they consider high-risk."
      },
      {
        h: "/qa/crypto-stable-usdt-depeg-below-dollar-cause.html",
        t: "Why USDT trades below $1",
        d: "Market discounts and redemption access for USDT."
      }
    ]
  },
  {
    slug: "crypto-stable-usdt-trc20-vs-erc20-difference",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Standards",
    question: "What is the difference between USDT on Tron (TRC-20) and Ethereum (ERC-20)?",
    shortQ: "Both are 6-decimal tokens issued by Tether and both carry blacklist powers, but they live on different blockchains with different costs and risks: TRC-20 USDT on Tron is cheap and fast using energy and bandwidth paid in TRX, and is the most heavily used USDT network; ERC-20 USDT on Ethereum uses ETH gas, costs more to move and has the legacy approve requirement to reset allowances to zero first. They are separate tokens with different contract addresses — never send one to the other's address.",
    title: "USDT on Tron vs Ethereum: Real Differences | AutoCat",
    desc: "TRC-20 and ERC-20 USDT: same issuer, different chains. Tron's energy/bandwidth model vs Ethereum gas, contract addresses, blacklist powers and safety when sending.",
    keywords: "usdt trc20 vs erc20, usdt tron vs ethereum, trc20 usdt address, erc20 usdt contract, usdt tron energy, usdt network choice, tether trc20 erc20 difference",
    lede: "USDT exists as separate tokens on many blockchains. The two largest are ERC-20 USDT on Ethereum and TRC-20 USDT on Tron, and the choice matters for cost, speed and safety. They share the name and the issuer, but each has its own contract address, its own fee mechanism and its own wallet format. Sending the wrong network's USDT to an address for the other network can lose the funds, which is why exchanges ask you to pick the network every time.",
    short: [
      {
        b: "Two blockchains, two contracts.",
        t: "ERC-20 USDT is a contract on Ethereum (0xdAC17F958D2ee523a2206206994597C13D831ec7); TRC-20 USDT is a contract on Tron (TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t). They are separate tokens and not interchangeable without a bridge or exchange."
      },
      {
        b: "Fees work differently.",
        t: "Ethereum transfers pay gas in ETH, which can be expensive when the network is busy; Tron transfers consume energy and bandwidth that you obtain by staking TRX or by burning TRX when energy is short."
      },
      {
        b: "Same issuer, same blacklist powers.",
        t: "Both contracts are issued by Tether and include blacklist and freeze controls; both use 6 decimals. On Ethereum, USDT's approve() requires resetting an existing non-zero allowance to zero before setting a new one."
      }
    ],
    blocks: [
      {
        h: "Cost, speed and mechanics compared",
        p: [
          "On Ethereum, a USDT transfer is an ERC-20 contract call that costs gas in ETH; the fee varies with network demand and can be several dollars during busy periods, with slower blocks than Tron. On Tron, a USDT transfer consumes energy (for the contract call) and bandwidth (for the transaction bytes); users get energy by staking TRX or rent it, and when energy is insufficient the network burns TRX from the sender's balance. Tron's block time is about 3 seconds, so confirmations are fast and fees are usually low.",
          "TRC-20 USDT became the dominant USDT network for transfers in emerging markets and exchange flows because of its low cost and ubiquity on Tron wallets. ERC-20 USDT remains large on Ethereum and is the version used in most Ethereum DeFi. Both are issued and redeemed by Tether under the same terms, subject to the networks' confirmation and compliance checks."
        ],
        table: {
          head: [
            "Feature",
            "ERC-20 USDT (Ethereum)",
            "TRC-20 USDT (Tron)"
          ],
          rows: [
            [
              "Contract",
              "0xdAC17F958D2ee523a2206206994597C13D831ec7",
              "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t"
            ],
            [
              "Fee asset",
              "ETH (gas)",
              "TRX via energy/bandwidth, or TRX burned"
            ],
            [
              "Typical cost / speed",
              "Variable; can be high; ~12s blocks",
              "Low; ~3s blocks"
            ],
            [
              "Approve behaviour",
              "Non-zero allowance must be reset to 0 before a new approve",
              "Standard approve (check allowance patterns)"
            ],
            [
              "Decimals",
              "6",
              "6"
            ],
            [
              "Blacklist / freeze",
              "Yes, Tether owner controls",
              "Yes, Tether controls"
            ],
            [
              "Main use",
              "Ethereum DeFi, exchanges",
              "Cheap transfers, exchange flows, payments"
            ]
          ]
        }
      },
      {
        h: "Sending safely between networks",
        p: [
          "When an exchange asks which network to withdraw USDT on, choose the network the receiving wallet or exchange supports and make sure the address format matches. Ethereum addresses start with 0x; Tron addresses start with T and look like other Tron addresses. Sending ERC-20 USDT to a Tron address, or TRC-20 USDT to an Ethereum address, will generally result in lost funds unless the recipient is an exchange that can recover them (and even then only sometimes).",
          "To move USDT from Tron to Ethereum, use a bridge or an exchange: send TRC-20 USDT to an exchange that supports both networks and withdraw ERC-20 USDT, or use a cross-chain bridge. Exchange internal transfers and bridges have their own fees and confirmation rules; check the destination network before confirming."
        ],
        code: {
          lines: [
            "# before sending USDT:",
            "#   Ethereum (ERC-20): address starts with 0x",
            "#     contract 0xdAC17F958D2ee523a2206206994597C13D831ec7",
            "#   Tron (TRC-20): address starts with T",
            "#     contract TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
            "#   exchange withdrawal form: pick the same network on both sides",
            "#   amount + network fee (ETH gas vs TRX energy/burn)",
            "",
            "# moving between them: exchange internal transfer or a bridge"
          ]
        }
      },
      {
        h: "What else changes between the two",
        p: [
          "Beyond fees, the two networks differ in wallet support, compliance and ecosystem. Tron wallets and exchanges are ubiquitous in some regions, and TRC-20 USDT is widely accepted for payments; Ethereum has the deepest DeFi ecosystem and USDT there is used as collateral and in AMM pools. Both contracts allow Tether to blacklist addresses, so the compliance risk is similar on either network. Both USDT contracts have 6 decimals — a detail that matters for code and for wallets that display raw units.",
          "If you are moving USDT frequently in small amounts, TRC-20's low fees are attractive; if you need Ethereum DeFi or the security and ecosystem of Ethereum, ERC-20 is the choice. Some users hold USDT on both networks and move via exchanges or bridges as needed. Whatever you choose, always verify the network, the contract address and the address format before sending."
        ],
        ul: [
          "<b>Different contracts, same name.</b> TRC-20 and ERC-20 USDT are separate tokens.",
          "<b>Fees: TRX energy vs ETH gas.</b> Tron is usually much cheaper.",
          "<b>Both can be frozen by Tether.</b> Compliance powers exist on both contracts.",
          "<b>Match the network.</b> Wrong-network sends can lose funds."
        ],
        warn: "Sending USDT on the wrong network is one of the most common ways to lose funds. Check the recipient's supported network and the address format — 0x for Ethereum, T for Tron — before confirming any withdrawal or transfer."
      }
    ],
    faq: [
      {
        q: "What is the difference between USDT TRC-20 and ERC-20?",
        a: "They are separate tokens on different blockchains: TRC-20 on Tron and ERC-20 on Ethereum. TRC-20 uses TRX energy/bandwidth for cheap, fast transfers; ERC-20 uses ETH gas and is used in Ethereum DeFi. Both are issued by Tether with 6 decimals and blacklist controls."
      },
      {
        q: "Which USDT network is cheaper?",
        a: "TRC-20 on Tron is usually much cheaper and faster for transfers, using energy and bandwidth paid in TRX. ERC-20 transfers cost ETH gas, which can be several dollars when Ethereum is busy."
      },
      {
        q: "Can I send TRC-20 USDT to an Ethereum address?",
        a: "No — they are different networks. A Tron address starts with T and an Ethereum address with 0x; sending one network's USDT to the other network's address generally loses the funds unless an exchange can recover them, which is not guaranteed."
      },
      {
        q: "Do both USDT versions have the same blacklist risk?",
        a: "Yes. Tether controls the contracts on both Ethereum and Tron and can blacklist addresses and destroy funds on either network."
      }
    ],
    links: [
      {
        h: "/qa/crypto-trc20-usdt-transfer-out-of-energy.html",
        t: "TRC-20 OUT_OF_ENERGY error",
        d: "Why a Tron USDT transfer fails when energy runs short."
      },
      {
        h: "/qa/crypto-tron-trc20-bandwidth-insufficient.html",
        t: "Tron bandwidth insufficient",
        d: "How bandwidth is consumed and what happens when it runs out."
      },
      {
        h: "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        t: "Can Tether freeze USDT?",
        d: "The blacklist powers on the USDT contracts."
      }
    ]
  },
  {
    slug: "crypto-stable-decimals-6-vs-18-why",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Standards",
    question: "Why do USDC and USDT use 6 decimals while DAI uses 18?",
    shortQ: "USDC, USDT, PYUSD and FDUSD use 6 decimals (1 unit = 0.000001 USD) because they are designed around cents and micro-dollars and the earliest USDT contract set that convention. DAI, USDS, GHO and crvUSD use 18 decimals because they follow the Ethereum ERC-20 norm set by ETH's wei (1e18). The difference causes real bugs: software that assumes 18 decimals for every token will misread stablecoin amounts by a factor of a trillion.",
    title: "Why USDC/USDT Use 6 Decimals and DAI 18 | AutoCat",
    desc: "USDC and USDT have 6 decimals; DAI and most ERC-20s use 18. Why the conventions differ and how decimal mistakes cause huge transfer or display errors.",
    keywords: "usdc decimals 6, usdt decimals, dai 18 decimals, why stablecoin 6 decimals, erc20 decimals explained, token decimals bug, parseunits 6 decimals",
    lede: "Token decimals are how many places a blockchain uses to represent fractions of a token. Ethereum's native unit, wei, is 1e-18 ETH, so most ERC-20 tokens adopted 18 decimals. Stablecoins issued with fiat reserves — USDT, USDC, PYUSD, FDUSD — chose 6 decimals instead, matching the US dollar's subunit structure with micro-dollar precision. Mixing the two in code or in an interface leads to errors of a factor of 10^12.",
    short: [
      {
        b: "6 decimals for the dollar stablecoins.",
        t: "USDT, USDC, PYUSD and FDUSD store amounts with 6 decimals: 1 token = 1,000,000 base units, so one base unit is $0.000001 and one cent is 10,000 units. The convention comes from USDT's original contract and was followed by other fiat-backed stablecoins."
      },
      {
        b: "18 decimals for DAI and Ethereum tokens.",
        t: "DAI, USDS, GHO and crvUSD use 18 decimals like ETH's wei (1 token = 1e18 base units), following the dominant ERC-20 convention on Ethereum."
      },
      {
        b: "A decimals mismatch is a factor of a trillion.",
        t: "Treating a 6-decimal token as 18 decimals (or the reverse) misstates the amount by 10^12 — enough to send far too much or display a balance as nearly zero. Always read decimals() from the token contract or the mint."
      }
    ],
    blocks: [
      {
        h: "Where the two conventions come from",
        p: [
          "Ethereum's base unit is wei, defined as 1e-18 ETH, and the ERC-20 standard includes a decimals() field so tokens can choose their precision. Most early tokens copied ETH's 18 decimals to keep amounts in the same scale as wei and to allow very fine fractions. DAI, issued on Ethereum in 2017, used 18 decimals for the same reason.",
          "USDT was launched in 2014 on Bitcoin's Omni layer and later on Ethereum. Its original implementation used 6 decimals; USDC, launched in 2018, also chose 6. Six decimals give micro-dollar precision (one unit = $0.000001), which is plenty for dollar amounts and keeps integer arithmetic smaller in smart contracts. PYUSD and FDUSD follow the same 6-decimal convention. The result is that the two largest fiat-backed stablecoins are 6 decimals while most of the Ethereum DeFi tokens they trade against are 18."
        ],
        table: {
          head: [
            "Token",
            "Decimals",
            "1 token in base units",
            "1 base unit"
          ],
          rows: [
            [
              "USDT (all chains)",
              "6",
              "1,000,000",
              "$0.000001"
            ],
            [
              "USDC (all chains)",
              "6",
              "1,000,000",
              "$0.000001"
            ],
            [
              "PYUSD / FDUSD",
              "6",
              "1,000,000",
              "$0.000001"
            ],
            [
              "DAI / USDS",
              "18",
              "1,000,000,000,000,000,000",
              "1e-18 token"
            ],
            [
              "GHO / crvUSD",
              "18",
              "1e18",
              "1e-18 token"
            ],
            [
              "ETH (native)",
              "18",
              "1e18 wei",
              "1 wei"
            ]
          ]
        }
      },
      {
        h: "How decimal mistakes happen in practice",
        p: [
          "The classic bug is a script or a dapp that reads a token amount as a raw integer and assumes 18 decimals. For USDC, a balance of 100,000,000 raw units is $100, not 1e-10 USDC; dividing by 1e18 shows $0.0000000001 and might prompt a 'dust' warning. In the other direction, sending '100' by multiplying by 1e18 to a 6-decimal token would try to send 100,000,000,000,000,000,000,000,000 base units — a huge amount if the balance allowed it, or a failed transfer.",
          "The same issue appears in exchanges and wallets when a user types an amount and the interface converts it. Libraries like ethers' parseUnits and formatUnits take the decimals as a parameter for this reason; Solana's uiAmount and token decimals fields do the same. When you interact with an unfamiliar token, read decimals() from the contract (or the mint) rather than hardcoding 18 or 6."
        ],
        code: {
          lines: [
            "# JavaScript (ethers v6):",
            "#   parseUnits('100', await token.decimals())  -> raw units",
            "#   formatUnits(raw, await token.decimals())   -> display string",
            "#",
            "# USDC 6 decimals: 1 USDC = 1,000,000 raw",
            "#   100 USDC = 100,000,000 raw",
            "# DAI 18 decimals: 1 DAI = 1e18 raw",
            "#   100 DAI = 100,000,000,000,000,000,000 raw",
            "#",
            "# bug: using 1e18 for USDC divides a $100 balance by 1e12",
            "# bug: using 1e6 for DAI would try to send 100x too much"
          ]
        }
      },
      {
        h: "Checking decimals before you send",
        p: [
          "Before writing code or sending a large amount, confirm the token's decimals from the contract or the mint and compare it with the amount the interface shows. On EVM chains, decimals() is a standard view function; on Solana, the mint account stores decimals and the parsed token account shows both the raw amount and uiAmountString. For bridged assets, the decimals can differ from the native token on the origin chain, so check the destination contract.",
          "If you are reading an explorer or API, make sure the tool reports the human-readable amount and not the raw integer; most block explorers apply decimals automatically, but some APIs return raw values. When in doubt, a small test transaction is the safest check."
        ],
        ul: [
          "<b>6 vs 18.</b> Fiat stablecoins use 6; DAI and most Ethereum tokens use 18.",
          "<b>Read decimals().</b> Never hardcode 18 in code that handles stablecoins.",
          "<b>Use parseUnits/formatUnits with decimals.</b> Libraries need the token's decimals argument.",
          "<b>Bridged tokens can differ.</b> Check the contract on the chain you are using."
        ],
        warn: "A decimals assumption error can make you send a hundred or a trillion times the intended amount, or bid an order that fails. Always read the token's decimals from the contract or mint before formatting or sending an amount."
      }
    ],
    faq: [
      {
        q: "Why do USDC and USDT have 6 decimals?",
        a: "They were designed with micro-dollar precision (1 unit = $0.000001) following USDT's original contract convention, and other fiat-backed stablecoins like USDC, PYUSD and FDUSD adopted 6 decimals too."
      },
      {
        q: "Why does DAI have 18 decimals?",
        a: "DAI follows the dominant Ethereum ERC-20 convention of 18 decimals, matching ETH's wei (1e18). Most Ethereum tokens and DeFi protocols assume 18 decimals."
      },
      {
        q: "How big is a mistake if I assume 18 decimals for USDC?",
        a: "A factor of 10^12. Dividing a raw USDC amount by 1e18 instead of 1e6 makes a $100 balance look like $0.0000000001; multiplying an amount by 1e18 to send to USDC asks for a trillion times too many base units."
      },
      {
        q: "Do all chains use the same decimals for USDC?",
        a: "USDC uses 6 decimals on the chains where Circle issues it, including Ethereum, Solana and L2s. Still read decimals from the specific contract or mint, especially for bridged or wrapped tokens."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-pyusd-solana-token-2022.html",
        t: "PYUSD on Solana Token-2022",
        d: "PYUSD's Token-2022 mint also uses 6 decimals and transferChecked."
      },
      {
        h: "/qa/crypto-stable-usdt-trc20-vs-erc20-difference.html",
        t: "USDT TRC-20 vs ERC-20",
        d: "Both USDT contracts use 6 decimals across networks."
      },
      {
        h: "/qa/solana-token-amount-decimals-uiamount.html",
        t: "Solana token decimals and uiAmount",
        d: "How Solana represents raw amounts and UI amounts with decimals."
      }
    ]
  },

  {
    slug: "crypto-stable-eip-3009-transfer-with-authorization",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Standards",
    question: "How does USDC's transferWithAuthorization (EIP-3009) move tokens without the sender paying gas?",
    shortQ: "EIP-3009 lets the token holder sign an off-chain authorization — from, to, value, validAfter, validBefore, a random nonce — under the EIP-712 typed-data domain, giving a third party (a relayer) permission to call transferWithAuthorization on their behalf. USDC implements it, so a relayer can submit the transaction and pay gas while the tokens move from the signer to the recipient; the signature is bound to the chain and contract, and each nonce can be used only once.",
    title: "EIP-3009 transferWithAuthorization for USDC | AutoCat",
    desc: "EIP-3009 lets a USDC holder sign a transfer authorization that a relayer submits and pays gas for. How the typed-data signature, validity window and nonce work.",
    keywords: "eip-3009, transferWithAuthorization, usdc gasless transfer, usdc permit vs eip-3009, eip-712 stablecoin authorization, receiveWithAuthorization, cancelAuthorization",
    lede: "Sending an ERC-20 token normally requires the holder to have ETH for gas and to submit the transaction. EIP-3009 turns that around for tokens that implement it: the holder signs a message authorizing a specific transfer, and anyone — usually a relayer or the app itself — submits it on-chain and pays the gas. USDC's contract includes transferWithAuthorization, receiveWithAuthorization and cancelAuthorization, which is how some gasless USDC transfers and payment flows work.",
    short: [
      {
        b: "The holder signs, a relayer submits.",
        t: "The holder signs an EIP-712 typed-data message containing from, to, value, validAfter, validBefore and a 32-byte nonce; a relayer calls transferWithAuthorization with that signature and pays the gas."
      },
      {
        b: "The authorization has a validity window.",
        t: "validAfter and validBefore bound when the transfer can execute; outside that window the call reverts. The nonce is random and single-use — once the authorization is used, replaying it fails."
      },
      {
        b: "USDC implements the three functions.",
        t: "USDC's contract includes transferWithAuthorization (any caller can submit), receiveWithAuthorization (only the payee can submit) and cancelAuthorization (the signer can revoke an unused authorization before it is submitted)."
      }
    ],
    blocks: [
      {
        h: "The EIP-3009 flow step by step",
        p: [
          "EIP-3009 defines a standard for token transfers authorized by a signature instead of a transaction from the holder. The signer builds an EIP-712 typed-data structure with the token's domain (name, version, chainId, verifyingContract) and the message fields: from, to, value, validAfter, validBefore and nonce. Signing it with their wallet produces a v, r, s signature that does not touch the blockchain and costs nothing.",
          "The signed authorization is sent to a relayer or the application, which calls transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v, r, s) on the USDC contract. The contract checks the signature against the from address, verifies the time window and nonce, marks the nonce as used and transfers the tokens. The relayer pays the gas; the holder pays nothing on-chain. receiveWithAuthorization is a variant that requires msg.sender to be the payee (to), which prevents a front-runner from submitting it to a different destination.",
          "cancelAuthorization lets the signer cancel an unused authorization on-chain before it is submitted, and authorizationState(owner, nonce) is a view function that shows whether a nonce has been used or canceled."
        ],
        table: {
          head: [
            "Field / function",
            "Meaning",
            "Risk if mishandled"
          ],
          rows: [
            [
              "from / to / value",
              "Sender, recipient and amount of USDC",
              "Wrong recipient or amount moves the wrong funds"
            ],
            [
              "validAfter / validBefore",
              "Time window in Unix seconds for execution",
              "Too wide lets an old authorization be used later"
            ],
            [
              "nonce",
              "Random 32-byte single-use value",
              "Reuse is rejected by the contract"
            ],
            [
              "v, r, s signature",
              "EIP-712 signature by the holder",
              "Anyone with the signature can submit within the window"
            ],
            [
              "transferWithAuthorization",
              "Any caller can submit the signed authorization",
              "Submitted by a relayer; tokens go to the signed recipient"
            ],
            [
              "receiveWithAuthorization",
              "Only the payee can submit it",
              "Protects against a front-runner submitting to another recipient"
            ],
            [
              "cancelAuthorization",
              "Signer cancels an unused authorization on-chain",
              "Must be submitted before the authorization is used"
            ]
          ]
        }
      },
      {
        h: "A worked example of a gasless USDC transfer",
        p: [
          "Suppose Alice has 50 USDC on Ethereum and no ETH for gas. She wants to pay Bob. Her wallet signs an EIP-712 authorization with from = Alice, to = Bob, value = 50,000,000 (50 USDC with 6 decimals), validAfter = 0, validBefore = now + 3600, and a random nonce. She sends the signature to a relayer service (or Bob's payment app), which submits transferWithAuthorization and pays the ETH gas. The USDC contract verifies the signature, marks Alice's nonce used and moves 50 USDC from Alice to Bob.",
          "If Bob's app used receiveWithAuthorization instead, only Bob's address could submit the transaction, which prevents a third party from seeing the signature and submitting it in a different way. If Alice changes her mind before the relayer submits, she can call cancelAuthorization (which costs her gas, so she needs some ETH for that) or wait for validBefore to pass."
        ],
        code: {
          lines: [
            "# EIP-712 typed data (conceptual):",
            "#   domain: { name: 'USD Coin', version: '2', chainId: 1,",
            "#             verifyingContract: USDC }",
            "#   message: { from, to, value, validAfter, validBefore, nonce }",
            "",
            "# relayer call:",
            "#   usdc.transferWithAuthorization(from, to, value,",
            "#        validAfter, validBefore, nonce, v, r, s)",
            "",
            "# value is in raw units: 50 USDC = 50 * 10^6 = 50,000,000",
            "# check used: usdc.authorizationState(from, nonce)"
          ]
        }
      },
      {
        h: "Security notes and common mistakes",
        p: [
          "A transferWithAuthorization signature is a bearer instrument for that transfer: anyone who sees it can submit it within the validity window, and the tokens will go to the signed recipient. That is usually fine because the recipient is who the signer chose, but it means the signature should be transmitted over a secure channel and the validity window kept short. Use receiveWithAuthorization when you want only the payee to be able to submit.",
          "The signature is bound to the chain and contract in the EIP-712 domain, so an authorization signed for Ethereum cannot be replayed on another chain or against another token. Still, phishing sites have asked users to sign transferWithAuthorization or similar typed data that moves their tokens; read the typed data in your wallet before signing and confirm the to address and value. A signature that transfers your USDC is not a harmless login."
        ],
        ul: [
          "<b>Signature authorizes a specific transfer.</b> Read from, to, value and the validity window before signing.",
          "<b>Anyone can submit transferWithAuthorization.</b> The tokens still go only to the signed recipient.",
          "<b>receiveWithAuthorization limits submission to the payee.</b>",
          "<b>Single-use nonce and time window.</b> Replay outside the window or after use fails."
        ],
        warn: "Signing EIP-3009 typed data is like signing a cheque: a phishing site can ask you to sign a transfer authorization that sends your USDC to an attacker. Check the typed-data fields in your wallet and never sign an authorization you did not initiate."
      }
    ],
    faq: [
      {
        q: "What is EIP-3009?",
        a: "A standard for token transfers authorized by an off-chain signature instead of a transaction from the holder. The holder signs a typed-data message and a relayer submits it on-chain and pays gas; USDC implements it."
      },
      {
        q: "How does transferWithAuthorization work on USDC?",
        a: "The holder signs an EIP-712 message with from, to, value, validAfter, validBefore and a nonce. A relayer calls transferWithAuthorization with the signature; the contract verifies it, marks the nonce used and transfers the USDC."
      },
      {
        q: "What is the difference between transferWithAuthorization and receiveWithAuthorization?",
        a: "transferWithAuthorization can be submitted by any caller (a relayer), with tokens going to the signed recipient. receiveWithAuthorization requires the caller to be the payee, preventing a third party from submitting the authorization."
      },
      {
        q: "Is signing an EIP-3009 authorization safe?",
        a: "It is safe if you initiated the transfer and the to address, value and validity window are what you intended. A phishing site can trick you into signing an authorization that sends your USDC to an attacker, so always read the typed-data fields in your wallet."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdc-eip-2612-permit-support.html",
        t: "USDC permit and EIP-2612 vs EIP-3009",
        d: "How permit sets an allowance rather than moving tokens itself."
      },
      {
        h: "/qa/crypto-eip-2612-permit-deadline-expired.html",
        t: "EIP-2612 permit expired",
        d: "How permit signatures and deadlines can fail."
      },
      {
        h: "/qa/crypto-uniswap-permit2-signature-error.html",
        t: "Permit2 signature errors",
        d: "How Permit2 wraps approvals for tokens without EIP-3009."
      }
    ]
  },
  {
    slug: "crypto-stable-usdc-eip-2612-permit-support",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Standards",
    question: "Does USDC support permit() (EIP-2612), and how does it differ from EIP-3009?",
    shortQ: "Yes. USDC's contract implements EIP-2612 permit(owner, spender, value, deadline, v, r, s), which lets the owner sign an approval so a spender can later call transferFrom — the approval is set by signature rather than by a separate approve transaction. EIP-3009 (transferWithAuthorization) is different: the owner's signature authorizes the transfer itself, which a relayer can submit, so the tokens move in one step without a separate allowance and transferFrom.",
    title: "USDC permit() and EIP-2612 vs EIP-3009 | AutoCat",
    desc: "USDC supports EIP-2612 permit() and EIP-3009 transferWithAuthorization. How the two signature standards differ: allowance vs one-step authorized transfer.",
    keywords: "usdc permit, eip-2612 usdc, usdc permit eip-3009 difference, usdc permit signature, erc20 permit explained, usdc allowance signature",
    lede: "USDC implements two signature-based mechanisms that are often confused because both use EIP-712 typed data and both remove a wallet transaction. EIP-2612 permit is a signature that sets an ERC-20 allowance, after which the spender still has to call transferFrom. EIP-3009 transferWithAuthorization is a signature that authorizes a specific transfer, which a relayer can execute directly. Knowing which one a dApp is asking for helps you read the prompt and understand what your signature can do.",
    short: [
      {
        b: "permit() sets an allowance by signature.",
        t: "The owner signs permit(spender, value, deadline); anyone can submit it to the token, which sets allowance[owner][spender] = value. The spender then calls transferFrom — the standard ERC-20 flow without a separate approve transaction."
      },
      {
        b: "EIP-3009 authorizes a specific transfer.",
        t: "The owner signs from, to, value, validAfter, validBefore and nonce; a relayer submits transferWithAuthorization and the tokens move directly in that transaction, with no separate allowance or transferFrom."
      },
      {
        b: "Both are EIP-712 signatures bound to the token.",
        t: "Both signatures are bound to USDC's EIP-712 domain (name, version, chainId, verifyingContract), so they cannot be replayed against another token or chain; read the typed data before signing either."
      }
    ],
    blocks: [
      {
        h: "The two signature flows compared",
        p: [
          "With EIP-2612 permit, the signature grants an allowance. The owner signs a permit message with the spender and value and a deadline; a relayer or the spender submits permit to USDC, which writes the allowance. Then the spender calls transferFrom(owner, recipient, value) to move the tokens. The spender pays gas for permit and transferFrom, or a relayer pays for permit and the spender for the transfer. The allowance exists on-chain until used or overwritten.",
          "With EIP-3009, the signature is itself the transfer authorization. The owner signs a message naming the recipient, value, validity window and nonce; a relayer submits transferWithAuthorization and the tokens move to the recipient in that single call. There is no allowance step and no separate transferFrom. The trade-off is that the owner has to name the recipient and amount in the signature, which is ideal for payments and checkouts but not for a general dApp approval."
        ],
        table: {
          head: [
            "Aspect",
            "EIP-2612 permit",
            "EIP-3009 transferWithAuthorization"
          ],
          rows: [
            [
              "What the signature grants",
              "An allowance for a spender up to a value until a deadline",
              "Authorization for a specific transfer from -> to of value"
            ],
            [
              "What happens on-chain",
              "permit sets allowance; later transferFrom moves tokens",
              "One call moves tokens; no allowance"
            ],
            [
              "Who names the recipient",
              "The spender at transferFrom time",
              "The signer in the authorization"
            ],
            [
              "Replay protection",
              "Owner nonce per token",
              "Random single-use nonce per authorization + time window"
            ],
            [
              "Typical use",
              "DeFi approvals, relayed permit + swap",
              "Gasless payments, checkout, transfers"
            ]
          ]
        }
      },
      {
        h: "A worked comparison",
        p: [
          "Suppose Alice wants to approve a DEX router to spend 100 USDC. With permit, Alice signs permit(spender = router, value = 100,000,000, deadline = now + 1800). The router (or a relayer) submits permit and the allowance is set; the router then calls transferFrom(Alice, pool, 100,000,000) as part of the swap transaction. Alice signed once, paid no approval gas, and the allowance expired if not used by the deadline.",
          "Suppose instead Alice wants to pay Bob directly and gaslessly. She signs transferWithAuthorization(from = Alice, to = Bob, value = 100,000,000, validBefore = now + 3600, nonce = random). A relayer submits it and Bob receives 100 USDC. There is no allowance lingering afterwards, because the authorization was for that specific transfer."
        ],
        code: {
          lines: [
            "# EIP-2612 permit (USDC):",
            "#   owner signs: { owner, spender, value, nonce, deadline }",
            "#   submit: permit(owner, spender, value, deadline, v, r, s)",
            "#   then: transferFrom(owner, to, value) by the spender",
            "",
            "# EIP-3009 transferWithAuthorization (USDC):",
            "#   owner signs: { from, to, value, validAfter, validBefore, nonce }",
            "#   submit: transferWithAuthorization(...v, r, s) by a relayer",
            "#   -> tokens moved in one step, no allowance"
          ]
        }
      },
      {
        h: "Security: what to check before signing",
        p: [
          "Both signatures are powerful and both are frequently requested by phishing sites. For a permit, check the spender address (is it a contract you trust?), the value (an unlimited allowance is riskier than an exact amount) and the deadline. For a transferWithAuthorization, check the to address and value — signing one sends your USDC to that address when a relayer submits it.",
          "Some tokens do not implement EIP-2612 or EIP-3009 (USDT on Ethereum is the notable example); dApps use alternatives such as Uniswap's Permit2, which wraps any ERC-20 with its own signature-based approval scheme. If a dApp asks for a signature and you do not recognise the standard, read the typed data carefully — the domain and the fields tell you what is being authorized."
        ],
        ul: [
          "<b>permit = allowance by signature.</b> The spender still calls transferFrom later.",
          "<b>EIP-3009 = authorized transfer.</b> One relayer call moves the tokens to the named recipient.",
          "<b>Check the spender, value and deadline</b> before signing either.",
          "<b>Not every token has both.</b> USDT lacks permit; dApps use Permit2."
        ],
        warn: "A permit with an unlimited value and a long deadline gives a spender access to your USDC until you revoke it. Signature approvals can be just as dangerous as transaction approvals; read the typed data before signing and prefer exact amounts and short deadlines."
      }
    ],
    faq: [
      {
        q: "Does USDC support EIP-2612 permit?",
        a: "Yes. USDC's contract implements permit(owner, spender, value, deadline, v, r, s), which sets an allowance by signature so a spender can call transferFrom without a separate approve transaction."
      },
      {
        q: "What is the difference between EIP-2612 permit and EIP-3009?",
        a: "permit sets an allowance for a spender who later calls transferFrom; EIP-3009 transferWithAuthorization authorizes a specific transfer that a relayer can submit directly, moving the tokens in one call with no allowance."
      },
      {
        q: "Is signing a USDC permit safe?",
        a: "Only if you trust the spender and the value and deadline are what you intended. An unlimited permit can let a malicious spender move your USDC until you revoke it. Read the typed data before signing."
      },
      {
        q: "Why do some dApps ask for Permit2 instead of permit?",
        a: "Because many ERC-20 tokens, including USDT on Ethereum, do not implement EIP-2612. Permit2 adds a signature-based approval layer over any token, so dApps can use one flow across tokens."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-eip-3009-transfer-with-authorization.html",
        t: "EIP-3009 transferWithAuthorization",
        d: "The gasless one-step authorized transfer on USDC."
      },
      {
        h: "/qa/crypto-eip-2612-permit-deadline-expired.html",
        t: "Permit deadline expired",
        d: "Why an expired permit signature fails."
      },
      {
        h: "/qa/crypto-ethereum-usdt-approve-zero-first.html",
        t: "USDT approve reset to zero",
        d: "Why USDT's allowance handling differs from USDC's."
      }
    ]
  },
  {
    slug: "crypto-stable-usdt-permit-missing-why",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Standards",
    question: "Why can't I use permit() with USDT on Ethereum?",
    shortQ: "Because Tether's USDT contract on Ethereum does not implement EIP-2612 permit(). It predates the standard and has kept the classic approve/transferFrom interface, which also requires resetting a non-zero allowance to zero before setting a new one. dApps that want one-signature approvals for USDT use Permit2 or approve-and-transfer flows instead; some newer Tether deployments on other networks are different, so check the specific contract.",
    title: "Why USDT Has No permit(): Token Standards | AutoCat",
    desc: "USDT on Ethereum doesn't implement EIP-2612 permit() and requires resetting allowances to zero. Why, and how dApps work around it with Permit2 and approve flows.",
    keywords: "usdt permit, usdt eip-2612, why usdt no permit, usdt approve zero, usdt permit2, usdt allowance reset, usdt transferfrom",
    lede: "EIP-2612 permit became popular after USDT was already deployed, and Tether's Ethereum contract was never rewritten to add it. Instead it keeps the original ERC-20 approve pattern with a quirk: changing a non-zero allowance requires setting it to zero first. That is why DeFi interfaces handle USDT differently from USDC — a second approval transaction, Permit2 wrappers, or a reset-to-zero step — and why a permit signature against USDT fails.",
    short: [
      {
        b: "USDT predates EIP-2612.",
        t: "Tether's Ethereum USDT contract was deployed years before the permit standard and does not expose a permit() function, so a permit signature cannot be applied to it."
      },
      {
        b: "It requires resetting allowances to zero.",
        t: "USDT's approve() reverts if the current allowance is non-zero and the new value is also non-zero; you must approve 0 first, then approve the new amount."
      },
      {
        b: "Workarounds: Permit2 and approve flows.",
        t: "Protocols use Uniswap's Permit2 (an external contract that wraps any ERC-20 with signature-based approvals) or simply send two transactions for USDT; the approve/transferFrom flow still works."
      }
    ],
    blocks: [
      {
        h: "What USDT's contract actually supports",
        p: [
          "USDT on Ethereum is an older contract with the standard ERC-20 functions — transfer, transferFrom, approve, allowance — plus Tether's owner controls for blacklisting and fund destruction. It does not implement EIP-2612 permit(), and its approve() has an unusual rule: if the current allowance is non-zero, calling approve with a new non-zero value reverts. The safe pattern is approve(spender, 0) followed by approve(spender, amount).",
          "Many protocols learned this the hard way and now special-case USDT. Others route approvals through Permit2, a separate contract deployed by Uniswap that asks users to sign an off-chain message and lets the spender transfer tokens via Permit2's own logic, bypassing the need for the token to implement EIP-2612. From the user's perspective a Permit2 flow can look like a gasless signature, but the token still needs a one-time approval to the Permit2 contract."
        ],
        table: {
          head: [
            "Token / standard",
            "permit (EIP-2612)",
            "transferWithAuthorization (EIP-3009)",
            "Approve quirk"
          ],
          rows: [
            [
              "USDC (Ethereum)",
              "Yes",
              "Yes",
              "Standard"
            ],
            [
              "USDT (Ethereum)",
              "No",
              "No",
              "Must reset non-zero allowance to 0 before new approve"
            ],
            [
              "DAI",
              "Yes",
              "No",
              "Standard"
            ],
            [
              "Any ERC-20 via Permit2",
              "Via Permit2 contract",
              "No",
              "One-time approve to Permit2"
            ]
          ]
        }
      },
      {
        h: "Code patterns for USDT approvals",
        p: [
          "If a contract call fails when updating a USDT allowance, the allowance is probably non-zero. Either approve 0 first, or use increaseAllowance/decreaseAllowance if the token exposes them (USDT's older contract may not), or use Permit2. In a UI, the user will see two approval transactions instead of one; that is normal for USDT, not a bug.",
          "When writing a script that approves many tokens, read the current allowance and only send the reset if the existing allowance is non-zero and the new value is different. Sending approve(0) when the allowance is already zero is wasted gas; skipping the reset when the allowance is non-zero reverts."
        ],
        code: {
          lines: [
            "# USDT safe approve pattern:",
            "current = await usdt.allowance(owner, spender)",
            "if (current > 0n) await (await usdt.approve(spender, 0n)).wait()",
            "await (await usdt.approve(spender, amount)).wait()",
            "",
            "# or use Permit2:",
            "#   1. once: usdt.approve(PERMIT2, max)",
            "#   2. sign Permit2 message off-chain; spender calls Permit2",
            "",
            "# calling allowance(owner, spender) is a free view call"
          ]
        }
      },
      {
        h: "Do not confuse USDT with newer Tether deployments",
        p: [
          "The USDT contract on Ethereum is the well-known one without permit, and TRC-20 USDT on Tron likewise does not implement EIP-2612 (Tron uses its own TVM standards). Newer deployments or wrapped versions such as USDT0 (LayerZero's omnichain USDT) may have different interfaces, so always check the contract you are actually interacting with rather than assuming all USDT behaves the same.",
          "For users, the practical impact is knowing why a dApp asks for two approval steps for USDT or routes it through Permit2. If a site claims a one-click permit approval for USDT on Ethereum, check what the signature actually is — it may be a Permit2 message or something else — before signing."
        ],
        ul: [
          "<b>USDT has no permit().</b> It predates EIP-2612; signatures cannot set allowances.",
          "<b>Reset to zero first.</b> approve() reverts when changing a non-zero allowance.",
          "<b>Permit2 is the workaround.</b> A separate contract provides signature approvals for any ERC-20.",
          "<b>Check the specific contract.</b> Newer Tether deployments may differ from Ethereum USDT."
        ],
        warn: "Never sign a Permit2 or permit-style message from a site you do not trust; a signature can grant a spender access to your tokens. If a dApp asks for an unlimited USDT approval, consider approving only the amount you need."
      }
    ],
    faq: [
      {
        q: "Why doesn't USDT support permit()?",
        a: "USDT's Ethereum contract was deployed before EIP-2612 existed and was never updated to include permit(). It uses the classic approve/transferFrom interface instead."
      },
      {
        q: "Why does my USDT approval fail when I try to change it?",
        a: "USDT's approve() reverts when the existing allowance is non-zero and the new value is also non-zero. First approve 0, then approve the new amount."
      },
      {
        q: "What is Permit2?",
        a: "A contract by Uniswap that adds signature-based approvals on top of any ERC-20 token, including USDT. You approve the token to Permit2 once, then sign off-chain messages for individual transfers."
      },
      {
        q: "Does USDT on Tron support permit?",
        a: "No. TRC-20 USDT on Tron uses Tron's own token standards and does not implement EIP-2612 permit. Newer Tether deployments on other networks may have different interfaces, so check the specific contract."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdc-eip-2612-permit-support.html",
        t: "USDC permit and EIP-3009",
        d: "How USDC's signature standards compare with USDT's absence of permit."
      },
      {
        h: "/qa/crypto-uniswap-permit2-signature-error.html",
        t: "Permit2 signature errors",
        d: "How Permit2 works and why its signatures fail."
      },
      {
        h: "/qa/crypto-ethereum-usdt-approve-zero-first.html",
        t: "USDT approve reset to zero",
        d: "Why USDT requires setting a non-zero allowance to zero first."
      }
    ]
  },
  {
    slug: "crypto-stable-usdt0-omnichain-oft-explained",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · USDT0",
    question: "What is USDT0, and how is it different from bridged USDT?",
    shortQ: "USDT0 is an omnichain deployment of USDT built on LayerZero's OFT (Omnichain Fungible Token) standard: USDT is locked on Ethereum and USDT0 is minted 1:1 on destination chains and burned to move back, so one token can move across many chains without separate liquidity pools. It differs from bridged USDT tokens, which are issued by individual bridge contracts or exchanges on each chain and can trade at a discount to native USDT.",
    title: "USDT0: Omnichain USDT vs Bridged USDT | AutoCat",
    desc: "USDT0 is a LayerZero OFT deployment of USDT: locked on Ethereum, minted on destination chains and burned to return. How it differs from bridged USDT tokens and the risks.",
    keywords: "usdt0, usdt0 layerzero, usdt omnichain, omnichain fungible token, usdt vs usdt0, bridged usdt, usdt0 how it works, layerzero oft",
    lede: "Moving USDT between chains has traditionally meant using a bridge's wrapped USDT token, with separate liquidity on each chain and the risk that the wrapped token trades below $1. USDT0 takes a different approach: a single token built on LayerZero's Omnichain Fungible Token standard, backed by USDT locked on Ethereum, that is minted on the destination chain when you bridge and burned when you move back. It is meant to be the same dollar across chains without a pool-based bridge.",
    short: [
      {
        b: "USDT0 is an omnichain USDT token.",
        t: "Built on LayerZero's OFT standard, USDT0 is backed 1:1 by USDT locked in a contract on Ethereum and minted or burned on destination chains as tokens move, rather than issued by separate bridge pools."
      },
      {
        b: "It differs from bridged USDT.",
        t: "A bridge's wrapped USDT is a separate contract per chain and can trade at a discount when the bridge is under stress; USDT0 uses burn-and-mint across OFT-supported chains so each USDT0 is redeemable for the locked USDT."
      },
      {
        b: "OFT messaging has its own risks.",
        t: "USDT0 transfers depend on LayerZero's message verification (DVNs and the OFT contract); a stuck or misconfigured message can delay a transfer, and the token is only available on chains that have adopted USDT0."
      }
    ],
    blocks: [
      {
        h: "How the OFT burn-and-mint model works",
        p: [
          "LayerZero's Omnichain Fungible Token (OFT) standard lets a token exist on multiple chains with a single canonical supply. The base contract on the origin chain (for USDT0, USDT locked on Ethereum) holds the collateral; sending tokens across chains locks them at the source and mints the equivalent on the destination, and sending back burns the destination tokens and unlocks the source. There is no liquidity pool on the destination that could become imbalanced or trade at a discount.",
          "USDT0 was announced as an omnichain deployment of USDT using this model, with Tether's backing. Chains that adopt USDT0 list its contract address separately from any existing bridged USDT. Because the token is minted and burned per transfer, the total USDT0 supply across chains equals the USDT locked on Ethereum (less any fees), and the token should trade close to $1 wherever it exists."
        ],
        table: {
          head: [
            "Feature",
            "USDT0 (OFT)",
            "Bridged / wrapped USDT"
          ],
          rows: [
            [
              "Issuance model",
              "Lock on Ethereum, mint on destination; burn to return",
              "Bridge contract or pool issues a wrapped token per chain"
            ],
            [
              "Liquidity",
              "No destination pool needed",
              "Pool-based bridges hold liquidity that can be imbalanced"
            ],
            [
              "Peg risk",
              "Backed 1:1 by locked USDT",
              "Can trade at a discount if the bridge is stressed"
            ],
            [
              "Chain availability",
              "Only chains that adopted USDT0",
              "Many bridges issue wrapped USDT on many chains"
            ],
            [
              "Transfer risk",
              "LayerZero DVN verification of the cross-chain message",
              "Bridge security model and relayer"
            ]
          ]
        }
      },
      {
        h: "What to check before using USDT0",
        p: [
          "Confirm the official USDT0 contract address for the chain from Tether's or USDT0's official documentation, not from a search result; fake USDT contracts exist on every popular chain. Check that the bridge or app you are using supports USDT0 (it may be listed as USDT0 rather than USDT) and what fee and destination gas it requires. If you send USDT to a chain via a route that expects USDT0, make sure the route actually converts it.",
          "LayerZero OFT transfers use message verification: the source-chain transaction is verified by DVNs (decentralized verifiers) configured for the lane, and the destination chain executes the mint. If the destination message fails or is delayed, the transfer can be stuck until it is retried or the message is executed; LayerZero's scan tool can show the status of a message by its hash."
        ],
        code: {
          lines: [
            "# USDT0 transfer (conceptual):",
            "#   source chain: lock USDT (or burn USDT0) -> LayerZero message",
            "#   DVNs verify the message on the destination lane",
            "#   destination: mint USDT0 to the recipient",
            "#",
            "# check before sending:",
            "#   1. official USDT0 contract for the chain (from docs)",
            "#   2. the bridge/app supports USDT0 and the destination",
            "#   3. fee and destination gas",
            "#   4. message status on LayerZero scan by tx hash"
          ]
        }
      },
      {
        h: "Is USDT0 safer than bridged USDT?",
        p: [
          "USDT0 avoids the liquidity-pool risk of a wrapped token and is backed 1:1 by locked USDT, which makes it structurally closer to native USDT. But it is not risk-free: it depends on LayerZero's DVN configuration and the OFT contracts, on the security of the chains involved, and on the locked USDT on Ethereum (which itself can be blacklisted by Tether). Tether retains its compliance powers, and the token can be frozen on chains where the contract allows it.",
          "For holders, the practical advantage is that USDT0 should trade at par across chains because it is minted and burned rather than bought from a pool. If you are moving USDT across chains, compare USDT0 against exchange withdrawal and other bridges on fees, speed and supported chains. If you hold bridged USDT, be aware it is a separate token from USDT0 and native USDT and may have its own liquidity and discount risk."
        ],
        ul: [
          "<b>USDT0 is burn-and-mint OFT.</b> Backed 1:1 by USDT locked on Ethereum.",
          "<b>No destination pool.</b> It avoids the discount risk of pool-based bridged tokens.",
          "<b>DVN verification risk.</b> A stuck message can delay a cross-chain transfer.",
          "<b>Check the contract.</b> USDT0, native USDT and bridged USDT are different tokens."
        ],
        warn: "USDT0, bridged USDT and native USDT are different contracts on each chain. Always confirm the official contract address and the network your recipient supports before sending; wrong-address transfers of stablecoins are usually unrecoverable."
      }
    ],
    faq: [
      {
        q: "What is USDT0?",
        a: "An omnichain deployment of USDT built on LayerZero's OFT standard. USDT is locked on Ethereum and USDT0 is minted on destination chains, then burned to move back, so one token can move across supported chains without liquidity pools."
      },
      {
        q: "How is USDT0 different from bridged USDT?",
        a: "Bridged USDT is a wrapped token issued by a bridge's pool on each chain and can trade at a discount if the bridge is stressed. USDT0 is minted and burned against locked USDT on Ethereum, so it is backed 1:1 and does not rely on destination liquidity pools."
      },
      {
        q: "Is USDT0 the same as native USDT?",
        a: "No. Native USDT is Tether's token on each chain; USDT0 is a separate omnichain token backed by locked USDT. Their contract addresses differ, and not every app or exchange supports USDT0."
      },
      {
        q: "What risks does USDT0 have?",
        a: "Its cross-chain transfers depend on LayerZero's DVN verification and OFT contracts, and it depends on the locked USDT on Ethereum and the security of the chains involved. A delayed or failed message can leave a transfer stuck until retried."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdt-depeg-below-dollar-cause.html",
        t: "Why USDT trades below $1",
        d: "How exchange liquidity and redemption access affect USDT's price."
      },
      {
        h: "/qa/crypto-layerzero-lz-scan-inflight-stuck.html",
        t: "LayerZero message stuck in flight",
        d: "How to trace a LayerZero cross-chain message that has not arrived."
      },
      {
        h: "/qa/crypto-stable-usdt-trc20-vs-erc20-difference.html",
        t: "USDT TRC-20 vs ERC-20",
        d: "The two main native USDT networks and their differences."
      }
    ]
  },
  {
    slug: "crypto-stable-usds-savings-rate-dai-difference",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · USDS",
    question: "What is the difference between USDS and DAI, and where does the savings rate come from?",
    shortQ: "Sky (formerly MakerDAO) launched USDS as an upgraded stablecoin that can be converted 1:1 from DAI; DAI remains in circulation and convertible the other way. USDS can be deposited into the Sky Savings module as sUSDS, which accrues the Sky Savings Rate set by Sky governance. The yield comes from the protocol's revenue on its collateral — Treasury bills, real-world assets, lending and stability fees — and is funded from that surplus, not from a fixed promise.",
    title: "USDS vs DAI and the Sky Savings Rate | AutoCat",
    desc: "USDS is Sky's upgraded stablecoin, convertible 1:1 with DAI. sUSDS earns the Sky Savings Rate from protocol collateral revenue, set by governance.",
    keywords: "usds vs dai, sky savings rate, susds yield, makerdao usds, dai to usds conversion, sky protocol stablecoin, susds how it works",
    lede: "USDS is the stablecoin of Sky, the protocol formerly known as MakerDAO. It is designed as an upgrade path from DAI: the two are convertible 1:1, DAI continues to exist, and USDS has its own savings product, sUSDS, which earns a rate set by Sky governance. The savings rate is funded from the protocol's revenue on the collateral backing DAI and USDS — short-term Treasuries, real-world assets, lending and stability fees — so it reflects the yield Sky earns, not a guaranteed bank rate.",
    short: [
      {
        b: "USDS is Sky's upgraded DAI.",
        t: "USDS is issued by Sky (MakerDAO's rebrand) and can be converted 1:1 from DAI; DAI still exists and can be converted back. Both are 18-decimal, crypto-collateralised stablecoins backed by the Sky protocol's collateral."
      },
      {
        b: "sUSDS earns the Sky Savings Rate.",
        t: "Depositing USDS into the Sky Savings module gives sUSDS, a yield-bearing token whose value grows at the Sky Savings Rate set by governance; DAI has a parallel Dai Savings Rate (sDAI)."
      },
      {
        b: "The yield comes from protocol revenue.",
        t: "Sky earns income on its collateral (Treasuries, RWAs, lending, stability fees); the savings rate distributes part of that revenue to savers and is adjusted by governance based on revenue and risk."
      }
    ],
    blocks: [
      {
        h: "USDS, DAI and the conversion path",
        p: [
          "Sky is the rebrand of MakerDAO, the protocol behind DAI. USDS is its upgraded stablecoin, launched in 2024. DAI holders can convert DAI to USDS 1:1 through the Sky conversion contracts and back. USDS keeps the 18 decimals of DAI and the same underlying protocol collateral: vaults of crypto collateral, the Peg Stability Module's stablecoins, and real-world assets such as Treasury bills and private credit.",
          "The savings products differ from the stablecoin itself: sUSDS (for USDS) and sDAI (for DAI) are yield-bearing wrappers that accrue the Sky Savings Rate or Dai Savings Rate. The rate is a governance parameter set by SKY token holders, who also control the collateral portfolio and risk parameters; it is paid from the protocol's surplus rather than by a bank or a fixed issuer promise."
        ],
        table: {
          head: [
            "Item",
            "DAI",
            "USDS"
          ],
          rows: [
            [
              "Issuer",
              "MakerDAO / Sky protocol",
              "Sky protocol (upgraded stablecoin)"
            ],
            [
              "Decimals",
              "18",
              "18"
            ],
            [
              "Conversion",
              "1:1 with USDS via Sky",
              "1:1 with DAI via Sky"
            ],
            [
              "Savings wrapper",
              "sDAI (Dai Savings Rate)",
              "sUSDS (Sky Savings Rate)"
            ],
            [
              "Yield source",
              "Protocol surplus from collateral revenue",
              "Protocol surplus from collateral revenue"
            ],
            [
              "Governance",
              "SKY (formerly MKR) holders",
              "SKY holders"
            ]
          ]
        }
      },
      {
        h: "Where the savings rate comes from",
        p: [
          "Sky's revenue comes from the assets backing its stablecoins. A large part is interest on US Treasuries and real-world assets acquired through the protocol's structures, supplemented by stability fees on crypto vaults, lending, and the PSM. The surplus grows when revenue exceeds costs; governance decides how much of it to distribute via the savings rate, and can raise or lower the rate as conditions change.",
          "Because the rate is a governance decision funded from revenue, it can fall if revenue falls or if governance decides to retain more surplus. It is not a bank deposit rate; sUSDS shares the protocol's risks — collateral, liquidation, smart contracts, real-world asset credit and legal exposure — and the rate can change without notice."
        ],
        code: {
          lines: [
            "# USDS / DAI savings flow:",
            "#   DAI <-> USDS  1:1 via Sky conversion",
            "#   USDS -> deposit into Sky Savings -> sUSDS accrues Sky Savings Rate",
            "#   DAI  -> deposit into DSR         -> sDAI accrues Dai Savings Rate",
            "#",
            "# rate set by SKY governance, funded by protocol revenue:",
            "#   Treasuries/RWAs + stability fees + lending -> surplus -> savings rate"
          ]
        }
      },
      {
        h: "What a DAI or USDS holder should know",
        p: [
          "Convert only if you are comfortable with the Sky contracts and the USDS ecosystem; the 1:1 conversion is designed to be simple, but moving between the tokens uses a smart contract. Depositing into sUSDS adds another contract layer and a variable rate. Read the current rate and the protocol's collateral and surplus reports before deciding.",
          "Both DAI and USDS can trade slightly below $1 in stress (as DAI did in March 2023 when USDC depegged). The savings rate does not change that: the peg depends on the collateral and the PSM, while the savings rate depends on revenue. For a holder, the choice between DAI and USDS is mostly about which ecosystem and savings wrapper you use."
        ],
        ul: [
          "<b>USDS is the upgraded DAI.</b> 1:1 convertible, same protocol collateral.",
          "<b>sUSDS earns the Sky Savings Rate.</b> sDAI earns the Dai Savings Rate.",
          "<b>The rate is a governance parameter.</b> Funded by protocol revenue, not a fixed promise.",
          "<b>Peg risk still exists.</b> Both can dip below $1 if collateral or PSM stablecoins are stressed."
        ],
        warn: "The Sky Savings Rate is variable and set by governance; it can be lowered or changed at any time. sUSDS also carries the protocol's collateral, smart-contract and legal risks and is not a bank deposit."
      }
    ],
    faq: [
      {
        q: "What is the difference between USDS and DAI?",
        a: "USDS is Sky's upgraded stablecoin; DAI is the original MakerDAO stablecoin. They are convertible 1:1 through Sky, both use 18 decimals and the same protocol collateral, and each has a savings wrapper (sUSDS and sDAI)."
      },
      {
        q: "What is the Sky Savings Rate?",
        a: "The yield paid to sUSDS holders, set by Sky governance and funded from the protocol's revenue on collateral such as US Treasuries, real-world assets, lending and stability fees. It is variable and can change."
      },
      {
        q: "How do I earn the savings rate on USDS?",
        a: "Deposit USDS into the Sky Savings module to receive sUSDS, which accrues the Sky Savings Rate. The conversion is through Sky's contracts; read the current rate and risks before depositing."
      },
      {
        q: "Is USDS safer than DAI?",
        a: "They share the same protocol collateral and peg mechanics, so the main risks are similar. USDS is the current upgrade path and may get newer features, but both depend on the Sky protocol's collateral and governance."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-dai-peg-stability-module-psm.html",
        t: "DAI Peg Stability Module",
        d: "How DAI and the PSM anchor the stablecoin to $1."
      },
      {
        h: "/qa/crypto-makerdao-sky-usds-upgrade.html",
        t: "Sky and USDS upgrade",
        d: "The MakerDAO rebrand and the USDS conversion."
      },
      {
        h: "/qa/crypto-stable-dai-collateral-liquidation-risk.html",
        t: "DAI collateral risk",
        d: "What backs DAI/USDS and how liquidations affect the peg."
      }
    ]
  },

  {
    slug: "crypto-stable-gho-aave-stablecoin-mint",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · GHO",
    question: "How does Aave's GHO stablecoin work and what backs it?",
    shortQ: "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt accrues interest at a rate set by Aave governance. GHO is backed by the diversified collateral in Aave's markets, with a GHO Stability Module, and the Aave DAO is a facilitator allowed to mint GHO against its own backing. It has 18 decimals and can trade slightly below or above $1 depending on borrow demand and peg mechanisms.",
    title: "How Aave's GHO Stablecoin Works | AutoCat",
    desc: "GHO is minted by borrowing against Aave collateral. How its overcollateralized backing, interest rate, facilitators and GHO Stability Module work to hold the peg.",
    keywords: "aave gho, gho stablecoin explained, how is gho backed, gho stability module, aave stablecoin mint, gho interest rate, gho peg",
    lede: "GHO is a native stablecoin of the Aave protocol. You do not buy it from a bank; you borrow it on Aave by posting collateral, which makes GHO a lien on a diversified pool of crypto assets supplied to Aave. The protocol's governance sets the borrow interest rate and the risk parameters, and a GHO Stability Module and facilitators help keep the peg. It is a crypto-backed stablecoin, like DAI, not a fiat-backed one.",
    short: [
      {
        b: "Minted by borrowing on Aave.",
        t: "Borrowers supply crypto collateral (aTokens) on Aave and mint GHO against it, up to the collateral's loan-to-value; the GHO debt accrues interest at a governance-set rate."
      },
      {
        b: "Backed by Aave collateral.",
        t: "GHO is overcollateralized by the assets supplied to Aave across its markets, with liquidations protecting the protocol; facilitators such as the Aave DAO can mint GHO against their own backing, subject to governance caps."
      },
      {
        b: "Peg supported by the GSM and rates.",
        t: "The GHO Stability Module lets users swap GHO against approved stablecoins or collateral to support the peg, while raising or lowering the borrow rate adjusts supply and demand when GHO trades above or below $1."
      }
    ],
    blocks: [
      {
        h: "How GHO is created and backed",
        p: [
          "On Aave, a user supplies assets and receives interest-bearing aTokens. The same collateral allows them to borrow assets from the Aave markets, and since GHO's launch it also allows them to mint GHO at a fixed 1 GHO per $1 of borrowing. The minted GHO is a debt in the user's Aave position for the GHO reserve; the user pays an interest rate on the GHO borrowed. The collateral is the backing: if the user's health factor falls below 1, liquidators repay the GHO debt and seize the collateral.",
          "Because GHO can be minted by borrowers across Aave's markets, its backing is diversified across the collateral accepted on Aave (ETH, stETH, wstETH, WBTC, stablecoins and others, depending on the market and risk parameters). Aave's governance also allows facilitators — entities authorized by governance with a minting cap, such as the Aave DAO itself — to mint GHO against backing they provide. The GHO Stability Module (GSM) lets users swap GHO for approved collateral/stablecoins at par, providing an arbitrage path."
        ],
        table: {
          head: [
            "Element",
            "Role",
            "Risk"
          ],
          rows: [
            [
              "Borrowers' collateral (aTokens)",
              "Backs the GHO minted by borrowing",
              "Collateral price drops, liquidation failure"
            ],
            [
              "GHO borrow rate",
              "Governance-set interest on GHO debt; adjusts supply and demand",
              "Rate changes affect borrow demand and peg"
            ],
            [
              "Facilitators",
              "Entities allowed to mint GHO against their backing, with caps",
              "Governance risk, facilitator backing quality"
            ],
            [
              "GHO Stability Module (GSM)",
              "Swap GHO for approved assets at par to support the peg",
              "Backing asset risk, capacity limits"
            ],
            [
              "Liquidations",
              "Repay GHO debt and seize collateral when health factor < 1",
              "Bad debt in a gap"
            ]
          ]
        }
      },
      {
        h: "How the peg is defended",
        p: [
          "When GHO trades below $1, borrowers can buy GHO cheaply and repay their GHO debt (which costs $1 of debt per GHO), reducing supply and lifting the price; the GSM also lets users swap GHO for other stablecoins or collateral at par (minus a fee) when it has capacity. When GHO trades above $1, borrowers are incentivized to mint GHO at $1 and sell it, and the GSM can let users mint GHO with the approved asset. Interest rates adjust borrowing demand: higher rates discourage borrowing and encourage repayment.",
          "The peg therefore depends on the collateral's health, the availability of arbitrage via the GSM, and the interest rate policy. Like DAI, GHO can dip below $1 in market stress or when borrow demand is weak; Aave governance has adjusted the borrow rate and the GSM parameters to manage those episodes."
        ],
        code: {
          lines: [
            "# GHO peg mechanics (conceptual):",
            "#   GHO < $1: buy GHO -> repay GHO debt on Aave (debt >$1 back for $1)",
            "#             or swap GHO via GSM for approved asset at par",
            "#   GHO > $1: borrow/mint GHO at $1 and sell; GSM mint against asset",
            "#   rate: raise to reduce borrowing when GHO is weak",
            "",
            "# 18 decimals; borrow against aTokens collateral"
          ]
        }
      },
      {
        h: "Using GHO or holding it as a stablecoin",
        p: [
          "GHO is useful for Aave borrowers who want to borrow a stablecoin that is native to the protocol and can be used across Aave-integrated protocols. Its borrow rate is set separately from other stablecoins and has been adjusted by governance; check the current rate and the available liquidity before borrowing. For a holder, GHO is a crypto-backed stablecoin backed by Aave's collateral, with the same categories of risk as DAI: collateral crashes, bad debt, governance and smart contracts.",
          "If you hold GHO outside Aave for the yield or peg, watch the GHO borrow rate and the GSM's status. If you are a borrower, remember that your GHO debt accrues interest and that your health factor includes it — a falling collateral price can trigger liquidations of the same collateral that backs GHO."
        ],
        ul: [
          "<b>GHO is borrowed, not bought from a bank.</b> Minted against Aave collateral by borrowers.",
          "<b>Facilitators and GSM support the peg.</b> They provide arbitrage paths with governance caps.",
          "<b>Interest rate is a policy tool.</b> It adjusts borrowing demand and supply.",
          "<b>Same risks as crypto-backed stablecoins.</b> Collateral, liquidation, governance, smart contracts."
        ],
        warn: "GHO is overcollateralized by crypto assets, not by bank deposits. In a severe market drop, liquidations and bad debt can pressure the peg, and the borrow rate and GSM parameters are governance decisions that can change."
      }
    ],
    faq: [
      {
        q: "How is Aave's GHO backed?",
        a: "GHO is overcollateralized by the crypto assets that borrowers supply to Aave as collateral to mint it. Liquidations protect the loans, and facilitators such as the Aave DAO can mint GHO against their own backing within governance caps."
      },
      {
        q: "How do I mint GHO?",
        a: "Supply collateral on Aave and borrow GHO against it, up to the collateral's loan-to-value. The GHO debt accrues interest at a governance-set rate; it is repaid like any other Aave debt."
      },
      {
        q: "How does GHO keep its $1 peg?",
        a: "Borrowers repay GHO debt when it is cheap, the GHO Stability Module provides a par swap against approved assets, and the governance-set borrow rate adjusts supply and demand. The GSM and rate policy are the main levers."
      },
      {
        q: "What is the GHO Stability Module?",
        a: "A module that lets users swap GHO for approved collateral or stablecoins at par (minus a fee) and back, giving the peg an arbitrage channel with capacity and risk parameters set by Aave governance."
      }
    ],
    links: [
      {
        h: "/qa/crypto-aave-health-factor-liquidation-threshold.html",
        t: "Aave health factor",
        d: "How Aave measures collateral against debt, including GHO."
      },
      {
        h: "/qa/crypto-stable-dai-peg-stability-module-psm.html",
        t: "DAI Peg Stability Module",
        d: "How another crypto-backed stablecoin uses a stability module."
      },
      {
        h: "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        t: "Types of stablecoins",
        d: "Where crypto-backed stablecoins like GHO fit among stablecoin designs."
      }
    ]
  },
  {
    slug: "crypto-stable-crvusd-llamma-soft-liquidation",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · crvUSD",
    question: "How does crvUSD's LLAMMA soft liquidation keep its peg?",
    shortQ: "LLAMMA (Lending-Liquidating AMM Algorithm) replaces the sudden liquidation of a vault with a gradual conversion: when the collateral price falls through the position's bands, the AMM converts part of the collateral into crvUSD step by step, and converts it back if the price recovers. That avoids forcing the borrower to sell everything at the bottom, while the crvUSD peg itself is supported by pegkeepers and the borrow rate, and the stablecoin is backed by overcollateralized crypto loans.",
    title: "crvUSD LLAMMA Soft Liquidation Explained | AutoCat",
    desc: "crvUSD's LLAMMA converts collateral to crvUSD gradually as prices fall instead of a sudden liquidation. How soft liquidation works and how the peg is defended.",
    keywords: "crvusd llamma, curve crvusd soft liquidation, crvusd how it works, llamma bands, crvusd pegkeepers, curve stablecoin explained, crvusd collateral",
    lede: "Curve's crvUSD introduced a different answer to crypto liquidity: instead of liquidating a vault in one hit when its collateral falls below a threshold, LLAMMA spreads the liquidation across price bands. The position's collateral is progressively swapped into crvUSD as the price drops through the bands, and swapped back if the price recovers. It is called soft liquidation, and it is the core of how crvUSD is issued and defended.",
    short: [
      {
        b: "Soft liquidation happens in bands.",
        t: "Each crvUSD loan has a collateral range divided into bands; as the collateral price falls, LLAMMA converts the collateral in the bands it passes into crvUSD, gradually reducing the loan's exposure instead of closing it at once."
      },
      {
        b: "Recovery converts it back.",
        t: "If the price recovers, the AMM converts crvUSD back into collateral as it passes the bands upward, so a borrower whose position was not fully liquidated can regain their collateral."
      },
      {
        b: "The peg is defended separately.",
        t: "crvUSD is backed by overcollateralized crypto loans; pegkeepers hold crvUSD and other stablecoins to buy crvUSD when it trades low and sell when it trades high, and the borrow rate adjusts with the peg."
      }
    ],
    blocks: [
      {
        h: "How LLAMMA works in a loan",
        p: [
          "A borrower deposits crypto collateral (ETH, wstETH, WBTC, sfrxUSD and others depending on the market) and mints crvUSD against it up to a loan-to-value. The loan's collateral is placed in LLAMMA, an AMM with a range of price bands around the current price. If the collateral price falls, the AMM begins converting the collateral in the lower bands into crvUSD (repaying the loan's debt in effect), so the loan's collateralization stays healthier than a hard liquidation would allow and the borrower does not lose everything at the bottom.",
          "If the price keeps falling through all the bands, the position is fully converted and the borrower has lost the collateral that was converted (but the loan is repaid); if the price recovers before that, the AMM converts the crvUSD back into collateral as the price rises through the bands, making the collateral whole again. This 'soft liquidation' reduces the abrupt loss and the market impact of forced sales compared with a traditional lending market's liquidation auction."
        ],
        table: {
          head: [
            "Feature",
            "LLAMMA soft liquidation",
            "Traditional hard liquidation"
          ],
          rows: [
            [
              "Trigger",
              "Price moving through collateral bands",
              "Health factor below threshold"
            ],
            [
              "Action",
              "Gradual conversion of collateral to crvUSD and back",
              "Sudden sale of collateral to repay debt"
            ],
            [
              "Recovery",
              "Collateral converted back if price recovers",
              "Liquidation is final; borrower loses the collateral"
            ],
            [
              "Market impact",
              "Spread over price range",
              "Concentrated at the moment of liquidation"
            ],
            [
              "Fee",
              "AMM swap fees inside LLAMMA",
              "Liquidation penalty"
            ]
          ]
        }
      },
      {
        h: "How crvUSD keeps its peg",
        p: [
          "crvUSD is minted as a loan against crypto collateral, so its backing is overcollateralized crypto positions. To keep the market price near $1, Curve uses pegkeepers — automated contracts funded by the DAO that hold crvUSD and other stablecoins and buy crvUSD when it trades below $1 and sell it when it trades above. The borrow rate (monetary policy) is also adjusted based on the peg: higher rates encourage repayment and discourage new borrowing when crvUSD is weak.",
          "The peg can still wobble in stress: if crypto collateral falls sharply, soft liquidations convert collateral into crvUSD (which can add sell pressure on crvUSD as users exit), and if confidence in the collateral falls the price can dip. crvUSD is not a fiat-backed stablecoin; its stability rests on the collateral system, the monetary policy and the pegkeepers' capacity."
        ],
        code: {
          lines: [
            "# crvUSD loan with LLAMMA (conceptual):",
            "#   collateral in bands around price",
            "#   price falls -> bands convert collateral -> crvUSD (soft liquidation)",
            "#   price rises -> bands convert crvUSD -> collateral (recovery)",
            "#",
            "# peg defence:",
            "#   pegkeepers buy crvUSD below $1 / sell above $1",
            "#   borrow rate rises when crvUSD is weak (encourages repayment)"
          ]
        }
      },
      {
        h: "What borrowers and holders should know",
        p: [
          "For a borrower, soft liquidation is less abrupt than a hard liquidation but not free: the AMM charges fees as it converts, and if the price falls through all bands the position is effectively closed and the collateral gone. Borrowing near the maximum loan-to-value leaves fewer bands before full conversion. Check the number of bands and the health of the position when you borrow.",
          "For a holder, crvUSD is a crypto-backed stablecoin with the risks of collateral, smart contracts and peg defence capacity. Its yield comes from lending markets and Curve pools, and its peg depends on the incentive mechanisms that work in normal conditions but can be tested in a severe crypto drawdown. Treat it as a crypto-native stablecoin, not a risk-free dollar."
        ],
        ul: [
          "<b>Soft liquidation is gradual.</b> Collateral converts to crvUSD band by band.",
          "<b>Recovery is possible.</b> If price rises, the AMM converts back to collateral.",
          "<b>Pegkeepers defend the price.</b> They buy below $1 and sell above.",
          "<b>It is crypto-backed.</b> Collateral crashes and peg stress remain real risks."
        ],
        warn: "Soft liquidation reduces the shock of a liquidation but not the risk: if the price falls through all the collateral bands, the position is fully converted and the collateral lost. Borrow well below the maximum loan-to-value and monitor the position in volatile markets."
      }
    ],
    faq: [
      {
        q: "What is LLAMMA in crvUSD?",
        a: "LLAMMA is Curve's Lending-Liquidating AMM Algorithm. It holds a crvUSD borrower's collateral in price bands and converts collateral into crvUSD gradually as the price falls, converting back if the price recovers — soft liquidation instead of a sudden hard liquidation."
      },
      {
        q: "How is crvUSD backed?",
        a: "By overcollateralized crypto loans: borrowers lock ETH, wstETH, WBTC and other collateral to mint crvUSD. Its backing is the collateral in LLAMMA and the lending markets, not bank deposits."
      },
      {
        q: "How does crvUSD keep its peg?",
        a: "Pegkeepers buy crvUSD when it trades below $1 and sell when it trades above, and the borrow rate (monetary policy) is adjusted with the peg to encourage repayment or borrowing. The system is tested in sharp crypto drawdowns."
      },
      {
        q: "Can a soft-liquidated position recover?",
        a: "Yes, up to a point: if the collateral price rises back through the bands, LLAMMA converts crvUSD back into collateral. If the price falls through all the bands, the loan is fully converted and the collateral is gone."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-peg-arbitrage-how-it-works.html",
        t: "How peg arbitrage works",
        d: "How redemption and arbitrage channels hold a peg in general."
      },
      {
        h: "/qa/crypto-curve-3pool-imbalance-slippage.html",
        t: "Curve 3pool imbalance",
        d: "How Curve stable pools behave when a stablecoin depegs."
      },
      {
        h: "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        t: "Types of stablecoins",
        d: "How crypto-backed designs like crvUSD compare with other stablecoins."
      }
    ]
  },
  {
    slug: "crypto-stable-busd-wind-down-convert",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · BUSD",
    question: "What happened to BUSD, and what should holders do with leftover BUSD?",
    shortQ: "In February 2023 the New York Department of Financial Services ordered Paxos to stop issuing new BUSD, and Paxos has continued to redeem existing BUSD 1:1 for US dollars. Binance wound down BUSD support, delisted BUSD pairs and converted balances to FDUSD (and other stablecoins depending on the product). Holders should redeem BUSD through Paxos or check whether their exchange still supports conversion.",
    title: "BUSD Wind-Down: What Holders Should Do | AutoCat",
    desc: "BUSD stopped being minted in February 2023 after the NYDFS ordered Paxos to stop. Paxos redeems BUSD 1:1; Binance wound down BUSD and converted balances to FDUSD.",
    keywords: "busd what happened, busd wind down, busd convert fdusd, paxos busd redeem, busd delisted binance, busd still redeemable, busd 1:1 paxos",
    lede: "BUSD was once one of the largest dollar stablecoins, issued by Paxos and branded by Binance. In February 2023 the New York Department of Financial Services directed Paxos to stop minting new BUSD, and Binance announced it would wind down BUSD. The token still exists and Paxos still redeems it at $1, but it is no longer minted, no longer supported on most Binance products, and its role was taken over by FDUSD and others.",
    short: [
      {
        b: "Paxos stopped minting BUSD in 2023.",
        t: "The NYDFS directed Paxos to cease issuing new BUSD in February 2023 and to maintain redemption for existing tokens; Paxos has continued to redeem BUSD 1:1 for US dollars."
      },
      {
        b: "Binance wound down BUSD.",
        t: "Binance delisted BUSD spot pairs and auto-converted users' BUSD balances to FDUSD (or USDC/USDT depending on the product), ending BUSD's role as its main stablecoin."
      },
      {
        b: "Leftover BUSD can still be redeemed.",
        t: "Paxos redemption remains the route for BUSD holders, subject to its customer terms and minimums; exchange support varies, so check whether your exchange still accepts BUSD deposits or conversions."
      }
    ],
    blocks: [
      {
        h: "The timeline of the wind-down",
        p: [
          "BUSD was issued by Paxos Trust under its New York charter and branded by Binance. In February 2023 the NYDFS ordered Paxos to stop minting new BUSD and gave it a deadline, while directing it to continue redeeming existing tokens. Paxos confirmed it would maintain 1:1 redemption and the reserves backing BUSD.",
          "Binance then announced it would wind down BUSD, delisted many BUSD trading pairs, and over 2023–2024 auto-converted users' BUSD balances to FDUSD or other stablecoins for various products. BUSD's market supply fell sharply from its peak, and most trading activity moved to FDUSD, USDC and USDT. The token is no longer minted, so its supply can only decline."
        ],
        table: {
          head: [
            "Date / event",
            "What happened",
            "Effect on holders"
          ],
          rows: [
            [
              "Feb 2023",
              "NYDFS directs Paxos to stop minting BUSD",
              "New BUSD no longer issued"
            ],
            [
              "Feb–2023",
              "Paxos confirms 1:1 redemption continues",
              "Existing BUSD remains redeemable"
            ],
            [
              "2023–2024",
              "Binance delists BUSD pairs and auto-converts balances",
              "Binance users moved to FDUSD / USDC / USDT"
            ],
            [
              "After wind-down",
              "BUSD supply declines; only burned/redeemed",
              "Remaining holders should redeem via Paxos or supported exchange"
            ]
          ]
        }
      },
      {
        h: "What to do with leftover BUSD",
        p: [
          "If you hold BUSD on an exchange that still lists it, check for a conversion option or withdraw to a wallet and redeem through Paxos. Paxos redemption requires an account with its customer process, and there may be minimum amounts and fees; the exact terms are on Paxos's BUSD page. Do not send BUSD to an exchange that has already delisted it — the deposit may be unrecoverable.",
          "If you hold BUSD in a self-custody wallet, the safest route is Paxos's official redemption process. Ignore anyone offering to buy BUSD at par or above through a direct message; once a token is deprecated, scammers use it as bait. Confirm all addresses and procedures from Paxos's official website, not from search ads."
        ],
        code: {
          lines: [
            "# BUSD holder steps:",
            "#   1. check your venue: does it still support BUSD or conversion?",
            "#   2. if not, redeem via Paxos official customer process (1:1)",
            "#      - require account/KYC, check minimums and fees",
            "#   3. do not deposit BUSD to exchanges that delisted it",
            "#   4. ignore DMs offering 'better than par' BUSD buys"
          ]
        }
      },
      {
        h: "Lessons from the BUSD episode",
        p: [
          "BUSD showed that a regulated stablecoin can be forced to stop issuing by a regulator even without a failure in its reserves: the token's centralised issuer is subject to supervisory action. It also showed how quickly a large stablecoin's role can shift to another issuer when its main exchange backs a replacement, and how important it is to know what your issuer's regulatory position is.",
          "For a stablecoin holder today, the practical lesson is to watch regulatory news around issuers and exchanges, not just reserve reports. A token that stops being minted is not necessarily worthless — Paxos redemption kept BUSD at par — but its liquidity and exchange support shrink, and holding it becomes a matter of following the issuer's redemption process before the consumer protections and support change."
        ],
        ul: [
          "<b>No new BUSD since 2023.</b> The NYDFS ordered Paxos to stop minting.",
          "<b>Redemption still at $1.</b> Paxos continues to redeem existing BUSD.",
          "<b>Binance moved to FDUSD.</b> Check current exchange support before depositing.",
          "<b>Regulation matters.</b> A regulator can stop issuance even with intact reserves."
        ],
        warn: "Do not deposit BUSD to exchanges that no longer support it, and ignore unsolicited offers to buy BUSD at a premium. Redeem through Paxos's official process only."
      }
    ],
    faq: [
      {
        q: "What happened to BUSD?",
        a: "In February 2023 the New York Department of Financial Services directed Paxos to stop minting new BUSD. Binance wound down BUSD, delisted pairs and converted balances to FDUSD and other stablecoins. Paxos continues to redeem existing BUSD 1:1."
      },
      {
        q: "Can I still redeem BUSD?",
        a: "Yes, through Paxos's official redemption process, subject to its account, KYC, minimum and fee terms. Some exchanges may also still support conversion; check before depositing."
      },
      {
        q: "What did Binance convert BUSD to?",
        a: "Binance auto-converted users' BUSD balances to FDUSD for many products, and to other stablecoins such as USDC or USDT depending on the product, as it wound down BUSD support."
      },
      {
        q: "Is BUSD still safe to hold?",
        a: "Paxos continues to redeem BUSD at $1, but the token is no longer minted, liquidity has diminished and exchange support is limited. Holders should redeem through Paxos rather than leave BUSD on unsupported venues."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-fdusd-first-digital-backing.html",
        t: "FDUSD backing",
        d: "The stablecoin that largely replaced BUSD on Binance."
      },
      {
        h: "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        t: "USDC vs USDT",
        d: "How the remaining major stablecoins compare."
      },
      {
        h: "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        t: "Types of stablecoins",
        d: "How fiat-backed designs depend on their issuer and regulator."
      }
    ]
  },
  {
    slug: "crypto-stable-oracle-hardcoded-1-dollar-risk",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Oracles",
    question: "Why can a stablecoin depeg cause liquidations and bad debt in DeFi protocols?",
    shortQ: "Many DeFi protocols hardcode stablecoins at $1 or rely on lagging price feeds. When a stablecoin trades below $1, borrowers can use the overvalued coin as collateral to borrow more than it is worth, or buy the cheap coin to repay $1-valued debt, leaving bad debt; once a market-driven oracle reflects the depeg, positions collateralised by the coin are liquidated — and if the liquidation cannot cover the debt, the protocol absorbs the shortfall.",
    title: "Depeg Liquidations and Bad Debt in DeFi | AutoCat",
    desc: "Hardcoded $1 oracles and lagging price feeds let a depegged stablecoin cause bad debt and liquidations. How protocols value stablecoins and what goes wrong.",
    keywords: "stablecoin depeg defi bad debt, hardcoded $1 oracle, stablecoin liquidation defi, depeg oracle lag, lending protocol bad debt stablecoin, price feed stablecoin depeg",
    lede: "DeFi protocols treat stablecoins as $1 because that is what they are designed to be. That assumption becomes dangerous when a stablecoin depegs. A protocol that values USDC or USDT at exactly $1 while the market price is $0.90 lets borrowers take out more debt than the collateral is worth, or repay dollar-denominated debt with 90-cent coins. When the oracle finally follows the market, positions collateralised by the depegged coin are liquidated, and if the collateral cannot cover the debt, the protocol carries bad debt.",
    short: [
      {
        b: "Hardcoded $1 creates a mispricing.",
        t: "If a protocol values a stablecoin at $1 while it trades at $0.90, borrowers can deposit it as collateral and borrow assets worth more than the collateral's real value, or repay debt at a discount — extracting value from the protocol."
      },
      {
        b: "Lagging oracles cause liquidations.",
        t: "When a price feed updates to reflect the depeg, positions collateralised by the depegged coin suddenly lose value and can be liquidated; if the market is dislocated, the sale may not cover the debt."
      },
      {
        b: "Bad debt lands on the protocol.",
        t: "A liquidation that leaves unpaid debt becomes bad debt, absorbed by the protocol's reserves, insurance module or lenders — as seen with several lending markets during the 2022–2023 stablecoin stress events."
      }
    ],
    blocks: [
      {
        h: "How protocols price stablecoins",
        p: [
          "Some DeFi protocols hardcode stablecoin prices at $1 in their contracts — a deliberate choice for speed and simplicity, and fine while the peg holds. Others use a price oracle: Chainlink feeds for a specific stablecoin pair, a Curve pool's implied price, or a governance-managed price. An oracle that reads market prices will follow a depeg, but it can lag, and an oracle that hardcodes $1 will not move at all.",
          "The risk depends on the design. A protocol that accepts a depegged stablecoin as collateral at $1 while the market price is lower can be drained by borrowers: deposit $0.90 stablecoin valued at $1, borrow $0.80 of another asset, and walk away when the stablecoin falls further. A protocol that lends the depegged stablecoin can see borrowers repay with cheap coins, leaving the protocol holding the loss. A protocol that has a market-driven oracle will liquidate positions backed by the depegged coin, but if the coin makes up most of the collateral and the market is illiquid, the liquidation can leave uncovered debt."
        ],
        table: {
          head: [
            "Protocol design",
            "Effect of a stablecoin depeg",
            "Risk"
          ],
          rows: [
            [
              "Hardcoded $1",
              "Coin stays valued at $1 regardless of market price",
              "Borrow against overvalued collateral; repay debt cheaply"
            ],
            [
              "Market price oracle",
              "Collateral value follows the market down; liquidations trigger",
              "Liquidation and bad debt if the market is dislocated"
            ],
            [
              "Curve pool / LP price",
              "Pool imbalance reflects the depeg gradually",
              "Slippage and pool imbalance; slow adjustment"
            ],
            [
              "Governance-set price",
              "Team can freeze or reprice the asset",
              "Policy risk, slow response, governance attack"
            ]
          ]
        }
      },
      {
        h: "A worked example of the bad-debt pathway",
        p: [
          "Suppose a lending market accepts USDC as collateral at a hardcoded $1 with an 80% loan-to-value and USDC trades at $0.90. A borrower deposits 1,000,000 USDC (worth $900,000) and borrows $800,000 of ETH. If USDC stays at $0.90, the loan is undercollateralized by $100,000 in real terms; if the borrower defaults, the protocol holds 1,000,000 USDC worth $900,000 against an $800,000 debt — a loss once liquidation and slippage are included, and worse if the price falls further. In the opposite direction, a borrower owing USDC debt can buy USDC at $0.90 and repay $1 of debt per $0.90 spent.",
          "With a market-driven oracle, the same deposit would be valued at $900,000 from the start, limiting the borrow to $720,000. If the oracle updates only after the depeg, positions that were fine at $1 become undercollateralized and are liquidated; liquidators buy the collateral at a discount, and if the market for the depegged stablecoin is thin, the sale may realize less than the debt, leaving bad debt that the protocol's reserves must cover."
        ],
        code: {
          lines: [
            "# hardcoded $1 (example):",
            "#   collateral 1,000,000 USDC valued at $1.00 -> $1,000,000",
            "#   80% LTV -> borrow $800,000 worth of ETH",
            "#   USDC market price falls to $0.90 -> real collateral $900,000",
            "#   -> loan undercollateralized by $100,000 in real terms",
            "",
            "# market oracle:",
            "#   collateral value follows price -> borrow limit falls to $720,000",
            "#   positions become liquidatable; bad debt if sale < debt"
          ]
        }
      },
      {
        h: "What protocols and users should watch",
        p: [
          "Protocols reduce the risk by using market-responsive oracles with sanity checks, capping the share of a stablecoin as collateral, pausing borrowing or liquidations during a depeg, raising liquidation incentives and holding reserves for bad debt. Some protocols introduced governance-controlled 'emergency' modes during the USDC depeg in March 2023 to stop the drain while the price was dislocated.",
          "For a user, the lesson is to check how a protocol treats stablecoins before depositing: does it hardcode $1, or follow the market? In a depeg, avoid borrowing against a depegged stablecoin at face value and avoid repaying debt in a cheap depegged coin in ways that extract value from the protocol — those actions can be clawed back or flagged. Hold your own stablecoin risk in self-custody and diversify across issuers."
        ],
        ul: [
          "<b>Hardcoded $1 is a mispricing.</b> Borrowers can exploit the gap or repay debt cheaply.",
          "<b>Market oracles cause liquidations.</b> The depegged collateral loses value suddenly.",
          "<b>Bad debt is the leftover.</b> A dislocated liquidation can leave the protocol short.",
          "<b>Check the oracle design.</b> Ask how a protocol prices stablecoins before using it."
        ],
        warn: "During a stablecoin depeg, DeFi protocols can pause, reprice or liquidate positions quickly. Borrowing against a depegged stablecoin at face value or paying debt with a discounted coin can be reversed or flagged as an exploit."
      }
    ],
    faq: [
      {
        q: "Why does a stablecoin depeg cause bad debt in DeFi?",
        a: "If a protocol values the depegged coin at $1 while it trades lower, borrowers can borrow more than the collateral is worth or repay debt cheaply. When liquidations happen in a dislocated market, the sale may not cover the debt, leaving bad debt for the protocol."
      },
      {
        q: "What is a hardcoded $1 oracle?",
        a: "A protocol that assumes a stablecoin always equals $1 instead of reading a market price. It is simple and fine while the peg holds but creates a mispricing during a depeg."
      },
      {
        q: "What can protocols do to prevent depeg bad debt?",
        a: "Use market-responsive oracles with sanity checks, cap a stablecoin's share as collateral, raise liquidation incentives, hold reserves, and pause borrowing or liquidations during a depeg as an emergency measure."
      },
      {
        q: "What should I do during a stablecoin depeg?",
        a: "Avoid borrowing against the depegged coin at face value or repaying debt with a discounted coin in ways that extract value. Check how your protocol prices the coin, keep stablecoin risk diversified, and monitor the protocol's announcements."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-peg-arbitrage-how-it-works.html",
        t: "How peg arbitrage works",
        d: "Why a depeg can persist when the exit is slow or doubted."
      },
      {
        h: "/qa/crypto-stable-usdc-depeg-svb-cause.html",
        t: "USDC's March 2023 depeg",
        d: "How a stablecoin depeg unfolded and recovered."
      },
      {
        h: "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        t: "Stablecoin depeg on Curve",
        d: "How stable swap pools become unbalanced when a coin depegs."
      }
    ]
  },
  {
    slug: "crypto-stable-issuer-bankruptcy-redemption-rights",
    group: "crypto",
    date: "2026-12-21",
    tag: "Stablecoin · Risk",
    question: "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
    shortQ: "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution, whether reserves are held in segregated accounts for token holders (which may give a stronger claim) or are part of the issuer's general estate, and which regulator supervises it. Fiat-backed issuers argue reserves back the tokens 1:1 and point to segregated custody or trust charters; still, recovery can take time and may not be exactly $1, and the token itself can depeg long before any legal resolution.",
    title: "Stablecoin Issuer Insolvency: Redemption Rights | AutoCat",
    desc: "If a stablecoin issuer fails, holders' claims depend on legal structure, segregation and regulator. What redemption rights exist and why a depeg comes first.",
    keywords: "stablecoin issuer bankruptcy, usdc tether insolvency, stablecoin redemption rights, what if circle goes bankrupt, stablecoin segregated reserves, stablecoin legal claim",
    lede: "A fiat-backed stablecoin is a promise from a company to redeem your token for a dollar from its reserves. If the company fails, the promise becomes a legal claim. Whether that claim is strong depends on how the reserves are held and who regulates the issuer: a trust charter or segregated accounts may keep reserves out of the bankruptcy estate, while unsegregated assets leave holders as ordinary creditors. The market usually prices this risk first — the token depegs as soon as solvency is doubted.",
    short: [
      {
        b: "It is a claim on the issuer.",
        t: "Holding USDC or USDT means relying on the issuer to redeem at $1 from its reserves; if the issuer becomes insolvent, the token converts into a legal claim against its assets."
      },
      {
        b: "Segregation and regulation shape the claim.",
        t: "Reserves held in segregated accounts or a trust for token holders can be outside the issuer's general estate, giving holders a stronger position; unsegregated reserves leave them competing with other creditors."
      },
      {
        b: "The depeg comes before the lawsuit.",
        t: "Before any court ruling, the market prices a solvency doubt straight into the token price and redemption queues form; holders who need out quickly may exit below $1."
      }
    ],
    blocks: [
      {
        h: "The legal structure behind major stablecoins",
        p: [
          "Different issuers have different structures. Paxos runs PYUSD (and previously BUSD) through a national trust bank charter, which brings trust powers and regulatory oversight; Circle holds USDC reserves with custodians and in the Circle Reserve Fund and publishes monthly attestations; Tether holds USDT reserves in its own structure without a US bank charter and publishes quarterly attestations. Each issuer's terms describe who has a claim on the reserves and how redemption works.",
          "In a failure, the key questions are whether the reserves are held in segregated accounts for the benefit of token holders (which may survive bankruptcy as trust assets), or are part of the company's own assets (which would be distributed to all creditors). Regulators such as the OCC, NYDFS, state banking regulators or foreign supervisors may also take action in a resolution. This is legal territory where the outcome can differ by jurisdiction and by the specific agreements in the issuer's terms."
        ],
        table: {
          head: [
            "Structure",
            "Example",
            "Effect on holder claim"
          ],
          rows: [
            [
              "National trust bank",
              "Paxos (PYUSD; formerly BUSD)",
              "Trust powers and OCC supervision; reserves held in trust"
            ],
            [
              "Segregated custodial reserves",
              "Circle (USDC) with custodians and the Circle Reserve Fund",
              "Reserves held for backing; legal claim described in terms"
            ],
            [
              "Offshore issuer, own structure",
              "Tether (USDT)",
              "Claim under the issuer's terms and jurisdiction"
            ],
            [
              "Bank failure of a custodian",
              "SVB with USDC (2023)",
              "Reserve slice frozen; resolved by deposit guarantee in that case"
            ],
            [
              "Market depeg under doubt",
              "Any issuer under solvency doubt",
              "Price falls and redemption queues form before any legal process"
            ]
          ]
        }
      },
      {
        h: "Why the market moves before the lawyers",
        p: [
          "If investors doubt an issuer's solvency, they sell or redeem immediately. Holders who cannot redeem directly sell on exchanges, pushing the price below $1; redemptions queue; and counterparties may refuse the token. The legal claim may ultimately pay par, but the path there can take months or years, and the token's value in the interim depends on the market's estimate of recovery.",
          "The USDC SVB episode is a smaller-scale illustration: the doubt was about a slice of reserves, and the market priced a partial loss (temporarily as low as about $0.87) until the deposit guarantee resolved it. A full issuer failure would be worse: redemptions would be governed by insolvency law, and recovery would depend on the reserves being there and the holder's legal priority."
        ],
        code: {
          lines: [
            "# questions to ask about a stablecoin issuer:",
            "#   1. Who issues it and what is the legal entity / charter?",
            "#   2. Where are reserves held, in whose name, segregated?",
            "#   3. What do the terms say about redemption and claims?",
            "#   4. Which regulator supervises the issuer?",
            "#   5. What happens to segregated reserves in insolvency?",
            "#",
            "# market behaviour: doubt -> selling / redemption queue -> depeg",
            "#                 before any legal resolution"
          ]
        }
      },
      {
        h: "How to reduce the risk",
        p: [
          "Diversify across issuers rather than holding one stablecoin for everything, and keep stablecoins in self-custody wallets so exchange insolvency is a separate risk from issuer insolvency. Read the issuer's terms on reserves and redemption rights, and check its reserve reports for the quality and custody of the backing. For business balances, consider a regulated trust-chartered issuer or a mix of fiat-backed and crypto-backed stablecoins.",
          "Remember that no stablecoin is a bank deposit insured by a government program (unless a specific jurisdiction creates one). The value of the token depends on the issuer's promise and reserves; the legal claim may protect you in a failure, but the timing and amount are uncertain, and the market price will move first."
        ],
        ul: [
          "<b>Stablecoins are issuer promises.</b> Not insured deposits.",
          "<b>Segregation and charter matter.</b> Trust assets or segregated reserves strengthen the claim.",
          "<b>The market prices doubt first.</b> A depeg and redemption queue come before any legal resolution.",
          "<b>Diversify and self-custody.</b> Separate issuer, exchange and market risk."
        ],
        warn: "In an issuer failure, the legal recovery can take a long time and may be less than $1, and the token's market price can fall sharply immediately. Do not hold all your stablecoin balance with one issuer, and read the issuer's terms on reserves and redemption."
      }
    ],
    faq: [
      {
        q: "What happens to USDC or USDT if the issuer goes bankrupt?",
        a: "Holders become claimants on the issuer's reserves, and the outcome depends on the legal structure: segregated reserves or a trust charter may give a stronger claim, while unsegregated reserves leave holders among the creditors. The market price usually depegs before any legal process concludes."
      },
      {
        q: "Are stablecoin reserves protected in bankruptcy?",
        a: "It depends on how the reserves are held. Assets held in segregated accounts or in trust for token holders may be outside the issuer's general estate; commingled assets would be part of the bankruptcy estate. The issuer's terms and the charter determine this."
      },
      {
        q: "Is USDC or USDT insured like a bank deposit?",
        a: "No. Neither is a government-insured bank deposit (unless a specific jurisdiction creates such a program). Their value rests on the issuer's reserve promise and the legal claim, not deposit insurance."
      },
      {
        q: "How can I reduce stablecoin issuer risk?",
        a: "Split balances across issuers, hold them in self-custody rather than on exchanges, read the issuer's terms and reserve reports, and consider regulated trust-chartered issuers or a mix with crypto-backed stablecoins."
      }
    ],
    links: [
      {
        h: "/qa/crypto-stable-usdc-depeg-svb-cause.html",
        t: "USDC's March 2023 depeg",
        d: "How reserve doubt moved the market before any legal process."
      },
      {
        h: "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        t: "Attestation vs audit",
        d: "What reserve reports do and do not prove about solvency."
      },
      {
        h: "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        t: "Circle's freeze power",
        d: "Another issuer power that affects token holders."
      }
    ]
  }

];
