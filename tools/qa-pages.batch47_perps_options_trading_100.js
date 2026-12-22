#!/usr/bin/env node
/* =====================================================================
   Batch 47 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000 for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch39/batch40.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-hyperliquid-order-types-ioc-gtc-alo",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "What order types (IOC, GTC, ALO) does Hyperliquid support?",
    "shortQ": "Hyperliquid's limit orders take a time-in-force field: GTC (good-til-cancelled, rests on the book), IOC (immediate-or-cancel, fills what it can and cancels the rest) and ALO (add-liquidity-only, a post-only order that is rejected or cancelled if it would cross the book). Market orders are sent as IOC limit orders with a crossing price. Trigger orders (TP/SL) add triggerPx and an isMarket flag; TWAP orders execute in slices.",
    "title": "Hyperliquid Order Types: GTC, IOC and ALO (Post-Only) | AutoCat",
    "desc": "Hyperliquid's limit orders take a time-in-force field: GTC (good-til-cancelled, rests on the book), IOC (immediate-or-cancel, fills what it can and cancels the rest) and ALO (add-liquidity-only, a…",
    "keywords": "crypto hyperliquid order types ioc, perps · hyperliquid, what order types (ioc, gtc, alo) does hyperliquid support",
    "lede": "Hyperliquid is an on-chain order book; each order has a limit price, size, time-in-force and optional trigger/TP/SL fields, and matching is done by the exchange engine.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hyperliquid's limit orders take a time-in-force field: GTC (good-til-cancelled, rests on the book), IOC (immediate-or-cancel, fills what it can and cancels the rest) and ALO (add-liquidity-only, a post-only order that is rejected or cancelled if it would cross the book)."
      },
      {
        "b": "Most common cause.",
        "t": "An ALO order crosses the book and gets cancelled (post-only rejected)."
      },
      {
        "b": "The fix.",
        "t": "Use ALO for maker orders to earn fees/rebates."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Hyperliquid is an on-chain order book; each order has a limit price, size, time-in-force and optional trigger/TP/SL fields, and matching is done by the exchange engine."
        ],
        "code": {
          "lines": [
            "// order fields",
            "order: { asset, isBuy, limitPx, sz, orderType: { limit: { tif: 'Gtc'|'Ioc'|'Alo' } } }",
            "trigger: { isMarket, triggerPx, tpsl: 'tp'|'sl' }",
            "// TWAP order type: twap: { duration }"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An ALO order crosses the book and gets cancelled (post-only rejected).",
          "A market order is sent as a GTC limit and rests unfilled.",
          "IOC with a non-crossing price cancels immediately with no fill."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use ALO for maker orders to earn fees/rebates.",
          "Use IOC for immediate execution with a slippage price.",
          "Set trigger orders for TP/SL separately from entry limit orders."
        ]
      }
    ],
    "faq": [
      {
        "q": "What order types (IOC, GTC, ALO) does Hyperliquid support?",
        "a": "Hyperliquid's limit orders take a time-in-force field: GTC (good-til-cancelled, rests on the book), IOC (immediate-or-cancel, fills what it can and cancels the rest) and ALO (add-liquidity-only, a post-only order that is rejected or cancelled if it would cross the book). Market orders are sent as IOC limit orders with a crossing price. Trigger orders (TP/SL) add triggerPx and an isMarket flag; TWAP orders execute in slices."
      },
      {
        "q": "What happens to an ALO order that would take liquidity?",
        "a": "ALO (add-liquidity-only) orders are cancelled instead of crossing, so they never pay taker fees."
      },
      {
        "q": "Does Hyperliquid have stop-market orders?",
        "a": "Yes. Stop-market orders are submitted as trigger orders with a triggerPx and isMarket set to true, so they execute at market once triggered."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-hyperliquid-orderbook-onchain-vs-amm.html",
        "t": "Is Hyperliquid's order book on-chain, and how does it differ from an AMM perp?",
        "d": "Yes: Hyperliquid's HyperCore runs fully on-chain perpetual and spot order books with price-time priority, margin checks in the…"
      },
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-tpsl-trigger-orders",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How do take-profit and stop-loss trigger orders work on Hyperliquid?",
    "shortQ": "A TP/SL order on Hyperliquid is a trigger order: it sits off the book until the mark price crosses triggerPx, then it is submitted as a market order (isMarket=true) or as a limit order at its limitPx. You attach it to a position (grouping with the entry in some UIs) and set reduce-only so it only closes the position. If the trigger price is on the wrong side of the current price (e.g. a stop for a long above the market), the order is rejected or triggered immediately.",
    "title": "Hyperliquid TP/SL: Trigger Price, isMarket and Reduce-Only | AutoCat",
    "desc": "A TP/SL order on Hyperliquid is a trigger order: it sits off the book until the mark price crosses triggerPx, then it is submitted as a market order (isMarket=true) or as a limit order at its limitPx.",
    "keywords": "crypto hyperliquid tpsl trigger orders, perps · hyperliquid, how do take-profit and stop-loss trigger orders work on hyperliquid",
    "lede": "Trigger orders are conditional orders watched by the exchange; when mark price crosses the trigger, the order becomes an active order with the specified type.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A TP/SL order on Hyperliquid is a trigger order: it sits off the book until the mark price crosses triggerPx, then it is submitted as a market order (isMarket=true) or as a limit order at its limitPx."
      },
      {
        "b": "Most common cause.",
        "t": "The stop is placed on the wrong side of price and triggers immediately."
      },
      {
        "b": "The fix.",
        "t": "Place stops on the correct side of the current mark price."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Trigger orders are conditional orders watched by the exchange; when mark price crosses the trigger, the order becomes an active order with the specified type."
        ],
        "code": {
          "lines": [
            "trigger = { isMarket: true, triggerPx: 65000, tpsl: 'sl' }",
            "// reduce-only order to close the position",
            "// triggers on mark price crossing"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The stop is placed on the wrong side of price and triggers immediately.",
          "A limit trigger sets a limit price that can't fill in a fast move and the position stays open.",
          "A stop is placed without reduce-only and could open a new opposite position."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Place stops on the correct side of the current mark price.",
          "Use market triggers for risk stops; limit triggers may not fill in a crash.",
          "Verify reduce-only is set so the order closes rather than flips the position."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do take-profit and stop-loss trigger orders work on Hyperliquid?",
        "a": "A TP/SL order on Hyperliquid is a trigger order: it sits off the book until the mark price crosses triggerPx, then it is submitted as a market order (isMarket=true) or as a limit order at its limitPx. You attach it to a position (grouping with the entry in some UIs) and set reduce-only so it only closes the position. If the trigger price is on the wrong side of the current price (e.g. a stop for a long above the market), the order is rejected or triggered immediately."
      },
      {
        "q": "What price triggers TP/SL on Hyperliquid?",
        "a": "The mark price, not the last traded price, is used for triggers."
      },
      {
        "q": "Do trigger orders reserve margin?",
        "a": "They are reduce-only conditional orders; they don't add margin when properly sized to close only."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      },
      {
        "h": "/qa/crypto-cex-fee-tier-vip-maker-taker.html",
        "t": "What are maker and taker fees, and how does an exchange's VIP fee tier work?",
        "d": "A maker adds a limit order that rests in the book and pays a lower fee (sometimes a rebate); a taker fills against existing orders and pays…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-cloid-cancel-order",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How do I cancel a Hyperliquid order by client order ID (cloid)?",
    "shortQ": "When placing an order you can include a cloid (client order id, a 128-bit hex string like 0x...), which the exchange stores with the order. You can cancel by cloid (cancelByCloid action takes asset and cloid) or by oid (the exchange-assigned order id). cloids are useful for bots to track orders and cancel reliably even if the oid wasn't returned; the cloid must be unique per open order and formatted as a 16-byte hex value.",
    "title": "Hyperliquid cloid: Client Order ID for Cancel and Tracking | AutoCat",
    "desc": "When placing an order you can include a cloid (client order id, a 128-bit hex string like 0x...), which the exchange stores with the order.",
    "keywords": "crypto hyperliquid cloid cancel order, perps · hyperliquid, how do i cancel a hyperliquid order by client order id (cloid)",
    "lede": "Hyperliquid's cancel actions accept either the numeric oid or the client cloid; both refer to the same order on the book.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When placing an order you can include a cloid (client order id, a 128-bit hex string like 0x...), which the exchange stores with the order."
      },
      {
        "b": "Most common cause.",
        "t": "The cloid is entered as an arbitrary string; it must be a 0x-prefixed 16-byte hex value."
      },
      {
        "b": "The fix.",
        "t": "Generate a unique 128-bit hex cloid per order and store it with your strategy state."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Hyperliquid's cancel actions accept either the numeric oid or the client cloid; both refer to the same order on the book."
        ],
        "code": {
          "lines": [
            "// place with cloid",
            "order: { ..., cloid: '0x1234...' }",
            "// cancel",
            "action: { type: 'cancelByCloid', cancels: [{ asset, cloid }] }",
            "action: { type: 'cancel', cancels: [{ asset, oid }] }"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The cloid is entered as an arbitrary string; it must be a 0x-prefixed 16-byte hex value.",
          "The same cloid is reused for a new order while the old one is open and the request is rejected.",
          "Cancelling by oid after the order already filled returns nothing to cancel."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Generate a unique 128-bit hex cloid per order and store it with your strategy state.",
          "Use cancelByCloid in bots; check response for errors.",
          "Handle 'already filled/cancelled' gracefully."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I cancel a Hyperliquid order by client order ID (cloid)?",
        "a": "When placing an order you can include a cloid (client order id, a 128-bit hex string like 0x...), which the exchange stores with the order. You can cancel by cloid (cancelByCloid action takes asset and cloid) or by oid (the exchange-assigned order id). cloids are useful for bots to track orders and cancel reliably even if the oid wasn't returned; the cloid must be unique per open order and formatted as a 16-byte hex value."
      },
      {
        "q": "Is the cloid returned with the order?",
        "a": "Yes, the exchange maps the cloid to the order status; the openOrders query shows the cloid."
      },
      {
        "q": "Can I cancel all orders?",
        "a": "Hyperliquid supports a cancel-all action / bot loops over open orders."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-liquidation-mechanism.html",
        "t": "How does liquidation work on Hyperliquid?",
        "d": "Hyperliquid liquidates a position when account equity falls below maintenance margin — half of the initial margin at the asset's max…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-funding-rate-hourly-formula",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How is the hourly funding rate calculated on Hyperliquid?",
    "shortQ": "Hyperliquid charges funding every hour: the funding rate is based on the premium between the mark price and the oracle (index) price: premium = (mark − oracle)/oracle, and the hourly funding rate is roughly premium/8, bounded by a cap (about 4% per hour on the extremes). When the mark is above the oracle, longs pay shorts; below, shorts pay longs. The funding payment is rate × position notional each hour.",
    "title": "Hyperliquid Funding: Hourly premium / 8 With a Cap | AutoCat",
    "desc": "Hyperliquid charges funding every hour: the funding rate is based on the premium between the mark price and the oracle (index) price: premium = (mark − oracle)/oracle, and the hourly funding rate is…",
    "keywords": "crypto hyperliquid funding rate hourly, perps · hyperliquid, how is the hourly funding rate calculated on hyperliquid",
    "lede": "Funding ties the perp price to the oracle/index price; Hyperliquid's perp engine accrues funding hourly per position based on the premium.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hyperliquid charges funding every hour: the funding rate is based on the premium between the mark price and the oracle (index) price: premium = (mark − oracle)/oracle, and the hourly funding rate is roughly premium/8, bounded by a cap (about 4% per hour on the extremes)."
      },
      {
        "b": "Most common cause.",
        "t": "Funding is assumed every 8 hours like many CEXs; Hyperliquid is hourly."
      },
      {
        "b": "The fix.",
        "t": "Check the current funding rate and the funding history for the asset."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Funding ties the perp price to the oracle/index price; Hyperliquid's perp engine accrues funding hourly per position based on the premium."
        ],
        "code": {
          "lines": [
            "premium = (markPrice - oraclePrice) / oraclePrice",
            "hourlyFundingRate = clamp(premium / 8, -cap, +cap)",
            "payment = rate * positionValue (signed)",
            "",
            "// positive rate: longs pay shorts"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Funding is assumed every 8 hours like many CEXs; Hyperliquid is hourly.",
          "The formula is assumed to use the last traded price; it uses mark vs oracle.",
          "The cap is ignored and an extreme premium is expected to pay more."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the current funding rate and the funding history for the asset.",
          "Use hourly funding in carry calculations.",
          "Remember funding can flip sign when the perp trades at a discount."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the hourly funding rate calculated on Hyperliquid?",
        "a": "Hyperliquid charges funding every hour: the funding rate is based on the premium between the mark price and the oracle (index) price: premium = (mark − oracle)/oracle, and the hourly funding rate is roughly premium/8, bounded by a cap (about 4% per hour on the extremes). When the mark is above the oracle, longs pay shorts; below, shorts pay longs. The funding payment is rate × position notional each hour."
      },
      {
        "q": "Who receives funding on Hyperliquid?",
        "a": "Between longs and shorts peer-to-peer; the exchange doesn't pay funding itself."
      },
      {
        "q": "Can funding be negative?",
        "a": "Yes; when the perp trades below the oracle, shorts pay longs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-liquidation-mechanism.html",
        "t": "How does liquidation work on Hyperliquid?",
        "d": "Hyperliquid liquidates a position when account equity falls below maintenance margin — half of the initial margin at the asset's max…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-mark-price-vs-oracle-price",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "What is the difference between mark price and oracle price on Hyperliquid?",
    "shortQ": "The oracle price is an aggregate of validator-submitted market prices (median) updated frequently; the mark price is derived from the order book and the oracle (roughly a weighted combination of the best bid/ask and oracle) and is used for margin, funding and liquidations, as well as TP/SL triggers. The last traded price on the book can differ from both. Understanding which price is used matters for liquidation/trigger levels and funding calculations.",
    "title": "Hyperliquid Mark vs Oracle Price: Triggers, Liquidations, Funding | AutoCat",
    "desc": "The oracle price is an aggregate of validator-submitted market prices (median) updated frequently; the mark price is derived from the order book and the oracle (roughly a weighted combination of the…",
    "keywords": "crypto hyperliquid mark price vs, perps · hyperliquid, what is the difference between mark price and oracle price on hyperliquid",
    "lede": "Hyperliquid's engine computes the oracle price from validator reports and the mark price from the book; liquidations and funding reference the mark/oracle, not the last trade.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The oracle price is an aggregate of validator-submitted market prices (median) updated frequently; the mark price is derived from the order book and the oracle (roughly a weighted combination of the best bid/ask and oracle) and is used for margin, funding and liquidations, as well as TP/SL triggers."
      },
      {
        "b": "Most common cause.",
        "t": "The last traded price is used to set stop losses and they trigger late."
      },
      {
        "b": "The fix.",
        "t": "Look at mark price when placing stops and judging liquidation distance."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Hyperliquid's engine computes the oracle price from validator reports and the mark price from the book; liquidations and funding reference the mark/oracle, not the last trade."
        ],
        "code": {
          "lines": [
            "oracle: median of validator prices",
            "mark: combination of book mid and oracle",
            "last: last traded price",
            "",
            "// used: liquidations/triggers -> mark; funding -> mark vs oracle"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The last traded price is used to set stop losses and they trigger late.",
          "The oracle price is assumed to be the CEX index and used for liquidations; mark is used.",
          "Mark price is assumed to equal oracle exactly."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look at mark price when placing stops and judging liquidation distance.",
          "Use oracle for funding premium calculations.",
          "Check both on the trading UI and API."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between mark price and oracle price on Hyperliquid?",
        "a": "The oracle price is an aggregate of validator-submitted market prices (median) updated frequently; the mark price is derived from the order book and the oracle (roughly a weighted combination of the best bid/ask and oracle) and is used for margin, funding and liquidations, as well as TP/SL triggers. The last traded price on the book can differ from both. Understanding which price is used matters for liquidation/trigger levels and funding calculations."
      },
      {
        "q": "Which price is used for Hyperliquid liquidations?",
        "a": "The mark price is used to evaluate account value and liquidations, with the oracle influencing the mark."
      },
      {
        "q": "Why does my TP not trigger at the last trade?",
        "a": "Triggers compare the mark price, which can be slightly different from the last trade."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-hyperliquid-hlp-vault-how-it-works.html",
        "t": "What is the Hyperliquid HLP vault, and how does it earn or lose money?",
        "d": "HLP (Hyperliquidity Provider) is Hyperliquid's community-owned protocol vault: depositors supply USDC and the vault runs market-making…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        "t": "How does Hyperliquid calculate its hourly funding rate?",
        "d": "Hyperliquid computes an 8-hour-style funding rate from the average premium index — sampled every 5 seconds over the hour and measured…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-cross-margin-leverage-max",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "What is the maximum leverage on Hyperliquid and how does cross margin work?",
    "shortQ": "Hyperliquid accounts are cross-margin by default: all perp positions share the account's USDC collateral and PnL, and the account-level margin ratio determines liquidation risk. You can switch a position to isolated margin to cap its risk to a separate margin allocation. Maximum leverage is set per asset and tiered by position size (for example BTC/ETH up to around 40x for small positions, lower for altcoins and large sizes); increasing leverage reduces the initial margin requirement and brings the liquidation price closer.",
    "title": "Hyperliquid Leverage: Cross Margin Account, Isolated, Max x | AutoCat",
    "desc": "Hyperliquid accounts are cross-margin by default: all perp positions share the account's USDC collateral and PnL, and the account-level margin ratio determines liquidation risk.",
    "keywords": "crypto hyperliquid cross margin leverage, perps · hyperliquid, what is the maximum leverage on hyperliquid and how does cross margin work",
    "lede": "Initial margin = notional / leverage, maintenance margin = half of the initial margin at max leverage; liquidation occurs when account value falls below maintenance margin.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hyperliquid accounts are cross-margin by default: all perp positions share the account's USDC collateral and PnL, and the account-level margin ratio determines liquidation risk."
      },
      {
        "b": "Most common cause.",
        "t": "Leverage is assumed fixed; it is tiered and lower for large positions."
      },
      {
        "b": "The fix.",
        "t": "Check the asset's max leverage tier for your size before sizing a position."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Initial margin = notional / leverage, maintenance margin = half of the initial margin at max leverage; liquidation occurs when account value falls below maintenance margin."
        ],
        "code": {
          "lines": [
            "// cross margin: all positions share USDC collateral",
            "// isolated: position has its own margin",
            "maxLeverage per asset & position tier",
            "liq distance shrinks as leverage rises"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Leverage is assumed fixed; it is tiered and lower for large positions.",
          "Isolated margin is assumed to protect the rest of the account; cross positions share collateral.",
          "Max leverage is assumed the same for all coins."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the asset's max leverage tier for your size before sizing a position.",
          "Use isolated margin for high-risk trades.",
          "Keep margin ratio comfortable (e.g., below 50-70%)."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the maximum leverage on Hyperliquid and how does cross margin work?",
        "a": "Hyperliquid accounts are cross-margin by default: all perp positions share the account's USDC collateral and PnL, and the account-level margin ratio determines liquidation risk. You can switch a position to isolated margin to cap its risk to a separate margin allocation. Maximum leverage is set per asset and tiered by position size (for example BTC/ETH up to around 40x for small positions, lower for altcoins and large sizes); increasing leverage reduces the initial margin requirement and brings the liquidation price closer."
      },
      {
        "q": "Does Hyperliquid have cross margin?",
        "a": "Yes, cross margin is the default account mode; isolated margin is per position."
      },
      {
        "q": "What is maintenance margin?",
        "a": "The minimum account value to keep positions open; below it, liquidation begins."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-isolated-vs-cross-margin.html",
        "t": "Should I use isolated or cross margin for a futures position?",
        "d": "Cross margin shares your whole futures wallet balance as collateral across all positions, so a loss or liquidation in one position can draw…"
      },
      {
        "h": "/qa/crypto-futures-stop-loss-vs-liquidation-order.html",
        "t": "What is the difference between a stop-loss order and liquidation in futures?",
        "d": "A stop-loss is an order you place that enters the book when a trigger price is reached, exiting the position as a normal trade before the…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-api-agent-wallet-setup",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How do I set up an API wallet (agent) for trading on Hyperliquid?",
    "shortQ": "For bots you create a separate API wallet (agent key pair) and approve it from your main wallet via a signed approveAgent action (through the API or the web UI's API page). The API wallet can place and cancel orders and transfer funds between spot/perp on your behalf, but it cannot withdraw USDC to Arbitrum — withdrawals require the main wallet's signature. The agent's address is generated from a private key you keep; the main wallet's private key should not be given to bots.",
    "title": "Hyperliquid API Wallet: Generate, Approve and Trade Permissions | AutoCat",
    "desc": "For bots you create a separate API wallet (agent key pair) and approve it from your main wallet via a signed approveAgent action (through the API or the web UI's API page).",
    "keywords": "crypto hyperliquid api agent wallet, perps · hyperliquid, how do i set up an api wallet (agent) for trading on hyperliquid",
    "lede": "The exchange maintains an agent approval mapping per user; actions signed by an approved agent are attributed to the user's account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For bots you create a separate API wallet (agent key pair) and approve it from your main wallet via a signed approveAgent action (through the API or the web UI's API page)."
      },
      {
        "b": "Most common cause.",
        "t": "The agent key is used without an approveAgent action and gets 'agent does not exist' errors."
      },
      {
        "b": "The fix.",
        "t": "Generate a fresh agent keypair for each bot and approve it."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "The exchange maintains an agent approval mapping per user; actions signed by an approved agent are attributed to the user's account."
        ],
        "code": {
          "lines": [
            "// create agent keypair (address + private key)",
            "// main wallet signs: approveAgent(agent, name)",
            "// agent signs L1 actions (orders/cancels) with EIP-712",
            "",
            "// withdrawals: main wallet only"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The agent key is used without an approveAgent action and gets 'agent does not exist' errors.",
          "The main wallet private key is pasted into a bot script.",
          "The API wallet name is duplicated or empty and approval fails."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Generate a fresh agent keypair for each bot and approve it.",
          "Store the agent key securely; revoke by approving a new agent/replacing.",
          "Do withdrawals from the main wallet manually or via a separate process."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set up an API wallet (agent) for trading on Hyperliquid?",
        "a": "For bots you create a separate API wallet (agent key pair) and approve it from your main wallet via a signed approveAgent action (through the API or the web UI's API page). The API wallet can place and cancel orders and transfer funds between spot/perp on your behalf, but it cannot withdraw USDC to Arbitrum — withdrawals require the main wallet's signature. The agent's address is generated from a private key you keep; the main wallet's private key should not be given to bots."
      },
      {
        "q": "Can an API wallet withdraw funds?",
        "a": "No. Withdrawals require an action signed by the main account wallet."
      },
      {
        "q": "How many API wallets can I have?",
        "a": "Hyperliquid allows multiple approved agents per account (check the current limit in the API docs)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        "t": "How does Hyperliquid calculate its hourly funding rate?",
        "d": "Hyperliquid computes an 8-hour-style funding rate from the average premium index — sampled every 5 seconds over the hour and measured…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-l1-action-signature-error",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "Why does my Hyperliquid API request fail with a signing or nonce error?",
    "shortQ": "Hyperliquid L1 actions (orders, cancels, transfers) are sent as an action JSON plus a signature: the hash is computed from the msgpack-encoded action with an optional vault flag, signed with EIP-712 over the Hyperliquid domain (chain id 1337, name Exchange) and submitted with a nonce (a millisecond timestamp) and the signature. Common errors come from wrong chain id/domain, msgpack field order or types, a reused/old nonce, missing agent approval, or not signing the exact action object you send.",
    "title": "Hyperliquid API Signing: EIP-712 Action Hash and Nonce | AutoCat",
    "desc": "Hyperliquid L1 actions (orders, cancels, transfers) are sent as an action JSON plus a signature: the hash is computed from the msgpack-encoded action with an optional vault flag, signed with EIP-712…",
    "keywords": "crypto hyperliquid l1 action signature, perps · hyperliquid, why does my hyperliquid api request fail with a signing or nonce error",
    "lede": "The exchange verifies the EIP-712 signature against the action hash and checks that the nonce is newer than the last used for the address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hyperliquid L1 actions (orders, cancels, transfers) are sent as an action JSON plus a signature: the hash is computed from the msgpack-encoded action with an optional vault flag, signed with EIP-712 over the Hyperliquid domain (chain id 1337, name Exchange) and submitted with a nonce (a millisecond timestamp) and the signature."
      },
      {
        "b": "Most common cause.",
        "t": "The action is re-serialized after signing and the hash differs."
      },
      {
        "b": "The fix.",
        "t": "Use the official SDK (hyperliquid-python-sdk / hyperliquid-sdk for TS) which handles hashing and signing."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The exchange verifies the EIP-712 signature against the action hash and checks that the nonce is newer than the last used for the address."
        ],
        "code": {
          "lines": [
            "// steps",
            "1. action JSON (types must match API)",
            "2. msgpack encode + phantom agent / vault flag",
            "3. EIP-712 sign: domain { name: 'Exchange', version: '1', chainId: 1337 }",
            "4. send { action, nonce, signature, vaultAddress }"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The action is re-serialized after signing and the hash differs.",
          "The nonce is reused within the same millisecond or lower than a previous one.",
          "The signing domain or chain id is wrong (e.g. 1 instead of 1337)."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the official SDK (hyperliquid-python-sdk / hyperliquid-sdk for TS) which handles hashing and signing.",
          "Use strictly increasing millisecond nonces per address.",
          "Verify the agent wallet is approved and that you sign the exact action."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Hyperliquid API request fail with a signing or nonce error?",
        "a": "Hyperliquid L1 actions (orders, cancels, transfers) are sent as an action JSON plus a signature: the hash is computed from the msgpack-encoded action with an optional vault flag, signed with EIP-712 over the Hyperliquid domain (chain id 1337, name Exchange) and submitted with a nonce (a millisecond timestamp) and the signature. Common errors come from wrong chain id/domain, msgpack field order or types, a reused/old nonce, missing agent approval, or not signing the exact action object you send."
      },
      {
        "q": "What is the nonce on Hyperliquid?",
        "a": "A millisecond timestamp (or any strictly increasing number) per address; it prevents replay."
      },
      {
        "q": "Does the signature use ECDSA or EIP-712?",
        "a": "EIP-712 typed data signing with the Hyperliquid domain, using your wallet or agent key."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-hyperliquid-hype-distribution-history.html",
        "t": "How did Hyperliquid distribute HYPE at its token launch?",
        "d": "HYPE's genesis event on 29 November 2024 distributed 31% of the 1 billion max supply — 310 million tokens, fully unlocked — to eligible…"
      },
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-usdc-deposit-withdraw-arbitrum",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How do I deposit USDC to and withdraw from Hyperliquid?",
    "shortQ": "Hyperliquid's perp account uses USDC: deposits are made by sending USDC on Arbitrum to the Hyperliquid bridge contract (via the official app or the bridge's deposit function on Arbitrum); after confirmations the USDC is credited to your Hyperliquid account. Withdrawals are requested from the Hyperliquid account and sent back to an Arbitrum address via the bridge; there is a minimum deposit and a withdrawal fee, and withdrawals require the main wallet's signature (not an API agent).",
    "title": "Hyperliquid Deposit and Withdraw: Arbitrum USDC Bridge | AutoCat",
    "desc": "Hyperliquid's perp account uses USDC: deposits are made by sending USDC on Arbitrum to the Hyperliquid bridge contract (via the official app or the bridge's deposit function on Arbitrum); after…",
    "keywords": "crypto hyperliquid usdc deposit withdraw, perps · hyperliquid, how do i deposit usdc to and withdraw from hyperliquid",
    "lede": "The Arbitrum bridge contract holds deposits and the Hyperliquid engine credits balances; withdrawals are processed by the bridge validators back to Arbitrum.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hyperliquid's perp account uses USDC: deposits are made by sending USDC on Arbitrum to the Hyperliquid bridge contract (via the official app or the bridge's deposit function on Arbitrum); after confirmations the USDC is credited to your Hyperliquid account."
      },
      {
        "b": "Most common cause.",
        "t": "USDC is sent on Ethereum or another chain to the Hyperliquid address and is lost."
      },
      {
        "b": "The fix.",
        "t": "Use the official app's Deposit/Withdraw page or the documented bridge contract on Arbitrum."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The Arbitrum bridge contract holds deposits and the Hyperliquid engine credits balances; withdrawals are processed by the bridge validators back to Arbitrum."
        ],
        "code": {
          "lines": [
            "// deposit: USDC on Arbitrum -> bridge contract -> HyperCore balance",
            "// withdraw: request from account -> Arbitrum USDC",
            "",
            "// check minimums/fees on app; main wallet signature needed"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "USDC is sent on Ethereum or another chain to the Hyperliquid address and is lost.",
          "Withdrawal is attempted from an API agent wallet and fails.",
          "The deposit address is the user's Hyperliquid address on Arbitrum; deposits are made via the bridge contract, not by a plain transfer to an EOA."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the official app's Deposit/Withdraw page or the documented bridge contract on Arbitrum.",
          "Use only Arbitrum USDC for deposits.",
          "Confirm the credited balance in the Hyperliquid app."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I deposit USDC to and withdraw from Hyperliquid?",
        "a": "Hyperliquid's perp account uses USDC: deposits are made by sending USDC on Arbitrum to the Hyperliquid bridge contract (via the official app or the bridge's deposit function on Arbitrum); after confirmations the USDC is credited to your Hyperliquid account. Withdrawals are requested from the Hyperliquid account and sent back to an Arbitrum address via the bridge; there is a minimum deposit and a withdrawal fee, and withdrawals require the main wallet's signature (not an API agent)."
      },
      {
        "q": "Can I deposit via another chain?",
        "a": "Native deposits are on Arbitrum; other chains require bridging to Arbitrum first."
      },
      {
        "q": "Is there a withdrawal fee?",
        "a": "Yes, Hyperliquid charges a small withdrawal fee (check the current amount in the app)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-hyperliquid-orderbook-onchain-vs-amm.html",
        "t": "Is Hyperliquid's order book on-chain, and how does it differ from an AMM perp?",
        "d": "Yes: Hyperliquid's HyperCore runs fully on-chain perpetual and spot order books with price-time priority, margin checks in the…"
      },
      {
        "h": "/qa/crypto-futures-isolated-vs-cross-margin.html",
        "t": "Should I use isolated or cross margin for a futures position?",
        "d": "Cross margin shares your whole futures wallet balance as collateral across all positions, so a loss or liquidation in one position can draw…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-spot-perp-usdc-transfer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How do I transfer USDC between my Hyperliquid spot and perp accounts?",
    "shortQ": "Hyperliquid has separate spot and perp balances: to move USDC between them you sign a usdClassTransfer action (amount and toPerp boolean: true moves spot USDC to the perp account, false moves perp collateral back to spot). The transfer is instant and free (no gas on HyperCore); it requires the main wallet or an approved agent with permission. After a perp liquidation or withdrawal, check whether the funds are on the spot or perp side.",
    "title": "Hyperliquid usdClassTransfer: Spot to Perp USDC Transfer | AutoCat",
    "desc": "Hyperliquid has separate spot and perp balances: to move USDC between them you sign a usdClassTransfer action (amount and toPerp boolean: true moves spot USDC to the perp account, false moves perp…",
    "keywords": "crypto hyperliquid spot perp usdc, perps · hyperliquid, how do i transfer usdc between my hyperliquid spot and perp accounts",
    "lede": "The exchange tracks USDC in a spot balance and a perp account balance; usdClassTransfer adjusts them without an on-chain transfer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hyperliquid has separate spot and perp balances: to move USDC between them you sign a usdClassTransfer action (amount and toPerp boolean: true moves spot USDC to the perp account, false moves perp collateral back to spot)."
      },
      {
        "b": "Most common cause.",
        "t": "USDC is on the spot balance and perp orders fail with insufficient margin."
      },
      {
        "b": "The fix.",
        "t": "Use usdClassTransfer to move USDC between spot and perp."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "The exchange tracks USDC in a spot balance and a perp account balance; usdClassTransfer adjusts them without an on-chain transfer."
        ],
        "code": {
          "lines": [
            "action: { type: 'usdClassTransfer', amount: '100', toPerp: true }",
            "// spot USDC -> perp collateral",
            "// false: perp -> spot"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "USDC is on the spot balance and perp orders fail with insufficient margin.",
          "The amount is sent as a number with too many decimals and the request is rejected.",
          "The transfer is expected to be an on-chain transaction; it is an exchange action."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use usdClassTransfer to move USDC between spot and perp.",
          "Check the balance breakdown in the portfolio page.",
          "For bots, send the action signed by the agent wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I transfer USDC between my Hyperliquid spot and perp accounts?",
        "a": "Hyperliquid has separate spot and perp balances: to move USDC between them you sign a usdClassTransfer action (amount and toPerp boolean: true moves spot USDC to the perp account, false moves perp collateral back to spot). The transfer is instant and free (no gas on HyperCore); it requires the main wallet or an approved agent with permission. After a perp liquidation or withdrawal, check whether the funds are on the spot or perp side."
      },
      {
        "q": "Does the transfer cost gas?",
        "a": "No gas is charged. It is an internal balance entry on HyperCore, not an on-chain transfer, so the only cost is the signed action itself."
      },
      {
        "q": "Is the transfer instant?",
        "a": "Yes. Once the exchange processes the signed action the balance moves immediately, typically in under a second on HyperCore."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-orderbook-onchain-vs-amm.html",
        "t": "Is Hyperliquid's order book on-chain, and how does it differ from an AMM perp?",
        "d": "Yes: Hyperliquid's HyperCore runs fully on-chain perpetual and spot order books with price-time priority, margin checks in the…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-hlp-vault-lockup-withdraw",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How does the HLP vault work and what is its lockup period?",
    "shortQ": "HLP is Hyperliquid's protocol vault: users deposit USDC and the vault acts as a market maker and liquidator on Hyperliquid, earning fees and trading PnL; depositors receive HLP shares whose value fluctuates with the vault's performance (it can lose money). Deposits have a lockup (about 4 days) during which shares cannot be withdrawn; withdrawals are then processed and sent as USDC. HLP is not a savings account with a fixed yield.",
    "title": "Hyperliquid HLP: Protocol Market-Maker Vault and 4-Day Lockup | AutoCat",
    "desc": "HLP is Hyperliquid's protocol vault: users deposit USDC and the vault acts as a market maker and liquidator on Hyperliquid, earning fees and trading PnL; depositors receive HLP shares whose value…",
    "keywords": "crypto hyperliquid hlp vault lockup, perps · hyperliquid, how does the hlp vault work and what is its lockup period",
    "lede": "HLP's equity = vault assets minus obligations; shares are priced by equity/supply. The vault takes the other side of liquidations and market-making.",
    "short": [
      {
        "b": "The short answer.",
        "t": "HLP is Hyperliquid's protocol vault: users deposit USDC and the vault acts as a market maker and liquidator on Hyperliquid, earning fees and trading PnL; depositors receive HLP shares whose value fluctuates with the vault's performance (it can lose money)."
      },
      {
        "b": "Most common cause.",
        "t": "HLP is assumed to be a stable high-yield product; its value fluctuates and can drop."
      },
      {
        "b": "The fix.",
        "t": "Read HLP's historical performance and strategies before depositing."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "HLP's equity = vault assets minus obligations; shares are priced by equity/supply. The vault takes the other side of liquidations and market-making."
        ],
        "code": {
          "lines": [
            "// deposit USDC -> HLP shares",
            "// lockup ~4 days before withdraw",
            "// share price = vault equity / HLP supply",
            "// PnL from market making & liquidations; can be negative"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "HLP is assumed to be a stable high-yield product; its value fluctuates and can drop.",
          "The lockup is ignored and the user expects to withdraw immediately.",
          "HLP is confused with a single-asset lending pool."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read HLP's historical performance and strategies before depositing.",
          "Plan for the lockup period.",
          "Treat HLP as an active trading exposure, not a stablecoin."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the HLP vault work and what is its lockup period?",
        "a": "HLP is Hyperliquid's protocol vault: users deposit USDC and the vault acts as a market maker and liquidator on Hyperliquid, earning fees and trading PnL; depositors receive HLP shares whose value fluctuates with the vault's performance (it can lose money). Deposits have a lockup (about 4 days) during which shares cannot be withdrawn; withdrawals are then processed and sent as USDC. HLP is not a savings account with a fixed yield."
      },
      {
        "q": "Can HLP lose money?",
        "a": "Yes; the vault takes market risk and liquidation positions can produce losses."
      },
      {
        "q": "Who manages HLP?",
        "a": "It is a protocol vault operated by Hyperliquid's strategies; depositors share its PnL."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-stop-loss-vs-liquidation-order.html",
        "t": "What is the difference between a stop-loss order and liquidation in futures?",
        "d": "A stop-loss is an order you place that enters the book when a trigger price is reached, exiting the position as a normal trade before the…"
      },
      {
        "h": "/qa/crypto-hyperliquid-usdc-arbitrum-bridge.html",
        "t": "How do I bridge USDC from Arbitrum to Hyperliquid, and why is my deposit missing?",
        "d": "Hyperliquid's native bridge accepts USDC on Arbitrum One through its own bridge contract; USDC sent on another chain or by a plain transfer…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-subaccount-create-transfer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How do Hyperliquid subaccounts work and how do I move funds to them?",
    "shortQ": "A Hyperliquid user can create subaccounts to separate strategies or keep positions in isolated margin per account. Each subaccount has its own address and balances, and you move USDC between your main account and subaccounts through a transfer action signed by the main wallet (subAccountTransfer). Subaccounts can trade via their own agent wallets. They are useful for risk isolation and for running multiple bots without mixing collateral.",
    "title": "Hyperliquid Subaccounts: Isolated Accounts and USDC Transfers | AutoCat",
    "desc": "A Hyperliquid user can create subaccounts to separate strategies or keep positions in isolated margin per account.",
    "keywords": "crypto hyperliquid subaccount create transfer, perps · hyperliquid, how do hyperliquid subaccounts work and how do i move funds to them",
    "lede": "Subaccounts are separate accounts linked to the master; fund transfers are internal balance moves signed by the master wallet.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Hyperliquid user can create subaccounts to separate strategies or keep positions in isolated margin per account."
      },
      {
        "b": "Most common cause.",
        "t": "Subaccount funds are expected to be usable by the main account automatically; transfers are explicit."
      },
      {
        "b": "The fix.",
        "t": "Create a subaccount per strategy and transfer USDC in."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Subaccounts are separate accounts linked to the master; fund transfers are internal balance moves signed by the master wallet."
        ],
        "code": {
          "lines": [
            "// create: subAccountCreate (name)",
            "// transfer: subAccountTransfer(subAccountUser, isDeposit, usdc)",
            "// each subaccount has its own address & agents"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Subaccount funds are expected to be usable by the main account automatically; transfers are explicit.",
          "An agent approved for the master is assumed to work on subaccounts; approve per account.",
          "The subaccount name is duplicated and creation fails."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Create a subaccount per strategy and transfer USDC in.",
          "Approve separate agent wallets for each subaccount.",
          "Withdraw back to the master before off-ramping."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Hyperliquid subaccounts work and how do I move funds to them?",
        "a": "A Hyperliquid user can create subaccounts to separate strategies or keep positions in isolated margin per account. Each subaccount has its own address and balances, and you move USDC between your main account and subaccounts through a transfer action signed by the main wallet (subAccountTransfer). Subaccounts can trade via their own agent wallets. They are useful for risk isolation and for running multiple bots without mixing collateral."
      },
      {
        "q": "Are subaccounts isolated from the main account's liquidation?",
        "a": "Yes, each subaccount has its own collateral and margin (cross within that account)."
      },
      {
        "q": "Can I withdraw from a subaccount directly?",
        "a": "Withdrawals go through the master account's withdrawal flow; transfer the USDC to the master first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-hyperliquid-hlp-vault-how-it-works.html",
        "t": "What is the Hyperliquid HLP vault, and how does it earn or lose money?",
        "d": "HLP (Hyperliquidity Provider) is Hyperliquid's community-owned protocol vault: depositors supply USDC and the vault runs market-making…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-liquidation-mechanism.html",
        "t": "How does liquidation work on Hyperliquid?",
        "d": "Hyperliquid liquidates a position when account equity falls below maintenance margin — half of the initial margin at the asset's max…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-l2-book-websocket",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How do I subscribe to Hyperliquid's L2 order book and trades via WebSocket?",
    "shortQ": "Hyperliquid's WebSocket endpoint (api.hyperliquid.xyz/ws) uses JSON subscriptions: { method: 'subscribe', subscription: { type: 'l2Book', coin: 'BTC' } } for order book snapshots/deltas, 'trades' for trades, 'userFills' with a user address for your fills, 'orderUpdates', 'webData2' for account data and 'candle' for candles. The l2Book channel sends a snapshot and then updates (levels arrays); reconnect and resubscribe logic is needed because connections drop.",
    "title": "Hyperliquid WebSocket: l2Book, trades and userFills Channels | AutoCat",
    "desc": "Hyperliquid's WebSocket endpoint (api.hyperliquid.xyz/ws) uses JSON subscriptions: { method: 'subscribe', subscription: { type: 'l2Book', coin: 'BTC' } } for order book snapshots/deltas, 'trades' for…",
    "keywords": "crypto hyperliquid l2 book websocket, perps · hyperliquid, how do i subscribe to hyperliquid's l2 order book and trades via websocket",
    "lede": "The exchange pushes book and account updates over a persistent WebSocket; the REST l2Book endpoint gives a snapshot only.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hyperliquid's WebSocket endpoint (api.hyperliquid.xyz/ws) uses JSON subscriptions: { method: 'subscribe', subscription: { type: 'l2Book', coin: 'BTC' } } for order book snapshots/deltas, 'trades' for trades, 'userFills' with a user address for your fills, 'orderUpdates', 'webData2' for account data and 'candle' for candles."
      },
      {
        "b": "Most common cause.",
        "t": "REST polling is used for the book and the data is slow/stale compared to WS."
      },
      {
        "b": "The fix.",
        "t": "Use the official SDK or a robust WS client with reconnect."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "The exchange pushes book and account updates over a persistent WebSocket; the REST l2Book endpoint gives a snapshot only."
        ],
        "code": {
          "lines": [
            "ws.send(JSON.stringify({ method: 'subscribe', subscription: { type: 'l2Book', coin: 'BTC' } }))",
            "// channels: l2Book, trades, userFills, orderUpdates, candle, webData2",
            "// ping/pong keepalive; reconnect on close"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "REST polling is used for the book and the data is slow/stale compared to WS.",
          "The subscription coin name case is wrong ('btc' vs 'BTC' on perps) and no data arrives.",
          "The connection drops and the code doesn't resubscribe."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the official SDK or a robust WS client with reconnect.",
          "Handle snapshot + delta order book updates consistently.",
          "Use userFills/orderUpdates for real-time account events instead of polling."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I subscribe to Hyperliquid's L2 order book and trades via WebSocket?",
        "a": "Hyperliquid's WebSocket endpoint (api.hyperliquid.xyz/ws) uses JSON subscriptions: { method: 'subscribe', subscription: { type: 'l2Book', coin: 'BTC' } } for order book snapshots/deltas, 'trades' for trades, 'userFills' with a user address for your fills, 'orderUpdates', 'webData2' for account data and 'candle' for candles. The l2Book channel sends a snapshot and then updates (levels arrays); reconnect and resubscribe logic is needed because connections drop."
      },
      {
        "q": "What is the difference between l2Book and trades?",
        "a": "l2Book is the aggregated price levels; trades is the executed trade stream."
      },
      {
        "q": "Are there rate limits on WS subscriptions?",
        "a": "Subscription counts and message rates are limited per IP; check the API docs for current limits."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      },
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-open-interest-funding-impact",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How do open interest and funding interact on Hyperliquid?",
    "shortQ": "Open interest (OI) is the total notional value of open positions (sum of long sizes = sum of short sizes in a market). On Hyperliquid, when OI is skewed (many more longs) the perp price tends to trade above the oracle, pushing the premium positive and making longs pay funding; rising OI with rising price signals new leveraged longs, which can unwind in liquidations. OI is displayed per coin in the app and via the API (context/meta data).",
    "title": "Hyperliquid Open Interest: Notional, Skew and Funding Pressure | AutoCat",
    "desc": "Open interest (OI) is the total notional value of open positions (sum of long sizes = sum of short sizes in a market).",
    "keywords": "crypto hyperliquid open interest funding, perps · hyperliquid, how do open interest and funding interact on hyperliquid",
    "lede": "OI measures outstanding derivative contracts; funding is the mechanism that pulls perp price toward the oracle when positioning is one-sided.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Open interest (OI) is the total notional value of open positions (sum of long sizes = sum of short sizes in a market)."
      },
      {
        "b": "Most common cause.",
        "t": "OI is assumed to be the number of traders; it counts contracts/notional."
      },
      {
        "b": "The fix.",
        "t": "Check OI and its change alongside price to judge crowding."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "OI measures outstanding derivative contracts; funding is the mechanism that pulls perp price toward the oracle when positioning is one-sided."
        ],
        "code": {
          "lines": [
            "OI = sum(open interest notional)",
            "// long-heavy -> premium > 0 -> longs pay shorts",
            "// OI up + price up = new longs; OI down = closing"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "OI is assumed to be the number of traders; it counts contracts/notional.",
          "OI is confused with volume; volume counts each trade, OI only open positions.",
          "Funding is ignored in a crowded-position trade."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check OI and its change alongside price to judge crowding.",
          "Watch funding sign/magnitude for positioning pressure.",
          "Reduce leverage when OI is extreme and funding is high."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do open interest and funding interact on Hyperliquid?",
        "a": "Open interest (OI) is the total notional value of open positions (sum of long sizes = sum of short sizes in a market). On Hyperliquid, when OI is skewed (many more longs) the perp price tends to trade above the oracle, pushing the premium positive and making longs pay funding; rising OI with rising price signals new leveraged longs, which can unwind in liquidations. OI is displayed per coin in the app and via the API (context/meta data)."
      },
      {
        "q": "Does rising OI mean the price will rise?",
        "a": "No; OI rising with price can mean new longs (crowding risk) or shorts covering depending on the context."
      },
      {
        "q": "Where do I see Hyperliquid OI?",
        "a": "In the trading UI's asset info and via the API info endpoints."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      },
      {
        "h": "/qa/crypto-airdrop-hyperliquid-hype-distribution-history.html",
        "t": "How did Hyperliquid distribute HYPE at its token launch?",
        "d": "HYPE's genesis event on 29 November 2024 distributed 31% of the 1 billion max supply — 310 million tokens, fully unlocked — to eligible…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-validator-staking-hype",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How does staking HYPE for Hyperliquid validator delegation work?",
    "shortQ": "HYPE holders can stake (delegate) to Hyperliquid validators; staked HYPE is locked for a period and validators earn a share of the trading fees (the Hyperliquid fee distribution to stakers is set by the protocol/governance). Delegation is done via a staking action or the app's Staking page; unstaking has a delay (several days) and slashing rules apply. Staking also gives a discount on trading fees at some tiers.",
    "title": "Hyperliquid Staking: Delegate HYPE to Validators | AutoCat",
    "desc": "HYPE holders can stake (delegate) to Hyperliquid validators; staked HYPE is locked for a period and validators earn a share of the trading fees (the Hyperliquid fee distribution to stakers is set by…",
    "keywords": "crypto hyperliquid validator staking hype, perps · hyperliquid, how does staking hype for hyperliquid validator delegation work",
    "lede": "HyperCore's staking contract tracks delegations per validator; fee revenue is distributed to stakers per the protocol rules.",
    "short": [
      {
        "b": "The short answer.",
        "t": "HYPE holders can stake (delegate) to Hyperliquid validators; staked HYPE is locked for a period and validators earn a share of the trading fees (the Hyperliquid fee distribution to stakers is set by the protocol/governance)."
      },
      {
        "b": "Most common cause.",
        "t": "Staking HYPE is assumed liquid; there is an unstaking delay."
      },
      {
        "b": "The fix.",
        "t": "Check validator commission and uptime before delegating."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "HyperCore's staking contract tracks delegations per validator; fee revenue is distributed to stakers per the protocol rules."
        ],
        "code": {
          "lines": [
            "// delegate: stake/deposit HYPE to validator",
            "// unstake: request, wait unbonding period",
            "// rewards: fee share / staking rewards per protocol"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Staking HYPE is assumed liquid; there is an unstaking delay.",
          "The reward rate is assumed fixed; it depends on protocol fee distribution.",
          "Validator choice is assumed irrelevant; commission/performance differ."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check validator commission and uptime before delegating.",
          "Plan for the unstaking period.",
          "Read the current fee distribution rules on Hyperliquid's docs."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does staking HYPE for Hyperliquid validator delegation work?",
        "a": "HYPE holders can stake (delegate) to Hyperliquid validators; staked HYPE is locked for a period and validators earn a share of the trading fees (the Hyperliquid fee distribution to stakers is set by the protocol/governance). Delegation is done via a staking action or the app's Staking page; unstaking has a delay (several days) and slashing rules apply. Staking also gives a discount on trading fees at some tiers."
      },
      {
        "q": "Does staking HYPE lock my tokens?",
        "a": "Yes. Staked HYPE is locked in the staking contract, and unstaking requires a request plus a waiting period before the tokens become liquid."
      },
      {
        "q": "Is staking HYPE the same as HLP?",
        "a": "No; HLP is a trading vault, staking HYPE is delegating to validators for protocol rewards."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      },
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-fee-tiers-volume-rebate",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How do Hyperliquid trading fees and volume tiers work?",
    "shortQ": "Hyperliquid perp trading fees are charged as maker and taker rates (base around 0.015% maker / 0.045% taker), with lower tiers for higher 14-day trading volume; staking HYPE can also reduce fees (a discount up to a certain tier). Fees are charged in USDC on the perp account (spot fees in the spot token). Maker orders that rest on the book earn the maker rate; market/IOC crossing orders pay taker. Check the current fee schedule in the app since tiers and discounts can change.",
    "title": "Hyperliquid Fees: Maker/Taker Tiers and HYPE Staking Discount | AutoCat",
    "desc": "Hyperliquid perp trading fees are charged as maker and taker rates (base around 0.015% maker / 0.045% taker), with lower tiers for higher 14-day trading volume; staking HYPE can also reduce fees (a…",
    "keywords": "crypto hyperliquid fee tiers volume, perps · hyperliquid, how do hyperliquid trading fees and volume tiers work",
    "lede": "The exchange computes fee tiers from rolling volume and applies maker/taker rates per fill, with staking discounts applied to the account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hyperliquid perp trading fees are charged as maker and taker rates (base around 0.015% maker / 0.045% taker), with lower tiers for higher 14-day trading volume; staking HYPE can also reduce fees (a discount up to a certain tier)."
      },
      {
        "b": "Most common cause.",
        "t": "Fees are assumed to be zero because it's on-chain."
      },
      {
        "b": "The fix.",
        "t": "Look up your fee tier in the app's fee page."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "The exchange computes fee tiers from rolling volume and applies maker/taker rates per fill, with staking discounts applied to the account."
        ],
        "code": {
          "lines": [
            "// base example: maker 0.015% / taker 0.045% (check current)",
            "// tiers by 14-day volume",
            "// HYPE staking discount at some tiers",
            "fee = notional * rate"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Fees are assumed to be zero because it's on-chain.",
          "Maker/taker is set by order type; an IOC order pays taker even with a limit price.",
          "The volume tier is assumed to be per-trade, not rolling account volume."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Look up your fee tier in the app's fee page.",
          "Use ALO/post-only orders to earn maker fees.",
          "Compare fee tiers before high-frequency trading."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Hyperliquid trading fees and volume tiers work?",
        "a": "Hyperliquid perp trading fees are charged as maker and taker rates (base around 0.015% maker / 0.045% taker), with lower tiers for higher 14-day trading volume; staking HYPE can also reduce fees (a discount up to a certain tier). Fees are charged in USDC on the perp account (spot fees in the spot token). Maker orders that rest on the book earn the maker rate; market/IOC crossing orders pay taker. Check the current fee schedule in the app since tiers and discounts can change."
      },
      {
        "q": "Are Hyperliquid fees lower than CEXs?",
        "a": "Base fees are competitive, especially for perps, but compare your tier and staking discounts with the venue you use."
      },
      {
        "q": "How is spot fee charged?",
        "a": "Spot fees are charged in the quote/spot token per the spot fee schedule."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-hyperliquid-liquidation-mechanism.html",
        "t": "How does liquidation work on Hyperliquid?",
        "d": "Hyperliquid liquidates a position when account equity falls below maintenance margin — half of the initial margin at the asset's max…"
      },
      {
        "h": "/qa/crypto-hyperliquid-usdc-arbitrum-bridge.html",
        "t": "How do I bridge USDC from Arbitrum to Hyperliquid, and why is my deposit missing?",
        "d": "Hyperliquid's native bridge accepts USDC on Arbitrum One through its own bridge contract; USDC sent on another chain or by a plain transfer…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-rate-limits-api",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "What are Hyperliquid API rate limits and how do I avoid 429 errors?",
    "shortQ": "Hyperliquid limits REST requests by IP weight per minute (for example about 1,200 weight/minute) and limits orders/cancels per address (and per IP), with WebSocket subscriptions also limited. Exceeding limits returns HTTP 429 or an error response and repeated abuse can get an IP blocked for a period. Bots should cache info endpoints (meta, asset contexts), use WebSocket streams for market data, batch cancels and respect the response's rate-limit info.",
    "title": "Hyperliquid API Rate Limits: Weight per IP and Order Limits | AutoCat",
    "desc": "Hyperliquid limits REST requests by IP weight per minute (for example about 1,200 weight/minute) and limits orders/cancels per address (and per IP), with WebSocket subscriptions also limited.",
    "keywords": "crypto hyperliquid rate limits api, perps · hyperliquid, what are hyperliquid api rate limits and how do i avoid 429 errors",
    "lede": "The API gateway tracks request weights per IP and action counts per address; info requests and exchange actions have separate budgets.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hyperliquid limits REST requests by IP weight per minute (for example about 1,200 weight/minute) and limits orders/cancels per address (and per IP), with WebSocket subscriptions also limited."
      },
      {
        "b": "Most common cause.",
        "t": "Every loop iteration calls the info endpoint and hits the limit."
      },
      {
        "b": "The fix.",
        "t": "Cache static info (meta, universe) and refresh periodically."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The API gateway tracks request weights per IP and action counts per address; info requests and exchange actions have separate budgets."
        ],
        "code": {
          "lines": [
            "// 429 = rate limited",
            "// cache meta/context; use WS for books/fills",
            "// batch cancel actions; backoff on 429",
            "// check response headers/messages for limits"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Every loop iteration calls the info endpoint and hits the limit.",
          "Many order cancels are sent individually instead of batched.",
          "The bot retries immediately on 429 and extends the block."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Cache static info (meta, universe) and refresh periodically.",
          "Use WebSocket for order book, trades and user fills.",
          "Implement exponential backoff and honor rate limit weights."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are Hyperliquid API rate limits and how do I avoid 429 errors?",
        "a": "Hyperliquid limits REST requests by IP weight per minute (for example about 1,200 weight/minute) and limits orders/cancels per address (and per IP), with WebSocket subscriptions also limited. Exceeding limits returns HTTP 429 or an error response and repeated abuse can get an IP blocked for a period. Bots should cache info endpoints (meta, asset contexts), use WebSocket streams for market data, batch cancels and respect the response's rate-limit info."
      },
      {
        "q": "Are info and exchange endpoints limited separately?",
        "a": "They share the IP weight budget in general, with action-specific limits on top; check the API docs."
      },
      {
        "q": "What happens if I keep exceeding?",
        "a": "The IP can be blocked for a period; repeated abuse can result in longer bans."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-hyperliquid-hlp-vault-how-it-works.html",
        "t": "What is the Hyperliquid HLP vault, and how does it earn or lose money?",
        "d": "HLP (Hyperliquidity Provider) is Hyperliquid's community-owned protocol vault: depositors supply USDC and the vault runs market-making…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-liquidation-mechanism.html",
        "t": "How does liquidation work on Hyperliquid?",
        "d": "Hyperliquid liquidates a position when account equity falls below maintenance margin — half of the initial margin at the asset's max…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-testnet-faucet",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "How do I get testnet USDC on Hyperliquid testnet?",
    "shortQ": "Hyperliquid testnet is a separate environment (testnet API/UI) with its own USDC that has no value. You can get testnet USDC from the official faucet page (connecting a wallet) or the testnet faucet endpoint; testnet funds are reset periodically. Use testnet to test API signing, agent wallets, order placement and subaccounts before using mainnet. Testnet USDC cannot be transferred to mainnet.",
    "title": "Hyperliquid Testnet: Faucet USDC and Practice Trading | AutoCat",
    "desc": "Hyperliquid testnet is a separate environment (testnet API/UI) with its own USDC that has no value.",
    "keywords": "crypto hyperliquid testnet faucet, perps · hyperliquid, how do i get testnet usdc on hyperliquid testnet",
    "lede": "The testnet runs the same exchange logic with a faucet that credits test USDC; state is isolated from mainnet.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hyperliquid testnet is a separate environment (testnet API/UI) with its own USDC that has no value."
      },
      {
        "b": "Most common cause.",
        "t": "Mainnet USDC is sent to a testnet address or vice versa."
      },
      {
        "b": "The fix.",
        "t": "Use the testnet UI/faucet to claim USDC."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The testnet runs the same exchange logic with a faucet that credits test USDC; state is isolated from mainnet."
        ],
        "code": {
          "lines": [
            "// testnet UI: app.hyperliquid-testnet.xyz",
            "// faucet: claim test USDC",
            "// API base: api.hyperliquid-testnet.xyz",
            "",
            "// separate agent approvals and addresses"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Mainnet USDC is sent to a testnet address or vice versa.",
          "Testnet state is expected to persist indefinitely; testnet resets occur.",
          "Testnet API is used for mainnet operations (different endpoint)."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the testnet UI/faucet to claim USDC.",
          "Test approval, signing and order flows on testnet first.",
          "Switch the API base URL and chain config for testnet vs mainnet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get testnet USDC on Hyperliquid testnet?",
        "a": "Hyperliquid testnet is a separate environment (testnet API/UI) with its own USDC that has no value. You can get testnet USDC from the official faucet page (connecting a wallet) or the testnet faucet endpoint; testnet funds are reset periodically. Use testnet to test API signing, agent wallets, order placement and subaccounts before using mainnet. Testnet USDC cannot be transferred to mainnet."
      },
      {
        "q": "Does testnet USDC have value?",
        "a": "No. Testnet USDC has no value, exists only on the testnet, and testnet state including balances is periodically reset."
      },
      {
        "q": "Do I need an agent wallet on testnet?",
        "a": "You can test with an EOA key or an approved agent, same as mainnet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-hyperliquid-hlp-vault-how-it-works.html",
        "t": "What is the Hyperliquid HLP vault, and how does it earn or lose money?",
        "d": "HLP (Hyperliquidity Provider) is Hyperliquid's community-owned protocol vault: depositors supply USDC and the vault runs market-making…"
      },
      {
        "h": "/qa/crypto-futures-isolated-vs-cross-margin.html",
        "t": "Should I use isolated or cross margin for a futures position?",
        "d": "Cross margin shares your whole futures wallet balance as collateral across all positions, so a loss or liquidation in one position can draw…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-hyperevm-hype-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Hyperliquid",
    "question": "What is HyperEVM and how is HYPE used as gas?",
    "shortQ": "HyperEVM is Hyperliquid's EVM-compatible chain, where HYPE is the native gas token. HYPE exists in two forms: the spot token on HyperCore and the native/gas token on HyperEVM; you can move HYPE between them via the HyperCore spot token contract (the ERC-20 representation on HyperEVM) or the app's transfer flow. HyperEVM contracts can read HyperCore data through the read precompiles, and the two layers share the Hyperliquid validator set.",
    "title": "HyperEVM: HYPE Gas Token and Connection to HyperCore | AutoCat",
    "desc": "HyperEVM is Hyperliquid's EVM-compatible chain, where HYPE is the native gas token. HYPE exists in two forms: the spot token on HyperCore and the native/gas token on HyperEVM; you can move HYPE…",
    "keywords": "crypto hyperliquid hyperevm hype gas, perps · hyperliquid, what is hyperevm and how is hype used as gas",
    "lede": "HyperEVM is an EVM chain secured by the same validator set; HYPE's spot balance on HyperCore is bridged to ERC-20 HYPE on HyperEVM via a system contract.",
    "short": [
      {
        "b": "The short answer.",
        "t": "HyperEVM is Hyperliquid's EVM-compatible chain, where HYPE is the native gas token."
      },
      {
        "b": "Most common cause.",
        "t": "HYPE bought on HyperCore spot is expected to be usable on HyperEVM directly; transfer via the system contract first."
      },
      {
        "b": "The fix.",
        "t": "Add HyperEVM to your wallet with chain id 999 and the official RPC."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "HyperEVM is an EVM chain secured by the same validator set; HYPE's spot balance on HyperCore is bridged to ERC-20 HYPE on HyperEVM via a system contract."
        ],
        "code": {
          "lines": [
            "// HyperEVM chain id 999 (mainnet)",
            "// HYPE = native gas token",
            "// HyperCore spot HYPE <-> HyperEVM HYPE via system contract",
            "// HYPE ERC-20 address on HyperEVM for the spot balance"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "HYPE bought on HyperCore spot is expected to be usable on HyperEVM directly; transfer via the system contract first.",
          "HyperEVM gas is paid in ETH; it's paid in HYPE.",
          "HyperEVM transactions are expected to be free; gas applies."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add HyperEVM to your wallet with chain id 999 and the official RPC.",
          "Use the Hyperliquid app/HyperEVM bridge to move HYPE between layers.",
          "Keep HYPE for gas in the HyperEVM wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is HyperEVM and how is HYPE used as gas?",
        "a": "HyperEVM is Hyperliquid's EVM-compatible chain, where HYPE is the native gas token. HYPE exists in two forms: the spot token on HyperCore and the native/gas token on HyperEVM; you can move HYPE between them via the HyperCore spot token contract (the ERC-20 representation on HyperEVM) or the app's transfer flow. HyperEVM contracts can read HyperCore data through the read precompiles, and the two layers share the Hyperliquid validator set."
      },
      {
        "q": "Can HyperEVM contracts trade on HyperCore perps?",
        "a": "They can read HyperCore state via precompiles and interact through system contracts; full trading uses the HyperCore API actions."
      },
      {
        "q": "Is HYPE's supply shared between layers?",
        "a": "Yes; HYPE is the same asset across HyperCore spot and HyperEVM native, moved via the bridge contract."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      },
      {
        "h": "/qa/crypto-airdrop-hyperliquid-hype-distribution-history.html",
        "t": "How did Hyperliquid distribute HYPE at its token launch?",
        "d": "HYPE's genesis event on 29 November 2024 distributed 31% of the 1 billion max supply — 310 million tokens, fully unlocked — to eligible…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-subaccount-number",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "What is a subaccount number on dYdX v4?",
    "shortQ": "On dYdX Chain (v4), each user address can have multiple subaccounts identified by a subaccount number (0, 1, 2, ...). Trades, positions and margin are tracked per subaccount, so subaccount 0 is not affected by the margin of subaccount 1 — they are isolated from each other for liquidation. The default subaccount number is 0; API calls include the subaccount number (e.g., address/subaccountNumber) and deposits of USDC go to subaccount 0 unless you transfer between them.",
    "title": "dYdX v4 Subaccounts: Isolated Positions per Subaccount Number | AutoCat",
    "desc": "On dYdX Chain (v4), each user address can have multiple subaccounts identified by a subaccount number (0, 1, 2, ...).",
    "keywords": "crypto dydx v4 subaccount number, perps · dydx & gmx, what is a subaccount number on dydx v4",
    "lede": "dYdX v4 stores positions in a Subaccount per (owner, number); the protocol settles each subaccount's margin independently.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On dYdX Chain (v4), each user address can have multiple subaccounts identified by a subaccount number (0, 1, 2, ...)."
      },
      {
        "b": "Most common cause.",
        "t": "A deposit goes to subaccount 0 but the trading script uses subaccount 1 and sees zero collateral."
      },
      {
        "b": "The fix.",
        "t": "Always pass the right subaccount number in API calls."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "dYdX v4 stores positions in a Subaccount per (owner, number); the protocol settles each subaccount's margin independently."
        ],
        "code": {
          "lines": [
            "// subaccount id = address + number",
            "GET /v4/addresses/{address}/{subaccountNumber}",
            "// default: subaccountNumber 0",
            "// positions/margin isolated per subaccount"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A deposit goes to subaccount 0 but the trading script uses subaccount 1 and sees zero collateral.",
          "Subaccounts are assumed to share cross margin across numbers.",
          "Transfers between subaccounts are assumed automatic; a transfer action is needed."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Always pass the right subaccount number in API calls.",
          "Use separate subaccount numbers for different strategies.",
          "Check the subaccount list in the dYdX UI or indexer."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a subaccount number on dYdX v4?",
        "a": "On dYdX Chain (v4), each user address can have multiple subaccounts identified by a subaccount number (0, 1, 2, ...). Trades, positions and margin are tracked per subaccount, so subaccount 0 is not affected by the margin of subaccount 1 — they are isolated from each other for liquidation. The default subaccount number is 0; API calls include the subaccount number (e.g., address/subaccountNumber) and deposits of USDC go to subaccount 0 unless you transfer between them."
      },
      {
        "q": "Does each subaccount have its own address?",
        "a": "It uses the same address with a different subaccount number; a combined key identifies the subaccount."
      },
      {
        "q": "Can funds move between subaccounts?",
        "a": "Yes, via a transfer action between subaccounts (check the dYdX frontend/CLI)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-dydx-v4-hourly-funding-rate.html",
        "t": "How does dYdX v4 set its hourly funding rate?",
        "d": "dYdX v4 samples a premium from its order book roughly once a minute — comparing the impact bid and impact ask against the index price —…"
      },
      {
        "h": "/qa/crypto-futures-gmx-v2-borrowing-fee-price-impact.html",
        "t": "What is GMX's borrowing fee, and how does price impact affect a GMX perp position?",
        "d": "On GMX V2 the borrowing fee accrues per second on open positions, charged only to the side with the larger open interest and calculated…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-indexer-api-endpoints",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "What are the dYdX v4 indexer API endpoints for markets and subaccounts?",
    "shortQ": "dYdX v4 separates the chain from a read API called the indexer, which serves the state quickly: REST endpoints under /v4 (markets, orderbooks, trades, candles, historical funding, addresses/{address}/{subaccount}) and WebSocket channels (v4_markets, v4_orderbooks, v4_trades, v4_subaccounts, v4_candles, v4_parent_subaccounts). Orders are placed via the indexer endpoint (short-term) or on-chain (long-term), and reads for trading bots usually come from the indexer while state transitions go on-chain.",
    "title": "dYdX v4 Indexer API: Markets, Subaccounts and WebSocket | AutoCat",
    "desc": "dYdX v4 separates the chain from a read API called the indexer, which serves the state quickly: REST endpoints under /v4 (markets, orderbooks, trades, candles, historical funding,…",
    "keywords": "crypto dydx v4 indexer api, perps · dydx & gmx, what are the dydx v4 indexer api endpoints for markets and subaccounts",
    "lede": "The indexer indexes dYdX Chain state and broadcasts updates via WebSocket; the chain is the source of truth for balances/positions.",
    "short": [
      {
        "b": "The short answer.",
        "t": "dYdX v4 separates the chain from a read API called the indexer, which serves the state quickly: REST endpoints under /v4 (markets, orderbooks, trades, candles, historical funding, addresses/{address}/{subaccount}) and WebSocket channels (v4_markets, v4_orderbooks, v4_trades, v4_subaccounts, v4_candles, v4_parent_subaccounts)."
      },
      {
        "b": "Most common cause.",
        "t": "The chain RPC is used for every read and it's slow; the indexer is the read API."
      },
      {
        "b": "The fix.",
        "t": "Use the official dYdX client (v4-client-js/python) built on the indexer API."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The indexer indexes dYdX Chain state and broadcasts updates via WebSocket; the chain is the source of truth for balances/positions."
        ],
        "code": {
          "lines": [
            "GET /v4/perpetualMarkets",
            "GET /v4/orderbooks/{ticker}",
            "GET /v4/addresses/{address}/{subaccountNumber}",
            "WS: v4_markets, v4_orderbooks, v4_trades, v4_subaccounts"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The chain RPC is used for every read and it's slow; the indexer is the read API.",
          "The ticker format is wrong (e.g., BTC-USD vs BTCUSD) and the market isn't found.",
          "Order placement via the indexer is assumed to be the same as on-chain long-term orders."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the official dYdX client (v4-client-js/python) built on the indexer API.",
          "Use WebSocket for real-time order book and account updates.",
          "Verify subaccount data with the chain when precision matters."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the dYdX v4 indexer API endpoints for markets and subaccounts?",
        "a": "dYdX v4 separates the chain from a read API called the indexer, which serves the state quickly: REST endpoints under /v4 (markets, orderbooks, trades, candles, historical funding, addresses/{address}/{subaccount}) and WebSocket channels (v4_markets, v4_orderbooks, v4_trades, v4_subaccounts, v4_candles, v4_parent_subaccounts). Orders are placed via the indexer endpoint (short-term) or on-chain (long-term), and reads for trading bots usually come from the indexer while state transitions go on-chain."
      },
      {
        "q": "Is the indexer a validator?",
        "a": "No; it is an off-chain indexing service operated by dYdX (and others), not part of consensus."
      },
      {
        "q": "How do short-term orders differ from on-chain orders?",
        "a": "Short-term orders are gossiped and included by the proposer in memory with lower latency; long-term orders are committed on-chain in state."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-gmx-v2-borrowing-fee-price-impact.html",
        "t": "What is GMX's borrowing fee, and how does price impact affect a GMX perp position?",
        "d": "On GMX V2 the borrowing fee accrues per second on open positions, charged only to the side with the larger open interest and calculated…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-short-term-vs-long-term-order",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "What is the difference between short-term and long-term orders on dYdX v4?",
    "shortQ": "dYdX v4 has three order flags: short-term orders live in the proposer's in-memory order book and are not committed to chain state, giving low latency and low fees but only valid for a short time; long-term orders are written to chain state (survive node restarts and are visible on-chain) and cost a state deposit/fee; conditional orders are on-chain orders with a trigger price. Short-term orders are the default for active trading; long-term/conditional orders are for orders that must persist.",
    "title": "dYdX v4 Orders: Short-Term (Memory) vs Long-Term (On-Chain) | AutoCat",
    "desc": "dYdX v4 has three order flags: short-term orders live in the proposer's in-memory order book and are not committed to chain state, giving low latency and low fees but only valid for a short time;…",
    "keywords": "crypto dydx v4 short term, perps · dydx & gmx, what is the difference between short-term and long-term orders on dydx v4",
    "lede": "Short-term order placement goes through the mempool and is matched by the proposer; long-term orders are MsgPlaceOrder committed on-chain with state rent.",
    "short": [
      {
        "b": "The short answer.",
        "t": "dYdX v4 has three order flags: short-term orders live in the proposer's in-memory order book and are not committed to chain state, giving low latency and low fees but only valid for a short time; long-term orders are written to chain state (survive node restarts and are visible on-chain) and cost a state deposit/fee; conditional orders are on-chain orders with a trigger price."
      },
      {
        "b": "Most common cause.",
        "t": "A short-term order is expected to persist after restart; it lives only in memory."
      },
      {
        "b": "The fix.",
        "t": "Use short-term IOC/GTT orders for bot trading."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Short-term order placement goes through the mempool and is matched by the proposer; long-term orders are MsgPlaceOrder committed on-chain with state rent."
        ],
        "code": {
          "lines": [
            "// order flags",
            "SHORT_TERM = 0   (in-memory, low latency)",
            "CONDITIONAL = 32 (on-chain, trigger)",
            "LONG_TERM = 64   (on-chain, persistent)",
            "",
            "// timeInForce: IOC, GTT, FOK; postOnly, reduceOnly"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A short-term order is expected to persist after restart; it lives only in memory.",
          "Long-term orders are assumed free; state rent/fees apply.",
          "The order flag is omitted and a default order type is not what the bot expected."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use short-term IOC/GTT orders for bot trading.",
          "Use conditional orders for take-profit/stop-loss that must persist.",
          "Check the flags and timeInForce fields in the client library."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between short-term and long-term orders on dYdX v4?",
        "a": "dYdX v4 has three order flags: short-term orders live in the proposer's in-memory order book and are not committed to chain state, giving low latency and low fees but only valid for a short time; long-term orders are written to chain state (survive node restarts and are visible on-chain) and cost a state deposit/fee; conditional orders are on-chain orders with a trigger price. Short-term orders are the default for active trading; long-term/conditional orders are for orders that must persist."
      },
      {
        "q": "Do short-term orders appear on-chain?",
        "a": "They are matched by the proposer without committing each order to chain state; only fills/positions are recorded in state."
      },
      {
        "q": "What is GTT?",
        "a": "Good-til-time means the order rests until a specified expiry block or time and is then cancelled automatically if unfilled."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-dydx-v4-usdc-ibc-deposit.html",
        "t": "Why didn't my USDC deposit arrive on dYdX v4, or why does it say the IBC transfer failed?",
        "d": "dYdX v4 is its own Cosmos chain and takes USDC bridged over IBC from Noble, not an ERC-20 transfer from Ethereum or Arbitrum; a withdrawal…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-funding-rate-hourly",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How does dYdX v4 funding work and when is it paid?",
    "shortQ": "dYdX v4 computes funding every hour for each perpetual market from the premium (difference between the perp oracle/mark and the index price) plus an interest rate component, then applies the rate to each position's notional at the funding interval. Positive funding means longs pay shorts; the rates are queryable via the indexer's historical funding endpoint and shown in the dYdX UI. Funding is one of the main holding costs for leveraged positions.",
    "title": "dYdX v4 Funding: Hourly Payments from Premium and Interest | AutoCat",
    "desc": "dYdX v4 computes funding every hour for each perpetual market from the premium (difference between the perp oracle/mark and the index price) plus an interest rate component, then applies the rate to…",
    "keywords": "crypto dydx v4 funding rate, perps · dydx & gmx, how does dydx v4 funding work and when is it paid",
    "lede": "Funding is computed by the protocol from market prices and applied to open positions at hourly intervals; the indexer serves historical funding.",
    "short": [
      {
        "b": "The short answer.",
        "t": "dYdX v4 computes funding every hour for each perpetual market from the premium (difference between the perp oracle/mark and the index price) plus an interest rate component, then applies the rate to each position's notional at the funding interval."
      },
      {
        "b": "Most common cause.",
        "t": "Funding is assumed paid at 8h intervals like Binance; dYdX v4 is hourly."
      },
      {
        "b": "The fix.",
        "t": "Check the current and historical funding on the dYdX UI/indexer."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Funding is computed by the protocol from market prices and applied to open positions at hourly intervals; the indexer serves historical funding."
        ],
        "code": {
          "lines": [
            "// indexer",
            "GET /v4/historicalFunding/{ticker}",
            "// funding accrues hourly per position",
            "// positive rate: longs pay shorts"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Funding is assumed paid at 8h intervals like Binance; dYdX v4 is hourly.",
          "The interest component is ignored and the funding is expected to equal the raw premium.",
          "Funding is expected only on the notional; it scales with position size."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the current and historical funding on the dYdX UI/indexer.",
          "Include hourly funding in holding cost estimates.",
          "Compare funding across venues when carrying positions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does dYdX v4 funding work and when is it paid?",
        "a": "dYdX v4 computes funding every hour for each perpetual market from the premium (difference between the perp oracle/mark and the index price) plus an interest rate component, then applies the rate to each position's notional at the funding interval. Positive funding means longs pay shorts; the rates are queryable via the indexer's historical funding endpoint and shown in the dYdX UI. Funding is one of the main holding costs for leveraged positions."
      },
      {
        "q": "Can funding be negative?",
        "a": "Yes. When the funding rate is negative, the perp trades below the index and short positions pay long positions each hour."
      },
      {
        "q": "Is funding paid to the protocol?",
        "a": "No. Funding is a peer-to-peer transfer between long and short positions; the protocol does not keep any of it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-gmx-v2-order-execution-fee.html",
        "t": "What is the GMX V2 order execution fee, and why was my swap charged an extra fee?",
        "d": "GMX V2 charges a keeper execution fee on every order on top of the swap or position fee; you send it in ETH with the order, a keeper pays…"
      },
      {
        "h": "/qa/crypto-futures-gmx-v2-borrowing-fee-price-impact.html",
        "t": "What is GMX's borrowing fee, and how does price impact affect a GMX perp position?",
        "d": "On GMX V2 the borrowing fee accrues per second on open positions, charged only to the side with the larger open interest and calculated…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-withdraw-ibc-noble-usdc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How do I withdraw USDC from dYdX v4 to another chain?",
    "shortQ": "USDC on dYdX Chain is an IBC token issued by Noble: to withdraw, you send a withdraw action to an address on Noble (or another IBC-connected chain), and the USDC is transferred via IBC; from Noble you can move USDC to Ethereum via Noble's bridge or use CCTP routes depending on support. Withdrawals pay a fee in DYDX for gas plus the IBC transfer; the recipient address must be a valid bech32 address for the destination chain (noble1... for Noble).",
    "title": "dYdX v4 Withdraw: IBC USDC via Noble to Other Chains | AutoCat",
    "desc": "USDC on dYdX Chain is an IBC token issued by Noble: to withdraw, you send a withdraw action to an address on Noble (or another IBC-connected chain), and the USDC is transferred via IBC; from Noble…",
    "keywords": "crypto dydx v4 withdraw ibc, perps · dydx & gmx, how do i withdraw usdc from dydx v4 to another chain",
    "lede": "dYdX Chain's USDC is a Cosmos IBC representation; withdrawals are IBC transfers to the destination chain's address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "USDC on dYdX Chain is an IBC token issued by Noble: to withdraw, you send a withdraw action to an address on Noble (or another IBC-connected chain), and the USDC is transferred via IBC; from Noble you can move USDC to Ethereum via Noble's bridge or use CCTP routes depending on support."
      },
      {
        "b": "Most common cause.",
        "t": "An Ethereum 0x address is pasted as the withdrawal recipient and the transfer fails."
      },
      {
        "b": "The fix.",
        "t": "Withdraw to a Noble address you control, then bridge from Noble."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "dYdX Chain's USDC is a Cosmos IBC representation; withdrawals are IBC transfers to the destination chain's address."
        ],
        "code": {
          "lines": [
            "// withdraw to Noble (noble1...)",
            "withdraw(subaccountNumber, recipient, assetId=USDC, amount)",
            "// then Noble -> other chains via Noble routes",
            "",
            "// bech32 prefix differs: dydx1... vs noble1..."
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An Ethereum 0x address is pasted as the withdrawal recipient and the transfer fails.",
          "The withdraw is sent without enough DYDX for gas and it fails.",
          "The user expects a direct bridge to Arbitrum from dYdX Chain; it goes via Noble/IBC."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Withdraw to a Noble address you control, then bridge from Noble.",
          "Keep some DYDX for gas.",
          "Verify the bech32 prefix of the destination."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I withdraw USDC from dYdX v4 to another chain?",
        "a": "USDC on dYdX Chain is an IBC token issued by Noble: to withdraw, you send a withdraw action to an address on Noble (or another IBC-connected chain), and the USDC is transferred via IBC; from Noble you can move USDC to Ethereum via Noble's bridge or use CCTP routes depending on support. Withdrawals pay a fee in DYDX for gas plus the IBC transfer; the recipient address must be a valid bech32 address for the destination chain (noble1... for Noble)."
      },
      {
        "q": "What is Noble?",
        "a": "A Cosmos chain that issues native USDC and provides IBC connectivity and bridging to other chains."
      },
      {
        "q": "Can I withdraw straight to an Ethereum address?",
        "a": "Not directly; go through Noble and a bridge or CCTP-supported route."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-futures-adl-auto-deleveraging.html",
        "t": "What is Binance Futures ADL (auto-deleveraging), and why was my position closed?",
        "d": "ADL is Binance's last-resort step when the insurance fund cannot cover a liquidation: it force-closes the most profitable, highest-leverage…"
      },
      {
        "h": "/qa/crypto-airdrop-dydx-trading-rewards-epochs.html",
        "t": "How do dYdX v4 trading rewards work?",
        "d": "dYdX v4 pays trading rewards automatically to traders in DYDX, per block, with no claim step: the formula multiplies taker or maker volume…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-leverage-isolated-cross-margin",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How does margin work across subaccounts and positions on dYdX v4?",
    "shortQ": "On dYdX v4, all positions in a subaccount share that subaccount's USDC collateral (cross margin within the subaccount): unrealized PnL and margin of one position can support another, and a loss can liquidate the whole subaccount. Different subaccount numbers are isolated from each other. Initial margin requirements come from each market's max leverage and impact notional tiers; if the subaccount's equity falls below maintenance margin, positions are liquidated by the protocol.",
    "title": "dYdX v4 Margin: Cross Margin Within a Subaccount | AutoCat",
    "desc": "On dYdX v4, all positions in a subaccount share that subaccount's USDC collateral (cross margin within the subaccount): unrealized PnL and margin of one position can support another, and a loss can…",
    "keywords": "crypto dydx v4 leverage isolated, perps · dydx & gmx, how does margin work across subaccounts and positions on dydx v4",
    "lede": "The protocol computes subaccount equity = USDC balance + unrealized PnL; maintenance margin is derived from each position's risk parameters.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On dYdX v4, all positions in a subaccount share that subaccount's USDC collateral (cross margin within the subaccount): unrealized PnL and margin of one position can support another, and a loss can liquidate the whole subaccount."
      },
      {
        "b": "Most common cause.",
        "t": "Positions in different subaccounts are assumed to share collateral."
      },
      {
        "b": "The fix.",
        "t": "Use separate subaccounts to isolate strategies."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "The protocol computes subaccount equity = USDC balance + unrealized PnL; maintenance margin is derived from each position's risk parameters."
        ],
        "code": {
          "lines": [
            "// per subaccount",
            "equity = USDC + unrealizedPnL",
            "maintenance margin = sum(position risk)",
            "if equity < maintenance -> liquidation",
            "",
            "// subaccount numbers isolate margin"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Positions in different subaccounts are assumed to share collateral.",
          "Isolated margin per position is assumed; v4 uses cross margin per subaccount.",
          "Max leverage is assumed constant across markets/sizes."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use separate subaccounts to isolate strategies.",
          "Check each market's max leverage and risk tiers.",
          "Keep equity well above maintenance margin."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does margin work across subaccounts and positions on dYdX v4?",
        "a": "On dYdX v4, all positions in a subaccount share that subaccount's USDC collateral (cross margin within the subaccount): unrealized PnL and margin of one position can support another, and a loss can liquidate the whole subaccount. Different subaccount numbers are isolated from each other. Initial margin requirements come from each market's max leverage and impact notional tiers; if the subaccount's equity falls below maintenance margin, positions are liquidated by the protocol."
      },
      {
        "q": "Can I isolate a single position on dYdX v4?",
        "a": "Use a separate subaccount for that position; margin is shared within a subaccount."
      },
      {
        "q": "What happens if one position loses?",
        "a": "Losses reduce the subaccount equity and can liquidate other positions in the same subaccount."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      },
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-order-flags-post-only-ioc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How do post-only, IOC and reduce-only work on dYdX v4 orders?",
    "shortQ": "dYdX v4 order messages include timeInForce (IOC, GTT, FOK with a goodTilBlock/time), postOnly (maker-only, rejected if it would cross), reduceOnly (only reduces an existing position, doesn't open opposite exposure), size, price and a clientId. Post-only orders pay maker fees/rebates; IOC takes liquidity and cancels the rest. Setting reduceOnly on a closing order prevents accidental flips if the position size changed.",
    "title": "dYdX v4 Order Options: postOnly, reduceOnly, timeInForce | AutoCat",
    "desc": "dYdX v4 order messages include timeInForce (IOC, GTT, FOK with a goodTilBlock/time), postOnly (maker-only, rejected if it would cross), reduceOnly (only reduces an existing position, doesn't open…",
    "keywords": "crypto dydx v4 order flags, perps · dydx & gmx, how do post-only, ioc and reduce-only work on dydx v4 orders",
    "lede": "Order flags are part of the signed order message; the matching engine enforces them and rejects invalid combinations.",
    "short": [
      {
        "b": "The short answer.",
        "t": "dYdX v4 order messages include timeInForce (IOC, GTT, FOK with a goodTilBlock/time), postOnly (maker-only, rejected if it would cross), reduceOnly (only reduces an existing position, doesn't open opposite exposure), size, price and a clientId."
      },
      {
        "b": "Most common cause.",
        "t": "postOnly is combined with IOC and the order is rejected."
      },
      {
        "b": "The fix.",
        "t": "Use the dYdX client library to build order messages."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Order flags are part of the signed order message; the matching engine enforces them and rejects invalid combinations."
        ],
        "code": {
          "lines": [
            "// order fields",
            "side, price, size, timeInForce: IOC|GTT|FOK, goodTilBlock,",
            "postOnly, reduceOnly, clientId, orderFlags",
            "",
            "// closing orders: reduceOnly=true"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "postOnly is combined with IOC and the order is rejected.",
          "A closing order without reduceOnly flips the position when partially filled earlier.",
          "goodTilBlock is in seconds instead of blocks or missing and the order is rejected."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the dYdX client library to build order messages.",
          "Set reduceOnly for all stops/closes.",
          "Check goodTilBlock/expiry units (blocks vs seconds depending on the field)."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do post-only, IOC and reduce-only work on dYdX v4 orders?",
        "a": "dYdX v4 order messages include timeInForce (IOC, GTT, FOK with a goodTilBlock/time), postOnly (maker-only, rejected if it would cross), reduceOnly (only reduces an existing position, doesn't open opposite exposure), size, price and a clientId. Post-only orders pay maker fees/rebates; IOC takes liquidity and cancels the rest. Setting reduceOnly on a closing order prevents accidental flips if the position size changed."
      },
      {
        "q": "What does FOK mean?",
        "a": "Fill-or-kill: the order must fill entirely immediately or is cancelled."
      },
      {
        "q": "Does postOnly guarantee a maker rebate?",
        "a": "It guarantees the order rests as maker if accepted; the rebate depends on the fee tier."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        "t": "How is the liquidation price of a long or short futures position calculated?",
        "d": "For an isolated position, the liquidation price is entry minus (margin minus maintenance margin) divided by position size for a long, and…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-validator-staking-dydx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How do I stake DYDX on dYdX Chain and what rewards do I get?",
    "shortQ": "DYDX on dYdX Chain is a Cosmos staking token: holders can delegate to validators, who secure the chain, and earn staking rewards (inflation and fee share per the protocol parameters) in DYDX. Delegating uses the Cosmos staking module (via the dYdX UI or Keplr/Cosmostation); undelegating takes the unbonding period (about 14-21 days), and slashing applies for validator misbehavior. Staked DYDX is not available for trading collateral.",
    "title": "dYdX Chain Staking: Delegating DYDX to Validators | AutoCat",
    "desc": "DYDX on dYdX Chain is a Cosmos staking token: holders can delegate to validators, who secure the chain, and earn staking rewards (inflation and fee share per the protocol parameters) in DYDX.",
    "keywords": "crypto dydx v4 validator staking, perps · dydx & gmx, how do i stake dydx on dydx chain and what rewards do i get",
    "lede": "dYdX Chain uses a delegated proof-of-stake consensus; staking rewards come from inflation and transaction fees, with an unbonding period for withdrawals.",
    "short": [
      {
        "b": "The short answer.",
        "t": "DYDX on dYdX Chain is a Cosmos staking token: holders can delegate to validators, who secure the chain, and earn staking rewards (inflation and fee share per the protocol parameters) in DYDX."
      },
      {
        "b": "Most common cause.",
        "t": "Staked DYDX is assumed usable as trading margin; it is not in the subaccount balance."
      },
      {
        "b": "The fix.",
        "t": "Choose validators by uptime and commission."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "dYdX Chain uses a delegated proof-of-stake consensus; staking rewards come from inflation and transaction fees, with an unbonding period for withdrawals."
        ],
        "code": {
          "lines": [
            "// Cosmos staking",
            "delegate -> validator -> rewards in DYDX",
            "// undelegate -> unbonding period",
            "// slashing for liveness/double-sign faults"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Staked DYDX is assumed usable as trading margin; it is not in the subaccount balance.",
          "Undelegation is expected instantly.",
          "The reward APR is assumed fixed."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Choose validators by uptime and commission.",
          "Plan for the unbonding period.",
          "Keep trading collateral separate from staked DYDX."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I stake DYDX on dYdX Chain and what rewards do I get?",
        "a": "DYDX on dYdX Chain is a Cosmos staking token: holders can delegate to validators, who secure the chain, and earn staking rewards (inflation and fee share per the protocol parameters) in DYDX. Delegating uses the Cosmos staking module (via the dYdX UI or Keplr/Cosmostation); undelegating takes the unbonding period (about 14-21 days), and slashing applies for validator misbehavior. Staked DYDX is not available for trading collateral."
      },
      {
        "q": "Can staked DYDX be slashed?",
        "a": "Yes, for validator faults such as double signing or downtime beyond parameters."
      },
      {
        "q": "Are rewards auto-compounded?",
        "a": "No. Rewards accumulate as a claimable balance that you must claim and then delegate again yourself to compound."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-futures-adl-indicator-5-bars.html",
        "t": "Why is my futures ADL indicator showing five bars, and how do I lower the risk?",
        "d": "Automatic deleveraging (ADL) ranks profitable positions by how much they would contribute to closing a liquidation shortfall; five filled…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-gas-fee-dydx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How much does gas cost on dYdX v4 and why do I need DYDX?",
    "shortQ": "dYdX Chain is a Cosmos app-chain where transaction fees are paid in DYDX. Fees depend on gas used (standard Cosmos gas mechanics, with fee set in the tx); short-term order placements go through the mempool with minimal fees, while long-term orders and withdrawals cost more state/gas. A trading account needs a small DYDX balance (separate from USDC collateral) to send transactions; many dYdX frontends let users pay fees in USDC through a fee-grant/relayer flow or hold a little DYDX.",
    "title": "dYdX Chain Gas: DYDX Fees for Transactions | AutoCat",
    "desc": "dYdX Chain is a Cosmos app-chain where transaction fees are paid in DYDX. Fees depend on gas used (standard Cosmos gas mechanics, with fee set in the tx); short-term order placements go through the…",
    "keywords": "crypto dydx v4 gas fee, perps · dydx & gmx, how much does gas cost on dydx v4 and why do i need dydx",
    "lede": "Cosmos transactions declare gas and fee; validators prioritize by fee, and state-heavy operations (long-term orders) cost more gas.",
    "short": [
      {
        "b": "The short answer.",
        "t": "dYdX Chain is a Cosmos app-chain where transaction fees are paid in DYDX."
      },
      {
        "b": "Most common cause.",
        "t": "USDC collateral is expected to cover gas; gas is paid in DYDX."
      },
      {
        "b": "The fix.",
        "t": "Keep a small DYDX balance in the account for fees."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Cosmos transactions declare gas and fee; validators prioritize by fee, and state-heavy operations (long-term orders) cost more gas."
        ],
        "code": {
          "lines": [
            "// fee in DYDX",
            "fee = gasWanted * gasPrice",
            "// short-term orders: low fee",
            "// long-term/withdraw: higher gas",
            "",
            "// keep a small DYDX balance"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "USDC collateral is expected to cover gas; gas is paid in DYDX.",
          "A withdrawal fails because there is no DYDX in the wallet for fees.",
          "Gas is assumed zero for all dYdX actions."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep a small DYDX balance in the account for fees.",
          "Use the dYdX client's default fee settings.",
          "Check the fee when placing long-term orders."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much does gas cost on dYdX v4 and why do I need DYDX?",
        "a": "dYdX Chain is a Cosmos app-chain where transaction fees are paid in DYDX. Fees depend on gas used (standard Cosmos gas mechanics, with fee set in the tx); short-term order placements go through the mempool with minimal fees, while long-term orders and withdrawals cost more state/gas. A trading account needs a small DYDX balance (separate from USDC collateral) to send transactions; many dYdX frontends let users pay fees in USDC through a fee-grant/relayer flow or hold a little DYDX."
      },
      {
        "q": "Do I need DYDX to trade on dYdX v4?",
        "a": "You need DYDX for transaction fees unless your wallet/relayer pays fees for you; the collateral itself is USDC."
      },
      {
        "q": "Is gas cheap?",
        "a": "Cosmos gas fees on dYdX Chain are usually small compared with trading fees, but vary with network load."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-indexer-websocket-subaccounts",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How do I get real-time fills and positions from the dYdX v4 WebSocket?",
    "shortQ": "Subscribe on the dYdX indexer WebSocket with channel 'v4_subaccounts' and id '<address>/<subaccountNumber>' to get snapshots of the subaccount (positions, orders, fills, asset balance) and updates whenever they change. Other channels: v4_orderbooks (order book), v4_trades, v4_markets, v4_candles. For bots, the subaccounts channel is the main way to track fills and margin in real time without polling REST.",
    "title": "dYdX v4 WebSocket: v4_subaccounts Channel for Fills and Positions | AutoCat",
    "desc": "Subscribe on the dYdX indexer WebSocket with channel 'v4_subaccounts' and id '/' to get snapshots of the subaccount (positions, orders, fills, asset balance) and updates whenever they change.",
    "keywords": "crypto dydx v4 indexer websocket, perps · dydx & gmx, how do i get real-time fills and positions from the dydx v4 websocket",
    "lede": "The indexer computes subaccount state from chain events and pushes updates; the snapshot is the initial state and subsequent messages are updates.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Subscribe on the dYdX indexer WebSocket with channel 'v4_subaccounts' and id '<address>/<subaccountNumber>' to get snapshots of the subaccount (positions, orders, fills, asset balance) and updates whenever they change."
      },
      {
        "b": "Most common cause.",
        "t": "The subscription id is the address alone and the subaccount number is missing."
      },
      {
        "b": "The fix.",
        "t": "Subscribe with the address/subaccountNumber id."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The indexer computes subaccount state from chain events and pushes updates; the snapshot is the initial state and subsequent messages are updates."
        ],
        "code": {
          "lines": [
            "{ type: 'subscribe', channel: 'v4_subaccounts', id: 'dydx1.../0' }",
            "// channels: v4_subaccounts, v4_orderbooks, v4_trades, v4_markets",
            "// snapshot + updates"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The subscription id is the address alone and the subaccount number is missing.",
          "The bot applies updates without the initial snapshot and state is wrong.",
          "The connection drops without resubscribe logic."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Subscribe with the address/subaccountNumber id.",
          "Store the initial snapshot then apply updates.",
          "Reconnect and re-snapshot on disconnects."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get real-time fills and positions from the dYdX v4 WebSocket?",
        "a": "Subscribe on the dYdX indexer WebSocket with channel 'v4_subaccounts' and id '<address>/<subaccountNumber>' to get snapshots of the subaccount (positions, orders, fills, asset balance) and updates whenever they change. Other channels: v4_orderbooks (order book), v4_trades, v4_markets, v4_candles. For bots, the subaccounts channel is the main way to track fills and margin in real time without polling REST."
      },
      {
        "q": "Is the indexer WebSocket real-time?",
        "a": "It pushes updates within milliseconds of chain events, close to real time."
      },
      {
        "q": "Can I place orders over WebSocket?",
        "a": "Order placement typically goes through the indexer's order endpoint or chain tx; check the client library."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-gmx-v2-order-execution-fee.html",
        "t": "What is the GMX V2 order execution fee, and why was my swap charged an extra fee?",
        "d": "GMX V2 charges a keeper execution fee on every order on top of the swap or position fee; you send it in ETH with the order, a keeper pays…"
      },
      {
        "h": "/qa/crypto-futures-gmx-v2-borrowing-fee-price-impact.html",
        "t": "What is GMX's borrowing fee, and how does price impact affect a GMX perp position?",
        "d": "On GMX V2 the borrowing fee accrues per second on open positions, charged only to the side with the larger open interest and calculated…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-deposit-noble-ibc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How do I deposit USDC into dYdX v4?",
    "shortQ": "dYdX Chain uses IBC USDC from Noble as collateral: you can deposit by transferring USDC from Noble (IBC) to your dYdX Chain address (dydx1...), or through the dYdX frontend's deposit flow, which routes from Ethereum/other chains via a bridge (often using Squid/other routers to Noble and then IBC to dYdX). After the transfer confirms, the USDC appears in subaccount 0's balance and can be traded; it is not available on other subaccounts unless transferred.",
    "title": "dYdX v4 Deposit: USDC via Noble IBC or Bridge | AutoCat",
    "desc": "dYdX Chain uses IBC USDC from Noble as collateral: you can deposit by transferring USDC from Noble (IBC) to your dYdX Chain address (dydx1...), or through the dYdX frontend's deposit flow, which…",
    "keywords": "crypto dydx v4 deposit noble, perps · dydx & gmx, how do i deposit usdc into dydx v4",
    "lede": "Deposits are IBC transfers of the Noble-issued USDC to the user's dYdX address; the chain credits the subaccount USDC balance.",
    "short": [
      {
        "b": "The short answer.",
        "t": "dYdX Chain uses IBC USDC from Noble as collateral: you can deposit by transferring USDC from Noble (IBC) to your dYdX Chain address (dydx1...), or through the dYdX frontend's deposit flow, which routes from Ethereum/other chains via a bridge (often using Squid/other routers to Noble and then IBC to dYdX)."
      },
      {
        "b": "Most common cause.",
        "t": "USDC is sent from Ethereum directly to dydx1... without a bridge route and is lost."
      },
      {
        "b": "The fix.",
        "t": "Use the dYdX frontend's deposit flow or send USDC from Noble via IBC."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Deposits are IBC transfers of the Noble-issued USDC to the user's dYdX address; the chain credits the subaccount USDC balance."
        ],
        "code": {
          "lines": [
            "// dydx address: dydx1...",
            "// from Noble: IBC transfer USDC -> dydx1...",
            "// frontend deposit route uses bridge",
            "",
            "// credited to subaccount 0"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "USDC is sent from Ethereum directly to dydx1... without a bridge route and is lost.",
          "The deposit is expected on subaccount 1; it goes to subaccount 0.",
          "Deposit doesn't arrive because the source chain's USDC isn't the Noble IBC representation."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the dYdX frontend's deposit flow or send USDC from Noble via IBC.",
          "Verify the bech32 destination address.",
          "Check the subaccount balance after confirmation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I deposit USDC into dYdX v4?",
        "a": "dYdX Chain uses IBC USDC from Noble as collateral: you can deposit by transferring USDC from Noble (IBC) to your dYdX Chain address (dydx1...), or through the dYdX frontend's deposit flow, which routes from Ethereum/other chains via a bridge (often using Squid/other routers to Noble and then IBC to dYdX). After the transfer confirms, the USDC appears in subaccount 0's balance and can be traded; it is not available on other subaccounts unless transferred."
      },
      {
        "q": "Can I deposit other tokens?",
        "a": "dYdX v4 perps collateral is USDC only; other tokens must be swapped to USDC."
      },
      {
        "q": "How long does a deposit take?",
        "a": "IBC transfers are fast (seconds to a minute); bridges from Ethereum take longer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      },
      {
        "h": "/qa/crypto-futures-insurance-fund-purpose.html",
        "t": "What is the futures insurance fund, and when is it used?",
        "d": "The insurance fund is a venue-owned pool of money that absorbs losses when a liquidated position cannot be closed at a price better than…"
      }
    ]
  },
  {
    "slug": "crypto-dydx-v4-taker-maker-fee-tier",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "What are dYdX v4 trading fees and volume tiers?",
    "shortQ": "dYdX v4 fees are maker/taker rates tiered by 30-day trading volume (and sometimes DYDX staking): taker fees start at around 0.05% and fall to about 0.02-0.01% at high volume tiers, maker fees are around 0.02% at the base tier, with rebates at the top tiers; there may be minimum fees per order. Fee tiers are set by dYdX governance and can change; the UI shows your current tier and next threshold.",
    "title": "dYdX v4 Fees: Maker/Taker Tiers by 30-Day Volume | AutoCat",
    "desc": "dYdX v4 fees are maker/taker rates tiered by 30-day trading volume (and sometimes DYDX staking): taker fees start at around 0.05% and fall to about 0.02-0.01% at high volume tiers, maker fees are…",
    "keywords": "crypto dydx v4 taker maker, perps · dydx & gmx, what are dydx v4 trading fees and volume tiers",
    "lede": "The protocol's fee parameters map volume tiers to maker/taker rates and are applied when a fill is recorded in state.",
    "short": [
      {
        "b": "The short answer.",
        "t": "dYdX v4 fees are maker/taker rates tiered by 30-day trading volume (and sometimes DYDX staking): taker fees start at around 0.05% and fall to about 0.02-0.01% at high volume tiers, maker fees are around 0.02% at the base tier, with rebates at the top tiers; there may be minimum fees per order."
      },
      {
        "b": "Most common cause.",
        "t": "dYdX fees are assumed zero (decentralized); they are charged per fill."
      },
      {
        "b": "The fix.",
        "t": "Check your fee tier on dYdX before high-frequency trading."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "The protocol's fee parameters map volume tiers to maker/taker rates and are applied when a fill is recorded in state."
        ],
        "code": {
          "lines": [
            "// fee tiers table: 30-day volume -> maker/taker",
            "// base: ~0.02% maker, 0.05% taker (check current)",
            "// high volume: rebates (negative maker fee)",
            "",
            "// UI: portfolio -> fee tier"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "dYdX fees are assumed zero (decentralized); they are charged per fill.",
          "The tier is assumed to update immediately after a trade; it is based on rolling 30-day volume.",
          "Maker/taker is determined by order price; it is determined by whether the order adds or removes liquidity."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check your fee tier on dYdX before high-frequency trading.",
          "Use post-only orders to get maker fees/rebates.",
          "Compare all-in trading costs including gas."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are dYdX v4 trading fees and volume tiers?",
        "a": "dYdX v4 fees are maker/taker rates tiered by 30-day trading volume (and sometimes DYDX staking): taker fees start at around 0.05% and fall to about 0.02-0.01% at high volume tiers, maker fees are around 0.02% at the base tier, with rebates at the top tiers; there may be minimum fees per order. Fee tiers are set by dYdX governance and can change; the UI shows your current tier and next threshold."
      },
      {
        "q": "Is there a fee to place an order?",
        "a": "Placing an order may cost gas (DYDX) or a small fee; the trading fee is charged on fills."
      },
      {
        "q": "Does staking DYDX lower fees?",
        "a": "Some tiers/configurations include staking-based discounts; check the current fee schedule."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-dydx-v4-usdc-ibc-deposit.html",
        "t": "Why didn't my USDC deposit arrive on dYdX v4, or why does it say the IBC transfer failed?",
        "d": "dYdX v4 is its own Cosmos chain and takes USDC bridged over IBC from Noble, not an ERC-20 transfer from Ethereum or Arbitrum; a withdrawal…"
      },
      {
        "h": "/qa/crypto-futures-insurance-fund-purpose.html",
        "t": "What is the futures insurance fund, and when is it used?",
        "d": "The insurance fund is a venue-owned pool of money that absorbs losses when a liquidated position cannot be closed at a price better than…"
      }
    ]
  },
  {
    "slug": "crypto-gmx-v2-market-order-execution",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How does a GMX v2 market order execute through the ExchangeRouter?",
    "shortQ": "A GMX v2 order is two transactions: you call ExchangeRouter.createOrder (e.g., createIncreasePositionMarketOrder) with the market, collateral, size delta, acceptable price and an execution fee (ETH paid to the keeper), then a keeper executes the order using Chainlink Data Streams prices and calls the ExchangeRouter/OrderHandler to settle it. Execution fee is refunded if unused; if the order cannot execute within the acceptable price, it is cancelled and you get your funds back (minus execution cost).",
    "title": "GMX v2 Market Order: ExchangeRouter, Keeper and Execution Fee | AutoCat",
    "desc": "A GMX v2 order is two transactions: you call ExchangeRouter.createOrder (e.g., createIncreasePositionMarketOrder) with the market, collateral, size delta, acceptable price and an execution fee (ETH…",
    "keywords": "crypto gmx v2 market order, perps · dydx & gmx, how does a gmx v2 market order execute through the exchangerouter",
    "lede": "GMX v2 uses a request/execution model: the order is stored in the DataStore, then a keeper fetches the oracle price and executes it, with slippage checks against acceptablePrice.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A GMX v2 order is two transactions: you call ExchangeRouter.createOrder (e.g., createIncreasePositionMarketOrder) with the market, collateral, size delta, acceptable price and an execution fee (ETH paid to the keeper), then a keeper executes the order using Chainlink Data Streams prices and calls the ExchangeRouter/OrderHandler to settle it."
      },
      {
        "b": "Most common cause.",
        "t": "The acceptable price is set to 0 (or an impossible value) and the order is cancelled."
      },
      {
        "b": "The fix.",
        "t": "Use the GMX SDK/app to build order params."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "GMX v2 uses a request/execution model: the order is stored in the DataStore, then a keeper fetches the oracle price and executes it, with slippage checks against acceptablePrice."
        ],
        "code": {
          "lines": [
            "exchangeRouter.createOrder({",
            "  addresses: { receiver, callbackContract, uiFeeReceiver, market, initialCollateralToken, swapPath },",
            "  numbers: { sizeDeltaUsd, acceptablePrice, triggerPrice, collateralDeltaAmount, ... },",
            "  orderType: MarketIncrease, executionFee, ...",
            "})",
            "// keeper: executeOrder(orderKey)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The acceptable price is set to 0 (or an impossible value) and the order is cancelled.",
          "The execution fee is too low and keepers don't execute the order.",
          "Order is sent with msg.value too small and creation reverts."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the GMX SDK/app to build order params.",
          "Set acceptablePrice with realistic slippage and a sufficient execution fee.",
          "Monitor order status for execution or cancellation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a GMX v2 market order execute through the ExchangeRouter?",
        "a": "A GMX v2 order is two transactions: you call ExchangeRouter.createOrder (e.g., createIncreasePositionMarketOrder) with the market, collateral, size delta, acceptable price and an execution fee (ETH paid to the keeper), then a keeper executes the order using Chainlink Data Streams prices and calls the ExchangeRouter/OrderHandler to settle it. Execution fee is refunded if unused; if the order cannot execute within the acceptable price, it is cancelled and you get your funds back (minus execution cost)."
      },
      {
        "q": "What happens if the order is cancelled?",
        "a": "You receive the collateral back minus the execution fee/gas; the position is not opened."
      },
      {
        "q": "Who executes the order?",
        "a": "Keepers (off-chain bots) execute orders and receive the execution fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-adl-indicator-5-bars.html",
        "t": "Why is my futures ADL indicator showing five bars, and how do I lower the risk?",
        "d": "Automatic deleveraging (ADL) ranks profitable positions by how much they would contribute to closing a liquidation shortfall; five filled…"
      },
      {
        "h": "/qa/crypto-airdrop-dydx-trading-rewards-epochs.html",
        "t": "How do dYdX v4 trading rewards work?",
        "d": "dYdX v4 pays trading rewards automatically to traders in DYDX, per block, with no claim step: the formula multiplies taker or maker volume…"
      }
    ]
  },
  {
    "slug": "crypto-gmx-v2-limit-order-trigger-price",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How do limit and stop orders work on GMX v2?",
    "shortQ": "GMX v2 supports increase/decrease orders of type Market, Limit and Stop: a Limit order has a trigger price at which it becomes acceptable (e.g., buy below a price), and a Stop order triggers when the oracle price crosses the trigger (e.g., stop-loss). Orders are stored with the trigger price and executed by keepers when Chainlink Data Streams prices meet the condition; if the price gaps, the acceptable price/slippage limit protects you. Each order carries an execution fee.",
    "title": "GMX v2 Limit and Stop Orders: Trigger Price and Order Types | AutoCat",
    "desc": "GMX v2 supports increase/decrease orders of type Market, Limit and Stop: a Limit order has a trigger price at which it becomes acceptable (e.g., buy below a price), and a Stop order triggers when the…",
    "keywords": "crypto gmx v2 limit order, perps · dydx & gmx, how do limit and stop orders work on gmx v2",
    "lede": "Limit/Stop orders sit in the DataStore until a keeper observes the trigger condition from oracle prices and executes; execution is still subject to acceptable price checks.",
    "short": [
      {
        "b": "The short answer.",
        "t": "GMX v2 supports increase/decrease orders of type Market, Limit and Stop: a Limit order has a trigger price at which it becomes acceptable (e.g., buy below a price), and a Stop order triggers when the oracle price crosses the trigger (e.g., stop-loss)."
      },
      {
        "b": "Most common cause.",
        "t": "A stop-loss is executed far from the trigger in a gap; acceptable price limits fill or cancels."
      },
      {
        "b": "The fix.",
        "t": "Set trigger and acceptable prices with slippage margin."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Limit/Stop orders sit in the DataStore until a keeper observes the trigger condition from oracle prices and executes; execution is still subject to acceptable price checks."
        ],
        "code": {
          "lines": [
            "orderType: LimitIncrease | StopIncrease | LimitDecrease | StopDecrease",
            "triggerPrice: ...",
            "acceptablePrice: ...",
            "// executed by keeper when trigger met"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A stop-loss is executed far from the trigger in a gap; acceptable price limits fill or cancels.",
          "The order is assumed to execute instantly at the trigger price.",
          "The execution fee is omitted and the order never executes."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set trigger and acceptable prices with slippage margin.",
          "Pay an adequate execution fee.",
          "Monitor open orders and their status in the GMX UI."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do limit and stop orders work on GMX v2?",
        "a": "GMX v2 supports increase/decrease orders of type Market, Limit and Stop: a Limit order has a trigger price at which it becomes acceptable (e.g., buy below a price), and a Stop order triggers when the oracle price crosses the trigger (e.g., stop-loss). Orders are stored with the trigger price and executed by keepers when Chainlink Data Streams prices meet the condition; if the price gaps, the acceptable price/slippage limit protects you. Each order carries an execution fee."
      },
      {
        "q": "Can a limit order fill at a worse price?",
        "a": "No; execution enforces the acceptable price, otherwise it is cancelled."
      },
      {
        "q": "Are stop orders guaranteed in a crash?",
        "a": "No; in fast moves the oracle price may gap and the order executes at the available price or is cancelled."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      }
    ]
  },
  {
    "slug": "crypto-gmx-v2-funding-fee-borrowing-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "What are borrowing fees and funding fees on GMX v2?",
    "shortQ": "GMX v2 positions pay two periodic fees: a borrowing fee (charged hourly as a percentage of the position size, based on the utilization of the pool for that side) and a funding fee that balances long and short open interest (when one side is larger, it pays the other and pays a fee). These fees are deducted from your collateral over time, so a position held for days can lose more than the price move suggests. The current rates are shown in the UI's fee breakdown before opening.",
    "title": "GMX v2 Fees: Hourly Borrowing Fee and Funding Fee | AutoCat",
    "desc": "GMX v2 positions pay two periodic fees: a borrowing fee (charged hourly as a percentage of the position size, based on the utilization of the pool for that side) and a funding fee that balances long…",
    "keywords": "crypto gmx v2 funding fee, perps · dydx & gmx, what are borrowing fees and funding fees on gmx v2",
    "lede": "Borrowing fees compensate GM pools for liquidity utilization; funding fees depend on the long/short imbalance of each market and accrue per second.",
    "short": [
      {
        "b": "The short answer.",
        "t": "GMX v2 positions pay two periodic fees: a borrowing fee (charged hourly as a percentage of the position size, based on the utilization of the pool for that side) and a funding fee that balances long and short open interest (when one side is larger, it pays the other and pays a fee)."
      },
      {
        "b": "Most common cause.",
        "t": "Holding a leveraged position is assumed to cost only the entry fee."
      },
      {
        "b": "The fix.",
        "t": "Check the fee breakdown in the GMX UI before opening a position."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Borrowing fees compensate GM pools for liquidity utilization; funding fees depend on the long/short imbalance of each market and accrue per second."
        ],
        "code": {
          "lines": [
            "borrowingFeePerHour = positionSize * borrowRate(hourly)",
            "fundingFee = positionSize * fundingRate (long/short imbalance)",
            "// both accruing per second on collateral"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Holding a leveraged position is assumed to cost only the entry fee.",
          "The borrowing fee is assumed fixed; it rises with pool utilization.",
          "Funding fee is assumed the same for longs and shorts."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the fee breakdown in the GMX UI before opening a position.",
          "Avoid holding heavily utilized positions long-term.",
          "Include borrowing/funding fees in your PnL calculation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are borrowing fees and funding fees on GMX v2?",
        "a": "GMX v2 positions pay two periodic fees: a borrowing fee (charged hourly as a percentage of the position size, based on the utilization of the pool for that side) and a funding fee that balances long and short open interest (when one side is larger, it pays the other and pays a fee). These fees are deducted from your collateral over time, so a position held for days can lose more than the price move suggests. The current rates are shown in the UI's fee breakdown before opening."
      },
      {
        "q": "Where are fees deducted from?",
        "a": "They reduce your position's collateral and can trigger liquidation if collateral erodes."
      },
      {
        "q": "Can the borrowing fee be negative?",
        "a": "Some pools/configs have negative borrowing fees (rebates) to encourage balancing; check the current parameters."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      }
    ]
  },
  {
    "slug": "crypto-gmx-v2-gm-pool-deposit-withdraw",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How does depositing into a GM pool work on GMX v2?",
    "shortQ": "GM tokens represent a share of a GMX v2 liquidity pool (e.g., the ETH/USD market's pool of ETH and USDC). You deposit one or more of the pool's tokens via the ExchangeRouter (createDeposit) and receive GM tokens; you can withdraw by burning GM tokens for the pool's tokens (createWithdrawal). Deposits/withdrawals pay fees (a share of the fee to the pool's other LPs as price impact) and are executed by keepers; GM tokens can also be used as collateral. LP PnL comes from trading fees, swap fees and trader losses, minus trader profits.",
    "title": "GMX v2 GM Pools: GM Token, Deposit and Withdraw Fees | AutoCat",
    "desc": "GM tokens represent a share of a GMX v2 liquidity pool (e.g., the ETH/USD market's pool of ETH and USDC).",
    "keywords": "crypto gmx v2 gm pool, perps · dydx & gmx, how does depositing into a gm pool work on gmx v2",
    "lede": "GM pools are multi-token AMM-ish liquidity for perp trading; GM token price rises/falls with pool value per share.",
    "short": [
      {
        "b": "The short answer.",
        "t": "GM tokens represent a share of a GMX v2 liquidity pool (e.g., the ETH/USD market's pool of ETH and USDC)."
      },
      {
        "b": "Most common cause.",
        "t": "GM is assumed to be a stable yield token; its value changes with trader PnL."
      },
      {
        "b": "The fix.",
        "t": "Check the GM pool composition and fee breakdown before depositing."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "GM pools are multi-token AMM-ish liquidity for perp trading; GM token price rises/falls with pool value per share."
        ],
        "code": {
          "lines": [
            "exchangeRouter.createDeposit(...)  // tokens -> GM",
            "exchangeRouter.createWithdrawal(...) // GM -> tokens",
            "// fees: deposit/withdraw fee + price impact to LPs"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "GM is assumed to be a stable yield token; its value changes with trader PnL.",
          "A single-token deposit is assumed to have no fee; single-sided deposits pay higher price impact/fees.",
          "Withdrawal is assumed instant; keepers execute it."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the GM pool composition and fee breakdown before depositing.",
          "Prefer depositing balanced token amounts to reduce fee.",
          "Monitor the pool's fee APR and trader PnL."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does depositing into a GM pool work on GMX v2?",
        "a": "GM tokens represent a share of a GMX v2 liquidity pool (e.g., the ETH/USD market's pool of ETH and USDC). You deposit one or more of the pool's tokens via the ExchangeRouter (createDeposit) and receive GM tokens; you can withdraw by burning GM tokens for the pool's tokens (createWithdrawal). Deposits/withdrawals pay fees (a share of the fee to the pool's other LPs as price impact) and are executed by keepers; GM tokens can also be used as collateral. LP PnL comes from trading fees, swap fees and trader losses, minus trader profits."
      },
      {
        "q": "Do GM LPs lose when traders win?",
        "a": "Yes; trader profits are paid from the pool, balanced by fees and trader losses."
      },
      {
        "q": "Can GM tokens be used as collateral?",
        "a": "Yes, GM tokens are accepted as collateral in GMX markets (with a haircut/risk parameters)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        "t": "How is the liquidation price of a long or short futures position calculated?",
        "d": "For an isolated position, the liquidation price is entry minus (margin minus maintenance margin) divided by position size for a long, and…"
      }
    ]
  },
  {
    "slug": "crypto-gmx-v2-swap-fee-price-impact",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How are swap fees and price impact calculated on GMX v2?",
    "shortQ": "Swapping on GMX v2 happens against GM pools through the ExchangeRouter (swap call). You pay a swap fee (a percentage of the amount, set per market) plus price impact: when your swap makes the pool more imbalanced you pay positive price impact (which goes to LPs), and when it rebalances the pool you get a rebate (negative price impact, up to a limit). You also pay an execution fee for the keeper.",
    "title": "GMX v2 Swaps: Swap Fee, Price Impact and Pool Imbalance | AutoCat",
    "desc": "Swapping on GMX v2 happens against GM pools through the ExchangeRouter (swap call). You pay a swap fee (a percentage of the amount, set per market) plus price impact: when your swap makes the pool…",
    "keywords": "crypto gmx v2 swap fee, perps · dydx & gmx, how are swap fees and price impact calculated on gmx v2",
    "lede": "GMX v2's fee math splits a swap fee and a price impact based on the pool's token weights; price impact is priced so LPs are compensated for imbalance.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Swapping on GMX v2 happens against GM pools through the ExchangeRouter (swap call)."
      },
      {
        "b": "Most common cause.",
        "t": "A rebalancing swap is assumed to get a rebate always; it depends on pool weights."
      },
      {
        "b": "The fix.",
        "t": "Use the GMX app's quote which shows swap fee, price impact and execution fee."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "GMX v2's fee math splits a swap fee and a price impact based on the pool's token weights; price impact is priced so LPs are compensated for imbalance."
        ],
        "code": {
          "lines": [
            "swapFee = amountIn * swapFeeFactor",
            "priceImpact = f(pool imbalance change, weight)",
            "// rebalancing swaps can get negative price impact (rebate)",
            "// + execution fee (ETH)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A rebalancing swap is assumed to get a rebate always; it depends on pool weights.",
          "Only the swap fee is considered and price impact is ignored.",
          "The execution fee is forgotten."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the GMX app's quote which shows swap fee, price impact and execution fee.",
          "Split large swaps or wait for better pool balance.",
          "Check the price impact sign for rebates."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are swap fees and price impact calculated on GMX v2?",
        "a": "Swapping on GMX v2 happens against GM pools through the ExchangeRouter (swap call). You pay a swap fee (a percentage of the amount, set per market) plus price impact: when your swap makes the pool more imbalanced you pay positive price impact (which goes to LPs), and when it rebalances the pool you get a rebate (negative price impact, up to a limit). You also pay an execution fee for the keeper."
      },
      {
        "q": "What is price impact?",
        "a": "A fee based on how your trade changes the pool's token balance/imbalance, compensating LPs for the risk."
      },
      {
        "q": "Can price impact be negative?",
        "a": "Yes, swaps that improve pool balance can receive a rebate (negative price impact)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-futures-adl-auto-deleveraging.html",
        "t": "What is Binance Futures ADL (auto-deleveraging), and why was my position closed?",
        "d": "ADL is Binance's last-resort step when the insurance fund cannot cover a liquidation: it force-closes the most profitable, highest-leverage…"
      },
      {
        "h": "/qa/crypto-futures-dydx-v4-hourly-funding-rate.html",
        "t": "How does dYdX v4 set its hourly funding rate?",
        "d": "dYdX v4 samples a premium from its order book roughly once a minute — comparing the impact bid and impact ask against the index price —…"
      }
    ]
  },
  {
    "slug": "crypto-gmx-v2-position-router-collateral",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How do I manage collateral and leverage on a GMX v2 position?",
    "shortQ": "A GMX v2 position has collateral (one of the pool's tokens, e.g. USDC or ETH) and a size (notional). You can add collateral or remove collateral with dedicated orders (createIncreasePosition with collateralDelta but no sizeDelta adds collateral; createDecreasePosition removes collateral or closes part of the position). Leverage = size / collateral value; removing collateral raises leverage and lowers the liquidation price buffer, requiring the position to remain above maintenance margin.",
    "title": "GMX v2 Position Collateral: Add or Remove Collateral Orders | AutoCat",
    "desc": "A GMX v2 position has collateral (one of the pool's tokens, e.g. USDC or ETH) and a size (notional).",
    "keywords": "crypto gmx v2 position router, perps · dydx & gmx, how do i manage collateral and leverage on a gmx v2 position",
    "lede": "Positions are stored per (account, market, collateral token, direction); collateral adjustments are orders executed by keepers like any other order.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A GMX v2 position has collateral (one of the pool's tokens, e.g."
      },
      {
        "b": "Most common cause.",
        "t": "Removing collateral is expected to have no effect on leverage."
      },
      {
        "b": "The fix.",
        "t": "Use the GMX UI's 'Adjust collateral' controls."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Positions are stored per (account, market, collateral token, direction); collateral adjustments are orders executed by keepers like any other order."
        ],
        "code": {
          "lines": [
            "// add collateral: Increase order, collateralDelta>0, sizeDelta=0",
            "// remove: Decrease order, collateralDelta>0, sizeDelta=0 (or partial close)",
            "// leverage = size / collateralValue"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Removing collateral is expected to have no effect on leverage.",
          "Collateral token changes (same market, different token) create a new position or require fee.",
          "The order type is wrong (market vs limit) and the change doesn't execute."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the GMX UI's 'Adjust collateral' controls.",
          "Keep leverage moderate relative to volatility.",
          "Check the position's liquidation price after changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I manage collateral and leverage on a GMX v2 position?",
        "a": "A GMX v2 position has collateral (one of the pool's tokens, e.g. USDC or ETH) and a size (notional). You can add collateral or remove collateral with dedicated orders (createIncreasePosition with collateralDelta but no sizeDelta adds collateral; createDecreasePosition removes collateral or closes part of the position). Leverage = size / collateral value; removing collateral raises leverage and lowers the liquidation price buffer, requiring the position to remain above maintenance margin."
      },
      {
        "q": "Does changing collateral open a new position?",
        "a": "Adding/removing the same collateral token adjusts the existing position; switching token may create a new position."
      },
      {
        "q": "What is maintenance margin?",
        "a": "The minimum collateral ratio the position needs; below it, the position can be liquidated."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-dydx-v4-usdc-ibc-deposit.html",
        "t": "Why didn't my USDC deposit arrive on dYdX v4, or why does it say the IBC transfer failed?",
        "d": "dYdX v4 is its own Cosmos chain and takes USDC bridged over IBC from Noble, not an ERC-20 transfer from Ethereum or Arbitrum; a withdrawal…"
      },
      {
        "h": "/qa/crypto-binance-futures-adl-auto-deleveraging.html",
        "t": "What is Binance Futures ADL (auto-deleveraging), and why was my position closed?",
        "d": "ADL is Binance's last-resort step when the insurance fund cannot cover a liquidation: it force-closes the most profitable, highest-leverage…"
      }
    ]
  },
  {
    "slug": "crypto-gmx-v2-liquidation-price-chainlink",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How is the liquidation price calculated on GMX v2?",
    "shortQ": "A GMX v2 position is liquidated when its collateral (after PnL and fees) falls below the maintenance margin requirement (a fraction of position size, e.g., 1-2%). Liquidation uses Chainlink Data Streams prices via keepers; the liquidation price depends on collateral, size, the maintenance margin factor and the collateral token's price. Because fees accrue and oracle prices move, the actual liquidation can happen at a slightly different price than the UI estimate.",
    "title": "GMX v2 Liquidation: Maintenance Margin and Oracle Price | AutoCat",
    "desc": "A GMX v2 position is liquidated when its collateral (after PnL and fees) falls below the maintenance margin requirement (a fraction of position size, e.g., 1-2%).",
    "keywords": "crypto gmx v2 liquidation price, perps · dydx & gmx, how is the liquidation price calculated on gmx v2",
    "lede": "The DataStore holds position keys and fee factors; keepers check positions using oracle prices and liquidate when the collateral falls below the maintenance amount.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A GMX v2 position is liquidated when its collateral (after PnL and fees) falls below the maintenance margin requirement (a fraction of position size, e.g., 1-2%)."
      },
      {
        "b": "Most common cause.",
        "t": "Liquidation price is treated as exact; it shifts with fees and collateral price."
      },
      {
        "b": "The fix.",
        "t": "Check the liquidation price shown in the GMX UI and add a buffer."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The DataStore holds position keys and fee factors; keepers check positions using oracle prices and liquidate when the collateral falls below the maintenance amount."
        ],
        "code": {
          "lines": [
            "maintenanceMargin = positionSize * maintenanceMarginFactor",
            "liquidatable if collateralValue + pnl - fees < maintenanceMargin",
            "// liquidation price ~ entry +/- f(collateral, size, mm)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Liquidation price is treated as exact; it shifts with fees and collateral price.",
          "The position is assumed to use the mark price; GMX uses oracle prices from Chainlink data streams.",
          "Maintenance margin is assumed to be zero; it is a percentage of size."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the liquidation price shown in the GMX UI and add a buffer.",
          "Set stop losses above the liquidation price.",
          "Avoid maximum leverage in volatile markets."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the liquidation price calculated on GMX v2?",
        "a": "A GMX v2 position is liquidated when its collateral (after PnL and fees) falls below the maintenance margin requirement (a fraction of position size, e.g., 1-2%). Liquidation uses Chainlink Data Streams prices via keepers; the liquidation price depends on collateral, size, the maintenance margin factor and the collateral token's price. Because fees accrue and oracle prices move, the actual liquidation can happen at a slightly different price than the UI estimate."
      },
      {
        "q": "What price is used for GMX liquidations?",
        "a": "Chainlink Data Streams oracle prices for the market's tokens."
      },
      {
        "q": "Can liquidity be added to avoid liquidation?",
        "a": "Yes; adding collateral lowers leverage and moves the liquidation price."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      },
      {
        "h": "/qa/crypto-futures-adl-indicator-5-bars.html",
        "t": "Why is my futures ADL indicator showing five bars, and how do I lower the risk?",
        "d": "Automatic deleveraging (ADL) ranks profitable positions by how much they would contribute to closing a liquidation shortfall; five filled…"
      }
    ]
  },
  {
    "slug": "crypto-gmx-v2-chainlink-data-streams-gasless",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · dYdX & GMX",
    "question": "How does GMX v2 use Chainlink Data Streams for prices?",
    "shortQ": "GMX v2 uses Chainlink Data Streams (a pull-based oracle): the price is not stored continuously on-chain but fetched by the keeper at execution time as a signed report, verified on-chain, and used for the order execution. That's why orders have an execution fee and are processed by keepers. If the report is stale or the price is outside the acceptable slippage, the order is cancelled. Other oracle types may be used on some deployments (e.g., Chainlink Data Feeds or custom feeds).",
    "title": "GMX v2 Oracle: Chainlink Data Streams Pull Prices | AutoCat",
    "desc": "GMX v2 uses Chainlink Data Streams (a pull-based oracle): the price is not stored continuously on-chain but fetched by the keeper at execution time as a signed report, verified on-chain, and used for…",
    "keywords": "crypto gmx v2 chainlink data, perps · dydx & gmx, how does gmx v2 use chainlink data streams for prices",
    "lede": "Data Streams deliver signed reports off-chain; the GMX oracle contract verifies the report's signature and timestamp when an order or liquidation executes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "GMX v2 uses Chainlink Data Streams (a pull-based oracle): the price is not stored continuously on-chain but fetched by the keeper at execution time as a signed report, verified on-chain, and used for the order execution."
      },
      {
        "b": "Most common cause.",
        "t": "GMX v2 prices are assumed to be traditional on-chain feeds updated on a heartbeat."
      },
      {
        "b": "The fix.",
        "t": "Pay enough execution fee for keepers to fetch and submit the report."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Data Streams deliver signed reports off-chain; the GMX oracle contract verifies the report's signature and timestamp when an order or liquidation executes."
        ],
        "code": {
          "lines": [
            "// keeper flow",
            "fetch signed report -> verify on-chain -> execute order with price",
            "// stale/missing report -> order not executed",
            "// slippage -> acceptablePrice check"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "GMX v2 prices are assumed to be traditional on-chain feeds updated on a heartbeat.",
          "The execution fee is omitted thinking the oracle updates free.",
          "Data streams are assumed to guarantee execution at the quoted price."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pay enough execution fee for keepers to fetch and submit the report.",
          "Set acceptable price/slippage tolerances.",
          "Check the GMX docs for the oracle used on your chain."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does GMX v2 use Chainlink Data Streams for prices?",
        "a": "GMX v2 uses Chainlink Data Streams (a pull-based oracle): the price is not stored continuously on-chain but fetched by the keeper at execution time as a signed report, verified on-chain, and used for the order execution. That's why orders have an execution fee and are processed by keepers. If the report is stale or the price is outside the acceptable slippage, the order is cancelled. Other oracle types may be used on some deployments (e.g., Chainlink Data Feeds or custom feeds)."
      },
      {
        "q": "What happens if the oracle price is stale?",
        "a": "The keeper uses a fresh report; if it can't get one, the order waits or is cancelled."
      },
      {
        "q": "Why do orders take a few seconds?",
        "a": "A keeper must fetch the signed price report and submit the execution transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-insurance-fund-purpose.html",
        "t": "What is the futures insurance fund, and when is it used?",
        "d": "The insurance fund is a venue-owned pool of money that absorbs losses when a liquidated position cannot be closed at a price better than…"
      },
      {
        "h": "/qa/crypto-airdrop-dydx-trading-rewards-epochs.html",
        "t": "How do dYdX v4 trading rewards work?",
        "d": "dYdX v4 pays trading rewards automatically to traders in DYDX, per block, with no claim step: the formula multiplies taker or maker volume…"
      }
    ]
  },
  {
    "slug": "crypto-perp-funding-premium-index-formula",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "How is the perpetual funding rate calculated from the premium index?",
    "shortQ": "On most exchanges the funding rate = premium index + clamp(interest rate − premium index, −0.05%, +0.05%) for an 8-hour interval. The premium index measures how far the perp is from the index: P = [max(0, impact bid − index) − max(0, index − impact ask)] / index, using the impact bid/ask (the price for a fixed notional, e.g. $10k) rather than the best bid/ask. This keeps funding tied to where real size can trade, and the clamp limits the interest component's influence.",
    "title": "Perp Funding Rate: Premium Index, Interest Rate and Clamp | AutoCat",
    "desc": "On most exchanges the funding rate = premium index + clamp(interest rate − premium index, −0.05%, +0.05%) for an 8-hour interval.",
    "keywords": "crypto perp funding premium index, perps · funding & basis, how is the perpetual funding rate calculated from the premium index",
    "lede": "The premium index and interest rate are sampled frequently and averaged over the interval to produce the funding rate applied at the funding timestamp.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On most exchanges the funding rate = premium index + clamp(interest rate − premium index, −0.05%, +0.05%) for an 8-hour interval."
      },
      {
        "b": "Most common cause.",
        "t": "The premium is computed from the last price or mid price instead of the impact bid/ask."
      },
      {
        "b": "The fix.",
        "t": "Check the exchange's formula since caps and intervals differ."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "The premium index and interest rate are sampled frequently and averaged over the interval to produce the funding rate applied at the funding timestamp."
        ],
        "code": {
          "lines": [
            "impactBid/Ask = price for a fixed quote notional (e.g. 10,000 USDT)",
            "premiumIndex = (max(0, impactBid - index) - max(0, index - impactAsk)) / index",
            "fundingRate = premiumIndex + clamp(interestRate - premiumIndex, -0.0005, 0.0005)",
            "",
            "// payment = positionNotional * fundingRate"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The premium is computed from the last price or mid price instead of the impact bid/ask.",
          "The clamp is ignored and the interest component is assumed to dominate.",
          "The funding rate is assumed to be a per-year rate; it is per interval (often 8h)."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the exchange's formula since caps and intervals differ.",
          "Use the funding rate × notional to estimate the payment.",
          "Look at the funding history to see the realized rates."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the perpetual funding rate calculated from the premium index?",
        "a": "On most exchanges the funding rate = premium index + clamp(interest rate − premium index, −0.05%, +0.05%) for an 8-hour interval. The premium index measures how far the perp is from the index: P = [max(0, impact bid − index) − max(0, index − impact ask)] / index, using the impact bid/ask (the price for a fixed notional, e.g. $10k) rather than the best bid/ask. This keeps funding tied to where real size can trade, and the clamp limits the interest component's influence."
      },
      {
        "q": "What is the impact bid/ask?",
        "a": "The average execution price for a fixed notional (e.g., the order book price to fill $10,000), used to measure the perp's premium with real liquidity."
      },
      {
        "q": "Why is there an interest rate component?",
        "a": "It reflects the cost of borrowing the quote currency, keeping funding anchored when the premium is near zero."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-index-price-component-exchanges.html",
        "t": "Why is the same coin's index price different on Binance, Bybit and OKX?",
        "d": "Each exchange builds its own index from a different set of spot venues, with different weights, outlier rules and refresh timing, so the…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  },
  {
    "slug": "crypto-perp-funding-rate-cap-exchange",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "Why do exchanges cap the funding rate per interval?",
    "shortQ": "Exchanges clamp the funding rate to a maximum/minimum per interval (for example ±0.75% per 8h on some venues, ±1% or ±2% on others; some APIs also show a funding rate cap of ±3% per day). The cap protects traders from extreme payment spikes during violent moves but it also means the perp can stay disconnected from the index when the cap binds: the premium persists and the perp keeps trading at a large premium/discount until arbitrage or cooldown brings it back. Check the venue's cap and interval.",
    "title": "Perp Funding Cap: Clamping Extreme Rates per Interval | AutoCat",
    "desc": "Exchanges clamp the funding rate to a maximum/minimum per interval (for example ±0.75% per 8h on some venues, ±1% or ±2% on others; some APIs also show a funding rate cap of ±3% per day).",
    "keywords": "crypto perp funding rate cap, perps · funding & basis, why do exchanges cap the funding rate per interval",
    "lede": "The funding rate formula is bounded by a cap parameter; when the calculated rate exceeds it, the cap is applied and price convergence relies on arbitrage.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges clamp the funding rate to a maximum/minimum per interval (for example ±0.75% per 8h on some venues, ±1% or ±2% on others; some APIs also show a funding rate cap of ±3% per day)."
      },
      {
        "b": "Most common cause.",
        "t": "The funding rate is assumed unlimited and to always pull the perp back to the index."
      },
      {
        "b": "The fix.",
        "t": "Check the venue's funding cap and interval."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The funding rate formula is bounded by a cap parameter; when the calculated rate exceeds it, the cap is applied and price convergence relies on arbitrage."
        ],
        "code": {
          "lines": [
            "fundingRate = clamp(calculated, -cap, +cap)",
            "// cap examples: 0.75%/8h (some CEXs), 4%/hr (Hyperliquid)",
            "// capped funding -> perp can trade at persistent premium"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The funding rate is assumed unlimited and to always pull the perp back to the index.",
          "The cap is assumed the same on every exchange and interval.",
          "A capped rate is read as the true market premium."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the venue's funding cap and interval.",
          "In extreme markets, expect basis to persist when funding is capped.",
          "Use exchanges with different caps for basis trades carefully."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do exchanges cap the funding rate per interval?",
        "a": "Exchanges clamp the funding rate to a maximum/minimum per interval (for example ±0.75% per 8h on some venues, ±1% or ±2% on others; some APIs also show a funding rate cap of ±3% per day). The cap protects traders from extreme payment spikes during violent moves but it also means the perp can stay disconnected from the index when the cap binds: the premium persists and the perp keeps trading at a large premium/discount until arbitrage or cooldown brings it back. Check the venue's cap and interval."
      },
      {
        "q": "Does a capped funding rate mean funding stops?",
        "a": "No; the capped rate is still paid each interval, just limited."
      },
      {
        "q": "Can funding be changed by governance?",
        "a": "Exchanges can adjust caps, intervals and formulas; check current docs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-index-price-component-exchanges.html",
        "t": "Why is the same coin's index price different on Binance, Bybit and OKX?",
        "d": "Each exchange builds its own index from a different set of spot venues, with different weights, outlier rules and refresh timing, so the…"
      },
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      }
    ]
  },
  {
    "slug": "crypto-perp-funding-payment-timing-interval",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "When is funding paid and what happens if I close before the funding timestamp?",
    "shortQ": "Funding is paid at each interval timestamp (e.g., every 8 hours on many CEXs, every hour on dYdX v4 and Hyperliquid) to positions open at that moment. The funding rate is accumulated over the interval but the payment is applied at the timestamp; if you close your position before the snapshot, you don't pay/receive that interval's funding. Some exchanges pro-rate or use position open time in some products, so check the venue's rules; funding payment = notional at the mark price × rate.",
    "title": "Perp Funding Timing: Interval Snapshots and Position Holding | AutoCat",
    "desc": "Funding is paid at each interval timestamp (e.g., every 8 hours on many CEXs, every hour on dYdX v4 and Hyperliquid) to positions open at that moment.",
    "keywords": "crypto perp funding payment timing, perps · funding & basis, when is funding paid and what happens if i close before the funding timestamp",
    "lede": "Exchanges snapshot positions at the funding timestamp and apply the rate to the position value; the rate accrues in the rate formula over the interval.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Funding is paid at each interval timestamp (e.g., every 8 hours on many CEXs, every hour on dYdX v4 and Hyperliquid) to positions open at that moment."
      },
      {
        "b": "Most common cause.",
        "t": "Funding is assumed to accrue continuously per second in the wallet."
      },
      {
        "b": "The fix.",
        "t": "Check the exchange's funding timestamps in UTC."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Exchanges snapshot positions at the funding timestamp and apply the rate to the position value; the rate accrues in the rate formula over the interval."
        ],
        "code": {
          "lines": [
            "// example: 00:00, 08:00, 16:00 UTC",
            "// position open at timestamp -> funding applied",
            "// closed before timestamp -> no funding that interval",
            "",
            "payment = positionValue(mark) * fundingRate"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Funding is assumed to accrue continuously per second in the wallet.",
          "Closing seconds before the timestamp is assumed to still pay funding.",
          "Funding timestamps are assumed in local time; they are usually UTC."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the exchange's funding timestamps in UTC.",
          "Time-sensitive strategies can avoid the funding snapshot.",
          "Use funding history to verify what you actually paid."
        ]
      }
    ],
    "faq": [
      {
        "q": "When is funding paid and what happens if I close before the funding timestamp?",
        "a": "Funding is paid at each interval timestamp (e.g., every 8 hours on many CEXs, every hour on dYdX v4 and Hyperliquid) to positions open at that moment. The funding rate is accumulated over the interval but the payment is applied at the timestamp; if you close your position before the snapshot, you don't pay/receive that interval's funding. Some exchanges pro-rate or use position open time in some products, so check the venue's rules; funding payment = notional at the mark price × rate."
      },
      {
        "q": "Is funding charged on open positions only?",
        "a": "Yes. Funding is applied only to positions that are open at the funding timestamp; positions closed before it pay or receive nothing for that interval."
      },
      {
        "q": "Can I collect funding by opening just before the timestamp?",
        "a": "You can, but price and spread moves around the timestamp usually offset the gain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      },
      {
        "h": "/qa/crypto-futures-insurance-fund-purpose.html",
        "t": "What is the futures insurance fund, and when is it used?",
        "d": "The insurance fund is a venue-owned pool of money that absorbs losses when a liquidated position cannot be closed at a price better than…"
      }
    ]
  },
  {
    "slug": "crypto-perp-funding-arbitrage-delta-neutral",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "How does delta-neutral funding arbitrage work?",
    "shortQ": "Funding arbitrage is delta-neutral: buy the asset on spot and short the same notional in the perpetual contract. If funding is positive (longs pay shorts), the short perp receives the funding while the spot position hedges price moves, so the combined position earns the funding rate (minus fees, borrow costs and basis changes). Risks: funding can flip negative, the short can be liquidated if price spikes and margin is thin, the spot leg may need financing, and the basis can move against you when closing.",
    "title": "Funding Arbitrage: Long Spot, Short Perp to Collect Funding | AutoCat",
    "desc": "Funding arbitrage is delta-neutral: buy the asset on spot and short the same notional in the perpetual contract.",
    "keywords": "crypto perp funding arbitrage delta, perps · funding & basis, how does delta-neutral funding arbitrage work",
    "lede": "The long spot and short perp positions cancel price exposure; the return comes from funding and basis convergence.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Funding arbitrage is delta-neutral: buy the asset on spot and short the same notional in the perpetual contract."
      },
      {
        "b": "Most common cause.",
        "t": "The trade is assumed risk-free; funding can reverse and the basis can widen."
      },
      {
        "b": "The fix.",
        "t": "Check funding history and whether rates are persistently positive."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "The long spot and short perp positions cancel price exposure; the return comes from funding and basis convergence."
        ],
        "code": {
          "lines": [
            "// legs: buy spot X, short perp X (same notional)",
            "net delta ~ 0",
            "return ~= funding received - fees - financing - basis change",
            "// risk: funding flips, liquidation of short"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The trade is assumed risk-free; funding can reverse and the basis can widen.",
          "Leverage on the short is used without a margin buffer and a spike liquidates it.",
          "Fees and slippage on four trades (open/close both legs) are ignored."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check funding history and whether rates are persistently positive.",
          "Use low leverage on the short and keep margin buffer.",
          "Account for all fees, borrow costs and basis at exit."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does delta-neutral funding arbitrage work?",
        "a": "Funding arbitrage is delta-neutral: buy the asset on spot and short the same notional in the perpetual contract. If funding is positive (longs pay shorts), the short perp receives the funding while the spot position hedges price moves, so the combined position earns the funding rate (minus fees, borrow costs and basis changes). Risks: funding can flip negative, the short can be liquidated if price spikes and margin is thin, the spot leg may need financing, and the basis can move against you when closing."
      },
      {
        "q": "What if funding turns negative?",
        "a": "The short perp then pays longs, reducing or reversing your profit; close or wait."
      },
      {
        "q": "Does the spot leg earn staking yield too?",
        "a": "If you hold a yield-bearing form (e.g., staked ETH), you can earn both staking and funding, with extra risks."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      },
      {
        "h": "/qa/crypto-stable-usde-delta-neutral-funding-negative.html",
        "t": "Why does Ethena's USDe depeg when funding rates turn negative?",
        "d": "USDe is backed by a delta-neutral portfolio: crypto collateral (ETH, staking tokens, BTC) held against short perpetual futures positions.…"
      }
    ]
  },
  {
    "slug": "crypto-perp-cash-and-carry-basis-trade",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "What is a cash-and-carry basis trade in crypto?",
    "shortQ": "A cash-and-carry trade buys the asset in the spot market and sells it forward (short a dated futures contract or a perpetual). At expiry (for dated futures) you deliver the asset against the futures and keep the difference between futures price and spot price, the basis. For perps there is no expiry, so the carry comes from funding payments instead of convergence. The trade is roughly market-neutral but has funding, liquidation, custody and financing risks.",
    "title": "Cash-and-Carry: Buy Spot, Short Futures/Perp for Basis | AutoCat",
    "desc": "A cash-and-carry trade buys the asset in the spot market and sells it forward (short a dated futures contract or a perpetual).",
    "keywords": "crypto perp cash and carry, perps · funding & basis, what is a cash-and-carry basis trade in crypto",
    "lede": "Futures price = spot + basis (cost of carry). If futures trade above spot, buying spot and shorting futures locks in the basis at expiry.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A cash-and-carry trade buys the asset in the spot market and sells it forward (short a dated futures contract or a perpetual)."
      },
      {
        "b": "Most common cause.",
        "t": "Dated futures basis is assumed to converge without risk; margin and liquidation on the short still apply."
      },
      {
        "b": "The fix.",
        "t": "Use dated futures to lock a known basis to expiry; use perps for funding carry."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Futures price = spot + basis (cost of carry). If futures trade above spot, buying spot and shorting futures locks in the basis at expiry."
        ],
        "code": {
          "lines": [
            "basis = futuresPrice - spotPrice",
            "buy spot + short futures -> lock basis at expiry",
            "// perp: carry = funding payments instead of expiry convergence"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Dated futures basis is assumed to converge without risk; margin and liquidation on the short still apply.",
          "Perp carry is treated like a futures basis; perps have no expiry.",
          "Transaction costs and funding for spot margin are ignored."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use dated futures to lock a known basis to expiry; use perps for funding carry.",
          "Keep margin buffers on the short leg.",
          "Compare basis annualized yield with other yields."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a cash-and-carry basis trade in crypto?",
        "a": "A cash-and-carry trade buys the asset in the spot market and sells it forward (short a dated futures contract or a perpetual). At expiry (for dated futures) you deliver the asset against the futures and keep the difference between futures price and spot price, the basis. For perps there is no expiry, so the carry comes from funding payments instead of convergence. The trade is roughly market-neutral but has funding, liquidation, custody and financing risks."
      },
      {
        "q": "Is the basis guaranteed to converge?",
        "a": "For dated futures, basis converges to zero at expiry by contract design (if delivery/settlement works)."
      },
      {
        "q": "What happens if the spot price crashes?",
        "a": "Both legs move, but the short futures profits offset the spot loss; the margin on the short may still face liquidation risk if not sized."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-insurance-fund-purpose.html",
        "t": "What is the futures insurance fund, and when is it used?",
        "d": "The insurance fund is a venue-owned pool of money that absorbs losses when a liquidated position cannot be closed at a price better than…"
      },
      {
        "h": "/qa/crypto-futures-adl-indicator-5-bars.html",
        "t": "Why is my futures ADL indicator showing five bars, and how do I lower the risk?",
        "d": "Automatic deleveraging (ADL) ranks profitable positions by how much they would contribute to closing a liquidation shortfall; five filled…"
      }
    ]
  },
  {
    "slug": "crypto-perp-basis-annualized-formula",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "How do I annualize the futures basis?",
    "shortQ": "Basis annualized = (futures price − spot price) / spot price × (365 / days to expiry). For example a futures contract at $52,000 with spot at $50,000 and 90 days to expiry has a 4% basis over 90 days, annualized 4% × 365/90 ≈ 16.2%. For perpetuals, the equivalent carry is the annualized funding rate (funding rate × intervals per year), which can be positive or negative and varies over time.",
    "title": "Basis Annualized: (Futures - Spot) / Spot times 365 / Days | AutoCat",
    "desc": "Basis annualized = (futures price − spot price) / spot price × (365 / days to expiry). For example a futures contract at $52,000 with spot at $50,000 and 90 days to expiry has a 4% basis over 90…",
    "keywords": "crypto perp basis annualized formula, perps · funding & basis, how do i annualize the futures basis",
    "lede": "Basis reflects the market's cost of carry (interest, storage, financing) and supply/demand for hedging; annualizing makes periods comparable.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Basis annualized = (futures price − spot price) / spot price × (365 / days to expiry)."
      },
      {
        "b": "Most common cause.",
        "t": "The basis is used without annualizing and yields are compared across different maturities wrongly."
      },
      {
        "b": "The fix.",
        "t": "Use annualized basis to compare opportunities."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Basis reflects the market's cost of carry (interest, storage, financing) and supply/demand for hedging; annualizing makes periods comparable."
        ],
        "code": {
          "lines": [
            "basis% = (F - S) / S",
            "annualized = basis% * 365 / daysToExpiry",
            "// perp: annualized = fundingRatePerInterval * intervalsPerYear",
            "",
            "// e.g., 0.04 * 365/90 = 16.2%"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The basis is used without annualizing and yields are compared across different maturities wrongly.",
          "Perp funding is annualized without knowing the interval (8h = 1095/yr, 1h = 8760/yr).",
          "Compounding of funding (reinvested) is ignored."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use annualized basis to compare opportunities.",
          "For perps, use the funding interval to annualize.",
          "Check whether the yield is simple or compounded."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I annualize the futures basis?",
        "a": "Basis annualized = (futures price − spot price) / spot price × (365 / days to expiry). For example a futures contract at $52,000 with spot at $50,000 and 90 days to expiry has a 4% basis over 90 days, annualized 4% × 365/90 ≈ 16.2%. For perpetuals, the equivalent carry is the annualized funding rate (funding rate × intervals per year), which can be positive or negative and varies over time."
      },
      {
        "q": "Can annualized basis be negative?",
        "a": "Yes; backwardation (futures below spot) gives a negative basis and negative carry."
      },
      {
        "q": "Is a high annualized basis a good trade?",
        "a": "It reflects demand for leverage/hedging; high basis can fall quickly and comes with margin risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-futures-trailing-stop-how-triggers.html",
        "t": "How does a trailing stop order work in crypto futures?",
        "d": "A trailing stop keeps a stop price a fixed distance behind the market as it moves in your favour: for a long, the stop follows the highest…"
      }
    ]
  },
  {
    "slug": "crypto-perp-contango-backwardation-crypto",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "What do contango and backwardation mean in crypto futures?",
    "shortQ": "Contango is when futures trade above spot (positive basis), the normal state when leverage demand is high and funding is positive; the futures price converges down to spot at expiry. Backwardation is when futures trade below spot (negative basis), typically during market stress or when shorting demand / selling pressure dominates; the perp's funding is negative (shorts pay longs). Crypto perps flip between the two based on leverage and sentiment, so funding sign is the perp's equivalent of contango/backwardation.",
    "title": "Contango vs Backwardation: Futures Above or Below Spot | AutoCat",
    "desc": "Contango is when futures trade above spot (positive basis), the normal state when leverage demand is high and funding is positive; the futures price converges down to spot at expiry.",
    "keywords": "crypto perp contango backwardation crypto, perps · funding & basis, what do contango and backwardation mean in crypto futures",
    "lede": "Futures basis is driven by cost of carry and supply/demand for long vs short exposure; contango/backwardation describe the sign of the basis.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Contango is when futures trade above spot (positive basis), the normal state when leverage demand is high and funding is positive; the futures price converges down to spot at expiry."
      },
      {
        "b": "Most common cause.",
        "t": "Contango is assumed always positive yield; basis can flip in a crash."
      },
      {
        "b": "The fix.",
        "t": "Track the basis sign across maturities to gauge market sentiment."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Futures basis is driven by cost of carry and supply/demand for long vs short exposure; contango/backwardation describe the sign of the basis."
        ],
        "code": {
          "lines": [
            "contango: F > S (positive basis, longs pay funding in perp)",
            "backwardation: F < S (negative basis, shorts pay funding)",
            "// convergence at expiry (dated) or via funding (perp)"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Contango is assumed always positive yield; basis can flip in a crash.",
          "Backwardation is assumed impossible in crypto.",
          "Perp funding sign is assumed to match futures basis; they usually align but can differ across venues."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Track the basis sign across maturities to gauge market sentiment.",
          "Use basis trades when the sign is favorable.",
          "Watch for flips around major events."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do contango and backwardation mean in crypto futures?",
        "a": "Contango is when futures trade above spot (positive basis), the normal state when leverage demand is high and funding is positive; the futures price converges down to spot at expiry. Backwardation is when futures trade below spot (negative basis), typically during market stress or when shorting demand / selling pressure dominates; the perp's funding is negative (shorts pay longs). Crypto perps flip between the two based on leverage and sentiment, so funding sign is the perp's equivalent of contango/backwardation."
      },
      {
        "q": "Why do crypto futures often stay in contango?",
        "a": "High demand for leveraged longs pushes futures above spot, balanced by funding or basis convergence."
      },
      {
        "q": "What does backwardation signal?",
        "a": "Often stress, deleveraging or heavy shorting; negative funding means shorts pay longs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      },
      {
        "h": "/qa/crypto-futures-index-price-component-exchanges.html",
        "t": "Why is the same coin's index price different on Binance, Bybit and OKX?",
        "d": "Each exchange builds its own index from a different set of spot venues, with different weights, outlier rules and refresh timing, so the…"
      }
    ]
  },
  {
    "slug": "crypto-perp-mark-vs-index-divergence-trade",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "Why does the perp price differ from the index and mark price?",
    "shortQ": "The index price is the weighted average of the asset's spot prices across major exchanges; the mark price is the perp's fair-price estimate, usually computed as index price × (1 + a moving average of the perp's basis) or a blend of book price and index. The last traded price on the perp's order book can deviate from both due to order book imbalances, so liquidations and unrealized PnL use the mark price to avoid manipulation via wicks, while new orders execute at the book price.",
    "title": "Perp Mark Price: Index Plus Moving Average Basis | AutoCat",
    "desc": "The index price is the weighted average of the asset's spot prices across major exchanges; the mark price is the perp's fair-price estimate, usually computed as index price × (1 + a moving average of…",
    "keywords": "crypto perp mark vs index, perps · funding & basis, why does the perp price differ from the index and mark price",
    "lede": "Exchanges compute mark price from index + smoothed basis to make liquidations robust against price manipulation on a single venue.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The index price is the weighted average of the asset's spot prices across major exchanges; the mark price is the perp's fair-price estimate, usually computed as index price × (1 + a moving average of the perp's basis) or a blend of book price and index."
      },
      {
        "b": "Most common cause.",
        "t": "The last price is assumed to be the liquidation price; exchanges use mark price."
      },
      {
        "b": "The fix.",
        "t": "Watch mark price for liquidation levels and unrealized PnL."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Exchanges compute mark price from index + smoothed basis to make liquidations robust against price manipulation on a single venue."
        ],
        "code": {
          "lines": [
            "index = weighted spot prices across venues",
            "mark = index * (1 + MA(basis)) or blend(book, index)",
            "last = order book last trade",
            "",
            "// liquidations and uPnL use mark price"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The last price is assumed to be the liquidation price; exchanges use mark price.",
          "The mark price is assumed to equal the index exactly.",
          "The index price is assumed to come from one exchange."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Watch mark price for liquidation levels and unrealized PnL.",
          "Use index price to evaluate the true market.",
          "Look at premium/basis charts for crowding."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the perp price differ from the index and mark price?",
        "a": "The index price is the weighted average of the asset's spot prices across major exchanges; the mark price is the perp's fair-price estimate, usually computed as index price × (1 + a moving average of the perp's basis) or a blend of book price and index. The last traded price on the perp's order book can deviate from both due to order book imbalances, so liquidations and unrealized PnL use the mark price to avoid manipulation via wicks, while new orders execute at the book price."
      },
      {
        "q": "Can the mark price be manipulated?",
        "a": "It uses a broad index and a smoothed basis, reducing single-venue manipulation compared with the last price."
      },
      {
        "q": "Why did my PnL not match the last price?",
        "a": "PnL uses the mark price, which can differ from the last traded price."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  },
  {
    "slug": "crypto-perp-open-interest-price-divergence",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "How do I read open interest rising while price falls?",
    "shortQ": "Open interest (OI) measures the total notional of open contracts. OI rising while price falls suggests new short positions are being opened (or longs adding as price drops), which is bearish pressure but also raises the chance of a short squeeze if price rebounds; OI falling while price falls suggests longs are closing (deleveraging/liquidations), which can exhaust selling. OI rising with price rising suggests new longs (crowding risk), and OI falling with price rising suggests shorts covering upward moves.",
    "title": "Open Interest vs Price: Reading OI Divergence | AutoCat",
    "desc": "Open interest (OI) measures the total notional of open contracts. OI rising while price falls suggests new short positions are being opened (or longs adding as price drops), which is bearish pressure…",
    "keywords": "crypto perp open interest price, perps · funding & basis, how do i read open interest rising while price falls",
    "lede": "Every trade opens or closes positions on both sides; OI changes only when positions are opened or closed, not when they are transferred.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Open interest (OI) measures the total notional of open contracts."
      },
      {
        "b": "Most common cause.",
        "t": "OI alone is used to predict direction; it's context-dependent."
      },
      {
        "b": "The fix.",
        "t": "Combine OI with price, funding and liquidation data."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Every trade opens or closes positions on both sides; OI changes only when positions are opened or closed, not when they are transferred."
        ],
        "code": {
          "lines": [
            "price up + OI up   -> new longs (crowding)",
            "price up + OI down -> shorts closing (short squeeze)",
            "price down + OI up -> new shorts",
            "price down + OI down -> longs closing/liquidated"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "OI alone is used to predict direction; it's context-dependent.",
          "Volume and OI are confused; volume counts all trades.",
          "OI is assumed to be number of traders rather than contracts.",
          "OI is assumed equal across spot/perp; OI is a derivatives measure."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Combine OI with price, funding and liquidation data.",
          "Watch for OI spikes near volatile periods.",
          "Compare OI on multiple venues for a fuller picture."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read open interest rising while price falls?",
        "a": "Open interest (OI) measures the total notional of open contracts. OI rising while price falls suggests new short positions are being opened (or longs adding as price drops), which is bearish pressure but also raises the chance of a short squeeze if price rebounds; OI falling while price falls suggests longs are closing (deleveraging/liquidations), which can exhaust selling. OI rising with price rising suggests new longs (crowding risk), and OI falling with price rising suggests shorts covering upward moves."
      },
      {
        "q": "Does falling OI mean the price will rise?",
        "a": "Not necessarily; it means positions are being closed, often after liquidations."
      },
      {
        "q": "Where does liquidation data help?",
        "a": "Large liquidation clusters show forced flows that can cascade and exhaust moves."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  },
  {
    "slug": "crypto-perp-long-short-ratio-interpretation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "How do I interpret the long/short ratio on a perp exchange?",
    "shortQ": "Exchanges publish long/short ratios (accounts long/short, top traders long/short by position, or taker buy/sell volume). A high long/short account ratio means many retail accounts are long, which can be contrarian (crowded longs are at risk of a long squeeze) but is not a timing signal by itself. Ratios weighted by position size (top trader positions) are more informative about capital than account counts; always pair the ratio with funding, OI and price action.",
    "title": "Long/Short Ratio: Accounts vs Positions and Crowding Hints | AutoCat",
    "desc": "Exchanges publish long/short ratios (accounts long/short, top traders long/short by position, or taker buy/sell volume).",
    "keywords": "crypto perp long short ratio, perps · funding & basis, how do i interpret the long/short ratio on a perp exchange",
    "lede": "Long/short ratios aggregate account directions or position sizes from an exchange's data; they show positioning, not future prices.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges publish long/short ratios (accounts long/short, top traders long/short by position, or taker buy/sell volume)."
      },
      {
        "b": "Most common cause.",
        "t": "A high long/short ratio is treated as a guaranteed price drop."
      },
      {
        "b": "The fix.",
        "t": "Use size-weighted ratios for capital positioning."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Long/short ratios aggregate account directions or position sizes from an exchange's data; they show positioning, not future prices."
        ],
        "code": {
          "lines": [
            "// types",
            "account long/short ratio (retail)",
            "top trader position ratio (size-weighted)",
            "taker buy/sell volume ratio",
            "// crowded side can be squeezed"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A high long/short ratio is treated as a guaranteed price drop.",
          "Account-count ratio is used as a proxy for capital; small accounts dominate the count.",
          "The data source (one exchange) is treated as the whole market."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use size-weighted ratios for capital positioning.",
          "Combine with funding and OI.",
          "Don't trade on the ratio alone."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I interpret the long/short ratio on a perp exchange?",
        "a": "Exchanges publish long/short ratios (accounts long/short, top traders long/short by position, or taker buy/sell volume). A high long/short account ratio means many retail accounts are long, which can be contrarian (crowded longs are at risk of a long squeeze) but is not a timing signal by itself. Ratios weighted by position size (top trader positions) are more informative about capital than account counts; always pair the ratio with funding, OI and price action."
      },
      {
        "q": "What is a long squeeze?",
        "a": "A sharp drop forces long liquidations, accelerating the move; crowded longs are vulnerable."
      },
      {
        "q": "Do top traders always win?",
        "a": "They are often profitable but their positioning is not a guaranteed signal."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      }
    ]
  },
  {
    "slug": "crypto-perp-oi-weighted-funding-squeeze",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "How does high open interest with extreme funding lead to a squeeze?",
    "shortQ": "When open interest is high and funding is extremely positive (a large premium), leveraged longs are crowded and paying a lot to stay in. If price stalls or drops slightly, these longs face liquidations; liquidations push price further down, triggering more liquidations — a long squeeze. The same happens in reverse for shorts with very negative funding (short squeeze). Extreme funding plus rising OI is a warning that positioning is stretched and a sharp unwind is possible.",
    "title": "Funding Squeeze: Crowded Leverage and Forced Unwinds | AutoCat",
    "desc": "When open interest is high and funding is extremely positive (a large premium), leveraged longs are crowded and paying a lot to stay in.",
    "keywords": "crypto perp oi weighted funding, perps · funding & basis, how does high open interest with extreme funding lead to a squeeze",
    "lede": "Leveraged positions are liquidated when losses exceed margin; the forced market orders from liquidations move the price and trigger more liquidations.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When open interest is high and funding is extremely positive (a large premium), leveraged longs are crowded and paying a lot to stay in."
      },
      {
        "b": "Most common cause.",
        "t": "Extreme funding is assumed to mean the price must correct immediately."
      },
      {
        "b": "The fix.",
        "t": "Check OI and funding levels relative to history."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Leveraged positions are liquidated when losses exceed margin; the forced market orders from liquidations move the price and trigger more liquidations."
        ],
        "code": {
          "lines": [
            "high OI + extreme positive funding = crowded longs",
            "small price drop -> long liquidations -> price drop",
            "-> cascade",
            "// opposite: negative funding + high OI = short squeeze risk"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Extreme funding is assumed to mean the price must correct immediately.",
          "Leverage and liquidation levels are ignored in the squeeze analysis.",
          "Squeezes can't be timed precisely; they can go further than expected."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check OI and funding levels relative to history.",
          "Avoid chasing crowded positions with high leverage.",
          "Use stops and smaller size when funding is extreme."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does high open interest with extreme funding lead to a squeeze?",
        "a": "When open interest is high and funding is extremely positive (a large premium), leveraged longs are crowded and paying a lot to stay in. If price stalls or drops slightly, these longs face liquidations; liquidations push price further down, triggering more liquidations — a long squeeze. The same happens in reverse for shorts with very negative funding (short squeeze). Extreme funding plus rising OI is a warning that positioning is stretched and a sharp unwind is possible."
      },
      {
        "q": "Does positive funding always cause a drop?",
        "a": "No; funding can stay positive for long periods in strong uptrends. It indicates crowding and cost, not timing."
      },
      {
        "q": "What is a short squeeze?",
        "a": "A sharp rise forcing short liquidations, pushing the price up further."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      }
    ]
  },
  {
    "slug": "crypto-perp-index-price-weights-exchanges",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "How is the index price for a crypto perp calculated?",
    "shortQ": "The index price (also called the underlying or spot index) is a weighted average of the asset's spot price on several major exchanges, often weighted by volume or equal-weighted with outlier filtering, updated frequently. It is the reference for the mark price and funding premium, and for many exchanges it also triggers some liquidations if the mark diverges too far. Exchanges publish their index constituents and methodology in their docs.",
    "title": "Perp Index Price: Weighted Average Across Exchanges | AutoCat",
    "desc": "The index price (also called the underlying or spot index) is a weighted average of the asset's spot price on several major exchanges, often weighted by volume or equal-weighted with outlier…",
    "keywords": "crypto perp index price weights, perps · funding & basis, how is the index price for a crypto perp calculated",
    "lede": "The index removes single-exchange noise/manipulation by aggregating multiple venue prices; the perp is designed to track it through funding and arbitrage.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The index price (also called the underlying or spot index) is a weighted average of the asset's spot price on several major exchanges, often weighted by volume or equal-weighted with outlier filtering, updated frequently."
      },
      {
        "b": "Most common cause.",
        "t": "The index is assumed to be the last price on the perp's own exchange."
      },
      {
        "b": "The fix.",
        "t": "Read the exchange's index methodology docs."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The index removes single-exchange noise/manipulation by aggregating multiple venue prices; the perp is designed to track it through funding and arbitrage."
        ],
        "code": {
          "lines": [
            "index = sum(weight_i * price_i) / sum(weight_i)",
            "// constituents: major exchanges, volume-weighted, outliers removed",
            "// mark price = f(index, basis); funding = f(premium vs index)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The index is assumed to be the last price on the perp's own exchange.",
          "The index constituents are assumed fixed; exchanges can change them.",
          "The index is assumed immune to manipulation; a single large venue or outage can move it."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the exchange's index methodology docs.",
          "Compare index across venues when trading cross-exchange.",
          "Watch for index anomalies during exchange outages."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the index price for a crypto perp calculated?",
        "a": "The index price (also called the underlying or spot index) is a weighted average of the asset's spot price on several major exchanges, often weighted by volume or equal-weighted with outlier filtering, updated frequently. It is the reference for the mark price and funding premium, and for many exchanges it also triggers some liquidations if the mark diverges too far. Exchanges publish their index constituents and methodology in their docs."
      },
      {
        "q": "Why not use the perp's own price as the index?",
        "a": "A single venue's perp price can be pushed around cheaply on thin liquidity; multiple spot venues make manipulation harder."
      },
      {
        "q": "What happens if an index constituent goes down?",
        "a": "Exchanges may adjust weights or remove the exchange; the index may be more volatile during the outage."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-futures-open-interest-meaning-change.html",
        "t": "What does open interest mean in crypto futures, and what does a rise or fall signal?",
        "d": "Open interest is the total size of all futures or perpetual positions that are still open — every long has a matching short, so it counts…"
      }
    ]
  },
  {
    "slug": "crypto-perp-funding-liquidation-price-effect",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "Does funding affect my liquidation price on a perp?",
    "shortQ": "Yes indirectly: on most exchanges the liquidation price formula doesn't include future funding, but funding payments are deducted from (or added to) your margin balance every interval. Paying funding reduces your effective margin, moving your liquidation price closer to the current price; receiving funding adds margin and gives more room. On some venues cross-margin account equity includes accrued funding, so a long paying high funding can get liquidated even if the mark price just sits there.",
    "title": "Perp Funding and Liquidation: Funding Shifts Liq Price | AutoCat",
    "desc": "Yes indirectly: on most exchanges the liquidation price formula doesn't include future funding, but funding payments are deducted from (or added to) your margin balance every interval.",
    "keywords": "crypto perp funding liquidation price, perps · funding & basis, does funding affect my liquidation price on a perp",
    "lede": "Liquidation occurs when margin balance falls below maintenance margin; funding payments change the margin balance, so they change the distance to liquidation.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes indirectly: on most exchanges the liquidation price formula doesn't include future funding, but funding payments are deducted from (or added to) your margin balance every interval."
      },
      {
        "b": "Most common cause.",
        "t": "Funding is assumed to only affect PnL at settlement and not margin."
      },
      {
        "b": "The fix.",
        "t": "Include funding payments in margin monitoring."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Liquidation occurs when margin balance falls below maintenance margin; funding payments change the margin balance, so they change the distance to liquidation."
        ],
        "code": {
          "lines": [
            "// long paying funding: margin -= funding",
            "// margin down -> liq price closer",
            "// margin (isolated) = collateral + uPnL - funding paid + funding received"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Funding is assumed to only affect PnL at settlement and not margin.",
          "Liquidation price is treated as fixed regardless of funding.",
          "Received funding is ignored; positive funding for the short improves liquidation buffer."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Include funding payments in margin monitoring.",
          "In extreme funding, reduce leverage.",
          "Check the exchange's liquidation price formula details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does funding affect my liquidation price on a perp?",
        "a": "Yes indirectly: on most exchanges the liquidation price formula doesn't include future funding, but funding payments are deducted from (or added to) your margin balance every interval. Paying funding reduces your effective margin, moving your liquidation price closer to the current price; receiving funding adds margin and gives more room. On some venues cross-margin account equity includes accrued funding, so a long paying high funding can get liquidated even if the mark price just sits there."
      },
      {
        "q": "On isolated margin, does funding affect liquidation?",
        "a": "Yes; funding is settled against the isolated margin, changing the balance and thus the liquidation price."
      },
      {
        "q": "Can funding alone cause liquidation?",
        "a": "If funding is extremely large and margin is thin, accrued funding can push margin below maintenance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-index-price-component-exchanges.html",
        "t": "Why is the same coin's index price different on Binance, Bybit and OKX?",
        "d": "Each exchange builds its own index from a different set of spot venues, with different weights, outlier rules and refresh timing, so the…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  },
  {
    "slug": "crypto-perp-borrow-cost-annualized-carry",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "How do I calculate the annualized borrow cost of a leveraged perp position?",
    "shortQ": "For a leveraged position, the main carrying costs are funding (paid/received each interval) and, on many CEXs, a borrow interest rate on the margin (some venues charge hourly interest on borrowed funds when leverage is used, e.g., 0.01-0.03% per day). Annualize: funding per interval × intervals per year, plus the borrow rate × 365/day fraction. For example 0.01% per 8h funding = 10.95%/yr; a 0.02%/day borrow rate = 7.3%/yr. Subtract rebates/negative funding when the position receives them.",
    "title": "Perp Carrying Cost: Funding and Borrow Interest Annualized | AutoCat",
    "desc": "For a leveraged position, the main carrying costs are funding (paid/received each interval) and, on many CEXs, a borrow interest rate on the margin (some venues charge hourly interest on borrowed…",
    "keywords": "crypto perp borrow cost annualized, perps · funding & basis, how do i calculate the annualized borrow cost of a leveraged perp position",
    "lede": "Holding a leveraged position costs funding plus margin interest; the annualized rate tells you the carry drag relative to the position notional.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For a leveraged position, the main carrying costs are funding (paid/received each interval) and, on many CEXs, a borrow interest rate on the margin (some venues charge hourly interest on borrowed funds when leverage is used, e.g., 0.01-0.03% per day)."
      },
      {
        "b": "Most common cause.",
        "t": "Funding is treated as the only cost and margin interest is ignored."
      },
      {
        "b": "The fix.",
        "t": "Annualize both funding and borrow costs."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Holding a leveraged position costs funding plus margin interest; the annualized rate tells you the carry drag relative to the position notional."
        ],
        "code": {
          "lines": [
            "fundingAnnual = fundingPerInterval * intervalsPerYear",
            "borrowAnnual = borrowRatePerDay * 365",
            "carry = fundingAnnual + borrowAnnual",
            "",
            "// 0.01% / 8h -> 10.95%/yr; 0.02%/day -> 7.3%/yr"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Funding is treated as the only cost and margin interest is ignored.",
          "Per-interval funding is compared to annual yields without annualizing.",
          "Negative funding (received) is not credited in the carry calculation."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Annualize both funding and borrow costs.",
          "Compare carry with the expected trade edge.",
          "Use limit orders to reduce entry/exit costs."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate the annualized borrow cost of a leveraged perp position?",
        "a": "For a leveraged position, the main carrying costs are funding (paid/received each interval) and, on many CEXs, a borrow interest rate on the margin (some venues charge hourly interest on borrowed funds when leverage is used, e.g., 0.01-0.03% per day). Annualize: funding per interval × intervals per year, plus the borrow rate × 365/day fraction. For example 0.01% per 8h funding = 10.95%/yr; a 0.02%/day borrow rate = 7.3%/yr. Subtract rebates/negative funding when the position receives them."
      },
      {
        "q": "Do all exchanges charge borrow interest?",
        "a": "No; many perp venues charge only funding and trading fees, while some margin products add interest."
      },
      {
        "q": "Is funding the same as interest?",
        "a": "Funding is a peer-to-peer payment to balance the perp price; interest is a fee charged by the venue for borrowed margin."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usde-delta-neutral-funding-negative.html",
        "t": "Why does Ethena's USDe depeg when funding rates turn negative?",
        "d": "USDe is backed by a delta-neutral portfolio: crypto collateral (ETH, staking tokens, BTC) held against short perpetual futures positions.…"
      },
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      }
    ]
  },
  {
    "slug": "crypto-perp-delta-neutral-hedge-ratio",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "How do I calculate the hedge ratio for a delta-neutral position?",
    "shortQ": "For a simple crypto asset, delta-neutral means the short perp notional equals the spot position value (hedge ratio 1.0): if you hold $100,000 of ETH, short $100,000 notional of ETH perps. Adjust for beta (how much the asset moves relative to the perp's underlying; usually 1.0 for the same asset) and for collateral currency: if the perp is coin-margined (inverse), the PnL is non-linear, so the hedge ratio needs to be recalculated as price moves. Rebalance if price moves change the dollar notional of the spot or the short.",
    "title": "Delta-Neutral Hedge Ratio: Short Perp vs Spot Notional | AutoCat",
    "desc": "For a simple crypto asset, delta-neutral means the short perp notional equals the spot position value (hedge ratio 1.0): if you hold $100,000 of ETH, short $100,000 notional of ETH perps.",
    "keywords": "crypto perp delta neutral hedge, perps · funding & basis, how do i calculate the hedge ratio for a delta-neutral position",
    "lede": "Delta = spot value + perp position delta; a short perp has negative delta equal to its notional (for linear USDT-margined contracts), so equal notional cancels the price exposure.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For a simple crypto asset, delta-neutral means the short perp notional equals the spot position value (hedge ratio 1.0): if you hold $100,000 of ETH, short $100,000 notional of ETH perps."
      },
      {
        "b": "Most common cause.",
        "t": "Hedge ratio is set by quantity of coins rather than dollar notional."
      },
      {
        "b": "The fix.",
        "t": "Match dollar notional for linear contracts."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Delta = spot value + perp position delta; a short perp has negative delta equal to its notional (for linear USDT-margined contracts), so equal notional cancels the price exposure."
        ],
        "code": {
          "lines": [
            "hedgeRatio = perpShortNotional / spotValue",
            "linear perp: delta = -notional (for a short)",
            "inverse perp: delta varies with price (non-linear)",
            "// rebalance when delta drifts"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Hedge ratio is set by quantity of coins rather than dollar notional.",
          "Inverse/coin-margined contracts are hedged linearly and the delta drifts.",
          "Funding and basis PnL are ignored; delta-neutral still has carry PnL."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Match dollar notional for linear contracts.",
          "For inverse contracts, adjust size as price changes or use linear perps.",
          "Rebalance periodically and track delta."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate the hedge ratio for a delta-neutral position?",
        "a": "For a simple crypto asset, delta-neutral means the short perp notional equals the spot position value (hedge ratio 1.0): if you hold $100,000 of ETH, short $100,000 notional of ETH perps. Adjust for beta (how much the asset moves relative to the perp's underlying; usually 1.0 for the same asset) and for collateral currency: if the perp is coin-margined (inverse), the PnL is non-linear, so the hedge ratio needs to be recalculated as price moves. Rebalance if price moves change the dollar notional of the spot or the short."
      },
      {
        "q": "Is delta-neutral risk-free?",
        "a": "No; it removes price direction but leaves funding, basis, liquidation, counterparty and execution risks."
      },
      {
        "q": "What is beta in this context?",
        "a": "Beta measures how much the hedge asset moves relative to the spot asset; for the same asset it is 1."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      },
      {
        "h": "/qa/crypto-stable-usde-delta-neutral-funding-negative.html",
        "t": "Why does Ethena's USDe depeg when funding rates turn negative?",
        "d": "USDe is backed by a delta-neutral portfolio: crypto collateral (ETH, staking tokens, BTC) held against short perpetual futures positions.…"
      }
    ]
  },
  {
    "slug": "crypto-perp-basis-trade-unwind-risk",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "What risks remain when unwinding a basis trade?",
    "shortQ": "When closing a basis trade (sell spot, buy back the short perp/futures), the basis may have widened against you, meaning the short's profit is less than the spot loss (or vice versa). Other unwind risks: the short leg faces liquidation if price spiked while margin was thin; funding could have turned negative; liquidity/slippage on both legs; and timing mismatches in a stress market where the spot leg sells at a worse price. Unwinding both legs atomically (or with a market-neutral close tool) reduces execution risk.",
    "title": "Basis Trade Unwind: Widen Spread, Liquidation and Timing Risk | AutoCat",
    "desc": "When closing a basis trade (sell spot, buy back the short perp/futures), the basis may have widened against you, meaning the short's profit is less than the spot loss (or vice versa).",
    "keywords": "crypto perp basis trade unwind, perps · funding & basis, what risks remain when unwinding a basis trade",
    "lede": "The basis trade's PnL = basis change + funding received − costs; unwinding is when the basis and funding PnL are realized, and when execution risk matters most.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When closing a basis trade (sell spot, buy back the short perp/futures), the basis may have widened against you, meaning the short's profit is less than the spot loss (or vice versa)."
      },
      {
        "b": "Most common cause.",
        "t": "The basis is assumed locked until exit; it can move before you close."
      },
      {
        "b": "The fix.",
        "t": "Close both legs close together or atomically."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "The basis trade's PnL = basis change + funding received − costs; unwinding is when the basis and funding PnL are realized, and when execution risk matters most."
        ],
        "code": {
          "lines": [
            "pnl = (exitBasis - entryBasis) + fundingReceived - fees",
            "// widen: exitBasis < entryBasis (for a long-basis trade)",
            "// risks: liq of short, funding flip, slippage"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The basis is assumed locked until exit; it can move before you close.",
          "Liquidation risk on the short leg is forgotten during a price spike.",
          "Closing both legs in volatile markets is assumed to fill at the same price."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Close both legs close together or atomically.",
          "Keep margin buffer on the short to survive spikes.",
          "Track the basis daily and plan exits."
        ]
      }
    ],
    "faq": [
      {
        "q": "What risks remain when unwinding a basis trade?",
        "a": "When closing a basis trade (sell spot, buy back the short perp/futures), the basis may have widened against you, meaning the short's profit is less than the spot loss (or vice versa). Other unwind risks: the short leg faces liquidation if price spiked while margin was thin; funding could have turned negative; liquidity/slippage on both legs; and timing mismatches in a stress market where the spot leg sells at a worse price. Unwinding both legs atomically (or with a market-neutral close tool) reduces execution risk."
      },
      {
        "q": "What if the basis narrows right after entry?",
        "a": "Your mark-to-market PnL is negative until convergence; a cash-and-carry held to expiry still locks the entry basis."
      },
      {
        "q": "Can basis trades be liquidated?",
        "a": "Yes, the short leg can be liquidated if margin runs out during a spike."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-trailing-stop-how-triggers.html",
        "t": "How does a trailing stop order work in crypto futures?",
        "d": "A trailing stop keeps a stop price a fixed distance behind the market as it moves in your favour: for a long, the stop follows the highest…"
      },
      {
        "h": "/qa/crypto-stable-usde-delta-neutral-funding-negative.html",
        "t": "Why does Ethena's USDe depeg when funding rates turn negative?",
        "d": "USDe is backed by a delta-neutral portfolio: crypto collateral (ETH, staking tokens, BTC) held against short perpetual futures positions.…"
      }
    ]
  },
  {
    "slug": "crypto-perp-funding-spread-venues-arbitrage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "How does cross-exchange funding arbitrage work?",
    "shortQ": "When funding rates differ across exchanges (e.g., +0.05% on exchange A, −0.01% on exchange B), you can go short on A (collecting funding) and long on B (also collecting, since negative funding means shorts pay longs), with equal notional so price moves cancel. Profit = funding spread minus fees, slippage, withdrawal ×2, and transfer costs. Risks: the spread can flip, each leg can be liquidated, margin must be maintained on both venues, and free capital movement between exchanges takes time.",
    "title": "Cross-Venue Funding Arbitrage: Long One Short Another | AutoCat",
    "desc": "When funding rates differ across exchanges (e.g., +0.05% on exchange A, −0.01% on exchange B), you can go short on A (collecting funding) and long on B (also collecting, since negative funding means…",
    "keywords": "crypto perp funding spread venues, perps · funding & basis, how does cross-exchange funding arbitrage work",
    "lede": "Each venue's funding is a separate peer-to-peer payment tied to its own premium; cross-venue arbitrage captures the difference when both legs are delta-neutral overall.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When funding rates differ across exchanges (e.g., +0.05% on exchange A, −0.01% on exchange B), you can go short on A (collecting funding) and long on B (also collecting, since negative funding means shorts pay longs), with equal notional so price moves cancel."
      },
      {
        "b": "Most common cause.",
        "t": "Two exchanges' funding timestamps are assumed identical; they may differ."
      },
      {
        "b": "The fix.",
        "t": "Check both venues' funding timestamps and intervals."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Each venue's funding is a separate peer-to-peer payment tied to its own premium; cross-venue arbitrage captures the difference when both legs are delta-neutral overall."
        ],
        "code": {
          "lines": [
            "// short A (funding +0.05%), long B (funding -0.01%)",
            "// both legs receive funding: 0.06% per interval",
            "// net delta ~ 0",
            "profit = funding spread - fees - transfers - basis"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Two exchanges' funding timestamps are assumed identical; they may differ.",
          "Transfer and withdrawal time is ignored and the spread disappears before capital moves.",
          "Both legs are at one exchange? then not cross-venue; margin can't offset across venues."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check both venues' funding timestamps and intervals.",
          "Keep capital on both venues to avoid transfers.",
          "Measure spread after all fees and slippage."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does cross-exchange funding arbitrage work?",
        "a": "When funding rates differ across exchanges (e.g., +0.05% on exchange A, −0.01% on exchange B), you can go short on A (collecting funding) and long on B (also collecting, since negative funding means shorts pay longs), with equal notional so price moves cancel. Profit = funding spread minus fees, slippage, withdrawal ×2, and transfer costs. Risks: the spread can flip, each leg can be liquidated, margin must be maintained on both venues, and free capital movement between exchanges takes time."
      },
      {
        "q": "Can the spread be negative after entry?",
        "a": "Yes. Funding on either venue can flip sign, which shrinks or reverses the spread and turns the position into a losing carry trade."
      },
      {
        "q": "Is cross-venue arbitrage capital-intensive?",
        "a": "Yes; you need collateral on both venues, increasing capital and liquidation risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-adl-indicator-5-bars.html",
        "t": "Why is my futures ADL indicator showing five bars, and how do I lower the risk?",
        "d": "Automatic deleveraging (ADL) ranks profitable positions by how much they would contribute to closing a liquidation shortfall; five filled…"
      },
      {
        "h": "/qa/crypto-stable-usde-delta-neutral-funding-negative.html",
        "t": "Why does Ethena's USDe depeg when funding rates turn negative?",
        "d": "USDe is backed by a delta-neutral portfolio: crypto collateral (ETH, staking tokens, BTC) held against short perpetual futures positions.…"
      }
    ]
  },
  {
    "slug": "crypto-perp-hedging-spot-with-short-perp",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "How do I hedge a spot position with a short perp?",
    "shortQ": "To hedge spot exposure: short a perp with notional equal to the spot value (linear USDT-margined contracts), keep enough collateral in the perp account to avoid liquidation during price spikes (e.g., 2-3x the notional in margin, depending on leverage), and monitor basis/funding since they affect the combined PnL. If the spot is kept on an exchange, it can also serve as collateral (portfolio margin) or be sold; if self-custodied, the perp account needs its own USDC. The hedge is not free: funding costs and basis risk remain.",
    "title": "Hedging Spot with Short Perp: Notional, Margin and Basis | AutoCat",
    "desc": "To hedge spot exposure: short a perp with notional equal to the spot value (linear USDT-margined contracts), keep enough collateral in the perp account to avoid liquidation during price spikes (e.g.,…",
    "keywords": "crypto perp hedging spot with, perps · funding & basis, how do i hedge a spot position with a short perp",
    "lede": "Short perp delta offsets the spot position's delta; the hedge's effectiveness depends on notional matching and on margin surviving adverse moves.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To hedge spot exposure: short a perp with notional equal to the spot value (linear USDT-margined contracts), keep enough collateral in the perp account to avoid liquidation during price spikes (e.g., 2-3x the notional in margin, depending on leverage), and monitor basis/funding since they affect the combined PnL."
      },
      {
        "b": "Most common cause.",
        "t": "The hedge is assumed to eliminate all risk; funding and basis remain, plus liquidation risk of the short."
      },
      {
        "b": "The fix.",
        "t": "Match notional and keep a large margin buffer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Short perp delta offsets the spot position's delta; the hedge's effectiveness depends on notional matching and on margin surviving adverse moves."
        ],
        "code": {
          "lines": [
            "shortNotional = spotValue",
            "marginBuffer = enough for a +50-100% price spike",
            "// hedge pnl = spot pnl + perp pnl - funding - fees ~= -funding - fees"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The hedge is assumed to eliminate all risk; funding and basis remain, plus liquidation risk of the short.",
          "Margin is too thin and a price spike liquidates the short before the spot gain is realized.",
          "Inverse contracts are used with linear sizing."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Match notional and keep a large margin buffer.",
          "Calculate funding costs for the expected holding period.",
          "Rebalance the hedge as price moves."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I hedge a spot position with a short perp?",
        "a": "To hedge spot exposure: short a perp with notional equal to the spot value (linear USDT-margined contracts), keep enough collateral in the perp account to avoid liquidation during price spikes (e.g., 2-3x the notional in margin, depending on leverage), and monitor basis/funding since they affect the combined PnL. If the spot is kept on an exchange, it can also serve as collateral (portfolio margin) or be sold; if self-custodied, the perp account needs its own USDC. The hedge is not free: funding costs and basis risk remain."
      },
      {
        "q": "Is the hedge perfect?",
        "a": "No; it removes price risk but adds funding/basis PnL, liquidation risk, and possible tracking error."
      },
      {
        "q": "Can I use the spot as collateral?",
        "a": "Some exchanges allow portfolio margin/cross-collateral; otherwise you need separate USDC margin."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-trailing-stop-how-triggers.html",
        "t": "How does a trailing stop order work in crypto futures?",
        "d": "A trailing stop keeps a stop price a fixed distance behind the market as it moves in your favour: for a long, the stop follows the highest…"
      },
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      }
    ]
  },
  {
    "slug": "crypto-perp-funding-negative-usde-delta-neutral",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "What happens to a delta-neutral stablecoin yield (USDe) when funding turns negative?",
    "shortQ": "Products like Ethena's USDe earn yield from staking rewards plus positive perp funding from their short hedges. When funding turns negative (shorts pay longs), the perp leg loses money each interval, reducing the yield; if funding stays negative long enough, the yield can fall to just staking rewards or below zero on the hedge (USDe's design has a reserve fund to buffer this). This is why the quoted APY moves with funding rates and is not fixed.",
    "title": "Negative Funding and Delta-Neutral Yield: Ethena USDe Risk | AutoCat",
    "desc": "Products like Ethena's USDe earn yield from staking rewards plus positive perp funding from their short hedges.",
    "keywords": "crypto perp funding negative usde, perps · funding & basis, what happens to a delta-neutral stablecoin yield (usde) when funding turns negative",
    "lede": "Delta-neutral strategies hold spot long and perp short; funding paid by shorts reduces their return, funding received increases it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Products like Ethena's USDe earn yield from staking rewards plus positive perp funding from their short hedges."
      },
      {
        "b": "Most common cause.",
        "t": "Delta-neutral stablecoin yield is assumed stable and market-neutral in yield too."
      },
      {
        "b": "The fix.",
        "t": "Track funding rates and the yield's composition."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Delta-neutral strategies hold spot long and perp short; funding paid by shorts reduces their return, funding received increases it."
        ],
        "code": {
          "lines": [
            "yield = stakingYield + fundingYield (short receives when positive)",
            "// negative funding: shorts pay -> yield falls",
            "// reserve fund buffers negative periods"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Delta-neutral stablecoin yield is assumed stable and market-neutral in yield too.",
          "Negative funding is assumed impossible in crypto.",
          "The reserve buffer is assumed unlimited."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Track funding rates and the yield's composition.",
          "Understand the reserve fund's role.",
          "Compare with other stablecoin yields when funding falls."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to a delta-neutral stablecoin yield (USDe) when funding turns negative?",
        "a": "Products like Ethena's USDe earn yield from staking rewards plus positive perp funding from their short hedges. When funding turns negative (shorts pay longs), the perp leg loses money each interval, reducing the yield; if funding stays negative long enough, the yield can fall to just staking rewards or below zero on the hedge (USDe's design has a reserve fund to buffer this). This is why the quoted APY moves with funding rates and is not fixed."
      },
      {
        "q": "Can USDe lose its peg?",
        "a": "If funding stays negative or a counterparty fails, the backing could be stressed; the reserve fund and overcollateralization are buffers, not guarantees."
      },
      {
        "q": "Does negative funding mean the trade loses money?",
        "a": "The hedge loses on funding but spot gains may offset; overall the carry turns negative until funding recovers."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      }
    ]
  },
  {
    "slug": "crypto-perp-oi-decline-short-covering",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Funding & Basis",
    "question": "Why did price rise while open interest fell?",
    "shortQ": "Price rising while open interest falls is a classic short-covering pattern: short positions are closing (buying back), which pushes price up and reduces OI. It can also reflect longs taking profit/being liquidated in a squeeze or a general deleveraging. Because no new money is entering (OI down), the move may be less durable than a rise with rising OI, but it can be sharp as shorts are forced to cover. Check funding (negative funding → shorts paying longs → cover incentive) and liquidation stats.",
    "title": "Price Up, OI Down: Short Covering and Deleveraging | AutoCat",
    "desc": "Price rising while open interest falls is a classic short-covering pattern: short positions are closing (buying back), which pushes price up and reduces OI.",
    "keywords": "crypto perp oi decline short, perps · funding & basis, why did price rise while open interest fell",
    "lede": "OI falls when positions close; short covering = buying to close shorts, which adds buying pressure without new open interest.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Price rising while open interest falls is a classic short-covering pattern: short positions are closing (buying back), which pushes price up and reduces OI."
      },
      {
        "b": "Most common cause.",
        "t": "OI declining is assumed to mean the rally is fake; short squeezes can be powerful."
      },
      {
        "b": "The fix.",
        "t": "Look at OI and funding together with price."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "OI falls when positions close; short covering = buying to close shorts, which adds buying pressure without new open interest."
        ],
        "code": {
          "lines": [
            "price up + OI down -> short covering/deleveraging",
            "price down + OI up -> new shorts building",
            "// check funding sign, liquidations dYdX/CEX data"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "OI declining is assumed to mean the rally is fake; short squeezes can be powerful.",
          "Volume is used instead of OI; they measure different things.",
          "The data source (one venue) is treated as global."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look at OI and funding together with price.",
          "Check liquidation data for forced covering.",
          "Don't fade a short squeeze automatically."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did price rise while open interest fell?",
        "a": "Price rising while open interest falls is a classic short-covering pattern: short positions are closing (buying back), which pushes price up and reduces OI. It can also reflect longs taking profit/being liquidated in a squeeze or a general deleveraging. Because no new money is entering (OI down), the move may be less durable than a rise with rising OI, but it can be sharp as shorts are forced to cover. Check funding (negative funding → shorts paying longs → cover incentive) and liquidation stats."
      },
      {
        "q": "What is short covering?",
        "a": "Buying back a short position to close it; it adds buying pressure and reduces OI."
      },
      {
        "q": "Which is stronger: OI up or OI down rallies?",
        "a": "Rallies with rising OI show new long money (can be stronger but crowded); OI-down rallies are often short covering (fast but may fade)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-who-pays-whom.html",
        "t": "When the funding rate is positive, who pays whom on a perpetual futures position?",
        "d": "When the funding rate is positive, holders of long positions pay holders of short positions; when it is negative, shorts pay longs. The…"
      }
    ]
  },
  {
    "slug": "crypto-perp-orderbook-bid-ask-spread-cost",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "How much does the bid-ask spread cost on a perp order?",
    "shortQ": "The spread is the difference between the best bid and best ask in the order book. A market order pays roughly half the spread on a small trade (buy at ask, sell at bid), so a round trip costs about one full spread plus fees; a limit order that rests at the bid/ask avoids the spread (earns it as maker). Tight spreads (about 0.5-2 bps for liquid perps like BTC) indicate deep liquidity; wide spreads in altcoin perps make crossing expensive, especially with size.",
    "title": "Perp Bid-Ask Spread: Cross vs Rest and Cost per Round Trip | AutoCat",
    "desc": "The spread is the difference between the best bid and best ask in the order book. A market order pays roughly half the spread on a small trade (buy at ask, sell at bid), so a round trip costs about…",
    "keywords": "crypto perp orderbook bid ask, perps · orders & execution, how much does the bid-ask spread cost on a perp order",
    "lede": "The order book matches bids and asks; the spread compensates market makers for providing liquidity and is the cost of immediate execution.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The spread is the difference between the best bid and best ask in the order book."
      },
      {
        "b": "Most common cause.",
        "t": "Spread is ignored when estimating trading cost; it's part of the real cost."
      },
      {
        "b": "The fix.",
        "t": "Use limit orders to avoid crossing the spread."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The order book matches bids and asks; the spread compensates market makers for providing liquidity and is the cost of immediate execution."
        ],
        "code": {
          "lines": [
            "spread = bestAsk - bestBid",
            "spreadBps = spread / midPrice * 10000",
            "// market buy pays ask, market sell pays bid",
            "// resting limit order avoids crossing the spread"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Spread is ignored when estimating trading cost; it's part of the real cost.",
          "Market orders are assumed to fill at mid price.",
          "Spread is assumed constant; it widens in volatile periods and for large sizes."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use limit orders to avoid crossing the spread.",
          "Check the book depth and spread before large market orders.",
          "Include spread + fees in the round-trip cost."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much does the bid-ask spread cost on a perp order?",
        "a": "The spread is the difference between the best bid and best ask in the order book. A market order pays roughly half the spread on a small trade (buy at ask, sell at bid), so a round trip costs about one full spread plus fees; a limit order that rests at the bid/ask avoids the spread (earns it as maker). Tight spreads (about 0.5-2 bps for liquid perps like BTC) indicate deep liquidity; wide spreads in altcoin perps make crossing expensive, especially with size."
      },
      {
        "q": "Is the spread a fee paid to the exchange?",
        "a": "No; it goes to the market maker on the other side (and any maker rebate comes from fees)."
      },
      {
        "q": "When is the spread widest?",
        "a": "In volatile markets, news events and low-volume hours; also for less liquid altcoins."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-gmx-v2-order-execution-fee.html",
        "t": "What is the GMX V2 order execution fee, and why was my swap charged an extra fee?",
        "d": "GMX V2 charges a keeper execution fee on every order on top of the swap or position fee; you send it in ETH with the order, a keeper pays…"
      },
      {
        "h": "/qa/crypto-futures-isolated-vs-cross-margin.html",
        "t": "Should I use isolated or cross margin for a futures position?",
        "d": "Cross margin shares your whole futures wallet balance as collateral across all positions, so a loss or liquidation in one position can draw…"
      }
    ]
  },
  {
    "slug": "crypto-perp-market-order-slippage-size",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "How do I avoid slippage on a large perp market order?",
    "shortQ": "A market order walks the order book: it fills at the best prices until its size is filled, so a large order gets a worse average price (slippage) proportional to how much of the book it consumes. To reduce slippage: split the order into smaller chunks or use a TWAP/iceberg order, use limit orders at or near the mid, trade in liquid markets (BTC/ETH have deep books) and trade during high-volume hours. Exchanges also apply a max slippage/deviation limit on market orders to protect you.",
    "title": "Perp Market Orders: Order Book Depth and Slippage Control | AutoCat",
    "desc": "A market order walks the order book: it fills at the best prices until its size is filled, so a large order gets a worse average price (slippage) proportional to how much of the book it consumes.",
    "keywords": "crypto perp market order slippage, perps · orders & execution, how do i avoid slippage on a large perp market order",
    "lede": "Slippage is caused by consuming order book depth; the price impact of an order equals the difference between the average fill and the initial best price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A market order walks the order book: it fills at the best prices until its size is filled, so a large order gets a worse average price (slippage) proportional to how much of the book it consumes."
      },
      {
        "b": "Most common cause.",
        "t": "Large market orders are assumed to fill at the displayed price."
      },
      {
        "b": "The fix.",
        "t": "Check the book depth for your size before a market order."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Slippage is caused by consuming order book depth; the price impact of an order equals the difference between the average fill and the initial best price."
        ],
        "code": {
          "lines": [
            "// market order walks the book",
            "avgPrice = sum(price_i * qty_i) / totalQty",
            "slippage = (avgPrice - bestPrice) / bestPrice",
            "// reduce: TWAP, iceberg, limit orders, smaller size"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Large market orders are assumed to fill at the displayed price.",
          "Slippage is only the spread; it includes depth consumption.",
          "Altcoin perps are assumed to have the same depth as BTC."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the book depth for your size before a market order.",
          "Use TWAP or limit orders for size.",
          "Trade liquid markets and active hours."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I avoid slippage on a large perp market order?",
        "a": "A market order walks the order book: it fills at the best prices until its size is filled, so a large order gets a worse average price (slippage) proportional to how much of the book it consumes. To reduce slippage: split the order into smaller chunks or use a TWAP/iceberg order, use limit orders at or near the mid, trade in liquid markets (BTC/ETH have deep books) and trade during high-volume hours. Exchanges also apply a max slippage/deviation limit on market orders to protect you."
      },
      {
        "q": "What does a market order's max slippage limit do?",
        "a": "Some venues let you set a maximum price deviation; the order is rejected if the fill would exceed it."
      },
      {
        "q": "Does splitting orders help?",
        "a": "Yes, but without time delays a split may still be seen; TWAP and iceberg hide the size."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-open-interest-meaning-change.html",
        "t": "What does open interest mean in crypto futures, and what does a rise or fall signal?",
        "d": "Open interest is the total size of all futures or perpetual positions that are still open — every long has a matching short, so it counts…"
      },
      {
        "h": "/qa/crypto-futures-last-price-protection-trigger.html",
        "t": "Why didn't my Binance futures stop order trigger when the price touched it?",
        "d": "On Binance USDⓈ-M futures the trigger price can be either the mark price or the last price; stop-market orders trigger on mark price by…"
      }
    ]
  },
  {
    "slug": "crypto-perp-limit-order-post-only-maker",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "What is a post-only limit order and why use it on perps?",
    "shortQ": "A post-only (add-liquidity-only) limit order is accepted only if it rests in the order book and does not match any existing order. It earns maker fees (often lower than taker, sometimes rebates) and avoids paying the spread. If the price would cross the book immediately, the order is rejected or cancelled (ALO on Hyperliquid, postOnly on Binance/Bybit/dYdX). Use post-only when you want to be a market maker and don't need instant execution.",
    "title": "Post-Only Limit Orders: Maker Fees and Rebates on Perps | AutoCat",
    "desc": "A post-only (add-liquidity-only) limit order is accepted only if it rests in the order book and does not match any existing order.",
    "keywords": "crypto perp limit order post, perps · orders & execution, what is a post-only limit order and why use it on perps",
    "lede": "Exchanges charge makers and takers differently; the post-only flag enforces that the order adds liquidity and never removes it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A post-only (add-liquidity-only) limit order is accepted only if it rests in the order book and does not match any existing order."
      },
      {
        "b": "Most common cause.",
        "t": "A post-only order is expected to fill immediately; it can only rest."
      },
      {
        "b": "The fix.",
        "t": "Place post-only orders slightly away from the mid to rest."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Exchanges charge makers and takers differently; the post-only flag enforces that the order adds liquidity and never removes it."
        ],
        "code": {
          "lines": [
            "// order flags",
            "postOnly: true  (Binance/Bybit/dYdX)",
            "tif: ALO        (Hyperliquid)",
            "// rejected/cancelled if it would cross"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A post-only order is expected to fill immediately; it can only rest.",
          "The price is set at the best ask to buy and the order gets cancelled.",
          "The maker fee is assumed to be always negative; check the tier."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Place post-only orders slightly away from the mid to rest.",
          "Use maker orders for entries when you can wait.",
          "Check the venue's maker/taker fees and rebates."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a post-only limit order and why use it on perps?",
        "a": "A post-only (add-liquidity-only) limit order is accepted only if it rests in the order book and does not match any existing order. It earns maker fees (often lower than taker, sometimes rebates) and avoids paying the spread. If the price would cross the book immediately, the order is rejected or cancelled (ALO on Hyperliquid, postOnly on Binance/Bybit/dYdX). Use post-only when you want to be a market maker and don't need instant execution."
      },
      {
        "q": "Do post-only orders always earn a rebate?",
        "a": "No; maker fees are lower than taker but rebates only exist at higher tiers on some venues."
      },
      {
        "q": "What happens if a post-only order crosses?",
        "a": "It is cancelled or rejected by the matching engine instead of executing, so the order never takes liquidity or pays taker fees."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      },
      {
        "h": "/qa/crypto-gmx-v2-order-execution-fee.html",
        "t": "What is the GMX V2 order execution fee, and why was my swap charged an extra fee?",
        "d": "GMX V2 charges a keeper execution fee on every order on top of the swap or position fee; you send it in ETH with the order, a keeper pays…"
      }
    ]
  },
  {
    "slug": "crypto-perp-ioc-fok-order-types",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "What are IOC and FOK orders on perps?",
    "shortQ": "IOC (immediate-or-cancel) fills as much as possible immediately at the limit price and cancels the remainder, so it never rests on the book; market orders are effectively IOC limit orders with a crossing price. FOK (fill-or-kill) fills the entire order immediately or cancels it entirely — there is no partial fill. They are useful when you need a specific fill now and don't want leftover orders: IOC for flexible size, FOK for all-or-nothing execution (e.g., basis or arbitrage legs).",
    "title": "Perp IOC vs FOK: Immediate-or-Cancel and Fill-or-Kill | AutoCat",
    "desc": "IOC (immediate-or-cancel) fills as much as possible immediately at the limit price and cancels the remainder, so it never rests on the book; market orders are effectively IOC limit orders with a…",
    "keywords": "crypto perp ioc fok order, perps · orders & execution, what are ioc and fok orders on perps",
    "lede": "Time-in-force flags control how the matching engine handles unfilled quantities; IOC and FOK both prevent the order from resting.",
    "short": [
      {
        "b": "The short answer.",
        "t": "IOC (immediate-or-cancel) fills as much as possible immediately at the limit price and cancels the remainder, so it never rests on the book; market orders are effectively IOC limit orders with a crossing price."
      },
      {
        "b": "Most common cause.",
        "t": "FOK is assumed to allow partial fills; it does not."
      },
      {
        "b": "The fix.",
        "t": "Use IOC for market-like execution with a slippage cap."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Time-in-force flags control how the matching engine handles unfilled quantities; IOC and FOK both prevent the order from resting."
        ],
        "code": {
          "lines": [
            "IOC: fill what you can, cancel rest",
            "FOK: fill all or cancel all",
            "// market order = IOC with crossing limit price"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "FOK is assumed to allow partial fills; it does not.",
          "IOC is assumed to rest the remainder on the book.",
          "A market order is assumed to always fill completely."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use IOC for market-like execution with a slippage cap.",
          "Use FOK when you need all-or-nothing (arbitrage legs).",
          "Check the venue's time-in-force naming and support."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are IOC and FOK orders on perps?",
        "a": "IOC (immediate-or-cancel) fills as much as possible immediately at the limit price and cancels the remainder, so it never rests on the book; market orders are effectively IOC limit orders with a crossing price. FOK (fill-or-kill) fills the entire order immediately or cancels it entirely — there is no partial fill. They are useful when you need a specific fill now and don't want leftover orders: IOC for flexible size, FOK for all-or-nothing execution (e.g., basis or arbitrage legs)."
      },
      {
        "q": "Does IOC pay taker fees?",
        "a": "If it takes liquidity yes; an IOC order that rests never exists, so it is effectively taker."
      },
      {
        "q": "What is the difference between IOC and market?",
        "a": "A market order is an IOC order with a limit price set to cross the book; IOC uses your specified limit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-trailing-stop-how-triggers.html",
        "t": "How does a trailing stop order work in crypto futures?",
        "d": "A trailing stop keeps a stop price a fixed distance behind the market as it moves in your favour: for a long, the stop follows the highest…"
      },
      {
        "h": "/qa/crypto-cex-negative-balance-margin.html",
        "t": "Why does my exchange account show a negative balance, and how do I clear it?",
        "d": "A negative balance is a debt: margin or futures trading borrowed funds or lost more than the collateral, interest accrued, or a…"
      }
    ]
  },
  {
    "slug": "crypto-perp-stop-limit-vs-stop-market",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "Should I use a stop-market or stop-limit order on perps?",
    "shortQ": "A stop-market order triggers at the stop price and then executes as a market order: it fills with high certainty but can slip in fast moves (the wick can fill you at a much worse price). A stop-limit order triggers at the stop price and places a limit order: it guarantees the worst price but may never fill if the price gaps past the limit. For risk management (stop-losses), stop-market is often safer for getting out; stop-limit with a small buffer can limit slippage but risks no execution.",
    "title": "Stop-Market vs Stop-Limit: Fill Certainty vs Price Control | AutoCat",
    "desc": "A stop-market order triggers at the stop price and then executes as a market order: it fills with high certainty but can slip in fast moves (the wick can fill you at a much worse price).",
    "keywords": "crypto perp stop limit vs, perps · orders & execution, should i use a stop-market or stop-limit order on perps",
    "lede": "Both are conditional orders; the difference is whether the order sent after the trigger is a market or limit order.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A stop-market order triggers at the stop price and then executes as a market order: it fills with high certainty but can slip in fast moves (the wick can fill you at a much worse price)."
      },
      {
        "b": "Most common cause.",
        "t": "A stop-limit is assumed to guarantee an exit; it can fail to fill in a gap."
      },
      {
        "b": "The fix.",
        "t": "Use stop-market for critical risk exits."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Both are conditional orders; the difference is whether the order sent after the trigger is a market or limit order."
        ],
        "code": {
          "lines": [
            "stopMarket: trigger -> market order (fills at available price)",
            "stopLimit: trigger -> limit order at limit price (may not fill)",
            "// risk of stopLimit: gap through the limit -> unfilled"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A stop-limit is assumed to guarantee an exit; it can fail to fill in a gap.",
          "A stop-market is assumed to fill at exactly the stop price; slippage applies.",
          "Exchanges differ in how they treat 'stop' vs 'stop-limit' trigger prices."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use stop-market for critical risk exits.",
          "If using stop-limit, put the limit with a buffer beyond the stop.",
          "Test trigger behavior with small orders."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I use a stop-market or stop-limit order on perps?",
        "a": "A stop-market order triggers at the stop price and then executes as a market order: it fills with high certainty but can slip in fast moves (the wick can fill you at a much worse price). A stop-limit order triggers at the stop price and places a limit order: it guarantees the worst price but may never fill if the price gaps past the limit. For risk management (stop-losses), stop-market is often safer for getting out; stop-limit with a small buffer can limit slippage but risks no execution."
      },
      {
        "q": "Why did my stop-limit not execute in a crash?",
        "a": "The price gapped past the limit price, so the limit order couldn't fill."
      },
      {
        "q": "Does stop-market have unlimited slippage?",
        "a": "Exchanges apply market price protections/limits that may reject extreme fills; slippage is still possible."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-isolated-vs-cross-margin.html",
        "t": "Should I use isolated or cross margin for a futures position?",
        "d": "Cross margin shares your whole futures wallet balance as collateral across all positions, so a loss or liquidation in one position can draw…"
      },
      {
        "h": "/qa/crypto-gmx-v2-order-execution-fee.html",
        "t": "What is the GMX V2 order execution fee, and why was my swap charged an extra fee?",
        "d": "GMX V2 charges a keeper execution fee on every order on top of the swap or position fee; you send it in ETH with the order, a keeper pays…"
      }
    ]
  },
  {
    "slug": "crypto-perp-trailing-stop-distance-percent",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "How does a trailing stop percentage work on perps?",
    "shortQ": "A trailing stop follows the market price: for a long, the stop sits a set percentage (or absolute offset) below the highest price reached since the order was placed, and rises as price rises; it triggers when price falls by that offset from the peak (for a short, the mirror). The activation price can be set so the trailing starts only after a profit level. Trailing stops lock in gains in trends but may exit early on normal volatility; choose the distance based on the asset's typical swing.",
    "title": "Perp Trailing Stop: Percentage Distance and Trigger Reference | AutoCat",
    "desc": "A trailing stop follows the market price: for a long, the stop sits a set percentage (or absolute offset) below the highest price reached since the order was placed, and rises as price rises; it…",
    "keywords": "crypto perp trailing stop distance, perps · orders & execution, how does a trailing stop percentage work on perps",
    "lede": "The exchange tracks the trigger as the extreme price since placement minus the trailing distance; it triggers on mark or last price depending on configuration.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A trailing stop follows the market price: for a long, the stop sits a set percentage (or absolute offset) below the highest price reached since the order was placed, and rises as price rises; it triggers when price falls by that offset from the peak (for a short, the mirror)."
      },
      {
        "b": "Most common cause.",
        "t": "A tight trailing stop (0.5%) is used on a volatile asset and exits immediately."
      },
      {
        "b": "The fix.",
        "t": "Set trailing distance based on ATR/volatility (e.g., 2-3x typical candle range)."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The exchange tracks the trigger as the extreme price since placement minus the trailing distance; it triggers on mark or last price depending on configuration."
        ],
        "code": {
          "lines": [
            "long trailing: trigger = highestPriceSinceStart * (1 - trailPercent)",
            "short trailing: trigger = lowestPriceSinceStart * (1 + trailPercent)",
            "// activation price optional; reference price = mark/last"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A tight trailing stop (0.5%) is used on a volatile asset and exits immediately.",
          "The trailing reference price (mark vs last) differs from what was expected.",
          "The stop is assumed to be active from entry even before activation price is reached."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set trailing distance based on ATR/volatility (e.g., 2-3x typical candle range).",
          "Use the activation price to avoid early exits.",
          "Check the venue's trigger reference price."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a trailing stop percentage work on perps?",
        "a": "A trailing stop follows the market price: for a long, the stop sits a set percentage (or absolute offset) below the highest price reached since the order was placed, and rises as price rises; it triggers when price falls by that offset from the peak (for a short, the mirror). The activation price can be set so the trailing starts only after a profit level. Trailing stops lock in gains in trends but may exit early on normal volatility; choose the distance based on the asset's typical swing."
      },
      {
        "q": "Does a trailing stop lock in profit?",
        "a": "No; it locks in gains if the trend continues, but gaps can fill below the trigger."
      },
      {
        "q": "Can I modify the trailing distance after placing it?",
        "a": "Usually cancel and re-place; check the venue's order modification support."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-gmx-v2-order-execution-fee.html",
        "t": "What is the GMX V2 order execution fee, and why was my swap charged an extra fee?",
        "d": "GMX V2 charges a keeper execution fee on every order on top of the swap or position fee; you send it in ETH with the order, a keeper pays…"
      },
      {
        "h": "/qa/crypto-cex-fee-tier-vip-maker-taker.html",
        "t": "What are maker and taker fees, and how does an exchange's VIP fee tier work?",
        "d": "A maker adds a limit order that rests in the book and pays a lower fee (sometimes a rebate); a taker fills against existing orders and pays…"
      }
    ]
  },
  {
    "slug": "crypto-perp-twap-order-slicing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "How does a TWAP order work on perps and when should I use it?",
    "shortQ": "A TWAP (time-weighted average price) order splits your total size into equal slices executed at regular intervals over a set duration (e.g., 1 BTC over 60 minutes in 12 slices), so the average fill approximates the market's average price over the window and the order doesn't hit the book all at once. It reduces slippage and market impact for large orders but has exposure to price moves during execution and may be detected by other traders; some venues (Hyperliquid, Binance) offer native TWAP orders, others via bots.",
    "title": "Perp TWAP Orders: Time-Sliced Execution for Large Size | AutoCat",
    "desc": "A TWAP (time-weighted average price) order splits your total size into equal slices executed at regular intervals over a set duration (e.g., 1 BTC over 60 minutes in 12 slices), so the average fill…",
    "keywords": "crypto perp twap order slicing, perps · orders & execution, how does a twap order work on perps and when should i use it",
    "lede": "TWAP divides size by time rather than by volume; each slice is sent as a small order, so the average price tracks the time-average price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A TWAP (time-weighted average price) order splits your total size into equal slices executed at regular intervals over a set duration (e.g., 1 BTC over 60 minutes in 12 slices), so the average fill approximates the market's average price over the window and the order doesn't hit the book all at once."
      },
      {
        "b": "Most common cause.",
        "t": "TWAP is assumed to guarantee the best price; it guarantees an average price over time."
      },
      {
        "b": "The fix.",
        "t": "Use TWAP for size that would otherwise move the book."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "TWAP divides size by time rather than by volume; each slice is sent as a small order, so the average price tracks the time-average price."
        ],
        "code": {
          "lines": [
            "slices = totalSize / N",
            "interval = duration / N",
            "avgPrice ~= time-weighted average market price",
            "// risk: price moves during the window"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "TWAP is assumed to guarantee the best price; it guarantees an average price over time.",
          "TWAP is confused with VWAP which weights by volume.",
          "The slices are sent as market orders without any limit, causing slippage in thin books."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use TWAP for size that would otherwise move the book.",
          "Use limit prices on slices where supported.",
          "Compare with iceberg orders for hidden size."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a TWAP order work on perps and when should I use it?",
        "a": "A TWAP (time-weighted average price) order splits your total size into equal slices executed at regular intervals over a set duration (e.g., 1 BTC over 60 minutes in 12 slices), so the average fill approximates the market's average price over the window and the order doesn't hit the book all at once. It reduces slippage and market impact for large orders but has exposure to price moves during execution and may be detected by other traders; some venues (Hyperliquid, Binance) offer native TWAP orders, others via bots."
      },
      {
        "q": "What is the difference between TWAP and VWAP?",
        "a": "TWAP weights by time; VWAP weights by traded volume over the period."
      },
      {
        "q": "Can other traders detect a TWAP?",
        "a": "Large predictable slices can be noticed; randomizing size/timing helps."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-negative-balance-margin.html",
        "t": "Why does my exchange account show a negative balance, and how do I clear it?",
        "d": "A negative balance is a debt: margin or futures trading borrowed funds or lost more than the collateral, interest accrued, or a…"
      },
      {
        "h": "/qa/crypto-futures-isolated-vs-cross-margin.html",
        "t": "Should I use isolated or cross margin for a futures position?",
        "d": "Cross margin shares your whole futures wallet balance as collateral across all positions, so a loss or liquidation in one position can draw…"
      }
    ]
  },
  {
    "slug": "crypto-perp-minimum-order-size-notional",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "Why does a perp order get rejected for minimum size or notional?",
    "shortQ": "Exchanges set a minimum order size per contract (minimum quantity step, e.g., 0.001 BTC) and a minimum notional value (e.g., $5, $10 or $100 depending on the venue and asset) to keep orders economically viable. An order that is too small in quantity/step, below the minimum notional, or above the maximum order size is rejected. When using leverage with a small balance, the notional must still be above the minimum, which can block very small positions; also check the quantity step (lot size) rounding.",
    "title": "Perp Minimum Order Size and Notional Requirements | AutoCat",
    "desc": "Exchanges set a minimum order size per contract (minimum quantity step, e.g., 0.001 BTC) and a minimum notional value (e.g., $5, $10 or $100 depending on the venue and asset) to keep orders…",
    "keywords": "crypto perp minimum order size, perps · orders & execution, why does a perp order get rejected for minimum size or notional",
    "lede": "Each market has a lot size, minimum quantity and minimum notional in the venue's contract specs; the engine rejects orders outside these bounds.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges set a minimum order size per contract (minimum quantity step, e.g., 0.001 BTC) and a minimum notional value (e.g., $5, $10 or $100 depending on the venue and asset) to keep orders economically viable."
      },
      {
        "b": "Most common cause.",
        "t": "The error is assumed to be about margin when it is the minimum size/notional."
      },
      {
        "b": "The fix.",
        "t": "Read the market's spec (min qty, step, min notional) from the API."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Each market has a lot size, minimum quantity and minimum notional in the venue's contract specs; the engine rejects orders outside these bounds."
        ],
        "code": {
          "lines": [
            "// reject examples",
            "Min order size / min notional",
            "lot size step rounding",
            "max order size / position limit tier",
            "",
            "// check exchange's contract specs"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The error is assumed to be about margin when it is the minimum size/notional.",
          "The quantity is not rounded to the lot step and the order is rejected.",
          "The minimum is assumed the same for every market."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the market's spec (min qty, step, min notional) from the API.",
          "Round sizes to the lot step.",
          "For small accounts, use markets with lower minimums."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a perp order get rejected for minimum size or notional?",
        "a": "Exchanges set a minimum order size per contract (minimum quantity step, e.g., 0.001 BTC) and a minimum notional value (e.g., $5, $10 or $100 depending on the venue and asset) to keep orders economically viable. An order that is too small in quantity/step, below the minimum notional, or above the maximum order size is rejected. When using leverage with a small balance, the notional must still be above the minimum, which can block very small positions; also check the quantity step (lot size) rounding."
      },
      {
        "q": "Is the minimum notional checked before or after leverage?",
        "a": "It applies to the order's notional (size × price), regardless of the leverage used on margin."
      },
      {
        "q": "Why was my partial close rejected?",
        "a": "Closing a tiny remainder below the minimum size/notional can be rejected; close the whole position instead."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-fee-tier-vip-maker-taker.html",
        "t": "What are maker and taker fees, and how does an exchange's VIP fee tier work?",
        "d": "A maker adds a limit order that rests in the book and pays a lower fee (sometimes a rebate); a taker fills against existing orders and pays…"
      },
      {
        "h": "/qa/crypto-futures-trailing-stop-how-triggers.html",
        "t": "How does a trailing stop order work in crypto futures?",
        "d": "A trailing stop keeps a stop price a fixed distance behind the market as it moves in your favour: for a long, the stop follows the highest…"
      }
    ]
  },
  {
    "slug": "crypto-perp-reduce-only-order-explained",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "What does reduce-only mean on a perp order?",
    "shortQ": "A reduce-only order (or position-reduce-only mode on some venues) can only decrease your current position: a sell order with reduce-only will only close an existing long, and if the position is already closed or smaller than the order, the unfilled part is cancelled/rejected rather than opening a short. It is used for stop-losses, take-profits and manual closes to prevent accidentally flipping direction if the position size changes before the order fills.",
    "title": "Reduce-Only Orders: Close or Reduce, Never Flip | AutoCat",
    "desc": "A reduce-only order (or position-reduce-only mode on some venues) can only decrease your current position: a sell order with reduce-only will only close an existing long, and if the position is…",
    "keywords": "crypto perp reduce only order, perps · orders & execution, what does reduce-only mean on a perp order",
    "lede": "The matching engine caps the reduce-only order's fillable quantity at the current position size and cancels the order when the position is closed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A reduce-only order (or position-reduce-only mode on some venues) can only decrease your current position: a sell order with reduce-only will only close an existing long, and if the position is already closed or smaller than the order, the unfilled part is cancelled/rejected rather than opening a short."
      },
      {
        "b": "Most common cause.",
        "t": "A stop-loss without reduce-only opens an opposite position when the size was changed."
      },
      {
        "b": "The fix.",
        "t": "Set reduce-only on all closing orders and triggers."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The matching engine caps the reduce-only order's fillable quantity at the current position size and cancels the order when the position is closed."
        ],
        "code": {
          "lines": [
            "// long 1 BTC",
            "reduceOnly sell 1 BTC -> closes long",
            "reduceOnly sell 2 BTC -> only 1 fills (position 0)",
            "// no position -> reduce-only order rejected/cancelled"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A stop-loss without reduce-only opens an opposite position when the size was changed.",
          "A reduce-only order is assumed to fill the full size even if the position is smaller.",
          "Reduce-only is confused with post-only."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set reduce-only on all closing orders and triggers.",
          "Check position size before placing partial closes.",
          "Use close-position buttons that handle size and reduce-only."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does reduce-only mean on a perp order?",
        "a": "A reduce-only order (or position-reduce-only mode on some venues) can only decrease your current position: a sell order with reduce-only will only close an existing long, and if the position is already closed or smaller than the order, the unfilled part is cancelled/rejected rather than opening a short. It is used for stop-losses, take-profits and manual closes to prevent accidentally flipping direction if the position size changes before the order fills."
      },
      {
        "q": "Does reduce-only work for stop orders?",
        "a": "Yes; reduce-only can be set on trigger orders so they only close."
      },
      {
        "q": "What happens if I place reduce-only with no position?",
        "a": "It is rejected or cancelled because there is nothing to reduce."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-stop-loss-vs-liquidation-order.html",
        "t": "What is the difference between a stop-loss order and liquidation in futures?",
        "d": "A stop-loss is an order you place that enters the book when a trigger price is reached, exiting the position as a normal trade before the…"
      },
      {
        "h": "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        "t": "What is maintenance margin, and how do risk limit tiers change it?",
        "d": "Maintenance margin is the minimum equity the exchange requires to keep a futures position open; when equity falls to that level the…"
      }
    ]
  },
  {
    "slug": "crypto-perp-position-sizing-risk-percent",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "How do I size a perp position so a stop-loss risks a fixed percentage of my account?",
    "shortQ": "Position size = (account equity × risk %) / (entry price − stop price). For example with a $10,000 account, 1% risk ($100) and a long entry at $50,000 with a stop at $48,000 ($2,000 risk per BTC), the size is $100 / $2,000 = 0.05 BTC (notional $2,500, 0.25x leverage on the account). This way the loss if the stop hits is about 1% regardless of leverage; then check that the liquidation price is beyond the stop and fees/funding are included.",
    "title": "Perp Position Sizing: Risk % / Stop Distance = Size | AutoCat",
    "desc": "Position size = (account equity × risk %) / (entry price − stop price). For example with a $10,000 account, 1% risk ($100) and a long entry at $50,000 with a stop at $48,000 ($2,000 risk per BTC),…",
    "keywords": "crypto perp position sizing risk, perps · orders & execution, how do i size a perp position so a stop-loss risks a fixed percentage of my account",
    "lede": "Risk-based sizing ties position size to the stop distance, not to leverage; leverage only determines margin, not risk.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Position size = (account equity × risk %) / (entry price − stop price)."
      },
      {
        "b": "Most common cause.",
        "t": "Leverage is used as the position sizing method and risk per trade is uncontrolled."
      },
      {
        "b": "The fix.",
        "t": "Size by stop distance, not by leverage."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Risk-based sizing ties position size to the stop distance, not to leverage; leverage only determines margin, not risk."
        ],
        "code": {
          "lines": [
            "size = (equity * riskPct) / |entry - stop|",
            "// $10,000 * 1% / $2,000 = 0.05 BTC",
            "notional = size * entry",
            "// check liq price is beyond stop + fees"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Leverage is used as the position sizing method and risk per trade is uncontrolled.",
          "Fees, funding and slippage are ignored in the risk calculation.",
          "The stop is placed inside the liquidation price so the stop never triggers."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Size by stop distance, not by leverage.",
          "Keep the stop before the liquidation price.",
          "Account for fees and slippage in the stop distance."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I size a perp position so a stop-loss risks a fixed percentage of my account?",
        "a": "Position size = (account equity × risk %) / (entry price − stop price). For example with a $10,000 account, 1% risk ($100) and a long entry at $50,000 with a stop at $48,000 ($2,000 risk per BTC), the size is $100 / $2,000 = 0.05 BTC (notional $2,500, 0.25x leverage on the account). This way the loss if the stop hits is about 1% regardless of leverage; then check that the liquidation price is beyond the stop and fees/funding are included."
      },
      {
        "q": "Does higher leverage increase risk?",
        "a": "Higher leverage reduces margin for the same size; risk depends on size and stop distance. It does bring the liquidation price closer."
      },
      {
        "q": "What percentage should I risk per trade?",
        "a": "Commonly 0.5-2% per trade for active trading; it depends on the strategy and drawdown tolerance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-auto-add-margin-binance-mode.html",
        "t": "Is there an auto-add margin feature on Binance futures, and how does it work?",
        "d": "Not for a position you open yourself: on Binance USDⓈ-M futures, automatic margin top-up exists only inside Futures Grid and Futures DCA…"
      },
      {
        "h": "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        "t": "What is maintenance margin, and how do risk limit tiers change it?",
        "d": "Maintenance margin is the minimum equity the exchange requires to keep a futures position open; when equity falls to that level the…"
      }
    ]
  },
  {
    "slug": "crypto-perp-maker-taker-fee-rebate",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "How do maker and taker fees and rebates work on perp exchanges?",
    "shortQ": "Makers add liquidity with resting limit orders and usually pay a lower fee (sometimes a rebate, a negative fee) while takers remove liquidity with market/crossing orders and pay a higher fee. Fee tiers depend on 30-day volume (and sometimes token holdings/staking), with makers and takers each having their own tier table. High-frequency strategies care about the maker/taker difference since it can exceed the spread; check the venue's fee schedule and your tier.",
    "title": "Perp Maker/Taker Fees: Who Pays, Who Rebates | AutoCat",
    "desc": "Makers add liquidity with resting limit orders and usually pay a lower fee (sometimes a rebate, a negative fee) while takers remove liquidity with market/crossing orders and pay a higher fee.",
    "keywords": "crypto perp maker taker fee, perps · orders & execution, how do maker and taker fees and rebates work on perp exchanges",
    "lede": "Exchanges charge differentiated fees to incentivize liquidity provision; the fee is charged on the notional value of each fill.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Makers add liquidity with resting limit orders and usually pay a lower fee (sometimes a rebate, a negative fee) while takers remove liquidity with market/crossing orders and pay a higher fee."
      },
      {
        "b": "Most common cause.",
        "t": "Maker orders always earn a rebate; lower tiers may still have a positive maker fee."
      },
      {
        "b": "The fix.",
        "t": "Check your fee tier and the schedule on the venue."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Exchanges charge differentiated fees to incentivize liquidity provision; the fee is charged on the notional value of each fill."
        ],
        "code": {
          "lines": [
            "makerFee: lower or negative (rebate)",
            "takerFee: higher",
            "tier by 30d volume",
            "fee = notional * rate"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Maker orders always earn a rebate; lower tiers may still have a positive maker fee.",
          "The fee tier is assumed to apply per trade; it's based on rolling volume.",
          "Fees are ignored when comparing venues."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check your fee tier and the schedule on the venue.",
          "Use post-only orders when the strategy allows.",
          "Include fees in breakeven calculations."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do maker and taker fees and rebates work on perp exchanges?",
        "a": "Makers add liquidity with resting limit orders and usually pay a lower fee (sometimes a rebate, a negative fee) while takers remove liquidity with market/crossing orders and pay a higher fee. Fee tiers depend on 30-day volume (and sometimes token holdings/staking), with makers and takers each having their own tier table. High-frequency strategies care about the maker/taker difference since it can exceed the spread; check the venue's fee schedule and your tier."
      },
      {
        "q": "Are fees charged on open and close?",
        "a": "Yes, on every fill (open and close), or a single fee if the venue charges on notional per trade."
      },
      {
        "q": "Do rebates apply to all markets?",
        "a": "Not always; some markets/venues exclude rebates or have different schedules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-isolated-vs-cross-margin.html",
        "t": "Should I use isolated or cross margin for a futures position?",
        "d": "Cross margin shares your whole futures wallet balance as collateral across all positions, so a loss or liquidation in one position can draw…"
      },
      {
        "h": "/qa/crypto-futures-coin-margined-inverse-vs-usdt.html",
        "t": "What is the difference between coin-margined (inverse) and USDT-margined futures?",
        "d": "A USDT-margined (linear) futures contract is priced and settled in the stablecoin, so PnL is linear in the price move. A coin-margined…"
      }
    ]
  },
  {
    "slug": "crypto-perp-rate-limit-order-cancel-api",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "Why does my perp trading bot get rate-limited or rejected orders?",
    "shortQ": "Perp APIs limit order placement, cancellation and query requests per second/minute per account or API key, and often track the order-to-trade ratio (too many orders/cancels without trades can be penalized). Getting a 429/rate-limit error means slow down and back off; repeated violations can lead to temporary bans or order restrictions. Bots should use WebSocket user-data streams instead of polling, batch cancels, reuse connections and pace order updates.",
    "title": "Perp API Rate Limits: Order Rate, Cancel Rate and Backoff | AutoCat",
    "desc": "Perp APIs limit order placement, cancellation and query requests per second/minute per account or API key, and often track the order-to-trade ratio (too many orders/cancels without trades can be…",
    "keywords": "crypto perp rate limit order, perps · orders & execution, why does my perp trading bot get rate-limited or rejected orders",
    "lede": "Exchanges meter API requests and order actions; limits are per key/IP and can be weighted by endpoint; the response usually includes rate-limit headers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Perp APIs limit order placement, cancellation and query requests per second/minute per account or API key, and often track the order-to-trade ratio (too many orders/cancels without trades can be penalized)."
      },
      {
        "b": "Most common cause.",
        "t": "The bot retries immediately on rate-limit errors and hits a ban."
      },
      {
        "b": "The fix.",
        "t": "Read the venue's rate limits and error codes."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Exchanges meter API requests and order actions; limits are per key/IP and can be weighted by endpoint; the response usually includes rate-limit headers."
        ],
        "code": {
          "lines": [
            "// 429 Too Many Requests / error code",
            "// limits: order rate, cancel rate, request weight",
            "// use WS user data; batch cancels; exponential backoff"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot retries immediately on rate-limit errors and hits a ban.",
          "REST polling is used for fills/positions instead of WebSocket streams.",
          "Order-to-trade ratio is ignored; high cancel rates can get flagged."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the venue's rate limits and error codes.",
          "Use WebSocket for market and user data.",
          "Implement exponential backoff and a request queue."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my perp trading bot get rate-limited or rejected orders?",
        "a": "Perp APIs limit order placement, cancellation and query requests per second/minute per account or API key, and often track the order-to-trade ratio (too many orders/cancels without trades can be penalized). Getting a 429/rate-limit error means slow down and back off; repeated violations can lead to temporary bans or order restrictions. Bots should use WebSocket user-data streams instead of polling, batch cancels, reuse connections and pace order updates."
      },
      {
        "q": "Is the limit per IP or per API key?",
        "a": "Often both account/key-level and IP-level limits apply; check the docs."
      },
      {
        "q": "What is the order-to-trade ratio?",
        "a": "The number of orders/cancels per executed trade; very high ratios can be treated as market abuse or spam."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-isolated-vs-cross-margin.html",
        "t": "Should I use isolated or cross margin for a futures position?",
        "d": "Cross margin shares your whole futures wallet balance as collateral across all positions, so a loss or liquidation in one position can draw…"
      },
      {
        "h": "/qa/crypto-futures-coin-margined-inverse-vs-usdt.html",
        "t": "What is the difference between coin-margined (inverse) and USDT-margined futures?",
        "d": "A USDT-margined (linear) futures contract is priced and settled in the stablecoin, so PnL is linear in the price move. A coin-margined…"
      }
    ]
  },
  {
    "slug": "crypto-perp-api-key-ip-whitelist",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "Should I whitelist IP addresses on perp API keys?",
    "shortQ": "Yes: API keys for perp bots should be limited to trading permissions (no withdrawal), restricted to whitelisted IP addresses (the server running the bot), and created specifically for the bot (not your main key). Many exchanges also let you bind keys to an IP and require 2FA for API key creation; keys should be rotated if leaked and stored in environment variables or a secret manager, never in code repositories.",
    "title": "Perp API Key Security: IP Whitelist, Withdrawals and Permissions | AutoCat",
    "desc": "Yes: API keys for perp bots should be limited to trading permissions (no withdrawal), restricted to whitelisted IP addresses (the server running the bot), and created specifically for the bot (not…",
    "keywords": "crypto perp api key ip, perps · orders & execution, should i whitelist ip addresses on perp api keys",
    "lede": "API keys carry permissions and scopes; IP whitelisting means a stolen key can only be used from your server's IP.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes: API keys for perp bots should be limited to trading permissions (no withdrawal), restricted to whitelisted IP addresses (the server running the bot), and created specifically for the bot (not your main key)."
      },
      {
        "b": "Most common cause.",
        "t": "A key with withdrawal permission is used for trading and a leak drains funds."
      },
      {
        "b": "The fix.",
        "t": "Use trade-only keys with IP whitelist."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "API keys carry permissions and scopes; IP whitelisting means a stolen key can only be used from your server's IP."
        ],
        "code": {
          "lines": [
            "// create API key: trade only (no withdraw)",
            "// IP whitelist: bot server IP",
            "// rotate keys periodically; store in env/secret manager",
            "// enable 2FA on the account"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A key with withdrawal permission is used for trading and a leak drains funds.",
          "The key is committed to a public repo and stolen by scanners.",
          "The IP whitelist is set to the wrong IP and the bot can't connect."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use trade-only keys with IP whitelist.",
          "Store keys in environment variables/secret manager.",
          "Rotate keys after any exposure and monitor for unauthorized orders."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I whitelist IP addresses on perp API keys?",
        "a": "Yes: API keys for perp bots should be limited to trading permissions (no withdrawal), restricted to whitelisted IP addresses (the server running the bot), and created specifically for the bot (not your main key). Many exchanges also let you bind keys to an IP and require 2FA for API key creation; keys should be rotated if leaked and stored in environment variables or a secret manager, never in code repositories."
      },
      {
        "q": "Does IP whitelisting work with changing cloud IPs?",
        "a": "You need a static IP or to update the whitelist; consider a fixed egress IP."
      },
      {
        "q": "Can a trading key withdraw?",
        "a": "If you disabled withdrawal permission, no; always check the permission settings."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      },
      {
        "h": "/qa/crypto-futures-trailing-stop-how-triggers.html",
        "t": "How does a trailing stop order work in crypto futures?",
        "d": "A trailing stop keeps a stop price a fixed distance behind the market as it moves in your favour: for a long, the stop follows the highest…"
      }
    ]
  },
  {
    "slug": "crypto-perp-order-cancel-already-filled",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "Why does my cancel request say order not found or already filled?",
    "shortQ": "Cancel requests fail when the order no longer exists: it was filled (fully or partially and the rest cancelled by IOC/FOK), it expired (GTD/day orders), it was already cancelled, or the order ID/client ID is wrong. Bots must treat these as normal race conditions: query the order status/position to see what happened and avoid resending a duplicate close order (which could flip the position). Use client order IDs to match orders and reduce-only on closing orders.",
    "title": "Perp Cancel Errors: Filled, Expired, Already Cancelled | AutoCat",
    "desc": "Cancel requests fail when the order no longer exists: it was filled (fully or partially and the rest cancelled by IOC/FOK), it expired (GTD/day orders), it was already cancelled, or the order…",
    "keywords": "crypto perp order cancel already, perps · orders & execution, why does my cancel request say order not found or already filled",
    "lede": "Orders are removed from the open order book when filled, expired or cancelled; cancel requests on missing orders return an error.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Cancel requests fail when the order no longer exists: it was filled (fully or partially and the rest cancelled by IOC/FOK), it expired (GTD/day orders), it was already cancelled, or the order ID/client ID is wrong."
      },
      {
        "b": "Most common cause.",
        "t": "The bot resends the close order after a cancel error and doubles the position."
      },
      {
        "b": "The fix.",
        "t": "Query order status/position on cancel errors."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Orders are removed from the open order book when filled, expired or cancelled; cancel requests on missing orders return an error."
        ],
        "code": {
          "lines": [
            "// cancel errors",
            "order not found / already filled / already cancelled",
            "// check order status & position after cancel error",
            "// use clientOrderId; reduceOnly closes"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot resends the close order after a cancel error and doubles the position.",
          "Order IDs are assumed persistent after fill.",
          "The stale order list is used without refreshing from the exchange."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Query order status/position on cancel errors.",
          "Use client order IDs to reconcile.",
          "Make closes reduce-only to avoid flips."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my cancel request say order not found or already filled?",
        "a": "Cancel requests fail when the order no longer exists: it was filled (fully or partially and the rest cancelled by IOC/FOK), it expired (GTD/day orders), it was already cancelled, or the order ID/client ID is wrong. Bots must treat these as normal race conditions: query the order status/position to see what happened and avoid resending a duplicate close order (which could flip the position). Use client order IDs to match orders and reduce-only on closing orders."
      },
      {
        "q": "What happens to a partially filled order that gets cancelled?",
        "a": "The filled part stays as a position; the unfilled remainder is cancelled."
      },
      {
        "q": "Should I cancel by client order ID?",
        "a": "Yes, when the venue supports cancel-by-client-order-id it is more robust for bots because the ID is generated by the bot before the exchange assigns an order id."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-last-price-protection-trigger.html",
        "t": "Why didn't my Binance futures stop order trigger when the price touched it?",
        "d": "On Binance USDⓈ-M futures the trigger price can be either the mark price or the last price; stop-market orders trigger on mark price by…"
      },
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      }
    ]
  },
  {
    "slug": "crypto-perp-ordertypes-gtc-day-expire",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "What is a GTC or GTD (day) order on perps?",
    "shortQ": "GTC (good-til-cancelled) orders rest on the book until filled or cancelled; GTD (good-til-date/day) orders expire at a specified time or the venue's session end (often 00:00 UTC or a set hour). Some exchanges also support GTX/post-only and FOK/IOC. Expired GTD orders are removed automatically, so bots should not assume an order stays beyond its expiry; time-in-force behavior differs per venue (some have GTC only).",
    "title": "Perp GTC vs GTD: Good-Til-Cancelled and Good-Til-Date | AutoCat",
    "desc": "GTC (good-til-cancelled) orders rest on the book until filled or cancelled; GTD (good-til-date/day) orders expire at a specified time or the venue's session end (often 00:00 UTC or a set hour).",
    "keywords": "crypto perp ordertypes gtc day, perps · orders & execution, what is a gtc or gtd (day) order on perps",
    "lede": "Time-in-force determines how long an order can rest; GTC has no expiry and GTD has an explicit expiry timestamp.",
    "short": [
      {
        "b": "The short answer.",
        "t": "GTC (good-til-cancelled) orders rest on the book until filled or cancelled; GTD (good-til-date/day) orders expire at a specified time or the venue's session end (often 00:00 UTC or a set hour)."
      },
      {
        "b": "Most common cause.",
        "t": "A GTD order is expected to rest indefinitely; it expires."
      },
      {
        "b": "The fix.",
        "t": "Use GTC for orders that should stay; GTD when you want automatic expiry."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Time-in-force determines how long an order can rest; GTC has no expiry and GTD has an explicit expiry timestamp."
        ],
        "code": {
          "lines": [
            "GTC: rests until filled/cancelled",
            "GTD: expires at a set time/date",
            "// check venue support & expiry timezone (UTC)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A GTD order is expected to rest indefinitely; it expires.",
          "The expiry timestamp is assumed in local time instead of UTC/milliseconds.",
          "GTC is assumed to expire at the end of the day."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use GTC for orders that should stay; GTD when you want automatic expiry.",
          "Set expiry timestamps in the venue's format/timezone.",
          "Refresh order status periodically for GTD."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a GTC or GTD (day) order on perps?",
        "a": "GTC (good-til-cancelled) orders rest on the book until filled or cancelled; GTD (good-til-date/day) orders expire at a specified time or the venue's session end (often 00:00 UTC or a set hour). Some exchanges also support GTX/post-only and FOK/IOC. Expired GTD orders are removed automatically, so bots should not assume an order stays beyond its expiry; time-in-force behavior differs per venue (some have GTC only)."
      },
      {
        "q": "What is a 'Day' order?",
        "a": "An order valid until the end of the trading day/session on that venue."
      },
      {
        "q": "Do perps have trading sessions?",
        "a": "Crypto perps trade 24/7, but some venues have daily expiry rules for Day/GTD orders."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-open-interest-meaning-change.html",
        "t": "What does open interest mean in crypto futures, and what does a rise or fall signal?",
        "d": "Open interest is the total size of all futures or perpetual positions that are still open — every long has a matching short, so it counts…"
      },
      {
        "h": "/qa/crypto-futures-coin-margined-inverse-vs-usdt.html",
        "t": "What is the difference between coin-margined (inverse) and USDT-margined futures?",
        "d": "A USDT-margined (linear) futures contract is priced and settled in the stablecoin, so PnL is linear in the price move. A coin-margined…"
      }
    ]
  },
  {
    "slug": "crypto-perp-liquidation-fee-cost",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "What fees do I pay when my perp position is liquidated?",
    "shortQ": "When a position is liquidated, exchanges typically charge a liquidation fee (sometimes called a clearance fee, often a percentage of the position notional, e.g., 0.5-1.5% or the remaining margin) on top of the loss. The order is executed as a market order, so slippage can add to the loss; any leftover collateral after fees is returned to you (or goes to the insurance fund if the loss exceeds collateral). The fee sizes and rules vary by venue and VIP tier, so check the exchange's liquidation documentation.",
    "title": "Perp Liquidation Fees: Clearance Fee, Slippage and Insurance | AutoCat",
    "desc": "When a position is liquidated, exchanges typically charge a liquidation fee (sometimes called a clearance fee, often a percentage of the position notional, e.g., 0.5-1.5% or the remaining margin) on…",
    "keywords": "crypto perp liquidation fee cost, perps · orders & execution, what fees do i pay when my perp position is liquidated",
    "lede": "Liquidation moves the position to the exchange's liquidation engine (or ADL/insurance fund) at a fee; the trader's margin covers the loss and fees.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When a position is liquidated, exchanges typically charge a liquidation fee (sometimes called a clearance fee, often a percentage of the position notional, e.g., 0.5-1.5% or the remaining margin) on top of the loss."
      },
      {
        "b": "Most common cause.",
        "t": "Liquidation is assumed to cost only the margin; fees and slippage add to it."
      },
      {
        "b": "The fix.",
        "t": "Check the venue's liquidation fee schedule."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Liquidation moves the position to the exchange's liquidation engine (or ADL/insurance fund) at a fee; the trader's margin covers the loss and fees."
        ],
        "code": {
          "lines": [
            "// liquidation",
            "loss = margin used (or remaining equity)",
            "liquidationFee = notional * fee% (venue-specific)",
            "slippage on market execution",
            "// leftover returned; deficit -> insurance fund"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Liquidation is assumed to cost only the margin; fees and slippage add to it.",
          "Liquidation price is assumed exact; wicks and slippage can execute worse.",
          "Liquidation fees are assumed the same across exchanges."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the venue's liquidation fee schedule.",
          "Keep leverage moderate and use stop-losses before liquidation.",
          "Monitor margin ratio in volatile periods."
        ]
      }
    ],
    "faq": [
      {
        "q": "What fees do I pay when my perp position is liquidated?",
        "a": "When a position is liquidated, exchanges typically charge a liquidation fee (sometimes called a clearance fee, often a percentage of the position notional, e.g., 0.5-1.5% or the remaining margin) on top of the loss. The order is executed as a market order, so slippage can add to the loss; any leftover collateral after fees is returned to you (or goes to the insurance fund if the loss exceeds collateral). The fee sizes and rules vary by venue and VIP tier, so check the exchange's liquidation documentation."
      },
      {
        "q": "Do I get any money back after liquidation?",
        "a": "If collateral exceeds losses and fees, any remainder is usually returned; often a liquidation consumes the margin."
      },
      {
        "q": "What is the insurance fund?",
        "a": "A reserve funded by liquidation fees/losses that covers deficits when the liquidated collateral is insufficient."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-trailing-stop-how-triggers.html",
        "t": "How does a trailing stop order work in crypto futures?",
        "d": "A trailing stop keeps a stop price a fixed distance behind the market as it moves in your favour: for a long, the stop follows the highest…"
      },
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      }
    ]
  },
  {
    "slug": "crypto-perp-leverage-change-position-margin",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "What happens when I change leverage on an open perp position?",
    "shortQ": "Leverage on an open position determines the initial margin required; increasing leverage lowers the margin requirement (freeing collateral) but moves the liquidation price closer to the entry price; decreasing leverage requires more margin to be available (you may need to add collateral) and moves the liquidation price further away. On cross margin venues, leverage applies at the account/market level; isolated margin positions can have their own leverage. Check whether the change is allowed with open positions (some venues require no open orders or a margin check).",
    "title": "Changing Perp Leverage: Margin Requirement and Liquidation Price | AutoCat",
    "desc": "Leverage on an open position determines the initial margin required; increasing leverage lowers the margin requirement (freeing collateral) but moves the liquidation price closer to the entry price;…",
    "keywords": "crypto perp leverage change position, perps · orders & execution, what happens when i change leverage on an open perp position",
    "lede": "Initial margin = notional / leverage; liquidation depends on maintenance margin and available collateral, so changing leverage changes the margin buffer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Leverage on an open position determines the initial margin required; increasing leverage lowers the margin requirement (freeing collateral) but moves the liquidation price closer to the entry price; decreasing leverage requires more margin to be available (you may need to add collateral) and moves the liquidation price further away."
      },
      {
        "b": "Most common cause.",
        "t": "Leverage is assumed to be cosmetic; it changes margin and liquidation price."
      },
      {
        "b": "The fix.",
        "t": "Lower leverage when volatility rises; keep buffers."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Initial margin = notional / leverage; liquidation depends on maintenance margin and available collateral, so changing leverage changes the margin buffer."
        ],
        "code": {
          "lines": [
            "initialMargin = notional / leverage",
            "liqPrice ~= entry * (1 - 1/leverage + mmr) for long",
            "// higher leverage -> closer liq; lower -> more margin needed"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Leverage is assumed to be cosmetic; it changes margin and liquidation price.",
          "Lowering leverage is done without enough free collateral and it fails.",
          "Cross vs isolated leverage changes are confused."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Lower leverage when volatility rises; keep buffers.",
          "Check the liquidation price after changing leverage.",
          "Add collateral before lowering leverage if needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when I change leverage on an open perp position?",
        "a": "Leverage on an open position determines the initial margin required; increasing leverage lowers the margin requirement (freeing collateral) but moves the liquidation price closer to the entry price; decreasing leverage requires more margin to be available (you may need to add collateral) and moves the liquidation price further away. On cross margin venues, leverage applies at the account/market level; isolated margin positions can have their own leverage. Check whether the change is allowed with open positions (some venues require no open orders or a margin check)."
      },
      {
        "q": "Does changing leverage change my position size?",
        "a": "No; it changes the margin allocated and liquidation price, not the notional position."
      },
      {
        "q": "Can I change leverage with open orders?",
        "a": "Some venues require cancelling open orders or apply the change to new positions only."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        "t": "What is maintenance margin, and how do risk limit tiers change it?",
        "d": "Maintenance margin is the minimum equity the exchange requires to keep a futures position open; when equity falls to that level the…"
      },
      {
        "h": "/qa/crypto-futures-last-price-protection-trigger.html",
        "t": "Why didn't my Binance futures stop order trigger when the price touched it?",
        "d": "On Binance USDⓈ-M futures the trigger price can be either the mark price or the last price; stop-market orders trigger on mark price by…"
      }
    ]
  },
  {
    "slug": "crypto-perp-account-leverage-tier-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "Why is my max leverage lower than the advertised maximum?",
    "shortQ": "Exchanges set maximum leverage per market and reduce it in tiers as position notional grows (risk limit tiers): e.g., BTC max 100x for small positions, 50x above a notional threshold, 20x, 10x etc. Your max leverage for a new position depends on its notional and the tier's maintenance margin; larger positions need more margin per dollar. Exchanges also lower max leverage for altcoins, new listings or in high-volatility regimes (some adjust dynamically).",
    "title": "Perp Max Leverage Tiers: Position Notional Risk Limits | AutoCat",
    "desc": "Exchanges set maximum leverage per market and reduce it in tiers as position notional grows (risk limit tiers): e.g., BTC max 100x for small positions, 50x above a notional threshold, 20x, 10x etc.",
    "keywords": "crypto perp account leverage tier, perps · orders & execution, why is my max leverage lower than the advertised maximum",
    "lede": "Risk limit tiers define maintenance margin and max leverage for notional brackets; the venue picks the tier for the position size and checks margin accordingly.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges set maximum leverage per market and reduce it in tiers as position notional grows (risk limit tiers): e.g., BTC max 100x for small positions, 50x above a notional threshold, 20x, 10x etc."
      },
      {
        "b": "Most common cause.",
        "t": "The advertised max leverage is assumed available for any size."
      },
      {
        "b": "The fix.",
        "t": "Check the market's risk limit tiers before sizing."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Risk limit tiers define maintenance margin and max leverage for notional brackets; the venue picks the tier for the position size and checks margin accordingly."
        ],
        "code": {
          "lines": [
            "// risk tier example (BTC)",
            "tier 1: notional <= X -> max 100x",
            "tier 2: notional <= Y -> max 50x",
            "// altcoins: lower max leverage",
            "// MMR increases with tier"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The advertised max leverage is assumed available for any size.",
          "Tier changes with size are ignored when planning large positions.",
          "Altcoins are assumed to have the same leverage as BTC."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the market's risk limit tiers before sizing.",
          "Split into subaccounts/markets if you need more leverage? (not recommended).",
          "Use lower leverage in volatile regimes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my max leverage lower than the advertised maximum?",
        "a": "Exchanges set maximum leverage per market and reduce it in tiers as position notional grows (risk limit tiers): e.g., BTC max 100x for small positions, 50x above a notional threshold, 20x, 10x etc. Your max leverage for a new position depends on its notional and the tier's maintenance margin; larger positions need more margin per dollar. Exchanges also lower max leverage for altcoins, new listings or in high-volatility regimes (some adjust dynamically)."
      },
      {
        "q": "Does max leverage change over time?",
        "a": "Yes; exchanges adjust tiers during high volatility or by policy."
      },
      {
        "q": "What is maintenance margin rate (MMR)?",
        "a": "The minimum margin fraction for the tier; it rises with notional in higher tiers."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-negative-balance-margin.html",
        "t": "Why does my exchange account show a negative balance, and how do I clear it?",
        "d": "A negative balance is a debt: margin or futures trading borrowed funds or lost more than the collateral, interest accrued, or a…"
      },
      {
        "h": "/qa/crypto-futures-last-price-protection-trigger.html",
        "t": "Why didn't my Binance futures stop order trigger when the price touched it?",
        "d": "On Binance USDⓈ-M futures the trigger price can be either the mark price or the last price; stop-market orders trigger on mark price by…"
      }
    ]
  },
  {
    "slug": "crypto-perp-order-book-depth-imbalance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "How do I read order book depth imbalance on a perp?",
    "shortQ": "Order book imbalance compares the total size resting on the bid side vs the ask side within a price band (e.g., within 0.5% of mid). More bid depth (imbalance > 1) suggests buying support/short-term upward pressure; more ask depth suggests supply. It's a short-term signal often used by market makers and scalpers, but depth can be spoofed (orders pulled before execution) and changes quickly; pair it with trade flow (taker buy/sell volume) and liquidations rather than relying on it alone.",
    "title": "Order Book Imbalance: Bid/Ask Depth Ratio and Absorption | AutoCat",
    "desc": "Order book imbalance compares the total size resting on the bid side vs the ask side within a price band (e.g., within 0.5% of mid).",
    "keywords": "crypto perp order book depth, perps · orders & execution, how do i read order book depth imbalance on a perp",
    "lede": "Limit orders resting in the book represent potential supply and demand; imbalance measures their relative size near the market price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Order book imbalance compares the total size resting on the bid side vs the ask side within a price band (e.g., within 0.5% of mid)."
      },
      {
        "b": "Most common cause.",
        "t": "Order book imbalance is treated as a guaranteed direction."
      },
      {
        "b": "The fix.",
        "t": "Measure depth within a price band around the mid."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Limit orders resting in the book represent potential supply and demand; imbalance measures their relative size near the market price."
        ],
        "code": {
          "lines": [
            "imbalance = bidDepth / askDepth (within band)",
            "// >1: more bids; <1: more asks",
            "// spoofing: orders cancelled before being hit"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Order book imbalance is treated as a guaranteed direction.",
          "Spoofed orders are assumed real; large orders may be cancelled on approach.",
          "Imbalance is measured over the entire book rather than near the price."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Measure depth within a price band around the mid.",
          "Confirm with trade flow and liquidations.",
          "Be aware of spoofing and iceberg orders."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read order book depth imbalance on a perp?",
        "a": "Order book imbalance compares the total size resting on the bid side vs the ask side within a price band (e.g., within 0.5% of mid). More bid depth (imbalance > 1) suggests buying support/short-term upward pressure; more ask depth suggests supply. It's a short-term signal often used by market makers and scalpers, but depth can be spoofed (orders pulled before execution) and changes quickly; pair it with trade flow (taker buy/sell volume) and liquidations rather than relying on it alone."
      },
      {
        "q": "What is spoofing?",
        "a": "Placing large orders to create a false impression of supply/demand then cancelling before execution."
      },
      {
        "q": "Is imbalance predictive?",
        "a": "It has short-term value for execution, but it's noisy and manipulable; not a standalone strategy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      },
      {
        "h": "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        "t": "What is maintenance margin, and how do risk limit tiers change it?",
        "d": "Maintenance margin is the minimum equity the exchange requires to keep a futures position open; when equity falls to that level the…"
      }
    ]
  },
  {
    "slug": "crypto-perp-iceberg-order-hidden-size",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "What is an iceberg order and how does it hide size on perps?",
    "shortQ": "An iceberg order shows only a small 'tip' quantity on the order book while keeping the rest hidden; each time the tip is filled, a new tip is placed until the total size is done. Large traders use it to avoid showing their full size and moving the market; other participants see repeated small orders at the same price. Iceberg orders are available on some perp venues (and via TWAP/algo orders on others); the hidden part still counts toward order size limits and margin.",
    "title": "Iceberg Orders: Displayed Tip and Hidden Quantity | AutoCat",
    "desc": "An iceberg order shows only a small 'tip' quantity on the order book while keeping the rest hidden; each time the tip is filled, a new tip is placed until the total size is done.",
    "keywords": "crypto perp iceberg order hidden, perps · orders & execution, what is an iceberg order and how does it hide size on perps",
    "lede": "The exchange holds the hidden quantity internally and replenishes the displayed slice after fills; the book shows only the tip.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An iceberg order shows only a small 'tip' quantity on the order book while keeping the rest hidden; each time the tip is filled, a new tip is placed until the total size is done."
      },
      {
        "b": "Most common cause.",
        "t": "Iceberg is assumed to hide the order from the exchange; the exchange knows the total."
      },
      {
        "b": "The fix.",
        "t": "Use iceberg/TWAP for large orders."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "The exchange holds the hidden quantity internally and replenishes the displayed slice after fills; the book shows only the tip."
        ],
        "code": {
          "lines": [
            "iceberg: displaySize (tip) < totalSize",
            "// refills tip after each fill",
            "// hidden part not shown in L2 book"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Iceberg is assumed to hide the order from the exchange; the exchange knows the total.",
          "The repeated small orders at the same price are mistaken for many traders.",
          "The hidden size is assumed free of market impact; fills still consume liquidity."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use iceberg/TWAP for large orders.",
          "Watch for repeated same-price orders as a hint of iceberg depth.",
          "Check which venues support native iceberg orders."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an iceberg order and how does it hide size on perps?",
        "a": "An iceberg order shows only a small 'tip' quantity on the order book while keeping the rest hidden; each time the tip is filled, a new tip is placed until the total size is done. Large traders use it to avoid showing their full size and moving the market; other participants see repeated small orders at the same price. Iceberg orders are available on some perp venues (and via TWAP/algo orders on others); the hidden part still counts toward order size limits and margin."
      },
      {
        "q": "Is an iceberg order the same as TWAP?",
        "a": "Iceberg hides size at one price and replenishes; TWAP splits size over time at varying prices."
      },
      {
        "q": "Can iceberg orders be detected?",
        "a": "Repeated fills at the same price with immediate replenishment are a hint, but not definitive."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-gmx-v2-order-execution-fee.html",
        "t": "What is the GMX V2 order execution fee, and why was my swap charged an extra fee?",
        "d": "GMX V2 charges a keeper execution fee on every order on top of the swap or position fee; you send it in ETH with the order, a keeper pays…"
      },
      {
        "h": "/qa/crypto-futures-coin-margined-inverse-vs-usdt.html",
        "t": "What is the difference between coin-margined (inverse) and USDT-margined futures?",
        "d": "A USDT-margined (linear) futures contract is priced and settled in the stablecoin, so PnL is linear in the price move. A coin-margined…"
      }
    ]
  },
  {
    "slug": "crypto-perp-trading-hours-24-7",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Perps · Orders & Execution",
    "question": "Are crypto perps traded 24/7 and are there funding or maintenance windows?",
    "shortQ": "Crypto perpetual futures trade continuously 24/7, unlike traditional futures with session hours and daily settlement. There are still scheduled events: funding timestamps (e.g., 00:00/08:00/16:00 UTC or hourly), daily/weekly maintenance windows on exchanges (API may be briefly unavailable), and for some venues 'daily settlement' of fees/interest. Traditional market hours matter indirectly because macro news (US market open, FOMC) moves crypto volumes and volatility, especially for BTC/ETH perps.",
    "title": "Crypto Perp Trading Hours: 24/7 Markets and Maintenance | AutoCat",
    "desc": "Crypto perpetual futures trade continuously 24/7, unlike traditional futures with session hours and daily settlement.",
    "keywords": "crypto perp trading hours 24, perps · orders & execution, are crypto perps traded 24/7 and are there funding or maintenance windows",
    "lede": "Perps are exchange/chain-native derivative contracts with no exchange session; funding and maintenance schedules define the operational calendar.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Crypto perpetual futures trade continuously 24/7, unlike traditional futures with session hours and daily settlement."
      },
      {
        "b": "Most common cause.",
        "t": "Traditional futures session hours are assumed for crypto perps."
      },
      {
        "b": "The fix.",
        "t": "Check the exchange's maintenance announcements and funding times (UTC)."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Perps are exchange/chain-native derivative contracts with no exchange session; funding and maintenance schedules define the operational calendar."
        ],
        "code": {
          "lines": [
            "// 24/7 trading",
            "// funding timestamps UTC",
            "// scheduled maintenance windows",
            "// macro sessions affect volatility"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Traditional futures session hours are assumed for crypto perps.",
          "Maintenance windows are ignored and bots don't handle API downtime.",
          "Funding timestamps are assumed at local midnight."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the exchange's maintenance announcements and funding times (UTC).",
          "Make bots resilient to API maintenance responses.",
          "Watch macro events for volatility spikes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are crypto perps traded 24/7 and are there funding or maintenance windows?",
        "a": "Crypto perpetual futures trade continuously 24/7, unlike traditional futures with session hours and daily settlement. There are still scheduled events: funding timestamps (e.g., 00:00/08:00/16:00 UTC or hourly), daily/weekly maintenance windows on exchanges (API may be briefly unavailable), and for some venues 'daily settlement' of fees/interest. Traditional market hours matter indirectly because macro news (US market open, FOMC) moves crypto volumes and volatility, especially for BTC/ETH perps."
      },
      {
        "q": "Do perps settle daily like traditional futures?",
        "a": "No daily settlement; funding is paid on the funding schedule and PnL is unrealized until closing."
      },
      {
        "q": "Is there a weekend effect?",
        "a": "Crypto trades on weekends but liquidity is generally lower, which can increase volatility/slippage."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-negative-balance-margin.html",
        "t": "Why does my exchange account show a negative balance, and how do I clear it?",
        "d": "A negative balance is a debt: margin or futures trading borrowed funds or lost more than the collateral, interest accrued, or a…"
      },
      {
        "h": "/qa/crypto-futures-stop-loss-vs-liquidation-order.html",
        "t": "What is the difference between a stop-loss order and liquidation in futures?",
        "d": "A stop-loss is an order you place that enters the book when a trigger price is reached, exiting the position as a normal trade before the…"
      }
    ]
  },
  {
    "slug": "crypto-options-black-scholes-inputs-iv",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "What inputs does the Black-Scholes model take for a crypto option?",
    "shortQ": "Black-Scholes prices a European option from the underlying price (or forward price), strike, time to expiry, risk-free interest rate, implied volatility and dividend/yield (for crypto, usually the funding/borrow basis or zero yield). The only input you cannot observe in the market is volatility, so traders plug in the implied volatility that matches the option's market price. Crypto options are often quoted on the forward price rather than spot because the perp/futures basis affects the hedge.",
    "title": "Black-Scholes Inputs: Spot/Forward, Strike, Time, Rate and IV | AutoCat",
    "desc": "Black-Scholes prices a European option from the underlying price (or forward price), strike, time to expiry, risk-free interest rate, implied volatility and dividend/yield (for crypto, usually the…",
    "keywords": "crypto options black scholes inputs, options · greeks & iv, what inputs does the black-scholes model take for a crypto option",
    "lede": "The Black-Scholes formula values a European call/put under lognormal prices; IV is the reverse solve of the formula from a market price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Black-Scholes prices a European option from the underlying price (or forward price), strike, time to expiry, risk-free interest rate, implied volatility and dividend/yield (for crypto, usually the funding/borrow basis or zero yield)."
      },
      {
        "b": "Most common cause.",
        "t": "Spot price is used while the market prices off the forward; the basis makes the result off."
      },
      {
        "b": "The fix.",
        "t": "Use an options calculator that takes the forward price or accounts for basis."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The Black-Scholes formula values a European call/put under lognormal prices; IV is the reverse solve of the formula from a market price."
        ],
        "code": {
          "lines": [
            "inputs: S (spot/forward), K (strike), T (years to expiry), r (rate), q (yield/basis), sigma (IV)",
            "call = S*e^-qT*N(d1) - K*e^-rT*N(d2)",
            "put  = K*e^-rT*N(-d2) - S*e^-qT*N(-d1)",
            "// solve sigma from market price -> IV"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Spot price is used while the market prices off the forward; the basis makes the result off.",
          "Time is entered in days instead of years (divide by 365).",
          "Interest rate/funding basis is ignored and deep ITM pricing is off."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use an options calculator that takes the forward price or accounts for basis.",
          "Convert expiry to years (days/365) and use UTC timestamps.",
          "Check whether the venue uses coin-margined (inverse) pricing."
        ]
      }
    ],
    "faq": [
      {
        "q": "What inputs does the Black-Scholes model take for a crypto option?",
        "a": "Black-Scholes prices a European option from the underlying price (or forward price), strike, time to expiry, risk-free interest rate, implied volatility and dividend/yield (for crypto, usually the funding/borrow basis or zero yield). The only input you cannot observe in the market is volatility, so traders plug in the implied volatility that matches the option's market price. Crypto options are often quoted on the forward price rather than spot because the perp/futures basis affects the hedge."
      },
      {
        "q": "Is Black-Scholes accurate for crypto?",
        "a": "It is a convention: market prices imply an IV that varies by strike/expiry (skew/smile), so BS is a quoting tool rather than a perfect model."
      },
      {
        "q": "What is the risk-free rate for crypto?",
        "a": "Typically US Treasury/stablecoin rates are used; for short expiries its effect is small."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Can I claim a loss on a crypto liquidation?",
        "d": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with…"
      },
      {
        "h": "/qa/crypto-futures-stop-loss-vs-liquidation-order.html",
        "t": "What is the difference between a stop-loss order and liquidation in futures?",
        "d": "A stop-loss is an order you place that enters the book when a trigger price is reached, exiting the position as a normal trade before the…"
      }
    ]
  },
  {
    "slug": "crypto-options-greeks-delta-meaning",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "What does delta mean for a crypto option and how is it used for hedging?",
    "shortQ": "Delta = ∂Premium/∂Underlying: a call's delta ranges from 0 to 1 and a put's from −1 to 0 (in standard linear terms). It tells you how much the option price moves per $1 move in the underlying (per 1 BTC for BTC options: a 0.5 delta call gains ~0.5 BTC-value per 1 BTC move) and is used as the hedge ratio: to delta-hedge a long call with delta 0.5 on 1 BTC notional, short 0.5 BTC (or 0.5 BTC notional of perps). Delta also approximates the risk-neutral probability of finishing ITM.",
    "title": "Option Delta: Price Sensitivity and Hedge Ratio | AutoCat",
    "desc": "Delta = ∂Premium/∂Underlying: a call's delta ranges from 0 to 1 and a put's from −1 to 0 (in standard linear terms).",
    "keywords": "crypto options greeks delta meaning, options · greeks & iv, what does delta mean for a crypto option and how is it used for hedging",
    "lede": "Delta is the first derivative of the option price with respect to the underlying; it changes with price, time and volatility (gamma).",
    "short": [
      {
        "b": "The short answer.",
        "t": "Delta = ∂Premium/∂Underlying: a call's delta ranges from 0 to 1 and a put's from −1 to 0 (in standard linear terms)."
      },
      {
        "b": "Most common cause.",
        "t": "Delta is assumed constant; it changes as the underlying moves and time passes."
      },
      {
        "b": "The fix.",
        "t": "Use the venue's Greeks display/API for current delta."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Delta is the first derivative of the option price with respect to the underlying; it changes with price, time and volatility (gamma)."
        ],
        "code": {
          "lines": [
            "call delta: 0 .. 1 (ATM ~0.5, ITM >0.5, OTM <0.5)",
            "put delta: -1 .. 0 (ATM ~ -0.5)",
            "hedge: short underlying = call delta * contract size",
            "// per $1 move: option pnl ~= delta * $1"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Delta is assumed constant; it changes as the underlying moves and time passes.",
          "Coin-margined delta is treated like linear delta without conversion.",
          "Delta-hedging is assumed to remove all risk; gamma/vega/theta remain."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the venue's Greeks display/API for current delta.",
          "Re-hedge as delta changes (gamma risk).",
          "Size hedges to the total delta across all positions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does delta mean for a crypto option and how is it used for hedging?",
        "a": "Delta = ∂Premium/∂Underlying: a call's delta ranges from 0 to 1 and a put's from −1 to 0 (in standard linear terms). It tells you how much the option price moves per $1 move in the underlying (per 1 BTC for BTC options: a 0.5 delta call gains ~0.5 BTC-value per 1 BTC move) and is used as the hedge ratio: to delta-hedge a long call with delta 0.5 on 1 BTC notional, short 0.5 BTC (or 0.5 BTC notional of perps). Delta also approximates the risk-neutral probability of finishing ITM."
      },
      {
        "q": "What is delta-neutral options trading?",
        "a": "Combining option positions and hedges so total delta is zero, isolating vega/theta exposure."
      },
      {
        "q": "Is delta the same as probability?",
        "a": "It is approximately the risk-neutral probability of expiring ITM, not the real-world probability."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-insurance-fund-purpose.html",
        "t": "What is the futures insurance fund, and when is it used?",
        "d": "The insurance fund is a venue-owned pool of money that absorbs losses when a liquidated position cannot be closed at a price better than…"
      },
      {
        "h": "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        "t": "What is maintenance margin, and how do risk limit tiers change it?",
        "d": "Maintenance margin is the minimum equity the exchange requires to keep a futures position open; when equity falls to that level the…"
      }
    ]
  },
  {
    "slug": "crypto-options-gamma-convexity-delta-change",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "What is gamma in options and why does it spike near expiry?",
    "shortQ": "Gamma = ∂Delta/∂Underlying: it measures how fast delta changes as the underlying moves. Long options have positive gamma (delta moves in your favor as price moves, gains accelerate) while short options have negative gamma (losses accelerate). Gamma is highest for at-the-money options with little time to expiry, which is why the last days before expiry are dangerous for short-option sellers: small price moves cause large delta swings and margin calls.",
    "title": "Option Gamma: Delta Change Rate and Expiry Spike | AutoCat",
    "desc": "Gamma = ∂Delta/∂Underlying: it measures how fast delta changes as the underlying moves. Long options have positive gamma (delta moves in your favor as price moves, gains accelerate) while short…",
    "keywords": "crypto options gamma convexity delta, options · greeks & iv, what is gamma in options and why does it spike near expiry",
    "lede": "Gamma is the second derivative of option price with respect to the underlying; it concentrates at-the-money as time to expiry shrinks.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Gamma = ∂Delta/∂Underlying: it measures how fast delta changes as the underlying moves."
      },
      {
        "b": "Most common cause.",
        "t": "Gamma is ignored when selling near-expiry options; losses can spike fast."
      },
      {
        "b": "The fix.",
        "t": "Avoid large short-gamma positions into expiry."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Gamma is the second derivative of option price with respect to the underlying; it concentrates at-the-money as time to expiry shrinks."
        ],
        "code": {
          "lines": [
            "long option -> positive gamma (delta follows price)",
            "short option -> negative gamma (delta moves against you)",
            "// ATM + short time to expiry -> max gamma",
            "// gamma pnl ~= 0.5 * gamma * (dS)^2"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Gamma is ignored when selling near-expiry options; losses can spike fast.",
          "Gamma is assumed positive for both long and short positions.",
          "Gamma-only pnl ignores theta and vega."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Avoid large short-gamma positions into expiry.",
          "Delta-hedge more frequently when gamma is high.",
          "Size positions by gamma risk, not only delta."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is gamma in options and why does it spike near expiry?",
        "a": "Gamma = ∂Delta/∂Underlying: it measures how fast delta changes as the underlying moves. Long options have positive gamma (delta moves in your favor as price moves, gains accelerate) while short options have negative gamma (losses accelerate). Gamma is highest for at-the-money options with little time to expiry, which is why the last days before expiry are dangerous for short-option sellers: small price moves cause large delta swings and margin calls."
      },
      {
        "q": "Who benefits from high gamma?",
        "a": "Long option holders (convexity); short option sellers lose from it."
      },
      {
        "q": "How does gamma relate to theta?",
        "a": "Usually long gamma costs theta (time decay) and short gamma earns theta."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-margin-futures-1256.html",
        "t": "How are crypto futures taxed under Section 1256 in the US?",
        "d": "Regulated futures contracts, including listed Bitcoin and Ether futures on a US regulated exchange like the CME, are generally Section 1256…"
      },
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      }
    ]
  },
  {
    "slug": "crypto-options-theta-time-decay-profile",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "How does theta (time decay) work for crypto options?",
    "shortQ": "Theta = ∂Premium/∂Time: the premium lost each day as expiry approaches, all else equal. Long options pay theta (lose value), short options collect theta. Theta decay is slow early and accelerates in the last 30-7 days for at-the-money options, which is why short-dated sellers earn faster but take higher gamma risk. In crypto, theta is also affected by implied volatility and the funding/basis (forward) used in pricing.",
    "title": "Option Theta: Time Decay and the Expiry Acceleration | AutoCat",
    "desc": "Theta = ∂Premium/∂Time: the premium lost each day as expiry approaches, all else equal. Long options pay theta (lose value), short options collect theta.",
    "keywords": "crypto options theta time decay, options · greeks & iv, how does theta (time decay) work for crypto options",
    "lede": "Theta is the option's sensitivity to time passing; it is largest for ATM options close to expiry and is related to gamma through the underlying's volatility.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Theta = ∂Premium/∂Time: the premium lost each day as expiry approaches, all else equal."
      },
      {
        "b": "Most common cause.",
        "t": "Theta is assumed constant per day; it accelerates near expiry."
      },
      {
        "b": "The fix.",
        "t": "Buy longer-dated options if you don't have a near-term directional view."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Theta is the option's sensitivity to time passing; it is largest for ATM options close to expiry and is related to gamma through the underlying's volatility."
        ],
        "code": {
          "lines": [
            "theta = dPremium / dTime (per day or per year)",
            "long option: theta < 0 (loses value)",
            "short option: theta > 0 (earns)",
            "// ATM decay accelerates in final weeks"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Theta is assumed constant per day; it accelerates near expiry.",
          "Theta is ignored when buying short-dated options.",
          "Theta income is treated as risk-free; short gamma risk remains."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Buy longer-dated options if you don't have a near-term directional view.",
          "Short-dated selling collects theta but needs gamma risk management.",
          "Use the venue's theta in $ or coin terms."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does theta (time decay) work for crypto options?",
        "a": "Theta = ∂Premium/∂Time: the premium lost each day as expiry approaches, all else equal. Long options pay theta (lose value), short options collect theta. Theta decay is slow early and accelerates in the last 30-7 days for at-the-money options, which is why short-dated sellers earn faster but take higher gamma risk. In crypto, theta is also affected by implied volatility and the funding/basis (forward) used in pricing."
      },
      {
        "q": "Is theta the same for calls and puts?",
        "a": "Both long calls and long puts have negative theta; short calls/puts have positive theta."
      },
      {
        "q": "Can theta be positive for a long option?",
        "a": "Sometimes for deep ITM puts with high rates, but generally long options have negative theta."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-bond-yield.html",
        "t": "How does a tokenized bond pay interest?",
        "d": "A tokenized bond represents a debt claim on the issuer. The issuer pays a coupon, either at a fixed rate or a floating rate, on set dates,…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-etf-options.html",
        "t": "Are tokenized ETFs and funds available on-chain?",
        "d": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks. They are issued…"
      }
    ]
  },
  {
    "slug": "crypto-options-vega-iv-sensitivity",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "What is vega and how does implied volatility change option prices?",
    "shortQ": "Vega = ∂Premium/∂IV: how much the option price changes when implied volatility moves by 1 percentage point (e.g., a vega of 500 means +$500 per +1 vol point for a $100k notional). Long options have positive vega (gain when IV rises), short options negative. Vega is highest for at-the-money options with longer time to expiry; in crypto, IV can move sharply around events (FOMC, halvings, crashes) so vega risk matters even for delta-neutral positions.",
    "title": "Option Vega: Price Change per 1% Implied Volatility | AutoCat",
    "desc": "Vega = ∂Premium/∂IV: how much the option price changes when implied volatility moves by 1 percentage point (e.g., a vega of 500 means +$500 per +1 vol point for a $100k notional).",
    "keywords": "crypto options vega iv sensitivity, options · greeks & iv, what is vega and how does implied volatility change option prices",
    "lede": "Implied volatility is the market's price of uncertainty; vega measures the option's exposure to changes in that implied volatility.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Vega = ∂Premium/∂IV: how much the option price changes when implied volatility moves by 1 percentage point (e.g., a vega of 500 means +$500 per +1 vol point for a $100k notional)."
      },
      {
        "b": "Most common cause.",
        "t": "Vega is ignored when IV is high; buying high IV can lose to vega decay even if price is flat."
      },
      {
        "b": "The fix.",
        "t": "Check IV before buying options: high IV makes options expensive."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Implied volatility is the market's price of uncertainty; vega measures the option's exposure to changes in that implied volatility."
        ],
        "code": {
          "lines": [
            "vega = dPremium / dIV",
            "long option: vega > 0",
            "short option: vega < 0",
            "// ATM + long-dated -> highest vega"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Vega is ignored when IV is high; buying high IV can lose to vega decay even if price is flat.",
          "Vega is assumed the same for all strikes/expiries.",
          "IV is assumed constant; it fluctuates with demand and events."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check IV before buying options: high IV makes options expensive.",
          "Consider selling options when IV is elevated (vega short).",
          "Monitor DVOL/IV term structure."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is vega and how does implied volatility change option prices?",
        "a": "Vega = ∂Premium/∂IV: how much the option price changes when implied volatility moves by 1 percentage point (e.g., a vega of 500 means +$500 per +1 vol point for a $100k notional). Long options have positive vega (gain when IV rises), short options negative. Vega is highest for at-the-money options with longer time to expiry; in crypto, IV can move sharply around events (FOMC, halvings, crashes) so vega risk matters even for delta-neutral positions."
      },
      {
        "q": "Is high IV good for option buyers?",
        "a": "Usually no; high IV means you pay more for the same optionality, and IV tends to fall back after events."
      },
      {
        "q": "What is vega in coin terms?",
        "a": "For coin-margined options, vega is quoted in the underlying coin (e.g., BTC per 1% vol)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-bond-yield.html",
        "t": "How does a tokenized bond pay interest?",
        "d": "A tokenized bond represents a debt claim on the issuer. The issuer pays a coupon, either at a fixed rate or a floating rate, on set dates,…"
      }
    ]
  },
  {
    "slug": "crypto-options-rho-interest-rate-minor",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "Does rho (interest rate sensitivity) matter for crypto options?",
    "shortQ": "Rho = ∂Premium/∂Interest rate: the option price change per 1% change in the risk-free rate. For short-dated crypto options (days to a few months) rho is small and usually ignored, but for longer-dated options (LEAPS) or when rates change sharply, rho affects deep ITM/OTM pricing. In crypto, the more relevant 'carry' for pricing is often the futures basis or perp funding (which act like a dividend/yield in the pricing model) rather than the fiat risk-free rate.",
    "title": "Option Rho: Interest Rate Sensitivity Is Small in Crypto | AutoCat",
    "desc": "Rho = ∂Premium/∂Interest rate: the option price change per 1% change in the risk-free rate.",
    "keywords": "crypto options rho interest rate, options · greeks & iv, does rho (interest rate sensitivity) matter for crypto options",
    "lede": "Rho is the option's sensitivity to rates; in Black-Scholes it enters through discounting and the forward price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Rho = ∂Premium/∂Interest rate: the option price change per 1% change in the risk-free rate."
      },
      {
        "b": "Most common cause.",
        "t": "Rho is assumed important for weekly options; it's minor there."
      },
      {
        "b": "The fix.",
        "t": "Ignore rho for short-dated trades but check long-dated option pricing."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Rho is the option's sensitivity to rates; in Black-Scholes it enters through discounting and the forward price."
        ],
        "code": {
          "lines": [
            "rho = dPremium / dr",
            "// small for short-dated options",
            "// crypto: forward basis/funding may matter more than fiat rates"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Rho is assumed important for weekly options; it's minor there.",
          "The futures basis/funding carry is ignored for long-dated crypto options.",
          "Rates are assumed zero; long-dated puts/calls pricing is slightly off."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Ignore rho for short-dated trades but check long-dated option pricing.",
          "Use forward-based pricing for crypto options to account for basis.",
          "Check the venue's pricing convention."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does rho (interest rate sensitivity) matter for crypto options?",
        "a": "Rho = ∂Premium/∂Interest rate: the option price change per 1% change in the risk-free rate. For short-dated crypto options (days to a few months) rho is small and usually ignored, but for longer-dated options (LEAPS) or when rates change sharply, rho affects deep ITM/OTM pricing. In crypto, the more relevant 'carry' for pricing is often the futures basis or perp funding (which act like a dividend/yield in the pricing model) rather than the fiat risk-free rate."
      },
      {
        "q": "Is the risk-free rate zero for crypto?",
        "a": "No; USD rates are used in pricing, though crypto-specific carry is often the perp/futures basis."
      },
      {
        "q": "Does rho matter for LEAPS?",
        "a": "Yes; for long-dated options, rate changes have a noticeable effect, mostly on ITM options."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-adl-indicator-5-bars.html",
        "t": "Why is my futures ADL indicator showing five bars, and how do I lower the risk?",
        "d": "Automatic deleveraging (ADL) ranks profitable positions by how much they would contribute to closing a liquidation shortfall; five filled…"
      },
      {
        "h": "/qa/crypto-tax-us-margin-futures-1256.html",
        "t": "How are crypto futures taxed under Section 1256 in the US?",
        "d": "Regulated futures contracts, including listed Bitcoin and Ether futures on a US regulated exchange like the CME, are generally Section 1256…"
      }
    ]
  },
  {
    "slug": "crypto-options-implied-volatility-calculation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "How is implied volatility calculated from an option price?",
    "shortQ": "Implied volatility (IV) is the volatility input that makes the Black-Scholes price equal to the option's market price. It is found numerically (no closed-form inversion): start with a guess (e.g., 50%) and iterate (Newton-Raphson or bisection) until the model price matches the market price to a small tolerance. On venues like Deribit, IV is quoted directly (e.g., 55%) and can be read from the API/UI; different strikes/expiries have different IVs (the smile/skew).",
    "title": "Implied Volatility: Solving Black-Scholes for Sigma | AutoCat",
    "desc": "Implied volatility (IV) is the volatility input that makes the Black-Scholes price equal to the option's market price.",
    "keywords": "crypto options implied volatility calculation, options · greeks & iv, how is implied volatility calculated from an option price",
    "lede": "Black-Scholes price is monotonic in volatility, so a numerical root-finder finds the IV for a given price; IV is a quoting convention reflecting supply and demand.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Implied volatility (IV) is the volatility input that makes the Black-Scholes price equal to the option's market price."
      },
      {
        "b": "Most common cause.",
        "t": "IV is assumed constant across strikes; the smile/skew says otherwise."
      },
      {
        "b": "The fix.",
        "t": "Use the exchange's quoted IV or a standard calculator."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Black-Scholes price is monotonic in volatility, so a numerical root-finder finds the IV for a given price; IV is a quoting convention reflecting supply and demand."
        ],
        "code": {
          "lines": [
            "find sigma: BS(S, K, T, r, q, sigma) = marketPrice",
            "// Newton: sigma -= (BS - price) / vega",
            "// IV quoted in % (e.g., 55%)",
            "// smile: IV differs by strike"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "IV is assumed constant across strikes; the smile/skew says otherwise.",
          "Days are used as years in the time input and IV comes out wrong.",
          "IV is interpreted as a forecast; it's a market price for volatility."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the exchange's quoted IV or a standard calculator.",
          "Compare IV across strikes/expiries to spot skew.",
          "Check IV before buying/selling options."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is implied volatility calculated from an option price?",
        "a": "Implied volatility (IV) is the volatility input that makes the Black-Scholes price equal to the option's market price. It is found numerically (no closed-form inversion): start with a guess (e.g., 50%) and iterate (Newton-Raphson or bisection) until the model price matches the market price to a small tolerance. On venues like Deribit, IV is quoted directly (e.g., 55%) and can be read from the API/UI; different strikes/expiries have different IVs (the smile/skew)."
      },
      {
        "q": "Why is IV higher for OTM puts?",
        "a": "Crash protection demand; the put skew reflects the market paying more for downside insurance."
      },
      {
        "q": "Is IV the same as realized volatility?",
        "a": "No; IV is expected/future volatility implied by prices, realized is measured from past price moves."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-etf-options.html",
        "t": "Are tokenized ETFs and funds available on-chain?",
        "d": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks. They are issued…"
      }
    ]
  },
  {
    "slug": "crypto-options-dvol-index-deribit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "What is the DVOL index and how is it used?",
    "shortQ": "DVOL is an implied volatility index (like a crypto VIX) for BTC and ETH, computed from Deribit option prices over a 30-day horizon. It represents the market's expected 30-day volatility annualized in %, aggregated across strikes/expiries via a variance-swap-type formula. Traders use DVOL to gauge whether options are cheap or expensive relative to history; a rising DVOL means more expected volatility and usually higher option premiums.",
    "title": "DVOL: Deribit Implied Volatility Index for BTC and ETH | AutoCat",
    "desc": "DVOL is an implied volatility index (like a crypto VIX) for BTC and ETH, computed from Deribit option prices over a 30-day horizon.",
    "keywords": "crypto options dvol index deribit, options · greeks & iv, what is the dvol index and how is it used",
    "lede": "DVOL aggregates the implied variance of options across strikes for a constant 30-day maturity, similar to how VIX is constructed from SPX options.",
    "short": [
      {
        "b": "The short answer.",
        "t": "DVOL is an implied volatility index (like a crypto VIX) for BTC and ETH, computed from Deribit option prices over a 30-day horizon."
      },
      {
        "b": "Most common cause.",
        "t": "DVOL is assumed to be a price forecast; it's implied volatility."
      },
      {
        "b": "The fix.",
        "t": "Compare DVOL with historical levels and realized vol."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "DVOL aggregates the implied variance of options across strikes for a constant 30-day maturity, similar to how VIX is constructed from SPX options."
        ],
        "code": {
          "lines": [
            "// DVOL = 30-day implied volatility index (BTC, ETH)",
            "// sourced from Deribit options",
            "// high DVOL -> options expensive; low -> cheap",
            "// compare with realized volatility"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "DVOL is assumed to be a price forecast; it's implied volatility.",
          "DVOL is assumed to equal the IV of a single ATM option.",
          "DVOL moves are treated as tradeable directly (it's an index)."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare DVOL with historical levels and realized vol.",
          "Use DVOL for timing option buying/selling.",
          "Check term structure for shorter/longer expiries."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the DVOL index and how is it used?",
        "a": "DVOL is an implied volatility index (like a crypto VIX) for BTC and ETH, computed from Deribit option prices over a 30-day horizon. It represents the market's expected 30-day volatility annualized in %, aggregated across strikes/expiries via a variance-swap-type formula. Traders use DVOL to gauge whether options are cheap or expensive relative to history; a rising DVOL means more expected volatility and usually higher option premiums."
      },
      {
        "q": "Can I trade DVOL directly?",
        "a": "Not natively on Deribit; DVOL is an index, though related products/exchanges may offer variance trades."
      },
      {
        "q": "What does a spike in DVOL signal?",
        "a": "Increased expected volatility, often accompanying price drops or major events."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-margin-futures-1256.html",
        "t": "How are crypto futures taxed under Section 1256 in the US?",
        "d": "Regulated futures contracts, including listed Bitcoin and Ether futures on a US regulated exchange like the CME, are generally Section 1256…"
      },
      {
        "h": "/qa/crypto-futures-stop-loss-vs-liquidation-order.html",
        "t": "What is the difference between a stop-loss order and liquidation in futures?",
        "d": "A stop-loss is an order you place that enters the book when a trigger price is reached, exiting the position as a normal trade before the…"
      }
    ]
  },
  {
    "slug": "crypto-options-put-call-parity-arbitrage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "What is put-call parity and how does it apply to crypto options?",
    "shortQ": "For European options on the same strike and expiry, put-call parity says: call price − put price = (forward price − strike) discounted to present. If the market prices deviate from this (after fees and funding), there is an arbitrage: buy the cheap side, sell the expensive side and hedge with the forward/perp/futures to lock the difference. On crypto venues like Deribit, options are coin-margined (inverse), so the parity formula is adjusted with the coin-quoted prices and forward.",
    "title": "Put-Call Parity: C - P = Forward - Strike (Discounted) | AutoCat",
    "desc": "For European options on the same strike and expiry, put-call parity says: call price − put price = (forward price − strike) discounted to present.",
    "keywords": "crypto options put call parity, options · greeks & iv, what is put-call parity and how does it apply to crypto options",
    "lede": "Parity follows from the payoff identity: a call minus a put equals a forward contract at the strike; discounting and carry link it to spot.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For European options on the same strike and expiry, put-call parity says: call price − put price = (forward price − strike) discounted to present."
      },
      {
        "b": "Most common cause.",
        "t": "Parity is applied to spot instead of the forward and the basis distorts the check."
      },
      {
        "b": "The fix.",
        "t": "Use forward prices for parity checks on crypto options."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Parity follows from the payoff identity: a call minus a put equals a forward contract at the strike; discounting and carry link it to spot."
        ],
        "code": {
          "lines": [
            "C - P = e^(-rT) * (F - K)",
            "// F = forward price (spot adjusted for carry/basis)",
            "// deviation beyond fees = arbitrage",
            "// coin-margined: convert to linear terms"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Parity is applied to spot instead of the forward and the basis distorts the check.",
          "Coin-margined option prices are treated as USD prices.",
          "Fees and settlement rules are ignored and the 'arbitrage' is unprofitable."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use forward prices for parity checks on crypto options.",
          "Account for fees, funding and exercise/settlement.",
          "Compare the synthetic forward implied by options with perp/futures."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is put-call parity and how does it apply to crypto options?",
        "a": "For European options on the same strike and expiry, put-call parity says: call price − put price = (forward price − strike) discounted to present. If the market prices deviate from this (after fees and funding), there is an arbitrage: buy the cheap side, sell the expensive side and hedge with the forward/perp/futures to lock the difference. On crypto venues like Deribit, options are coin-margined (inverse), so the parity formula is adjusted with the coin-quoted prices and forward."
      },
      {
        "q": "Is put-call parity exact in practice?",
        "a": "It holds closely; deviations exist due to fees, liquidity and settlement mechanics."
      },
      {
        "q": "What is a conversion/reversal?",
        "a": "Arbitrage trades using parity: conversion (long underlying + long put + short call) or reversal (short underlying + long call + short put)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-bond-yield.html",
        "t": "How does a tokenized bond pay interest?",
        "d": "A tokenized bond represents a debt claim on the issuer. The issuer pays a coupon, either at a fixed rate or a floating rate, on set dates,…"
      }
    ]
  },
  {
    "slug": "crypto-options-iv-skew-put-call",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "What is implied volatility skew in crypto options?",
    "shortQ": "IV skew is the difference in implied volatility between strikes: in crypto, out-of-the-money puts typically have higher IV than ATM calls (negative skew/put skew) because investors pay up for downside protection and fear crashes; in strong bull markets the skew can flatten or flip to call skew. It is measured by comparing e.g. 25-delta put IV minus 25-delta call IV for the same expiry. Skew reflects hedging demand and tail-risk pricing, not just forecasting.",
    "title": "Option IV Skew: Why OTM Puts Usually Cost More | AutoCat",
    "desc": "IV skew is the difference in implied volatility between strikes: in crypto, out-of-the-money puts typically have higher IV than ATM calls (negative skew/put skew) because investors pay up for…",
    "keywords": "crypto options iv skew put, options · greeks & iv, what is implied volatility skew in crypto options",
    "lede": "The volatility smile/skew comes from option supply and demand by strike; under Black-Scholes assumptions IV should be constant, but markets price tail risk differently.",
    "short": [
      {
        "b": "The short answer.",
        "t": "IV skew is the difference in implied volatility between strikes: in crypto, out-of-the-money puts typically have higher IV than ATM calls (negative skew/put skew) because investors pay up for downside protection and fear crashes; in strong bull markets the skew can flatten or flip to call skew."
      },
      {
        "b": "Most common cause.",
        "t": "IV is assumed the same for all strikes and the skew is ignored in pricing."
      },
      {
        "b": "The fix.",
        "t": "Look at skew before buying downside protection (put options may be expensive)."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The volatility smile/skew comes from option supply and demand by strike; under Black-Scholes assumptions IV should be constant, but markets price tail risk differently."
        ],
        "code": {
          "lines": [
            "skew = IV(25-delta put) - IV(25-delta call)",
            "// crypto usually negative (puts IV > calls IV)",
            "// bull mania -> skew flattens/positive",
            "// measured per expiry"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "IV is assumed the same for all strikes and the skew is ignored in pricing.",
          "A steep put skew is read as a guaranteed crash; it's demand for protection.",
          "Skew is compared across different expiries without adjusting time."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Look at skew before buying downside protection (put options may be expensive).",
          "Compare skew across expiries for risk sentiment.",
          "Strategies: sell put skew when it's extreme (with risk controls)."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is implied volatility skew in crypto options?",
        "a": "IV skew is the difference in implied volatility between strikes: in crypto, out-of-the-money puts typically have higher IV than ATM calls (negative skew/put skew) because investors pay up for downside protection and fear crashes; in strong bull markets the skew can flatten or flip to call skew. It is measured by comparing e.g. 25-delta put IV minus 25-delta call IV for the same expiry. Skew reflects hedging demand and tail-risk pricing, not just forecasting."
      },
      {
        "q": "What is call skew?",
        "a": "OTM calls trading at higher IV than puts, often during strong rallies or speculative mania."
      },
      {
        "q": "Can skew be arbitraged?",
        "a": "Only partially through risk reversals/butterflies; it reflects genuine hedging demand and risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      },
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      }
    ]
  },
  {
    "slug": "crypto-options-straddle-strangle-strategy",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "What is a long straddle vs long strangle in options?",
    "shortQ": "A long straddle buys an ATM call and ATM put at the same strike/expiry: you profit if the price moves a lot in either direction (long volatility), but you pay two premiums and lose on time decay if it stays flat. A long strangle buys an OTM call and OTM put (wider breakevens, cheaper premium) — it needs a bigger move to profit but costs less. Breakevens: straddle = strike ± total premium; strangle = put strike − premium and call strike + premium. Both are long gamma/vega and short theta.",
    "title": "Straddle vs Strangle: Long Volatility Strategies Compared | AutoCat",
    "desc": "A long straddle buys an ATM call and ATM put at the same strike/expiry: you profit if the price moves a lot in either direction (long volatility), but you pay two premiums and lose on time decay if…",
    "keywords": "crypto options straddle strangle strategy, options · greeks & iv, what is a long straddle vs long strangle in options",
    "lede": "Both positions are delta-neutral at initiation (straddle) and long volatility; payoff grows with absolute price moves beyond breakevens.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A long straddle buys an ATM call and ATM put at the same strike/expiry: you profit if the price moves a lot in either direction (long volatility), but you pay two premiums and lose on time decay if it stays flat."
      },
      {
        "b": "Most common cause.",
        "t": "Straddles are assumed to win on any big move; movement must exceed total premium."
      },
      {
        "b": "The fix.",
        "t": "Compare total premium to expected move (IV-based) before buying."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Both positions are delta-neutral at initiation (straddle) and long volatility; payoff grows with absolute price moves beyond breakevens."
        ],
        "code": {
          "lines": [
            "straddle: long ATM call + ATM put (same strike)",
            "breakeven: K ± (call+put premium)",
            "strangle: long OTM call + OTM put",
            "breakeven: putStrike - premium, callStrike + premium"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Straddles are assumed to win on any big move; movement must exceed total premium.",
          "Theta decay is ignored; short-dated straddles lose fast if price stays flat.",
          "IV is ignored: buying a straddle at high IV is riskier (vega short after event)."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare total premium to expected move (IV-based) before buying.",
          "Avoid buying straddles right before events when IV is already high.",
          "Use strangles to reduce premium at the cost of a bigger required move."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a long straddle vs long strangle in options?",
        "a": "A long straddle buys an ATM call and ATM put at the same strike/expiry: you profit if the price moves a lot in either direction (long volatility), but you pay two premiums and lose on time decay if it stays flat. A long strangle buys an OTM call and OTM put (wider breakevens, cheaper premium) — it needs a bigger move to profit but costs less. Breakevens: straddle = strike ± total premium; strangle = put strike − premium and call strike + premium. Both are long gamma/vega and short theta."
      },
      {
        "q": "When should I buy a straddle?",
        "a": "When you expect a big move but don't know the direction and IV is not too high."
      },
      {
        "q": "What is a short straddle?",
        "a": "Selling both options to collect premium; profits if price stays flat, with unlimited risk on large moves."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-etf-options.html",
        "t": "Are tokenized ETFs and funds available on-chain?",
        "d": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks. They are issued…"
      }
    ]
  },
  {
    "slug": "crypto-options-covered-call-collateral",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "What collateral is needed to sell a covered call on crypto options?",
    "shortQ": "Selling a call is 'covered' when you hold the underlying (e.g., 1 BTC) or post enough collateral (in coin-margined options like Deribit, collateral is in BTC and the position is short a call). The exchange locks the required collateral (the underlying amount or a margin amount based on the short option's risk) so the call can be settled if assigned. On Deribit, selling options requires collateral in the underlying coin; a short call's margin requirement grows if the price rises above the strike (gamma/short delta).",
    "title": "Covered Call Collateral: Underlying or Coin-Margined Margin | AutoCat",
    "desc": "Selling a call is 'covered' when you hold the underlying (e.g., 1 BTC) or post enough collateral (in coin-margined options like Deribit, collateral is in BTC and the position is short a call).",
    "keywords": "crypto options covered call collateral, options · greeks & iv, what collateral is needed to sell a covered call on crypto options",
    "lede": "Short options are collateralized by the underlying coin or margin; the exchange computes the initial/maintenance margin from the option's risk (delta/gamma) for the portfolio.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Selling a call is 'covered' when you hold the underlying (e.g., 1 BTC) or post enough collateral (in coin-margined options like Deribit, collateral is in BTC and the position is short a call)."
      },
      {
        "b": "Most common cause.",
        "t": "USDT collateral is assumed usable for coin-margined options; Deribit requires coin collateral."
      },
      {
        "b": "The fix.",
        "t": "Hold the underlying coin as collateral for covered calls."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Short options are collateralized by the underlying coin or margin; the exchange computes the initial/maintenance margin from the option's risk (delta/gamma) for the portfolio."
        ],
        "code": {
          "lines": [
            "// Deribit: coin-margined options",
            "short call collateral: BTC (underlying) or portfolio margin",
            "// covered call: hold 1 BTC + sell 1 call",
            "// collateral locked in the option account"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "USDT collateral is assumed usable for coin-margined options; Deribit requires coin collateral.",
          "A covered call is assumed risk-free; upside is capped and the coin can be called away.",
          "Margin is assumed fixed; short calls need more margin as price rises."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Hold the underlying coin as collateral for covered calls.",
          "Check the margin requirement for the size and strike.",
          "Understand that the upside is capped at the strike."
        ]
      }
    ],
    "faq": [
      {
        "q": "What collateral is needed to sell a covered call on crypto options?",
        "a": "Selling a call is 'covered' when you hold the underlying (e.g., 1 BTC) or post enough collateral (in coin-margined options like Deribit, collateral is in BTC and the position is short a call). The exchange locks the required collateral (the underlying amount or a margin amount based on the short option's risk) so the call can be settled if assigned. On Deribit, selling options requires collateral in the underlying coin; a short call's margin requirement grows if the price rises above the strike (gamma/short delta)."
      },
      {
        "q": "What happens if the call is ITM at expiry?",
        "a": "It is exercised/assigned and you deliver the underlying at the strike (or settle in coin), capping your upside."
      },
      {
        "q": "Is a covered call a yield strategy?",
        "a": "No. A covered call earns the premium in exchange for capping your upside; if the price rises above the strike the gain is limited, so it is not free income."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-bond-yield.html",
        "t": "How does a tokenized bond pay interest?",
        "d": "A tokenized bond represents a debt claim on the issuer. The issuer pays a coupon, either at a fixed rate or a floating rate, on set dates,…"
      },
      {
        "h": "/qa/crypto-tax-us-margin-futures-1256.html",
        "t": "How are crypto futures taxed under Section 1256 in the US?",
        "d": "Regulated futures contracts, including listed Bitcoin and Ether futures on a US regulated exchange like the CME, are generally Section 1256…"
      }
    ]
  },
  {
    "slug": "crypto-options-cash-secured-put",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "How does a cash-secured put work in crypto options?",
    "shortQ": "Selling a put is cash-secured when you hold enough collateral (cash/stablecoin or, on coin-margined venues, the coin) to buy the underlying at the strike if assigned. You collect the premium; if the price stays above the strike the option expires worthless and you keep the premium; if it falls below, you are assigned and buy at the strike (effectively at a discount to the original spot minus premium). Risk is the underlying price falling significantly below the strike.",
    "title": "Cash-Secured Put: Collateral to Buy at the Strike | AutoCat",
    "desc": "Selling a put is cash-secured when you hold enough collateral (cash/stablecoin or, on coin-margined venues, the coin) to buy the underlying at the strike if assigned.",
    "keywords": "crypto options cash secured put, options · greeks & iv, how does a cash-secured put work in crypto options",
    "lede": "A short put obligates you to buy at the strike; the collateral secures that obligation, and the exchange computes margin from the short put risk.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Selling a put is cash-secured when you hold enough collateral (cash/stablecoin or, on coin-margined venues, the coin) to buy the underlying at the strike if assigned."
      },
      {
        "b": "Most common cause.",
        "t": "Selling puts is assumed safe yield; a big drop causes large losses."
      },
      {
        "b": "The fix.",
        "t": "Only sell puts at strikes you'd be happy to own at."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A short put obligates you to buy at the strike; the collateral secures that obligation, and the exchange computes margin from the short put risk."
        ],
        "code": {
          "lines": [
            "short put: collect premium",
            "if S > K at expiry -> keep premium",
            "if S < K -> assigned, buy at K (effective cost K - premium)",
            "// collateral: cash/stable or coin per venue"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Selling puts is assumed safe yield; a big drop causes large losses.",
          "Collateral/margin is ignored; short puts need margin that grows as price falls.",
          "Assignment mechanics on coin-margined options differ from USDC-settled."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Only sell puts at strikes you'd be happy to own at.",
          "Size so assignment doesn't over-leverage you.",
          "Check the venue's collateral and settlement."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a cash-secured put work in crypto options?",
        "a": "Selling a put is cash-secured when you hold enough collateral (cash/stablecoin or, on coin-margined venues, the coin) to buy the underlying at the strike if assigned. You collect the premium; if the price stays above the strike the option expires worthless and you keep the premium; if it falls below, you are assigned and buy at the strike (effectively at a discount to the original spot minus premium). Risk is the underlying price falling significantly below the strike."
      },
      {
        "q": "What is the wheel strategy?",
        "a": "Repeatedly sell cash-secured puts and covered calls on a coin you want to own."
      },
      {
        "q": "When am I assigned?",
        "a": "At expiry if the option is in the money (European, Deribit); assignment happens at expiration settlement."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-margin-futures-1256.html",
        "t": "How are crypto futures taxed under Section 1256 in the US?",
        "d": "Regulated futures contracts, including listed Bitcoin and Ether futures on a US regulated exchange like the CME, are generally Section 1256…"
      },
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Why was my futures position liquidated when the price never touched my liquidation price?",
        "d": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single…"
      }
    ]
  },
  {
    "slug": "crypto-options-protective-put-collar",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "How does a protective put or collar hedge a crypto position?",
    "shortQ": "A protective put buys a put on your underlying to cap losses below the strike while keeping upside; it costs the premium (like insurance). A collar finances the put by selling a call at a higher strike: you hold spot, buy a put at the lower strike and sell a call at the upper strike, limiting both downside and upside in exchange for a lower or zero net premium. Collars are used by miners, treasuries and long-term holders to hedge without selling the asset.",
    "title": "Protective Put and Collar: Downside Insurance for Spot | AutoCat",
    "desc": "A protective put buys a put on your underlying to cap losses below the strike while keeping upside; it costs the premium (like insurance).",
    "keywords": "crypto options protective put collar, options · greeks & iv, how does a protective put or collar hedge a crypto position",
    "lede": "Long spot + long put = protective put (synthetic call); adding a short call caps the payoff range into a collar.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A protective put buys a put on your underlying to cap losses below the strike while keeping upside; it costs the premium (like insurance)."
      },
      {
        "b": "Most common cause.",
        "t": "The put is assumed to eliminate risk for free; it costs premium."
      },
      {
        "b": "The fix.",
        "t": "Choose the put strike based on the loss you can tolerate and its cost."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Long spot + long put = protective put (synthetic call); adding a short call caps the payoff range into a collar."
        ],
        "code": {
          "lines": [
            "protective put: spot + long put(K_put)",
            "collar: spot + long put(K_put) + short call(K_call)",
            "// cost: put premium - call premium collected",
            "// payoff bounded between K_put and K_call"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The put is assumed to eliminate risk for free; it costs premium.",
          "The call sold is assumed harmless; it caps upside if price rallies.",
          "Strike selections ignore the cost of the put and the basis/IV."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Choose the put strike based on the loss you can tolerate and its cost.",
          "Use a collar if you want to reduce or eliminate the premium cost.",
          "Check option liquidity and spreads for the strikes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a protective put or collar hedge a crypto position?",
        "a": "A protective put buys a put on your underlying to cap losses below the strike while keeping upside; it costs the premium (like insurance). A collar finances the put by selling a call at a higher strike: you hold spot, buy a put at the lower strike and sell a call at the upper strike, limiting both downside and upside in exchange for a lower or zero net premium. Collars are used by miners, treasuries and long-term holders to hedge without selling the asset."
      },
      {
        "q": "Is a collar cheaper than a put?",
        "a": "Yes, the call premium offsets the put cost, but you give up upside above the call strike."
      },
      {
        "q": "Can I hedge with perps instead?",
        "a": "Yes; shorting perps is a linear hedge with funding costs, while options cap downside and keep upside."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        "t": "What is maintenance margin, and how do risk limit tiers change it?",
        "d": "Maintenance margin is the minimum equity the exchange requires to keep a futures position open; when equity falls to that level the…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      }
    ]
  },
  {
    "slug": "crypto-options-coin-margined-settlement",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "How do coin-margined (inverse) crypto options settle?",
    "shortQ": "On Deribit, BTC options are coin-margined: the premium is paid in BTC, the contract size is 1 BTC per contract, and settlement at expiry is also in BTC (an ITM call pays (S − K)/S in BTC; an ITM put pays (K − S)/S in BTC, converted to coin). Because the payoff is in coin, your USD PnL depends on the BTC price too (non-linear/inverse exposure). The minimum price increment and option value are expressed in BTC per contract.",
    "title": "Coin-Margined Options: Premium and Settlement in BTC/ETH | AutoCat",
    "desc": "On Deribit, BTC options are coin-margined: the premium is paid in BTC, the contract size is 1 BTC per contract, and settlement at expiry is also in BTC (an ITM call pays (S − K)/S in BTC; an ITM put…",
    "keywords": "crypto options coin margined settlement, options · greeks & iv, how do coin-margined (inverse) crypto options settle",
    "lede": "Coin-margined contracts are inverse: contract payoff = USD payoff / settlement price, so both the option and the collateral are in the underlying coin.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Deribit, BTC options are coin-margined: the premium is paid in BTC, the contract size is 1 BTC per contract, and settlement at expiry is also in BTC (an ITM call pays (S − K)/S in BTC; an ITM put pays (K − S)/S in BTC, converted to coin)."
      },
      {
        "b": "Most common cause.",
        "t": "The premium is assumed in USDC; Deribit BTC options are BTC-margined."
      },
      {
        "b": "The fix.",
        "t": "Convert premium and payoff to USD/coin consistently."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Coin-margined contracts are inverse: contract payoff = USD payoff / settlement price, so both the option and the collateral are in the underlying coin."
        ],
        "code": {
          "lines": [
            "BTC option: premium in BTC, 1 contract = 1 BTC",
            "call payoff at expiry: max(0, S - K)/S BTC",
            "put payoff: max(0, K - S)/S BTC",
            "// collateral in BTC; USD pnl depends on BTC price"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The premium is assumed in USDC; Deribit BTC options are BTC-margined.",
          "Coin payoff is treated as linear USD payoff; there is conversion at settlement price.",
          "USD PnL and coin PnL are assumed the same."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Convert premium and payoff to USD/coin consistently.",
          "Account for inverse/non-linear delta in hedging.",
          "Check the venue's contract specs for settlement currency."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do coin-margined (inverse) crypto options settle?",
        "a": "On Deribit, BTC options are coin-margined: the premium is paid in BTC, the contract size is 1 BTC per contract, and settlement at expiry is also in BTC (an ITM call pays (S − K)/S in BTC; an ITM put pays (K − S)/S in BTC, converted to coin). Because the payoff is in coin, your USD PnL depends on the BTC price too (non-linear/inverse exposure). The minimum price increment and option value are expressed in BTC per contract."
      },
      {
        "q": "Do I need BTC to trade BTC options on Deribit?",
        "a": "Yes, collateral and premium are in BTC (or you use portfolio margin with other collateral)."
      },
      {
        "q": "Is the payoff calculated at expiry only?",
        "a": "European options settle in coin at expiry based on the settlement (index) price."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-stop-loss-vs-liquidation-order.html",
        "t": "What is the difference between a stop-loss order and liquidation in futures?",
        "d": "A stop-loss is an order you place that enters the book when a trigger price is reached, exiting the position as a normal trade before the…"
      },
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      }
    ]
  },
  {
    "slug": "crypto-options-exercise-payoff-calculation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "How do I calculate the payoff of an option at expiry?",
    "shortQ": "At expiry, a call's intrinsic value is max(0, S − K) per unit and a put's is max(0, K − S); if S is the settlement/index price, multiply by contract size (for Deribit BTC options, 1 BTC per contract, settled in coin: call payoff = max(0, S − K)/S BTC). Your PnL = payoff at expiry − premium paid (for a long option); for a short option it is premium received − payoff. Options that finish out of the money expire worthless.",
    "title": "Option Payoff: max(0, S - K) for Calls, max(0, K - S) for Puts | AutoCat",
    "desc": "At expiry, a call's intrinsic value is max(0, S − K) per unit and a put's is max(0, K − S); if S is the settlement/index price, multiply by contract size (for Deribit BTC options, 1 BTC per contract,…",
    "keywords": "crypto options exercise payoff calculation, options · greeks & iv, how do i calculate the payoff of an option at expiry",
    "lede": "An option's payoff is its exercise value at expiry; the premium paid/received determines PnL; European options settle automatically if ITM above the venue threshold.",
    "short": [
      {
        "b": "The short answer.",
        "t": "At expiry, a call's intrinsic value is max(0, S − K) per unit and a put's is max(0, K − S); if S is the settlement/index price, multiply by contract size (for Deribit BTC options, 1 BTC per contract, settled in coin: call payoff = max(0, S − K)/S BTC)."
      },
      {
        "b": "Most common cause.",
        "t": "Payoff is confused with PnL and the premium is not subtracted."
      },
      {
        "b": "The fix.",
        "t": "Calculate breakeven: call K + premium, put K − premium."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "An option's payoff is its exercise value at expiry; the premium paid/received determines PnL; European options settle automatically if ITM above the venue threshold."
        ],
        "code": {
          "lines": [
            "long call pnl = max(0, S - K) - premium",
            "long put pnl  = max(0, K - S) - premium",
            "coin-margined call settlement = max(0, S - K)/S BTC",
            "// OTM -> 0 - premium"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Payoff is confused with PnL and the premium is not subtracted.",
          "Coin-margined payoff is not converted to coin.",
          "Exercise is assumed to happen before expiry for European options; it happens at expiry."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Calculate breakeven: call K + premium, put K − premium.",
          "Check the settlement price source (index) and time.",
          "Account for fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate the payoff of an option at expiry?",
        "a": "At expiry, a call's intrinsic value is max(0, S − K) per unit and a put's is max(0, K − S); if S is the settlement/index price, multiply by contract size (for Deribit BTC options, 1 BTC per contract, settled in coin: call payoff = max(0, S − K)/S BTC). Your PnL = payoff at expiry − premium paid (for a long option); for a short option it is premium received − payoff. Options that finish out of the money expire worthless."
      },
      {
        "q": "Do I need to exercise ITM options manually?",
        "a": "On Deribit, European ITM options are auto-exercised at expiry above the threshold; OTM expire worthless."
      },
      {
        "q": "What is the settlement price?",
        "a": "The venue's index price at the expiry time (for Deribit, 08:00 UTC on expiry day)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Can I claim a loss on a crypto liquidation?",
        "d": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with…"
      },
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      }
    ]
  },
  {
    "slug": "crypto-options-american-vs-european-exercise",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "Are crypto options European or American style?",
    "shortQ": "Most major crypto options venues (Deribit, OKX, Binance European options) list European-style options: they can only be exercised at expiry, and settlement is automatic against the index price at expiry. American-style options (exercisable anytime) are rarer in crypto. European style simplifies pricing (Black-Scholes applies directly), avoids early-exercise/dividend complexities, and means you cannot exercise early to capture gains — you close the position by selling the option instead.",
    "title": "Crypto Options: European Style on Deribit (Expiry Exercise) | AutoCat",
    "desc": "Most major crypto options venues (Deribit, OKX, Binance European options) list European-style options: they can only be exercised at expiry, and settlement is automatic against the index price at…",
    "keywords": "crypto options american vs european, options · greeks & iv, are crypto options european or american style",
    "lede": "Style determines exercise rights: European = expiry only; American = any time before expiry; most crypto listed options are European and coin-margined.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Most major crypto options venues (Deribit, OKX, Binance European options) list European-style options: they can only be exercised at expiry, and settlement is automatic against the index price at expiry."
      },
      {
        "b": "Most common cause.",
        "t": "Early exercise is expected on Deribit; options are European."
      },
      {
        "b": "The fix.",
        "t": "Close early by selling the option on the exchange."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Style determines exercise rights: European = expiry only; American = any time before expiry; most crypto listed options are European and coin-margined."
        ],
        "code": {
          "lines": [
            "European: exercise at expiry only (auto-settle ITM)",
            "American: exercise anytime (rare in crypto)",
            "// close early by selling the option, not exercising"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Early exercise is expected on Deribit; options are European.",
          "The option is assumed to auto-exercise if ITM at any time; only at expiry.",
          "Settlement price is assumed to be the last trade; it's the index price."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Close early by selling the option on the exchange.",
          "Check the venue's option style and settlement time.",
          "Note expiry time (08:00 UTC on Deribit)."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are crypto options European or American style?",
        "a": "Most major crypto options venues (Deribit, OKX, Binance European options) list European-style options: they can only be exercised at expiry, and settlement is automatic against the index price at expiry. American-style options (exercisable anytime) are rarer in crypto. European style simplifies pricing (Black-Scholes applies directly), avoids early-exercise/dividend complexities, and means you cannot exercise early to capture gains — you close the position by selling the option instead."
      },
      {
        "q": "What happens to an ITM option at expiry?",
        "a": "It is automatically exercised and settled in coin at the settlement price (above the venue threshold)."
      },
      {
        "q": "Can I lose more than the premium buying options?",
        "a": "No. A long option's maximum loss is the premium paid plus fees; the option value cannot go below zero."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Why was my futures position liquidated when the price never touched my liquidation price?",
        "d": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single…"
      },
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      }
    ]
  },
  {
    "slug": "crypto-options-option-chain-bid-ask-liquidity",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "Why is the bid-ask spread so wide on crypto option chains?",
    "shortQ": "Option liquidity is concentrated in a few strikes and near expiries (ATM weekly/monthly BTC/ETH); far OTM strikes, long-dated options and altcoin options have thin markets and wide bid-ask spreads. The spread reflects the market maker's risk (gamma/vega hedging costs, inventory) and low volume. Use limit orders, trade the liquid strikes/expiries, or use a market maker/RFQ for size; check the spread as a percentage of premium — a 10% spread can erase the edge of a trade.",
    "title": "Crypto Option Liquidity: Wide Spreads on Far Strikes and Expiries | AutoCat",
    "desc": "Option liquidity is concentrated in a few strikes and near expiries (ATM weekly/monthly BTC/ETH); far OTM strikes, long-dated options and altcoin options have thin markets and wide bid-ask spreads.",
    "keywords": "crypto options option chain bid, options · greeks & iv, why is the bid-ask spread so wide on crypto option chains",
    "lede": "Option market makers quote bid/ask around a model price with a spread that widens with uncertainty, hedging cost and thin volume.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Option liquidity is concentrated in a few strikes and near expiries (ATM weekly/monthly BTC/ETH); far OTM strikes, long-dated options and altcoin options have thin markets and wide bid-ask spreads."
      },
      {
        "b": "Most common cause.",
        "t": "The mid price is assumed achievable; crossing the spread is a real cost."
      },
      {
        "b": "The fix.",
        "t": "Trade liquid strikes/expiries and check spread/price."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Option market makers quote bid/ask around a model price with a spread that widens with uncertainty, hedging cost and thin volume."
        ],
        "code": {
          "lines": [
            "// liquidity concentrated: ATM, weekly/monthly expiries",
            "// wide spread: far OTM, LEAPS, altcoins",
            "// check spread / premium %",
            "// use limit orders or RFQ"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The mid price is assumed achievable; crossing the spread is a real cost.",
          "Far OTM options are assumed as liquid as ATM.",
          "Market orders on options are assumed to fill at the screen price."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Trade liquid strikes/expiries and check spread/price.",
          "Use limit orders near mid.",
          "Consider closing by selling rather than letting it expire illiquid."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is the bid-ask spread so wide on crypto option chains?",
        "a": "Option liquidity is concentrated in a few strikes and near expiries (ATM weekly/monthly BTC/ETH); far OTM strikes, long-dated options and altcoin options have thin markets and wide bid-ask spreads. The spread reflects the market maker's risk (gamma/vega hedging costs, inventory) and low volume. Use limit orders, trade the liquid strikes/expiries, or use a market maker/RFQ for size; check the spread as a percentage of premium — a 10% spread can erase the edge of a trade."
      },
      {
        "q": "What is a reasonable option spread?",
        "a": "For liquid BTC/ETH near expiry, a few % of premium or less; illiquid strikes can be 10-30%+."
      },
      {
        "q": "How do I trade size on options?",
        "a": "Use RFQ (request for quote) with market makers or split orders."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      },
      {
        "h": "/qa/crypto-futures-trailing-stop-how-triggers.html",
        "t": "How does a trailing stop order work in crypto futures?",
        "d": "A trailing stop keeps a stop price a fixed distance behind the market as it moves in your favour: for a long, the stop follows the highest…"
      }
    ]
  },
  {
    "slug": "crypto-options-moneyness-itm-atm-otm",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "What do in-the-money, at-the-money and out-of-the-money mean for options?",
    "shortQ": "Moneyness compares the underlying price (S) to the strike (K): for a call, ITM if S > K, ATM if S ≈ K, OTM if S < K; for a put, the opposite (ITM if S < K). ITM options have intrinsic value and higher delta; ATM options have the highest gamma/vega per dollar and time value; OTM options have only time value and lower premium but lower probability of profit. Moneyness often shifts with the forward price and time to expiry.",
    "title": "Moneyness: ITM, ATM, OTM Definitions for Calls and Puts | AutoCat",
    "desc": "Moneyness compares the underlying price (S) to the strike (K): for a call, ITM if S > K, ATM if S ≈ K, OTM if S < K; for a put, the opposite (ITM if S < K).",
    "keywords": "crypto options moneyness itm atm, options · greeks & iv, what do in-the-money, at-the-money and out-of-the-money mean for options",
    "lede": "Moneyness describes whether exercising now would have value; it determines the mix of intrinsic and time value and the Greeks profile.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Moneyness compares the underlying price (S) to the strike (K): for a call, ITM if S > K, ATM if S ≈ K, OTM if S < K; for a put, the opposite (ITM if S < K)."
      },
      {
        "b": "Most common cause.",
        "t": "Moneyness is measured on the spot price but should use the forward for options pricing."
      },
      {
        "b": "The fix.",
        "t": "Use delta as a practical measure of moneyness/probability."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Moneyness describes whether exercising now would have value; it determines the mix of intrinsic and time value and the Greeks profile."
        ],
        "code": {
          "lines": [
            "call: ITM S>K, ATM S~K, OTM S<K",
            "put:  ITM S<K, ATM S~K, OTM S>K",
            "// intrinsic = max(0, S-K) for calls",
            "// time value = premium - intrinsic"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Moneyness is measured on the spot price but should use the forward for options pricing.",
          "OTM options are assumed cheap with no risk; they can expire worthless.",
          "ITM is confused with profitable (premium matters)."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use delta as a practical measure of moneyness/probability.",
          "Compare premiums across strikes for cost vs probability.",
          "Check the forward price for accurate moneyness."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do in-the-money, at-the-money and out-of-the-money mean for options?",
        "a": "Moneyness compares the underlying price (S) to the strike (K): for a call, ITM if S > K, ATM if S ≈ K, OTM if S < K; for a put, the opposite (ITM if S < K). ITM options have intrinsic value and higher delta; ATM options have the highest gamma/vega per dollar and time value; OTM options have only time value and lower premium but lower probability of profit. Moneyness often shifts with the forward price and time to expiry."
      },
      {
        "q": "Is an ITM option always profitable?",
        "a": "No; if the premium paid exceeds the intrinsic value at expiry, you can still lose."
      },
      {
        "q": "Which options have the most time value?",
        "a": "At-the-money options carry the highest time value, gamma and vega per contract, because the outcome is most uncertain around the strike."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-bond-yield.html",
        "t": "How does a tokenized bond pay interest?",
        "d": "A tokenized bond represents a debt claim on the issuer. The issuer pays a coupon, either at a fixed rate or a floating rate, on set dates,…"
      }
    ]
  },
  {
    "slug": "crypto-options-expiry-time-deribit-8am-utc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Options · Greeks & IV",
    "question": "When do crypto options expire and how is the settlement price set?",
    "shortQ": "On Deribit, options expire on Fridays (daily/weekly/monthly/quarterly) at 08:00 UTC; the settlement price is the venue's underlying index price at expiry (a volume-weighted average of spot prices across major exchanges over a short window around expiry). Options that are ITM at settlement are auto-exercised/settled in coin; OTM expire worthless. Knowing the exact expiry time and settlement methodology matters for pin risk and last-minute hedging.",
    "title": "Crypto Option Expiry: Deribit 08:00 UTC and Index Settlement | AutoCat",
    "desc": "On Deribit, options expire on Fridays (daily/weekly/monthly/quarterly) at 08:00 UTC; the settlement price is the venue's underlying index price at expiry (a volume-weighted average of spot prices…",
    "keywords": "crypto options expiry time deribit, options · greeks & iv, when do crypto options expire and how is the settlement price set",
    "lede": "Expiry time and settlement source are defined by the venue; settlement uses the index price, not the last traded option or perp price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Deribit, options expire on Fridays (daily/weekly/monthly/quarterly) at 08:00 UTC; the settlement price is the venue's underlying index price at expiry (a volume-weighted average of spot prices across major exchanges over a short window around expiry)."
      },
      {
        "b": "Most common cause.",
        "t": "The expiry time is assumed 00:00 UTC or local midnight."
      },
      {
        "b": "The fix.",
        "t": "Check the expiry time and index methodology in the venue docs."
      }
    ],
    "blocks": [
      {
        "h": "How the position or order works",
        "p": [
          "Expiry time and settlement source are defined by the venue; settlement uses the index price, not the last traded option or perp price."
        ],
        "code": {
          "lines": [
            "// Deribit expiry: 08:00 UTC on expiry day",
            "// settlement = index price at expiry",
            "// ITM -> auto exercise/settle in coin",
            "// pin risk near ATM strikes"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The expiry time is assumed 00:00 UTC or local midnight.",
          "The perp last price is assumed to be the settlement price.",
          "The settlement window/VWAP is ignored and an exact index tick is expected."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the expiry time and index methodology in the venue docs.",
          "Close or roll positions before expiry if you don't want pin risk.",
          "Monitor the index near expiry for ATM positions."
        ]
      }
    ],
    "faq": [
      {
        "q": "When do crypto options expire and how is the settlement price set?",
        "a": "On Deribit, options expire on Fridays (daily/weekly/monthly/quarterly) at 08:00 UTC; the settlement price is the venue's underlying index price at expiry (a volume-weighted average of spot prices across major exchanges over a short window around expiry). Options that are ITM at settlement are auto-exercised/settled in coin; OTM expire worthless. Knowing the exact expiry time and settlement methodology matters for pin risk and last-minute hedging."
      },
      {
        "q": "What is pin risk?",
        "a": "The risk that the price ends very close to your strike at expiry, making the exercise outcome uncertain and leaving unhedged exposure."
      },
      {
        "q": "Can I settle before expiry?",
        "a": "You can close the option by trading it; exercise only happens at expiry."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        "t": "What is maintenance margin, and how do risk limit tiers change it?",
        "d": "Maintenance margin is the minimum equity the exchange requires to keep a futures position open; when equity falls to that level the…"
      },
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Can I claim a loss on a crypto liquidation?",
        "d": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with…"
      }
    ]
  }
];
