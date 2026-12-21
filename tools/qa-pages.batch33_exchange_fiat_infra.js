#!/usr/bin/env node
/* =====================================================================
   Batch 33 (2026-12-21): one hundred crypto answers — exchange APIs
   and error codes, fiat on/off-ramps, crypto cards and merchant payments,
   and Bitcoin mining, node and validator operations.
   Wired into qa-pages.data.js (1400 -> 1500).

   Slugs use three prefixes crypto-exchops-*, crypto-mining-* and
   crypto-nodeops-*, disjoint from the main 1100 live answers and the
   sibling staged batches. Schema matches tools/qa-pages.batch21_crypto_2.js,
   batch23, batch24 and batch29.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-exchops-binance-1013-filter-failure",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "What does Binance error -1013 INVALID_MESSAGE or a filter failure mean?",
    "shortQ": "Binance -1013 with a filter failure message means your price, quantity or notional value violates the symbol's exchange filters. The message often names the filter: PRICE_FILTER (tickSize), LOT_SIZE (stepSize, minQty, maxQty), MIN_NOTIONAL or NOTIONAL for minimum order value, or PERCENT_PRICE for price bands. Read exchangeInfo filters, round with decimal math and avoid float errors.",
    "title": "Binance -1013 Filter Failure: PRICE_FILTER, LOT_SIZE | AutoCat",
    "desc": "Binance error -1013 filter failure means price or quantity broke exchangeInfo filters: tickSize, stepSize, minQty or min notional. Round correctly with decimal math.",
    "keywords": "binance -1013, filter failure binance, LOT_SIZE PRICE_FILTER binance, MIN_NOTIONAL binance error, binance invalid message -1013",
    "lede": "Binance validates every order against per-symbol filters before accepting it. When a value fails, the API returns error code -1013 and a message such as Filter failure: LOT_SIZE or Filter failure: MIN_NOTIONAL. Many developers first see it as INVALID_MESSAGE in a generic error handler. The fix is always to read the filters from exchangeInfo for that symbol and apply them exactly.",
    "short": [
      {
        "b": "-1013 is a filter failure.",
        "t": "The order price or quantity violates a rule for that trading pair."
      },
      {
        "b": "Read exchangeInfo filters.",
        "t": "tickSize for price, stepSize and minQty for quantity, minNotional or notional for order value."
      },
      {
        "b": "Round with decimals.",
        "t": "Floating point rounding produces values that fail stepSize checks; use decimal or BigInt string math."
      }
    ],
    "blocks": [
      {
        "h": "The common Binance filters",
        "p": [
          "Each symbol in exchangeInfo lists filters with min, max and step values. The error message tells you which filter failed. A price must be a multiple of tickSize, quantity a multiple of stepSize and at least minQty, and order value must meet the minimum notional for limit/market orders where the NOTIONAL filter applies."
        ],
        "table": {
          "head": [
            "Filter",
            "What it checks"
          ],
          "rows": [
            [
              "PRICE_FILTER",
              "minPrice, maxPrice and price multiple of tickSize"
            ],
            [
              "LOT_SIZE",
              "minQty, maxQty and quantity multiple of stepSize"
            ],
            [
              "MARKET_LOT_SIZE",
              "Similar limits for market orders"
            ],
            [
              "MIN_NOTIONAL / NOTIONAL",
              "Minimum order value price times quantity"
            ],
            [
              "PERCENT_PRICE_BY_SIDE",
              "Price within allowed percentage from index or mark price"
            ],
            [
              "ICEBERG_PARTS",
              "Maximum iceberg parts if using iceberg orders"
            ]
          ]
        },
        "code": {
          "lines": [
            "const info = await fetch(\"https://api.binance.com/api/v3/exchangeInfo?symbol=BTCUSDT\").then(r => r.json());",
            "const filters = Object.fromEntries(info.symbols[0].filters.map(f => [f.filterType, f]));",
            "console.log(filters.PRICE_FILTER.tickSize, filters.LOT_SIZE.stepSize, filters.LOT_SIZE.minQty);",
            "// round price down to tickSize and quantity down to stepSize using decimal/BigInt math"
          ]
        }
      },
      {
        "h": "Floating-point rounding mistakes",
        "p": [
          "JavaScript numbers such as 0.1 + 0.2 produce 0.30000000000000004, which fails tickSize checks or gets rejected as not a multiple. Use the binance decimal helpers, a decimal library, or represent prices and quantities as integer multiples of the step and stringify them. Rounding direction also matters: round price down for buys or use your intended price, and never round quantity up above your balance."
        ]
      },
      {
        "h": "Notional and price-band filters",
        "p": [
          "Small accounts hit MIN_NOTIONAL when the order value is below the minimum; increase quantity or choose another pair. PERCENT_PRICE filters reject limit orders too far from the current index price; especially on new listings or volatile pairs, keep limit prices within the allowed band. Market orders on thin pairs can fail with a filter message if the book is empty."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Binance error -1013 mean?",
        "a": "An order failed a symbol filter such as PRICE_FILTER, LOT_SIZE, MIN_NOTIONAL or PERCENT_PRICE; the message names the filter."
      },
      {
        "q": "How do I fix Filter failure: LOT_SIZE?",
        "a": "Round the quantity down to a multiple of stepSize from exchangeInfo and ensure it is between minQty and maxQty."
      },
      {
        "q": "Why does 0.3 fail the price filter?",
        "a": "Floating point representation like 0.30000000000000004 is not an exact multiple of tickSize; use decimal or integer step math."
      },
      {
        "q": "What is MIN_NOTIONAL on Binance?",
        "a": "A filter requiring the order's price times quantity to meet a minimum value in quote currency, often 5 or 10 USDT."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1111-bad-precision.html",
        "t": "Binance -1111 BAD_PRECISION",
        "d": "Precision and step size errors on price and quantity."
      },
      {
        "h": "/qa/crypto-exchops-binance-2010-new-order-rejected.html",
        "t": "Binance -2010 NEW_ORDER_REJECTED",
        "d": "Order rejections whose message often points to a filter failure."
      },
      {
        "h": "/qa/crypto-exchops-binance-1121-invalid-symbol.html",
        "t": "Binance -1121 invalid symbol",
        "d": "Choosing the correct symbol on the right market."
      }
    ]
  },
  {
    "slug": "crypto-exchops-binance-1102-mandatory-param",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "Why does Binance return -1102 mandatory parameter missing or malformed?",
    "shortQ": "Binance returns -1102 when a required parameter for the endpoint is missing, empty or malformed, or when a parameter name is wrong. The message names the parameter, for example 'Mandatory parameter symbol was not sent, was empty/null, or malformed'. Check exact parameter names and required combinations for the endpoint and API version.",
    "title": "Binance -1102: Mandatory Parameter Missing | AutoCat",
    "desc": "Binance -1102 means a mandatory parameter was not sent, empty or malformed. Verify parameter names, required fields per endpoint, signatures and timestamp handling.",
    "keywords": "binance -1102, mandatory parameter binance, binance missing parameter error, binance api params malformed, binance order missing quantity",
    "lede": "Every Binance endpoint has a specific set of required parameters and conditional rules. When one is absent or sent under a different name, the API returns -1102 and names the missing parameter. Common cases include sending quantity under the wrong name, missing a signed field, omitting side or type, or passing an empty string for a required symbol.",
    "short": [
      {
        "b": "A required parameter is missing or empty.",
        "t": "The error names the field that was not sent, was null or was malformed."
      },
      {
        "b": "Check exact parameter names.",
        "t": "Names are case-sensitive and differ between spot, margin and futures endpoints."
      },
      {
        "b": "Check conditional rules.",
        "t": "Some endpoints require quantity or quoteOrderQty, or price for limit orders."
      }
    ],
    "blocks": [
      {
        "h": "Common missing parameters",
        "p": [
          "For spot order placement, symbol, side and type are always required; LIMIT requires timeInForce, quantity and price; MARKET requires quantity or quoteOrderQty. Futures endpoints use different parameter sets, such as positionSide for hedge mode. Signed endpoints need timestamp and optionally recvWindow, and all parameters must respect the alphabetical or parameter ordering your signature helper expects."
        ],
        "table": {
          "head": [
            "Endpoint",
            "Often missed parameters"
          ],
          "rows": [
            [
              "POST /api/v3/order",
              "symbol, side, type, timeInForce, quantity, price"
            ],
            [
              "Market order",
              "quantity or quoteOrderQty"
            ],
            [
              "Cancel order",
              "symbol and orderId or origClientOrderId"
            ],
            [
              "Futures order",
              "quantity, positionSide in hedge mode, timeInForce for GTX"
            ],
            [
              "Signed requests",
              "timestamp and signature; recvWindow optional"
            ]
          ]
        },
        "code": {
          "lines": [
            "// spot limit order params",
            "const params = { symbol: \"BTCUSDT\", side: \"BUY\", type: \"LIMIT\", timeInForce: \"GTC\", quantity: \"0.001\", price: \"50000.00\", timestamp: Date.now() };",
            "// make sure all required keys are present as strings and names match exactly"
          ]
        }
      },
      {
        "h": "Malformed values and signing",
        "p": [
          "Binance treats empty strings, null and undefined as missing. Numeric parameters must follow the API's format rules: some endpoints expect strings without scientific notation. A signature computed over the wrong query string or missing the timestamp produces a different error, but malformed parameters in the signed query can also return -1102. Build the query string deterministically and sign exactly what you send."
        ]
      },
      {
        "h": "How to avoid it",
        "p": [
          "Use a maintained SDK or build a small request builder that validates required parameters per endpoint before signing. Log the full request on errors, excluding secret keys. Check whether you call spot or futures endpoints, because their parameter requirements and names differ, and keep your library updated as Binance adds parameters."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Binance -1102 mean?",
        "a": "A mandatory parameter was not sent, was empty or malformed; the error message names the parameter."
      },
      {
        "q": "Why does it say symbol was not sent when I passed it?",
        "a": "The name may be misspelled or the parameter got lost by query encoding or signing; check the final query string."
      },
      {
        "q": "What parameters does a spot limit order need?",
        "a": "symbol, side, type, timeInForce, quantity, price plus timestamp and signature for signed endpoints."
      },
      {
        "q": "Is -1102 a permissions error?",
        "a": "No. It is about missing or invalid parameters; permission and API key errors use other codes like -2015."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1103-unknown-param.html",
        "t": "Binance -1103 unknown parameter",
        "d": "Sent a parameter the endpoint does not accept."
      },
      {
        "h": "/qa/crypto-exchops-binance-1130-invalid-parameter.html",
        "t": "Binance -1130 invalid parameter",
        "d": "Parameters present but with invalid values."
      },
      {
        "h": "/qa/crypto-exchops-binance-1013-filter-failure.html",
        "t": "Binance -1013 filter failure",
        "d": "Values that fail symbol filters after being accepted as parameters."
      }
    ]
  },
  {
    "slug": "crypto-exchops-binance-1121-invalid-symbol",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "Why does Binance return -1121 invalid symbol for a pair I can see?",
    "shortQ": "The symbol is not valid on the endpoint or market you called. Spot, USD-M futures and COIN-M futures use different symbol formats: spot BTCUSDT, USD-M BTCUSDT, COIN-M BTCUSD_PERP. The pair may be delisted, in a non-trading status, or not listed on that host, such as testnet. Fetch exchangeInfo for the exact endpoint and confirm status is TRADING before ordering.",
    "title": "Binance -1121 Invalid Symbol: Spot vs Futures Naming | AutoCat",
    "desc": "Binance -1121 invalid symbol means the pair is not listed on the endpoint you called. Check spot versus futures symbol formats, status in exchangeInfo and testnet listing.",
    "keywords": "binance -1121 invalid symbol, binance symbol not valid, binance futures symbol format, BTCUSD_PERP BTCUSDT spot futures, exchangeInfo symbol status",
    "lede": "Binance has several markets with separate APIs and symbol conventions: spot, USDⓈ-M futures, COIN-M futures and options. A symbol that exists on one is often invalid on another, and a delisted or paused pair is invalid too. The -1121 error means your request went to an endpoint where that symbol is not recognized or not tradable at that moment.",
    "short": [
      {
        "b": "Wrong market or endpoint.",
        "t": "Spot and futures APIs use different hosts and symbol formats."
      },
      {
        "b": "Symbol not trading.",
        "t": "Delisted, suspended or pre-trading pairs show invalid symbol for orders."
      },
      {
        "b": "Check exchangeInfo first.",
        "t": "Confirm the symbol exists and its status is TRADING on the endpoint you use."
      }
    ],
    "blocks": [
      {
        "h": "Symbol conventions by market",
        "p": [
          "Spot symbols are uppercase concatenated base and quote, such as BTCUSDT. USDⓈ-M futures also use BTCUSDT on the futures host. COIN-M futures use suffixes like BTCUSD_PERP or quarterly codes. Options use their own format. Always uppercase the symbol and use the exchangeInfo of the same API base URL you call."
        ],
        "table": {
          "head": [
            "Market",
            "Example symbol",
            "API host family"
          ],
          "rows": [
            [
              "Spot",
              "BTCUSDT",
              "api.binance.com /api/v3"
            ],
            [
              "USDⓈ-M Futures",
              "BTCUSDT",
              "fapi.binance.com /fapi/v1"
            ],
            [
              "COIN-M Futures",
              "BTCUSD_PERP",
              "dapi.binance.com /dapi/v1"
            ],
            [
              "Testnet spot",
              "Listed testnet symbols only",
              "testnet.binance.vision"
            ],
            [
              "Testnet futures",
              "Subset of futures symbols",
              "testnet.binancefuture.com"
            ]
          ]
        },
        "code": {
          "lines": [
            "// check symbol status on the exact market you use",
            "const info = await fetch(\"https://fapi.binance.com/fapi/v1/exchangeInfo\").then(r => r.json());",
            "const s = info.symbols.find(x => x.symbol === \"BTCUSDT\");",
            "console.log(s?.status); // TRADING, SETTLING, BREAK, etc."
          ]
        }
      },
      {
        "h": "Other reasons for -1121",
        "p": [
          "Lowercase symbols like btcusdt are rejected; Binance symbols are uppercase. A symbol that was delisted keeps returning invalid symbol for new orders even if historical klines still exist. Testnet lists fewer symbols than mainnet, so a strategy tested on mainnet symbols fails with -1121 on testnet. Margin pairs respect the spot symbol but margin trading may be disabled for that pair."
        ]
      },
      {
        "h": "Handling it gracefully",
        "p": [
          "Cache the symbol list from exchangeInfo and refresh periodically. Before sending an order, verify the symbol exists and its status is TRADING, and log the endpoint host with the error so spot versus futures mismatches are obvious. For multi-exchange bots, map exchange-specific symbols explicitly rather than assuming identical ticker conventions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Binance -1121 invalid symbol mean?",
        "a": "The symbol is not recognized on the endpoint you called, or it is not tradable there; spot and futures use different hosts and symbol formats."
      },
      {
        "q": "Why does BTCUSD work for futures but not spot?",
        "a": "COIN-M futures use BTCUSD_PERP and similar symbols, while spot uses BTCUSDT and other listed pairs."
      },
      {
        "q": "Is -1121 caused by lowercase letters?",
        "a": "Yes, lowercase symbols are invalid; Binance expects uppercase symbols."
      },
      {
        "q": "How do I check if a symbol is tradable?",
        "a": "Query exchangeInfo on the same API host and check that the symbol exists with status TRADING."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1013-filter-failure.html",
        "t": "Binance -1013 filter failure",
        "d": "Symbol-specific filters you need after finding a valid symbol."
      },
      {
        "h": "/qa/crypto-exchops-binance-2010-new-order-rejected.html",
        "t": "Binance -2010 NEW_ORDER_REJECTED",
        "d": "Rejection messages that can also mention symbol status."
      },
      {
        "h": "/qa/crypto-exchops-binance-1102-mandatory-param.html",
        "t": "Binance -1102 missing parameter",
        "d": "Ensuring the symbol and required parameters are present."
      }
    ]
  },
  {
    "slug": "crypto-exchops-binance-1015-too-many-orders",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "What triggers Binance -1015 TOO_MANY_ORDERS and how long is the block?",
    "shortQ": "Binance -1015 TOO_MANY_ORDERS fires when your account sends more new orders than allowed in a short interval, or exceeds daily order limits. The limits are per interval (tens of seconds) and per day, and persist violations can lead to restrictions or bans. Slow down order placement, cancel/replace instead of cancel plus new order, use WebSocket streams and respect the documented order rate limits.",
    "title": "Binance -1015 TOO_MANY_ORDERS and Order Count Rules | AutoCat",
    "desc": "Binance -1015 TOO_MANY_ORDERS means you exceeded order count limits per interval or per day. Learn why repeated violations can ban the IP or account and how to pace orders.",
    "keywords": "binance -1015, TOO_MANY_ORDERS binance, binance order rate limit, binance order count limit, binance ip ban orders",
    "lede": "Binance limits how many orders an account can create in a given time. If you place orders faster than the limit, the API returns -1015 TOO_MANY_ORDERS, and repeated violations can escalate to temporary bans on the account or IP. Market makers and bots must pace order creation, batch cancels carefully and avoid storms of cancel and replace calls.",
    "short": [
      {
        "b": "Order rate limit exceeded.",
        "t": "New orders in a short interval or in a day went over the exchange's limit."
      },
      {
        "b": "Repeated abuse escalates.",
        "t": "Persistent violations can lead to account or IP restrictions and bans."
      },
      {
        "b": "Pace and batch smartly.",
        "t": "Throttle order creation, replace orders instead of repeated cancel and new, watch usage."
      }
    ],
    "blocks": [
      {
        "h": "What counts toward order limits",
        "p": [
          "New order placement counts toward the order limit; cancels have separate limits. Limits are enforced per account and by IP for some endpoints, with both short interval caps and daily caps. Because market makers can create many orders quickly, Binance documents separate limits for order rate and cancel rate on each market, and futures may have their own thresholds. Always check the current exchange guidelines for your market."
        ],
        "table": {
          "head": [
            "Action",
            "Counts toward"
          ],
          "rows": [
            [
              "New order",
              "Order rate limit (per interval and per day)"
            ],
            [
              "Cancel order",
              "Cancel rate limit"
            ],
            [
              "Cancel-replace",
              "Both cancel and new order counts"
            ],
            [
              "Query order status",
              "Request weight, not order count"
            ],
            [
              "WebSocket user data stream",
              "Not subject to REST order count limits but message limits apply"
            ]
          ]
        }
      },
      {
        "h": "What happens after -1015",
        "p": [
          "The error can include details like the limit type. Binance may block further order placement temporarily or reject all new orders from the IP or account. If the problem persists, restrictions can last longer or become bans. Continuing to retry immediately makes it worse; implement backoff and stop sending orders for the cool-down period."
        ]
      },
      {
        "h": "Designing bots to stay within limits",
        "p": [
          "Queue outbound orders with a rate limiter based on the documented limits with a safety margin. Use cancel-replace endpoints instead of cancel then new where supported, avoid refreshing quotes for tiny price changes, and track order counts from API responses and headers. Use WebSocket user data streams to react to fills without polling."
        ]
      }
    ],
    "faq": [
      {
        "q": "What causes Binance -1015 TOO_MANY_ORDERS?",
        "a": "The account exceeded Binance's order-count limits, either per short interval or per day, or repeatedly hit the order rate caps."
      },
      {
        "q": "How long does the block last?",
        "a": "Temporary order blocks usually clear within the interval window, but repeated violations can trigger longer restrictions or bans on the account or IP."
      },
      {
        "q": "Do cancels count toward -1015?",
        "a": "Cancels have their own cancel rate limits; cancel-replace counts as both a cancel and a new order."
      },
      {
        "q": "How do I avoid TOO_MANY_ORDERS in a market making bot?",
        "a": "Rate-limit order creation below the documented limits, use cancel-replace, avoid unnecessary quote refreshes and monitor your usage."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1003-too-many-requests.html",
        "t": "Binance -1003 too many requests",
        "d": "Request weight and HTTP rate limits distinct from order count limits."
      },
      {
        "h": "/qa/crypto-exchops-binance-2021-cancel-replace-failed.html",
        "t": "Binance cancel-replace errors",
        "d": "-2021 and -2022 errors when replacing orders."
      },
      {
        "h": "/qa/crypto-exchops-binance-2013-no-such-order.html",
        "t": "Binance -2013 NO_SUCH_ORDER",
        "d": "Racing cancels against filled orders can amplify cancel storms."
      }
    ]
  },
  {
    "slug": "crypto-exchops-binance-1111-bad-precision",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "How do I fix Binance -1111 BAD_PRECISION on price or quantity?",
    "shortQ": "Binance -1111 BAD_PRECISION means the price or quantity has more decimal places than the symbol allows, or does not align with tickSize or stepSize. Use exchangeInfo to get tickSize and stepSize, floor or round the value to an exact multiple using decimal or integer math, and send it as a decimal string without extra trailing digits or scientific notation.",
    "title": "Binance -1111 BAD_PRECISION: stepSize and tickSize | AutoCat",
    "desc": "Binance -1111 BAD_PRECISION happens when price or quantity has too many decimals or breaks tickSize/stepSize. Round with exact decimal math to the symbol's precision.",
    "keywords": "binance -1111, BAD_PRECISION binance, binance price precision, binance quantity precision, binance stepSize tickSize rounding",
    "lede": "Each Binance symbol defines how precise prices and quantities may be, through PRICE_FILTER tickSize and LOT_SIZE stepSize, plus a maximum number of decimal places. Sending more decimals than allowed or a value that is not an exact multiple of the step returns -1111 BAD_PRECISION. It is closely related to filter failures and is fixed the same way: consult exchangeInfo and use exact decimal arithmetic.",
    "short": [
      {
        "b": "Too many decimals or off-step.",
        "t": "The value exceeds the symbol's precision or is not a multiple of tickSize or stepSize."
      },
      {
        "b": "Use exchangeInfo precision.",
        "t": "tickSize for price, stepSize and quantityPrecision for quantity."
      },
      {
        "b": "Send clean decimal strings.",
        "t": "Avoid floating point artifacts, trailing zeros beyond precision and scientific notation."
      }
    ],
    "blocks": [
      {
        "h": "Rounding to tickSize and stepSize",
        "p": [
          "Convert tickSize and stepSize to decimals, then floor the price or quantity to a multiple of the step. For quantities, round down so you never try to sell more than your balance. Send the result as a plain decimal string with no extra precision digits. If you use pricePrecision or quantityPrecision fields from exchangeInfo, they tell you the maximum decimals allowed."
        ],
        "code": {
          "lines": [
            "// example using a decimal library (pseudo)",
            "// price = floorToStep(price, tickSize);",
            "// qty = floorToStep(qty, stepSize);",
            "// params.price = price.toFixed(tickDecimals);",
            "// params.quantity = qty.toFixed(stepDecimals);",
            "// ensure no scientific notation: never pass 1e-7 as a number"
          ]
        }
      },
      {
        "h": "Why floating point fails",
        "p": [
          "JavaScript Number cannot represent most decimal fractions exactly. Computing 0.1 + 0.2 or multiplying by step sizes produces values like 0.30000000000000004 that Binance rejects or that round to the wrong step. Long decimal strings in scientific notation such as 1e-8 are rejected as malformed. Use strings, BigInt scaled integers or a decimal library for all order math."
        ],
        "table": {
          "head": [
            "Mistake",
            "Result"
          ],
          "rows": [
            [
              "Passing Number with float artifact",
              "BAD_PRECISION or filter failure"
            ],
            [
              "Scientific notation like 1e-7",
              "Malformed parameter or bad precision"
            ],
            [
              "More decimals than pricePrecision",
              "BAD_PRECISION"
            ],
            [
              "Quantity not multiple of stepSize",
              "BAD_PRECISION or LOT_SIZE filter failure"
            ],
            [
              "Trailing zeros beyond precision",
              "May be rejected; trim to allowed decimals"
            ]
          ]
        }
      },
      {
        "h": "Special cases",
        "p": [
          "Market orders only use quantity precision, not price. Stop and trailing orders have their own price fields that also follow tickSize. Some symbols have stepSize of 1 for quantity, such as NFTs or whole-unit tokens, so any fractional quantity fails. Check filters for the exact order type and keep a small cache refreshed from exchangeInfo."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Binance -1111 BAD_PRECISION mean?",
        "a": "The price or quantity has more precision than allowed or does not align with the symbol's tickSize or stepSize."
      },
      {
        "q": "How do I get the allowed precision for a symbol?",
        "a": "Read exchangeInfo for the symbol: pricePrecision, quantityPrecision and the PRICE_FILTER tickSize and LOT_SIZE stepSize filters."
      },
      {
        "q": "Why is my value rejected even with the right decimals?",
        "a": "It may be a floating point artifact or have trailing digits beyond the allowed precision; use decimal string math."
      },
      {
        "q": "Can I send price 0 for a market order?",
        "a": "Market orders generally should omit price or use the required fields per endpoint; check the API docs for the specific order type."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1013-filter-failure.html",
        "t": "Binance -1013 filter failure",
        "d": "Filter errors including tickSize and stepSize checks."
      },
      {
        "h": "/qa/crypto-exchops-binance-1102-mandatory-param.html",
        "t": "Binance -1102 missing parameter",
        "d": "Malformed or missing required order parameters."
      },
      {
        "h": "/qa/crypto-exchops-binance-2010-new-order-rejected.html",
        "t": "Binance -2010 order rejected",
        "d": "Other order rejection reasons that mention precision."
      }
    ]
  },
  {
    "slug": "crypto-exchops-binance-2013-no-such-order",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "Why does cancelling an order return Binance -2013 NO_SUCH_ORDER?",
    "shortQ": "Binance -2013 NO_SUCH_ORDER means the orderId or origClientOrderId is not found as an open order for that symbol. The order may have filled or been canceled already, the symbol may be wrong, or the ID may belong to another market such as futures. Query the order status or open orders before canceling and treat -2013 as benign when racing with fills.",
    "title": "Binance -2013 NO_SUCH_ORDER on Cancel | AutoCat",
    "desc": "Binance -2013 NO_SUCH_ORDER on cancel means the order is not open under that symbol and ID. It often filled or was already canceled; check status and handle the race.",
    "keywords": "binance -2013, NO_SUCH_ORDER binance, binance cancel unknown order, binance cancel order filled, origClientOrderId cancel error",
    "lede": "Canceling an order requires the symbol and either orderId or origClientOrderId, and the order must be open. If Binance cannot find an open order matching those values, it returns -2013 NO_SUCH_ORDER. The most common real-world cause is timing: the order filled or was canceled a moment before your cancel request arrived, so the cancel finds nothing to cancel.",
    "short": [
      {
        "b": "Order is not open.",
        "t": "It may have filled, expired, been canceled already or never existed."
      },
      {
        "b": "Check symbol and ID.",
        "t": "Order IDs are per symbol; spot and futures IDs are separate."
      },
      {
        "b": "Handle the race gracefully.",
        "t": "On -2013, query order status or user data events to see what happened."
      }
    ],
    "blocks": [
      {
        "h": "Common causes",
        "p": [
          "A market order or aggressive limit order filled before cancel arrived. A previous cancel request already succeeded. The order was canceled by a cancel-on-disconnect or by the exchange. The client sent a wrong symbol, mixed up spot and futures order IDs, or passed an origClientOrderId with a typo. Or the order was never accepted because placement returned an error."
        ],
        "table": {
          "head": [
            "Cause",
            "Verification"
          ],
          "rows": [
            [
              "Order filled",
              "GET order status shows FILLED"
            ],
            [
              "Order already canceled",
              "Status shows CANCELED"
            ],
            [
              "Wrong symbol",
              "Query with the symbol used at placement"
            ],
            [
              "Spot vs futures ID mix",
              "Order IDs are route-specific"
            ],
            [
              "Never placed",
              "Check placement logs and errors"
            ]
          ]
        },
        "code": {
          "lines": [
            "// check order status before canceling, or after a -2013:",
            "GET /api/v3/order?symbol=BTCUSDT&origClientOrderId=myOrder123",
            "// or list open orders for the symbol:",
            "GET /api/v3/openOrders?symbol=BTCUSDT"
          ]
        }
      },
      {
        "h": "Designing cancel logic",
        "p": [
          "Treat -2013 as an expected outcome in a race, not as a fatal error: fetch the order status and update your state from it. Use origClientOrderId generated by your system so you can look up orders without relying on orderId responses that can be lost on network errors. For cancel-replace flows, Binance cancelReplace returns its own errors; use the cancel-replace error codes instead of plain cancel."
        ]
      },
      {
        "h": "Cancel-on-disconnect and expiry",
        "p": [
          "Orders placed with a closePosition or cancel-on-disconnect option may be canceled automatically if your connection drops. GTC orders stay open until canceled. Time-in-force values such as IOC and FOK fill or cancel immediately, so a cancel after placement almost always gets -2013. Account for these policies in your order tracker."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Binance -2013 NO_SUCH_ORDER mean?",
        "a": "No open order matches the symbol and order ID or origClientOrderId you provided for cancel."
      },
      {
        "q": "Is -2013 an error I should alert on?",
        "a": "Usually not. It is normal when an order filled or was canceled before your cancel arrived; check its final status and proceed."
      },
      {
        "q": "Can I query a canceled or filled order?",
        "a": "Yes. Use the order status endpoint with the symbol and orderId or origClientOrderId within the retention period."
      },
      {
        "q": "Why does cancel fail right after placement?",
        "a": "The order may be IOC or FOK and canceled immediately, or it was rejected/filled; check the order status and placement response."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1121-invalid-symbol.html",
        "t": "Binance -1121 invalid symbol",
        "d": "Wrong symbol errors that also return -2013 on cancel with wrong symbol."
      },
      {
        "h": "/qa/crypto-exchops-binance-2021-cancel-replace-failed.html",
        "t": "Binance cancel-replace errors",
        "d": "Using cancel-replace instead of cancel plus new order."
      },
      {
        "h": "/qa/crypto-exchops-binance-2010-new-order-rejected.html",
        "t": "Binance -2010 order rejected",
        "d": "Checking whether an order was rejected at placement."
      }
    ]
  },
  {
    "slug": "crypto-exchops-binance-2010-new-order-rejected",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "How do I read the real reason behind Binance -2010 NEW_ORDER_REJECTED?",
    "shortQ": "Binance -2010 NEW_ORDER_REJECTED is a generic wrapper; the actual reason is in the response message field, such as 'Account has insufficient balance', 'Order would immediately trigger', 'Filter failure: LOT_SIZE', 'Duplicate order sent' or margin and leverage errors. Log and parse the msg field and branch your error handling on it instead of treating -2010 as one error.",
    "title": "Binance -2010 NEW_ORDER_REJECTED: Read the Message | AutoCat",
    "desc": "Binance -2010 NEW_ORDER_REJECTED is generic; the real cause is in the msg field: insufficient balance, immediate trigger, filter failure, duplicate order or position limits.",
    "keywords": "binance -2010, NEW_ORDER_REJECTED binance, binance order rejected message, binance insufficient balance -2010, binance duplicate order sent",
    "lede": "When Binance refuses a new order for a business reason, it returns code -2010 NEW_ORDER_REJECTED with an explanatory message. The code alone is not actionable because it covers many causes. Production bots should surface the message text, match known phrases and take specific action such as refreshing balance, adjusting price or skipping the order.",
    "short": [
      {
        "b": "-2010 is a generic rejection.",
        "t": "The specific reason is in the message field of the error response."
      },
      {
        "b": "Common messages to handle.",
        "t": "Insufficient balance, would immediately trigger, filter failure, duplicate order, position or margin limits."
      },
      {
        "b": "Parse and branch.",
        "t": "Match message patterns to decide whether to retry, resize or stop."
      }
    ],
    "blocks": [
      {
        "h": "Frequent -2010 messages and what to do",
        "p": [
          "Spot rejections often say insufficient balance when you try to buy with quote or sell base without enough funds, or mention filter failure and precision. Futures rejections include margin is insufficient, order would immediately trigger for stop orders, reduce-only rejected, and position side or leverage issues. Duplicate order detection can appear when submitting identical client order IDs."
        ],
        "table": {
          "head": [
            "Message (example)",
            "Cause",
            "Action"
          ],
          "rows": [
            [
              "Account has insufficient balance for requested action",
              "Not enough quote or base asset",
              "Refresh balance, reduce size"
            ],
            [
              "Order would immediately trigger",
              "Stop price already crossed",
              "Adjust stop price"
            ],
            [
              "Filter failure: LOT_SIZE / MIN_NOTIONAL",
              "Amount fails symbol filter",
              "Round or resize per exchangeInfo"
            ],
            [
              "Duplicate order sent",
              "Same clientOrderId or identical order recently",
              "Generate unique clientOrderId"
            ],
            [
              "Margin is insufficient",
              "Futures account margin too low",
              "Add margin or reduce position size"
            ],
            [
              "ReduceOnly order is rejected",
              "No position or wrong side",
              "Fix reduce-only logic"
            ]
          ]
        },
        "code": {
          "lines": [
            "const res = await fetch(url, { method: \"POST\", headers, body: signedQuery });",
            "const data = await res.json();",
            "if (data.code === -2010) console.error(\"rejected:\", data.msg);",
            "// branch on data.msg patterns instead of only the code"
          ]
        }
      },
      {
        "h": "Why balance seems sufficient but is not",
        "p": [
          "Funds may be locked in open orders, in another wallet type such as margin or futures, or in a different asset than the one you think. Binance deducts fees from the received asset, so a buy without enough extra quote for fees can be rejected near the balance limit. Refresh balances after recent fills before resubmitting."
        ]
      },
      {
        "h": "Logging and alerting",
        "p": [
          "Record the request parameters, symbol, side, amount and the exact msg for every -2010. Alert on repeated unknown messages rather than silently retrying, because retries of a business rejection usually fail the same way. Binance periodically updates message wording, so match loosely on keywords and keep a mapping table in your bot."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Binance -2010 NEW_ORDER_REJECTED mean?",
        "a": "The order was rejected for a business reason; the specific cause is in the error's msg field."
      },
      {
        "q": "Why does -2010 say insufficient balance?",
        "a": "The account lacks the needed asset after accounting for locked funds in open orders, fees and the correct wallet or market."
      },
      {
        "q": "Should I retry on -2010?",
        "a": "Usually not without changing something; parse the message, fix balance, price, filters or position mode, then resubmit."
      },
      {
        "q": "What is 'Order would immediately trigger'?",
        "a": "A stop or trigger order whose trigger condition is already met at submission; adjust the trigger price or use a limit order."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1013-filter-failure.html",
        "t": "Binance -1013 filter failure",
        "d": "Filter failures that also show up in -2010 messages."
      },
      {
        "h": "/qa/crypto-exchops-binance-1111-bad-precision.html",
        "t": "Binance -1111 BAD_PRECISION",
        "d": "Precision rejections on price and quantity."
      },
      {
        "h": "/qa/crypto-exchops-binance-2021-cancel-replace-failed.html",
        "t": "Binance -2021 and -2022 errors",
        "d": "Rejections specific to cancel-replace orders."
      }
    ]
  },
  {
    "slug": "crypto-exchops-binance-2021-cancel-replace-failed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "What do Binance -2021 and -2022 cancel-replace errors mean?",
    "shortQ": "In Binance cancel-replace, -2021 means the new order would immediately trigger or execute (for example a stop price already crossed or a price crossing the book), so the replacement is rejected. -2022 means a reduce-only order was rejected because it would not reduce the position or conflicts with hedge mode. Fix the new order parameters and check position and order type rules.",
    "title": "Binance -2021 and -2022: Cancel-Replace Failures | AutoCat",
    "desc": "Binance cancel-replace errors -2021 (order would immediately trigger or match) and -2022 (reduce-only order rejected) mean the replacement order parameters are invalid.",
    "keywords": "binance -2021, binance -2022, cancel replace binance error, order would immediately trigger binance, reduceOnly order rejected binance",
    "lede": "Binance cancel-replace lets you cancel an existing order and place a new one in a single request. The new order goes through the same validation as a normal order, with additional rules about replacing. -2021 and -2022 are specific rejections of the replacement order: its price or trigger would fire immediately, or a reduce-only instruction does not make sense for the current position and mode.",
    "short": [
      {
        "b": "-2021: order would trigger or match now.",
        "t": "The replacement price or stop condition is already met, so the cancel-replace order cannot be placed."
      },
      {
        "b": "-2022: reduce-only rejected.",
        "t": "Reduce-only is invalid for the side, position or hedge mode."
      },
      {
        "b": "Original order handling depends on mode.",
        "t": "Cancel-replace failure may leave the original open or cancel it depending on the mode you set."
      }
    ],
    "blocks": [
      {
        "h": "Understanding -2021",
        "p": [
          "For stop or take-profit orders, -2021 occurs when the trigger price is already marketable: a buy stop below the current price or a sell stop above it. For limit orders, a replacement price that crosses the spread may be rejected as immediately matching in some order types. Adjust the new price on the correct side of the market or use a market order if you intend immediate execution."
        ],
        "table": {
          "head": [
            "Error",
            "Likely cause",
            "Fix"
          ],
          "rows": [
            [
              "-2021",
              "Stop already triggered or price immediately matches",
              "Move stop or limit price to valid side"
            ],
            [
              "-2022",
              "ReduceOnly rejected: no position, wrong side or hedge mode",
              "Remove reduceOnly or fix position side"
            ],
            [
              "-2013",
              "Original order no longer exists",
              "Query order; it filled or was canceled before replace"
            ],
            [
              "-1013",
              "New order fails symbol filter",
              "Round price and quantity to filters"
            ]
          ]
        }
      },
      {
        "h": "Cancel-replace modes and original order",
        "p": [
          "Binance cancel-replace supports modes such as STOP_ON_FAILURE (the original order stays if the new order fails) and ALLOW_FAILURE (the cancel proceeds even if the new order fails). Choose the mode that matches your intent: for market making you may want the old quote kept if the new one is rejected, while for exits you may want the cancel regardless. Read the response fields for the cancel and new order results separately."
        ]
      },
      {
        "h": "Hedge mode and reduce-only",
        "p": [
          "In hedge mode, orders specify positionSide LONG or SHORT, and reduceOnly is not allowed because the position side determines reduction. In one-way mode, closing a position uses the opposite side with reduceOnly true, and -2022 occurs if there is no position to reduce or the quantity exceeds it. Check position mode with the account configuration endpoint before building orders."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Binance -2021 mean?",
        "a": "The replacement order would immediately trigger or execute, such as a stop price already crossed or a limit price crossing the book."
      },
      {
        "q": "What does Binance -2022 mean?",
        "a": "A reduce-only order was rejected, typically because there is no position to reduce, the side is wrong or the account is in hedge mode."
      },
      {
        "q": "If cancel-replace fails, is the original order canceled?",
        "a": "Depends on the cancelReplaceMode: STOP_ON_FAILURE keeps the original order, ALLOW_FAILURE proceeds with the cancel even if the new order fails."
      },
      {
        "q": "Can I use reduceOnly in hedge mode?",
        "a": "No. Hedge mode uses positionSide instead of reduceOnly; reduceOnly orders are rejected."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1015-too-many-orders.html",
        "t": "Binance -1015 too many orders",
        "d": "Order rate limits that make cancel-replace attractive."
      },
      {
        "h": "/qa/crypto-exchops-binance-2013-no-such-order.html",
        "t": "Binance -2013 NO_SUCH_ORDER",
        "d": "The original order is already filled or canceled when replacing."
      },
      {
        "h": "/qa/crypto-exchops-binance-2010-new-order-rejected.html",
        "t": "Binance -2010 NEW_ORDER_REJECTED",
        "d": "Other order rejection reasons to check after replace failures."
      }
    ]
  },
  {
    "slug": "crypto-exchops-binance-1103-unknown-param",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "Why does Binance reject a request with -1103 unknown parameter?",
    "shortQ": "Binance -1103 UNKNOWN_PARAM means your request included a parameter that the endpoint does not recognize. Common causes are using a parameter from another market or endpoint, such as quoteOrderQty on futures or positionSide on spot, a typo or wrong case in the name, or extra fields sent accidentally by your HTTP client. Compare your parameters with the exact endpoint documentation.",
    "title": "Binance -1103 UNKNOWN_PARAM: Spot vs Futures Params | AutoCat",
    "desc": "Binance -1103 unknown parameter means the endpoint does not accept a parameter you sent. Check spot versus futures parameter names, typos and accidental extra fields.",
    "keywords": "binance -1103, unknown parameter binance, binance spot futures params, binance api parameter not recognized, binance positionSide spot error",
    "lede": "Binance endpoints accept only specific parameters. Sending one they do not know returns -1103 UNKNOWN_PARAM with the parameter name in the message. This frequently happens when code written for spot is reused on futures or vice versa, or when a helper adds default parameters that some endpoints do not accept.",
    "short": [
      {
        "b": "Endpoint does not accept that parameter.",
        "t": "The named parameter is not part of that endpoint's spec, often a typo or a field sent to the wrong endpoint."
      },
      {
        "b": "Spot and futures differ.",
        "t": "Parameters like positionSide, reduceOnly or quoteOrderQty exist only on certain markets and endpoints."
      },
      {
        "b": "Watch typos and extras.",
        "t": "Parameter names are case-sensitive; remove undefined or accidental extra fields."
      }
    ],
    "blocks": [
      {
        "h": "Checking your parameter list",
        "p": [
          "Read the error message; Binance usually names the unknown parameter. Then compare your request against that endpoint's documentation. Spot orders accept newClientOrderId, icebergQty and quoteOrderQty, while futures endpoints use positionSide, reduceOnly, workingType and priceProtect. A spot-only field sent to futures or a futures-only field sent to spot triggers -1103."
        ],
        "table": {
          "head": [
            "Parameter",
            "Valid on"
          ],
          "rows": [
            [
              "quoteOrderQty",
              "Spot market orders"
            ],
            [
              "positionSide",
              "Futures hedge mode"
            ],
            [
              "reduceOnly",
              "Futures one-way mode"
            ],
            [
              "icebergQty",
              "Spot iceberg orders"
            ],
            [
              "newOrderRespType",
              "Spot orders, some futures endpoints"
            ],
            [
              "recvWindow",
              "Signed endpoints"
            ]
          ]
        },
        "code": {
          "lines": [
            "// remove undefined fields before building the query",
            "const clean = Object.fromEntries(Object.entries(params).filter(([k, v]) => v !== undefined && v !== null));",
            "// build params per endpoint spec, not from a shared superset blindly"
          ]
        }
      },
      {
        "h": "Typos, casing and duplicates",
        "p": [
          "Binance parameter names are case-sensitive camelCase; Symbol or SYMBOL is unknown. Duplicate keys in a query string can also cause unexpected behavior. URL encoding mistakes can turn a parameter name into an unknown one. And a client library that sends a JSON body with extra metadata fields instead of query parameters causes unknown parameter errors, since Binance expects form query parameters."
        ]
      },
      {
        "h": "How to structure request code",
        "p": [
          "Define separate parameter builders per endpoint and market, and validate against an allowlist of accepted names before signing. When you get -1103, log the full parameter keys, not just the message, so you can spot the offending field quickly. Keep SDKs updated because Binance deprecates and adds parameters frequently."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Binance -1103 mean?",
        "a": "The request included a parameter name the endpoint does not recognize; the message usually names that parameter."
      },
      {
        "q": "Why does positionSide cause -1103 on spot?",
        "a": "positionSide is a futures parameter; spot endpoints do not accept it."
      },
      {
        "q": "Does case matter in Binance parameters?",
        "a": "Yes. Parameter names are case-sensitive, so symbol and Symbol are different to the API."
      },
      {
        "q": "Can undefined values cause -1103?",
        "a": "Yes. If your code serializes keys with undefined or empty values into the query string, the API may see an unknown or malformed parameter."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1102-mandatory-param.html",
        "t": "Binance -1102 missing parameter",
        "d": "The other side of parameter errors: required but absent."
      },
      {
        "h": "/qa/crypto-exchops-binance-1130-invalid-parameter.html",
        "t": "Binance -1130 invalid parameter",
        "d": "Parameter recognized but value invalid."
      },
      {
        "h": "/qa/crypto-exchops-binance-1121-invalid-symbol.html",
        "t": "Binance -1121 invalid symbol",
        "d": "Spot versus futures endpoint mismatches that also produce symbol errors."
      }
    ]
  },
  {
    "slug": "crypto-exchops-binance-1003-too-many-requests",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "Why does Binance return -1003 TOO_MANY_REQUESTS and how is weight counted?",
    "shortQ": "Binance -1003 means your IP or account exceeded the request weight or rate limit for the interval. Each endpoint has a weight listed in the docs, and exchangeInfo publishes limits and rateLimits; headers like X-MBX-USED-WEIGHT-1M show your usage. Exceeding limits returns HTTP 429, and repeated violations can return 418 temporary IP bans. Throttle requests, use WebSocket streams and back off on 429.",
    "title": "Binance -1003: API Weight and Rate Limits | AutoCat",
    "desc": "Binance -1003 TOO_MANY_REQUESTS means request weight or rate limit exceeded. Track X-MBX-USED-WEIGHT headers, respect Retry-After, throttle calls and use WebSocket market streams.",
    "keywords": "binance -1003, TOO_MANY_REQUESTS binance, binance api weight, binance rate limit 429 418, X-MBX-USED-WEIGHT-1M, binance websocket stream",
    "lede": "Binance measures API usage by weight per interval and by order count separately. Every endpoint consumes a set weight, visible in the REST API documentation and often returned in response headers. When your usage exceeds the limit, the API replies with HTTP 429 and code -1003. Continuing to hammer the API can earn a 418 IP ban that lasts longer. Proper clients track weight locally, stream market data over WebSockets and back off on 429.",
    "short": [
      {
        "b": "Weight limit exceeded.",
        "t": "Your IP or account spent more request weight than allowed in the interval."
      },
      {
        "b": "Watch usage headers.",
        "t": "X-MBX-USED-WEIGHT-1M and related headers show current consumption."
      },
      {
        "b": "Back off on 429.",
        "t": "Respect Retry-After and stop requests; repeated violations can cause a 418 IP ban."
      }
    ],
    "blocks": [
      {
        "h": "How weight and limits work",
        "p": [
          "Each endpoint's documentation lists its weight, for example account queries cost more than simple ticker price lookups. exchangeInfo returns rateLimits for request weight, orders and raw requests, each with interval and limit values. Weight is tracked per IP for public endpoints and per account for some endpoints, so sharing an IP for many bots burns the same budget."
        ],
        "table": {
          "head": [
            "Resource",
            "Limit type"
          ],
          "rows": [
            [
              "Public market data endpoints",
              "Request weight per IP per minute"
            ],
            [
              "Account and order endpoints",
              "Weight per account"
            ],
            [
              "Order creation and cancellation",
              "Order count limits separate from weight (see -1015)"
            ],
            [
              "HTTP 429",
              "Too many requests; slow down"
            ],
            [
              "HTTP 418",
              "IP has been auto-banned after repeated 429 violations"
            ]
          ]
        },
        "code": {
          "lines": [
            "const res = await fetch(url, { headers });",
            "console.log(res.headers.get(\"x-mbx-used-weight-1m\"), res.headers.get(\"retry-after\"));",
            "if (res.status === 429 || res.status === 418) {",
            "  const wait = Number(res.headers.get(\"retry-after\") ?? 60) * 1000;",
            "  await new Promise(r => setTimeout(r, wait));",
            "}"
          ]
        }
      },
      {
        "h": "Reducing weight usage",
        "p": [
          "Use WebSocket streams for price, klines, depth and user data updates instead of polling REST endpoints. Batch queries where endpoints support multiple symbols, cache exchangeInfo and static data instead of refetching, and increase polling intervals for low-priority data. For order-heavy strategies, use user data stream events instead of querying orders after every action."
        ]
      },
      {
        "h": "Handling bans",
        "p": [
          "A 418 ban means all requests from the IP are blocked for the Retry-After duration; retrying during the ban extends it. If you run bots on shared infrastructure, ensure other processes on the same IP also stop. Implement a centralized weight counter shared across processes so the whole system respects the limit, and keep a safety margin below the documented maximum."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Binance -1003 TOO_MANY_REQUESTS mean?",
        "a": "Your request weight or rate exceeded the limit for the interval, usually returned with HTTP 429."
      },
      {
        "q": "How is Binance API weight counted?",
        "a": "Each endpoint has a documented weight; exchangeInfo lists rateLimits and responses include X-MBX-USED-WEIGHT headers for tracking."
      },
      {
        "q": "What is HTTP 418 on Binance?",
        "a": "An IP ban applied after repeated 429 violations; respect the Retry-After header and stop requests during the ban."
      },
      {
        "q": "How can I reduce Binance API weight usage?",
        "a": "Use WebSocket streams instead of polling, cache static data, batch requests where supported and slow down low-priority calls."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1015-too-many-orders.html",
        "t": "Binance -1015 too many orders",
        "d": "Order count limits that are separate from request weight."
      },
      {
        "h": "/qa/crypto-exchops-okx-50102-timestamp-expired.html",
        "t": "OKX 50102 timestamp expired",
        "d": "A different exchange's request rejection code and its handling."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10006-10018-rate-limit.html",
        "t": "Bybit rate limit codes",
        "d": "Rate limit errors on another major exchange API."
      }
    ]
  },
  {
    "slug": "crypto-exchops-binance-1130-invalid-parameter",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "What does Binance -1130 INVALID_PARAMETER mean?",
    "shortQ": "Binance -1130 INVALID_PARAMETER means a parameter was present but its value is not accepted. The message names the field, such as side or type with an invalid value, a zero or negative quantity, or an unsupported timeInForce. Check the endpoint's allowed enum values and value rules, and ensure the combination of parameters is valid for the order type you chose.",
    "title": "Binance -1130 INVALID_PARAMETER: Field Value Rules | AutoCat",
    "desc": "Binance -1130 INVALID_PARAMETER means a parameter has an invalid value for that endpoint or order type. Validate enum values, positive numbers and compatible combinations.",
    "keywords": "binance -1130, INVALID_PARAMETER binance, binance invalid parameter value, binance side type timeInForce error, binance order parameter invalid",
    "lede": "Unlike -1102 for missing parameters and -1103 for unknown names, -1130 means Binance recognized the parameter but rejected its value or relationship to other fields. Typical cases are an unsupported side, type or timeInForce, zero or negative amounts, or options not allowed for the order type or market. The message usually identifies which field is invalid.",
    "short": [
      {
        "b": "A parameter value is invalid.",
        "t": "The named field has a value outside the allowed set or rules."
      },
      {
        "b": "Check enums and ranges.",
        "t": "side, type and timeInForce must be exact uppercase codes; numbers must be positive and within bounds."
      },
      {
        "b": "Check field combinations.",
        "t": "Some order types forbid or require certain fields, such as quoteOrderQty with limit orders."
      }
    ],
    "blocks": [
      {
        "h": "Fields that commonly trigger -1130",
        "p": [
          "side must be BUY or SELL, type one of the supported order types like LIMIT, MARKET, STOP_LOSS_LIMIT, TAKE_PROFIT_LIMIT and timeInForce one of GTC, IOC, FOK (and GTX or GTD where supported). Values are uppercase. Numeric fields cannot be zero or negative. Stop orders require stopPrice. In futures, positionSide values are BOTH, LONG or SHORT and combinations with reduceOnly follow the account's position mode."
        ],
        "table": {
          "head": [
            "Field",
            "Valid values or rule"
          ],
          "rows": [
            [
              "side",
              "BUY or SELL"
            ],
            [
              "type",
              "LIMIT, MARKET, STOP_LOSS_LIMIT, TAKE_PROFIT_LIMIT, etc. per market"
            ],
            [
              "timeInForce",
              "GTC, IOC, FOK (GTX/GTD where supported)"
            ],
            [
              "quantity, quoteOrderQty, price, stopPrice",
              "Positive numbers formatted per filters"
            ],
            [
              "positionSide",
              "BOTH, LONG or SHORT depending on mode"
            ],
            [
              "reduceOnly",
              "Boolean string true/false, only where supported"
            ]
          ]
        },
        "code": {
          "lines": [
            "const valid = { side: [\"BUY\", \"SELL\"], type: [\"LIMIT\", \"MARKET\"], timeInForce: [\"GTC\", \"IOC\", \"FOK\"] };",
            "if (!valid.side.includes(params.side)) throw new Error(\"bad side\");",
            "if (params.type === \"LIMIT\" && !(Number(params.price) > 0 && params.timeInForce)) throw new Error(\"limit needs price and timeInForce\");"
          ]
        }
      },
      {
        "h": "Combination rules",
        "p": [
          "Binance validates the whole request: a MARKET order should not include price, LIMIT requires price and timeInForce, and quoteOrderQty is for spot market orders that spend quote currency. Sending price on a market order or quoteOrderQty on a limit order can surface as invalid parameter. Futures endpoints also validate leverage, margin mode and position mode against the order."
        ]
      },
      {
        "h": "Validating before sending",
        "p": [
          "Build a validator per endpoint and market with allowed values and conditional requirements. Log the rejected field from the error message and the exact request params so debugging is quick. Keep enum lists in configuration because Binance adds order types and fields over time."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Binance -1130 INVALID_PARAMETER mean?",
        "a": "A parameter was provided with a value or combination that the endpoint does not accept; the message names the field."
      },
      {
        "q": "Why is lowercase buy invalid?",
        "a": "Binance expects uppercase enum values like BUY, SELL, LIMIT and GTC."
      },
      {
        "q": "Why does a market order fail with -1130?",
        "a": "It may be missing required fields for that market or include fields not allowed for market orders, such as a limit-only timeInForce."
      },
      {
        "q": "How is -1130 different from -1102?",
        "a": "-1102 means a required parameter was missing or malformed; -1130 means the parameter was present but its value is invalid."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1103-unknown-param.html",
        "t": "Binance -1103 unknown parameter",
        "d": "A parameter the endpoint does not recognize at all."
      },
      {
        "h": "/qa/crypto-exchops-binance-1018-param-overflow.html",
        "t": "Binance -1018 parameter overflow",
        "d": "Numeric parameters beyond allowed limits."
      },
      {
        "h": "/qa/crypto-exchops-binance-2010-new-order-rejected.html",
        "t": "Binance -2010 order rejected",
        "d": "Business-level order rejections that also name invalid fields."
      }
    ]
  },
  {
    "slug": "crypto-exchops-binance-1018-param-overflow",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Binance API",
    "question": "Why does Binance return -1018 PARAM_OVERFLOW?",
    "shortQ": "Binance -1018 means a parameter value or the number of parameters exceeds the allowed limits. Common cases are sending too many symbols in a batch query, a limit value above the endpoint's maximum, or numbers beyond the field's accepted range. Split requests into smaller batches, use the documented maximums and keep within the endpoint's parameter count limit.",
    "title": "Binance -1018 PARAM_OVERFLOW: Number Limits | AutoCat",
    "desc": "Binance -1018 PARAM_OVERFLOW means a parameter value or parameter count exceeded limits, such as too many symbols in one request or a limit above the maximum. Batch and clamp inputs.",
    "keywords": "binance -1018, PARAM_OVERFLOW binance, binance too many parameters, binance too many symbols, binance limit max 1000",
    "lede": "Binance endpoints have bounds on how many items or how large a value they accept. Batch endpoints like ticker or klines queries may accept up to a fixed number of symbols, some endpoints cap limit values, and the API rejects request parameter counts beyond a maximum. When a value or count goes over, Binance returns -1018 indicating an overflow or too-large parameter set.",
    "short": [
      {
        "b": "Value or count too large.",
        "t": "A parameter exceeds its allowed range, or too many parameters or symbols were sent."
      },
      {
        "b": "Split into batches.",
        "t": "Chunk symbol lists and request items to the documented maximum."
      },
      {
        "b": "Clamp limit values.",
        "t": "Use documented maximums for klines limit, depth limit and similar fields."
      }
    ],
    "blocks": [
      {
        "h": "Where limits apply",
        "p": [
          "Batch market queries accept a limited number of symbols per call; sending hundreds of symbols in one request triggers overflow. Kline and depth endpoints cap the limit parameter; asking for limit=10000 returns an error rather than truncating. Very long client order IDs or parameter strings beyond allowed lengths can also be rejected. Check the endpoint documentation and exchangeInfo limits."
        ],
        "table": {
          "head": [
            "Parameter area",
            "Mitigation"
          ],
          "rows": [
            [
              "symbols batch query",
              "Chunk the list into groups within the documented maximum"
            ],
            [
              "limit on klines, trades, depth",
              "Use the documented max, page with startTime or fromId"
            ],
            [
              "clientOrderId length",
              "Keep IDs under the allowed length"
            ],
            [
              "Number of query parameters",
              "Remove unused or default fields"
            ],
            [
              "Numeric ranges (timestamps, IDs)",
              "Send valid ranges and strings without overflow"
            ]
          ]
        },
        "code": {
          "lines": [
            "// chunk symbols into batches before querying:",
            "function chunk(list, size) { const out = []; for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size)); return out; }",
            "for (const batch of chunk(symbols, 50)) { /* call endpoint with batch */ }"
          ]
        }
      },
      {
        "h": "Why the error message matters",
        "p": [
          "Binance returns a message naming the parameter or saying too many parameters. Read it before guessing, because different endpoints have different caps. If you use a query builder that adds optional parameters, remove empty ones so they do not consume the parameter count. For endpoints with comma-separated lists, count the total items, not just the string length."
        ]
      },
      {
        "h": "Handling in clients",
        "p": [
          "Centralize limits in your API client configuration and validate before sending. On -1018, do not simply retry; split the request or clamp the limit, then retry. Paginate large history requests with startTime and endTime windows or fromId to stay within limits while still fetching all data."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Binance -1018 mean?",
        "a": "A parameter value or the number of parameters exceeded the allowed limit for that endpoint."
      },
      {
        "q": "How many symbols can I send in one Binance request?",
        "a": "It depends on the endpoint; check its docs and chunk the list to stay below the documented cap."
      },
      {
        "q": "Does limit=10000 work for klines?",
        "a": "No. Kline endpoints cap the limit; use the documented maximum and paginate with startTime or endTime."
      },
      {
        "q": "Should I retry on -1018?",
        "a": "No. Retrying the same request fails again; split or clamp the parameters first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1130-invalid-parameter.html",
        "t": "Binance -1130 INVALID_PARAMETER",
        "d": "Invalid parameter values that are within range but not allowed."
      },
      {
        "h": "/qa/crypto-exchops-binance-1003-too-many-requests.html",
        "t": "Binance -1003 rate limits",
        "d": "Request weight limits that batching also affects."
      },
      {
        "h": "/qa/crypto-exchops-binance-1102-mandatory-param.html",
        "t": "Binance -1102 missing parameter",
        "d": "Missing required parameters when simplifying requests."
      }
    ]
  },
  {
    "slug": "crypto-exchops-okx-50102-timestamp-expired",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · OKX API",
    "question": "How do I fix OKX error 50102 timestamp request expired?",
    "shortQ": "OKX 50102 means the OK-ACCESS-TIMESTAMP header is too far from OKX server time, typically more than 30 seconds off. The timestamp must be UTC in ISO 8601 format with milliseconds, like 2026-12-21T09:08:57.715Z. Sync your server clock with NTP, format the time in UTC and fetch server time from OKX if your clock drifts.",
    "title": "OKX 50102: Timestamp Expired (UTC ISO 8601) | AutoCat",
    "desc": "OKX error 50102 means the request timestamp is outside the allowed window. Use UTC ISO 8601 with milliseconds, sync the clock and retry with fresh time.",
    "keywords": "OKX 50102, OKX timestamp request expired, OK-ACCESS-TIMESTAMP format, okx api timestamp 30 seconds, okx server time",
    "lede": "OKX requires every authenticated request to include an OK-ACCESS-TIMESTAMP header, and rejects requests whose timestamp differs too much from its server clock. The API returns error 50102 timestamp request expired. The usual reasons are a device or server clock with wrong timezone or drift, a missing millisecond format, or reusing a prepared request after waiting too long.",
    "short": [
      {
        "b": "Timestamp outside the window.",
        "t": "The header is more than roughly 30 seconds away from OKX server time."
      },
      {
        "b": "Format must be UTC ISO 8601.",
        "t": "Example: 2026-12-21T09:08:57.715Z with milliseconds and Z suffix."
      },
      {
        "b": "Sync clocks and regenerate.",
        "t": "Use NTP or OKX server time, and compute timestamp at request time, not at startup."
      }
    ],
    "blocks": [
      {
        "h": "Correct header format and signing",
        "p": [
          "The OK-ACCESS-TIMESTAMP header value is also the first part of the signature string. Use UTC time formatted with milliseconds and the Z suffix. Do not use local time with a timezone offset other than the required format, and do not pass Unix epoch numbers. Compute the timestamp immediately before signing and sending."
        ],
        "code": {
          "lines": [
            "const ts = new Date().toISOString(); // e.g. 2026-12-21T09:08:57.715Z",
            "const prehash = ts + requestMethod + requestPath + JSON.stringify(body);",
            "// headers: OK-ACCESS-KEY, OK-ACCESS-SIGN, OK-ACCESS-TIMESTAMP, OK-ACCESS-PASSPHRASE"
          ]
        }
      },
      {
        "h": "Fixing clock drift",
        "p": [
          "Hosting providers can have clocks off by seconds or minutes. Enable NTP synchronization on the server or container and verify with timedatectl or an external time check. If you cannot use NTP, query the public server time endpoint (GET /api/v5/public/time) and compute an offset. Never cache an offset forever; refresh periodically because drift changes."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Server clock off by minutes",
              "Enable NTP or sync with OKX server time"
            ],
            [
              "Local timezone used instead of UTC",
              "Use new Date().toISOString() or equivalent UTC formatter"
            ],
            [
              "Milliseconds missing",
              "Include three-digit milliseconds and Z"
            ],
            [
              "Request queued too long",
              "Recompute timestamp and signature right before sending"
            ],
            [
              "API key and timestamp signed inconsistently",
              "Use the exact same ts string in header and prehash"
            ]
          ]
        }
      },
      {
        "h": "Retry behavior",
        "p": [
          "On 50102, do not resend the same request; regenerate timestamp and signature and retry. For long-running bots, add a check that fails fast when the host clock drift exceeds a few seconds. Some cloud machines resume from snapshots with stale time, so re-sync after startup."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does OKX 50102 mean?",
        "a": "The request timestamp is expired: OK-ACCESS-TIMESTAMP differs too much from OKX server time or is in the wrong format."
      },
      {
        "q": "What timestamp format does OKX require?",
        "a": "UTC in ISO 8601 with milliseconds and a Z suffix, for example 2026-12-21T09:08:57.715Z."
      },
      {
        "q": "How much clock difference is allowed?",
        "a": "OKX allows only a small window around its server time, commonly cited as about 30 seconds; keep your clock synced tightly."
      },
      {
        "q": "Why does 50102 happen intermittently?",
        "a": "Clock drift, slow request queues or occasional wrong formatting can push the timestamp outside the window; compute it right before sending."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-50113-invalid-signature.html",
        "t": "OKX 50113 invalid signature",
        "d": "Signature errors that also depend on the timestamp string."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10002-time-window.html",
        "t": "Bybit time window error",
        "d": "A similar recvWindow timestamp check on Bybit."
      },
      {
        "h": "/qa/crypto-exchops-okx-50101-apikey-environment-mismatch.html",
        "t": "OKX 50101 environment mismatch",
        "d": "Another authentication error from using the wrong key environment."
      }
    ]
  },
  {
    "slug": "crypto-exchops-okx-50101-apikey-environment-mismatch",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · OKX API",
    "question": "What does OKX 50101 API key does not match environment mean?",
    "shortQ": "OKX 50101 means the API key was created in a different environment than the one you are calling: for example a demo trading key used on the live endpoint or a live key used on demo. Demo requests need the x-simulated-trading: 1 header and a demo key created in the demo environment. Regenerate keys in the right environment and match the header.",
    "title": "OKX 50101: Demo Key vs Live Environment | AutoCat",
    "desc": "OKX 50101 API key does not match environment happens when a demo key hits live endpoints or a live key hits demo. Create keys in the correct environment and set x-simulated-trading.",
    "keywords": "OKX 50101, OKX api key does not match current environment, okx demo trading api key, x-simulated-trading header, okx live demo key error",
    "lede": "OKX separates demo trading from live trading with different API keys. A key generated in demo trading works only with demo requests, which include the header x-simulated-trading: 1, while a live key works only on the live endpoint without that header. Mixing the key and environment returns error 50101, and a missing or wrong passphrase can produce related authentication failures.",
    "short": [
      {
        "b": "Key and environment mismatch.",
        "t": "Demo keys only work with demo headers and live keys only on live endpoints."
      },
      {
        "b": "Set x-simulated-trading.",
        "t": "Demo trading requests require the header x-simulated-trading: 1."
      },
      {
        "b": "Create keys per environment.",
        "t": "Generate a demo key in demo trading and a live key in the live account."
      }
    ],
    "blocks": [
      {
        "h": "Matching key, header and endpoint",
        "p": [
          "Demo trading uses the same API base host but requires the header x-simulated-trading: 1 on authenticated requests, and only keys created in demo trading are valid there. Live trading uses no simulated header. If your config points to demo keys but your code omits the header, or you use live keys with the header set, OKX returns 50101. Also ensure the passphrase matches the key's environment."
        ],
        "table": {
          "head": [
            "Environment",
            "Key source",
            "Header"
          ],
          "rows": [
            [
              "Live trading",
              "Live account API management",
              "No x-simulated-trading header"
            ],
            [
              "Demo trading",
              "Demo trading API management",
              "x-simulated-trading: 1"
            ],
            [
              "Wrong combination",
              "Live key with demo header or demo key without header",
              "50101"
            ]
          ]
        },
        "code": {
          "lines": [
            "const headers = {",
            "  \"OK-ACCESS-KEY\": apiKey,",
            "  \"OK-ACCESS-SIGN\": sign,",
            "  \"OK-ACCESS-TIMESTAMP\": ts,",
            "  \"OK-ACCESS-PASSPHRASE\": passphrase,",
            "  ...(isDemo ? { \"x-simulated-trading\": \"1\" } : {})",
            "};"
          ]
        }
      },
      {
        "h": "Common mistakes",
        "p": [
          "Copying live keys into a test config and toggling a demo flag without regenerating keys. Regenerating keys in the live account and forgetting the demo key is separate. Using the wrong base URL for other services, such as AWS or public data hosts, with keys meant for the main trading API. Or a proxy that drops or adds the x-simulated-trading header."
        ]
      },
      {
        "h": "Testing safely",
        "p": [
          "Always run first tests with demo trading keys and the simulated header. Keep live and demo credentials in separate configuration sections or environment variables and log which environment the process started with, excluding secrets. Verify on startup by calling a simple private endpoint and checking the response is from the expected environment."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does OKX 50101 mean?",
        "a": "The API key belongs to a different environment: demo key used on live, or live key used with the demo header."
      },
      {
        "q": "Which header enables OKX demo trading?",
        "a": "x-simulated-trading: 1, along with an API key created in the demo trading environment."
      },
      {
        "q": "Why does my OKX key fail only in test?",
        "a": "You likely reused a live key for demo requests; demo trading requires its own keys and header."
      },
      {
        "q": "Does OKX demo trading use the same host?",
        "a": "Yes, demo trading generally uses the same API host with the simulated trading header and a demo-specific key."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-50110-ip-not-in-whitelist.html",
        "t": "OKX 50110 IP not in whitelist",
        "d": "Another authentication error tied to API key settings."
      },
      {
        "h": "/qa/crypto-exchops-okx-50113-invalid-signature.html",
        "t": "OKX 50113 invalid signature",
        "d": "Signature mistakes that can look like environment mismatches."
      },
      {
        "h": "/qa/crypto-exchops-okx-50102-timestamp-expired.html",
        "t": "OKX 50102 timestamp expired",
        "d": "Timestamp errors in the same authenticated request flow."
      }
    ]
  },
  {
    "slug": "crypto-exchops-okx-50113-invalid-signature",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · OKX API",
    "question": "Why does OKX return 50113 invalid signature?",
    "shortQ": "OKX 50113 means the OK-ACCESS-SIGN HMAC signature does not match what OKX computes. The prehash string is timestamp + method + requestPath + body, where requestPath includes /api/v5 and the query string, method is uppercase and body is the exact JSON string sent for POST requests. Use HMAC SHA256 with the secret key, base64 encode it, and keep the timestamp identical to the header.",
    "title": "OKX 50113 Invalid Signature: Signing String | AutoCat",
    "desc": "OKX 50113 invalid signature means the HMAC signature prehash or encoding is wrong. Check timestamp, method case, full requestPath with query string and exact body JSON.",
    "keywords": "OKX 50113, invalid signature okx, OK-ACCESS-SIGN, okx api hmac sha256 base64, okx signature example",
    "lede": "OKX authenticates private endpoints with a signature in the OK-ACCESS-SIGN header. You build a signing string from the timestamp header, the uppercase HTTP method, the request path including /api/v5 and any query string, and the request body for POST requests. You sign it with HMAC SHA256 using your API secret key and base64 encode the result. Any mismatch returns error 50113 invalid signature.",
    "short": [
      {
        "b": "Signature does not match prehash.",
        "t": "One part of the string, secret, method or encoding differs from what OKX computes."
      },
      {
        "b": "Include query string in path.",
        "t": "For GET requests the requestPath must include the query string exactly as sent."
      },
      {
        "b": "Sign the exact body bytes.",
        "t": "For POST use the same serialized JSON string sent in the request, not an object stringified later."
      }
    ],
    "blocks": [
      {
        "h": "Building the prehash string correctly",
        "p": [
          "The signing string is the timestamp header value, then HTTP method in uppercase, then requestPath with /api/v5 and query parameters, then the body string for POST. For GET requests the body part is empty. URL encoding matters: the query string you sign must match the bytes you send. Sign with HMAC-SHA256 using the secret key and encode as base64."
        ],
        "code": {
          "lines": [
            "// Node.js example",
            "const bodyStr = body ? JSON.stringify(body) : \"\";",
            "const prehash = ts + \"GET\" + \"/api/v5/account/balance\" + (query ? \"?\" + query : \"\");",
            "const sign = crypto.createHmac(\"sha256\", secretKey).update(prehash).digest(\"base64\");",
            "// for POST: ts + \"POST\" + requestPath + JSON.stringify(body)"
          ]
        }
      },
      {
        "h": "Common reasons the signature fails",
        "p": [
          "Signing only the path without the /api/v5 prefix or omitting the query string. Lowercase method names. Re-serializing the body after signing so the bytes differ, or signing a JS object instead of the JSON string actually sent. Using the passphrase or key secret in the wrong field. Timestamp changed after signing, or demo and live keys mixed. URL-encoding the query string differently in signing versus sending."
        ],
        "table": {
          "head": [
            "Mistake",
            "Fix"
          ],
          "rows": [
            [
              "Query string missing from prehash",
              "Include ? and the exact query string"
            ],
            [
              "Method lowercase",
              "Use uppercase GET, POST"
            ],
            [
              "Body re-stringified with different spacing",
              "Serialize once and send the same string"
            ],
            [
              "Wrong secret or passphrase swapped",
              "Secret signs; passphrase goes in OK-ACCESS-PASSPHRASE"
            ],
            [
              "Timestamp mismatch",
              "Use the exact header string in prehash"
            ],
            [
              "Wrong key environment",
              "Match demo or live key to environment"
            ]
          ]
        }
      },
      {
        "h": "Debugging signature issues",
        "p": [
          "Print the prehash string (not the secret) and compare it character by character with the OKX documentation example. Verify base64 output has no whitespace or URL escaping. Use a well tested signing helper or SDK, and make sure proxies do not normalize query strings or re-encode bodies after signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does OKX 50113 invalid signature mean?",
        "a": "The OK-ACCESS-SIGN header does not match the signature OKX computes from the timestamp, method, path and body using your secret key."
      },
      {
        "q": "What is the OKX signature string for GET requests?",
        "a": "Timestamp header plus uppercase method plus request path with /api/v5 and query string; body is empty for GET."
      },
      {
        "q": "How do I sign an OKX POST request?",
        "a": "Use timestamp, POST, path and the exact JSON body string, HMAC SHA256 with the secret key and base64 encode the result."
      },
      {
        "q": "Why does my signature work in Postman but not in code?",
        "a": "Postman may encode the query or body differently; sign the exact final bytes sent over the network."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-50102-timestamp-expired.html",
        "t": "OKX 50102 timestamp expired",
        "d": "Timestamp problems that also break the signature."
      },
      {
        "h": "/qa/crypto-exchops-okx-50101-apikey-environment-mismatch.html",
        "t": "OKX 50101 environment mismatch",
        "d": "Wrong environment keys leading to auth errors."
      },
      {
        "h": "/qa/crypto-exchops-kraken-eapi-invalid-key-signature.html",
        "t": "Kraken EAPI invalid key signature",
        "d": "Signature errors on Kraken's API for comparison."
      }
    ]
  },
  {
    "slug": "crypto-exchops-okx-50110-ip-not-in-whitelist",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · OKX API",
    "question": "Why does OKX return 50110 IP not in API key whitelist?",
    "shortQ": "OKX 50110 means the API key has an IP whitelist configured and your request came from an IP address not on it. Add the server's outbound public IP to the key's whitelist in OKX API management, or remove the IP whitelist if you accept the security trade-off. Check that your server's egress IP did not change due to restarts, load balancers or cloud NAT.",
    "title": "OKX 50110: API Key IP Whitelist | AutoCat",
    "desc": "OKX 50110 means your request IP is not in the API key's whitelist. Find your server's outbound IP, update the whitelist in OKX settings and watch for changing cloud IPs.",
    "keywords": "OKX 50110, IP not in whitelist okx, okx api ip whitelist error, OKX api key ip restriction, okx 50110 fix",
    "lede": "OKX API keys can be restricted to specific IP addresses. When a request comes from another IP, the API rejects it with 50110. This is a security feature, but it causes outages when servers move, autoscaling groups change IPs, or NAT gateways rotate addresses. The fix is to register the actual outbound IP and keep it stable.",
    "short": [
      {
        "b": "Request IP not allowed.",
        "t": "The key's IP whitelist does not include the address OKX saw for your request."
      },
      {
        "b": "Register the outbound IP.",
        "t": "Add your server's public egress IP in OKX API key settings."
      },
      {
        "b": "Watch IP changes.",
        "t": "Cloud restarts, NAT gateways and failover can change your IP unexpectedly."
      }
    ],
    "blocks": [
      {
        "h": "Finding and registering your outbound IP",
        "p": [
          "Your server's outbound IP is what OKX sees, which may differ from the instance's private IP. Query an IP echo service from the same host, or check OKX error logs and IP detection pages. Then edit the API key's IP whitelist in OKX API management to include that address. IPv6 users must whitelist the IPv6 address or disable the whitelist if unsupported."
        ],
        "code": {
          "lines": [
            "// run on the trading server itself",
            "const ip = await fetch(\"https://api.ipify.org\").then(r => r.text());",
            "console.log(\"outbound IP:\", ip);",
            "// add this IP in OKX API key IP whitelist, then retry"
          ]
        }
      },
      {
        "h": "Why IPs change",
        "p": [
          "Autoscaling launches new instances with new public IPs unless you use static elastic IPs or a NAT gateway with a fixed address. Failover to another region changes the egress IP. Mobile or VPN connections change IPs frequently, making whitelists impractical for those clients. Proxy environments may route outbound traffic through different nodes."
        ],
        "table": {
          "head": [
            "Environment",
            "Stability"
          ],
          "rows": [
            [
              "Server with static elastic IP",
              "Stable"
            ],
            [
              "Autoscaling group without fixed NAT",
              "Changes as instances scale"
            ],
            [
              "Home or mobile connection",
              "Changes frequently; whitelist inconvenient"
            ],
            [
              "VPN or proxy",
              "Depends on exit node"
            ]
          ]
        }
      },
      {
        "h": "Operational advice",
        "p": [
          "For production, route trading traffic through a stable IP or NAT gateway and keep the whitelist enabled rather than disabling it. Alert on 50110 errors, because a sudden increase means your egress IP changed and trading may be blocked. Update whitelists before planned infrastructure migrations to avoid downtime."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does OKX 50110 mean?",
        "a": "The API key has an IP whitelist and your request came from an IP not included in it."
      },
      {
        "q": "How do I fix OKX 50110?",
        "a": "Find your server's public outbound IP and add it to the API key's IP whitelist in OKX API management, or remove the whitelist if acceptable."
      },
      {
        "q": "Why did 50110 start appearing after a restart?",
        "a": "Your cloud instance likely received a new public IP after restart or rescheduling; use a static IP or NAT gateway."
      },
      {
        "q": "Can I use OKX API keys from my phone?",
        "a": "Mobile networks change IPs often; either update the whitelist each time or remove IP whitelisting with other security measures."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-50120-api-permission.html",
        "t": "OKX 50120 permission insufficient",
        "d": "API key permission restrictions rather than IP restrictions."
      },
      {
        "h": "/qa/crypto-exchops-okx-50101-apikey-environment-mismatch.html",
        "t": "OKX 50101 environment mismatch",
        "d": "Another key configuration error."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10005-10010-permission-ip.html",
        "t": "Bybit permission and IP errors",
        "d": "Comparable IP whitelist errors on Bybit."
      }
    ]
  },
  {
    "slug": "crypto-exchops-okx-50120-api-permission",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · OKX API",
    "question": "What does OKX 50120 API key permission insufficient mean?",
    "shortQ": "OKX 50120 means your API key does not have the permission required for that endpoint or action, such as read, trade or withdraw. Check the key's permissions in OKX API management and enable the needed permissions when creating or editing the key. Some actions also require specific account settings or the right environment key.",
    "title": "OKX 50120: API Key Permission Denied | AutoCat",
    "desc": "OKX 50120 API key permission insufficient means the key lacks read, trade or withdraw permission for the endpoint. Edit API key permissions in OKX, and check passphrase and account mode.",
    "keywords": "OKX 50120, OKX api key permission insufficient, okx api permissions, okx trade permission error, okx withdraw api permission",
    "lede": "OKX API keys are scoped with permissions like read, trade and withdraw, and some operations require additional setups such as IP whitelist or passphrase. Calling an endpoint beyond the key's permissions returns 50120. It is an authorization problem rather than a signature problem, so the error appears after authentication succeeds.",
    "short": [
      {
        "b": "Key lacks required permission.",
        "t": "The endpoint needs read, trade or withdraw permission the key does not have."
      },
      {
        "b": "Edit key permissions.",
        "t": "In OKX API management, enable the required permissions and save."
      },
      {
        "b": "Check account and endpoint.",
        "t": "Some operations need specific account modes, sub-account permissions or the right key environment."
      }
    ],
    "blocks": [
      {
        "h": "Checking API key permissions",
        "p": [
          "In OKX API management each key lists permissions and merged constraints. Read permission covers balances, positions and orders. Trade permission covers order placement and cancellation. Withdraw permission is separate and should usually be disabled for trading bots. Sub-accounts may have restricted permissions inherited from the master account settings."
        ],
        "table": {
          "head": [
            "Endpoint type",
            "Permission needed"
          ],
          "rows": [
            [
              "Account balance, positions, orders",
              "Read"
            ],
            [
              "Place or cancel orders",
              "Trade"
            ],
            [
              "Withdrawals",
              "Withdraw (keep off for bots)"
            ],
            [
              "Transfer between accounts",
              "Transfer (where applicable)"
            ],
            [
              "Sub-account operations",
              "Master account key with group permissions"
            ]
          ]
        }
      },
      {
        "h": "Other causes of 50120",
        "p": [
          "Using a read-only key for trading or a trade-only key for balance queries. Trying withdrawals with a key that lacks withdraw permission or IP whitelist. Using a demo key with permissions configured differently. Account-level restrictions such as demo trading or portfolio margin modes may block certain operations even with the right key permission."
        ]
      },
      {
        "h": "Best practice",
        "p": [
          "Create separate keys per function and service, with the minimum permissions needed and IP whitelists enabled. Use read-only keys for dashboards and monitoring, trade keys without withdraw for bots. Log and alert on 50120, since it usually means a deployment is using the wrong key or the permission was changed."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does OKX 50120 mean?",
        "a": "The API key authenticated successfully but lacks the permission needed for the endpoint, such as trade or withdraw."
      },
      {
        "q": "How do I fix OKX 50120?",
        "a": "In OKX API management, edit the key to enable the required permission, save and retry with the same key."
      },
      {
        "q": "Why does balance work but order placement return 50120?",
        "a": "Your key likely has read permission only; place and cancel orders require trade permission."
      },
      {
        "q": "Should trading bots have withdraw permission?",
        "a": "No. Keep withdraw permission disabled on bot keys and use separate restricted keys for withdrawals if truly needed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-50110-ip-not-in-whitelist.html",
        "t": "OKX 50110 IP whitelist",
        "d": "Another API key restriction configured in OKX API management."
      },
      {
        "h": "/qa/crypto-exchops-okx-51008-insufficient-balance.html",
        "t": "OKX 51008 insufficient balance",
        "d": "Balance errors after permissions are set correctly."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10005-10010-permission-ip.html",
        "t": "Bybit permission and IP errors",
        "d": "Permission errors on another exchange API."
      }
    ]
  },
  {
    "slug": "crypto-exchops-okx-51008-insufficient-balance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · OKX API",
    "question": "How do I fix OKX 51008 insufficient balance on an order?",
    "shortQ": "OKX 51008 means the account does not have enough available balance of the needed currency to place the order. Check whether the funds sit in funding account instead of trading account, are locked in open orders or are in a different currency or account mode. Transfer funds to the trading account, cancel open orders or reduce order size, and query the balance endpoint for the exact account.",
    "title": "OKX 51008: Insufficient Balance in Account | AutoCat",
    "desc": "OKX 51008 insufficient balance means the trading account lacks available funds for the order. Check funding versus trading account, locked orders, account mode and fees.",
    "keywords": "OKX 51008, insufficient balance okx, okx funding to trading account, okx order balance error, okx available balance API",
    "lede": "OKX separates funds between the funding account and the trading account, and further by account mode such as spot or futures. Order placement draws from available trading balance. Error 51008 means the specific account for that instrument does not have enough available balance, either because the funds are elsewhere, locked in orders or too small for the quantity requested.",
    "short": [
      {
        "b": "Trading account lacks funds.",
        "t": "The needed currency is short in the trading account used for that instrument."
      },
      {
        "b": "Funds may be in funding account.",
        "t": "OKX funding account is separate; transfer to trading before ordering."
      },
      {
        "b": "Check locked balance and fees.",
        "t": "Open orders lock assets, and fees slightly raise the required amount."
      }
    ],
    "blocks": [
      {
        "h": "Where the balance might be",
        "p": [
          "For a spot buy you need quote currency, for a sell you need base currency. In futures or margin trading, the account balance, margin mode and available margin matter. Funds sitting in the funding account do not count until transferred. Query the account balance endpoint for the specific account type and currency, and check available versus frozen balances."
        ],
        "table": {
          "head": [
            "Scenario",
            "Fix"
          ],
          "rows": [
            [
              "Funds in funding account",
              "Transfer to trading account via the transfer endpoint or UI"
            ],
            [
              "Funds locked in open orders",
              "Cancel orders or wait for fills to free balance"
            ],
            [
              "Buying with quote, but only base held",
              "Sell base or convert first"
            ],
            [
              "Trading account mode mismatch",
              "Check spot, margin or futures account for the instrument"
            ],
            [
              "Balance barely covers order",
              "Leave room for fees or reduce quantity"
            ]
          ]
        },
        "code": {
          "lines": [
            "// check trading account balance for the needed currency",
            "GET /api/v5/account/balance?ccy=USDT",
            "// response lists avail (available) and frozen balances per currency"
          ]
        }
      },
      {
        "h": "Fees and frozen balances",
        "p": [
          "A buy order for your entire quote balance may fail because the exchange reserves fees or a small buffer. Reduce the quantity slightly or compute the maximum spendable quantity from available balance. Frozen balances include funds reserved for pending orders and withdrawals; they release after cancel or settlement, which can take a moment."
        ]
      },
      {
        "h": "Automating balance checks",
        "p": [
          "Before placing an order, fetch available balance and compare with the estimated cost including fees. Handle 51008 by refreshing balance, not by blind retry. In bots, track pending orders and transfers locally to avoid racing balance changes, and make sure funding-to-trading transfers are completed before the order step."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does OKX 51008 mean?",
        "a": "Insufficient balance: the trading account does not have enough available funds of the required currency for the order."
      },
      {
        "q": "Why does OKX say insufficient balance when I have funds?",
        "a": "Funds may be in the funding account, locked in open orders, in a different account mode or in a different currency."
      },
      {
        "q": "How do I move funds from funding to trading on OKX?",
        "a": "Use the transfer endpoint or app to move currency from funding account to trading account before placing the order."
      },
      {
        "q": "Does OKX charge fees that affect balance?",
        "a": "Yes. Trading fees can require a slightly higher balance than the order amount; leave a small buffer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-51020-min-order-size.html",
        "t": "OKX 51020 minimum order size",
        "d": "Order size below the instrument's minimum."
      },
      {
        "h": "/qa/crypto-exchops-okx-50120-api-permission.html",
        "t": "OKX 50120 permission error",
        "d": "Authorization errors rather than balance errors."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110007-110012-insufficient-balance.html",
        "t": "Bybit insufficient balance errors",
        "d": "Comparable balance errors on Bybit."
      }
    ]
  },
  {
    "slug": "crypto-exchops-okx-51020-min-order-size",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · OKX API",
    "question": "What does OKX 51020 order amount below minimum mean?",
    "shortQ": "OKX 51020 means your order size is below the instrument's minimum or does not follow its lot size or precision rules. Fetch the instrument specification (instruments endpoint for the instrument type and instId) to get minSz, lotSz and tickSz, then round size up to at least minSz and a multiple of lotSz. For futures, size is in contracts, not the underlying coin.",
    "title": "OKX 51020: Order Below Minimum Size | AutoCat",
    "desc": "OKX 51020 order amount below minimum means your size is under minSz or not a multiple of lotSz for the instrument. Check instruments metadata, precision and contract sizing.",
    "keywords": "OKX 51020, order amount below minimum okx, okx minSz lotSz, okx instrument min size, okx futures contracts size error",
    "lede": "Each OKX instrument has size and price rules exposed through the instruments metadata endpoint. Order 51020 appears when a quantity is smaller than the minimum size, is not a multiple of the lot size, or conflicts with precision rules. In derivatives, quantity is measured in contracts, so the same numeric size means very different notional values than in spot.",
    "short": [
      {
        "b": "Size below the minimum.",
        "t": "Quantity is less than minSz or violates lotSz and precision rules."
      },
      {
        "b": "Read instrument metadata.",
        "t": "Get minSz, lotSz and tickSz from the instruments endpoint for that instrument type."
      },
      {
        "b": "Futures use contracts.",
        "t": "Derivative sizes are counts of contracts, with ctVal and ctMult defining value."
      }
    ],
    "blocks": [
      {
        "h": "Fetching instrument rules",
        "p": [
          "The instruments endpoint differs by instrument type, such as SPOT, SWAP, FUTURES or OPTION, and instId uses formats like BTC-USDT for spot and BTC-USDT-SWAP for perpetual swaps. Each instrument lists minSz, lotSz, tickSz and contract multiplier fields. Check the correct instType and instId and round size accordingly."
        ],
        "code": {
          "lines": [
            "GET /api/v5/public/instruments?instType=SPOT&instId=BTC-USDT",
            "// fields: minSz, lotSz, tickSz, and for derivatives ctVal, ctMult",
            "// qty must be >= minSz and a multiple of lotSz, formatted to the right decimals"
          ]
        },
        "table": {
          "head": [
            "Field",
            "Use"
          ],
          "rows": [
            [
              "minSz",
              "Minimum quantity or contracts per order"
            ],
            [
              "lotSz",
              "Step size for quantity"
            ],
            [
              "tickSz",
              "Step size for price"
            ],
            [
              "ctVal, ctMult",
              "Contract value and multiplier for derivatives"
            ],
            [
              "instType",
              "SPOT, MARGIN, SWAP, FUTURES, OPTION"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Buying a small amount of an expensive asset in spot where minSz is larger than expected. Forgetting that swap orders are in contracts: 1 BTC-USDT-SWAP contract is a fixed USD or coin amount set by ctVal, not 1 BTC. Precision errors from floats producing a size slightly below minSz after rounding. Or using the wrong instId and thus the rules of another instrument."
        ]
      },
      {
        "h": "Fixing order sizing in code",
        "p": [
          "Round quantity down to lotSz but ensure it is at least minSz; if the available balance cannot afford minSz, skip the order. Use decimal string math to format size and price. For derivatives, convert desired notional to contracts using ctVal and ctMult and round to whole contracts respecting lotSz."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does OKX 51020 mean?",
        "a": "Order amount is below the instrument's minimum size or does not conform to its lot size and precision rules."
      },
      {
        "q": "Where do I find OKX minimum order size?",
        "a": "The public instruments endpoint for the matching instType and instId returns minSz, lotSz and tickSz."
      },
      {
        "q": "Why does 10 USDT of BTC fail on OKX?",
        "a": "The BTC-USDT spot minimum size may require a larger quantity than your amount allows; check minSz."
      },
      {
        "q": "How is size measured for OKX perpetual swaps?",
        "a": "In contracts defined by ctVal and ctMult, not in base currency; convert your desired exposure to contracts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-51008-insufficient-balance.html",
        "t": "OKX 51008 insufficient balance",
        "d": "Balance errors when the order is at or above minimum."
      },
      {
        "h": "/qa/crypto-exchops-okx-51001-instrument-not-found.html",
        "t": "OKX 51001 instrument not found",
        "d": "Wrong instId errors when looking up size rules."
      },
      {
        "h": "/qa/crypto-exchops-binance-1013-filter-failure.html",
        "t": "Binance filter failure",
        "d": "Binance's equivalent LOT_SIZE and MIN_NOTIONAL checks."
      }
    ]
  },
  {
    "slug": "crypto-exchops-okx-51400-cancel-failed-not-exist",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · OKX API",
    "question": "Why does OKX cancel return 51400 order already filled or not found?",
    "shortQ": "OKX 51400 means the cancel request could not find an open order with that instId and ordId or clOrdId: it already filled, was canceled earlier, expired, or the ID or instrument is wrong. Query the order details to learn its final state and handle 51400 as a race outcome rather than a fatal error in your order tracker.",
    "title": "OKX 51400: Cancel Failed — Filled or Missing | AutoCat",
    "desc": "OKX 51400 means the order is not open: it filled, was canceled or never existed. Check order status with instId and ordId or clOrdId and handle cancel races.",
    "keywords": "OKX 51400, OKX cancel failed order does not exist, okx order already filled, okx cancel order error, okx clOrdId cancel",
    "lede": "Canceling on OKX requires the instrument ID and either the exchange order ID or your client order ID. If no open order matches, OKX returns error 51400, meaning the cancellation failed because the order does not exist in open state. In practice it is usually a timing race: a market order filled, a limit order got filled or canceled by another process, or the order ID came from a different instrument type.",
    "short": [
      {
        "b": "Order is no longer open.",
        "t": "The order already filled, was already canceled, expired or never existed on this sub-account."
      },
      {
        "b": "Check ID and instrument.",
        "t": "Cancel needs instId plus ordId or clOrdId from the same account and instrument."
      },
      {
        "b": "Query final status.",
        "t": "Fetch the order details after 51400 and update your local state."
      }
    ],
    "blocks": [
      {
        "h": "Common causes",
        "p": [
          "The order filled before the cancel reached OKX, common with market and aggressive limit orders. A cancel-on-disconnect or another cancel request already closed it. The client sent a different instId than the order, such as BTC-USDT versus BTC-USDT-SWAP, or mixed up ordId and clOrdId fields. The order was rejected at placement so it never existed."
        ],
        "table": {
          "head": [
            "Cause",
            "What to do"
          ],
          "rows": [
            [
              "Order filled",
              "Read order details; treat as filled"
            ],
            [
              "Already canceled",
              "Read status; idempotent success"
            ],
            [
              "Wrong instId",
              "Use the exact instId from placement"
            ],
            [
              "Wrong ID type",
              "ordId and clOrdId are distinct fields"
            ],
            [
              "Order never placed",
              "Check placement error response"
            ]
          ]
        },
        "code": {
          "lines": [
            "// query order details by instId and ordId or clOrdId",
            "GET /api/v5/trade/order?instId=BTC-USDT&clOrdId=myOrder123",
            "// status: live, partially_filled, filled, canceled, mmp_canceled"
          ]
        }
      },
      {
        "h": "Handling cancel races",
        "p": [
          "Treat 51400 as a normal outcome when canceling in a loop with fills, then reconcile with the order status endpoint or the private orders WebSocket channel. Use clOrdId generated by your system so you can look up orders even when the placement response is lost. Do not retry the same cancel repeatedly on 51400; it will keep failing until it is replaced with a status check."
        ]
      },
      {
        "h": "Cancel-replace and mass cancel",
        "p": [
          "For cancel-replace flows, use the amend or cancel-replace endpoints which report different errors. Mass cancel endpoints return per-order results or fail differently when no orders match. In bots, store order state transitions from WebSocket events to avoid canceling orders that are already in terminal states."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does OKX 51400 mean?",
        "a": "Cancel failed because the order does not exist or is no longer open; it may have filled, been canceled or used the wrong ID or instrument."
      },
      {
        "q": "Is OKX 51400 an error I should retry?",
        "a": "No. Query the order status and update your state; retrying the same cancel will keep failing."
      },
      {
        "q": "Can I cancel an order by client order ID on OKX?",
        "a": "Yes. The cancel endpoint accepts clOrdId instead of ordId, but the instId must still match the order."
      },
      {
        "q": "Why does cancel fail immediately after placing a market order?",
        "a": "Market orders often fill instantly, so by the time the cancel arrives there is no open order left."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-51001-instrument-not-found.html",
        "t": "OKX 51001 instrument not found",
        "d": "Wrong instId errors that also break cancels."
      },
      {
        "h": "/qa/crypto-exchops-binance-2013-no-such-order.html",
        "t": "Binance -2013 NO_SUCH_ORDER",
        "d": "The same cancel race error on Binance."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110001-order-not-exist.html",
        "t": "Bybit order not exist error",
        "d": "Comparable cancellation error on Bybit."
      }
    ]
  },
  {
    "slug": "crypto-exchops-okx-51001-instrument-not-found",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · OKX API",
    "question": "What does OKX 51001 instrument ID does not exist mean?",
    "shortQ": "OKX 51001 means the instId you sent is not a valid instrument on the endpoint or instrument type you called. OKX IDs are uppercase with hyphens: BTC-USDT for spot, BTC-USDT-SWAP for perpetual swaps, and options and futures have their own formats. The instrument may be delisted or listed on another instType. Fetch the instruments list for the matching instType and use the exact instId.",
    "title": "OKX 51001: Instrument ID Not Found (instId) | AutoCat",
    "desc": "OKX 51001 instrument ID does not exist means instId is wrong for that endpoint or instType. Use exact hyphenated uppercase IDs like BTC-USDT or BTC-USDT-SWAP and check listings.",
    "keywords": "OKX 51001, instrument ID does not exist okx, okx instId format, BTC-USDT-SWAP instId, okx instrument not found",
    "lede": "OKX uses instId strings to identify tradable markets, and they depend on the instrument type. A spot pair looks like BTC-USDT, a USDT-margined perpetual swap looks like BTC-USDT-SWAP, coin-margined swaps and futures include expiry or settlement suffixes, and options use a longer structured ID. Sending the wrong format or an instrument from another instType returns error 51001.",
    "short": [
      {
        "b": "instId not recognized.",
        "t": "The ID format, instrument type or listing does not match a tradable instrument."
      },
      {
        "b": "Check format and case.",
        "t": "Use uppercase hyphenated IDs and the right suffix for swaps, futures or options."
      },
      {
        "b": "Confirm with instruments API.",
        "t": "Query the public instruments endpoint with the correct instType."
      }
    ],
    "blocks": [
      {
        "h": "Example instrument IDs",
        "p": [
          "Spot uses base-quote, swaps add -SWAP, futures have delivery dates like -250328, and options include strike and expiry parts. Margin trading uses the same instId as spot. If you call an order endpoint for SWAP with a spot instId, or vice versa, OKX cannot find the instrument."
        ],
        "table": {
          "head": [
            "instType",
            "Example instId"
          ],
          "rows": [
            [
              "SPOT",
              "BTC-USDT"
            ],
            [
              "MARGIN",
              "BTC-USDT (same as spot)"
            ],
            [
              "SWAP",
              "BTC-USDT-SWAP or BTC-USD-SWAP"
            ],
            [
              "FUTURES",
              "BTC-USDT-250328 style delivery contract"
            ],
            [
              "OPTION",
              "Structured ID with expiry and strike"
            ]
          ]
        },
        "code": {
          "lines": [
            "GET /api/v5/public/instruments?instType=SWAP&instId=BTC-USDT-SWAP",
            "// or list all: GET /api/v5/public/instruments?instType=SPOT",
            "// confirm instId exists and its state is live before ordering"
          ]
        }
      },
      {
        "h": "Other causes",
        "p": [
          "The instrument was delisted or is in pre-open, suspend or settlement state. The symbol exists only on another OKX product, such as a crypto margin pair versus a swaps market. Lowercase letters or an underscore instead of hyphen, such as BTC_USDT, are invalid. On OKX demo trading, the listed instruments are generally the same but check the environment."
        ]
      },
      {
        "h": "Handling in applications",
        "p": [
          "Cache the instruments list per instType from the public endpoint and validate instId before placing orders. Map symbols from other exchanges explicitly to OKX instId, because ticker conventions differ. When 51001 occurs, log the instType and instId sent to spot format mistakes quickly."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does OKX 51001 mean?",
        "a": "The instrument ID does not exist for the endpoint or instrument type you used, or the ID format is wrong."
      },
      {
        "q": "What is the OKX instId for a Bitcoin perpetual swap?",
        "a": "BTC-USDT-SWAP for the USDT-margined perpetual, or BTC-USD-SWAP for the coin-margined version."
      },
      {
        "q": "Are OKX instIds case-sensitive?",
        "a": "Yes. OKX instIds are uppercase with hyphens, such as BTC-USDT."
      },
      {
        "q": "How do I list valid OKX instruments?",
        "a": "Call the public instruments endpoint with the instType you need and read the returned instId values."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-51020-min-order-size.html",
        "t": "OKX 51020 minimum order size",
        "d": "Instrument-specific size rules you read from the same instruments endpoint."
      },
      {
        "h": "/qa/crypto-exchops-okx-51010-account-mode-unsupported.html",
        "t": "OKX 51010 account mode",
        "d": "Account mode restrictions that can block an otherwise valid instrument."
      },
      {
        "h": "/qa/crypto-exchops-binance-1121-invalid-symbol.html",
        "t": "Binance -1121 invalid symbol",
        "d": "The Binance equivalent of a symbol not found on that market."
      }
    ]
  },
  {
    "slug": "crypto-exchops-okx-51010-account-mode-unsupported",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · OKX API",
    "question": "Why does OKX return 51010 account mode does not support this operation?",
    "shortQ": "OKX 51010 means your account mode does not allow the operation: for example an order type, instrument or endpoint is not available in single-currency margin, multi-currency margin, portfolio margin or long/short mode. Check the account configuration endpoint for your accountMode, and either use an operation supported by that mode or change the account mode in OKX settings after closing positions and orders.",
    "title": "OKX 51010: Account Mode Not Supported | AutoCat",
    "desc": "OKX 51010 means your account mode (single-currency, multi-currency, portfolio margin or long/short) does not support the action. Check accountMode and switch carefully.",
    "keywords": "OKX 51010, account mode does not support this operation, okx account mode error, okx portfolio margin vs single currency, okx long short mode",
    "lede": "OKX accounts operate in different modes that change margin and position rules. Spot and derivatives behavior differs between single-currency margin, multi-currency margin, portfolio margin and long/short position mode. Some endpoints, order types or instruments are only allowed in certain modes. Error 51010 signals that mismatch rather than a parameter or balance problem.",
    "short": [
      {
        "b": "Account mode blocks the operation.",
        "t": "The action is not allowed under your current margin or position mode."
      },
      {
        "b": "Check accountMode.",
        "t": "GET /api/v5/account/config returns the current account mode and settings."
      },
      {
        "b": "Switch mode carefully.",
        "t": "Changing mode usually requires no open positions or orders, and changes how existing balances are used."
      }
    ],
    "blocks": [
      {
        "h": "Account modes and what they affect",
        "p": [
          "Single-currency margin uses one currency as margin per position and is common for basic futures trading. Multi-currency margin uses cross-currency collateral. Portfolio margin applies risk-based margin across a portfolio. Long/short mode separates long and short positions for the same instrument in derivatives, affecting positionSide values. Spot trading with margin can depend on mode as well."
        ],
        "table": {
          "head": [
            "Mode",
            "Characteristics"
          ],
          "rows": [
            [
              "Single-currency margin",
              "Each position margined in its own currency"
            ],
            [
              "Multi-currency margin",
              "Shared collateral across currencies"
            ],
            [
              "Portfolio margin",
              "Risk-based portfolio margin with different borrowing rules"
            ],
            [
              "Long/short mode",
              "Separate long and short positions; affects position side"
            ],
            [
              "Spot mode / cash",
              "No margin, spot orders only"
            ]
          ]
        }
      },
      {
        "h": "Why the operation fails",
        "p": [
          "Placing a derivatives order with positionSide in a mode that does not use it, using an order type or instrument unsupported in the current mode, or calling margin endpoints in a spot-only mode. Certain strategies like basis trading or options with portfolio margin require specific modes. The account config endpoint shows your mode so you can verify before building orders."
        ],
        "code": {
          "lines": [
            "GET /api/v5/account/config",
            "// check fields like acctLv, posMode, autoLoan, accountMode",
            "// adjust order params (positionSide, margin mode) to match"
          ]
        }
      },
      {
        "h": "Changing modes safely",
        "p": [
          "Changing account mode generally requires closing positions and canceling orders and may be restricted when balances are in use. In automated systems, changing mode in code is risky; instead configure the account mode manually and validate it at startup, failing fast if it differs from expectations. Keep a single account mode per bot environment."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does OKX 51010 mean?",
        "a": "Your account mode does not support the requested operation, order type or instrument."
      },
      {
        "q": "How do I check my OKX account mode?",
        "a": "Call the authenticated account config endpoint; it returns fields describing your account level and position mode."
      },
      {
        "q": "Can I switch account mode with open positions?",
        "a": "Usually no. Close positions and cancel open orders first; some modes also have balance or eligibility requirements."
      },
      {
        "q": "Why does an order work in one OKX account but not another?",
        "a": "The accounts may use different modes such as single-currency versus portfolio margin, or different position modes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-51001-instrument-not-found.html",
        "t": "OKX 51001 instrument not found",
        "d": "Wrong instId errors distinct from account mode restrictions."
      },
      {
        "h": "/qa/crypto-exchops-okx-51008-insufficient-balance.html",
        "t": "OKX 51008 insufficient balance",
        "d": "Balance errors that depend on margin mode."
      },
      {
        "h": "/qa/crypto-exchops-okx-51020-min-order-size.html",
        "t": "OKX 51020 minimum order size",
        "d": "Instrument size rules that apply within the account mode."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bybit-10001-request-param-error",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Bybit API",
    "question": "How do I debug Bybit V5 retCode 10001 request parameter error?",
    "shortQ": "Bybit V5 retCode 10001 means one or more request parameters are missing, malformed or invalid for that endpoint. Check the required fields and exact casing per category (spot, linear, inverse, option), send parameters as JSON body for POST or query for GET, and read the retMsg which often names the field. Common issues are wrong side or orderType case and numeric fields sent as numbers instead of strings.",
    "title": "Bybit 10001: Request Parameter Error | AutoCat",
    "desc": "Bybit V5 10001 request parameter error means a required field is missing or invalid for the endpoint and category. Check field names, casing, JSON body and retMsg details.",
    "keywords": "Bybit 10001, request parameter error bybit, Bybit V5 params error, bybit api order params, bybit retCode 10001 fix",
    "lede": "Bybit V5 returns retCode 10001 when parameter validation fails before the request reaches business logic. The retMsg usually includes details like params error: missing required parameter or a field name. Bybit has separate categories for spot, linear, inverse and option, and field requirements differ: symbol, side, orderType, qty, price and timeInForce have specific casing and conditional rules.",
    "short": [
      {
        "b": "Parameter validation failed.",
        "t": "A field is missing, has the wrong name, case or format for that endpoint and category."
      },
      {
        "b": "Read retMsg.",
        "t": "It often names the offending field or requirement."
      },
      {
        "b": "Match endpoint and category.",
        "t": "Spot and derivatives endpoints take different parameters and values."
      }
    ],
    "blocks": [
      {
        "h": "Fields that commonly fail",
        "p": [
          "For V5 order placement, category, symbol, side, orderType and qty are required; limit orders need price and timeInForce. Values use Bybit's capitalization: Buy or Sell, Market or Limit, GTC or IOC. Numeric fields are sent as strings in JSON body. Missing category or using a spot symbol on a linear endpoint triggers 10001 or a symbol error. Timestamps must be in milliseconds."
        ],
        "table": {
          "head": [
            "Field",
            "Bybit V5 format"
          ],
          "rows": [
            [
              "category",
              "spot, linear, inverse, option"
            ],
            [
              "side",
              "Buy or Sell"
            ],
            [
              "orderType",
              "Market or Limit"
            ],
            [
              "qty",
              "String number in base coin or contracts depending on category"
            ],
            [
              "timeInForce",
              "GTC, IOC, FOK, PostOnly where supported"
            ],
            [
              "price",
              "String, required for Limit orders"
            ]
          ]
        },
        "code": {
          "lines": [
            "const body = {",
            "  category: \"linear\", symbol: \"BTCUSDT\", side: \"Buy\", orderType: \"Limit\",",
            "  qty: \"0.001\", price: \"50000\", timeInForce: \"GTC\"",
            "};",
            "// send as JSON body with Content-Type application/json and sign the raw body string"
          ]
        }
      },
      {
        "h": "Debugging approach",
        "p": [
          "Log the exact JSON body and compare it field by field with the V5 docs for that endpoint. Check for JavaScript undefined values dropped by JSON.stringify or numbers serialized in scientific notation. For spot orders, qty semantics depend on order type and market unit settings, such as market unit base or quote. Use the Bybit demo environment to test parameter changes before live."
        ]
      },
      {
        "h": "Related error codes",
        "p": [
          "10002, 10003 and 10004 are timestamp, API key and signature errors, not parameter errors. 110001 and similar codes happen after parameters pass and refer to order state. If retMsg mentions an instrument or qty rule, check instrument info for the symbol to tune precision and minimums."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Bybit 10001 mean?",
        "a": "Request parameter error: a parameter is missing, malformed or invalid for the endpoint and category you called."
      },
      {
        "q": "How do I find which parameter is wrong?",
        "a": "Read the retMsg field, then compare your request body with the V5 documentation for that endpoint and category."
      },
      {
        "q": "Is side case-sensitive on Bybit?",
        "a": "Yes. Bybit V5 expects Buy or Sell with capital first letter, and orderType Market or Limit."
      },
      {
        "q": "Why does JSON.stringify drop my field?",
        "a": "Fields with undefined values are omitted; ensure all required fields are set before stringifying and signing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-10002-time-window.html",
        "t": "Bybit 10002 time window",
        "d": "Timestamp and recvWindow errors distinct from parameter errors."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10003-10004-apikey-sign.html",
        "t": "Bybit 10003 and 10004 key and signature",
        "d": "Authentication errors that happen after parameter checks."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110043-leverage-not-modified.html",
        "t": "Bybit leverage not modified",
        "d": "A business error on the leverage endpoint."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bybit-10002-time-window",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Bybit API",
    "question": "Why does Bybit return 10002 request time exceeds recvWindow?",
    "shortQ": "Bybit 10002 means the request timestamp is outside the server's accepted time window: your timestamp is too far from Bybit server time for the recvWindow you sent. The header X-BAPI-TIMESTAMP must be in milliseconds and close to server time, and X-BAPI-RECV-WINDOW controls tolerance in milliseconds, defaulting to 5000. Sync your server clock and send a fresh timestamp per request.",
    "title": "Bybit 10002: Request Time Exceeds recvWindow | AutoCat",
    "desc": "Bybit 10002 means timestamp is outside recvWindow. Send X-BAPI-TIMESTAMP in milliseconds, sync the clock with NTP or Bybit server time and set a reasonable recvWindow.",
    "keywords": "Bybit 10002, recvWindow bybit, request time exceeds recvWindow, X-BAPI-TIMESTAMP, bybit timestamp error, bybit time sync",
    "lede": "Bybit V5 checks X-BAPI-TIMESTAMP against server time, allowing a window controlled by X-BAPI-RECV-WINDOW. If the difference exceeds the window, retCode 10002 is returned. Typical causes are seconds instead of milliseconds, a drifting server clock, a stale timestamp computed before a long queued request, or a recvWindow too small for network latency.",
    "short": [
      {
        "b": "Timestamp outside recvWindow.",
        "t": "The difference between your timestamp and Bybit server time exceeds the allowed window."
      },
      {
        "b": "Use milliseconds.",
        "t": "X-BAPI-TIMESTAMP and the signed timestamp must be in ms, not seconds."
      },
      {
        "b": "Sync time and use larger window.",
        "t": "Enable NTP, fetch Bybit server time and set recvWindow around 5000 to 10000 ms."
      }
    ],
    "blocks": [
      {
        "h": "Correct headers and signature",
        "p": [
          "Bybit V5 private requests use X-BAPI-API-KEY, X-BAPI-TIMESTAMP, X-BAPI-RECV-WINDOW and X-BAPI-SIGN headers. The signature includes timestamp, apiKey, recvWindow and the request parameters, so changing the timestamp means regenerating the signature. For GET requests, the parameters go in the query string; for POST, in the JSON body."
        ],
        "code": {
          "lines": [
            "const ts = Date.now().toString(); // milliseconds",
            "const recvWindow = \"10000\";",
            "const signStr = ts + apiKey + recvWindow + bodyString;",
            "const sign = crypto.createHmac(\"sha256\", secret).update(signStr).digest(\"hex\");",
            "// headers: X-BAPI-API-KEY, X-BAPI-TIMESTAMP, X-BAPI-RECV-WINDOW, X-BAPI-SIGN"
          ]
        }
      },
      {
        "h": "Fixing clock drift",
        "p": [
          "On Linux enable systemd-timesyncd or chrony and check with timedatectl. In containers, the host clock matters; after pause and resume, sync again. Bybit provides a public server time endpoint that returns time in milliseconds; compare with your local time and adjust an offset if NTP is unavailable, refreshing the offset periodically."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Timestamp in seconds",
              "Multiply by 1000 or use Date.now()"
            ],
            [
              "Clock drift",
              "Enable NTP or sync with server time"
            ],
            [
              "Timestamp computed early",
              "Compute timestamp right before sending"
            ],
            [
              "recvWindow too small",
              "Use 5000 to 10000 ms for normal latency"
            ],
            [
              "Signature changes after timestamp update",
              "Regenerate signature with the same timestamp"
            ]
          ]
        }
      },
      {
        "h": "Design considerations",
        "p": [
          "A large recvWindow weakens replay protection slightly, so keep it reasonable rather than setting huge values. Retry on 10002 with a fresh timestamp and signature, not the same request. High-latency regions should measure round trip time and choose recvWindow accordingly."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Bybit 10002 mean?",
        "a": "The request timestamp is outside the allowed recvWindow relative to Bybit server time."
      },
      {
        "q": "What is the unit of X-BAPI-TIMESTAMP on Bybit?",
        "a": "X-BAPI-TIMESTAMP must be Unix time in milliseconds, not seconds; Bybit compares it to server time within recvWindow."
      },
      {
        "q": "What is Bybit's default recvWindow?",
        "a": "5000 milliseconds; you can set X-BAPI-RECV-WINDOW up to the documented maximum."
      },
      {
        "q": "Why does 10002 happen only sometimes?",
        "a": "Clock drift, network latency or a timestamp computed too early can push the difference over the window intermittently."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-10003-10004-apikey-sign.html",
        "t": "Bybit 10003 and 10004 errors",
        "d": "API key and signature errors that also include the timestamp in signing."
      },
      {
        "h": "/qa/crypto-exchops-okx-50102-timestamp-expired.html",
        "t": "OKX 50102 timestamp expired",
        "d": "The equivalent timestamp window error on OKX."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10001-request-param-error.html",
        "t": "Bybit 10001 parameter error",
        "d": "Parameter validation errors separate from time checks."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bybit-10003-10004-apikey-sign",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Bybit API",
    "question": "What do Bybit codes 10003 and 10004 mean for an API key or signature?",
    "shortQ": "Bybit 10003 means the API key is invalid: not found, deleted, for the wrong environment or account type. 10004 means the signature is invalid: the HMAC SHA256 hex signature does not match the string Bybit builds from timestamp, api key, recvWindow and parameters. Check the key and secret, sign the exact raw body or query string, and ensure headers and signed values match.",
    "title": "Bybit 10003/10004: API Key and Signature Errors | AutoCat",
    "desc": "Bybit 10003 is an invalid API key; 10004 is an invalid signature. Verify key and secret, sign timestamp + apiKey + recvWindow + params with HMAC SHA256 hex and match the sent body exactly.",
    "keywords": "Bybit 10003, Bybit 10004, invalid api key bybit, bybit signature error, X-BAPI-SIGN hmac sha256, bybit api authentication error",
    "lede": "Bybit V5 private endpoints authenticate each request with an API key and an HMAC SHA256 signature. RetCode 10003 invalid api_key means the key itself was not accepted, while 10004 invalid sign means Bybit computed a different signature from the one in X-BAPI-SIGN. Signature mismatches are usually about the exact string that was signed versus the parameters or body actually sent.",
    "short": [
      {
        "b": "10003: API key is not valid.",
        "t": "The key may be wrong, deleted, from another account type or a different regional entity."
      },
      {
        "b": "10004: signature mismatch.",
        "t": "The signed string differs from what Bybit builds for the request."
      },
      {
        "b": "Sign exact sent values.",
        "t": "HMAC SHA256 hex of timestamp + apiKey + recvWindow + (query string or JSON body)."
      }
    ],
    "blocks": [
      {
        "h": "Building the Bybit V5 signature",
        "p": [
          "For GET requests, the parameter part is the URL query string exactly as sent. For POST requests, it is the raw JSON body string. The signing string is timestamp plus apiKey plus recvWindow plus that parameter string. Use HMAC SHA256 with the secret key and output lowercase hex. Headers X-BAPI-TIMESTAMP, X-BAPI-RECV-WINDOW and X-BAPI-API-KEY must equal the values used in signing."
        ],
        "code": {
          "lines": [
            "const payload = method === \"GET\" ? queryString : bodyString;",
            "const signStr = timestamp + apiKey + recvWindow + payload;",
            "const signature = crypto.createHmac(\"sha256\", apiSecret).update(signStr).digest(\"hex\");",
            "headers[\"X-BAPI-SIGN\"] = signature;"
          ]
        }
      },
      {
        "h": "Common 10004 causes",
        "p": [
          "Signing a JSON.stringify result with different spacing or key order than the body actually sent. Re-serializing the body after signing. For GET requests, signing parameters in a different order or encoded differently than the query string. Using uppercase hex instead of lowercase, or base64 instead of hex. Putting the secret in the API key field or swapping headers. Or missing recvWindow in the signature while sending a different default header."
        ],
        "table": {
          "head": [
            "Error",
            "Common cause"
          ],
          "rows": [
            [
              "10003",
              "Wrong API key, deleted key, or key from wrong environment"
            ],
            [
              "10004",
              "Body re-stringified after signing, wrong hex case, swapped secret/key"
            ],
            [
              "10004",
              "Query string mismatch or parameter order difference on GET"
            ],
            [
              "10004",
              "recvWindow value in signature differs from header"
            ],
            [
              "10004",
              "Using a different account's secret for this key"
            ]
          ]
        }
      },
      {
        "h": "Checking keys and environment",
        "p": [
          "Bybit has separate keys for mainnet and testnet and for different account types or sub-accounts. A read-only key still authenticates but fails permissions later with another code. If you rotated keys, ensure the config on all servers is updated together and note that old keys stop working immediately when deleted."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Bybit 10003 mean?",
        "a": "Invalid API key: the key is not recognized, was deleted or belongs to a different environment or account."
      },
      {
        "q": "What does Bybit 10004 mean?",
        "a": "Invalid signature: the HMAC SHA256 signature does not match what Bybit computed for the request."
      },
      {
        "q": "How is the Bybit V5 signature built?",
        "a": "HMAC SHA256 hex of timestamp + apiKey + recvWindow + parameter string (query string for GET, raw JSON body for POST)."
      },
      {
        "q": "Why does my signature fail only on POST requests?",
        "a": "The body string signed likely differs from the body sent, such as different JSON spacing or re-serialization after signing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-10002-time-window.html",
        "t": "Bybit 10002 time window",
        "d": "Timestamp errors that also require regenerating the signature."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10005-10010-permission-ip.html",
        "t": "Bybit 10005 and 10010 errors",
        "d": "Permission and IP checks after the key and signature pass."
      },
      {
        "h": "/qa/crypto-exchops-okx-50113-invalid-signature.html",
        "t": "OKX 50113 invalid signature",
        "d": "Signature errors on OKX for comparison."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bybit-10006-10018-rate-limit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Bybit API",
    "question": "What is the difference between Bybit rate limit codes 10006 and 10018?",
    "shortQ": "Bybit 10006 is an IP-based rate limit: too many visits from your IP address in the interval. Bybit 10018 is an account or UID-based rate limit tied to the API key or user. Both mean slow down: track the X-Bapi-Limit headers, respect Retry-After on HTTP 429, distribute traffic across keys or IPs where allowed and cache or stream market data.",
    "title": "Bybit 10006 vs 10018: UID vs IP Rate Limit | AutoCat",
    "desc": "Bybit 10006 is an IP rate limit (too many visits) while 10018 is a UID/API key rate limit. Monitor X-Bapi-Limit headers, back off and spread requests to avoid bans.",
    "keywords": "Bybit 10006, Bybit 10018, bybit too many visits, bybit rate limit error, X-Bapi-Limit, bybit api rate limit difference",
    "lede": "Bybit enforces rate limits at more than one level. 10006 covers IP-level abuse detection, and 10018 covers limits tied to your user or API key for the endpoint. A single script sharing an IP with other tools can hit the IP limit, while a single API key polling too fast hits the account-level limit. Both require throttling and backoff.",
    "short": [
      {
        "b": "10006: IP-level limit.",
        "t": "Too many requests from the same IP address in the time window."
      },
      {
        "b": "10018: UID/API key limit.",
        "t": "Rate limit for the account or key on that endpoint category."
      },
      {
        "b": "Throttle and monitor.",
        "t": "Read rate limit headers, use WebSocket data and back off on 429."
      }
    ],
    "blocks": [
      {
        "h": "Where each limit applies",
        "p": [
          "IP-based limits count requests from the source IP regardless of account and are common on public market data endpoints. UID-based limits count requests per authenticated account or API key and apply to order and account endpoints. Different endpoints have different limits; rate limit headers show the current limit, remaining and reset time so the client can pace itself."
        ],
        "table": {
          "head": [
            "Code",
            "Scope",
            "Typical trigger"
          ],
          "rows": [
            [
              "10006",
              "IP address",
              "High request volume from one IP, shared proxy or many bots on one host"
            ],
            [
              "10018",
              "UID / API key",
              "Polling account or order endpoints faster than the limit"
            ],
            [
              "HTTP 429",
              "Rate limit response",
              "Exceeded endpoint limits; respect Retry-After"
            ],
            [
              "HTTP 403 / ban",
              "Repeated violations",
              "Persistent abuse can extend blocks"
            ]
          ]
        },
        "code": {
          "lines": [
            "const res = await fetch(url, { headers });",
            "console.log(res.headers.get(\"x-bapi-limit\"), res.headers.get(\"x-bapi-limit-status\"), res.headers.get(\"x-bapi-limit-reset-timestamp\"));",
            "if (res.status === 429) await sleep(Number(res.headers.get(\"retry-after\") ?? 1) * 1000);"
          ]
        }
      },
      {
        "h": "Reducing API load",
        "p": [
          "Use WebSocket public streams for price and order book and private streams for order and position updates instead of polling. Batch where endpoints allow multiple symbols. Cache instrument info and account settings. For high-frequency bots, request limits or rate limit upgrades from Bybit account managers may be available depending on volume."
        ]
      },
      {
        "h": "Handling backoff correctly",
        "p": [
          "Implement exponential backoff with jitter on 10006 and 10018, stop outbound requests while in a cool-down and alert if limit usage stays near the ceiling. Never spin retry loops; repeated violations can lead to longer blocks. Distribute non-trading read traffic across dedicated IPs if your infrastructure permits, while keeping trading keys bound to stable IPs."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Bybit 10006 mean?",
        "a": "Too many visits: an IP-based rate limit triggered by high request volume from your IP address."
      },
      {
        "q": "What does Bybit 10018 mean?",
        "a": "A rate limit tied to your UID or API key for the endpoint you called."
      },
      {
        "q": "How do I know how much of my Bybit rate limit is left?",
        "a": "Check X-Bapi-Limit, X-Bapi-Limit-Status and X-Bapi-Limit-Reset-Timestamp response headers."
      },
      {
        "q": "Can I avoid rate limits by using more API keys?",
        "a": "IP limits still apply from one IP; distribute infrastructure within Bybit's rules and rely on WebSocket streams and caching to cut usage."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1003-too-many-requests.html",
        "t": "Binance -1003 rate limits",
        "d": "Request weight limits on Binance for comparison."
      },
      {
        "h": "/qa/crypto-exchops-upbit-rate-limit-group.html",
        "t": "Upbit rate limit groups",
        "d": "Rate limit groups on a Korean exchange API."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10005-10010-permission-ip.html",
        "t": "Bybit 10005 and 10010",
        "d": "Permission and IP binding errors rather than rate limits."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bybit-10005-10010-permission-ip",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Bybit API",
    "question": "Why does Bybit return 10005 or 10010 despite a valid API key?",
    "shortQ": "Bybit 10005 means the API key permissions do not allow this endpoint, such as missing read, trade or transfer permission or wrong account type. 10010 means the request IP is not in the API key's bound IP list. Your key authenticated, but authorization or IP binding failed. Edit the API key's permissions and IP binding in Bybit API management and use stable outbound IPs.",
    "title": "Bybit 10005/10010: Permission and IP Binding | AutoCat",
    "desc": "Bybit 10005 means API key permission denied and 10010 means IP not in the key's bound list. Update key permissions and bind your static outbound IP in Bybit settings.",
    "keywords": "Bybit 10005, Bybit 10010, bybit api key permission denied, bybit unmatched IP, bybit ip not in whitelist, bybit api key ip binding",
    "lede": "Bybit V5 API keys can be limited by permission scopes and by IP binding. After validating the key and signature, Bybit checks whether the key has permission for the endpoint and whether the request's IP is allowed. RetCode 10005 is a permission failure and 10010 is an IP not bound to the key. Both are configuration issues that you fix in API key management.",
    "short": [
      {
        "b": "10005: permission denied.",
        "t": "The key lacks the permission or account scope required for the endpoint."
      },
      {
        "b": "10010: IP not bound.",
        "t": "The request came from an IP outside the key's allowed IP list."
      },
      {
        "b": "Fix key settings.",
        "t": "Edit permissions and bind the server's static outbound IP in Bybit API management."
      }
    ],
    "blocks": [
      {
        "h": "Permissions and account types",
        "p": [
          "Bybit API keys can be granted contracts, spot, options or transfer permissions depending on the account. A read-only key can query account data but fails order placement with 10005. Withdraw or transfer permissions may be separately controlled and need to be enabled for internal transfers. Unified Trading Account keys may differ from classic account keys in available scopes."
        ],
        "table": {
          "head": [
            "Code",
            "Meaning",
            "Fix"
          ],
          "rows": [
            [
              "10005",
              "Permission denied for endpoint",
              "Enable required permission on the key"
            ],
            [
              "10010",
              "IP address not in binding list",
              "Add the server's outbound IP to the key's IP list"
            ],
            [
              "10003",
              "Invalid API key",
              "Check key and environment"
            ],
            [
              "10004",
              "Invalid signature",
              "Check signing string"
            ]
          ]
        }
      },
      {
        "h": "Finding the outbound IP and binding it",
        "p": [
          "Run an IP echo lookup from the trading server to find its public egress IP. Add that IP in Bybit API key settings. Note that cloud instances without static IPs or NAT gateways change IPs on restart and autoscaling, causing 10010 to appear suddenly. Use a static IP or NAT gateway for production trading servers and update the binding before planned migrations."
        ],
        "code": {
          "lines": [
            "// on the trading server:",
            "const ip = await fetch(\"https://api.ipify.org\").then(r => r.text());",
            "console.log(ip);",
            "// add this IP under API key IP binding in Bybit settings"
          ]
        }
      },
      {
        "h": "Best practices",
        "p": [
          "Create dedicated keys per service with least privilege: read-only for monitoring, trade without transfer for bots. Bind IPs where possible and alert on 10005 and 10010 spikes, because they usually indicate a misconfigured deployment or changed egress IP. Rotate keys periodically and keep them out of logs and source control."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Bybit 10005 mean?",
        "a": "Permission denied: the API key is valid but lacks the permission required for the endpoint or account type."
      },
      {
        "q": "What does Bybit 10010 mean?",
        "a": "The request IP is not among the IP addresses bound to the API key."
      },
      {
        "q": "Why did 10010 start after a server restart?",
        "a": "The cloud instance received a new outbound public IP; bind a static IP or NAT gateway address."
      },
      {
        "q": "How do I fix 10005 for order placement?",
        "a": "Edit the API key in Bybit API management and enable the trading permission for the relevant product, then retry."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-10003-10004-apikey-sign.html",
        "t": "Bybit 10003 and 10004",
        "d": "Key and signature errors that fail before permission checks."
      },
      {
        "h": "/qa/crypto-exchops-okx-50110-ip-not-in-whitelist.html",
        "t": "OKX 50110 IP whitelist",
        "d": "The same IP whitelist concept on OKX."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10006-10018-rate-limit.html",
        "t": "Bybit rate limit codes",
        "d": "Rate limits distinct from permission and IP errors."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bybit-110001-order-not-exist",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Bybit API",
    "question": "Why does Bybit say 110001 order does not exist?",
    "shortQ": "Bybit 110001 means the order could not be found or was too late to modify or cancel: it already filled, was canceled, expired or was never placed. It can also come from using the wrong category, symbol, orderId or orderLinkId. Query the order or order history for that category and symbol, and treat 110001 as a race outcome in cancel logic.",
    "title": "Bybit 110001: Order Does Not Exist | AutoCat",
    "desc": "Bybit 110001 order does not exist means the order is not open or not found: it filled, canceled or the ID, category or symbol is wrong. Check order history and handle races.",
    "keywords": "Bybit 110001, order does not exist bybit, bybit order not exists or too late to cancel, bybit cancel error, bybit orderLinkId not found",
    "lede": "Canceling or amending an order on Bybit V5 requires category, symbol and either orderId or orderLinkId. If Bybit cannot match an open order, it returns retCode 110001 order not exists or too late to cancel. As with other exchanges, the typical cause is that the order already reached a terminal state before the request arrived.",
    "short": [
      {
        "b": "Order not found in open state.",
        "t": "It filled, was already canceled or expired before your request."
      },
      {
        "b": "Check identifiers.",
        "t": "Use the same category, symbol, orderId or orderLinkId from placement."
      },
      {
        "b": "Query order history.",
        "t": "Reconcile state from the order status or execution stream."
      }
    ],
    "blocks": [
      {
        "h": "Common causes",
        "p": [
          "Market orders or aggressive limit orders filled before the cancel arrived. A previous cancel or cancel-on-disconnect closed it. The client used the wrong category such as spot instead of linear, or a different symbol spelling. orderId and orderLinkId are different fields; passing one where the other is expected finds nothing. Or the order was rejected at placement."
        ],
        "table": {
          "head": [
            "Cause",
            "Verification"
          ],
          "rows": [
            [
              "Filled order",
              "Order history shows Filled"
            ],
            [
              "Already canceled",
              "Order history shows Cancelled"
            ],
            [
              "Wrong category or symbol",
              "Compare with placement request"
            ],
            [
              "Wrong ID field",
              "Use orderId or orderLinkId as documented"
            ],
            [
              "Placement rejected",
              "Check placement retCode"
            ]
          ]
        },
        "code": {
          "lines": [
            "// query open order or history:",
            "GET /v5/order/realtime?category=linear&symbol=BTCUSDT&orderLinkId=myOrder123",
            "// if not open, check history: GET /v5/order/history",
            "// or rely on private WebSocket order stream to track terminal states"
          ]
        }
      },
      {
        "h": "Cancel and amend race handling",
        "p": [
          "Treat 110001 as an expected result when canceling orders that may be filling, then fetch the order state and update your records. Use your own orderLinkId for idempotent lookups even if the placement response was lost. For amend operations, the same code means the order is not open anymore, so amend logic should fall back to placing a new order if intended."
        ]
      },
      {
        "h": "Preventing false 110001",
        "p": [
          "Store category, symbol and orderId/orderLinkId from the placement response and use them consistently. Refresh symbol info if Bybit renamed or restarted a contract. Keep order state updated from the private WebSocket stream so you do not send cancels for orders already in terminal states."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Bybit 110001 mean?",
        "a": "The order does not exist or it is too late to cancel or amend because it already reached a terminal state."
      },
      {
        "q": "Is Bybit 110001 safe to ignore?",
        "a": "When canceling in a race with fills, yes after verifying the final order state; otherwise it signals an ID or symbol mismatch."
      },
      {
        "q": "Why does cancel fail right after placing?",
        "a": "The order may have filled immediately or been rejected; check its status in realtime orders or history."
      },
      {
        "q": "Can I query an order by my own link ID?",
        "a": "Yes. Bybit V5 accepts orderLinkId in the realtime order query, cancel and amend endpoints."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-110043-leverage-not-modified.html",
        "t": "Bybit 110043 leverage not modified",
        "d": "Another Bybit business retCode on account settings."
      },
      {
        "h": "/qa/crypto-exchops-okx-51400-cancel-failed-not-exist.html",
        "t": "OKX 51400 cancel failed",
        "d": "The same order-not-found cancel error on OKX."
      },
      {
        "h": "/qa/crypto-exchops-binance-2013-no-such-order.html",
        "t": "Binance -2013 NO_SUCH_ORDER",
        "d": "Cancel races on Binance."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bybit-110007-110012-insufficient-balance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Bybit API",
    "question": "What is the difference between Bybit 110007, 110012 and 170131?",
    "shortQ": "These are Bybit balance-related retCodes raised in different trading contexts rather than one generic error: 110007 for insufficient balance when placing derivatives or spot orders, 110012 for insufficient available margin or balance on the relevant product, and 170131 for insufficient user balance on order placement in spot and unified trading. Check the account type and available balance, fees and frozen funds for the specific endpoint.",
    "title": "Bybit 110007, 110012, 170131: Balance Errors | AutoCat",
    "desc": "Bybit 110007, 110012 and 170131 are insufficient balance errors across derivatives, margin and spot contexts. Check available balance, margin, frozen funds and fees for the endpoint used.",
    "keywords": "Bybit 110007, Bybit 110012, Bybit 170131, insufficient balance bybit, bybit unified trading insufficient balance, bybit order balance error",
    "lede": "Bybit V5 returns different retCodes for insufficient funds depending on the product and endpoint: derivatives margin checks, unified trading checks and spot checks can surface codes such as 110007, 110012 and 170131. They all mean the account does not have enough available funds for that specific operation, so the fix starts with identifying which account or product's available balance the endpoint uses.",
    "short": [
      {
        "b": "All are insufficient balance variants.",
        "t": "They appear on different order or account contexts, not one single product."
      },
      {
        "b": "Check the specific available balance.",
        "t": "Spot, derivatives margin and Unified Trading have separate available balances."
      },
      {
        "b": "Account for frozen funds and fees.",
        "t": "Open orders and fees reduce what you can spend."
      }
    ],
    "blocks": [
      {
        "h": "Where each code shows up",
        "p": [
          "In derivatives, order placement checks available margin including impact of open positions and orders, returning an insufficient balance code when margin is short. In spot and unified accounts, orders check the coin balance or collateral value and can return 170131 when the available balance cannot cover the order plus fees. 110007 and 110012 appear around account and order operations that fail balance validation. Always read the retMsg and the endpoint you called."
        ],
        "table": {
          "head": [
            "Code",
            "Context",
            "Fix"
          ],
          "rows": [
            [
              "110007",
              "Insufficient balance on order or account operation",
              "Check available balance for the product"
            ],
            [
              "110012",
              "Insufficient margin or balance in derivatives context",
              "Add margin, reduce size or close positions"
            ],
            [
              "170131",
              "Insufficient user balance when placing orders",
              "Check spot or unified available balance and fees"
            ]
          ]
        },
        "code": {
          "lines": [
            "// Bybit V5 unified wallet balance",
            "GET /v5/account/wallet-balance?accountType=UNIFIED&coin=USDT",
            "// check totalAvailableBalance, availableToWithdraw and coin available balances"
          ]
        }
      },
      {
        "h": "Why balance looks sufficient but is not",
        "p": [
          "Frozen funds in open orders, margin locked by positions, pending withdrawals or transfers between funding and trading accounts reduce available balance. Buying with one coin may require first converting or transferring collateral. Fees add a small additional requirement. Some products use converted collateral value under the unified account, so a coin with a haircut may be worth less than its nominal balance."
        ]
      },
      {
        "h": "Handling in bots",
        "p": [
          "Query the relevant wallet balance endpoint before placing orders and compute maximum order size from available balance minus fee buffer. On balance errors, refresh balance and positions, adjust quantity or cancel open orders, then retry once. Alert on repeated balance errors because they may signal a strategy sizing bug or a pending funding transfer."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Bybit 170131 mean?",
        "a": "Insufficient user balance: the available balance in the relevant account cannot cover the order amount and fees."
      },
      {
        "q": "What do 110007 and 110012 mean?",
        "a": "Insufficient balance or margin errors raised in derivatives or order contexts; the exact product depends on the endpoint called."
      },
      {
        "q": "Why does Bybit say insufficient balance while my wallet shows funds?",
        "a": "Funds may be frozen in orders, locked as margin, in a different account or reduced in value under unified collateral rules."
      },
      {
        "q": "How do I check available balance on Bybit V5?",
        "a": "Use the wallet-balance endpoint for your account type and look at available balances per coin and total available balance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-110017-reduce-only-zero.html",
        "t": "Bybit 110017 reduce-only truncated to zero",
        "d": "Order quantity errors when closing positions."
      },
      {
        "h": "/qa/crypto-exchops-okx-51008-insufficient-balance.html",
        "t": "OKX 51008 insufficient balance",
        "d": "A comparable balance error on OKX."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10001-request-param-error.html",
        "t": "Bybit 10001 parameter error",
        "d": "Parameter errors that can look similar to balance errors."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bybit-110017-reduce-only-zero",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Bybit API",
    "question": "Why does Bybit reject a reduce-only order with 110017?",
    "shortQ": "Bybit 110017 means the order quantity would be truncated to zero after applying the symbol's quantity step or minimum order size. It commonly happens with reduce-only orders whose remaining position is smaller than the lot size, or with a quantity below minOrderQty. Check the position size and instrument qtyStep, and use the close-by-market or close-position endpoint to close dust positions.",
    "title": "Bybit 110017: orderQty Truncated to Zero | AutoCat",
    "desc": "Bybit 110017 means order quantity becomes zero after lot size rounding, often on reduce-only orders for small positions. Check position size, qtyStep and use close position endpoint.",
    "keywords": "Bybit 110017, orderQty truncated to zero, bybit reduce only error, bybit close position dust, bybit qty step size zero",
    "lede": "Bybit rounds order quantity down to the instrument's quantity step. If the requested quantity is smaller than one step or the remaining reducible position after reduce-only logic is below the minimum, the rounded quantity becomes zero and Bybit returns 110017. It is common when closing small leftover positions or when the order quantity calculation does not match the instrument's lot size rules.",
    "short": [
      {
        "b": "Quantity rounds down to zero.",
        "t": "After applying qtyStep and reduce-only limits, the order size is zero."
      },
      {
        "b": "Dust positions cause it.",
        "t": "A remaining position smaller than the minimum order size cannot be closed with a normal order."
      },
      {
        "b": "Use close-position endpoints.",
        "t": "Bybit has endpoints to close a position by market that handle small sizes."
      }
    ],
    "blocks": [
      {
        "h": "Why the quantity becomes zero",
        "p": [
          "For reduce-only orders, the exchange caps quantity at the current position size and rounds to the symbol's lot size. If the position is 0.0003 BTC and qtyStep is 0.001, rounding gives 0. A normal order with qty below minOrderQty also fails similarly. Pending orders or partially filled orders can leave a remaining position smaller than one step."
        ],
        "table": {
          "head": [
            "Situation",
            "Fix"
          ],
          "rows": [
            [
              "Remaining position below lot size",
              "Use close-by-market or close-position endpoint"
            ],
            [
              "Qty below minOrderQty",
              "Increase qty to minimum or skip order"
            ],
            [
              "Wrong step rounding",
              "Read instrument qtyStep and round correctly"
            ],
            [
              "No position left",
              "Order is unnecessary; check position size"
            ],
            [
              "Reduce-only with qty larger than position",
              "Bybit truncates to position size; still zero if dust"
            ]
          ]
        },
        "code": {
          "lines": [
            "// check instrument lot size filter and position size",
            "GET /v5/market/instruments-info?category=linear&symbol=BTCUSDT",
            "// linear filters: lotSizeFilter.qtyStep, minOrderQty, minNotionalValue",
            "// close position by market: POST /v5/order/create with qty=\"0\"? Use close position endpoint per docs"
          ]
        }
      },
      {
        "h": "Closing dust positions",
        "p": [
          "Bybit provides position closing endpoints such as close-position by market for linear and inverse contracts, which handle small remaining quantities. Alternatively, market order with qty set to the exact position size may still be rounded; the close endpoint is designed for this case. Dust below the minimum may remain until the position is increased or the exchange's rules change."
        ]
      },
      {
        "h": "Preventing it in strategy code",
        "p": [
          "Track position sizes and open orders, and compute reduce-only quantity as the position size rounded down to qtyStep. If the rounded size is zero, call the close-position endpoint instead of send a zero-size order. Add a minimum-size check before placing orders to avoid error loops."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Bybit 110017 mean?",
        "a": "orderQty truncated to zero: after applying lot size and reduce-only rules, the order quantity would be zero."
      },
      {
        "q": "Why does closing my small position fail with 110017?",
        "a": "The remaining position is smaller than the instrument's minimum order step, so a standard reduce-only order rounds to zero."
      },
      {
        "q": "How do I close a dust position on Bybit?",
        "a": "Use Bybit's close position by market endpoint or increase the position above minimum size before closing with a regular order."
      },
      {
        "q": "Where do I find qtyStep on Bybit?",
        "a": "The market instruments-info endpoint returns lotSizeFilter with qtyStep and minOrderQty for the symbol and category."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-110007-110012-insufficient-balance.html",
        "t": "Bybit balance error codes",
        "d": "Insufficient balance and margin errors around order placement."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110043-leverage-not-modified.html",
        "t": "Bybit 110043 leverage not modified",
        "d": "Another Bybit retCode tied to position settings."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110001-order-not-exist.html",
        "t": "Bybit 110001 order not exist",
        "d": "Errors when an order is already filled or canceled."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bybit-110043-leverage-not-modified",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Bybit API",
    "question": "Why does Bybit return 110043 when setting leverage?",
    "shortQ": "Bybit 110043 leverage not modified means the leverage value you sent is already the current leverage for that symbol, so nothing changed and the API returns this retCode. It is effectively a no-op rather than a failure. Treat 110043 as success in your code, or read the current leverage first. If you wanted a different leverage but got 110043, check you sent the right symbol and value and that existing positions or margin mode allow the change.",
    "title": "Bybit 110043: Leverage Not Modified | AutoCat",
    "desc": "Bybit 110043 leverage not modified means the requested leverage equals the current one. Treat it as a no-op, verify symbol and value, and check position or risk limit blocks.",
    "keywords": "Bybit 110043, leverage not modified bybit, bybit set leverage error, bybit cross isolated leverage, bybit api leverage no change",
    "lede": "Setting leverage in Bybit V5 is idempotent in a subtle way: if the new leverage equals the existing leverage, the API returns retCode 110043 leverage not modified rather than OK. Bots that treat every non-zero retCode as fatal will log errors on every startup or rebalance even though the desired leverage is already in effect.",
    "short": [
      {
        "b": "Value is already the current leverage.",
        "t": "Bybit returns 110043 when the request would not change anything."
      },
      {
        "b": "Treat it as success.",
        "t": "Check for 110043 alongside retCode 0 when setting leverage."
      },
      {
        "b": "Verify symbol and mode.",
        "t": "Leverage is per symbol and can depend on margin mode and open positions."
      }
    ],
    "blocks": [
      {
        "h": "Understanding the response",
        "p": [
          "The set-leverage endpoint takes category, symbol, buyLeverage and sellLeverage, and optionally switch to cross or isolated margin. If both buy and sell leverage equal the current values, Bybit replies with 110043. The requested leverage is already active, so your position's margin requirement is as desired. Log it at info level and continue."
        ],
        "table": {
          "head": [
            "Situation",
            "Response"
          ],
          "rows": [
            [
              "New leverage differs from current",
              "retCode 0, leverage updated"
            ],
            [
              "Leverage equals current",
              "retCode 110043, no change"
            ],
            [
              "Leverage above max for symbol or risk limit",
              "Error about leverage or risk limit"
            ],
            [
              "Changing margin mode with open position",
              "Error about position or mode"
            ]
          ]
        },
        "code": {
          "lines": [
            "const res = await bybit.post(\"/v5/position/set-leverage\", { category: \"linear\", symbol, buyLeverage: \"10\", sellLeverage: \"10\" });",
            "if (res.retCode !== 0 && res.retCode !== 110043) throw new Error(res.retMsg);",
            "// 110043 means leverage already set to the requested value"
          ]
        }
      },
      {
        "h": "Why a change does not apply",
        "p": [
          "Leverage is tracked per symbol and margin mode. If you set leverage on a different symbol, or set cross leverage while the position is isolated, the request may not target what you expect. With open positions, changing leverage changes margin requirements and can be rejected if it would make margin insufficient. Risk limits also cap leverage; lowering risk limit can force lower leverage."
        ]
      },
      {
        "h": "Robust bot setup",
        "p": [
          "At startup, set leverage and accept both 0 and 110043 as success. Store the intended leverage per symbol and compare with get-position or leverage queries. When a real change fails, check open positions, margin mode and risk limit before retrying, and alert only on codes other than 110043."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Bybit 110043 mean?",
        "a": "Leverage not modified: the requested leverage is the same as the current leverage for that symbol and margin mode."
      },
      {
        "q": "Is 110043 an error I should handle?",
        "a": "It is a no-op response rather than a failure; treat it as success when setting leverage."
      },
      {
        "q": "Why didn't my leverage change when I got 110043?",
        "a": "It already equals the value you sent; check you targeted the right symbol and margin mode."
      },
      {
        "q": "Why can't I increase leverage with an open position?",
        "a": "Higher leverage may make margin insufficient or exceed the symbol's risk limit; reduce position or adjust risk limit first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-110020-110025-110045-limits.html",
        "t": "Bybit 110020, 110025 and 110045",
        "d": "Order, position mode and risk limit errors."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10001-request-param-error.html",
        "t": "Bybit 10001 parameter error",
        "d": "Malformed leverage request parameters."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110017-reduce-only-zero.html",
        "t": "Bybit 110017 quantity truncated",
        "d": "Another Bybit retCode often seen when adjusting positions."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bybit-110020-110025-110045-limits",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Bybit API",
    "question": "What do Bybit 110020, 110025 and 110045 mean?",
    "shortQ": "These Bybit V5 retCodes cover three different state changes: 110020 concerns an order that cannot be acted on in its current state, such as already finished or canceled; 110025 means position mode not modified because the requested mode is already active or unsupported for the symbol; 110045 means risk limit not modified because the requested risk limit already equals the current one. Check current state first and treat no-op codes as success.",
    "title": "Bybit 110020/110025/110045: Orders, Mode, Risk | AutoCat",
    "desc": "Bybit 110020 order state error, 110025 position mode not modified and 110045 risk limit not modified. Check current order state, position mode and risk limit before retrying.",
    "keywords": "Bybit 110020, Bybit 110025, Bybit 110045, position mode not modified bybit, risk limit not modified bybit, bybit retCode limits",
    "lede": "Bybit V5 returns specific retCodes when an update request does not change anything or conflicts with current state. 110020 appears for order operations on an order in a terminal or incompatible state. 110025 is the position-mode equivalent of leverage not modified. 110045 is risk limit not modified. They often appear in setup scripts that reapply settings on every start.",
    "short": [
      {
        "b": "110020: order state conflict.",
        "t": "The order cannot be amended or acted on because it is already finished, canceled or in a different state."
      },
      {
        "b": "110025: position mode unchanged.",
        "t": "Requested position mode equals the current one or is unsupported for that symbol."
      },
      {
        "b": "110045: risk limit unchanged.",
        "t": "Requested risk limit already equals the current value."
      }
    ],
    "blocks": [
      {
        "h": "What each code means in practice",
        "p": [
          "For order operations, 110020 means the order is no longer in a state that supports the request, for example trying to amend or cancel an order that just filled. For position mode, 110025 happens when you switch a symbol to the same mode it already uses, or when hedge mode is not available for that category or symbol. For risk limit, 110045 happens when the new limit id equals the current one."
        ],
        "table": {
          "head": [
            "Code",
            "Meaning",
            "Action"
          ],
          "rows": [
            [
              "110020",
              "Order cannot be modified or acted on in its current state",
              "Fetch order status, update local state"
            ],
            [
              "110025",
              "Position mode not modified",
              "Treat as success if desired mode already active"
            ],
            [
              "110045",
              "Risk limit not modified",
              "Treat as success if desired risk limit already set"
            ],
            [
              "110043",
              "Leverage not modified",
              "Treat as success if desired leverage already set"
            ]
          ]
        },
        "code": {
          "lines": [
            "// query current settings before changing:",
            "GET /v5/position/list?category=linear&symbol=BTCUSDT  // position and leverage, risk limits",
            "GET /v5/order/realtime?category=linear&symbol=BTCUSDT&orderId=...  // order state",
            "// accept 110025 and 110045 as success when the target state is already in effect"
          ]
        }
      },
      {
        "h": "Why setup scripts hit them",
        "p": [
          "Bots commonly call set-leverage, switch-position-mode and set-risk-limit at startup. If the account is already configured, Bybit returns these no-op retCodes. Scripts that fail on any non-zero code crash on restart. Handle 110043, 110025 and 110045 as success, and only alert on other codes such as symbol not found or permission errors."
        ]
      },
      {
        "h": "When a real problem is behind it",
        "p": [
          "If 110025 appears when you expected a mode change, confirm the symbol supports the requested mode and that no open position or order blocks the switch. If 110045 appears with a different legal risk limit in mind, check the risk limit id and symbol match. For 110020, inspect order history: the order may have filled and the amend request was too late."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Bybit 110020 mean?",
        "a": "An order operation failed because the order's current state does not allow it, such as already filled or canceled."
      },
      {
        "q": "What does Bybit 110025 mean?",
        "a": "Position mode not modified: the requested position mode is already active or is not supported for that symbol."
      },
      {
        "q": "What does Bybit 110045 mean?",
        "a": "Risk limit not modified: the requested risk limit id is already the current one."
      },
      {
        "q": "Should I retry on these codes?",
        "a": "No. For 110025 and 110045 treat them as success; for 110020 check the order's final state instead of retrying."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-110043-leverage-not-modified.html",
        "t": "Bybit 110043 leverage not modified",
        "d": "The leverage equivalent of the no-op retCodes."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110001-order-not-exist.html",
        "t": "Bybit 110001 order not exist",
        "d": "Order state errors when the order is already closed."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110017-reduce-only-zero.html",
        "t": "Bybit 110017 quantity truncated",
        "d": "Order size errors when closing positions."
      }
    ]
  },
  {
    "slug": "crypto-exchops-upbit-jwt-hs256-authorization",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Upbit API",
    "question": "How do I build the Upbit JWT Authorization header correctly?",
    "shortQ": "Upbit private endpoints use Authorization: Bearer followed by a JWT signed with HS256 using your secret key. The payload contains access_key, a unique nonce (UUID), and when the request has query parameters, query_hash (hex SHA512 of the query string) and query_hash_alg set to SHA512. Generate a new nonce per request, put query params in the URL, and send the raw query string hash without URL re-encoding differences.",
    "title": "Upbit API JWT: HS256, Nonce and Query Hash | AutoCat",
    "desc": "Upbit API authentication uses a Bearer JWT with HS256: access_key, unique nonce and query_hash SHA512 of query parameters. Build it correctly and avoid common signature errors.",
    "keywords": "Upbit JWT, Upbit Authorization Bearer, Upbit query_hash SHA512, Upbit API nonce, upbit jwt hs256 example",
    "lede": "Upbit's Exchange API uses JWT authentication for private calls. The JWT header specifies HS256 and the payload carries your access key, a nonce that must be unique per request, and a query hash when the request includes parameters. The token is passed as Authorization: Bearer TOKEN. Most authentication failures come from missing query_hash, non-matching query strings, reused nonces or wrong hashing.",
    "short": [
      {
        "b": "Bearer JWT with HS256.",
        "t": "Sign the token with your secret key and send Authorization: Bearer TOKEN."
      },
      {
        "b": "Payload fields.",
        "t": "access_key, unique UUID nonce, plus query_hash and query_hash_alg SHA512 when there are query parameters."
      },
      {
        "b": "New nonce every request.",
        "t": "Reusing a nonce or JWT causes authentication errors."
      }
    ],
    "blocks": [
      {
        "h": "Example token construction",
        "p": [
          "Build the query string exactly as you send it, for example market=KRW-BTC&state=wait. Compute SHA512 of that string and hex encode it for query_hash. Put access_key, nonce and query_hash in the payload, with query_hash_alg SHA512. Sign with HS256 using the secret key. POST bodies are generally not included in query_hash; only the query parameters part of the URL are hashed."
        ],
        "code": {
          "lines": [
            "const crypto = require(\"crypto\");",
            "const query = \"market=KRW-BTC&state=wait\";",
            "const queryHash = crypto.createHash(\"sha512\").update(query).digest(\"hex\");",
            "const payload = { access_key, nonce: crypto.randomUUID(), query_hash: queryHash, query_hash_alg: \"SHA512\" };",
            "const token = jwt.sign(payload, secretKey, { algorithm: \"HS256\" });",
            "// header: Authorization: Bearer <token>"
          ]
        }
      },
      {
        "h": "Common mistakes",
        "p": [
          "Omitting query_hash on requests with query parameters, or hashing the wrong query string (sorted, re-encoded or including the leading question mark). Sending parameters in a POST body while putting them in query_hash inconsistently. Reusing a JWT across calls; each request should have its own nonce and token. Using the wrong secret key or pasting extra whitespace. Using a token from another account environment."
        ],
        "table": {
          "head": [
            "Mistake",
            "Fix"
          ],
          "rows": [
            [
              "Missing query_hash",
              "Include SHA512 hex of the exact query string"
            ],
            [
              "Wrong query_hash_alg",
              "Set to SHA512"
            ],
            [
              "Reused nonce or token",
              "Generate UUID nonce per request"
            ],
            [
              "Hash mismatch from encoding",
              "Build query string once and use it in both URL and hash"
            ],
            [
              "Wrong key or spaces",
              "Trim secret key and use the correct account key"
            ]
          ]
        }
      },
      {
        "h": "Testing",
        "p": [
          "Start with a read-only endpoint like account balances or open orders to verify authentication before placing orders. Log whether a request had query parameters and the exact path, but never log the secret. Use a maintained JWT library instead of hand-building base64url parts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Upbit API authentication work?",
        "a": "Private requests carry Authorization: Bearer JWT signed HS256 with your secret key, containing access_key, nonce and query_hash for query parameters."
      },
      {
        "q": "What is query_hash on Upbit?",
        "a": "The hex SHA512 hash of the URL query string, included with query_hash_alg SHA512 when the request has query parameters."
      },
      {
        "q": "Why does Upbit reject my JWT as invalid?",
        "a": "Common causes are missing or wrong query_hash, reused nonce, wrong signing algorithm or a wrong secret key."
      },
      {
        "q": "Does the POST body go into query_hash?",
        "a": "Upbit hashes the query parameters in the URL, not the JSON body; ensure query parameters and their hash match exactly."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-upbit-api-invalid-parameter.html",
        "t": "Upbit invalid_parameter",
        "d": "Parameter errors after authentication succeeds."
      },
      {
        "h": "/qa/crypto-exchops-upbit-rate-limit-group.html",
        "t": "Upbit API rate limits",
        "d": "429 handling and rate limit groups."
      },
      {
        "h": "/qa/crypto-exchops-bithumb-api-jwt-v2-migrate.html",
        "t": "Bithumb API v2 JWT migration",
        "d": "A similar JWT authentication scheme on another Korean exchange."
      }
    ]
  },
  {
    "slug": "crypto-exchops-upbit-remaining-volume-partial-fill",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Upbit API",
    "question": "What does remaining_volume mean on an Upbit order?",
    "shortQ": "In an Upbit order object, volume is the total quantity ordered, executed_volume is the amount filled so far, and remaining_volume is the unfilled quantity still open. For a partially filled order remaining_volume is between zero and volume; for a fully filled order it is zero; canceled orders keep the unexecuted remainder. It is returned as a decimal string, so parse it with decimal math.",
    "title": "Upbit remaining_volume: Partial Fills and Open Orders | AutoCat",
    "desc": "Upbit remaining_volume is the unfilled part of an order: volume is ordered, executed_volume is filled, remaining_volume is open. Use it to track partial fills and cancels.",
    "keywords": "Upbit remaining_volume, Upbit order fields, Upbit partial fill, executed_volume remaining_volume, Upbit canceled order remaining volume",
    "lede": "Upbit order responses describe fills with three size fields. volume is the quantity you requested, executed_volume is the cumulative filled amount, and remaining_volume is what is left unfilled. During partial fills remaining_volume decreases as trades execute. Checking state and remaining_volume together tells you whether an order is still working, fully filled or canceled with a partial fill.",
    "short": [
      {
        "b": "remaining_volume = unfilled amount.",
        "t": "None of volume, executed_volume or remaining_volume is a balance; they describe the order."
      },
      {
        "b": "Partial fills reduce it.",
        "t": "As trades happen, executed_volume grows and remaining_volume shrinks."
      },
      {
        "b": "Canceled orders keep remainder.",
        "t": "A canceled order shows the unexecuted part as remaining_volume and state canceled."
      }
    ],
    "blocks": [
      {
        "h": "Field relationships",
        "p": [
          "For a limit buy, volume and remaining_volume are in the base asset or quoted as priced depending on ord_type and Upbit conventions; for market buys, volume may be the quote amount with price null. Always read the order object's ord_type and side. The invariant is roughly volume minus executed_volume equals remaining_volume for limit orders, except canceled or rejected orders where fields reflect the final state."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "volume",
              "Total quantity requested in the order"
            ],
            [
              "executed_volume",
              "Total filled so far"
            ],
            [
              "remaining_volume",
              "Unfilled quantity still open or left at cancel"
            ],
            [
              "state",
              "wait, watch, done, cancel or reject"
            ],
            [
              "trades",
              "Individual fills for the order"
            ]
          ]
        },
        "code": {
          "lines": [
            "const order = await upbit.getOrder(uuid);",
            "console.log(order.state, order.volume, order.executed_volume, order.remaining_volume);",
            "// parse as decimal strings, not floats, for accounting"
          ]
        }
      },
      {
        "h": "Partial fills in practice",
        "p": [
          "Large orders in thin Korean markets often fill in pieces. The order stays in wait or watch state while remaining_volume is above zero. When remaining_volume reaches zero and state is done, the order is fully filled. If you cancel, the cancel succeeds with state cancel and remaining_volume equal to the portion that never filled; executed_volume reflects what did fill and those trades remain on your account."
        ]
      },
      {
        "h": "Tracking fills in software",
        "p": [
          "Do not treat a cancel response as zero fill; always read executed_volume and remaining_volume. Poll closed orders or use trades endpoint to reconcile individual executions for accounting. Convert decimal strings to exact decimal or BigInt scaled units. For market buy orders, remaining_volume behavior can differ because the order size is specified in quote currency."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is remaining_volume on Upbit?",
        "a": "The unfilled quantity of an order, decreasing as partial fills execute and showing the unexecuted remainder if canceled."
      },
      {
        "q": "What is the difference between volume and executed_volume?",
        "a": "volume is the total ordered quantity; executed_volume is how much has filled so far."
      },
      {
        "q": "Does a canceled Upbit order have remaining_volume zero?",
        "a": "Not always. A canceled order can have a positive remaining_volume for the part that never filled, while executed_volume shows what filled before cancel."
      },
      {
        "q": "How do I detect a partial fill on Upbit?",
        "a": "Check that executed_volume is greater than zero and remaining_volume is also above zero while state is still wait or watch."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-upbit-api-invalid-parameter.html",
        "t": "Upbit invalid_parameter",
        "d": "Parameter errors such as wrong UUID when querying an order."
      },
      {
        "h": "/qa/crypto-exchops-upbit-jwt-hs256-authorization.html",
        "t": "Upbit JWT authorization",
        "d": "Authenticating the private order endpoints."
      },
      {
        "h": "/qa/crypto-exchops-kraken-eorder-insufficient-funds.html",
        "t": "Kraken insufficient funds",
        "d": "Another exchange order error when quantities do not match balances."
      }
    ]
  },
  {
    "slug": "crypto-exchops-upbit-api-invalid-parameter",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Upbit API",
    "question": "Why does Upbit API return an invalid_parameter error?",
    "shortQ": "Upbit invalid_parameter means a request parameter is wrong: a malformed UUID when querying or canceling an order, a wrong market code like BTC-KRW instead of KRW-BTC, missing or invalid fields, or volume and price precision below the market's rules. Read the accompanying message, check the exact parameter format in the Upbit docs and validate market codes, UUIDs and decimal strings before sending.",
    "title": "Upbit invalid_parameter: UUID, Quote and Params | AutoCat",
    "desc": "Upbit invalid_parameter means a request parameter is malformed or missing: bad UUID, wrong market code format like KRW-BTC, invalid ord_type, side or decimal precision. Validate inputs first.",
    "keywords": "Upbit invalid_parameter, Upbit API error, Upbit UUID error, Upbit market code KRW-BTC, Upbit order parameter error",
    "lede": "Upbit returns errors as JSON with an error object containing a name and message. invalid_parameter is a client-side validation error covering wrong formats, missing fields and values outside allowed options. Unlike authentication errors, it means the request reached the API but the inputs did not satisfy the endpoint's rules.",
    "short": [
      {
        "b": "A parameter format is invalid.",
        "t": "Wrong market code, malformed UUID, invalid side or ord_type or missing field."
      },
      {
        "b": "Check market and precision.",
        "t": "Market codes are QUOTE-BASE like KRW-BTC, and prices and volumes must follow tick and lot rules."
      },
      {
        "b": "Read the message.",
        "t": "Upbit's error message often names the exact field that failed."
      }
    ],
    "blocks": [
      {
        "h": "Frequent causes",
        "p": [
          "Order UUIDs from Upbit must be valid UUID strings when passed to order or cancel endpoints; an arbitrary ID or order number triggers invalid_parameter. Market codes use the quote first format: KRW-BTC, BTC-USDT and so on, uppercase with a hyphen. Order types include limit, price, market, best for supported markets, and side is bid or ask. Decimal strings must respect market precision."
        ],
        "table": {
          "head": [
            "Field",
            "Upbit rule"
          ],
          "rows": [
            [
              "market",
              "QUOTE-BASE uppercase, e.g. KRW-BTC"
            ],
            [
              "uuid",
              "Valid order UUID returned by Upbit"
            ],
            [
              "side",
              "bid or ask"
            ],
            [
              "ord_type",
              "limit, price, market, best depending on market"
            ],
            [
              "price, volume",
              "Decimal strings within market tick and lot rules"
            ],
            [
              "states, page, limit",
              "Valid query values for order listing"
            ]
          ]
        },
        "code": {
          "lines": [
            "// example limit buy order body",
            "{ market: \"KRW-BTC\", side: \"bid\", ord_type: \"limit\", price: \"50000000\", volume: \"0.001\" }",
            "// validate market from GET /v1/market/all and precision from /v1/orders/chance"
          ]
        }
      },
      {
        "h": "Fetching market rules",
        "p": [
          "The orders chance endpoint returns bid and ask balance, fee and market details including minimum and maximum order amounts, so you can prevent invalid_parameter from small or overly precise orders. Get market list and verify the code exists and is active. For market buy orders, price is omitted and volume semantics differ; supplying price for market buy can be rejected."
        ]
      },
      {
        "h": "Debugging tips",
        "p": [
          "Log the response message; it usually specifies which parameter failed. Check URL encoding of query parameters because the JWT query_hash must match the sent query string. Validate UUID format with a regex before calling. If you migrated from another exchange, convert symbol formats like BTCUSDT to KRW-BTC and uppercase consistently."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Upbit invalid_parameter mean?",
        "a": "A request parameter is malformed, missing or outside allowed values, such as a wrong market code or invalid UUID."
      },
      {
        "q": "What is the correct Upbit market code format?",
        "a": "QUOTE-BASE uppercase with a hyphen, for example KRW-BTC or BTC-USDT."
      },
      {
        "q": "Why does canceling an order return invalid_parameter?",
        "a": "The uuid parameter may not be a valid Upbit order UUID; use the uuid returned by the order placement or listing."
      },
      {
        "q": "How do I check Upbit order minimums and precision?",
        "a": "Call the orders chance endpoint for the market, which returns minimum and maximum order amounts and funding details."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-upbit-jwt-hs256-authorization.html",
        "t": "Upbit JWT authorization",
        "d": "Authentication errors that are distinct from invalid parameters."
      },
      {
        "h": "/qa/crypto-exchops-upbit-remaining-volume-partial-fill.html",
        "t": "Upbit remaining_volume",
        "d": "Interpreting order fields returned by the API."
      },
      {
        "h": "/qa/crypto-exchops-upbit-rate-limit-group.html",
        "t": "Upbit rate limits",
        "d": "429 responses when requests exceed limits."
      }
    ]
  },
  {
    "slug": "crypto-exchops-upbit-rate-limit-group",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Upbit API",
    "question": "What are Upbit's API rate limits, and why am I getting 429?",
    "shortQ": "Upbit limits Exchange API requests per IP, with separate limits by endpoint group such as order endpoints and general queries, and returns HTTP 429 when you exceed them. Check the Remaining-Req response header, slow down or queue requests, cache market data and avoid polling loops. Limits and groups can change, so confirm current numbers in Upbit's API docs and respect Retry-After headers.",
    "title": "Upbit API Rate Limits and 429 Responses | AutoCat",
    "desc": "Upbit Exchange API applies per-IP rate limits by endpoint group and returns 429 when exceeded. Monitor Remaining-Req headers, throttle, cache data and back off on 429.",
    "keywords": "Upbit rate limit 429, Upbit API Remaining-Req, Upbit api request limit, upbit too many requests, upbit api group limit",
    "lede": "Upbit's Exchange API enforces request limits per IP address and groups endpoints so that order operations have their own budget separate from general queries. When a client exceeds a group's limit, the API responds with HTTP 429 Too Many Requests, often with an error object and headers describing remaining requests. Bots that poll orders or markets too aggressively hit this quickly.",
    "short": [
      {
        "b": "Per-IP limits by endpoint group.",
        "t": "Order endpoints and general queries have separate quotas, so one limit can trip while the other still has room."
      },
      {
        "b": "429 means slow down.",
        "t": "Exceeded requests are rejected with HTTP 429 and may briefly affect the client."
      },
      {
        "b": "Watch Remaining-Req headers.",
        "t": "Use them to pace requests, cache data and back off on 429."
      }
    ],
    "blocks": [
      {
        "h": "Reading rate limit headers",
        "p": [
          "Upbit responses include Remaining-Req headers describing the group and remaining count, similar to a token bucket. Track usage per group and pause before the remaining count reaches zero. The exact number of requests allowed per second and per group is published in Upbit's API documentation and may be updated, so fetch the current values from docs rather than hard-coding stale numbers."
        ],
        "code": {
          "lines": [
            "const res = await fetch(url, { headers });",
            "console.log(res.headers.get(\"remaining-req\"));",
            "if (res.status === 429) { /* back off using Retry-After or a delay */ }"
          ]
        }
      },
      {
        "h": "Reducing request usage",
        "p": [
          "Do not poll open orders every second; use longer intervals or check only when needed. Cache market lists, tick sizes and account balances briefly. Batch logic to avoid repeated identical calls and use conditional requests based on state changes. If running several processes from one IP, centralize rate limiting because the limit is shared per IP."
        ],
        "table": {
          "head": [
            "Practice",
            "Effect"
          ],
          "rows": [
            [
              "Centralized rate limiter per IP",
              "Prevents multiple bots burning the same quota"
            ],
            [
              "Caching market and chance data",
              "Fewer redundant general queries"
            ],
            [
              "Longer polling intervals for orders",
              "Preserves order group quota"
            ],
            [
              "Backoff on 429",
              "Avoids extended blocks"
            ],
            [
              "Monitoring Remaining-Req",
              "Paces requests before hitting limits"
            ]
          ]
        }
      },
      {
        "h": "Handling 429",
        "p": [
          "On 429, stop sending requests for the cool-down period and retry with exponential backoff. For order placement, be careful: a 429 means the order was not submitted, so it is safe to resend after the wait once you confirm no order exists. Log the endpoint group, because frequent 429s on the order group usually mean an overly aggressive cancel or status loop."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is Upbit returning HTTP 429?",
        "a": "You exceeded the per-IP rate limit for that endpoint group, such as order endpoints or general queries."
      },
      {
        "q": "How do I check my remaining Upbit rate limit?",
        "a": "Read the Remaining-Req response header, which describes the group and remaining requests."
      },
      {
        "q": "Are Upbit rate limits per IP or per API key?",
        "a": "Upbit Exchange API limits are applied per IP address, so multiple keys or processes on one IP share the same quota."
      },
      {
        "q": "What should I do after a 429 from Upbit?",
        "a": "Stop requests for the cool-down period, retry with backoff and reduce polling or cache data to stay under the limit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-upbit-jwt-hs256-authorization.html",
        "t": "Upbit JWT authorization",
        "d": "Authentication for the private endpoints subject to limits."
      },
      {
        "h": "/qa/crypto-exchops-binance-1003-too-many-requests.html",
        "t": "Binance -1003 rate limits",
        "d": "Weight-based rate limits on Binance for comparison."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10006-10018-rate-limit.html",
        "t": "Bybit rate limit codes",
        "d": "IP and UID rate limit errors on Bybit."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bithumb-api-jwt-v2-migrate",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Bithumb API",
    "question": "How do I migrate to Bithumb's new API v2 authentication?",
    "shortQ": "Bithumb's newer API moves to JWT-based authentication and updated endpoint paths, replacing the legacy API key plus signature headers. Create a new API key in the Bithumb account, change base URLs and endpoint paths to the new version, replace the old Api-Key and Api-Sign headers with Authorization: Bearer JWT signed HS256, map old symbol codes to new market codes like KRW-BTC and test against small orders.",
    "title": "Bithumb API v2: JWT Auth and Endpoint Changes | AutoCat",
    "desc": "Migrating to Bithumb API v2 means switching from legacy header signatures to JWT Bearer auth, updating base URLs and market codes, and verifying response fields against the new docs.",
    "keywords": "Bithumb API v2, Bithumb JWT authentication, Bithumb API migration, Bithumb api.bithumb.com v1, Bithumb api key signature change",
    "lede": "Bithumb's API has changed over time from legacy headers such as Api-Key, Api-Sign and Api-Nonce to a newer API version with JWT authentication and different endpoint paths. Projects still calling the old endpoints and signature logic break when keys or endpoints are retired. Migrating requires reworking authentication, symbol formats and response parsing while keeping order logic intact.",
    "short": [
      {
        "b": "Legacy headers were replaced by JWT.",
        "t": "New API uses Authorization: Bearer with a signed JWT instead of old signature headers."
      },
      {
        "b": "Endpoints and market codes changed.",
        "t": "Update base URLs, paths and symbol formats such as KRW-BTC."
      },
      {
        "b": "Create new keys and test small.",
        "t": "Issue a new API key, verify read-only calls first and test orders with small amounts."
      }
    ],
    "blocks": [
      {
        "h": "What changes in the migration",
        "p": [
          "Authentication moves to JWT signed HS256 with payload fields such as access_key and nonce, and a query hash for query parameters in the style Upbit uses. Endpoints move to versioned paths and new response schemas. Market symbols change from legacy codes like BTC to pair formats with quote currency. Rate limits and error formats are also updated, so error handling needs review."
        ],
        "table": {
          "head": [
            "Area",
            "Legacy approach",
            "New approach"
          ],
          "rows": [
            [
              "Auth",
              "Api-Key, Api-Sign, Api-Nonce headers",
              "Authorization: Bearer JWT signed HS256"
            ],
            [
              "Base URL and paths",
              "Old api.bithumb.com paths",
              "Versioned API paths per new docs"
            ],
            [
              "Market codes",
              "Legacy coin codes",
              "Quote-base codes such as KRW-BTC"
            ],
            [
              "Errors",
              "Legacy status and message fields",
              "New error structure to parse"
            ],
            [
              "Keys",
              "Old API key",
              "Newly issued API key with JWT permissions"
            ]
          ]
        }
      },
      {
        "h": "Step by step migration",
        "p": [
          "First read Bithumb's official migration guide and API docs to confirm current hosts, paths and JWT claim names. Issue a new API key with only the permissions needed. Implement a separate client for the new API behind the same interface your trading logic uses, then run read-only calls like balances and market info. Compare responses with old data, adjust decimal parsing and market mapping, then test order placement and cancellation with minimum size."
        ],
        "code": {
          "lines": [
            "// pseudo flow",
            "// 1. build JWT with access_key, nonce, query_hash (SHA512 hex of query string) and alg HS256",
            "// 2. header: Authorization: Bearer <jwt>",
            "// 3. call new versioned endpoints for balance and market list",
            "// 4. map symbols to KRW-BTC style and run small order tests"
          ]
        }
      },
      {
        "h": "Avoiding downtime",
        "p": [
          "Run old and new clients in parallel in a staging environment, comparing balances and market data. Keep the legacy API key active until the migration is verified. For bots, use feature flags to switch endpoints per environment rather than changing code paths mid-run. Watch for error format differences so alerts still trigger correctly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Bithumb's new API use JWT authentication?",
        "a": "Yes. The newer API uses JWT Bearer authentication with HS256 signing instead of legacy signature headers; verify the exact claim fields in the official docs."
      },
      {
        "q": "What happens to old Bithumb API keys?",
        "a": "Old keys and endpoints may be deprecated; create a new key for the new API and keep the old key only until migration is verified."
      },
      {
        "q": "Did Bithumb market codes change?",
        "a": "New APIs use quote-base market codes like KRW-BTC rather than legacy coin codes; map your symbols accordingly."
      },
      {
        "q": "How should I test the Bithumb migration?",
        "a": "Switch one client to the new API, verify read-only calls, compare balances and market data, then test minimum-size orders before full rollout."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-upbit-jwt-hs256-authorization.html",
        "t": "Upbit JWT authorization",
        "d": "A similar JWT pattern with nonce and query hash."
      },
      {
        "h": "/qa/crypto-exchops-upbit-api-invalid-parameter.html",
        "t": "Upbit invalid parameter errors",
        "d": "Parameter format issues that appear after switching to new API conventions."
      },
      {
        "h": "/qa/crypto-exchops-kraken-eapi-invalid-key-signature.html",
        "t": "Kraken API key and signature errors",
        "d": "Signature scheme details when comparing legacy header auth with JWT."
      }
    ]
  },
  {
    "slug": "crypto-exchops-kraken-eapi-invalid-key-signature",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Kraken API",
    "question": "Why does Kraken return EAPI:Invalid key or EAPI:Invalid signature?",
    "shortQ": "EAPI:Invalid key means the API-Key header is unknown or wrong; EAPI:Invalid signature means the API-Sign header does not match Kraken's expected HMAC-SHA512. Kraken signs the URL path plus SHA256 of nonce plus POST data, using the base64-decoded private key, and Base64-encodes the result. Check key permissions, decode the secret from base64, include the correct path and urlencoded body, and keep the nonce strictly increasing.",
    "title": "Kraken EAPI: Invalid Key and Invalid Signature | AutoCat",
    "desc": "Kraken EAPI:Invalid key means bad API key, and EAPI:Invalid signature means signing string, base64 key decoding or nonce. Fix HMAC-SHA512 of path + SHA256(nonce + POST data).",
    "keywords": "Kraken EAPI Invalid signature, Kraken EAPI Invalid key, kraken api signature example, API-Sign HMAC-SHA512, kraken api nonce",
    "lede": "Kraken's REST API authenticates private calls with two headers: API-Key holding the public key and API-Sign holding a signature. The signature is HMAC-SHA512 with the base64-decoded private key over the request path followed by SHA256 of the nonce and POST data, then Base64 encoded. Using the wrong path, forgetting to decode the secret, mismatching the POST data string, or reusing a non-increasing nonce produces invalid signature errors.",
    "short": [
      {
        "b": "Invalid key: wrong API-Key header.",
        "t": "The public key is mistyped, deleted or from another account or environment."
      },
      {
        "b": "Invalid signature: signing mismatch.",
        "t": "Path, nonce, POST data, base64 decoding or nonce order differs from Kraken's expectation."
      },
      {
        "b": "Sign the exact request.",
        "t": "HMAC-SHA512 over path + SHA256(nonce + body), Base64 output, increasing nonce."
      }
    ],
    "blocks": [
      {
        "h": "Kraken signing steps",
        "p": [
          "Set API-Key to your public API key. For API-Sign, take the URL path such as /0/private/Balance, concatenate it with the hex SHA256 digest of nonce plus postData, compute HMAC-SHA512 using the base64-decoded secret key, and Base64 encode the result. The nonce must be strictly increasing per key, often milliseconds or a counter. POST data must be the exact urlencoded string sent."
        ],
        "code": {
          "lines": [
            "const secret = Buffer.from(apiSecretBase64, \"base64\");",
            "const postData = \"nonce=\" + nonce; // exact string sent",
            "const sha = crypto.createHash(\"sha256\").update(nonce + postData).digest(\"hex\");",
            "const sign = crypto.createHmac(\"sha512\", secret).update(path + sha).digest(\"base64\");",
            "// headers: API-Key, API-Sign; body: postData"
          ]
        }
      },
      {
        "h": "Common mistakes",
        "p": [
          "Not base64-decoding the private key before using it as the HMAC key. Including query parameters or full URL in path instead of the API path. Hashing a different nonce string than the one in postData, or using nonce as a number in one place and string in another. Reusing nonces or using seconds so two requests share the same nonce. Signing JSON body while sending urlencoded form data."
        ],
        "table": {
          "head": [
            "Error",
            "Common cause"
          ],
          "rows": [
            [
              "EAPI:Invalid key",
              "Wrong public key, deleted key, or key for another environment"
            ],
            [
              "EAPI:Invalid signature",
              "Secret not base64-decoded or wrong secret"
            ],
            [
              "EAPI:Invalid signature",
              "Path wrong or includes query string"
            ],
            [
              "EAPI:Invalid signature",
              "Nonce duplicated or not increasing"
            ],
            [
              "EAPI:Invalid nonce",
              "Nonce lower than previous request"
            ]
          ]
        }
      },
      {
        "h": "Nonce and permissions",
        "p": [
          "Kraken rejects nonces that are not strictly greater than the last used nonce per key. If two processes use the same key, use a shared monotonic counter or milliseconds with care. Keys must have the permissions required by the endpoint: query funds, query open orders, create and modify orders and so on. The error EAPI:Invalid key can also appear when the endpoint needs permissions the key lacks, so check key settings."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Kraken EAPI:Invalid signature mean?",
        "a": "The API-Sign header does not match Kraken's expected HMAC-SHA512 over path plus SHA256 of nonce and POST data."
      },
      {
        "q": "What does Kraken EAPI:Invalid key mean?",
        "a": "The API-Key header is not recognized, was deleted or lacks permissions or environment match."
      },
      {
        "q": "How do I fix Kraken invalid signature?",
        "a": "Base64-decode the private key, use the exact path without query string, include the same nonce and body bytes in the hash as sent, and use a strictly increasing nonce."
      },
      {
        "q": "Why do I get EAPI:Invalid nonce?",
        "a": "Kraken requires a monotonically increasing nonce per API key; reuse or non-increasing values are rejected."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-kraken-eorder-insufficient-funds.html",
        "t": "Kraken EOrder:Insufficient funds",
        "d": "Order errors after authentication succeeds."
      },
      {
        "h": "/qa/crypto-exchops-kraken-equery-unknown-asset-pair.html",
        "t": "Kraken EQuery:Unknown asset pair",
        "d": "Pair naming errors on Kraken's API."
      },
      {
        "h": "/qa/crypto-exchops-okx-50113-invalid-signature.html",
        "t": "OKX 50113 invalid signature",
        "d": "Signature errors on another exchange for comparison."
      }
    ]
  },
  {
    "slug": "crypto-exchops-kraken-eorder-insufficient-funds",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Kraken API",
    "question": "What does Kraken EOrder:Insufficient funds mean?",
    "shortQ": "Kraken EOrder:Insufficient funds means the account does not have enough available balance of the required asset to place or modify the order. Funds may be locked in open orders, in a different wallet or spot versus futures account, or the order amount plus fees exceeds the available balance. Check the balance endpoints, cancel orders or reduce volume, and remember margin orders check margin rather than just cash.",
    "title": "Kraken EOrder: Insufficient Funds | AutoCat",
    "desc": "Kraken EOrder:Insufficient funds means available balance or margin is short for the order. Check locked funds, spot versus futures wallets, order volume and fees before retrying.",
    "keywords": "Kraken EOrder Insufficient funds, Kraken insufficient funds error, kraken api balance locked, kraken order volume not enough, kraken margin insufficient",
    "lede": "Before accepting an order, Kraken checks that the account can cover it. For a buy order, the quote asset balance must cover volume times price plus fees; for a sell order, the base asset must cover the volume. Open orders lock funds, so available balance can be lower than total balance. If the check fails, the order is rejected with EOrder:Insufficient funds.",
    "short": [
      {
        "b": "Available balance too low.",
        "t": "The asset needed for the order is short after accounting for locked funds and fees."
      },
      {
        "b": "Check spot vs futures wallet.",
        "t": "Kraken Pro and futures accounts may have separate balances."
      },
      {
        "b": "Reduce size or free funds.",
        "t": "Cancel open orders, lower volume or deposit funds before retrying."
      }
    ],
    "blocks": [
      {
        "h": "Checking balance and locked funds",
        "p": [
          "The Balance endpoint returns total and available balances per asset, where available excludes funds locked in open orders. TradeBalance shows the balance available for trading. Compare the required buy cost including fees or the sell volume with the available amount. For market orders, Kraken estimates the cost using the order book, so a thin book can raise the required amount."
        ],
        "code": {
          "lines": [
            "// Kraken private Balance",
            "await kraken.private(\"/0/private/Balance\");",
            "// check available (not total) for the quote or base asset",
            "// TradeBalance gives equivalent trading balance in a chosen asset"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Funds locked in other open orders. Trading on the wrong account, such as spot versus futures or a sub-account with separate balances. A buy order sized to 100 percent of balance fails after fees are included. Market order volume estimated from a stale price. Or a margin order when the account has no margin enabled or insufficient collateral."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Funds locked in open orders",
              "Cancel orders or reduce new order size"
            ],
            [
              "Fees push cost above balance",
              "Leave a fee buffer or compute max order amount"
            ],
            [
              "Wrong wallet or sub-account",
              "Use the API key for the account holding funds"
            ],
            [
              "Stale price on market order",
              "Refresh ticker and size based on current ask"
            ],
            [
              "Margin insufficient",
              "Add collateral or reduce leverage and volume"
            ]
          ]
        }
      },
      {
        "h": "Automating order sizing",
        "p": [
          "Fetch available balance right before placing orders and compute quantity from the available amount minus a fee margin. Track open orders locally so reserved funds are not double counted. If you need to rebalance, transfer between spot and futures accounts through Kraken's transfer endpoints or interface and wait for confirmation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Kraken EOrder:Insufficient funds mean?",
        "a": "The account's available balance of the required asset, or available margin, is not enough to cover the order and fees."
      },
      {
        "q": "Why does Kraken say insufficient funds when I have a balance?",
        "a": "The balance may be locked in open orders, held in another wallet such as futures or a sub-account, or short after fees."
      },
      {
        "q": "How do I check available balance on Kraken?",
        "a": "Call the Balance private endpoint and compare available versus total for the asset needed."
      },
      {
        "q": "Why does a market buy fail near my full balance?",
        "a": "Market orders and fees can require slightly more than the displayed estimate; leave a small buffer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-kraken-eapi-invalid-key-signature.html",
        "t": "Kraken API key and signature errors",
        "d": "Authentication errors rather than balance errors."
      },
      {
        "h": "/qa/crypto-exchops-kraken-equery-unknown-asset-pair.html",
        "t": "Kraken unknown asset pair",
        "d": "Pair naming errors when placing orders."
      },
      {
        "h": "/qa/crypto-exchops-okx-51008-insufficient-balance.html",
        "t": "OKX 51008 insufficient balance",
        "d": "A similar balance error on OKX."
      }
    ]
  },
  {
    "slug": "crypto-exchops-kraken-equery-unknown-asset-pair",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Kraken API",
    "question": "Why does Kraken return EQuery:Unknown asset pair?",
    "shortQ": "Kraken EQuery:Unknown asset pair means the pair name you sent is not recognized by the endpoint. Kraken uses pair names like XBTUSD, ETHUSD or newer altnames like BTC/USD depending on API version, and Bitcoin is XBT rather than BTC in legacy names. Fetch the AssetPairs endpoint and use the pair key, altname or wsname as required by the endpoint you call, and check the pair is listed and tradable.",
    "title": "Kraken EQuery: Unknown Asset Pair | AutoCat",
    "desc": "Kraken EQuery:Unknown asset pair means the pair name format or listing is wrong. Use AssetPairs to get keys and altnames, remember XBT for Bitcoin and check delisted pairs.",
    "keywords": "Kraken EQuery Unknown asset pair, kraken XBTUSD BTCUSD, kraken AssetPairs altname, kraken api pair not found, kraken pair naming",
    "lede": "Kraken refers to assets and pairs with its own naming scheme. In the classic REST API, Bitcoin is XBT, so the pair is XBTUSD and the asset code is XXBT or XBT depending on the endpoint. Some newer endpoints use altnames or WebSocket names like BTC/USD. Sending the wrong form or a delisted pair returns EQuery:Unknown asset pair.",
    "short": [
      {
        "b": "Pair name not recognized.",
        "t": "The format differs from what the endpoint expects, such as BTCUSD instead of XBTUSD."
      },
      {
        "b": "Fetch AssetPairs.",
        "t": "Use the pair key or altname from the AssetPairs endpoint matching your endpoint's docs."
      },
      {
        "b": "Check delisted pairs.",
        "t": "Pairs can be delisted or in cancel-only status and no longer tradable."
      }
    ],
    "blocks": [
      {
        "h": "Kraken pair names and fields",
        "p": [
          "AssetPairs returns entries keyed by pair name such as XXBTZUSD or XBTUSD, each with altname, wsname and base and quote asset codes. Order endpoints typically accept the pair key or altname; newer endpoints may use the WebSocket-style wsname. With Bitcoin, base asset codes vary between XXBT and XBT across API versions, which trips up code written for other exchanges using BTC."
        ],
        "table": {
          "head": [
            "Pair",
            "Fields in AssetPairs"
          ],
          "rows": [
            [
              "XBT/USD",
              "key like XXBTZUSD, altname XBTUSD, wsname XBT/USD"
            ],
            [
              "ETH/USD",
              "key XETHZUSD, altname ETHUSD, wsname ETH/USD"
            ],
            [
              "Asset codes",
              "XXBT or XBT for Bitcoin depending on endpoint"
            ],
            [
              "Delisted pair",
              "Not present or tradable flag false"
            ]
          ]
        },
        "code": {
          "lines": [
            "GET https://api.kraken.com/0/public/AssetPairs",
            "// pick pair.altname or pair.wsname according to the endpoint docs",
            "// for orders, use the pair name accepted by AddOrder (key or altname)"
          ]
        }
      },
      {
        "h": "Other causes of EQuery:Unknown asset pair",
        "p": [
          "Lowercase or mixing separators, like xbtusd or XBT-USD, where the endpoint expects a specific form. Requesting a pair that exists only on Kraken Pro or futures in the spot API. Using the asset code where the pair name is expected, such as XBT instead of XBTUSD. Or the pair was delisted and new orders are no longer accepted, while historical data queries may still work."
        ]
      },
      {
        "h": "Caching and mapping",
        "p": [
          "Cache AssetPairs periodically and map your exchange-neutral symbols to Kraken pair names explicitly, including the BTC to XBT conversion. Validate the pair exists and is tradable before ordering. When an error happens, log the exact pair string sent and the endpoint, since spot and futures APIs can use different naming conventions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Kraken EQuery:Unknown asset pair mean?",
        "a": "Kraken does not recognize the pair name sent to that endpoint, usually due to format differences such as XBT versus BTC or an unsupported listing."
      },
      {
        "q": "Why is Bitcoin called XBT on Kraken?",
        "a": "Kraken's classic API uses XBT as the Bitcoin ticker, so the USD pair is XBTUSD in legacy fields."
      },
      {
        "q": "How do I get the correct Kraken pair name?",
        "a": "Query the AssetPairs endpoint and use the pair key, altname or wsname as required by the specific endpoint documentation."
      },
      {
        "q": "Why does a pair work on the website but not the API?",
        "a": "The API may require a specific pair format, or the asset trades on a different Kraken product such as futures with its own symbols."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-kraken-eorder-insufficient-funds.html",
        "t": "Kraken EOrder:Insufficient funds",
        "d": "Balance errors when placing orders on a valid pair."
      },
      {
        "h": "/qa/crypto-exchops-kraken-eapi-invalid-key-signature.html",
        "t": "Kraken key and signature errors",
        "d": "Authentication errors for private endpoints."
      },
      {
        "h": "/qa/crypto-exchops-binance-1121-invalid-symbol.html",
        "t": "Binance -1121 invalid symbol",
        "d": "The same symbol naming issue on Binance."
      }
    ]
  },
  {
    "slug": "crypto-exchops-moonpay-card-purchase-fee",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · On-Ramp",
    "question": "What fees does MoonPay charge for a card crypto purchase?",
    "shortQ": "MoonPay's fee is not a single fixed rate: the quote before checkout includes a service fee or spread built into the exchange rate plus a payment processing fee that depends on the method and region, and some chains add network fees. Card purchases are usually the most expensive method, while bank transfers or open banking cost less. Always compare the final amount of crypto received in the quote rather than a headline percentage.",
    "title": "MoonPay Fees: Card, Spread and Network Costs | AutoCat",
    "desc": "MoonPay card purchases include a service fee or spread plus card processing costs, varying by region, payment method and asset. Compare the quoted crypto amount, not just a percentage.",
    "keywords": "MoonPay fees, MoonPay card fee, MoonPay percentage fee, MoonPay spread, MoonPay network fee, crypto on-ramp fees",
    "lede": "MoonPay is a fiat on-ramp that lets users buy crypto with a card, Apple Pay, Google Pay or bank transfer depending on region. Its fee structure combines payment processing costs from card networks and banks, a MoonPay service margin and sometimes blockchain network fees. Because these vary by country, currency, payment method and order size, the reliable number is the quote shown at checkout.",
    "short": [
      {
        "b": "Fees vary by method and region.",
        "t": "Card processing costs plus MoonPay's margin are reflected in the quoted exchange rate."
      },
      {
        "b": "Card is usually pricier.",
        "t": "Bank transfers and open banking typically cost less than cards."
      },
      {
        "b": "Compare crypto received.",
        "t": "The best measure is how much crypto arrives for the fiat amount you enter."
      }
    ],
    "blocks": [
      {
        "h": "What makes up the cost",
        "p": [
          "There are up to three cost layers: the fiat price you pay, the crypto amount you receive after the spread or fee, and any network fee for the blockchain transfer. Card networks charge merchants interchange and processing fees, and crypto purchases carry higher risk for card issuers, so card routes are priced accordingly. Bank-based routes reduce processing cost and often show a better quote."
        ],
        "table": {
          "head": [
            "Component",
            "What it covers"
          ],
          "rows": [
            [
              "Payment processing",
              "Card network, issuer and local payment partner costs"
            ],
            [
              "MoonPay service fee or spread",
              "Margin included in the quoted rate"
            ],
            [
              "Network fee",
              "Blockchain fee to deliver crypto to your wallet"
            ],
            [
              "Dynamic pricing",
              "Varies with region, currency, payment method and amount"
            ]
          ]
        }
      },
      {
        "h": "Comparing quotes",
        "p": [
          "Different on-ramps quote different rates at the same moment. To compare, enter the same fiat amount, currency, asset and destination network, then divide the crypto amount received by the market price to see the effective cost. Watch for minimum purchase amounts and limits, and remember that a cheaper route by bank transfer may take hours or days while a card purchase is instant."
        ]
      },
      {
        "h": "Reducing fees",
        "p": [
          "Use bank transfer or open banking where available, buy larger amounts less often to avoid repeated fixed costs, check whether the destination chain has low network fees, and compare with exchange deposits or other on-ramps. Avoid routing through multiple layers such as card to one token and swapping to another, since each step adds spread."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much does MoonPay charge for a card purchase?",
        "a": "There is no single fixed percentage. The quote combines card processing costs, a service fee or spread and possibly network fees, varying by region, payment method and asset."
      },
      {
        "q": "Why is a MoonPay card purchase more expensive than a bank transfer?",
        "a": "Card networks and issuers charge higher processing and risk fees for crypto purchases, while bank transfers cost less to process."
      },
      {
        "q": "Are MoonPay fees shown before I pay?",
        "a": "Yes. The checkout quote shows the fiat amount and the crypto amount you will receive, which reflects the combined fees."
      },
      {
        "q": "How do I compare MoonPay with another on-ramp?",
        "a": "Enter the same amount, currency and asset on both and compare the crypto received after fees and network costs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-moonpay-transaction-failed-refund.html",
        "t": "MoonPay failed purchase and refunds",
        "d": "What happens when a MoonPay transaction fails or is cancelled."
      },
      {
        "h": "/qa/crypto-exchops-onramper-aggregator-quotes.html",
        "t": "Onramper aggregator quotes",
        "d": "Comparing on-ramp providers side by side."
      },
      {
        "h": "/qa/crypto-exchops-transak-bank-transfer-less-fee.html",
        "t": "Transak bank transfer vs card",
        "d": "Why bank transfers are cheaper on another on-ramp."
      }
    ]
  },
  {
    "slug": "crypto-exchops-moonpay-transaction-failed-refund",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · On-Ramp",
    "question": "Why did my MoonPay purchase fail or get cancelled, and how do refunds work?",
    "shortQ": "MoonPay purchases fail or cancel because of a declined payment, failed 3DS authentication, incomplete KYC, limits, name mismatch on bank accounts or an expired quote. If you were charged and the purchase failed, MoonPay normally refunds to the original payment method, but timing depends on the bank or card issuer and can take several business days or longer for bank transfers. Check your transaction status and MoonPay support with the transaction ID.",
    "title": "MoonPay Failed Purchase and Refund Timing | AutoCat",
    "desc": "MoonPay failed or cancelled purchases can come from declines, 3DS, KYC or limits. Charged but failed orders are generally refunded to the original payment method, timing varies by bank.",
    "keywords": "MoonPay failed transaction, MoonPay refund, MoonPay cancelled purchase, MoonPay charged but no crypto, MoonPay refund time, MoonPay transaction failed",
    "lede": "When a MoonPay purchase fails or is cancelled after a payment hold, the user often sees a pending or posted charge before any crypto arrives. The process is designed to return funds to the original payment method, but refund timing is controlled by card issuers and banks rather than MoonPay alone. Understanding the common failure reasons helps avoid repeated attempts and duplicate holds.",
    "short": [
      {
        "b": "Common failure causes.",
        "t": "Card declines, 3DS failures, KYC issues, limits and bank name mismatches."
      },
      {
        "b": "Refunds go to the original method.",
        "t": "Failed purchases are reversed to the card or bank account used."
      },
      {
        "b": "Timing depends on your bank.",
        "t": "Card refunds can take several business days; bank transfers may take longer."
      }
    ],
    "blocks": [
      {
        "h": "Why transactions fail or get cancelled",
        "p": [
          "Payment can be declined by the card issuer for fraud or crypto restrictions, 3DS authentication can time out, KYC checks can require more documents or fail verification, or the purchase can exceed a limit for the payment method or region. Bank transfer orders may be cancelled if the sender name does not match the verified identity or if funds do not arrive within the time window."
        ],
        "table": {
          "head": [
            "Cause",
            "What to do"
          ],
          "rows": [
            [
              "Card declined or 3DS failed",
              "Try another card or method, check with your bank"
            ],
            [
              "KYC incomplete or failed",
              "Complete verification and resubmit documents"
            ],
            [
              "Limit exceeded",
              "Lower the amount or complete higher-tier verification"
            ],
            [
              "Name mismatch on bank transfer",
              "Use an account matching your verified name"
            ],
            [
              "Quote expired or link timed out",
              "Start a new purchase with a fresh quote"
            ]
          ]
        }
      },
      {
        "h": "Refund mechanics and timing",
        "p": [
          "If a payment was captured but the purchase failed, MoonPay initiates a refund to the original payment method. Card refunds are typically processed by MoonPay within a few business days but banks and card issuers may take up to a full billing cycle to show it on your statement. Bank transfer refunds depend on payment partners and banks and can take longer. Pending holds from failed attempts usually drop off on their own without needing a refund."
        ]
      },
      {
        "h": "What to check first",
        "p": [
          "Open the transaction details in MoonPay or the partner wallet app and note the transaction status and ID. If the status is failed or cancelled and the charge is posted rather than pending, contact MoonPay support with the transaction ID. Do not send crypto to an alternate address based on unsolicited messages; refunds follow the original payment method. If the charge is still pending, wait for the bank to clear it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Will I get a refund if my MoonPay purchase failed?",
        "a": "If your payment was captured for a failed or cancelled purchase, MoonPay generally refunds it to the original payment method."
      },
      {
        "q": "How long do MoonPay refunds take?",
        "a": "Timing depends on the payment method and bank: card refunds can take several business days and bank transfer refunds may take longer."
      },
      {
        "q": "Why do I see a pending charge after a failed purchase?",
        "a": "Card authorization holds from failed attempts can appear as pending charges and usually drop off automatically."
      },
      {
        "q": "Who should I contact for a MoonPay refund?",
        "a": "Contact MoonPay support with the transaction ID, or the partner wallet's support if you bought through a partner integration."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-moonpay-card-purchase-fee.html",
        "t": "MoonPay card fees",
        "d": "How fees and spreads are included in a MoonPay purchase."
      },
      {
        "h": "/qa/crypto-exchops-bank-card-declined-buying-crypto.html",
        "t": "Card declined buying crypto",
        "d": "Why banks and issuers decline crypto card purchases."
      },
      {
        "h": "/qa/crypto-exchops-onramper-aggregator-quotes.html",
        "t": "Onramper quote comparison",
        "d": "Trying another provider when a purchase fails."
      }
    ]
  },
  {
    "slug": "crypto-exchops-ramp-network-bank-vs-card-limit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · On-Ramp",
    "question": "How do Ramp Network's limits and KYC work for a first purchase?",
    "shortQ": "Ramp Network requires identity verification (KYC) for purchases, usually an ID document and selfie, and may take additional steps for higher amounts. First-purchase limits depend on the verification level, payment method and region: card purchases are instant but typically have lower limits, while bank transfers or open banking can support larger amounts after fuller verification. Limits are shown in the widget before checkout and can change with account history.",
    "title": "Ramp Network Limits, KYC and Payment Methods | AutoCat",
    "desc": "Ramp Network requires KYC, and limits depend on verification level, payment method and region. First purchases with cards are lower-limit; bank transfers allow larger amounts.",
    "keywords": "Ramp Network KYC, Ramp Network limits, Ramp Network first purchase limit, Ramp Network card vs bank, crypto on-ramp KYC verification",
    "lede": "Ramp Network is a fiat on-ramp integrated into wallets, exchanges and dApps. Users buy crypto through a hosted widget that handles payment and compliance. Because regulations require identity checks, your first purchase includes KYC, and the limits you can transact depend on how much verification you completed and which payment method you use.",
    "short": [
      {
        "b": "KYC is required.",
        "t": "Expect ID upload, selfie and sometimes address or source of funds checks."
      },
      {
        "b": "Limits vary by method.",
        "t": "Cards are instant with lower limits; bank transfers can be higher after verification."
      },
      {
        "b": "Limits show in the widget.",
        "t": "The quote screen displays current min and max for your account and region."
      }
    ],
    "blocks": [
      {
        "h": "KYC steps for a first purchase",
        "p": [
          "Typical verification asks for a government ID, a selfie or liveness check, and personal details such as name, date of birth and address. Higher limits or certain payment methods may require proof of address or source of funds. Verification timing ranges from minutes to a day depending on manual review. Your name on the payment method should match the verified identity."
        ],
        "table": {
          "head": [
            "Level or method",
            "Typical effect"
          ],
          "rows": [
            [
              "Basic KYC",
              "Enables small first purchases with card"
            ],
            [
              "Full or enhanced KYC",
              "Higher limits, bank transfers, additional documents"
            ],
            [
              "Card payment",
              "Instant delivery, higher fees, lower limits"
            ],
            [
              "Bank transfer or open banking",
              "Lower fees, larger limits, may take longer"
            ],
            [
              "Regional rules",
              "Available methods and limits differ by country"
            ]
          ]
        }
      },
      {
        "h": "Why first purchases have lower limits",
        "p": [
          "New accounts and new payment methods carry more fraud and chargeback risk, so providers cap early transactions. Limits can increase after successful purchases and payments history. Using a payment method in the same name as the verified account, paying from a bank account you own and completing liveness checks cleanly helps avoid holds."
        ]
      },
      {
        "h": "If a purchase is blocked",
        "p": [
          "Check the widget message for whether the limit, verification level or payment method is the problem. Complete remaining KYC steps, switch to another supported payment method or reduce the amount. For bank transfers, ensure the sender name matches and include any provided reference. If funds were deducted without a completed purchase, contact Ramp support with the transaction details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need KYC to use Ramp Network?",
        "a": "Yes. Ramp requires identity verification for purchases, typically an ID document, selfie and personal details, with extra checks for higher limits."
      },
      {
        "q": "What is the first purchase limit on Ramp Network?",
        "a": "Limits depend on your verification level, payment method and region; the widget shows the current minimum and maximum before you pay."
      },
      {
        "q": "Are Ramp Network bank transfer limits higher than card limits?",
        "a": "Usually yes. Bank-based methods tend to support larger amounts than cards, often after fuller verification."
      },
      {
        "q": "How long does Ramp Network KYC take?",
        "a": "Automated checks can finish within minutes, while manual review of documents may take longer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-moonpay-card-purchase-fee.html",
        "t": "MoonPay card fees",
        "d": "Comparing another on-ramp's fees and methods."
      },
      {
        "h": "/qa/crypto-exchops-banxa-partner-onramp-kyc.html",
        "t": "Banxa partner checkout and KYC",
        "d": "How another on-ramp handles partner checkout and identity checks."
      },
      {
        "h": "/qa/crypto-exchops-onramper-aggregator-quotes.html",
        "t": "Onramper quote comparison",
        "d": "Comparing Ramp with other providers through an aggregator."
      }
    ]
  },
  {
    "slug": "crypto-exchops-transak-bank-transfer-less-fee",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · On-Ramp",
    "question": "Why is Transak's bank transfer cheaper than a card purchase?",
    "shortQ": "Bank transfers use local payment rails and open banking, which cost far less to process than card payments. Cards add interchange, card network and chargeback risk fees that on-ramps pass into the quote, so Transak's card route prices higher. Bank transfers are cheaper but can take longer to arrive and may require the payment account name to match your verified identity.",
    "title": "Transak Payment Methods: Bank Transfer vs Card | AutoCat",
    "desc": "Transak bank transfers cost less than cards because they avoid card network, interchange and chargeback costs. Cards are faster but pricier; bank transfers may need name matching.",
    "keywords": "Transak bank transfer fee, Transak card vs bank transfer, Transak fees, why bank transfer cheaper crypto, Transak payment methods",
    "lede": "Transak supports several payment methods depending on country and currency: cards, Apple Pay or Google Pay, open banking and bank transfers. The fee difference is mostly about payment network economics. Cards carry high processing and dispute costs, while bank transfers settle directly between banks with lower fees, which Transak reflects in the quote.",
    "short": [
      {
        "b": "Bank rails are cheaper to process.",
        "t": "Open banking and bank transfers avoid card network fees and chargeback costs."
      },
      {
        "b": "Cards cost more but are instant.",
        "t": "Card purchases deliver quickly but carry higher processing fees in the quote."
      },
      {
        "b": "Bank transfers can be slower.",
        "t": "Timing varies by rail and region, and the account name must match verification."
      }
    ],
    "blocks": [
      {
        "h": "Why the price gap exists",
        "p": [
          "When you pay by card, the on-ramp pays interchange and scheme fees to the card issuer and network, and absorbs fraud and chargeback risk, which is high for crypto. Bank transfers and open banking payments use cheaper rails and have lower dispute rates. Transak adds its own fee and any network fee, so the same fiat amount buys more crypto through a bank route."
        ],
        "table": {
          "head": [
            "Method",
            "Cost",
            "Speed",
            "Notes"
          ],
          "rows": [
            [
              "Card",
              "Higher fees",
              "Usually instant",
              "Chargeback risk priced in"
            ],
            [
              "Apple Pay / Google Pay",
              "Similar to card",
              "Instant",
              "Card funding underneath"
            ],
            [
              "Open banking",
              "Lower fees",
              "Minutes to hours",
              "Pay directly from bank app"
            ],
            [
              "Bank transfer",
              "Lower fees",
              "Can take longer",
              "Name must match verified identity"
            ]
          ]
        }
      },
      {
        "h": "Where the quote appears",
        "p": [
          "Transak's widget shows the payment methods available for your region and the crypto amount you will receive for each. Compare the received crypto amount, not just the percent. Limits also differ by method, with bank transfers often allowing higher amounts after verification. Test a small purchase first if you are unsure."
        ]
      },
      {
        "h": "Pitfalls with bank transfers",
        "p": [
          "Sending from an account whose name does not match your verified identity can cause delays or rejection. Missing the payment reference, if one is given, can delay crediting. Some banks process bank transfers only on business days, so weekend purchases wait until Monday. If a transfer is stuck, contact Transak support with the order ID and proof of payment."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is Transak bank transfer cheaper than card?",
        "a": "Bank payments avoid card network, interchange and chargeback costs, so on-ramps can offer lower fees for bank-based methods."
      },
      {
        "q": "Is Transak bank transfer slower than card?",
        "a": "Often yes. Card purchases are usually instant, while bank transfers and open banking can take minutes to hours or longer depending on rails and banks."
      },
      {
        "q": "Can I use any bank account for Transak?",
        "a": "Your payment account name should match your verified identity, and the bank must be supported for your region and currency."
      },
      {
        "q": "How do I compare Transak payment methods?",
        "a": "Look at the crypto amount the widget quotes for each method with the same fiat amount; the difference reflects fees and spread."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-moonpay-card-purchase-fee.html",
        "t": "MoonPay card fees",
        "d": "How card processing costs shape on-ramp quotes."
      },
      {
        "h": "/qa/crypto-exchops-ramp-network-bank-vs-card-limit.html",
        "t": "Ramp Network limits and KYC",
        "d": "Card versus bank limits on another on-ramp."
      },
      {
        "h": "/qa/crypto-exchops-sepa-transfer-crypto-exchange-time.html",
        "t": "SEPA transfer timing to exchanges",
        "d": "How long bank transfers take to reach exchanges in Europe."
      }
    ]
  },
  {
    "slug": "crypto-exchops-banxa-partner-onramp-kyc",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · On-Ramp",
    "question": "Who is Banxa and why does a wallet send me to its checkout?",
    "shortQ": "Banxa is a fiat on-ramp and off-ramp provider that wallets, exchanges and dApps embed so users can buy crypto with cards or bank transfers. When your wallet opens Banxa checkout, Banxa handles payment processing, identity verification (KYC) and compliance, then sends the purchased crypto to the wallet address you specified. Fees, limits and available payment methods are set by Banxa and the partner for your region.",
    "title": "Banxa On-Ramp: Partner Checkout and KYC | AutoCat",
    "desc": "Banxa is a fiat on-ramp provider used by wallets and exchanges. At Banxa checkout you complete KYC and payment, and Banxa delivers crypto to your specified wallet address.",
    "keywords": "Banxa on-ramp, Banxa KYC, Banxa checkout wallet, what is Banxa, Banxa fees and limits, Banxa partner",
    "lede": "Banxa is a payment and compliance provider that powers buy-crypto flows inside third-party wallets and apps. Instead of the wallet handling fiat and identity checks itself, it redirects the user to a Banxa-hosted or embedded checkout. Banxa runs KYC, processes the card or bank payment and sends crypto on chain to the address provided by the partner wallet.",
    "short": [
      {
        "b": "Banxa is a regulated on-ramp.",
        "t": "It handles fiat payment, KYC and compliance for partner wallets."
      },
      {
        "b": "KYC happens at Banxa.",
        "t": "You verify identity with Banxa, not the wallet, and may need to do it again with a different provider."
      },
      {
        "b": "Deliver to your wallet address.",
        "t": "Confirm the destination address and network in checkout; wrong address means lost funds."
      }
    ],
    "blocks": [
      {
        "h": "What happens during Banxa checkout",
        "p": [
          "The wallet passes the destination address, asset, chain and amount to Banxa. Banxa shows available payment methods, fees and limits for your country, asks for identity verification if needed, and processes the payment. After successful payment it sends the crypto on chain to the address from the partner session. You should see a Banxa order ID and status page for tracking."
        ],
        "table": {
          "head": [
            "Step",
            "Handled by"
          ],
          "rows": [
            [
              "Choose amount and asset",
              "Partner wallet"
            ],
            [
              "Payment methods, fees, limits",
              "Banxa"
            ],
            [
              "KYC identity verification",
              "Banxa"
            ],
            [
              "Fiat payment processing",
              "Banxa and payment partners"
            ],
            [
              "Crypto delivery on chain",
              "Banxa to wallet address"
            ]
          ]
        }
      },
      {
        "h": "Fees and limits",
        "p": [
          "Banxa charges a service fee and payment processing cost included in the quote, and limits depend on verification level, payment method and region. Card payments usually cost more and have lower limits; bank transfers can be cheaper and higher limit but slower. Some partner wallets add their own fee on top, so compare the final crypto amount shown in checkout."
        ]
      },
      {
        "h": "Safety and support",
        "p": [
          "Make sure the checkout URL belongs to Banxa or opens inside the official wallet app, and never share verification codes or seed phrases with anyone at checkout. Verify the destination address and network before paying; crypto sent to a wrong address or network may be unrecoverable. For order issues, use the Banxa support link with your Banxa order ID; the wallet may only see the order status passed to it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Banxa?",
        "a": "Banxa is a fiat on-ramp and off-ramp provider that wallets and exchanges use to let users buy crypto with cards or bank transfers while Banxa handles KYC and payment."
      },
      {
        "q": "Why does my wallet send me to Banxa?",
        "a": "The wallet uses Banxa as a payment partner rather than running its own fiat on-ramp."
      },
      {
        "q": "Do I need to do KYC with Banxa?",
        "a": "Yes. Banxa performs identity verification and compliance checks; verification may be reused for later Banxa orders but not with other providers."
      },
      {
        "q": "Who do I contact for a Banxa order problem?",
        "a": "Banxa support with the Banxa order ID; the partner wallet can see the order status but Banxa processes payment and delivery."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-ramp-network-bank-vs-card-limit.html",
        "t": "Ramp Network limits and KYC",
        "d": "How another on-ramp handles verification and payment methods."
      },
      {
        "h": "/qa/crypto-exchops-onramper-aggregator-quotes.html",
        "t": "Onramper aggregator quotes",
        "d": "Comparing Banxa and other providers in one widget."
      },
      {
        "h": "/qa/crypto-exchops-coinbase-onramp-fiat-usdc-base.html",
        "t": "Coinbase Onramp to USDC on Base",
        "d": "Another partner on-ramp flow delivering stablecoins on chain."
      }
    ]
  },
  {
    "slug": "crypto-exchops-onramper-aggregator-quotes",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · On-Ramp",
    "question": "How does an on-ramp aggregator like Onramper compare quotes?",
    "shortQ": "An on-ramp aggregator sends your amount, currency, asset, country and payment method to multiple on-ramp providers in real time and compares the crypto amount each would deliver after fees. It then routes you to the best option's checkout, where that provider handles KYC and payment. Aggregators can save money on fees and limits, but quotes change quickly and the chosen provider's KYC and support still apply.",
    "title": "Onramper Aggregator: Comparing On-Ramp Quotes | AutoCat",
    "desc": "Onramper aggregates fiat on-ramp quotes from multiple providers in real time, comparing fees, limits and delivery. The selected provider then handles KYC, payment and support.",
    "keywords": "Onramper aggregator, crypto on-ramp aggregator, compare on-ramp quotes, Onramper fees, best crypto on-ramp rate, on-ramp widget API",
    "lede": "On-ramp fees and limits differ widely by provider, country and payment method. Aggregators like Onramper query many providers at once and present a ranked list of quotes so users and wallet partners can pick the best one. The aggregator itself does not process your payment; it routes the session to the selected provider's flow, where identity checks and fiat processing happen.",
    "short": [
      {
        "b": "Compares providers in real time.",
        "t": "It queries many on-ramps for the same amount and shows the crypto each delivers."
      },
      {
        "b": "Quotes include fees and limits.",
        "t": "Ranking reflects effective cost and whether your amount is within each provider's limits."
      },
      {
        "b": "Selected provider handles KYC.",
        "t": "Payment, verification and support happen at the chosen on-ramp, not the aggregator."
      }
    ],
    "blocks": [
      {
        "h": "How the comparison works",
        "p": [
          "The aggregator passes your inputs such as fiat currency, amount, crypto asset, network, country and payment method to each integrated provider. It normalizes quotes into the crypto amount received and filters out providers that do not support that combination or where your amount is outside limits. The user then sees the best net rate and alternatives based on speed or payment method."
        ],
        "table": {
          "head": [
            "Input",
            "Affects"
          ],
          "rows": [
            [
              "Fiat amount and currency",
              "Provider quote and limit eligibility"
            ],
            [
              "Crypto asset and network",
              "Supported tokens, chains and network fees"
            ],
            [
              "Country",
              "Available providers, payment methods and KYC rules"
            ],
            [
              "Payment method",
              "Fee level and speed (card versus bank)"
            ],
            [
              "Provider KYC status",
              "Some providers may require full verification first"
            ]
          ]
        }
      },
      {
        "h": "Why the cheapest quote is not always best",
        "p": [
          "A quote can change between comparison and checkout because crypto prices and provider fees move. A provider with a slightly worse rate may be faster, have higher limits, accept your card, or have simpler KYC. Some providers collect a spread in the rate rather than a separate fee, so the aggregator's normalized amount received is the number to compare, not advertised fee percentages."
        ]
      },
      {
        "h": "For wallet developers",
        "p": [
          "Integrating an aggregator widget or API gives coverage of many on-ramps without separate contracts. You pass the destination wallet address, asset and network, and the partner ID for fee sharing. Check how quotes are refreshed and whether the widget shows limits per provider, and keep your own fallback link in case an aggregator or provider is unavailable."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Onramper compare on-ramp quotes?",
        "a": "It queries multiple providers with your amount, currency, asset, country and payment method, then compares the crypto amount each delivers after fees."
      },
      {
        "q": "Who handles KYC when using Onramper?",
        "a": "The on-ramp provider you select handles KYC, payment processing and customer support; Onramper routes the session."
      },
      {
        "q": "Is Onramper free for users?",
        "a": "The aggregator may earn partner fees from providers, and the provider's quoted fees apply; compare the final crypto amount received."
      },
      {
        "q": "Why did the Onramper quote change at checkout?",
        "a": "Crypto prices, provider fees and limits change in real time, and the final provider checkout shows the current rate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-moonpay-card-purchase-fee.html",
        "t": "MoonPay fee breakdown",
        "d": "What makes up a provider quote."
      },
      {
        "h": "/qa/crypto-exchops-ramp-network-bank-vs-card-limit.html",
        "t": "Ramp Network limits and KYC",
        "d": "A provider you might be routed to from an aggregator."
      },
      {
        "h": "/qa/crypto-exchops-banxa-partner-onramp-kyc.html",
        "t": "Banxa partner on-ramp",
        "d": "Another provider commonly offered in aggregators."
      }
    ]
  },
  {
    "slug": "crypto-exchops-coinbase-onramp-fiat-usdc-base",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · On-Ramp",
    "question": "How does Coinbase Onramp move a user from fiat to USDC on Base?",
    "shortQ": "Coinbase Onramp lets partner apps send users through Coinbase's fiat on-ramp flow: the user enters an amount, chooses a payment method such as debit card or bank transfer, completes Coinbase KYC and pays, and USDC is delivered to the specified wallet address on Base. Integrators use Onramp API or widget with a session token, and fees include Coinbase's on-ramp fee plus payment and network costs.",
    "title": "Coinbase Onramp: Fiat to USDC on Base Flow | AutoCat",
    "desc": "Coinbase Onramp lets partner apps convert fiat to USDC on Base. Users complete Coinbase KYC and payment, then USDC is sent to the destination address on Base. Integrator flow and fees.",
    "keywords": "Coinbase Onramp USDC Base, Coinbase Onramp API, fiat to USDC Base, Coinbase onramp widget session token, onramp to Base network",
    "lede": "Coinbase Onramp is an API and hosted flow for apps, wallets and developers to let users buy stablecoins directly on chain. For USDC on Base, Coinbase handles fiat collection, identity verification and conversion, then sends native USDC on the Base network to the user's address. The partner creates a session with the destination address and asset, opens the flow, and listens for status updates.",
    "short": [
      {
        "b": "Partner creates an onramp session.",
        "t": "The app provides destination address, asset USDC, network Base and amount options."
      },
      {
        "b": "User completes Coinbase KYC and payment.",
        "t": "The hosted flow handles identity verification, card or bank payment and conversion."
      },
      {
        "b": "USDC arrives on Base.",
        "t": "Coinbase sends USDC to the specified Base address; fees include Coinbase and payment costs."
      }
    ],
    "blocks": [
      {
        "h": "The flow step by step",
        "p": [
          "The app calls the Onramp API to create a session token with parameters such as destination address, asset USDC, network base, fiat currency and amount or preset options. It opens the Coinbase Onramp widget or redirects the user with the token. The user logs in or creates a Coinbase account, verifies identity, selects a payment method and confirms the purchase. Coinbase converts the fiat to USDC and sends it on Base to the specified address."
        ],
        "table": {
          "head": [
            "Step",
            "Who does it"
          ],
          "rows": [
            [
              "Create session token with address and asset",
              "Partner app via Onramp API"
            ],
            [
              "Open widget or redirect",
              "Partner app"
            ],
            [
              "KYC and payment",
              "User in Coinbase Onramp flow"
            ],
            [
              "Convert fiat to USDC and send on Base",
              "Coinbase"
            ],
            [
              "Transaction status updates",
              "Coinbase events or API polling"
            ]
          ]
        },
        "code": {
          "lines": [
            "// conceptual session creation (see Coinbase Onramp docs for exact fields)",
            "POST /v1/onramp/token { partnerUserId, addresses: [{ address: baseWallet, blockchains: [\"base\"] }], assets: [\"USDC\"] }",
            "// open widget with the sessionToken, then track status by transaction hash or order id"
          ]
        }
      },
      {
        "h": "Fees and limits",
        "p": [
          "Users pay Coinbase's on-ramp fee plus payment method costs and any network fee. Limits depend on the user's verification level, payment method and region. Debit card purchases are usually instant but cost more; bank transfers may be cheaper with longer settlement. Keep the destination address and network fixed during the session; Base must be supported for the asset."
        ]
      },
      {
        "h": "Integrator considerations",
        "p": [
          "Generate a fresh session token per user and destination, never reuse a token for a different wallet. Show clear confirmation of the destination address and Base network. Handle status callbacks or poll order status to update the UI. Provide support paths for failed payments, KYC delays and wrong address cases, and test with Coinbase's sandbox or test configuration before production."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Coinbase Onramp work for USDC on Base?",
        "a": "A partner app creates an onramp session with the user's Base address and USDC asset; the user completes Coinbase KYC and payment, and Coinbase sends USDC on Base to that address."
      },
      {
        "q": "Do users need a Coinbase account for Coinbase Onramp?",
        "a": "Yes. The hosted flow uses Coinbase identity verification and payment methods, so users complete KYC in Coinbase's on-ramp experience."
      },
      {
        "q": "What fees apply to Coinbase Onramp?",
        "a": "Coinbase's on-ramp fee, payment method processing costs and network fees; the widget shows the final amount before confirmation."
      },
      {
        "q": "Which network should be used for USDC in Coinbase Onramp?",
        "a": "For this flow, Base, where USDC is native on chain; the destination address must be on Base and supported by the session."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bank-card-declined-buying-crypto.html",
        "t": "Card declined buying crypto",
        "d": "Why debit cards fail during on-ramp payments."
      },
      {
        "h": "/qa/crypto-exchops-onramper-aggregator-quotes.html",
        "t": "Onramper quote comparison",
        "d": "Comparing Coinbase Onramp with other providers."
      },
      {
        "h": "/qa/crypto-exchops-banxa-partner-onramp-kyc.html",
        "t": "Banxa partner checkout",
        "d": "Another partner on-ramp flow with hosted KYC."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bank-card-declined-buying-crypto",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Cards",
    "question": "Why was my debit card declined when buying crypto?",
    "shortQ": "Cards often decline crypto purchases because the issuer blocks crypto merchants (category code 6051 or crypto MCC), 3DS or SCA authentication fails, the bank has fraud rules for crypto, or you hit card limits or insufficient funds. Prepaid, corporate or virtual cards may be unsupported, and billing address or name mismatches fail checks. Try completing 3DS, ask the bank to allow the purchase, or use a different card or bank transfer.",
    "title": "Card Declined for Crypto: 3DS, MCC and Bank Blocks | AutoCat",
    "desc": "Debit card crypto purchases decline due to bank blocks, crypto merchant codes, 3DS failures, limits, prepaid card restrictions or identity mismatches. How to fix each.",
    "keywords": "debit card declined buying crypto, card declined coinbase moonpay, 3DS crypto purchase failed, merchant code 6051 crypto, bank blocks crypto card",
    "lede": "Crypto on-ramps rely on card processors and issuing banks. Many banks restrict or block card transactions to crypto merchants because of fraud and chargeback risk, or flag them with fraud rules. Declines can happen before 3DS, during authentication or after payment. The on-ramp usually returns a generic decline message, so you need to distinguish issuer blocks from authentication, limit and data problems.",
    "short": [
      {
        "b": "Banks often block crypto merchants.",
        "t": "Issuers flag crypto category codes as high risk or enforce crypto purchase restrictions."
      },
      {
        "b": "3DS authentication may fail.",
        "t": "Failed or timed-out 3DS or SCA causes declines even when funds are available."
      },
      {
        "b": "Check limits, card type and data.",
        "t": "Prepaid or corporate cards, limits and mismatched name or address can fail."
      }
    ],
    "blocks": [
      {
        "h": "Common decline reasons",
        "p": [
          "Issuer fraud or crypto policy blocks are the most common. Card-not-present risk rules may require strong authentication (3DS or SCA), and if the authentication fails or times out, the purchase is declined. Spending limits, available balance or credit limit can also block. Some card types such as prepaid or gift cards are not supported, and billing details must match the card and verified identity."
        ],
        "table": {
          "head": [
            "Reason",
            "Fix"
          ],
          "rows": [
            [
              "Bank blocks crypto merchant",
              "Call the issuer to allow the transaction or try another bank or card"
            ],
            [
              "3DS or SCA failed",
              "Complete the bank authentication prompt within time"
            ],
            [
              "Limit or insufficient funds",
              "Lower the amount or use another payment method"
            ],
            [
              "Prepaid or corporate card",
              "Use a personal debit card or bank transfer"
            ],
            [
              "Name or billing mismatch",
              "Match cardholder and billing address to verified identity"
            ],
            [
              "Repeated failed attempts",
              "Wait, because issuers may block the card, then retry"
            ]
          ]
        }
      },
      {
        "h": "Reading the decline message",
        "p": [
          "The on-ramp's message may say card declined, 3DS failed or not supported. Check your bank app notifications and SMS because issuers often send a fraud alert asking you to confirm the transaction. If the bank confirms it is allowing crypto purchases, the issue may be the card type or the payment processor's risk rules."
        ]
      },
      {
        "h": "Alternatives and bank transfer",
        "p": [
          "Bank transfers and open banking avoid card blocks entirely and often cost less, though they can be slower. Some regions allow account-to-account payments approved in your bank app. For recurring purchases, bank-based methods are more reliable than cards, which tend to be blocked on repeated crypto transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my debit card get declined when buying crypto?",
        "a": "Issuers often block crypto merchants for risk, 3DS authentication may fail, or limits, card type and name mismatches can decline the payment."
      },
      {
        "q": "What is merchant category code 6051?",
        "a": "A card category code for quasi-cash and crypto-related merchants; some banks restrict or block transactions under it."
      },
      {
        "q": "How do I fix a 3DS decline?",
        "a": "Stay in the authentication prompt until it completes, check your bank app for approval requests and ensure your phone number or app for 3DS is active."
      },
      {
        "q": "Does calling my bank help?",
        "a": "Yes. The issuer can confirm whether it blocks crypto purchases or suspected fraud, and may allow the transaction or lift a block."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-moonpay-transaction-failed-refund.html",
        "t": "MoonPay failed purchase and refunds",
        "d": "What happens after a declined or failed on-ramp purchase."
      },
      {
        "h": "/qa/crypto-exchops-sepa-transfer-crypto-exchange-time.html",
        "t": "SEPA transfer timing",
        "d": "Using bank transfer instead of cards to fund exchanges."
      },
      {
        "h": "/qa/crypto-exchops-coinbase-onramp-fiat-usdc-base.html",
        "t": "Coinbase Onramp to USDC on Base",
        "d": "Card and bank payment inside an on-ramp flow."
      }
    ]
  },
  {
    "slug": "crypto-exchops-sepa-transfer-crypto-exchange-time",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Bank Transfer",
    "question": "How long does a SEPA transfer take to reach a crypto exchange?",
    "shortQ": "A SEPA credit transfer usually reaches a crypto exchange within the same or next business day, and SEPA Instant can arrive in minutes if both banks and the exchange support it. Timing depends on cut-off times, weekends and holidays and the exchange's crediting process. Include the exact reference or memo code the exchange provides, because missing or wrong references delay automatic crediting.",
    "title": "SEPA to Crypto Exchange: Timing and Reference | AutoCat",
    "desc": "SEPA transfers to crypto exchanges usually take hours to one business day, or minutes with SEPA Instant. Use the exchange's exact reference, mind cut-offs and wait for crediting after arrival.",
    "keywords": "SEPA transfer crypto exchange time, SEPA instant crypto, SEPA deposit exchange pending, SEPA reference code missing, Kraken Bitstamp SEPA deposit",
    "lede": "SEPA is the euro bank transfer system used across the EU and EEA. Most crypto exchanges provide euro deposit accounts via a bank partner with a personalized IBAN or a shared IBAN plus a reference code. A standard SEPA transfer is typically processed within one business day, while SEPA Instant transfers can settle in seconds to minutes, subject to bank support and limits.",
    "short": [
      {
        "b": "Usually hours to next business day.",
        "t": "Regular SEPA credits arrive within one business day after cut-off and weekends."
      },
      {
        "b": "SEPA Instant can be minutes.",
        "t": "If both banks and the exchange support instant payments, funds can arrive quickly."
      },
      {
        "b": "Reference must match.",
        "t": "Missing or wrong memo codes delay manual matching and crediting."
      }
    ],
    "blocks": [
      {
        "h": "Typical timelines",
        "p": [
          "SEPA credit transfers are processed on banking business days. Transfers sent before the bank's cut-off often arrive the same day or next morning; transfers sent after cut-off, on weekends or holidays are processed the next business day. SEPA Instant operates 24/7 with lower amount limits and not every bank or exchange supports it. Exchanges may also hold deposits for compliance checks before crediting."
        ],
        "table": {
          "head": [
            "Method",
            "Typical timing",
            "Notes"
          ],
          "rows": [
            [
              "SEPA credit transfer",
              "Hours to 1 business day",
              "Cut-off times and weekends delay"
            ],
            [
              "SEPA Instant",
              "Seconds to minutes",
              "Bank and exchange must support; limits apply"
            ],
            [
              "Exchange internal crediting",
              "Up to hours after arrival",
              "May be manual or delayed by compliance"
            ],
            [
              "Missing reference",
              "Days for manual matching",
              "Contact exchange support with proof"
            ]
          ]
        }
      },
      {
        "h": "Making sure it credits",
        "p": [
          "Use the exact beneficiary name, IBAN and reference or memo the exchange gives for euro deposits, and send from a bank account in your own name. Do not include words like crypto in the memo field. If the exchange assigns a personal IBAN, use it; if it uses a shared IBAN, the reference code identifies your account. Save the transfer receipt and send it to support if the deposit has not credited after a business day."
        ]
      },
      {
        "h": "Why deposits stay pending",
        "p": [
          "Bank holidays in the sender's or exchange partner's country, incorrect references, name mismatches and compliance review all add delay. Transfers sent from a third-party account may be returned. If your bank supports SEPA Instant, check whether the exchange also accepts instant transfers and whether there is a minimum deposit; small deposits below the minimum can be slow to process or returned."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does SEPA take to reach a crypto exchange?",
        "a": "Typically within the same or next banking business day, or minutes with SEPA Instant where supported."
      },
      {
        "q": "Why is my SEPA deposit to an exchange still pending?",
        "a": "Transfers after cut-off, on weekends or holidays process the next business day; missing references or compliance checks can delay crediting further."
      },
      {
        "q": "What reference should I include for a SEPA crypto deposit?",
        "a": "Use the exact reference or memo code the exchange provides for your euro deposit account."
      },
      {
        "q": "Can I send SEPA from a joint or third-party account?",
        "a": "Usually not; exchanges typically require the sender name to match your verified account name."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-ach-transfer-exchange-reversal.html",
        "t": "ACH transfers and reversals",
        "d": "How US bank transfers to exchanges differ from SEPA."
      },
      {
        "h": "/qa/crypto-exchops-bank-card-declined-buying-crypto.html",
        "t": "Card declined buying crypto",
        "d": "Why bank transfer can be more reliable than cards."
      },
      {
        "h": "/qa/crypto-exchops-kraken-eorder-insufficient-funds.html",
        "t": "Kraken insufficient funds",
        "d": "Order errors that can occur before a bank deposit arrives."
      }
    ]
  },
  {
    "slug": "crypto-exchops-ach-transfer-exchange-reversal",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Bank Transfer",
    "question": "Why can an ACH transfer to a crypto exchange be reversed months later?",
    "shortQ": "US ACH transfers are governed by NACHA rules that give consumers dispute and return rights: a bank can return or reverse a transfer for reasons such as unauthorized payment claims, insufficient funds or wrong account, and dispute windows can extend up to about 60 days for consumer claims. Crypto exchanges therefore treat recent ACH deposits as provisional and may freeze accounts or holdings if a reversal or bank dispute arrives.",
    "title": "Crypto ACH Reversals: Why Banks Can Claw Back | AutoCat",
    "desc": "ACH transfers to crypto exchanges can be reversed or disputed under NACHA consumer protection rules, even after crypto is delivered. Why ACH is not irreversible and how exchanges respond.",
    "keywords": "ACH reversal crypto exchange, ACH chargeback bitcoin, crypto exchange ACH clawback, NACHA unauthorized payment crypto, why ACH reversible crypto",
    "lede": "ACH is a pull or push bank transfer system in the US that is not designed to be irreversible like a wire. NACHA rules let a receiving bank return ACH entries within certain return windows and let consumers dispute unauthorized payments. Scammers sometimes exploit this by buying crypto with ACH and claiming the transfer was unauthorized, which is why exchanges use delays, holds and monitoring for ACH deposits.",
    "short": [
      {
        "b": "ACH has return and dispute rules.",
        "t": "Banks can return entries for insufficient funds, wrong account or consumer claims."
      },
      {
        "b": "Consumers can dispute unauthorized items.",
        "t": "Claims may come weeks after the transfer, so funds are not immediately final."
      },
      {
        "b": "Exchanges hold ACH deposits.",
        "t": "Recent ACH buys may have withdrawal holds or freezes if disputes occur."
      }
    ],
    "blocks": [
      {
        "h": "How ACH reversals work",
        "p": [
          "ACH entries can be returned by the receiver bank for reasons coded like insufficient funds, closed account or unauthorized. Under consumer protection rules, a consumer can assert that an ACH debit was unauthorized, and banks can initiate a dispute which may be processed even after funds were credited. Timing varies from a few days for standard returns to longer consumer dispute windows, and scammers sometimes claim theft weeks later."
        ],
        "table": {
          "head": [
            "Scenario",
            "What happens"
          ],
          "rows": [
            [
              "Insufficient funds at bank",
              "ACH return within days, exchange reverses credit"
            ],
            [
              "Consumer claims unauthorized",
              "Bank dispute process; exchange may freeze account"
            ],
            [
              "Exchange fraud review",
              "Withdrawal holds on recent ACH buys"
            ],
            [
              "Legitimate mistaken transfer",
              "Bank and exchange cooperate on return"
            ]
          ]
        }
      },
      {
        "h": "Why exchanges respond with holds",
        "p": [
          "When an ACH deposit is later reversed, the exchange may have already delivered crypto to the user. If the user sold or withdrew it, the exchange bears the loss unless it can recover funds. To limit this, exchanges place holds on ACH-funded purchases, restrict immediate withdrawals, monitor for patterns typical of fraud and cooperate with banks, sometimes freezing accounts during investigation."
        ]
      },
      {
        "h": "Using ACH safely",
        "p": [
          "Only use bank accounts you own and control, keep enough balance for the transfer, and avoid sharing bank credentials with apps or third parties. Expect that ACH deposits may take several business days to clear fully. For large or urgent purchases, consider wire transfers or on-ramp bank payments where timing is clearer. If a dispute arises, contact the exchange and bank with documentation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an ACH transfer to a crypto exchange be reversed?",
        "a": "Yes. ACH entries can be returned by banks and disputed under consumer protection rules, so ACH deposits are not as final as wire transfers."
      },
      {
        "q": "How long after an ACH transfer can a bank reverse it?",
        "a": "Standard returns happen within days, but consumer unauthorized-claim disputes can arrive weeks later, within the dispute windows allowed by NACHA rules."
      },
      {
        "q": "Why did my crypto exchange freeze my account after an ACH deposit?",
        "a": "The exchange may be investigating a reversal, dispute or fraud pattern related to the ACH funding."
      },
      {
        "q": "Is ACH safer than card for buying crypto?",
        "a": "ACH is usually cheaper than cards and avoids card blocks, but it carries reversal risk and holds; use an account you own and keep records."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-sepa-transfer-crypto-exchange-time.html",
        "t": "SEPA transfer timing",
        "d": "European bank transfers and exchange crediting."
      },
      {
        "h": "/qa/crypto-exchops-bank-card-declined-buying-crypto.html",
        "t": "Card declined buying crypto",
        "d": "Card payment issues when funding exchanges."
      },
      {
        "h": "/qa/crypto-exchops-crypto-payment-chargeback-reversal.html",
        "t": "Crypto payment chargebacks",
        "d": "How reversals work for merchant crypto payments."
      }
    ]
  },
  {
    "slug": "crypto-exchops-wise-revolut-exchange-reference-memo",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Bank Transfer",
    "question": "What reference should I put on a Wise or Revolut transfer to an exchange?",
    "shortQ": "Put exactly the reference or memo code the exchange provides for its deposit account, character for character, in the recipient reference field. If the exchange gives you a personal IBAN, the reference is still useful; if it uses a shared IBAN, the reference identifies your account and is mandatory. Send from an account in your own verified name, avoid words like crypto or bitcoin in the note, and keep the transfer receipt.",
    "title": "Wise and Revolut to Exchange: Reference Memo | AutoCat",
    "desc": "When funding an exchange with Wise or Revolut, copy the exchange's exact deposit reference into the recipient reference field. Missing references delay or prevent automatic crediting.",
    "keywords": "Wise crypto exchange reference, Revolut transfer to exchange memo, exchange deposit reference code, Wise reference to recipient, Revolut reference crypto exchange",
    "lede": "Exchanges such as Kraken, Bitstamp, Coinbase and others accept bank transfers through Wise or Revolut in supported currencies. The exchange's deposit instructions include a beneficiary name, IBAN and a reference code. That reference is how the exchange's banking partner matches the incoming transfer to your account, especially when the IBAN is shared among many customers. Wise and Revolut give you a reference or note field for the recipient, and that is where the code goes.",
    "short": [
      {
        "b": "Copy the reference exactly.",
        "t": "Use the exchange's reference or memo code in the recipient reference field without edits."
      },
      {
        "b": "Sender name must match.",
        "t": "Transfers from accounts in someone else's name may be returned or held."
      },
      {
        "b": "Keep the receipt.",
        "t": "Transfer ID and proof help support credit stuck deposits."
      }
    ],
    "blocks": [
      {
        "h": "Where to put the reference on each app",
        "p": [
          "On Wise, add the exchange beneficiary using the exact account details from the exchange, then put the exchange's reference code in the reference field for the recipient. On Revolut, when adding a bank recipient or sending a transfer, enter the same code in the reference field. Make sure no app-added text or additional notes overwrite or truncate the code, especially with strict reference length limits."
        ],
        "table": {
          "head": [
            "Field",
            "What to enter"
          ],
          "rows": [
            [
              "Recipient name and IBAN",
              "Exactly as shown in exchange deposit instructions"
            ],
            [
              "Reference or memo",
              "Exchange's exact reference code"
            ],
            [
              "Amount",
              "Within exchange minimum and maximum"
            ],
            [
              "Sender",
              "Your own verified Wise or Revolut account in your name"
            ],
            [
              "Notes",
              "Avoid mentioning crypto or trading in free-text notes"
            ]
          ]
        }
      },
      {
        "h": "Common problems",
        "p": [
          "Wise and Revolut sometimes ask the sender to confirm the purpose of a transfer to a crypto exchange; answer truthfully as your own account funding. Transfers from a joint account, a business account not matching the exchange account type or a third party can be rejected or held for compliance. If the exchange uses a shared IBAN and the reference is missing, staff must match the payment manually, which can take days."
        ]
      },
      {
        "h": "If a deposit does not credit",
        "p": [
          "First confirm the transfer was actually sent with the exact reference from your Wise or Revolut receipt. Exchanges usually credit after bank arrival and sometimes after internal compliance checks. If it has not credited after one or two business days, contact exchange support with the transfer ID, amount, sender name and the reference used. Do not send a second transfer expecting automatic matching for the first."
        ]
      }
    ],
    "faq": [
      {
        "q": "What reference do I use when sending from Wise to a crypto exchange?",
        "a": "The exact reference or memo code the exchange shows in its deposit instructions, entered in Wise's reference field for the recipient."
      },
      {
        "q": "Do Revolut transfers to exchanges need a reference?",
        "a": "Yes, whenever the exchange provides one, especially for shared IBANs where the reference identifies your account."
      },
      {
        "q": "Can I send from someone else's Wise account?",
        "a": "Usually not recommended; exchanges generally require the sender name to match your verified account name, and mismatched transfers can be returned or held."
      },
      {
        "q": "What if I forgot the reference?",
        "a": "Contact exchange support with your transfer receipt and ID; manual matching is possible but slower."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-sepa-transfer-crypto-exchange-time.html",
        "t": "SEPA transfer timing to exchanges",
        "d": "How long bank transfers take and why references matter."
      },
      {
        "h": "/qa/crypto-exchops-ach-transfer-exchange-reversal.html",
        "t": "ACH transfer reversals",
        "d": "Bank transfer risks when funding exchanges in the US."
      },
      {
        "h": "/qa/crypto-exchops-bybit-card-available-balance-funding.html",
        "t": "Bybit Card funding account",
        "d": "Moving funds between accounts within an exchange."
      }
    ]
  },
  {
    "slug": "crypto-exchops-crypto-card-settlement-purchase",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Crypto Cards",
    "question": "How does a crypto debit card settle a purchase against my balance?",
    "shortQ": "At checkout the card network authorizes the fiat purchase amount, and the card issuer places a hold for that amount in your card account. In debit mode the issuer converts the needed crypto or stablecoin from your card balance at the conversion rate plus fees when the transaction settles, which can be at authorization or later. Pending holds reduce available balance immediately; final crypto debited may differ slightly if price moves before settlement.",
    "title": "Crypto Debit Cards: How Spending Settles | AutoCat",
    "desc": "A crypto debit card authorizes purchases in fiat and converts your crypto or stablecoin balance at settlement. Pending holds, conversion spread and timing affect how much crypto is debited.",
    "keywords": "crypto debit card settlement, how crypto card works, crypto card authorization hold, crypto card conversion rate, crypto card pending transaction",
    "lede": "Crypto cards look like ordinary Visa or Mastercard at merchants but are funded by crypto or stablecoin balances. The card issuer or program manager holds the balance and handles conversion. When you tap or pay online, the merchant requests a fiat amount, the issuer authorizes it and reserves funds, and the conversion to crypto plus fees happens according to the issuer's model, either immediately or when the transaction clears.",
    "short": [
      {
        "b": "Authorization holds fiat value.",
        "t": "The issuer reserves the purchase amount from your available card balance at authorization."
      },
      {
        "b": "Crypto converts at settlement.",
        "t": "Debit mode sells or converts crypto or stablecoin to cover the fiat charge plus fees and spread."
      },
      {
        "b": "Pending holds affect balance.",
        "t": "Available balance drops immediately while the final crypto debit may vary slightly with price and timing."
      }
    ],
    "blocks": [
      {
        "h": "From swipe to settlement",
        "p": [
          "The merchant's payment processor authorizes the purchase against the card issuer, which checks your available card balance and approves or declines. The issuer creates a pending hold for the amount, sometimes with an extra buffer for tips or exchange rate changes. When the transaction settles, typically within one to three days, the issuer posts the final fiat amount, converts the required amount from your chosen crypto or stablecoin, applies conversion fees and any spread, and debits your balance."
        ],
        "table": {
          "head": [
            "Stage",
            "What happens"
          ],
          "rows": [
            [
              "Authorization",
              "Merchant asks for fiat amount; issuer holds available balance"
            ],
            [
              "Pending",
              "Transaction appears pending; funds unavailable"
            ],
            [
              "Settlement",
              "Final amount posted and crypto or stablecoin converted/debited"
            ],
            [
              "Refund",
              "Merchant refund returns fiat converted back under issuer's policy"
            ]
          ]
        }
      },
      {
        "h": "Why the crypto debit differs from what you expected",
        "p": [
          "Conversion rate may be locked at authorization or at settlement depending on the issuer. If the issuer locks at settlement and your coin price moves between the hold and settlement, the amount of crypto sold can change. Conversion fees, network fees, FX fees for foreign currency purchases and spread between buy and sell rates all add to the cost. Some cards use stablecoin balance rather than volatile crypto to reduce variation."
        ]
      },
      {
        "h": "Reading your card account",
        "p": [
          "The card's available balance is the limit you can spend and reflects holds, while the underlying crypto wallet balance shows actual tokens. Transferring crypto to the card account may be a conversion step. For budgeting and tax records, export the card transaction history showing the fiat amount and crypto disposed per transaction, because each spend is typically a disposal of crypto."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a crypto debit card work at checkout?",
        "a": "The merchant authorizes a fiat amount, the issuer holds available balance, and at settlement it converts crypto or stablecoin from your card balance to cover the charge and fees."
      },
      {
        "q": "Why does my crypto debit card balance change after the purchase completes?",
        "a": "Pending holds and final settlement can differ, and conversion may happen at settlement so the exact crypto debited depends on price, fees and spread."
      },
      {
        "q": "Is a crypto debit card different from a credit card?",
        "a": "Yes. Debit cards spend your prepaid crypto or stablecoin balance, while credit-mode crypto cards borrow against collateral or a credit line."
      },
      {
        "q": "Do crypto card purchases have tax implications?",
        "a": "Often yes. Spending crypto usually counts as a disposal in many jurisdictions, so keep transaction records with the crypto amount and fiat value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-crypto-card-payment-declined-merchant.html",
        "t": "Crypto card declined at merchants",
        "d": "Why a crypto card can fail even with balance."
      },
      {
        "h": "/qa/crypto-exchops-bybit-card-available-balance-funding.html",
        "t": "Bybit Card available balance",
        "d": "How exchange card funding accounts affect available balance."
      },
      {
        "h": "/qa/crypto-exchops-nexo-card-credit-mode-collateral.html",
        "t": "Nexo Card credit mode",
        "d": "How borrowing against crypto collateral differs from debit spending."
      }
    ]
  },
  {
    "slug": "crypto-exchops-crypto-card-payment-declined-merchant",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Crypto Cards",
    "question": "Why is my crypto card payment declined at some merchants?",
    "shortQ": "Crypto cards are issued through banking partners, and declines usually come from the card program rather than your crypto wallet: insufficient available card balance or pending holds, merchant category or risk restrictions, card not enabled for online or international payments, merchants that reject prepaid or certain card BINs, 3DS failures or billing details mismatch. Check the card account balance, limits and controls, and confirm the merchant accepts your card type.",
    "title": "Crypto Card Declined: Network, MCC and Balance | AutoCat",
    "desc": "Crypto card payments decline due to low available card balance, holds, merchant category blocks, online or international controls, prepaid BIN rejection, 3DS or billing mismatches.",
    "keywords": "crypto card declined, crypto debit card payment failed, crypto card merchant not accepted, crypto card 3ds failed, crypto card available balance hold",
    "lede": "A crypto card works on card networks like Visa or Mastercard through an issuing partner, which applies its own limits, controls and risk rules. Even when your crypto wallet holds enough value, a purchase can be declined because the available card balance is lower than expected, the merchant's category is restricted by the program, the card is not enabled for that transaction type or the merchant refuses cards with certain BIN ranges.",
    "short": [
      {
        "b": "Available card balance may be short.",
        "t": "Pending holds, buffer reserves and card limits reduce available balance below wallet balance."
      },
      {
        "b": "Program controls and merchant rules.",
        "t": "Some merchant categories, online or international transactions may be restricted."
      },
      {
        "b": "Card BIN or 3DS issues.",
        "t": "Merchants may reject prepaid or certain cards, and 3DS or billing data can fail."
      }
    ],
    "blocks": [
      {
        "h": "Common decline paths",
        "p": [
          "Check the card app for declined transaction details, which often specify insufficient balance, limit exceeded, restricted merchant or verification failed. Pending holds from recent purchases or gas station and hotel pre-authorizations can lock more than the final amount. Merchant category restrictions may block gambling, cash-like, adult or financial services, and some programs block specific merchant codes."
        ],
        "table": {
          "head": [
            "Cause",
            "What to check"
          ],
          "rows": [
            [
              "Insufficient available card balance",
              "Card available balance and pending holds"
            ],
            [
              "Spending limits",
              "Daily, monthly or per-transaction limits in card app"
            ],
            [
              "Merchant category blocked",
              "Program restrictions for that category"
            ],
            [
              "Online or international disabled",
              "Card controls for e-commerce and foreign transactions"
            ],
            [
              "Merchant rejects prepaid/crypto BIN",
              "Try another merchant or card"
            ],
            [
              "3DS or billing mismatch",
              "Complete verification and match billing address"
            ]
          ]
        }
      },
      {
        "h": "Wallet balance versus card balance",
        "p": [
          "Many crypto cards keep a separate fiat or stablecoin balance from your exchange wallet. You must move or top up funds into the card account. The card balance may also convert your crypto when you spend, with conversion fees and a buffer hold for exchange rate movement, so a purchase close to your total balance can be declined. Leave a margin above the purchase price."
        ]
      },
      {
        "h": "What to do after a decline",
        "p": [
          "Open the card transaction list to read the decline reason, check the card controls and limits, and ensure enough available balance with a buffer. If the merchant repeatedly declines, try a different card or payment method. For online purchases, ensure 3DS works with your registered phone or app and that billing details match. Contact card support with the transaction details if the decline reason is unclear."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my crypto card declined when I have crypto balance?",
        "a": "The card's available balance may be lower due to pending holds, conversion buffers or limits, or the merchant category or transaction type may be restricted."
      },
      {
        "q": "Can merchants refuse crypto cards?",
        "a": "Yes. Some merchants reject prepaid or certain card BIN ranges, or their payment processor blocks that card type."
      },
      {
        "q": "Why does a crypto card decline for online purchases?",
        "a": "Online transactions may be disabled in card controls, 3DS verification may fail or billing details may not match."
      },
      {
        "q": "Why was I charged extra or held above the purchase amount?",
        "a": "Card programs may hold a buffer above the merchant amount for tips, currency conversion or exchange rate changes; unused holds release later."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-crypto-card-settlement-purchase.html",
        "t": "Crypto debit card settlement",
        "d": "How authorizations, holds and conversion work during a purchase."
      },
      {
        "h": "/qa/crypto-exchops-bybit-card-available-balance-funding.html",
        "t": "Bybit Card available balance",
        "d": "Why an exchange card balance differs from your account balance."
      },
      {
        "h": "/qa/crypto-exchops-redotpay-card-kyc-recharge.html",
        "t": "RedotPay card KYC and recharge",
        "d": "Card program setup, verification and top-up."
      }
    ]
  },
  {
    "slug": "crypto-exchops-redotpay-card-kyc-recharge",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Crypto Cards",
    "question": "How does a RedotPay crypto card work, and why does it require KYC?",
    "shortQ": "RedotPay issues Visa cards funded by crypto: you complete KYC with an ID and selfie, then top up the card with supported crypto such as USDT or USDC, which is converted to a spending balance for card payments, ATM withdrawals or transfers. KYC is required by card issuing and anti-money-laundering rules and by RedotPay as a regulated financial service. Fees and limits vary by card tier, region and top-up method, so check the app.",
    "title": "RedotPay Card: KYC, Fees and Recharge | AutoCat",
    "desc": "RedotPay is a crypto-funded Visa card that requires KYC for card issuance and AML compliance. Top up with supported crypto, pay in fiat, and watch top-up, FX and ATM fees.",
    "keywords": "RedotPay card KYC, RedotPay recharge, RedotPay crypto card, RedotPay fees, RedotPay verification, RedotPay how it works",
    "lede": "RedotPay is a crypto card service built on Visa, offering virtual and physical cards that spend funds topped up from supported crypto assets. Because it is a card issuer partner in a regulated payments chain, it must verify customer identity before issuing a card and during ongoing compliance. Users top up the card with crypto, and the service converts balances to cover card purchases, ATM withdrawals and transfers depending on the card.",
    "short": [
      {
        "b": "Crypto-funded Visa card.",
        "t": "Top up with supported crypto and spend in fiat wherever Visa is accepted."
      },
      {
        "b": "KYC is mandatory.",
        "t": "ID, selfie and sometimes address verification are required for card issuance and compliance."
      },
      {
        "b": "Fees vary by tier and method.",
        "t": "Top-up, conversion, FX and ATM fees depend on card level and region; check the app."
      }
    ],
    "blocks": [
      {
        "h": "How the card flow works",
        "p": [
          "After verification, you receive a virtual card and optionally order a physical card. You deposit supported crypto into your RedotPay wallet, choose a card or spending balance, and top up the card. When you spend, the card payment is settled in fiat using your topped-up balance. Some cards allow ATM cash withdrawals and transfers, with separate limits and fees."
        ],
        "table": {
          "head": [
            "Step",
            "What happens"
          ],
          "rows": [
            [
              "Sign up and KYC",
              "Submit ID, selfie and personal details; verify address if requested"
            ],
            [
              "Top up",
              "Send supported crypto to your RedotPay wallet and load the card"
            ],
            [
              "Spend",
              "Visa merchants charge fiat; balance is debited"
            ],
            [
              "ATM or transfer",
              "Supported on eligible cards with fees and limits"
            ],
            [
              "Ongoing compliance",
              "Account may be re-verified or restricted for checks"
            ]
          ]
        }
      },
      {
        "h": "Why KYC is required",
        "p": [
          "Card issuing depends on banks and Visa rules that require customer due diligence and sanctions screening. RedotPay acts as a financial service provider and must know who holds the card to prevent fraud, money laundering and misuse. Verification typically needs a government-issued ID, a live selfie and sometimes proof of address; names on accounts should match."
        ]
      },
      {
        "h": "Fees and practical tips",
        "p": [
          "Crypto cards earn revenue from card issuance, top-up fees, conversion spread, cross-border or FX fees and ATM fees. Read the fee schedule in the app before large use and compare with other cards. Check supported crypto assets and chains, test with a small top-up and purchase, and keep records of each spend because it may be a taxable crypto disposal in your jurisdiction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is RedotPay a crypto card?",
        "a": "Yes. RedotPay provides Visa cards funded by crypto top-ups, with virtual and physical card options depending on the product."
      },
      {
        "q": "Why does RedotPay require KYC?",
        "a": "Card issuing and financial regulations require identity verification and anti-money-laundering checks before issuing a card and during account use."
      },
      {
        "q": "How do I top up a RedotPay card?",
        "a": "Send supported crypto to your RedotPay wallet and load or convert it to the card balance through the app, watching for top-up fees and minimums."
      },
      {
        "q": "What fees should I expect from RedotPay?",
        "a": "Fees may include card issuance, top-up or conversion fees, FX fees for non-USD transactions and ATM withdrawal fees; check the current schedule in the app."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-crypto-card-settlement-purchase.html",
        "t": "Crypto debit card settlement",
        "d": "How crypto cards convert balance at purchase time."
      },
      {
        "h": "/qa/crypto-exchops-crypto-card-payment-declined-merchant.html",
        "t": "Crypto card declined at merchants",
        "d": "Declines from balance, limits or merchant rules."
      },
      {
        "h": "/qa/crypto-exchops-nexo-card-credit-mode-collateral.html",
        "t": "Nexo Card credit mode",
        "d": "Another crypto card model that borrows against collateral."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bybit-card-available-balance-funding",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Crypto Cards",
    "question": "Why does my Bybit card show less available balance than my account?",
    "shortQ": "Bybit Card spends from your Funding Account (or the card's designated source balance), not from your Unified Trading Account or trading positions. Funds in spot trading, earn products, open orders or other sub-accounts are not available to the card until transferred to the Funding Account. Pending card authorizations, card spending limits and minimum balance rules can also reduce available balance.",
    "title": "Bybit Card: Available Balance and Funding Account | AutoCat",
    "desc": "Bybit Card draws from your Funding Account, not Unified Trading or spot funds. Transfer funds to Funding, check pending card holds and limits, and verify which assets the card can spend.",
    "keywords": "Bybit card available balance, Bybit card funding account, Bybit card less balance, Bybit card top up, Bybit funding vs unified account card",
    "lede": "Bybit Card is a crypto-funded card tied to a specific Bybit account balance. Bybit separates accounts: the Funding Account holds idle assets, the Unified Trading Account holds collateral and trading balances, and Earn or bots hold funds elsewhere. The card's available balance only reflects eligible funds in its source account, so a large account total can still leave little card balance.",
    "short": [
      {
        "b": "Card uses the Funding Account.",
        "t": "Trading and Unified Trading balances are not spendable on the card until moved."
      },
      {
        "b": "Pending holds reduce available.",
        "t": "Recent card purchases and pre-authorization holds lower the available amount."
      },
      {
        "b": "Asset eligibility and limits.",
        "t": "Only supported assets or converted balances count, and card limits cap spending."
      }
    ],
    "blocks": [
      {
        "h": "Where the balance comes from",
        "p": [
          "Check the Bybit Card dashboard and Funding Account balance. Transfer from the Unified Trading Account, spot or Earn to Funding to make funds available for card spending. Some Bybit card programs let the card spend directly from a chosen source or auto-convert selected assets, but only within the Funding Account or designated balances. Sub-accounts may have separate card eligibility."
        ],
        "table": {
          "head": [
            "Account or item",
            "Spendable with card"
          ],
          "rows": [
            [
              "Funding Account",
              "Yes, primary source for Bybit Card"
            ],
            [
              "Unified Trading Account collateral",
              "Not directly; transfer to Funding"
            ],
            [
              "Open orders and positions",
              "No; funds are committed"
            ],
            [
              "Earn or savings products",
              "Only after redemption to Funding"
            ],
            [
              "Card limits",
              "Cap daily or per-transaction spending"
            ]
          ]
        },
        "code": {
          "lines": [
            "// Bybit V5 transfer from Unified Trading to Funding (conceptual)",
            "POST /v5/asset/transfer { transferType: \"UNIFIED\", ... } // see docs for transferType and accountType",
            "// confirm Funding Account balance before using the card"
          ]
        }
      },
      {
        "h": "Why available is lower than expected",
        "p": [
          "Pending authorizations from recent card purchases hold funds, sometimes above the purchase total for tips or exchange rate buffers. Unsettled transactions can keep holds for several days. Card spending limits and risk controls may cap available for a day. Unsupported coins may not count directly or may be converted with a fee and haircut. And transfers from trading to funding can take a moment to reflect."
        ]
      },
      {
        "h": "Fixing card balance issues",
        "p": [
          "Open the card transaction list and check pending items, then compare Funding Account available balance with card available balance. Move funds from Unified Trading or redeem Earn to Funding before a purchase. Keep a small buffer for conversion and FX fees, and avoid moving all collateral out of Unified Trading if you have open positions that need margin."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Bybit Card show less balance than my Bybit account?",
        "a": "The card spends from your Funding Account, while trading, Unified Trading and Earn balances are separate until transferred or redeemed to Funding."
      },
      {
        "q": "How do I add funds to Bybit Card?",
        "a": "Transfer funds from your Unified Trading Account or other accounts into the Funding Account, which the card uses for spending."
      },
      {
        "q": "Why is Bybit Card available balance lower after a purchase?",
        "a": "Pending authorization holds and unsettled transactions reserve funds, reducing the available balance until settlement."
      },
      {
        "q": "Can I spend USDT or BTC directly with Bybit Card?",
        "a": "It depends on the card's supported assets and conversion model; check which Funding Account balances are eligible and any conversion fees."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-crypto-card-settlement-purchase.html",
        "t": "Crypto debit card settlement",
        "d": "How card holds and conversion affect the balance."
      },
      {
        "h": "/qa/crypto-exchops-crypto-card-payment-declined-merchant.html",
        "t": "Crypto card declines",
        "d": "Declines caused by balance, limits and merchant rules."
      },
      {
        "h": "/qa/crypto-exchops-wise-revolut-exchange-reference-memo.html",
        "t": "Wise and Revolut references to exchanges",
        "d": "Sending bank transfers to fund exchange accounts."
      }
    ]
  },
  {
    "slug": "crypto-exchops-nexo-card-credit-mode-collateral",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Crypto Cards",
    "question": "How does the Nexo Card's credit mode borrow against crypto?",
    "shortQ": "In credit mode the Nexo Card doesn't sell your crypto; it extends a credit line secured by your crypto collateral. Card purchases increase your debt, interest accrues on the borrowed amount, and you repay with crypto or fiat. The line depends on your collateral value and loan-to-value limits, so a price drop can require adding collateral or repaying to keep the account healthy. Debit mode instead spends your own balance.",
    "title": "Nexo Card Credit Mode: Borrowing Against Collateral | AutoCat",
    "desc": "Nexo Card credit mode borrows against your crypto collateral instead of selling it. Purchases add debt that accrues interest and depends on LTV limits; debit mode spends your own balance.",
    "keywords": "Nexo card credit mode, Nexo card borrow crypto collateral, Nexo card LTV, Nexo card debit vs credit, crypto backed credit card",
    "lede": "Crypto-backed cards offer two spending styles. Debit mode uses your own crypto or stablecoin balance. Credit mode gives you a revolving credit line backed by crypto collateral held in your Nexo account. Each card purchase borrows against that collateral, so you keep ownership of the crypto while carrying debt with interest and managing the loan-to-value ratio against price movements.",
    "short": [
      {
        "b": "Credit mode is a collateralized loan.",
        "t": "Purchases borrow against your crypto holdings instead of selling it, and interest accrues on the credit balance."
      },
      {
        "b": "Interest and LTV apply.",
        "t": "Debt accrues interest, and collateral value must keep the LTV within limits."
      },
      {
        "b": "Debit mode spends your own funds.",
        "t": "Switch modes depending on whether you want to keep or spend your crypto."
      }
    ],
    "blocks": [
      {
        "h": "Credit mode versus debit mode",
        "p": [
          "In credit mode, approved collateral assets such as major crypto or stablecoins secure a credit line. When you spend on the card, the fiat amount is added to your debt and the collateral stays invested or held. Interest accrues on the outstanding debt according to the card terms. In debit mode each purchase uses your available balance directly, potentially selling crypto like a crypto debit card. The app lets you view and switch modes and shows current LTV and available credit."
        ],
        "table": {
          "head": [
            "Feature",
            "Credit mode",
            "Debit mode"
          ],
          "rows": [
            [
              "What is spent",
              "Credit line borrowed against collateral",
              "Your own crypto or stablecoin balance"
            ],
            [
              "Crypto ownership",
              "Kept as collateral",
              "Sold or reduced at purchase"
            ],
            [
              "Interest",
              "Accrues on outstanding debt",
              "None beyond conversion fees"
            ],
            [
              "Risk",
              "LTV rises if collateral price falls",
              "Balance runs out"
            ]
          ]
        }
      },
      {
        "h": "Managing LTV and risk",
        "p": [
          "Collateral is valued daily and has a maximum loan-to-value ratio. If crypto prices fall, your LTV increases toward the limit; the platform may ask you to add collateral or repay debt to avoid auto-liquidation of collateral. Conversely, price rises create more available credit. Repaying debt can be done with crypto or fiat depending on the platform rules, and interest may be paid from account balances."
        ]
      },
      {
        "h": "Practical considerations",
        "p": [
          "Credit mode can be tax-efficient if you prefer not to trigger crypto disposals, but it is still borrowing with interest and liquidation risk. Keep a conservative LTV buffer, especially with volatile collateral, and monitor the account during price drops. Read the card's terms for rates, repayment ordering, eligible collateral and liquidation rules before relying on credit mode for regular spending."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Nexo Card credit mode work?",
        "a": "Card purchases borrow against your crypto collateral through a credit line; you keep the crypto but owe the spent amount plus interest."
      },
      {
        "q": "Is Nexo Card credit mode a loan?",
        "a": "Yes. It is a revolving credit line secured by your crypto collateral, with interest and LTV requirements."
      },
      {
        "q": "What happens if crypto prices fall in credit mode?",
        "a": "Your loan-to-value ratio rises; you may need to add collateral or repay debt to avoid liquidation."
      },
      {
        "q": "Should I use debit or credit mode?",
        "a": "Debit mode spends your own balance with no debt; credit mode keeps your crypto but adds interest and liquidation risk. Choose based on your holding plans."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-crypto-card-settlement-purchase.html",
        "t": "Crypto debit card settlement",
        "d": "How debit-style crypto card purchases settle."
      },
      {
        "h": "/qa/crypto-exchops-redotpay-card-kyc-recharge.html",
        "t": "RedotPay card KYC and recharge",
        "d": "A prepaid crypto card flow compared with collateral credit."
      },
      {
        "h": "/qa/crypto-exchops-bybit-card-available-balance-funding.html",
        "t": "Bybit Card funding account",
        "d": "Exchange card balances and funding sources."
      }
    ]
  },
  {
    "slug": "crypto-exchops-bitpay-invoice-paid-vs-confirmed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Merchant",
    "question": "Why does a BitPay invoice say paid but still unconfirmed?",
    "shortQ": "BitPay marks an invoice paid when the customer's payment is detected on the blockchain, but it stays unconfirmed until the transaction receives enough network confirmations. Only after confirmation and settlement does the invoice reach complete for the merchant. Merchants should fulfill on the confirmed or complete status from BitPay's IPN or API, not on paid alone, because detection can precede confirmation and rare reorgs happen.",
    "title": "BitPay Invoice: Paid vs Confirmed Status | AutoCat",
    "desc": "BitPay invoice paid means payment detected on chain; confirmed means enough blockchain confirmations, and complete means settled. Fulfill only after confirmed or complete status.",
    "keywords": "BitPay invoice paid vs confirmed, BitPay invoice status, BitPay IPN status, BitPay confirmation, BitPay invoice complete",
    "lede": "BitPay crypto invoices move through statuses as the payment progresses from detection to settlement. Payment detection is fast but not final: a transaction can be seen in the mempool or included in a block before the required confirmations. BitPay therefore distinguishes paid from confirmed and complete, letting merchants decide whether to wait for confirmations before delivering goods or services.",
    "short": [
      {
        "b": "Paid means detected.",
        "t": "The payment was seen on chain, but confirmations may still be pending."
      },
      {
        "b": "Confirmed means confirmed on chain.",
        "t": "Enough blockchain confirmations were reached for BitPay's risk threshold."
      },
      {
        "b": "Complete means settled.",
        "t": "Funds were settled to the merchant per the payout arrangement; fulfill on confirmed or complete."
      }
    ],
    "blocks": [
      {
        "h": "BitPay invoice statuses",
        "p": [
          "Invoices start as new, move to paid when payment is detected, confirmed after blockchain confirmations, and complete when settlement is done. Other statuses include expired when the payment window passes, invalid for incorrect or insufficient payment, and refunded or resolved for cases handled by BitPay. Overpayments or underpayments may show as paid with a note and later confirm the amount received."
        ],
        "table": {
          "head": [
            "Status",
            "Meaning",
            "Fulfillment guidance"
          ],
          "rows": [
            [
              "new",
              "Invoice created, waiting for payment",
              "Do not fulfill"
            ],
            [
              "paid",
              "Payment detected on blockchain",
              "Usually wait for confirmed unless risk is low"
            ],
            [
              "confirmed",
              "Required confirmations reached",
              "Safe to fulfill for most merchants"
            ],
            [
              "complete",
              "Settled to merchant",
              "Fulfilled and settled"
            ],
            [
              "expired / invalid",
              "Window passed or bad payment",
              "Do not fulfill; contact buyer"
            ]
          ]
        }
      },
      {
        "h": "Why paid can take time to confirm",
        "p": [
          "Bitcoin transactions wait for blocks and BitPay requires a number of confirmations that depends on the invoice amount and coin, with larger invoices requiring more confirmations. Lightning payments settle faster but follow different finality rules. Network congestion, low fees or reorgs can delay confirmation. Different coins have different confirmation requirements and timings."
        ]
      },
      {
        "h": "Integrating with IPN or API",
        "p": [
          "Use BitPay's Instant Payment Notification callbacks or poll the invoice API to receive status changes. Verify the IPN signature and token before trusting the status. Make fulfillment idempotent per invoice ID and store status history. Do not release digital goods on paid alone unless your risk policy accepts it; for physical goods, shipping after confirmed is typical."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does paid mean on a BitPay invoice?",
        "a": "BitPay detected the customer's payment on the blockchain, but the transaction may not yet have the required confirmations."
      },
      {
        "q": "How long until a BitPay invoice is confirmed?",
        "a": "It depends on the coin, network conditions and the confirmation requirement for the invoice amount; Bitcoin usually takes minutes to an hour or more."
      },
      {
        "q": "When should I fulfill a BitPay order?",
        "a": "Wait for the confirmed or complete status according to your risk policy, not just paid."
      },
      {
        "q": "How do I receive BitPay status updates?",
        "a": "Through BitPay's IPN callbacks or by polling the invoice API, verifying signatures and tokens."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-coinbase-commerce-webhook-confirm.html",
        "t": "Coinbase Commerce webhook confirmation",
        "d": "Handling pending to confirmed webhooks for another processor."
      },
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "BTCPay Server self-hosted payments",
        "d": "Non-custodial alternative with your own node."
      },
      {
        "h": "/qa/crypto-exchops-crypto-payment-chargeback-reversal.html",
        "t": "Crypto payment chargebacks",
        "d": "Reversal risks for crypto merchant payments."
      }
    ]
  },
  {
    "slug": "crypto-exchops-coinbase-commerce-webhook-confirm",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Merchant",
    "question": "How do I confirm a Coinbase Commerce payment from its webhook?",
    "shortQ": "Coinbase Commerce sends webhook events for charge status changes such as charge:pending, charge:confirmed, charge:failed and charge:delayed. Verify the X-CC-Webhook-Signature header by computing HMAC-SHA256 of the raw request body with your shared secret, compare safely, respond with 2xx quickly and process idempotently. Fulfill the order on charge:confirmed and handle charge:resolved for underpayment or overpayment cases.",
    "title": "Coinbase Commerce Webhooks: Pending to Confirmed | AutoCat",
    "desc": "Confirm Coinbase Commerce payments by verifying webhook HMAC signatures and processing charge:confirmed events. Handle pending, delayed, failed and resolved events idempotently.",
    "keywords": "Coinbase Commerce webhook, charge:confirmed, X-CC-Webhook-Signature, Coinbase Commerce signature verify, coinbase commerce pending confirmed",
    "lede": "Coinbase Commerce charges progress through statuses as a customer pays in crypto: new, pending, confirmed, failed, expired, canceled, delayed, resolved and refunded. Webhooks notify your server of these changes. Because webhooks can be delayed, retried or spoofed, you must verify the signature over the raw request body and fulfill orders only when the charge is confirmed.",
    "short": [
      {
        "b": "Verify HMAC signature.",
        "t": "Compute HMAC-SHA256 of the raw body with the shared secret and compare to X-CC-Webhook-Signature."
      },
      {
        "b": "Fulfill on charge:confirmed.",
        "t": "Pending means payment seen but unconfirmed; confirmed means the charge settled."
      },
      {
        "b": "Be idempotent and fast.",
        "t": "Return 2xx quickly and deduplicate events by event id or charge id."
      }
    ],
    "blocks": [
      {
        "h": "Webhook event types",
        "p": [
          "Events are sent as JSON with an id, event type and data containing the charge object. charge:created fires when the charge is made, charge:pending when a payment is detected but not yet confirmed, charge:confirmed when it is confirmed, charge:failed if the payment failed or expired, charge:delayed if the payment is delayed, and charge:resolved for merchant-resolved cases such as underpayment. The charge status also includes timelines and payments."
        ],
        "table": {
          "head": [
            "Event",
            "Action"
          ],
          "rows": [
            [
              "charge:created",
              "Record pending charge"
            ],
            [
              "charge:pending",
              "Payment detected, not yet confirmed"
            ],
            [
              "charge:confirmed",
              "Fulfill the order"
            ],
            [
              "charge:failed / charge:expired",
              "Mark order unpaid, release inventory"
            ],
            [
              "charge:delayed",
              "Wait for confirmation or monitor"
            ],
            [
              "charge:resolved",
              "Handle as merchant resolution rules specify"
            ]
          ]
        },
        "code": {
          "lines": [
            "const rawBody = req.rawBody; // exact bytes received",
            "const sig = crypto.createHmac(\"sha256\", sharedSecret).update(rawBody).digest(\"hex\");",
            "if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(req.headers[\"x-cc-webhook-signature\"]))) return res.status(401).end();",
            "const event = JSON.parse(rawBody);",
            "if (event.type === \"charge:confirmed\") fulfillOrder(event.data.id);"
          ]
        }
      },
      {
        "h": "Signature verification details",
        "p": [
          "Verification must use the raw request body bytes, not a re-serialized JSON object, because any whitespace or key order change breaks the HMAC. Store the shared secret from the Commerce dashboard in environment variables. Use constant-time comparison to avoid timing attacks. Also verify the event is for a charge you created and the amount and currency match your order."
        ]
      },
      {
        "h": "Reliability and refunds",
        "p": [
          "Return 2xx quickly and process fulfillment in a queue; Coinbase Commerce retries webhooks that fail or time out. Make fulfillment idempotent by charge id and event id so duplicate deliveries do not double-ship. Keep a reconciliation job that queries the charge API for orders still pending. Refunds in Coinbase Commerce are sent on chain and tracked as refund events."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does charge:pending vs charge:confirmed mean?",
        "a": "pending means a payment was detected but not yet confirmed on chain; confirmed means the charge reached confirmation and is safe to fulfill."
      },
      {
        "q": "How do I verify a Coinbase Commerce webhook?",
        "a": "Compute HMAC-SHA256 of the raw request body with your shared secret and compare it to the X-CC-Webhook-Signature header."
      },
      {
        "q": "Why is my webhook signature invalid?",
        "a": "You likely hashed a parsed and re-serialized body instead of the raw bytes; use the exact raw body as sent."
      },
      {
        "q": "Should I fulfill on charge:resolved?",
        "a": "Resolved is for merchant-handled cases like underpayment; follow your own policy and usually require confirmed payment before fulfilling."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bitpay-invoice-paid-vs-confirmed.html",
        "t": "BitPay paid vs confirmed",
        "d": "Status distinctions on another crypto payment processor."
      },
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "BTCPay Server non-custodial payments",
        "d": "Self-hosted processor with its own webhook and invoice logic."
      },
      {
        "h": "/qa/crypto-exchops-solana-pay-verification-replay.html",
        "t": "Solana Pay verification and replay",
        "d": "Verifying on-chain payment references for merchant orders."
      }
    ]
  },
  {
    "slug": "crypto-exchops-btcpay-server-lightning-node",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Merchant",
    "question": "How does BTCPay Server accept Bitcoin and Lightning without a custodian?",
    "shortQ": "BTCPay Server is open-source and self-hosted. You run it on your own server or VPS, connect your own Bitcoin full node and optionally a Lightning node (LND, Core Lightning or Eclair), and generate invoices. Payments go directly to your on-chain wallet or Lightning node, so no third party holds your funds or takes a payment processor cut; you control keys, privacy and availability.",
    "title": "BTCPay Server: Self-Hosted Bitcoin Payments | AutoCat",
    "desc": "BTCPay Server is non-custodial open-source payment processing. Run your own full node, connect a Lightning node or xpub wallet, and let customers pay you directly with no processor.",
    "keywords": "BTCPay Server, non-custodial bitcoin payments, BTCPay lightning node, self-hosted crypto payment processor, BTCPay setup full node, xpub invoice",
    "lede": "Most crypto payment processors are custodial: they receive customer payments and settle to the merchant later. BTCPay Server flips that model. Merchants host the software themselves, attach their own full node and wallet, and issue invoices whose payments land directly in their wallet. It supports on-chain Bitcoin with xpub-derived addresses and Lightning payments through a connected Lightning node, plus many altcoins via plugins.",
    "short": [
      {
        "b": "Self-hosted and open source.",
        "t": "Run BTCPay on your server and keep control of the software and data."
      },
      {
        "b": "No custodian.",
        "t": "On-chain payments go to your xpub wallet; Lightning payments go to your own node."
      },
      {
        "b": "Needs infrastructure.",
        "t": "A full node requires disk, bandwidth and maintenance; Lightning needs channel liquidity."
      }
    ],
    "blocks": [
      {
        "h": "Architecture",
        "p": [
          "BTCPay Server coordinates a Bitcoin full node, a wallet tracked via xpub or hardware wallet, and optionally one or more Lightning nodes. It derives fresh addresses for each invoice from your xpub, monitors the chain for payments and confirmations, and updates the invoice via its API and webhooks. For Lightning it opens invoices on your node and watches for settlements."
        ],
        "table": {
          "head": [
            "Component",
            "Role"
          ],
          "rows": [
            [
              "BTCPay Server",
              "Invoices, checkout UI, API, webhooks, store management"
            ],
            [
              "Bitcoin full node",
              "Validates transactions and tracks payments"
            ],
            [
              "xpub wallet",
              "Derives on-chain addresses; funds stay in your wallet"
            ],
            [
              "Lightning node (LND, CLN, Eclair)",
              "Issues Lightning invoices and routes payments"
            ],
            [
              "Plugins",
              "E-commerce integration and optional altcoin support"
            ]
          ]
        }
      },
      {
        "h": "Costs and trade-offs",
        "p": [
          "BTCPay has no payment processing fees, but you pay for server hosting, storage and bandwidth, plus any Lightning channel liquidity costs. You must handle backups, updates and security yourself or through a hosting provider. Lightning inbound liquidity must be managed to accept payments, and on-chain confirmation times still apply for on-chain invoices."
        ]
      },
      {
        "h": "Getting started safely",
        "p": [
          "Deploy with the official Docker setup on a well-maintained VPS, connect the full node with pruning disabled or sufficient disk, and configure an xpub from your hardware wallet rather than storing private keys on the server. Back up configuration and wallet xpub, test invoices on testnet or with small amounts, and keep the server updated. Use store-level API keys with limited permissions for your webshop integration."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is BTCPay Server custodial?",
        "a": "No. It is self-hosted; on-chain funds go to your own xpub wallet and Lightning funds to your own node, so no third party holds them."
      },
      {
        "q": "Does BTCPay Server charge processing fees?",
        "a": "No processing fees; you pay only for your hosting, node resources and Lightning liquidity."
      },
      {
        "q": "Do I need a Lightning node to use BTCPay Server?",
        "a": "Only for Lightning payments. On-chain Bitcoin payments work with just a full node and xpub wallet."
      },
      {
        "q": "What resources does BTCPay Server need?",
        "a": "A server or VPS with enough disk and bandwidth for a full node, plus maintenance for updates and backups; Lightning adds channel management."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bitpay-invoice-paid-vs-confirmed.html",
        "t": "BitPay paid vs confirmed",
        "d": "Custodial payment processor statuses for comparison."
      },
      {
        "h": "/qa/crypto-exchops-coinbase-commerce-webhook-confirm.html",
        "t": "Coinbase Commerce webhooks",
        "d": "Custodial processor webhook confirmation."
      },
      {
        "h": "/qa/crypto-exchops-solana-pay-transfer-request-url.html",
        "t": "Solana Pay transfer request URL",
        "d": "Non-custodial payment requests on Solana."
      }
    ]
  },
  {
    "slug": "crypto-exchops-solana-pay-transfer-request-url",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Solana Pay",
    "question": "What is in a Solana Pay transfer request URL?",
    "shortQ": "A Solana Pay transfer request is a URL like solana:RECIPIENT?amount=...&spl-token=...&reference=...&label=...&message=...&memo=... The recipient address is required after solana:, amount is in UI units as a decimal, spl-token is the mint address for SPL tokens, reference is a unique 32-byte public key used to find the transaction on chain, and label, message and memo are optional display or on-chain text. Wallets scan the QR code and build a transfer transaction.",
    "title": "Solana Pay Transfer Request URL Fields | AutoCat",
    "desc": "Solana Pay transfer request URLs have a recipient, amount, optional spl-token mint, unique reference public key, label, message and memo. Wallets build the transfer transaction from these fields.",
    "keywords": "Solana Pay transfer request, solana pay URL format, solana pay reference, solana pay spl-token, solana pay QR code, solana pay recipient amount",
    "lede": "Solana Pay standardizes payment requests as URLs encoded in QR codes or links. A wallet parses the URL, shows the recipient and amount to the user, and constructs a Solana transaction transferring SOL or an SPL token. The reference field is key to merchant verification: it is a public key added to the transaction's account list so the merchant can find the payment by scanning transactions for that reference.",
    "short": [
      {
        "b": "Recipient and amount.",
        "t": "The URL starts with solana: and the recipient address, with optional amount in UI units."
      },
      {
        "b": "spl-token mint for tokens.",
        "t": "Specify the SPL token mint address to pay in a token instead of SOL."
      },
      {
        "b": "Reference tracks the payment.",
        "t": "Merchant adds a unique public key to find the transaction on chain."
      }
    ],
    "blocks": [
      {
        "h": "URL parameters",
        "p": [
          "The URL scheme is solana: followed by the recipient public key in base58. Query parameters: amount is a decimal number in UI units such as 1.25, spl-token is the mint address for SPL token transfers, reference is a base58 32-byte public key used for tracking, label is a short merchant name shown to the user, message is a description, and memo is a UTF-8 string included in the memo instruction. The reference may appear multiple times but one is typical."
        ],
        "table": {
          "head": [
            "Field",
            "Required",
            "Meaning"
          ],
          "rows": [
            [
              "solana:recipient",
              "Yes",
              "Recipient wallet public key"
            ],
            [
              "amount",
              "No",
              "Amount in UI units as decimal string"
            ],
            [
              "spl-token",
              "No",
              "SPL token mint address; omit for SOL"
            ],
            [
              "reference",
              "No",
              "Unique public key for transaction lookup"
            ],
            [
              "label",
              "No",
              "Merchant label displayed in wallet"
            ],
            [
              "message",
              "No",
              "Message shown to payer"
            ],
            [
              "memo",
              "No",
              "Memo instruction text recorded on chain"
            ]
          ]
        },
        "code": {
          "lines": [
            "solana:RecipientPublicKey?amount=1.25&spl-token=MintAddress&reference=UniqueRefKey&label=CoffeeShop&message=Order%20123&memo=order123",
            "// generate a unique reference key per invoice (e.g. random Keypair.publicKey) and store it server-side"
          ]
        }
      },
      {
        "h": "How wallets build the transaction",
        "p": [
          "For SOL, the wallet creates a SystemProgram transfer from the payer to the recipient with the amount in lamports. For SPL tokens, it creates a transfer from the payer's associated token account for that mint to the recipient's token account, creating the recipient token account if needed. The reference public key is included as a read-only account in the transaction so it appears in the account keys and can be found via getSignaturesForAddress or transaction scanning."
        ]
      },
      {
        "h": "Merchant side",
        "p": [
          "Generate a fresh reference public key for each order, store it with the order, include it in the QR URL and verify payment by querying transactions that reference it. Validate recipient, mint, amount and that the transaction is finalized. Check the memo if used. Because anyone can send transactions referencing the key, validate the actual transfer instruction, amount and token mint rather than just the reference."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Solana Pay transfer request?",
        "a": "A URL in the form solana:recipient?amount=...&reference=... that wallets can scan to build a SOL or SPL token payment transaction."
      },
      {
        "q": "What is the reference field in Solana Pay?",
        "a": "A unique public key added to the transaction's account list so the merchant can find and verify the payment on chain."
      },
      {
        "q": "How do I request SPL token payment with Solana Pay?",
        "a": "Include the spl-token query parameter with the token mint address, and amount in UI units of that token."
      },
      {
        "q": "Is amount in lamports?",
        "a": "No. The amount parameter is a decimal in UI units, such as 0.5 SOL or 10 USDC; the wallet converts to base units."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-solana-pay-verification-replay.html",
        "t": "Solana Pay verification and replay",
        "d": "How merchants verify payments and prevent replay."
      },
      {
        "h": "/qa/crypto-exchops-lightning-invoice-settled-vs-accepted.html",
        "t": "Lightning invoice settled vs accepted",
        "d": "Payment finality on Lightning for comparison."
      },
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "BTCPay Server self-hosted",
        "d": "Non-custodial merchant payment processing."
      }
    ]
  },
  {
    "slug": "crypto-exchops-solana-pay-verification-replay",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Solana Pay",
    "question": "Why must I check a Solana Pay reference and amount before marking paid?",
    "shortQ": "The reference field only helps you find transactions; anyone can send any transaction that includes your reference public key. Before marking an order paid, parse the transaction and verify the actual transfer: recipient matches, the mint is SOL or the expected SPL token, the amount is at least the order total, the payer signed it, the transaction is confirmed or finalized to your policy and the signature has not been used for another order. Then mark that reference consumed to stop replays.",
    "title": "Solana Pay Verification: Reference and Amount | AutoCat",
    "desc": "Verify Solana Pay payments by parsing the transfer instructions, checking recipient, mint, amount and finality, not just the reference key. Prevent replay with one reference per order.",
    "keywords": "Solana Pay verification, Solana Pay reference check, Solana Pay replay, verify solana payment transaction, Solana Pay merchant validation",
    "lede": "Solana Pay merchants generate a reference public key per order and find transactions that include it. That lookup is a convenience, not proof of payment. A malicious user can submit a transaction referencing your key with zero or wrong amounts, a fake token or a different recipient, and the signature could be reused to claim another order. Correct verification reads the transaction instructions and balance changes against your order.",
    "short": [
      {
        "b": "Reference is only a lookup key.",
        "t": "Transactions containing your reference are not automatically valid payments."
      },
      {
        "b": "Verify transfer details.",
        "t": "Check recipient, mint, amount from instructions or token balance changes and signer."
      },
      {
        "b": "Wait for finality and prevent replay.",
        "t": "Use confirmed or finalized commitments and consume each reference or signature once."
      }
    ],
    "blocks": [
      {
        "h": "What to verify in the transaction",
        "p": [
          "Fetch transactions for the reference with getSignaturesForAddress and getTransaction with jsonParsed encoding. For SOL, inspect SystemProgram transfer instructions for destination and lamports. For SPL tokens, check transfer or transferChecked instructions and the pre and post token balances of the recipient's token account for the expected mint. Confirm the payer signed and the transaction status is finalized or confirmed per your policy."
        ],
        "table": {
          "head": [
            "Check",
            "Why"
          ],
          "rows": [
            [
              "Recipient matches order",
              "Prevents payments to another address"
            ],
            [
              "Mint matches SOL or expected SPL token",
              "Prevents fake or wrong-asset payments"
            ],
            [
              "Amount &gt;= order total",
              "Prevents underpayment"
            ],
            [
              "Payer signature and status",
              "Ensures valid finalized transaction"
            ],
            [
              "Signature and reference unused",
              "Prevents replay on another order"
            ],
            [
              "Memo or reference match",
              "Ties transaction to the right invoice"
            ]
          ]
        },
        "code": {
          "lines": [
            "// server-side verification sketch",
            "const sigs = await connection.getSignaturesForAddress(new PublicKey(reference));",
            "for (const s of sigs) {",
            "  const tx = await connection.getParsedTransaction(s.signature, { maxSupportedTransactionVersion: 0 });",
            "  // check tx.meta.err is null, finality, instructions or token balance changes match order",
            "}"
          ]
        }
      },
      {
        "h": "How replay happens and how to stop it",
        "p": [
          "Because the reference is public in the QR code, a user can reuse one paid transaction to claim several orders if the merchant accepts any transaction containing the reference. Generate a unique reference per invoice, store order status atomically, mark the signature and reference as consumed once fulfilled and reject later claims. For recurring or account-based payments, also bind the payer address when appropriate."
        ]
      },
      {
        "h": "Handling timing and reorgs",
        "p": [
          "Solana transactions can be confirmed quickly but merchant risk policies differ. Accepting at confirmed commitment is common for small amounts; for high-value orders consider finalized. Watch for transaction expiry and retry by the wallet and for multiple transactions referencing the same order, where you must sum only validated payments. Never derive fulfillment solely from a client-side wallet callback."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a Solana Pay reference enough to mark an order paid?",
        "a": "No. You must verify the transaction's transfer instructions or balance changes for the correct recipient, mint and amount and check finality."
      },
      {
        "q": "What is Solana Pay replay?",
        "a": "Reusing a valid transaction's signature or reference to claim multiple orders or repeat a payment confirmation."
      },
      {
        "q": "How do I verify an SPL token payment in Solana Pay?",
        "a": "Check that the transaction transfers the expected mint to the recipient's token account for at least the required amount and that the transaction succeeded."
      },
      {
        "q": "Should I accept confirmed or finalized transactions?",
        "a": "Use confirmed for low-value fast payments and finalized for high-value orders, depending on your risk tolerance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-solana-pay-transfer-request-url.html",
        "t": "Solana Pay transfer request URL",
        "d": "The fields in a Solana Pay QR URL including reference and amount."
      },
      {
        "h": "/qa/crypto-exchops-lightning-invoice-settled-vs-accepted.html",
        "t": "Lightning invoice settled vs accepted",
        "d": "Payment finality on Lightning compared with on-chain Solana."
      },
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "Solana processed, confirmed, finalized",
        "d": "Solana commitment levels for checking transaction finality."
      }
    ]
  },
  {
    "slug": "crypto-exchops-lightning-invoice-settled-vs-accepted",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Lightning",
    "question": "When is a Lightning invoice considered paid for a merchant?",
    "shortQ": "A Lightning invoice is final only when it is settled: the payment has completed and the funds are yours. An accepted status means the payment is in flight or held as an HTLC and can still fail or be canceled, so it is not final. Merchants should fulfill on settled or paid status from their node (for example LND settled true or CLN status paid), not on accepted or in-flight events alone.",
    "title": "Lightning Invoices: Settled vs Accepted | AutoCat",
    "desc": "Lightning invoices are final when settled, not when accepted. Accepted payments are in-flight HTLCs that can fail or be held. Fulfill merchant orders only on settled status.",
    "keywords": "Lightning invoice settled vs accepted, lightning payment finality, LND settled true, CLN listinvoices paid, lightning hold invoice, merchant lightning payment",
    "lede": "Lightning payments route through multiple nodes and use hash time-locked contracts (HTLCs). When a payment arrives at your node it may be accepted into a pending HTLC before you settle it or before the preimage is revealed across the route. The invoice becomes paid, or settled, only when the payment completes and your node has the funds. Confusing accepted with settled can lead to delivering goods for payments that later fail.",
    "short": [
      {
        "b": "Settled means final.",
        "t": "The HTLC is resolved in your favor with the preimage revealed; funds are irrevocably yours."
      },
      {
        "b": "Accepted means in flight.",
        "t": "The payment is held or routing and can still fail, time out or be canceled."
      },
      {
        "b": "Fulfill on settled only.",
        "t": "Check settled or paid status from your node or a trusted provider's webhook."
      }
    ],
    "blocks": [
      {
        "h": "How Lightning payment status works",
        "p": [
          "In LND, lookupInvoice returns settled true once the invoice is paid, and state can be settled or accepted. In Core Lightning, listinvoices status can be paid, unpaid or expired, while offers or held payments may show accepted or payment in progress. Hold invoices let a merchant accept a payment, inspect the order and then settle or cancel it. Until settled, the sender's payment is locked in an HTLC with a time lock and can be returned."
        ],
        "table": {
          "head": [
            "State",
            "Meaning",
            "Merchant action"
          ],
          "rows": [
            [
              "Unpaid / open",
              "Invoice awaiting payment",
              "Wait"
            ],
            [
              "Accepted / held",
              "HTLC received, not final",
              "Wait or manually review hold invoice"
            ],
            [
              "Settled / paid",
              "Final; preimage revealed",
              "Fulfill order"
            ],
            [
              "Expired / canceled",
              "Window passed or canceled",
              "Do not fulfill"
            ]
          ]
        },
        "code": {
          "lines": [
            "// LND lookupInvoice: use settled field",
            "// lncli lookupinvoice <r_hash>",
            "// CLN: listinvoices shows status paid when settled",
            "// fulfill only when settled/paid is true"
          ]
        }
      },
      {
        "h": "Why accepted is not enough",
        "p": [
          "An accepted payment might be part of a failed route where a downstream node rejects it, or the sender may cancel before settlement. On the merchant side, a node that crashes or loses channels before settlement may never finalize. For hold invoices, accepted is intentional: you decide whether to settle after checking the order. Automated stores should never fulfill on accepted alone."
        ]
      },
      {
        "h": "Confirmation policies",
        "p": [
          "Lightning settlement is fast, usually seconds, and final once settled because the preimage is revealed. Some merchants require the funds to be settled and the invoice paid event received before shipping digital goods. Keep a small delay for very large payments if you want extra safety, and reconcile settled invoices against your order system to handle duplicates or retries."
        ]
      }
    ],
    "faq": [
      {
        "q": "When is a Lightning invoice paid?",
        "a": "When it is settled: the payment completed and your node received the funds with the preimage revealed."
      },
      {
        "q": "What does accepted mean on a Lightning invoice?",
        "a": "A payment HTLC has arrived and is in flight or held, but it is not final and can still fail or be canceled."
      },
      {
        "q": "Should I fulfill an order on an accepted Lightning payment?",
        "a": "No, unless you are intentionally using a hold invoice and then settle it after review; otherwise wait for settled status."
      },
      {
        "q": "How do I check invoice status in LND or CLN?",
        "a": "In LND use lookupInvoice and check settled; in Core Lightning use listinvoices and check status is paid."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-solana-pay-verification-replay.html",
        "t": "Solana Pay verification and replay",
        "d": "On-chain payment verification and replay protection."
      },
      {
        "h": "/qa/crypto-exchops-bitpay-invoice-paid-vs-confirmed.html",
        "t": "BitPay paid vs confirmed",
        "d": "Payment detection versus final confirmation on another system."
      },
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "BTCPay Server Lightning node",
        "d": "Self-hosted Lightning payments with BTCPay Server."
      }
    ]
  },
  {
    "slug": "crypto-exchops-stablecoin-merchant-invoice-refund",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Merchant",
    "question": "How does a merchant invoice in USDC and handle refunds?",
    "shortQ": "Invoice the customer with your USDC receiving address and a unique reference or payment link, then verify the transfer on the correct chain and mint (native USDC on that chain, not bridged or fake tokens) before fulfilling. Refunds are on-chain transfers you initiate to the payer's address or a customer-provided address, in USDC on the same chain, minus nothing unless your policy says so; record the refund transaction and check the address carefully since transfers cannot be pulled back.",
    "title": "USDC Merchant Invoices and Refunds | AutoCat",
    "desc": "Invoice in USDC by giving a verified receiving address and unique reference, verify payment on the right chain and handle refunds with on-chain transfers and strict policy checks.",
    "keywords": "USDC merchant invoice, USDC payment verification, USDC refund merchant, stablecoin invoice refund, USDC native vs bridged, merchant crypto refund",
    "lede": "USDC is a dollar-pegged stablecoin issued by Circle on multiple chains, with native USDC per chain and bridged variants on some networks. Merchants can accept it cheaply and quickly on low-fee chains such as Solana, Base or other L2s. Accepting USDC requires the same payment verification discipline as any crypto: check chain, mint, amount and recipient. Refunds are signed outbound transfers rather than pulls, so the merchant controls and must verify them.",
    "short": [
      {
        "b": "Verify chain, mint and amount.",
        "t": "Accept only the USDC contract you expect on the chain you expect and wait for finality."
      },
      {
        "b": "Refunds are outbound transfers.",
        "t": "Send USDC back to the payer address or an address the customer provides."
      },
      {
        "b": "Keep records and policies.",
        "t": "Store transaction hashes, refund IDs and amounts for accounting and disputes."
      }
    ],
    "blocks": [
      {
        "h": "Invoicing and verifying USDC",
        "p": [
          "Create a unique payment address or reference per invoice and show the exact chain and asset name to the customer so they do not send a wrapped or bridged token. Verify the transfer by reading token balance changes or transfer events for the official USDC mint and checking the amount, sender and finality. Different chains have different confirmation times and reorg risk; on L2s wait for L1 finality for large amounts if needed."
        ],
        "table": {
          "head": [
            "Check",
            "Detail"
          ],
          "rows": [
            [
              "Chain",
              "Match the network in the invoice"
            ],
            [
              "Token mint or contract",
              "Official native USDC for that chain, not bridged fake"
            ],
            [
              "Amount and decimals",
              "USDC usually 6 decimals; check exact base units"
            ],
            [
              "Finality",
              "Confirmed or finalized per chain and order size"
            ],
            [
              "Reference",
              "Unique memo or address per invoice prevents mismatch"
            ]
          ]
        },
        "code": {
          "lines": [
            "// Solana USDC example: verify token balance delta for the official mint",
            "// EVM example: parse Transfer logs on the USDC contract to recipient",
            "// mark invoice paid only after finality check succeeds"
          ]
        }
      },
      {
        "h": "Refunds and reversals",
        "p": [
          "If you need to refund, send USDC from your merchant wallet to the customer's original sending address when visible on chain, or to an address they provide after identity checks. Use the same token and chain; sending on the wrong chain can lose funds. Refunds cost network fees paid by the merchant and need enough balance for principal plus fee. Because on-chain transfers are irreversible, double-check the destination address and amount before signing, and keep a refund policy document."
        ]
      },
      {
        "h": "Compliance and stablecoin controls",
        "p": [
          "Circle can blacklist addresses under regulatory and compliance obligations, so USDC is not entirely censorship-free; merchants should follow KYC and sanctions obligations where applicable and respond to law enforcement or court orders. Keep invoices, payment hashes, refund hashes and customer records. Some businesses use a payment processor to handle invoicing, conversion and refunds for less operational work at the cost of fees and custody risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I accept USDC as a merchant?",
        "a": "Give the customer a unique USDC receiving address or reference on a stated chain, verify the transfer for the official mint and amount, and wait for finality before fulfilling."
      },
      {
        "q": "How do USDC refunds work?",
        "a": "The merchant sends USDC back as an on-chain transfer to the payer's or customer-provided address on the same chain; refunds cannot be reversed once sent."
      },
      {
        "q": "Do I need to worry about bridged USDC?",
        "a": "Yes. Bridged or wrapped tokens may not be the USDC you expect on that chain; check the official mint or contract address."
      },
      {
        "q": "Can USDC payments be frozen?",
        "a": "Circle can blacklist addresses under regulatory requirements, so stablecoin transfers are not fully censorship-resistant, though normal merchant payments are not affected."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-crypto-payment-chargeback-reversal.html",
        "t": "Crypto payment chargebacks",
        "d": "Why on-chain payments are final and what reversals still exist."
      },
      {
        "h": "/qa/crypto-exchops-solana-pay-verification-replay.html",
        "t": "Solana Pay verification",
        "d": "Verifying token payments on Solana including USDC."
      },
      {
        "h": "/qa/crypto-exchops-coinbase-onramp-fiat-usdc-base.html",
        "t": "Coinbase Onramp to USDC on Base",
        "d": "How customers can buy USDC on Base to pay merchants."
      }
    ]
  },
  {
    "slug": "crypto-exchops-crypto-payment-chargeback-reversal",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Payments · Merchant",
    "question": "Can a crypto payment be reversed by a chargeback?",
    "shortQ": "On-chain crypto transfers have no card-network chargeback and are irreversible once confirmed; only a blockchain reorg or stablecoin issuer blacklisting can undo or freeze them in rare cases. Reversals happen around the edges: the customer might charge back the card or bank payment they used to buy the crypto, or an exchange might freeze funds for fraud. Merchants should wait for finality and understand that disputes move to the fiat on-ramp, not the blockchain.",
    "title": "Crypto Payments and Chargebacks: Irreversibility | AutoCat",
    "desc": "On-chain crypto payments have no chargebacks once confirmed. Reversals occur at fiat on-ramps, exchanges or via issuer blacklists, not the blockchain; wait for finality and keep records.",
    "keywords": "crypto payment chargeback, crypto irreversible payment, can crypto payments be reversed, bitcoin chargeback, crypto merchant fraud, stablecoin blacklist",
    "lede": "Card payments can be charged back by the buyer's bank; crypto payments cannot. Once a transaction is included in a block with enough confirmations, the sender cannot pull it back and no card network can force a reversal. That protects merchants from fraud chargebacks, but creates new risks: mistaken or scam payments are also irreversible, and fraudsters may use stolen cards to buy crypto through an on-ramp before paying a merchant.",
    "short": [
      {
        "b": "No on-chain chargebacks.",
        "t": "Confirmed crypto transfers are final; there is no card network to reverse them."
      },
      {
        "b": "Reversals can happen around the edges.",
        "t": "Fiat on-ramps, exchanges and stablecoin issuers can freeze or reverse internal or fiat legs."
      },
      {
        "b": "Wait for confirmations.",
        "t": "Unconfirmed transactions can be replaced or dropped; verify finality and details before fulfilling."
      }
    ],
    "blocks": [
      {
        "h": "What can and cannot be reversed",
        "p": [
          "Bitcoin and other proof-of-work or proof-of-stake chains finalize transactions through blocks; deep reorgs are extremely rare but small reorgs on some chains happen. Stablecoin issuers like Circle or Tether can blacklist addresses under legal or compliance orders, freezing funds for everyone holding at that address. Centralized exchanges can reverse or freeze internal book transfers and may cooperate with law enforcement, but they cannot reverse on-chain transactions unless they control the recipient."
        ],
        "table": {
          "head": [
            "Mechanism",
            "Can it reverse a confirmed crypto payment?"
          ],
          "rows": [
            [
              "Blockchain reorg",
              "Theoretically possible after very few confirmations; extremely unlikely when deep"
            ],
            [
              "Stablecoin issuer blacklist",
              "Can freeze funds at blacklisted addresses"
            ],
            [
              "Exchange internal transfer",
              "Exchange can freeze or debit per its terms"
            ],
            [
              "Card or bank chargeback",
              "Only the fiat leg, not the on-chain transfer"
            ],
            [
              "Court order",
              "Can compel custodians; does not reach self-custody keys directly"
            ]
          ]
        }
      },
      {
        "h": "Fraud patterns merchants should watch",
        "p": [
          "Scammers may pay with crypto bought using stolen bank or card credentials; when the victim disputes the fiat purchase, the on-ramp or exchange loses money and may cooperate with police. Merchants receiving such funds are not immune from investigations or freezes. Another pattern is fake payment screenshots or unconfirmed transactions where the buyer replaces the fee or double-spends. Verify on your own node or trusted explorer before shipping."
        ]
      },
      {
        "h": "Merchant best practices",
        "p": [
          "Use unique invoices with references, wait for confirmations appropriate to the amount, match the exact asset and chain and keep records. For high-value orders, consider KYC and a brief hold period. If a payment is disputed, respond to legal requests with transaction records and do not rely on chargeback processes, because none exist on chain."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a crypto payment be charged back?",
        "a": "No. Confirmed on-chain crypto transactions are irreversible and not subject to card-network chargebacks."
      },
      {
        "q": "Can a crypto payment still be reversed in some cases?",
        "a": "Rarely through deep reorgs, stablecoin issuer blacklisting or exchange actions on internal or fiat funds, not through the blockchain itself."
      },
      {
        "q": "Why do some merchants still get disputes on crypto orders?",
        "a": "The customer may dispute the fiat payment used to buy the crypto, or claim fraud at their exchange, which can trigger investigations even though the on-chain transfer is final."
      },
      {
        "q": "How many confirmations should a merchant wait for?",
        "a": "It depends on the chain and order value; small payments may use fewer confirmations, high-value orders should wait for finality."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-stablecoin-merchant-invoice-refund.html",
        "t": "USDC merchant invoices and refunds",
        "d": "Handling refunds and stablecoin controls for merchants."
      },
      {
        "h": "/qa/crypto-exchops-ach-transfer-exchange-reversal.html",
        "t": "ACH transfer reversals",
        "d": "How fiat on-ramp legs can be reversed after crypto is bought."
      },
      {
        "h": "/qa/crypto-exchops-bitpay-invoice-paid-vs-confirmed.html",
        "t": "BitPay paid vs confirmed",
        "d": "Why confirmation matters before fulfilling orders."
      }
    ]
  },
  {
    "slug": "crypto-mining-bitcoin-difficulty-adjustment-2016",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Bitcoin",
    "question": "How does Bitcoin's difficulty adjustment every 2016 blocks work?",
    "shortQ": "Bitcoin targets a 10-minute average block time. Every 2016 blocks, called a difficulty epoch, nodes compute the actual time that took and multiply difficulty by actual time divided by the target time of 2016 times 10 minutes, clamped to between one quarter and four times the previous difficulty. That keeps block production near the 10-minute target as hash rate changes.",
    "title": "Bitcoin Difficulty Adjustment Every 2016 Blocks | AutoCat",
    "desc": "Bitcoin retargets mining difficulty every 2016 blocks using actual time divided by the 20,160-minute target, clamped between 0.25x and 4x. How the formula works and why blocks vary.",
    "keywords": "Bitcoin difficulty adjustment, 2016 blocks difficulty, Bitcoin retarget formula, difficulty epoch bitcoin, Bitcoin block time 10 minutes, difficulty adjustment clamp",
    "lede": "Bitcoin mining difficulty controls how many hashes are needed on average to find a valid block. As more miners join, blocks arrive faster than the 10-minute target; the protocol raises difficulty at the next retarget. Every 2016 blocks, about two weeks at the target rate, the network recalculates difficulty from the timestamps of the epoch's first and last blocks so the average stays near 10 minutes.",
    "short": [
      {
        "b": "Retarget every 2016 blocks.",
        "t": "Difficulty adjusts once per epoch of 2016 blocks, about 14 days at 10-minute blocks."
      },
      {
        "b": "Formula uses actual versus target time.",
        "t": "New difficulty equals old difficulty times actual epoch time divided by 20,160 minutes."
      },
      {
        "b": "Adjustment is clamped.",
        "t": "Each change is limited to between 0.25x and 4x of the prior difficulty."
      }
    ],
    "blocks": [
      {
        "h": "The retarget formula",
        "p": [
          "Let target time be 2016 times 10 minutes, or 20,160 minutes. Measure the time between the first and last block of the 2016-block interval using block timestamps. New difficulty is old difficulty times actual time divided by target time. If miners added hash rate and blocks came in faster, actual time is less than target, so difficulty rises. If miners leave and blocks slow, difficulty falls."
        ],
        "code": {
          "lines": [
            "// conceptual formula",
            "// targetTimespan = 2016 * 10 minutes = 1,209,600 seconds",
            "// newDifficulty = oldDifficulty * (actualTimespan / targetTimespan)",
            "// clamp: newDifficulty limited to [oldDifficulty / 4, oldDifficulty * 4]"
          ]
        }
      },
      {
        "h": "Why blocks are not always 10 minutes apart",
        "p": [
          "Ten minutes is an average. Blocks follow a Poisson process, so there can be short intervals or long gaps by chance. Difficulty only changes at epoch boundaries, so between retargets the expected block time is fixed while hash rate may drift. Timestamps can be slightly off due to miners' clocks and rules, so the measured timespan uses the interval's first and last block times with a small adjustment in the protocol rules."
        ],
        "table": {
          "head": [
            "Concept",
            "Value"
          ],
          "rows": [
            [
              "Target block interval",
              "10 minutes on average"
            ],
            [
              "Retarget interval",
              "2016 blocks"
            ],
            [
              "Target epoch duration",
              "20,160 minutes or about 14 days"
            ],
            [
              "Max upward change",
              "4x previous difficulty"
            ],
            [
              "Max downward change",
              "0.25x previous difficulty"
            ]
          ]
        }
      },
      {
        "h": "What it means for miners",
        "p": [
          "Rising network hash rate pushes difficulty up at retargets, reducing revenue per hash rate unit unless Bitcoin price rises too. Miners watch difficulty retarget estimates because they affect hashprice. A sharp hash rate drop can cause a large negative adjustment, but the clamp limits how much difficulty can fall in one epoch."
        ]
      }
    ],
    "faq": [
      {
        "q": "How often does Bitcoin difficulty adjust?",
        "a": "Every 2016 blocks, which is about every two weeks at the 10-minute average block time."
      },
      {
        "q": "What is the difficulty adjustment formula?",
        "a": "New difficulty equals old difficulty times the actual time for 2016 blocks divided by 20,160 minutes, clamped between one quarter and four times the previous difficulty."
      },
      {
        "q": "Why did Bitcoin difficulty drop?",
        "a": "If the epoch's blocks took longer than the target time, difficulty falls at the retarget, capped at a 75 percent drop per epoch."
      },
      {
        "q": "Is the next block always 10 minutes away?",
        "a": "No. Ten minutes is an average; actual intervals vary randomly around it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-hashprice-joules-per-th.html",
        "t": "Hashprice and J/TH efficiency",
        "d": "How difficulty affects revenue per unit of hash rate."
      },
      {
        "h": "/qa/crypto-mining-halving-subsidy-schedule-2028.html",
        "t": "Bitcoin halving schedule",
        "d": "How block subsidy cuts change miner revenue."
      },
      {
        "h": "/qa/crypto-mining-pool-luck-payout-variance.html",
        "t": "Pool luck and payout variance",
        "d": "Why a pool finds a different number of blocks than expected."
      }
    ]
  },
  {
    "slug": "crypto-mining-halving-subsidy-schedule-2028",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Bitcoin",
    "question": "When is the next Bitcoin halving and how does the block subsidy change?",
    "shortQ": "Bitcoin's next halving occurs when block height reaches 1,050,000, expected around 2028, and cuts the block subsidy from 3.125 BTC to 1.5625 BTC. Halvings happen every 210,000 blocks, roughly every four years: 50, 25, 12.5, 6.25, 3.125 BTC in 2024, then 1.5625 BTC. The halving cuts new supply issuance in half and reduces miner revenue from subsidy, making transaction fees more important.",
    "title": "Bitcoin Halving Schedule and Block Subsidy | AutoCat",
    "desc": "Bitcoin halves its block subsidy every 210,000 blocks, roughly four years. After 3.125 BTC in 2024, the next halving near 2028 cuts it to 1.5625 BTC at height 1,050,000.",
    "keywords": "Bitcoin halving 2028, next Bitcoin halving date, Bitcoin block subsidy schedule, 210,000 blocks halving, Bitcoin halving 1.5625 BTC, Bitcoin supply cap",
    "lede": "Bitcoin limits supply by halving the block reward every 210,000 blocks. Miners receive the subsidy plus transaction fees for each block. Each halving reduces the subsidy by half, so the rate of new bitcoin slows geometrically toward a 21 million cap. The most recent halving was in April 2024 at height 840,000, cutting the subsidy to 3.125 BTC per block.",
    "short": [
      {
        "b": "Next halving around 2028.",
        "t": "At block height 1,050,000 the subsidy drops from 3.125 BTC to 1.5625 BTC."
      },
      {
        "b": "Every 210,000 blocks.",
        "t": "Halvings occur roughly every four years, independent of calendar date."
      },
      {
        "b": "Fees become more important.",
        "t": "As subsidy shrinks, transaction fees make up a larger share of miner revenue."
      }
    ],
    "blocks": [
      {
        "h": "Halving schedule",
        "p": [
          "The subsidy started at 50 BTC per block in 2009. Halving counts at 210,000-block intervals give the schedule. Dates are estimates because block production averages ten minutes but varies around it. The exact height, not an anniversary date, triggers the halving."
        ],
        "table": {
          "head": [
            "Halving",
            "Height",
            "Subsidy after halving",
            "Approx. year"
          ],
          "rows": [
            [
              "1st",
              "210,000",
              "25 BTC",
              "2012"
            ],
            [
              "2nd",
              "420,000",
              "12.5 BTC",
              "2016"
            ],
            [
              "3rd",
              "630,000",
              "6.25 BTC",
              "2020"
            ],
            [
              "4th",
              "840,000",
              "3.125 BTC",
              "2024"
            ],
            [
              "5th",
              "1,050,000",
              "1.5625 BTC",
              "2028"
            ]
          ]
        }
      },
      {
        "h": "Effect on miners and fees",
        "p": [
          "A halving instantly halves subsidy revenue per block. Miners with high-cost power may turn off if price does not compensate, causing hash rate to adjust and difficulty to fall later. Transaction fees become a larger share of block revenue over time. Miners often plan for halvings by upgrading to more efficient ASICs and securing cheaper power contracts."
        ]
      },
      {
        "h": "Supply and long-term outlook",
        "p": [
          "The geometric series of subsidies approaches 21 million bitcoin, expected to be nearly fully issued around 2140. After many halvings, subsidy becomes tiny and miner security relies mainly on fees. Anyone modeling mining revenue should use the correctly halved subsidy for the block height, plus current fee levels."
        ]
      }
    ],
    "faq": [
      {
        "q": "When is the next Bitcoin halving?",
        "a": "At block height 1,050,000, expected around 2028, cutting the subsidy from 3.125 BTC to 1.5625 BTC."
      },
      {
        "q": "How many blocks between halvings?",
        "a": "Every 210,000 blocks, roughly four years at 10-minute average blocks."
      },
      {
        "q": "What happens to the current subsidy after the halving?",
        "a": "It is halved: 3.125 BTC becomes 1.5625 BTC per block, plus transaction fees."
      },
      {
        "q": "Is the halving date exact?",
        "a": "No. It is determined by block height, so the date depends on how fast blocks are mined."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-bitcoin-difficulty-adjustment-2016.html",
        "t": "Bitcoin difficulty adjustment",
        "d": "How block timing and difficulty retargeting work."
      },
      {
        "h": "/qa/crypto-mining-bitcoin-block-reward-fees.html",
        "t": "Bitcoin block reward and fees",
        "d": "How subsidy and fees together form miner revenue."
      },
      {
        "h": "/qa/crypto-mining-hashprice-joules-per-th.html",
        "t": "Hashprice and hardware efficiency",
        "d": "How halvings and difficulty affect mining profitability."
      }
    ]
  },
  {
    "slug": "crypto-mining-pool-pps-fpps-pplns-payout",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Pools",
    "question": "What is the difference between PPS, FPPS and PPLNS mining pool payouts?",
    "shortQ": "PPS pays a fixed amount per share regardless of whether the pool finds a block, so the pool takes the luck risk and charges a higher fee. FPPS is PPS plus an estimated share of transaction fees. PPLNS pays out only when blocks are found, proportional to your shares in the last N shares, so miners share block luck and often pay lower fees. Choose based on variance tolerance and fee rates.",
    "title": "Mining Pool Payouts: PPS, FPPS and PPLNS | AutoCat",
    "desc": "PPS pays fixed per-share reward, FPPS adds transaction fees, and PPLNS shares actual block rewards by recent shares. Compare variance, fees and payout timing between schemes.",
    "keywords": "PPS vs FPPS vs PPLNS, mining pool payout schemes, full pay per share, pay per last N shares, bitcoin mining pool fees, solo vs pool payout",
    "lede": "Mining pools smooth out block discovery by sharing rewards among many miners. Payout schemes decide how that reward is split and who bears the risk of finding blocks slower or faster than average. PPS and FPPS give miners predictable income but cost more in fees, while PPLNS ties your payout to the pool's actual block luck and usually charges lower fees. No scheme changes expected value much; they differ in variance, fees and timing.",
    "short": [
      {
        "b": "PPS: steady payout per share.",
        "t": "Pool pays a fixed rate for every valid share; pool absorbs block luck."
      },
      {
        "b": "FPPS: PPS plus fees.",
        "t": "Same steady model with an added share of transaction fees."
      },
      {
        "b": "PPLNS: paid when blocks are found.",
        "t": "Payouts depend on shares in the last N; lower fee but more variance."
      }
    ],
    "blocks": [
      {
        "h": "How each scheme pays",
        "p": [
          "PPS calculates expected value per share from network difficulty and block subsidy, then pays that fixed amount daily or per payout interval regardless of blocks found. FPPS adds an estimate of transaction fees to that per-share payment. PPLNS tracks the last N difficulty shares submitted by miners; when the pool finds a block, the reward is divided among miners with shares in that window in proportion to their shares."
        ],
        "table": {
          "head": [
            "Scheme",
            "Payout timing",
            "Variance for miner",
            "Typical pool fee"
          ],
          "rows": [
            [
              "PPS",
              "Fixed per share",
              "None for block luck",
              "Highest"
            ],
            [
              "FPPS",
              "Fixed per share plus fees",
              "None for block luck and fee estimate",
              "High"
            ],
            [
              "PPLNS",
              "Only when pool finds blocks",
              "High, depends on pool luck",
              "Lower"
            ],
            [
              "SOLO",
              "Only when you find a block",
              "Extreme",
              "Small or none"
            ]
          ]
        }
      },
      {
        "h": "Choosing a scheme",
        "p": [
          "PPS and FPPS suit miners who need predictable cash flow to cover power bills. PPLNS can yield slightly better average returns due to lower fees but can have stretches without a block, especially for small pools. Pool hop resistance also differs, which is why PPLNS uses a last N shares window. Check pool reputation, fee structure, payout threshold, transparency and whether fees are included in quoted fees."
        ]
      },
      {
        "h": "Fees and payout mechanics",
        "p": [
          "Pool fees are usually a percentage of the reward, and payouts occur when accumulated balance passes a threshold, either on chain or via Lightning. Some pools charge extra for FPPS because they hedge fee revenue. Miners should calculate net expected revenue including pool fee, payout fees and stale share rate rather than comparing only the headline fee percentage."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is PPS in mining?",
        "a": "Pay Per Share: the pool pays a fixed amount per valid share regardless of whether it finds blocks, taking on block luck variance."
      },
      {
        "q": "What does FPPS add over PPS?",
        "a": "Full Pay Per Share includes an estimated share of transaction fees in the per-share payout."
      },
      {
        "q": "How does PPLNS differ from PPS?",
        "a": "PPLNS pays only when the pool finds a block, dividing it among miners with shares in the last N shares, so miners bear more variance but usually pay lower fees."
      },
      {
        "q": "Which payout scheme is most profitable?",
        "a": "Expected value is similar across schemes; differences come from fees, variance and pool luck, so choose based on cash-flow needs and fee tolerance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-pool-luck-payout-variance.html",
        "t": "Pool luck and payout variance",
        "d": "Why PPLNS payouts can vary from expected value."
      },
      {
        "h": "/qa/crypto-mining-solo-lottery-block-chance.html",
        "t": "Solo mining lottery odds",
        "d": "The extreme variance option compared with pooled mining."
      },
      {
        "h": "/qa/crypto-mining-pool-minimum-payout-threshold.html",
        "t": "Pool minimum payout thresholds",
        "d": "How payout thresholds and fees affect receiving coins."
      }
    ]
  },
  {
    "slug": "crypto-mining-hashprice-joules-per-th",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Economics",
    "question": "What is hashprice, and why do miners track J/TH efficiency?",
    "shortQ": "Hashprice is the expected revenue per unit of hash rate per day, usually quoted in USD per TH/s per day, from block subsidy and fees divided across network hash rate. J/TH is hardware efficiency: joules of energy per terahash of work. Lower J/TH means less power for the same hash rate, so miners multiply hash rate by J/TH to get watts and compare hashprice revenue against electricity cost and overhead to judge profitability.",
    "title": "Hashprice and J/TH: Mining Hardware Economics | AutoCat",
    "desc": "Hashprice is mining revenue per TH/s per day. J/TH measures ASIC energy efficiency; lower is better. Use both to calculate power draw, daily revenue and breakeven electricity price.",
    "keywords": "hashprice, J/TH efficiency, mining hashprice calculation, joules per terahash, ASIC efficiency, bitcoin mining breakeven electricity",
    "lede": "Mining economics boils down to revenue per hash versus cost per hash. Hashprice expresses revenue in dollars per terahash per second per day, influenced by Bitcoin price, difficulty, block subsidy and fees. Hardware efficiency, measured in joules per terahash (J/TH), expresses cost side: how much electricity the machine burns to deliver that hash rate. Together they tell you whether a machine is profitable at your power price.",
    "short": [
      {
        "b": "Hashprice = revenue per hash.",
        "t": "USD earned per TH/s per day from subsidy and fees at current difficulty."
      },
      {
        "b": "J/TH = energy efficiency.",
        "t": "Joules burned per terahash; lower means more efficient hardware."
      },
      {
        "b": "Profit = hashprice minus power cost.",
        "t": "Power in watts = hash rate in TH/s times J/TH; daily kWh drives electricity cost."
      }
    ],
    "blocks": [
      {
        "h": "Calculating power and cost from J/TH",
        "p": [
          "A miner with hash rate H in TH/s and efficiency E in J/TH draws about H times E watts at the wall. Daily energy is watts times 24 divided by 1000 in kWh. Multiply by your electricity price per kWh for daily power cost, then add cooling, maintenance and pool fees. Compare with daily revenue which is hashprice times H."
        ],
        "code": {
          "lines": [
            "// example: H = 200 TH/s, E = 20 J/TH, power price $0.06/kWh",
            "// watts = H * E = 4000 W = 4 kW",
            "// daily kWh = 4 * 24 = 96 kWh",
            "// daily cost = 96 * 0.06 = $5.76",
            "// daily revenue = hashprice * 200 TH/s (check current hashprice)"
          ]
        },
        "table": {
          "head": [
            "Metric",
            "Meaning"
          ],
          "rows": [
            [
              "Hashprice",
              "Revenue per TH/s per day in USD"
            ],
            [
              "J/TH",
              "Energy used per terahash; lower is better"
            ],
            [
              "Power draw (W)",
              "Hash rate (TH/s) times J/TH"
            ],
            [
              "Daily kWh",
              "Watts times 24 divided by 1000"
            ],
            [
              "Shutdown price",
              "Bitcoin price below which mining loses money at your power cost"
            ]
          ]
        }
      },
      {
        "h": "What moves hashprice",
        "p": [
          "Higher Bitcoin price raises hashprice; higher network difficulty lowers it because the same hash rate earns a smaller share of blocks; halving cuts subsidy in half; higher transaction fees raise it slightly. Hashprice is volatile and miners use it to decide whether to run, curtail or sell hardware. Older inefficient ASICs become unprofitable first when hashprice falls."
        ]
      },
      {
        "h": "Comparing hardware",
        "p": [
          "A machine with lower J/TH but higher price may pay back faster in high power cost regions; a cheaper older model can still work with very cheap stranded energy. Always compare total cost including infrastructure, immersion or air cooling, uptime and maintenance, and model revenue with conservative hashprice scenarios."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is hashprice in Bitcoin mining?",
        "a": "The expected mining revenue per unit of hash rate per day, usually in USD per TH/s per day, based on subsidy, fees and network difficulty."
      },
      {
        "q": "What does J/TH mean for an ASIC?",
        "a": "Joules per terahash: how much energy the miner uses per terahash per second of hash rate; lower numbers are more efficient."
      },
      {
        "q": "How do I calculate miner power consumption?",
        "a": "Multiply the miner's hash rate in TH/s by its J/TH efficiency to get watts, then convert to kWh per day."
      },
      {
        "q": "Why do miners track J/TH so closely?",
        "a": "Electricity is the largest ongoing cost; lower J/TH means lower cost per hash and better survival when hashprice falls."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-electricity-cost-kwh-calculation.html",
        "t": "Mining electricity cost per kWh",
        "d": "How to compute full electricity cost with cooling and fees."
      },
      {
        "h": "/qa/crypto-mining-bitcoin-difficulty-adjustment-2016.html",
        "t": "Bitcoin difficulty adjustment",
        "d": "How difficulty changes affect hashprice."
      },
      {
        "h": "/qa/crypto-mining-at-home-profitability-breakeven.html",
        "t": "At-home mining breakeven",
        "d": "Applying hashprice and J/TH to home mining."
      }
    ]
  },
  {
    "slug": "crypto-mining-solo-lottery-block-chance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Solo",
    "question": "How do solo mining lotteries work, and what is the chance of finding a block?",
    "shortQ": "A solo miner points hash rate at a template from their own node or a solo pool and keeps the full block reward if they find a block. The chance per block equals your hash rate divided by the network hash rate; with a small miner, that is extraordinarily low, so expected time to a block can be years. It is a lottery with the same long-run expected value as pooled mining, minus pool fees, but with huge variance.",
    "title": "Solo Bitcoin Mining: Block Odds as a Lottery | AutoCat",
    "desc": "Solo mining gives you the whole block reward if you find a block, with probability equal to your hash rate share of the network. Small miners face tiny odds and high variance.",
    "keywords": "solo bitcoin mining, solo mining lottery, chance of finding bitcoin block, solo mining expected time, solo pool bitcoin, solo mining odds calculation",
    "lede": "Solo mining means mining for yourself rather than sharing rewards in a pool. When your machine finds a valid block, you receive the entire subsidy plus fees. The protocol does not care how much hash rate you have: each hash has the same tiny probability of meeting the target. That makes solo mining a high-variance lottery where your share of network hash rate determines your odds.",
    "short": [
      {
        "b": "Your odds are your hash share.",
        "t": "Chance of finding the next block roughly equals your hash rate divided by total network hash rate."
      },
      {
        "b": "Full reward if you win.",
        "t": "You keep the entire block subsidy plus fees, minus solo pool fee if used."
      },
      {
        "b": "Huge variance, same expectation.",
        "t": "Expected value is similar to pooled mining, but payouts can be zero for years."
      }
    ],
    "blocks": [
      {
        "h": "Estimating your chance",
        "p": [
          "If the network hash rate is H_network and your miner has H_you, your share is H_you divided by H_network. For a 100 TH/s miner and a network around 800 EH/s, that is about 1 in 8 million per block, with blocks every ten minutes on average. Expected time to find one block is the inverse of the per-block probability multiplied by ten minutes, which can be decades for home miners."
        ],
        "code": {
          "lines": [
            "// probability per block = yourHashrate / networkHashrate",
            "// example: 100e12 / 800e18 = 1.25e-7 per block",
            "// expected blocks per day = 144 * probability",
            "// expected days per block = 1 / (144 * probability)"
          ]
        }
      },
      {
        "h": "Solo pools and software",
        "p": [
          "Running your own node and stratum server is possible but complex. Solo pools like public solo mining pools let small miners submit shares and take a small fee, paying out the full block reward when a miner finds a block. Some providers offer lottery-like solo contracts or hash rate lotteries where many small miners combine attempts with individual winners."
        ]
      },
      {
        "h": "Is solo mining rational?",
        "p": [
          "Financially, expected value before fees is close to pooled PPLNS or FPPS, so some miners choose solo for full reward and no pool trust, accepting variance. For businesses that need regular cash flow to pay power bills, solo mining is usually unsuitable. For hobbyists with very cheap power, it can be entertainment plus a small chance of a large payout."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the probability of solo mining a Bitcoin block?",
        "a": "Approximately your hash rate divided by the network total hash rate for each block; small miners face odds of one in millions or worse."
      },
      {
        "q": "How long does solo mining take to find a block?",
        "a": "Expected time is the inverse of your per-block probability times ten minutes, which can be years or decades for consumer hardware."
      },
      {
        "q": "Do solo miners keep the whole block reward?",
        "a": "Yes, if they find a block they receive the full subsidy plus transaction fees, minus any small solo pool fee."
      },
      {
        "q": "Is solo mining more profitable than pool mining?",
        "a": "Long-run expected value is similar and slightly higher without pool fees, but variance is extreme and many miners never find a block."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-pool-pps-fpps-pplns-payout.html",
        "t": "Mining pool payout schemes",
        "d": "Pooled alternatives with lower variance."
      },
      {
        "h": "/qa/crypto-mining-pool-luck-payout-variance.html",
        "t": "Pool luck and payout variance",
        "d": "How variance works even in pools."
      },
      {
        "h": "/qa/crypto-mining-hashprice-joules-per-th.html",
        "t": "Hashprice and J/TH",
        "d": "Expected value per hash rate for any mining setup."
      }
    ]
  },
  {
    "slug": "crypto-mining-asic-firmware-immersion-risks",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Hardware",
    "question": "Can I change my ASIC firmware, and what risks come with it?",
    "shortQ": "Many Bitcoin ASICs can run third-party firmware such as Braiins OS+, VNish or LuxOS, which adds autotuning, undervolting or overclocking and sometimes better efficiency or monitoring, but it usually voids the manufacturer warranty and risks instability, overheating, hash board damage or security issues. Immersion cooling adds risks too: fluid compatibility, seals and thermal paste, pump failures and vendor warranty conditions. Test on one unit and keep a factory restore path.",
    "title": "ASIC Firmware and Immersion Cooling Risks | AutoCat",
    "desc": "Third-party ASIC firmware can tune efficiency and voltage but risks warranty loss, instability, thermal damage and security. Immersion cooling adds fluid, seal and maintenance requirements.",
    "keywords": "ASIC firmware, Braiins OS+ Antminer, VNish firmware risks, ASIC immersion cooling, miner warranty firmware, ASIC autotuning overclock",
    "lede": "Bitminer manufacturers ship locked firmware with limited tuning. Third-party firmware projects replace it to expose clock, voltage and fan controls and to support immersion or hydro setups. They can improve efficiency and uptime if used carefully, but they also move thermal and electrical risk onto the operator. Immersion cooling changes the physical environment from air to dielectric fluid, bringing compatibility and maintenance issues alongside efficiency gains.",
    "short": [
      {
        "b": "Firmware can help but voids warranty.",
        "t": "Autotuning and undervolting may raise efficiency; manufacturer support and warranty usually end."
      },
      {
        "b": "Hardware and security risk.",
        "t": "Overclocking can overheat or damage hash boards; third-party firmware may expose remote access."
      },
      {
        "b": "Immersion needs compatibility.",
        "t": "Fluid, seals, thermal paste and pumps must suit the miner, and warranty may be void."
      }
    ],
    "blocks": [
      {
        "h": "What third-party firmware changes",
        "p": [
          "Custom firmware can tune per-chip voltage and frequency, run autotuning profiles, control fan curves, report detailed telemetry and support immersion or hydro cooling. Undervolting can reduce power draw and improve J/TH at the cost of hash rate; overclocking raises hash rate but increases heat and power. Some firmware locks you into the provider's pool or charges a fee, and installation requires flashing SD cards or using the web interface."
        ],
        "table": {
          "head": [
            "Risk area",
            "Detail"
          ],
          "rows": [
            [
              "Warranty",
              "Manufacturer warranty typically voided by third-party firmware or immersion"
            ],
            [
              "Thermal and electrical",
              "Bad tuning profiles can overheat chips or damage power supplies"
            ],
            [
              "Security",
              "Remote management features may expose miners on the internet"
            ],
            [
              "Pool lock-in",
              "Some firmware requires specific pools or fees"
            ],
            [
              "Recovery",
              "Flashing failure can brick a control board; keep factory restore method"
            ]
          ]
        }
      },
      {
        "h": "Immersion cooling considerations",
        "p": [
          "Immersion places hash boards in dielectric fluid, either single-phase with pumps and heat exchangers or two-phase with phase change. Fluid choice matters: wrong fluids can degrade plastics, adhesives or thermal pads. Miners must be prepared for immersion, with fans removed and seals checked, and vendors may have specific immersion-approved models and warranty terms. Maintenance includes fluid testing, filtration, pump and heat exchanger care and leak detection."
        ]
      },
      {
        "h": "Safer rollout",
        "p": [
          "If experimenting, use one miner first, measure power draw from the wall, junction temperatures and stability for several days, and keep stock firmware files and flashing tools backed up. Isolate management networks from the internet with VPNs or firewalls. For immersion, confirm compatibility with the hardware vendor and follow fluid manufacturer guidance on materials and maintenance intervals."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does third-party ASIC firmware void the warranty?",
        "a": "In most cases yes. Manufacturers generally consider custom firmware and immersion modifications outside warranty coverage."
      },
      {
        "q": "Is Braiins OS+ or VNish safe for my ASIC?",
        "a": "They are widely used, but risk comes from configuration choices: voltage and frequency tuning can overheat or damage boards if pushed too far."
      },
      {
        "q": "Can any ASIC be used in immersion cooling?",
        "a": "Not all. Model compatibility, seals, thermal pads and fluid type matter; check vendor guidance and warranty terms before converting."
      },
      {
        "q": "How do I avoid hardware damage from firmware tuning?",
        "a": "Start with conservative profiles, monitor wall power and chip temperatures, test one unit first and keep a factory restore path."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-antminer-noise-heat-ventilation.html",
        "t": "Antminer noise, heat and ventilation",
        "d": "Air-cooled home mining considerations before switching to immersion."
      },
      {
        "h": "/qa/crypto-mining-electricity-cost-kwh-calculation.html",
        "t": "Electricity cost per kWh",
        "d": "How firmware tuning changes power costs."
      },
      {
        "h": "/qa/crypto-mining-miner-reject-rate-stale-share.html",
        "t": "Miner reject rate and stale shares",
        "d": "Monitoring mining stability and pool efficiency."
      }
    ]
  },
  {
    "slug": "crypto-mining-electricity-cost-kwh-calculation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Economics",
    "question": "How do I estimate mining electricity cost per day from wattage?",
    "shortQ": "Multiply the miner's power draw in watts by hours of operation, divide by 1000 to get kilowatt-hours, then multiply by your electricity price per kWh. For example, 3,250 W running 24 hours uses 78 kWh per day, costing $4.68 at $0.06/kWh. Measure actual wall watts with a meter, add PSU and cooling losses, and include all utility charges and taxes.",
    "title": "Mining Electricity Cost: kWh per Day Calculation | AutoCat",
    "desc": "Estimate mining electricity cost by converting wattage to kWh per day and multiplying by your power price. Include cooling, PSU losses, utility fees and time-of-use rates.",
    "keywords": "mining electricity cost calculation, kWh per day miner, ASIC wattage cost, bitcoin mining power cost, miner daily electricity cost formula",
    "lede": "Electricity is the dominant operating cost in proof-of-work mining, so getting the kWh math right decides profitability. Miners quote power in watts or kilowatts, utilities bill in kilowatt-hours, and the conversion is simple once you use wall-meter measurements rather than nameplate numbers. The formula also helps compare power contracts and curtailment decisions.",
    "short": [
      {
        "b": "Formula: kWh = watts times hours divided by 1000.",
        "t": "Daily kWh is watts times 24 divided by 1000; multiply by your electricity rate for the daily cost."
      },
      {
        "b": "Cost = kWh times price per kWh.",
        "t": "Multiply daily kWh by your all-in electricity rate including fees and taxes."
      },
      {
        "b": "Measure at the wall.",
        "t": "Use a meter, add cooling and PSU overhead, and consider time-of-use rates."
      }
    ],
    "blocks": [
      {
        "h": "Formula and worked example",
        "p": [
          "Daily kWh equals wall watts times 24 divided by 1000. Daily cost is daily kWh times electricity price. For 3,250 W at 0.06 dollars per kWh: 3,250 times 24 divided by 1000 equals 78 kWh, times 0.06 equals 4.68 dollars per day, or about 140 dollars per month. Cooling fans, immersion pumps and heat rejection can add roughly 5 to 15 percent depending on the setup."
        ],
        "code": {
          "lines": [
            "const watts = 3250;",
            "const kwhPerDay = watts * 24 / 1000; // 78 kWh",
            "const pricePerKwh = 0.06;",
            "const costPerDay = kwhPerDay * pricePerKwh; // 4.68 USD",
            "const costPerMonth = costPerDay * 30.4;"
          ]
        }
      },
      {
        "h": "What to include beyond the headline rate",
        "p": [
          "Residential and commercial rates include supply and delivery charges, taxes and sometimes demand charges. Time-of-use plans charge more at peak hours, so miners may curtail at peaks if they can do so remotely. Nameplate wattage on a miner can differ from wall draw due to efficiency, ambient temperature and firmware tuning like undervolting. Use a power meter or the miner's detailed telemetry checked against a meter."
        ],
        "table": {
          "head": [
            "Item",
            "Typical addition"
          ],
          "rows": [
            [
              "PSU and conversion losses",
              "A few percent depending on firmware and PSU"
            ],
            [
              "Fans and cooling pumps",
              "Several percent for air or immersion loops"
            ],
            [
              "Cooling or ventilation",
              "Depends on climate and heat rejection method"
            ],
            [
              "Taxes and utility fees",
              "Region-specific per kWh additions"
            ],
            [
              "Time-of-use or demand charges",
              "Can raise effective rate at peak times"
            ]
          ]
        }
      },
      {
        "h": "Using it for decisions",
        "p": [
          "Compare daily cost against daily revenue from hashprice times your hash rate. If revenue is below power cost, consider shutting down or moving to cheaper power. For home setups with high per-kWh rates, small miners rarely break even, so run the numbers before buying hardware and add noise and heat costs to the total picture."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many kWh does a miner use per day?",
        "a": "Watts times 24 divided by 1000. A 3,250 W miner uses about 78 kWh per day before cooling overhead."
      },
      {
        "q": "How do I calculate mining electricity cost?",
        "a": "Convert watts to daily kWh, then multiply by your all-in electricity price per kWh including fees and taxes."
      },
      {
        "q": "Should I use nameplate wattage?",
        "a": "No, measure actual wall draw; firmware tuning, ambient heat and PSU efficiency change real power use."
      },
      {
        "q": "Does cooling add to mining electricity cost?",
        "a": "Yes. Fans, pumps and air conditioning or heat rejection add a percentage on top of the miner's own consumption."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-hashprice-joules-per-th.html",
        "t": "Hashprice and J/TH efficiency",
        "d": "Computing revenue per hash rate to compare with power cost."
      },
      {
        "h": "/qa/crypto-mining-at-home-profitability-breakeven.html",
        "t": "Home mining breakeven",
        "d": "Putting electricity cost into a full profitability check."
      },
      {
        "h": "/qa/crypto-mining-asic-firmware-immersion-risks.html",
        "t": "ASIC firmware and immersion risks",
        "d": "How tuning changes power draw and cooling needs."
      }
    ]
  },
  {
    "slug": "crypto-mining-antminer-noise-heat-ventilation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Hardware",
    "question": "How much noise and heat does a home ASIC miner produce?",
    "shortQ": "Modern air-cooled ASIC miners like Antminer S19 or S21 series produce roughly 70 to 90 dB of high-pitched fan noise and around 3,000 to 3,500 watts of heat, similar to a space heater running continuously. Homes need a dedicated 240V circuit, strong intake and exhaust ventilation or an outdoor or garage location, and noise insulation. Immersion or hydro cooling reduces fan noise but adds cost and complexity.",
    "title": "Home ASIC Mining: Noise, Heat and Ventilation | AutoCat",
    "desc": "Home ASIC miners make loud fan noise (roughly 70 to 90 dB) and release 3 kW or more of heat. Plan ventilation, dedicated power circuits, noise isolation and dust filtering.",
    "keywords": "Antminer noise dB, ASIC miner heat home, home bitcoin mining ventilation, ASIC noise level, miner 240v circuit, ASIC heat exhaust",
    "lede": "ASIC miners are industrial machines designed for warehouses, not living rooms. Their cooling fans run at high RPM to move enough air through dense hash boards, producing loud broadband noise and pushing thousands of watts of heat into the room. A home miner that works reliably needs power, airflow, temperature control and sound management planned before the machine arrives.",
    "short": [
      {
        "b": "Loud fans.",
        "t": "Air-cooled ASICs typically run around 70 to 90 dB, louder than a vacuum cleaner."
      },
      {
        "b": "Thousands of watts of heat.",
        "t": "A 3 kW miner warms a room like a small space heater running nonstop."
      },
      {
        "b": "Plan power and airflow.",
        "t": "Dedicated 240V circuit, hot air exhaust outside, cool air intake and dust filters."
      }
    ],
    "blocks": [
      {
        "h": "Noise and heat in numbers",
        "p": [
          "Smaller home-oriented miners can be quieter, but full-size 3 kW class ASICs usually need high-speed fans that are audible through walls. Heat output in BTUs is about 3.412 times watts, so a 3,250 W miner produces roughly 11,000 BTU per hour. If the exhaust is not vented outside, the room and then the house heat up quickly, increasing cooling cost and reducing miner efficiency."
        ],
        "table": {
          "head": [
            "Factor",
            "Typical range and impact"
          ],
          "rows": [
            [
              "Noise",
              "Around 70 to 90 dB for full-size air-cooled ASICs"
            ],
            [
              "Heat",
              "About 3.412 BTU per watt, roughly 11,000 BTU/h for 3.25 kW"
            ],
            [
              "Power supply",
              "Mostly 220 to 240 V circuits with dedicated breaker"
            ],
            [
              "Airflow",
              "Needs cool intake and exhaust, air filters to reduce dust"
            ],
            [
              "Ambient temperature",
              "High room temps lower hashrate or trigger thermal throttling"
            ]
          ]
        }
      },
      {
        "h": "Ventilation setups",
        "p": [
          "Common home setups exhaust hot air through a window or wall with an inline duct fan and keep cool air entering from another opening. Garage, utility room or outdoor shed setups are popular but need protection from moisture, dust, insects and extreme cold or heat. Do not recirculate hot exhaust back into the intake. Vibration and fan noise can travel through walls, so mounting on isolation pads and adding insulation helps."
        ]
      },
      {
        "h": "Electrical safety",
        "p": [
          "A 3 kW miner draws about 13 to 15 amps at 240 V, requiring a properly sized circuit, breaker and wiring installed by a qualified electrician. Avoid daisy-chaining extension cords or sharing circuits with other large loads. Use a power meter to verify draw, and keep power supplies dust-free. If you do not own the property, check rules and insurance because mining increases fire and electrical risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "How loud is an Antminer?",
        "a": "Full-size air-cooled Antminer-style ASICs typically produce about 70 to 90 dB of fan noise, which is loud enough to need a separate room or enclosure."
      },
      {
        "q": "How much heat does a Bitcoin miner produce?",
        "a": "Heat output is about 3.412 BTU per watt; a 3,250 W miner produces around 11,000 BTU per hour, comparable to a strong space heater."
      },
      {
        "q": "What circuit does a home ASIC miner need?",
        "a": "Most full-size miners need a dedicated 220 to 240 V circuit sized for 15 amps or more, installed by an electrician."
      },
      {
        "q": "Can I use the heat from mining?",
        "a": "Yes, heat can be ducted to warm spaces or water, but it needs careful engineering; otherwise vent it outside to keep the miner cool."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-electricity-cost-kwh-calculation.html",
        "t": "Mining electricity cost per kWh",
        "d": "Calculating power cost from miner wattage."
      },
      {
        "h": "/qa/crypto-mining-asic-firmware-immersion-risks.html",
        "t": "ASIC firmware and immersion cooling",
        "d": "Immersion and hydro cooling as ways to cut fan noise and heat."
      },
      {
        "h": "/qa/crypto-mining-usb-miner-hashrate-reality.html",
        "t": "Tiny USB miners reality check",
        "d": "Low-noise low-power miners and why they earn nothing."
      }
    ]
  },
  {
    "slug": "crypto-mining-stratum-v2-job-negotiation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Stratum",
    "question": "What does Stratum V2 add over Stratum V1 for miners?",
    "shortQ": "Stratum V2 is a newer mining protocol with binary messaging, encryption and authentication, and job negotiation that lets miners or template providers choose which transactions go into blocks instead of relying on pools deciding everything. It reduces bandwidth and gives miners template freedom to support decentralization, while separating roles like template provider, job selector and translator. V1 sends plaintext JSON jobs from the pool, and the pool fully controls block templates.",
    "title": "Stratum V2: Job Negotiation and Template Freedom | AutoCat",
    "desc": "Stratum V2 adds encrypted binary messaging and job negotiation so miners can choose block templates from template providers, unlike Stratum V1 where pools control templates over plaintext JSON.",
    "keywords": "Stratum V2 vs V1, Stratum V2 job negotiation, template provider stratum v2, mining protocol encryption, stratum v2 roles, Bitcoin mining decentralization",
    "lede": "Stratum V1, the long-standing pool-miner protocol, is plaintext JSON where the pool sends jobs and the miner hashes them. The pool decides the block template and transaction ordering. Stratum V2 redesigns the protocol with binary frames, encryption and role separation, and it introduces job negotiation so miners can pick templates from a template provider, usually their own Bitcoin node, reducing pool control over what goes into blocks.",
    "short": [
      {
        "b": "Encrypted binary protocol.",
        "t": "V2 uses authenticated encryption and compact binary messages, cutting bandwidth and snooping."
      },
      {
        "b": "Template freedom.",
        "t": "Miners can negotiate jobs and select templates from a template provider rather than accepting the pool's block."
      },
      {
        "b": "Role separation.",
        "t": "Template provider, job selector, translator and validator roles can be separate pieces of software."
      }
    ],
    "blocks": [
      {
        "h": "Stratum V1 versus V2",
        "p": [
          "In V1 the pool constructs the block template and sends jobs in JSON over plaintext, so the pool effectively decides transaction inclusion and ordering. In V2, a template provider produces block templates and miners negotiate jobs with them, with a job selector choosing among templates. Messages are binary and can be end-to-end encrypted, which also reduces data usage for large farms."
        ],
        "table": {
          "head": [
            "Feature",
            "Stratum V1",
            "Stratum V2"
          ],
          "rows": [
            [
              "Encoding",
              "Plaintext JSON",
              "Binary messages"
            ],
            [
              "Encryption",
              "None by default",
              "AEAD encryption and authentication"
            ],
            [
              "Template control",
              "Pool chooses",
              "Template provider and job negotiation allow miner choice"
            ],
            [
              "Bandwidth",
              "Higher",
              "Lower"
            ],
            [
              "Roles",
              "Pool and miner",
              "Template provider, job selector, translator, validator"
            ]
          ]
        }
      },
      {
        "h": "How miners use it",
        "p": [
          "A miner or farm can run a template provider connected to their own Bitcoin node and use Stratum V2 to select templates, or use a translator that speaks V2 upstream and V1 down to existing ASICs. Not all pools support V2 and features depend on which roles are deployed. Pools may still offer V1 compatibility while V2 adoption grows."
        ]
      },
      {
        "h": "Why template freedom matters",
        "p": [
          "If a few pools control block templates, they can influence which transactions are included, for example through filtering policies. Template freedom lets miners with their own nodes propose blocks including all valid transactions. Combined with encryption, V2 also makes it harder for attackers to observe or manipulate miner-pool traffic and helps prevent hashrate hijacking."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Stratum V2?",
        "a": "A revised Bitcoin mining protocol using binary encrypted messages and role separation, with job negotiation for block templates."
      },
      {
        "q": "What is job negotiation in Stratum V2?",
        "a": "A mechanism letting miners and template providers negotiate which block template to work on instead of the pool dictating the template."
      },
      {
        "q": "Can I use Stratum V2 with existing ASICs?",
        "a": "ASICs usually speak Stratum V1, so a translator or compatible firmware sits between the V2 roles and the miner."
      },
      {
        "q": "Why does Stratum V2 matter for decentralization?",
        "a": "It lets miners choose block templates via their own template provider, reducing the power of pools to decide transaction inclusion."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-pool-pps-fpps-pplns-payout.html",
        "t": "Mining pool payout schemes",
        "d": "How pools pay miners whose shares they coordinate."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-full-node-requirements.html",
        "t": "Bitcoin full node requirements",
        "d": "Running the node that can serve as a template provider."
      },
      {
        "h": "/qa/crypto-mining-bitcoin-block-reward-fees.html",
        "t": "Block subsidy and transaction fees",
        "d": "What goes into the templates miners negotiate over."
      }
    ]
  },
  {
    "slug": "crypto-mining-pool-minimum-payout-threshold",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Pools",
    "question": "Why is my mining pool payout below the threshold or not arriving?",
    "shortQ": "Pools accumulate your earnings until they reach the minimum payout threshold, which is often set in the balance or payout settings and varies by coin and payout method. Below the threshold nothing is sent. If you are above threshold, delays can come from the pool's payout schedule, on-chain fee settings, a wrong wallet address or an exchange deposit requirement such as a memo or minimum amount. Check the pool dashboard, payout policy and your address settings.",
    "title": "Mining Pool Payout Thresholds and Delays | AutoCat",
    "desc": "Mining pools only send payouts once your balance reaches the minimum threshold. Below it earnings accumulate. Check payout schedule, fees, wallet address and exchange deposit rules.",
    "keywords": "mining pool minimum payout, pool payout threshold, mining payout not arriving, pool payout schedule, bitcoin mining payout fee, change mining payout threshold",
    "lede": "Mining pools track each miner's unpaid balance and send coins when the balance crosses a minimum payout amount or on a scheduled payout run. Small miners might wait a long time to reach the threshold, especially when network fees make small on-chain payouts uneconomical. When a payout still does not arrive after crossing the threshold, the cause is usually configuration, address or exchange crediting rather than lost coins.",
    "short": [
      {
        "b": "Balance below threshold.",
        "t": "Pools hold earnings until your unpaid balance reaches the minimum payout amount."
      },
      {
        "b": "Schedules and fees.",
        "t": "Payouts run on schedules, and on-chain fee modes can delay or reduce small payouts."
      },
      {
        "b": "Check address and exchange rules.",
        "t": "A wrong address or missing exchange memo or minimum deposit prevents crediting."
      }
    ],
    "blocks": [
      {
        "h": "Thresholds and payout settings",
        "p": [
          "Each pool has a default minimum payout, often higher for on-chain Bitcoin and lower for Lightning or some altcoins. Many pools let you change your threshold within allowed bounds, for example between a minimum and maximum, and let you choose payout fee settings such as paying a higher fee for faster confirmation or lower fee for slower. A very low threshold may be disallowed or result in high relative fees."
        ],
        "table": {
          "head": [
            "Reason no payout",
            "Check"
          ],
          "rows": [
            [
              "Unpaid balance below threshold",
              "Pool dashboard balance and threshold setting"
            ],
            [
              "Payout schedule not reached",
              "Pool payout frequency and time zone"
            ],
            [
              "On-chain fee or minimum restriction",
              "Payout fee mode and pool minimum"
            ],
            [
              "Wrong wallet address",
              "Payout address in pool account settings"
            ],
            [
              "Exchange deposit minimum or memo",
              "Exchange deposit page requirements"
            ],
            [
              "Address not whitelisted",
              "Some pools or accounts require address confirmation"
            ]
          ]
        }
      },
      {
        "h": "Exchange deposit pitfalls",
        "p": [
          "If you pay out directly to an exchange, confirm the exchange accepts that coin on that network, the minimum deposit amount is not higher than your payout, and any memo or tag required for deposit is attached. On-chain payouts to exchange addresses usually do not include memos required for coins like XRP or some layer-2 or account-based assets. Many miners use a self-custody wallet first to avoid exchange crediting issues."
        ]
      },
      {
        "h": "When to contact support",
        "p": [
          "After confirming your balance is above the threshold, your address is correct and the payout run has passed, check the pool's payout history and transaction ID. If it shows sent, look up the transaction on a block explorer and compare confirmations; if unsent, contact pool support with your miner name and period. Keep records of unpaid balances in case you switch pools."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why hasn't my mining pool paid me yet?",
        "a": "Your unpaid balance may be below the minimum payout threshold, the payout schedule may not have run yet, or the address and fee settings may prevent sending."
      },
      {
        "q": "Can I change the minimum payout threshold?",
        "a": "Many pools let you set a threshold within allowed limits in account settings; some have fixed thresholds per coin."
      },
      {
        "q": "Should I set my payout address to an exchange?",
        "a": "It can work, but check network support, minimum deposit and memo requirements; using your own wallet avoids exchange crediting problems."
      },
      {
        "q": "Do mining payouts pay network fees?",
        "a": "Yes. On-chain payouts incur transaction fees that may be deducted from the payout or handled by the pool's fee mode."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-pool-pps-fpps-pplns-payout.html",
        "t": "Mining pool payout schemes",
        "d": "PPS, FPPS and PPLNS determine how your balance accrues."
      },
      {
        "h": "/qa/crypto-mining-pool-luck-payout-variance.html",
        "t": "Pool luck and payout variance",
        "d": "Why PPLNS payouts can vary over time."
      },
      {
        "h": "/qa/crypto-mining-stratum-v2-job-negotiation.html",
        "t": "Stratum V2 job negotiation",
        "d": "Protocol-level changes between miners and pools."
      }
    ]
  },
  {
    "slug": "crypto-mining-bitcoin-block-reward-fees",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Bitcoin",
    "question": "How much of a mined Bitcoin block comes from transaction fees?",
    "shortQ": "A Bitcoin block reward consists of the block subsidy plus all transaction fees in the block. The subsidy is fixed by the halving schedule, currently 3.125 BTC per block after the 2024 halving, while fees vary with demand for block space. In calm periods fees are often a small percentage of the reward, but during congestion spikes they can be a large share. Miners prioritize transactions with higher fee rates.",
    "title": "Bitcoin Block Reward: Subsidy plus Transaction Fees | AutoCat",
    "desc": "Bitcoin miner revenue is block subsidy plus transaction fees. Subsidy is fixed at 3.125 BTC per block until the next halving, while fees depend on block space demand and fee rates.",
    "keywords": "Bitcoin block reward, block subsidy and fees, Bitcoin transaction fees miners, block reward 3.125 BTC, miner revenue fees, Bitcoin fee rate block",
    "lede": "Every Bitcoin block has one coinbase transaction that pays the miner the subsidy plus the sum of fees from all included transactions. The subsidy follows the halving schedule and does not depend on network conditions, while fees are bid by users for limited block space. As subsidies shrink with each halving, fees become more important to miner economics and to long-term network security.",
    "short": [
      {
        "b": "Reward = subsidy + fees.",
        "t": "The coinbase transaction pays the fixed subsidy plus all fees in the block."
      },
      {
        "b": "Fees vary with demand.",
        "t": "When block space is scarce, users pay higher fee rates and fees become a larger share."
      },
      {
        "b": "Miners pick by fee rate.",
        "t": "Block templates order transactions by fee per weight unit to maximize fee revenue."
      }
    ],
    "blocks": [
      {
        "h": "How block reward is composed",
        "p": [
          "The subsidy is 3.125 BTC per block after the April 2024 halving, halving again around 2028. Transaction fees are inputs minus outputs across included transactions, so miners prefer transactions paying more sats per virtual byte (sat/vB). The block weight limit of 4 million weight units constrains how many transactions fit, so users compete with fees when demand is high."
        ],
        "table": {
          "head": [
            "Component",
            "Determined by",
            "Share"
          ],
          "rows": [
            [
              "Block subsidy",
              "Halving schedule (3.125 BTC currently)",
              "Fixed per block until next halving"
            ],
            [
              "Transaction fees",
              "User fee rates and included transactions",
              "Varies widely, small in calm times, large in congestion"
            ],
            [
              "Coinbase output",
              "Subsidy plus fees minus any miner payout rules",
              "Paid to miner's coinbase address"
            ]
          ]
        }
      },
      {
        "h": "Why fee share varies",
        "p": [
          "During quiet periods blocks are not full and low-fee transactions get included, so fees might be a percent or less of the subsidy. During inscription waves, exchange congestion or halving-related activity, mempool backlogs push fee rates up and fee share can reach double-digit percentages. KYC and batching behavior of large services also affects how much fee volume appears on chain."
        ]
      },
      {
        "h": "Long-term importance",
        "p": [
          "Each halving reduces subsidy and raises fees' relative contribution. Miners model fee revenue scenarios because security of the network depends on total miner revenue after subsidy becomes small. Wallets and services can lower fee pressure by batching transactions and using efficient address types like Taproot or SegWit."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the current Bitcoin block subsidy?",
        "a": "3.125 BTC per block after the April 2024 halving, until the next halving expected around 2028."
      },
      {
        "q": "How much of a block is fees?",
        "a": "It varies. In calm periods fees are a small percentage of block reward; during high demand they can be a much larger share."
      },
      {
        "q": "How do miners choose transactions?",
        "a": "Miners and pools build templates favoring transactions with higher fee rates per weight unit up to the block weight limit."
      },
      {
        "q": "What happens to fees after future halvings?",
        "a": "The subsidy halves each time, so fees become a larger fraction of miner revenue and network security depends more on them."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-halving-subsidy-schedule-2028.html",
        "t": "Bitcoin halving schedule",
        "d": "How and when the subsidy halves."
      },
      {
        "h": "/qa/crypto-mining-stratum-v2-job-negotiation.html",
        "t": "Stratum V2 job negotiation",
        "d": "Who chooses the block template and its transactions."
      },
      {
        "h": "/qa/crypto-mining-pool-pps-fpps-pplns-payout.html",
        "t": "PPS, FPPS and PPLNS payouts",
        "d": "How transaction fees are included in FPPS payouts."
      }
    ]
  },
  {
    "slug": "crypto-mining-at-home-profitability-breakeven",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Economics",
    "question": "How do I calculate whether a Bitcoin miner is profitable at home?",
    "shortQ": "Compare daily revenue from your miner's hash rate times current hashprice with daily costs: wall watts times 24 divided by 1000 times your all-in electricity rate, plus cooling, pool fees and hardware depreciation. A home ASIC at typical residential rates often struggles to break even unless power is cheap, so calculate a breakeven electricity price and breakeven BTC price, and include noise and heat costs.",
    "title": "Home Bitcoin Mining Profitability: The Break-Even | AutoCat",
    "desc": "Check home Bitcoin mining profitability by comparing hashprice revenue with electricity cost, cooling, fees and hardware depreciation. Compute breakeven power and BTC prices.",
    "keywords": "home bitcoin mining profitable, bitcoin miner breakeven, mining profitability calculation, home mining electricity cost, ASIC breakeven price, mining calculator",
    "lede": "Home mining can be a hobby or a small business, but the math is unforgiving. Revenue depends on network hash rate and Bitcoin price, which you do not control, while costs depend on your machine's efficiency and your electricity rate. A miner is profitable only while revenue exceeds all costs; if revenue falls below power costs, running it loses money faster than turning it off.",
    "short": [
      {
        "b": "Daily revenue = hashprice times hash rate.",
        "t": "Use current hashprice in USD per TH/s per day and your miner's effective hash rate."
      },
      {
        "b": "Daily cost = power plus overheads.",
        "t": "Wall watts to kWh times all-in power rate, plus cooling, pool fee and depreciation."
      },
      {
        "b": "Find break-even points.",
        "t": "Calculate break-even BTC price and break-even electricity rate, and include heat and noise costs."
      }
    ],
    "blocks": [
      {
        "h": "A profitability framework",
        "p": [
          "Start with daily revenue: current hashprice in dollars per TH/s per day multiplied by your sustained hash rate. Subtract daily electricity cost from wall watts and your all-in rate, then pool fees of roughly one to three percent, cooling overhead and hardware depreciation over expected life. Also count repairs and downtime; a home miner without proper cooling will throttle or fail."
        ],
        "code": {
          "lines": [
            "// illustrative numbers, check current hashprice and power rate",
            "// revenue = hashprice * hashrateTH",
            "// kwh = watts * 24 / 1000",
            "// powerCost = kwh * pricePerKwh",
            "// profit = revenue - powerCost - poolFees - depreciation"
          ]
        },
        "table": {
          "head": [
            "Variable",
            "How to estimate"
          ],
          "rows": [
            [
              "Hashrate",
              "From firmware telemetry or manufacturer spec derated for uptime"
            ],
            [
              "Hashprice",
              "Current market hashprice per TH/s per day"
            ],
            [
              "Power cost",
              "Wall watts times 24 divided by 1000 times all-in electricity rate"
            ],
            [
              "Cooling",
              "Add percent for fans, pumps or AC"
            ],
            [
              "Hardware depreciation",
              "Purchase price minus resale over useful life"
            ],
            [
              "Pool fee",
              "Percentage of reward charged by the pool"
            ]
          ]
        }
      },
      {
        "h": "Break-even calculations",
        "p": [
          "Break-even electricity price is revenue minus overheads divided by daily kWh. If your rate is above that number, the miner loses money at current hashprice. Break-even BTC price scales linearly with your power cost versus hashprice; you can estimate how much BTC price would need to rise to break even, but difficulty increases can offset price gains. Many home miners fail because residential rates are higher than industrial power contracts."
        ]
      },
      {
        "h": "Hidden home costs",
        "p": [
          "Noise may require building a shed or enclosure; heat may raise air conditioning bills in summer; electricians may charge for a 240 V circuit; insurance or landlord rules may apply. Account for your time maintaining firmware, cleaning dust and handling hardware failures. For small miners on high residential rates, solo mining is more of a lottery ticket than a business."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is home Bitcoin mining profitable?",
        "a": "It depends on hashprice, hardware efficiency and your electricity rate. Many residential setups lose money unless power is cheap and hardware is efficient."
      },
      {
        "q": "How do I find my miner's breakeven electricity price?",
        "a": "Divide daily revenue after fees and overheads by daily kWh consumption; if your rate is higher, the miner loses money at current hashprice."
      },
      {
        "q": "What costs do people forget in home mining?",
        "a": "Cooling, noise insulation, electrical work, hardware depreciation, repairs, downtime and pool fees are often forgotten."
      },
      {
        "q": "Does a higher BTC price guarantee profit?",
        "a": "No. Higher BTC price raises hashprice but also attracts more hash rate, which raises difficulty and can erase gains for inefficient miners."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-hashprice-joules-per-th.html",
        "t": "Hashprice and J/TH efficiency",
        "d": "The two main inputs for mining revenue and power cost."
      },
      {
        "h": "/qa/crypto-mining-electricity-cost-kwh-calculation.html",
        "t": "Mining electricity cost calculation",
        "d": "Getting the kWh and cost math right."
      },
      {
        "h": "/qa/crypto-mining-antminer-noise-heat-ventilation.html",
        "t": "Home ASIC noise, heat and ventilation",
        "d": "Home setup costs that affect profitability."
      }
    ]
  },
  {
    "slug": "crypto-mining-miner-reject-rate-stale-share",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Pools",
    "question": "Why does my miner show rejected or stale shares, and does it matter?",
    "shortQ": "A stale share is a valid share submitted after the pool already moved to a new job because a block was found or the job changed, often due to network latency. A rejected share is invalid or unacceptable to the pool, such as a duplicate, out-of-date job, hardware error or pool-side issue. Small rates of about one to two percent are normal; a high or rising rate points to latency, unstable overclocking, cooling or firmware problems and reduces your effective hash rate.",
    "title": "Miner Rejected and Stale Shares Explained | AutoCat",
    "desc": "Stale shares are late valid shares after a new block; rejected shares are invalid submissions. Normal rates are low. High rates mean latency, overclock instability, cooling or firmware issues.",
    "keywords": "miner rejected shares, stale shares bitcoin mining, high reject rate ASIC, stale share pool latency, mining hardware errors rejected shares",
    "lede": "Miners submit shares to pools as proof of work. A share that arrives too late after the pool has already issued a new job is stale; a share the pool refuses as invalid is rejected. Pools report both, and miners watch the percentages to detect networking or hardware problems. A small amount is unavoidable due to block propagation latency, but a climb in rejects or stales means lost income.",
    "short": [
      {
        "b": "Stale = late but valid.",
        "t": "Submitted after the pool switched jobs; typically caused by latency or block propagation."
      },
      {
        "b": "Rejected = not accepted.",
        "t": "Duplicates, invalid work, outdated jobs, hardware errors or pool rules."
      },
      {
        "b": "Watch the rate.",
        "t": "About one to two percent stale or reject is normal; higher rates need troubleshooting."
      }
    ],
    "blocks": [
      {
        "h": "Causes of stale and rejected shares",
        "p": [
          "Stales rise with network latency between miner and pool, especially from remote locations or overloaded connections, and during bursts of block discoveries. Rejects can come from unstable overclocking or undervolting that produces invalid solutions, failing hash boards or power supplies, overheating, firmware bugs, duplicate shares from misconfigured workers or pool-side job switches."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely cause"
          ],
          "rows": [
            [
              "Stale shares 1 to 2 percent",
              "Normal latency and block propagation"
            ],
            [
              "Stale shares much higher",
              "High ping to pool, choose closer pool or improve network"
            ],
            [
              "Rejected shares spike with overclock",
              "Instability; reduce clock or voltage"
            ],
            [
              "Rejected shares with hardware errors",
              "Check hash boards, PSU and temperatures"
            ],
            [
              "Rejected after firmware change",
              "Firmware bug or incompatible pool settings"
            ]
          ]
        }
      },
      {
        "h": "Measuring impact",
        "p": [
          "Pools usually show your effective or accepted hash rate alongside reported hash rate. Stale and rejected shares earn nothing, so sustained 5 percent stale rate reduces income by roughly that amount. Track reject reasons in the pool dashboard or miner logs, and compare them over time rather than judging a single spike."
        ]
      },
      {
        "h": "Troubleshooting steps",
        "p": [
          "Test network latency to the pool endpoint and switch to a closer region if high. Revert recent overclock or undervolt settings and check temperatures per hash board. Clean dust and verify fans. Try stock firmware or a known stable firmware profile. If hardware errors persist on one board, inspect or replace cables, PSU connections and the board."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a stale share in mining?",
        "a": "A valid share submitted after the pool already changed jobs, so it cannot be used and earns no reward."
      },
      {
        "q": "What is a rejected share?",
        "a": "A share the pool refuses as invalid or unacceptable, due to hardware errors, outdated jobs, duplicates or other issues."
      },
      {
        "q": "What is a normal reject rate?",
        "a": "Around one to two percent stale or rejected is typical; higher sustained rates indicate latency or hardware stability problems."
      },
      {
        "q": "Do rejected shares cost me money?",
        "a": "Yes indirectly: rejected and stale shares earn nothing, reducing your effective hash rate and daily reward."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-asic-firmware-immersion-risks.html",
        "t": "ASIC firmware and cooling risks",
        "d": "Firmware tuning that can cause hardware reject spikes."
      },
      {
        "h": "/qa/crypto-mining-antminer-noise-heat-ventilation.html",
        "t": "Home miner heat and ventilation",
        "d": "Cooling problems that lead to instability and rejected shares."
      },
      {
        "h": "/qa/crypto-mining-pool-minimum-payout-threshold.html",
        "t": "Pool payout thresholds",
        "d": "Why rejected shares can delay reaching payout thresholds."
      }
    ]
  },
  {
    "slug": "crypto-mining-usb-miner-hashrate-reality",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Hardware",
    "question": "Is a cheap plug-in USB miner worth running?",
    "shortQ": "Tiny USB miners and novelty sticks produce from a few gigahashes to perhaps tens or hundreds of gigahashes per second, while the Bitcoin network runs at hundreds of exahashes per second. Their chance of finding a block is effectively zero, and even their share of pool rewards is too small to cover electricity or withdrawal thresholds. They are useful only for learning or as a collectible, not for profit.",
    "title": "Tiny USB Miners: Hash Rate Reality Check | AutoCat",
    "desc": "USB miners deliver gigahash-level hash rates far too small to earn meaningful Bitcoin rewards. They only make sense for learning or novelty, not for profit.",
    "keywords": "USB miner worth it, USB bitcoin miner hashrate, small bitcoin miner profitability, novelty USB miner, mining USB stick bitcoin, cheap bitcoin miner",
    "lede": "Small plug-in miners advertised as home mining gadgets attract beginners with low prices and low power. The arithmetic of Bitcoin mining is brutal at that scale: network hash rate is measured in exahashes per second, and your chance of finding a block is proportional to your share of total hash rate. A gadget with a few hundred gigahashes has a share in the dozens of quadrillionths.",
    "short": [
      {
        "b": "Hash rate is negligible.",
        "t": "USB miners reach gigahash to low terahash levels against an exahash network."
      },
      {
        "b": "Payouts are dust or zero.",
        "t": "Pool earnings may never reach minimum payout thresholds, and solo odds are essentially zero."
      },
      {
        "b": "Not profitable, but fun.",
        "t": "Use for learning or desktop novelty; do not expect income."
      }
    ],
    "blocks": [
      {
        "h": "The scale problem",
        "p": [
          "The network hash rate is in the hundreds of exahashes per second, where one exahash is a million terahashes and one terahash is a thousand gigahashes. A 100 GH/s USB miner has a 100 billion times smaller hash rate than 100 EH/s. Expected time to find a block on your own is astronomically long, and in a pool your share earns fractions of a cent per day at best."
        ],
        "table": {
          "head": [
            "Device class",
            "Hash rate",
            "Practical outcome"
          ],
          "rows": [
            [
              "USB stick miner",
              "Gigahash to low terahash",
              "Learning or novelty only"
            ],
            [
              "Small home ASIC",
              "A few terahashes",
              "Little reward, maybe hobby"
            ],
            [
              "Full-size ASIC",
              "100 to 300+ terahashes",
              "Competitive only with cheap power"
            ],
            [
              "Industrial farm",
              "Exahashes",
              "Business scale"
            ]
          ]
        }
      },
      {
        "h": "Marketing claims to be careful about",
        "p": [
          "Listings sometimes show misleading daily earnings based on outdated difficulty or Bitcoin prices, or sell lottery-style claims. Some USB miners mine altcoins with lower network difficulty instead of Bitcoin, which changes the math but not the principle. Always verify hash rate, power draw and network difficulty yourself rather than trusting advertised income."
        ]
      },
      {
        "h": "What they are good for",
        "p": [
          "USB miners are cheap ways to learn about mining software, pools, Stratum protocol and shares. They can serve as a lottery ticket with negligible cost, or as a desk toy showing live network statistics. If learning is the goal, perhaps start with software and a small ASIC later once you understand electricity costs and pool payouts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a USB miner make money mining Bitcoin?",
        "a": "Practically no. Its hash rate is billions of times smaller than the network, so expected rewards are negligible and usually below pool payout thresholds."
      },
      {
        "q": "How much hash rate does a USB miner have?",
        "a": "Usually from a few gigahashes to tens or hundreds of gigahashes per second, far below even a single full-size ASIC."
      },
      {
        "q": "Are USB miners good for learning?",
        "a": "Yes. They are inexpensive for learning about pools, shares and Stratum software, as long as you do not expect profit."
      },
      {
        "q": "What about USB miners for altcoins?",
        "a": "Some mine low-difficulty altcoins, but returns are still usually tiny and depend on coin value and network hash rate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-solo-lottery-block-chance.html",
        "t": "Solo mining lottery odds",
        "d": "How tiny hash rates translate into block odds."
      },
      {
        "h": "/qa/crypto-mining-at-home-profitability-breakeven.html",
        "t": "Home mining profitability",
        "d": "Why cheap hardware with high power rates rarely breaks even."
      },
      {
        "h": "/qa/crypto-mining-pool-minimum-payout-threshold.html",
        "t": "Pool payout thresholds",
        "d": "How small balances may never reach a payout."
      }
    ]
  },
  {
    "slug": "crypto-mining-pool-luck-payout-variance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Mining · Pools",
    "question": "Why does pool luck change payout variance for small miners?",
    "shortQ": "Pool luck compares the blocks a pool actually finds with the number statistically expected from its hash rate share. Small pools have small expected block counts, so random variation produces long stretches without blocks and occasional lucky bursts. In PPLNS, miners are paid only from blocks the pool finds, so they feel this variance directly; larger pools or PPS/FPPS schemes smooth payouts.",
    "title": "Mining Pool Luck and Payout Variance | AutoCat",
    "desc": "Pool luck is actual versus expected blocks found. Small pools have high variance, causing gaps in PPLNS payouts; larger pools and PPS or FPPS smooth miner income.",
    "keywords": "mining pool luck, pool payout variance, small pool bitcoin luck, PPLNS variance, pool expected blocks, mining pool consistency",
    "lede": "Block discovery is probabilistic. A pool with a given share of network hash rate expects to find blocks at a certain rate, but the actual count over a period follows a random distribution. Pool luck is the ratio of actual blocks to expected blocks. It balances out over long periods but can swing sharply for small pools, affecting miners paid under PPLNS.",
    "short": [
      {
        "b": "Luck = actual vs expected blocks.",
        "t": "Above 100 percent is good luck, below is bad, measured over a period."
      },
      {
        "b": "Small pools have high variance.",
        "t": "When expected blocks per day is below one, gaps are common."
      },
      {
        "b": "Scheme affects who bears it.",
        "t": "PPLNS miners bear pool luck; PPS and FPPS miners are paid per share regardless."
      }
    ],
    "blocks": [
      {
        "h": "Expected blocks and variance",
        "p": [
          "A pool with share p of network hash rate expects about 144 times p blocks per day, since Bitcoin averages 144 blocks per day. If p is one percent, expected is about 1.44 blocks per day, and the actual number varies noticeably. If p is 0.01 percent, expected is about 0.0144 blocks per day, or roughly one block every 70 days on average, with many months-long gaps possible."
        ],
        "code": {
          "lines": [
            "// expected blocks per day = 144 * poolHashrate / networkHashrate",
            "// pool luck = actualBlocks / expectedBlocks over a period",
            "// variance of a Poisson count equals its mean, so small pools swing widely"
          ]
        },
        "table": {
          "head": [
            "Pool share",
            "Expected blocks per day",
            "Practical pattern"
          ],
          "rows": [
            [
              "20 percent",
              "About 29",
              "Very steady, small pools? no, large pool"
            ],
            [
              "1 percent",
              "About 1.44",
              "Noticeable day-to-day variation"
            ],
            [
              "0.1 percent",
              "About 0.14",
              "Many days without blocks"
            ],
            [
              "0.01 percent",
              "About 0.014",
              "Weeks without blocks; high variance"
            ]
          ]
        }
      },
      {
        "h": "Who bears variance and how miners respond",
        "p": [
          "Under PPLNS, miners only get paid when the pool finds blocks and share rewards with others in the last N shares; during unlucky stretches income drops, though during lucky bursts it can exceed expectations. PPS and FPPS pay a fixed rate per share so the pool bears the variance, which is why those schemes charge higher fees. Miners with tight cash flow often choose larger pools or PPS/FPPS."
        ]
      },
      {
        "h": "Evaluating a pool's luck claims",
        "p": [
          "A pool reporting bad luck over a few days is normal noise, not proof of a problem. Compare actual versus expected blocks over months and check hash rate share properly. Switching pools based only on recent luck usually does not improve long-run expected return, though moving to a larger pool reduces variance for PPLNS miners."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is pool luck in Bitcoin mining?",
        "a": "The ratio of blocks a pool actually found to the number statistically expected given its share of network hash rate over a period."
      },
      {
        "q": "Why do small pools have more payout variance?",
        "a": "With fewer expected blocks, random variation produces larger relative swings and longer gaps between blocks."
      },
      {
        "q": "Does pool luck affect PPS miners?",
        "a": "No directly. PPS pays per share regardless of blocks found, so the pool bears the variance."
      },
      {
        "q": "Should I switch pools after a bad luck streak?",
        "a": "A short unlucky streak is normal; over long periods returns converge. Moving to a larger pool reduces variance for PPLNS miners."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-pool-pps-fpps-pplns-payout.html",
        "t": "PPS, FPPS and PPLNS payouts",
        "d": "Which schemes make miners bear block luck variance."
      },
      {
        "h": "/qa/crypto-mining-solo-lottery-block-chance.html",
        "t": "Solo mining lottery odds",
        "d": "Extreme variance when a miner's expected blocks are tiny."
      },
      {
        "h": "/qa/crypto-mining-pool-minimum-payout-threshold.html",
        "t": "Pool payout thresholds",
        "d": "How pool luck affects when a payout threshold is reached."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-bitcoin-full-node-requirements",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Bitcoin",
    "question": "What hardware and bandwidth do I need for a Bitcoin full node?",
    "shortQ": "For an unpruned Bitcoin Core full node, plan on an SSD with at least 1 TB now and room to grow, since the blockchain is several hundred gigabytes and increasing, 4 to 8 GB of RAM, a modern dual-core CPU and a flat-rate internet connection. Initial sync downloads the whole chain, and ongoing upload traffic to peers can be tens of gigabytes or more per month. Pruned mode reduces disk use but still needs a few gigabytes plus chainstate.",
    "title": "Bitcoin Full Node Requirements and Storage | AutoCat",
    "desc": "A Bitcoin full node needs an SSD (1 TB+ for unpruned chain), 4 to 8 GB RAM, a decent CPU and unlimited internet. Initial sync downloads the full chain; ongoing upload depends on peers.",
    "keywords": "bitcoin full node requirements, bitcoin core hardware, bitcoin node storage 1TB, bitcoin node bandwidth usage, run bitcoin full node ssd ram",
    "lede": "Running a Bitcoin full node means validating every block and transaction yourself rather than trusting explorers or services. Bitcoin Core stores the blockchain and the UTXO set, verifies scripts and serves blocks and transactions to peers. The hardware requirements are modest by modern standards except for storage and initial download, which need an SSD and a data-friendly connection.",
    "short": [
      {
        "b": "Storage: SSD, 1 TB or more.",
        "t": "The unpruned chain is several hundred GB and grows; pruned mode needs less but loses history."
      },
      {
        "b": "CPU and RAM modest.",
        "t": "A modern dual or quad core and 4 to 8 GB RAM are enough for most home nodes."
      },
      {
        "b": "Bandwidth matters at sync.",
        "t": "Initial block download pulls the full chain; steady upload depends on how many peers you serve."
      }
    ],
    "blocks": [
      {
        "h": "Typical hardware profile",
        "p": [
          "The blockchain has grown past several hundred gigabytes and keeps growing, so a 1 TB SSD gives comfortable room today and 2 TB gives long-term headroom. An HDD technically works but makes initial sync and random reads very slow. RAM of 4 GB is workable for default dbcache, and 8 to 16 GB allows a larger dbcache for faster sync. A small mini PC, Raspberry Pi 4 or 5 with NVMe, or VPS can run Core, though a VPS adds monthly cost and bandwidth limits."
        ],
        "table": {
          "head": [
            "Component",
            "Practical recommendation"
          ],
          "rows": [
            [
              "Disk",
              "SSD or NVMe, 1 TB or more for unpruned; pruned uses a few GB plus chainstate"
            ],
            [
              "RAM",
              "8 GB comfortable, 4 GB minimum; more allows larger dbcache"
            ],
            [
              "CPU",
              "Dual or quad core modern x86 or ARM"
            ],
            [
              "Network",
              "Unlimited or high-cap data, wired connection preferred"
            ],
            [
              "Power",
              "Low-power mini PC or Pi draws only a few to about 15 watts"
            ]
          ]
        }
      },
      {
        "h": "Bandwidth in practice",
        "p": [
          "Initial block download downloads the entire blockchain, hundreds of gigabytes, in addition to serving peers during and after sync. Once synced, upload varies with how many peers connect to you and their demand, potentially tens to hundreds of gigabytes per month on a well-connected node. If your internet has data caps, limit peer connections with maxconnections or run in pruned mode to reduce disk, though upload still occurs."
        ]
      },
      {
        "h": "Setting up sensibly",
        "p": [
          "Install Bitcoin Core from official sources or a well maintained package, set up the data directory on the SSD and keep the default port 8333 open for inbound peers with router forwarding to get more peers and serve the network. Back up your wallet or run watch-only and use the node for your wallet's validation. Add monitoring for disk space and sync status so it does not silently fall behind."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much disk does a Bitcoin full node need?",
        "a": "Several hundred gigabytes for the unpruned blockchain plus room to grow; a 1 TB SSD is a common choice, and pruned mode can run in a few gigabytes plus chainstate."
      },
      {
        "q": "How much RAM does Bitcoin Core need?",
        "a": "4 GB is workable and 8 GB or more is comfortable, especially if you increase dbcache for faster initial sync."
      },
      {
        "q": "How much bandwidth does a Bitcoin node use?",
        "a": "Initial sync downloads hundreds of gigabytes, and ongoing upload to peers can be tens of gigabytes or more per month depending on connections."
      },
      {
        "q": "Can I run a Bitcoin full node on a Raspberry Pi?",
        "a": "Yes, a Pi 4 or 5 with an SSD and enough RAM can run Bitcoin Core, though sync is slower than on a mini PC or server."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-bitcoin-pruned-node-limits.html",
        "t": "Bitcoin pruned node limits",
        "d": "What you give up when limiting disk use."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-core-initial-block-download.html",
        "t": "Bitcoin Core initial block download",
        "d": "Why first sync takes time and how to speed it up."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-core-tor-onion-node.html",
        "t": "Bitcoin node over Tor",
        "d": "Running a node with onion connectivity for privacy."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-bitcoin-pruned-node-limits",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Bitcoin",
    "question": "Why can't I query old transactions on a pruned Bitcoin node?",
    "shortQ": "A pruned node validates the full chain once but then deletes old block files to save space, keeping only the chainstate and recent blocks. Because the historical block data is gone, you cannot serve old blocks to peers, rescan old wallets, use txindex over full history or fetch arbitrary old transactions from the node. You keep full validation of new blocks and your UTXO set, but lose archive-style historical queries.",
    "title": "Bitcoin Pruned Node: What You Lose | AutoCat",
    "desc": "A pruned Bitcoin node deletes old blocks after validation, so you cannot query old transactions, rescan old wallets or use txindex on full history. Learn what still works.",
    "keywords": "Bitcoin pruned node limitations, prune bitcoin core, pruned node rescan, bitcoin pruned txindex, pruned node old transactions",
    "lede": "Bitcoin Core can prune old block files after validating them. Pruned mode is useful on small disks: the node still downloads and verifies the entire chain from genesis, keeps the UTXO set and enough recent blocks to handle reorgs, and deletes the rest. The trade-off is that pruned nodes are not archives. Historical block data is no longer on disk, so tools that need it stop working.",
    "short": [
      {
        "b": "Old blocks are deleted.",
        "t": "After validation, prune removes block files beyond the configured size."
      },
      {
        "b": "Historical queries fail.",
        "t": "No old block serving, no full wallet rescan, no txindex over deleted history."
      },
      {
        "b": "Validation still works.",
        "t": "The node still validates new blocks and maintains the full UTXO set."
      }
    ],
    "blocks": [
      {
        "h": "What pruning removes and keeps",
        "p": [
          "Pruning keeps the block index, chainstate (UTXO set) and the most recent blocks within the prune target, which has a minimum setting around 550 MiB and can be raised to a few gigabytes. Older raw blocks are deleted. The node cannot serve those blocks to peers and cannot re-validate them locally without downloading again."
        ],
        "table": {
          "head": [
            "Feature",
            "Unpruned node",
            "Pruned node"
          ],
          "rows": [
            [
              "Validates full chain from genesis",
              "Yes",
              "Yes, once during initial sync"
            ],
            [
              "Serves historical blocks to peers",
              "Yes",
              "No, only recent and future"
            ],
            [
              "getblock on old blocks",
              "Yes",
              "No, block data deleted"
            ],
            [
              "Wallet rescan of old history",
              "Yes",
              "Limited or fails for old blocks"
            ],
            [
              "txindex for arbitrary txs",
              "Yes",
              "Only recent range"
            ],
            [
              "UTXO set and mempool",
              "Yes",
              "Yes"
            ]
          ]
        }
      },
      {
        "h": "Common problems on pruned nodes",
        "p": [
          "Importing an old wallet and rescanning fails because the needed blocks are gone. Explorers or RPC tools that call getblock on old heights return errors. Enabling txindex requires a full unpruned chain, so you would need to re-sync or restore blocks. Some wallet software assumes the node can rescan from a birth date years ago."
        ]
      },
      {
        "h": "When pruning is fine",
        "p": [
          "If you use the node for validating new transactions, running your own wallet with keys created after the prune point, or supporting Lightning where only recent blocks matter, pruning saves significant disk. For explorers, historical analytics, wallet rescans or serving old blocks, use an unpruned node or an archive service. You can disable pruning later only by re-downloading the missing blocks."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does pruning do in Bitcoin Core?",
        "a": "It deletes old block files after they have been validated to save disk space, keeping the chainstate and recent blocks."
      },
      {
        "q": "Can a pruned node query old transactions?",
        "a": "Only those still in kept recent blocks or the UTXO set; arbitrary historical transactions are not available because old blocks are deleted."
      },
      {
        "q": "Can I unprune a node without resyncing?",
        "a": "No. You must re-download the missing blocks, which is effectively a new sync, or start fresh from an unpruned node."
      },
      {
        "q": "Is a pruned node still secure?",
        "a": "Yes, it validates the full chain once and validates all new blocks, but it does not keep historical block data or serve it to peers."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-bitcoin-full-node-requirements.html",
        "t": "Bitcoin full node requirements",
        "d": "Storage choices for unpruned versus pruned nodes."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-core-initial-block-download.html",
        "t": "Initial block download",
        "d": "Even pruned nodes must download and validate the whole chain first."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-knots-vs-core-policy.html",
        "t": "Bitcoin Knots vs Core policy",
        "d": "Policy differences between node implementations."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-bitcoin-core-initial-block-download",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Bitcoin",
    "question": "Why does Bitcoin Core's initial block download take days?",
    "shortQ": "Initial block download validates every block and transaction from genesis, checking scripts and building the UTXO set while downloading hundreds of gigabytes. Speed depends on CPU, SSD random read speed, RAM for dbcache, peer bandwidth and network quality. On a decent SSD and connection it can finish in hours to about a day; on an HDD or slow connection it can take many days or weeks.",
    "title": "Bitcoin Initial Block Download: Time and Tips | AutoCat",
    "desc": "Bitcoin Core initial block download verifies the whole chain, which takes hours to days depending on SSD speed, CPU, dbcache and bandwidth. Tips to speed up IBD safely.",
    "keywords": "Bitcoin initial block download time, bitcoin core sync slow, IBD bitcoin faster, dbcache bitcoin core, bitcoin node sync days",
    "lede": "When a new Bitcoin Core node starts, it must fetch and validate the entire blockchain from the genesis block to the tip. This process, called initial block download or IBD, is computationally heavy because every script and transaction is verified and the UTXO set is built from scratch. Modern hardware has made it much faster than in early years, but it is still a multi-hour to multi-day task.",
    "short": [
      {
        "b": "Full validation from genesis.",
        "t": "Every block and script is checked, not just headers or balances."
      },
      {
        "b": "Hardware decides speed.",
        "t": "SSD, CPU cores, RAM for dbcache and a good internet link are the main factors."
      },
      {
        "b": "Can be sped up safely.",
        "t": "Use SSD, raise dbcache if RAM allows and keep the default assumevalid optimizations."
      }
    ],
    "blocks": [
      {
        "h": "What IBD actually does",
        "p": [
          "The node downloads block headers and then block data in parallel from peers, verifies proof of work and scripts, checks transaction rules and updates the UTXO set. Disk writes and reads during UTXO updates are intensive, which is why an SSD matters far more than a fast CPU alone. Bitcoin Core uses built-in assumevalid checkpoints to skip some script checks for buried blocks while still validating all new blocks after the checkpoint."
        ],
        "table": {
          "head": [
            "Bottleneck",
            "Effect and fix"
          ],
          "rows": [
            [
              "HDD versus SSD",
              "HDD makes UTXO updates very slow; use an SSD or NVMe"
            ],
            [
              "RAM and dbcache",
              "More RAM allows larger dbcache (e.g., 4000 MB) reducing disk IO"
            ],
            [
              "CPU",
              "More cores speed up script verification somewhat"
            ],
            [
              "Peer bandwidth",
              "Slow or capped internet delays block download"
            ],
            [
              "Interrupted restarts",
              "Repeated restarts waste progress; let it run"
            ]
          ]
        },
        "code": {
          "lines": [
            "# bitcoin.conf examples",
            "dbcache=4000        # only if the machine has enough RAM",
            "maxconnections=64",
            "listen=1",
            "# check progress:",
            "bitcoin-cli getblockchaininfo | grep verificationprogress"
          ]
        }
      },
      {
        "h": "Tips that actually help",
        "p": [
          "Use a local SSD and wired internet, let the node run continuously, and set dbcache based on available RAM minus what the OS needs. Make sure the system clock is accurate and disk has enough free space so the node does not stall near full. Use a Bitcoin Core release from official sources so default assumevalid settings match the current chain."
        ]
      },
      {
        "h": "What not to do",
        "p": [
          "Avoid killing and restarting frequently, switching data directories or using unstable power without UPS, and do not disable validation just to sync faster if the point is running a full validating node. Snapshots or third-party fast sync tools involve trust decisions; if you use one, understand that you are trusting the snapshot provider for past state."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does Bitcoin Core initial sync take?",
        "a": "Hours to about a day on a modern SSD and connection, and many days or weeks on slow disks or limited bandwidth."
      },
      {
        "q": "How can I speed up Bitcoin initial block download?",
        "a": "Use an SSD, wired internet, more CPU cores, a larger dbcache if RAM allows and let it run without frequent restarts."
      },
      {
        "q": "What is dbcache in Bitcoin Core?",
        "a": "A database cache size setting for the UTXO and block index databases; more cache reduces disk IO during sync if you have RAM."
      },
      {
        "q": "Can I skip validation to sync faster?",
        "a": "Bitcoin Core already uses built-in assumevalid for old blocks; fully skipping validation would defeat the purpose of a validating node."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-bitcoin-full-node-requirements.html",
        "t": "Bitcoin full node requirements",
        "d": "Hardware choices that determine sync time."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-pruned-node-limits.html",
        "t": "Pruned node limits",
        "d": "Pruning still requires downloading and validating the full chain once."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-checkpoint-sync-fast.html",
        "t": "Ethereum checkpoint sync",
        "d": "How Ethereum nodes use trusted checkpoints for faster startup."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-bitcoin-core-tor-onion-node",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Bitcoin",
    "question": "How does a Bitcoin node run over Tor and advertise an onion address?",
    "shortQ": "Run Tor locally, point Bitcoin Core at it with proxy settings such as -proxy=127.0.0.1:9050 and -listenonion=1 with Tor control access, and Core will create a hidden service and advertise its onion address to peers. You can also set -onlynet=onion to connect only over Tor for privacy. Peers then reach your node via the onion address without knowing your IP, though syncing is slower and connectivity depends on Tor circuits.",
    "title": "Bitcoin Node over Tor: Onion Connectivity | AutoCat",
    "desc": "Bitcoin Core can run over Tor with proxy and listenonion settings, advertise an onion hidden service address to peers and use onlynet=onion for privacy. Slower but private.",
    "keywords": "bitcoin node tor, onion bitcoin node, bitcoin core proxy tor, listenonion bitcoin, onlynet onion bitcoin, bitcoin tor hidden service",
    "lede": "Tor lets a Bitcoin node connect to peers without revealing its IP address. Bitcoin Core has built-in Tor onion support: it can route outbound connections through a local Tor SOCKS proxy, create an onion hidden service for inbound connections via Tor's control port and advertise that onion address in its peer network info. This improves privacy for node operators and avoids exposing the home IP.",
    "short": [
      {
        "b": "Route traffic through Tor.",
        "t": "Set Bitcoin Core proxy to the local Tor SOCKS port and enable onion listening."
      },
      {
        "b": "Advertise an onion address.",
        "t": "With Tor control access, Core creates a hidden service and tells peers its onion address."
      },
      {
        "b": "Optionally Tor-only.",
        "t": "onlynet=onion restricts connections to Tor, maximizing privacy at the cost of speed."
      }
    ],
    "blocks": [
      {
        "h": "Configuration basics",
        "p": [
          "Install Tor, enable its ControlPort with cookie authentication, and configure Bitcoin Core to use Tor as proxy. Core creates the onion service via Tor's ADD_ONION command when it can access the control port. The onion address appears in getnetworkinfo under localaddresses, and peers can connect to port 8333 on that onion address. For privacy you can also set onlynet=onion so no direct clearnet connections are made."
        ],
        "code": {
          "lines": [
            "# bitcoin.conf",
            "proxy=127.0.0.1:9050",
            "listen=1",
            "listenonion=1",
            "bind=127.0.0.1",
            "onlynet=onion   # optional: Tor-only",
            "# torrc: ControlPort 9051, CookieAuthentication 1",
            "bitcoin-cli getnetworkinfo | grep -A3 localaddresses"
          ]
        }
      },
      {
        "h": "Trade-offs and limitations",
        "p": [
          "Tor adds latency and lower throughput, so initial block download and serving many peers are slower. Inbound connections arrive through Tor circuits, which is fewer than clearnet inbound but still works for a node. Hidden service keys created by Core can change if Tor data is wiped unless you manage a persistent HiddenServiceDir. Running only Tor connections can reduce peer diversity and sometimes sync speed."
        ]
      },
      {
        "h": "Security tips",
        "p": [
          "Do not expose RPC to Tor or the internet; keep RPC bound to localhost or a private network with authentication. Keep Tor and Bitcoin Core updated, use cookie authentication for the Tor control port restricted to local users, and verify localaddresses shows an onion address rather than your clearnet IP when privacy is the goal."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I run a Bitcoin node over Tor?",
        "a": "Enable Tor with a control port, set Bitcoin Core proxy=127.0.0.1:9050, listen=1 and listenonion=1, and optionally onlynet=onion."
      },
      {
        "q": "How does a Bitcoin node advertise its onion address?",
        "a": "Core uses the Tor control port to create a hidden service and advertises it to peers, visible in getnetworkinfo localaddresses."
      },
      {
        "q": "Is Tor-only mode slower?",
        "a": "Yes. Tor circuits add latency and limit throughput, slowing initial sync and peer connections compared with clearnet."
      },
      {
        "q": "Should I expose RPC when using Tor?",
        "a": "No. Keep RPC on localhost or a private authenticated network even if your node connections go over Tor."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-bitcoin-full-node-requirements.html",
        "t": "Bitcoin full node requirements",
        "d": "Hardware and bandwidth basics before adding Tor."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-core-initial-block-download.html",
        "t": "Initial block download over Tor",
        "d": "How Tor latency affects slower syncing."
      },
      {
        "h": "/qa/crypto-nodeops-validator-server-ssh-firewall.html",
        "t": "Validator server SSH and firewall",
        "d": "Securing node and server network exposure."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-bitcoin-knots-vs-core-policy",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Bitcoin",
    "question": "What is Bitcoin Knots, and how does it differ from Bitcoin Core policy?",
    "shortQ": "Bitcoin Knots is a fork of Bitcoin Core with the same consensus rules and full validation, but stricter default relay and mempool policies. Knots defaults limit data-carrying outputs such as large OP_RETURN inscriptions more tightly and reject certain non-standard transactions by default, while Core is more permissive. Running Knots affects what your node relays and what miners using it include in blocks, not whether the chain remains valid.",
    "title": "Bitcoin Knots vs Core: Mempool Policy Limits | AutoCat",
    "desc": "Bitcoin Knots shares Bitcoin Core's consensus rules but has stricter relay and mempool policy defaults, limiting data-heavy transactions like large OP_RETURN. Policy, not consensus.",
    "keywords": "Bitcoin Knots vs Core, Bitcoin Knots policy, OP_RETURN limit Knots, bitcoin node policy differences, bitcoin knots mempool, datacarriersize",
    "lede": "Bitcoin Core and Bitcoin Knots both validate the same Bitcoin consensus rules. The difference is policy: which transactions a node is willing to accept into its mempool and relay to peers. Knots, maintained as a fork with a focus on stricter policy defaults, filters some data-heavy and non-standard transactions that Core may relay under its defaults. Because policy is local, different nodes can disagree about relay while agreeing on the valid chain.",
    "short": [
      {
        "b": "Same consensus, different policy.",
        "t": "Both follow identical block validation rules; they differ on mempool and relay defaults."
      },
      {
        "b": "Knots defaults are stricter.",
        "t": "Data carrier limits and non-standard transaction rules are tighter by default in Knots."
      },
      {
        "b": "Policy affects relay, not validity.",
        "t": "A Knots node rejects some transactions from its mempool; miners decide what gets mined."
      }
    ],
    "blocks": [
      {
        "h": "Where the differences show up",
        "p": [
          "Core defaults allow OP_RETURN outputs up to a standard data carrier size and permit some non-standard relay options when configured. Knots sets more restrictive defaults for data carrier size, bare multisig and other policy flags, and provides different default values for relay and mempool settings. Both expose configuration options, so operators can adjust policy on either implementation."
        ],
        "table": {
          "head": [
            "Area",
            "Bitcoin Core",
            "Bitcoin Knots"
          ],
          "rows": [
            [
              "Consensus rules",
              "Same Bitcoin rules",
              "Same Bitcoin rules"
            ],
            [
              "OP_RETURN data carrier default",
              "Standard limit around 83 bytes",
              "Stricter default, smaller data carrier allowance"
            ],
            [
              "Non-standard relay",
              "Configurable",
              "Restrictive defaults"
            ],
            [
              "Mempool policy defaults",
              "Core defaults",
              "Knots defaults focused on spam limits"
            ],
            [
              "Effect on chain validity",
              "None",
              "None"
            ]
          ]
        }
      },
      {
        "h": "Why people run Knots",
        "p": [
          "Supporters want nodes to discourage non-monetary data such as large inscriptions and spam by refusing to relay them by default, reducing demand for block space from such uses. Others argue that policy filtering raises centralization and interoperability questions, and that users who want those transactions can run Core or submit directly to miners. Miners using Knots templates may include fewer data-heavy transactions."
        ]
      },
      {
        "h": "Practical impact for users",
        "p": [
          "If your wallet broadcasts through a Knots node, some transactions Core would relay may be rejected as non-standard or too large in data payload. Standard payments, multisig wallets configured within defaults, and normal fee transactions work on both. For businesses, decide policy based on your use case and understand that policy is local configuration, not a consensus change."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Bitcoin Knots a different coin from Bitcoin?",
        "a": "No. It is a Bitcoin node implementation fork with the same consensus rules, so it follows the same chain."
      },
      {
        "q": "How does Bitcoin Knots differ from Bitcoin Core?",
        "a": "Mainly in default mempool and relay policies, which are stricter about data carrier outputs and certain non-standard transactions."
      },
      {
        "q": "Will a Knots node reject my transaction?",
        "a": "It may reject transactions that violate its stricter relay policy, though they can still be mined by miners who accept them."
      },
      {
        "q": "Does running Knots make my node more secure?",
        "a": "It validates the same consensus rules; security depends on correct operation, updates and key management rather than policy defaults."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-bitcoin-full-node-requirements.html",
        "t": "Bitcoin full node requirements",
        "d": "Hardware for running Core or Knots."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-pruned-node-limits.html",
        "t": "Pruned node limits",
        "d": "Storage trade-offs common to both implementations."
      },
      {
        "h": "/qa/crypto-mining-stratum-v2-job-negotiation.html",
        "t": "Stratum V2 job negotiation",
        "d": "How miners choose templates and transaction sets."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-ethereum-validator-client-pairing",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Ethereum",
    "question": "Which consensus and execution clients do I pair for an Ethereum validator?",
    "shortQ": "An Ethereum validator needs one execution client such as Geth, Nethermind, Besu, Reth or Erigon for execution and one consensus client such as Lighthouse, Prysm, Teku, Nimbus or Lodestar for consensus and validator duties. The consensus client connects to its own or a separate validator client with your keystore and to the execution client through the Engine API with a JWT secret. Any EL and CL combination works, so pick minority clients to support diversity.",
    "title": "Ethereum Validator Client Pairing: CL and EL | AutoCat",
    "desc": "Ethereum validators run an execution client (Geth, Nethermind, Besu, Reth, Erigon) and consensus client (Lighthouse, Prysm, Teku, Nimbus, Lodestar) linked by Engine API JWT.",
    "keywords": "Ethereum validator client pairing, consensus client execution client, Lighthouse Geth, Reth Nimbus, Ethereum staking client diversity, Engine API JWT validator",
    "lede": "After the Merge, Ethereum validators run two layers of software. The execution layer processes transactions and keeps state; the consensus layer follows the beacon chain, attestations and block proposals. A validator also has a validator client or built-in validator function that signs duties with the validator key. The consensus client talks to the execution client over an authenticated Engine API connection, and any combination of clients is compatible.",
    "short": [
      {
        "b": "One EL plus one CL.",
        "t": "Execution client for transactions and state, consensus client for beacon chain and validator duties."
      },
      {
        "b": "Validator key in validator client.",
        "t": "Keystore is loaded by the validator client or the consensus client's built-in validator."
      },
      {
        "b": "Choose minority clients.",
        "t": "Client diversity improves network resilience; avoid supermajority clients like Geth alone."
      }
    ],
    "blocks": [
      {
        "h": "Common client combinations",
        "p": [
          "Popular execution clients include Geth, Nethermind, Besu, Erigon and Reth. Consensus clients include Lighthouse, Prysm, Teku, Nimbus and Lodestar, each usually with a matching validator client (for example lighthouse vc or the built-in validator of Nimbus and Teku). All pair across teams via the standard Engine API. Many stakers choose minority combinations such as Reth with Lighthouse or Nethermind with Nimbus to avoid over-reliance on Geth."
        ],
        "table": {
          "head": [
            "Layer",
            "Examples",
            "Role"
          ],
          "rows": [
            [
              "Execution client",
              "Geth, Nethermind, Besu, Reth, Erigon",
              "Transactions, EVM, state and JSON-RPC"
            ],
            [
              "Consensus client",
              "Lighthouse, Prysm, Teku, Nimbus, Lodestar",
              "Beacon chain, fork choice, attestations, proposals"
            ],
            [
              "Validator client",
              "lighthouse vc, prysm validator or built-in",
              "Holds validator keys and signs duties"
            ],
            [
              "Connection",
              "Engine API with JWT secret",
              "CL drives EL for block validation and payload building"
            ]
          ]
        },
        "code": {
          "lines": [
            "# simplified pairing example (Lighthouse + Geth)",
            "# EL: geth --authrpc.jwtsecret /path/jwt.hex",
            "# CL beacon: lighthouse bn --execution-endpoint http://127.0.0.1:8551 --execution-jwt /path/jwt.hex",
            "# VC: lighthouse vc --beacon-nodes http://127.0.0.1:5052 --validators-dir /keys"
          ]
        }
      },
      {
        "h": "Installation requirements",
        "p": [
          "Both clients need to sync, with checkpoint sync available for the consensus client and snap sync for execution clients to reduce startup time. The Engine API requires a shared JWT secret file readable by both clients, and ports should be bound to localhost unless you know what you are doing. Validator keystores and slashing protection databases must move together and never be duplicated across two running validators."
        ]
      },
      {
        "h": "Client diversity matters",
        "p": [
          "If one client holds a supermajority of validators, a bug in that client could cause a chain finality problem. Choosing minority clients, keeping clients updated and monitoring logs and peer counts is recommended. Large operators split validators across multiple client combinations to reduce correlated risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need both an execution client and a consensus client for an Ethereum validator?",
        "a": "Yes. The execution client handles transactions and state, and the consensus client handles beacon chain duties; an Ethereum validator runs both."
      },
      {
        "q": "Can any execution client pair with any consensus client?",
        "a": "Yes, they communicate through the standard Engine API and JWT authentication, so all mainstream combinations work."
      },
      {
        "q": "What is a validator client?",
        "a": "Software that holds validator keys and signs attestations and block proposals, either separate or built into the consensus client."
      },
      {
        "q": "Why should I choose minority clients?",
        "a": "Client diversity protects Ethereum from bugs in a single dominant client affecting finality; minority clients are equally compatible."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-ethereum-checkpoint-sync-fast.html",
        "t": "Ethereum checkpoint sync",
        "d": "Fast startup for the consensus client and snap sync for execution."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-uptime-missed.html",
        "t": "Validator uptime and missed attestations",
        "d": "Why validator availability matters for rewards."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-client-diversity-slashing.html",
        "t": "Client diversity and slashing",
        "d": "How client distribution affects network risk and validator safety."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-ethereum-checkpoint-sync-fast",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Ethereum",
    "question": "How does checkpoint sync speed up a new Ethereum node?",
    "shortQ": "Checkpoint sync lets a consensus client start from a recent finalized checkpoint state instead of replaying the beacon chain from genesis. You point it at a checkpoint provider URL, it fetches the finalized state and syncs only recent slots. Execution clients use optimistic or snap sync to fetch state quickly. Checkpoint sync trusts the checkpoint source, so use reputable providers or your own verified source.",
    "title": "Ethereum Node Sync: Checkpoint Sync and Snap Sync | AutoCat",
    "desc": "Checkpoint sync bootstraps a consensus client from a recent finalized state, cutting sync from weeks to minutes, while execution clients use snap sync. Understand the trust assumption.",
    "keywords": "Ethereum checkpoint sync, beacon chain checkpoint sync URL, Lighthouse checkpoint sync, Ethereum snap sync execution, fast ethereum node sync, checkpointz",
    "lede": "Syncing an Ethereum node from genesis can take days or weeks. Checkpoint sync solves this for the consensus layer: the client downloads a recent finalized beacon state and block from a trusted provider, verifies it and then follows the chain forward from there. On the execution layer, snap or full sync downloads blocks and state snapshots without re-executing all history, reducing sync time significantly.",
    "short": [
      {
        "b": "Start from a finalized checkpoint.",
        "t": "Consensus clients load a recent finalized state and sync only recent slots."
      },
      {
        "b": "Execution uses snap sync.",
        "t": "EL clients fetch recent state and blocks rather than replaying all history."
      },
      {
        "b": "Trust the checkpoint source.",
        "t": "A checkpoint is a weak subjectivity assumption; use trusted providers and verify."
      }
    ],
    "blocks": [
      {
        "h": "How to configure it",
        "p": [
          "Consensus clients such as Lighthouse, Prysm, Teku, Nimbus and Lodestar accept a checkpoint sync URL flag pointing to a provider that serves finalized states, or a state file. A common pattern is to pass a reputable public checkpoint endpoint or run your own checkpoint provider. The execution client uses snap sync by default in modern versions for full nodes, and the consensus client connects to it via the Engine API."
        ],
        "code": {
          "lines": [
            "# example Lighthouse checkpoint sync",
            "lighthouse bn --checkpoint-sync-url https://checkpoint.example --execution-endpoint http://127.0.0.1:8551 --execution-jwt /path/jwt.hex",
            "# execution client full node with snap sync (default in current clients)"
          ]
        }
      },
      {
        "h": "The trust trade-off",
        "p": [
          "Checkpoint sync skips verifying the entire history before the checkpoint, which is a weak subjectivity trust assumption. If the checkpoint source is malicious, it could serve an invalid or non-canonical state, though clients check signatures and finality rules. Using multiple reputable sources, verifying the checkpoint block root from independent sources or your own node, and following finalized checkpoints mitigates the risk. Validators especially should use trusted sources."
        ]
      },
      {
        "h": "Speeding up execution sync",
        "p": [
          "Execution clients with snap sync download block data and state ranges from peers, verifying state roots at the end. Disk speed, RAM and peers matter most. Reth and Erigon offer different sync and pruning architectures that can be faster or use less disk. After both layers sync, monitor logs for peer counts, block height and Engine API errors."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is checkpoint sync in Ethereum?",
        "a": "A consensus client startup mode that downloads a recent finalized beacon state and starts syncing from there rather than from genesis."
      },
      {
        "q": "Is checkpoint sync safe?",
        "a": "It relies on trusting the checkpoint source as a weak subjectivity checkpoint; using reputable providers or your own verified checkpoint minimizes risk."
      },
      {
        "q": "What is snap sync for the execution client?",
        "a": "A sync mode that downloads blocks and state snapshots from peers instead of fully re-executing history, greatly reducing sync time."
      },
      {
        "q": "How long does a checkpoint synced node take to start?",
        "a": "Consensus clients can start in minutes to an hour, while the execution client still needs time to snap sync state depending on hardware and bandwidth."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-client-pairing.html",
        "t": "Ethereum validator client pairing",
        "d": "How CL and EL connect with Engine API and JWT."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-core-initial-block-download.html",
        "t": "Bitcoin initial block download",
        "d": "Contrast with Bitcoin's full from-genesis validation."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-archive-node-disk-size.html",
        "t": "Ethereum archive node disk size",
        "d": "When you need full historical state instead of fast sync."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-ethereum-validator-uptime-missed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Ethereum",
    "question": "What uptime does an Ethereum validator need to stay profitable?",
    "shortQ": "Ethereum validators earn rewards for timely attestations and proposals but are penalized for missed duties. Missing occasional attestations costs little, but being offline for long periods or missing many duties can turn net rewards negative; roughly, staying online the large majority of the time keeps you profitable. Slashing is separate and much harsher, triggered only by malicious or double-signing behavior, not simple downtime. Aim for 99 percent or higher uptime with monitoring and never run duplicate keys.",
    "title": "Ethereum Validator Uptime and Missed Attestations | AutoCat",
    "desc": "Ethereum validator profitability depends on consistent uptime for attestations and proposals. Missed duties reduce rewards, prolonged downtime loses ETH; slashing is separate and severe.",
    "keywords": "Ethereum validator uptime, missed attestations penalty, validator profitability downtime, Ethereum validator slashing vs downtime, validator rewards uptime requirement",
    "lede": "An Ethereum validator is expected to attest to the chain head once per epoch, about every 6.4 minutes, and occasionally propose blocks. Rewards accrue for correct, timely attestations and proposals. Missed attestations incur small penalties, and being offline for long periods triggers inactivity penalties and loss of rewards. Slashing is a different, much larger penalty for provable offenses like double voting or double proposing.",
    "short": [
      {
        "b": "Missed attestations cost small penalties.",
        "t": "Occasional downtime reduces rewards slightly; prolonged offline time erodes income."
      },
      {
        "b": "Uptime target near 99 percent.",
        "t": "Reliable power, internet and hardware keep rewards positive and avoid inactivity leaks."
      },
      {
        "b": "Slashing is not downtime.",
        "t": "Slashing comes from double-signing or attacks and is severe; never run the same keys twice."
      }
    ],
    "blocks": [
      {
        "h": "Rewards, penalties and slashing",
        "p": [
          "Attestation rewards depend on network total staked and participation; missing source, target or head votes loses small amounts and reduces rewards. Proposal duties are rare but valuable; missing a block forfeits that reward. Inactivity leak activates when the chain fails to finalize, penalizing offline validators more heavily. Slashing penalties include an initial penalty and correlation penalty, plus ejection, for double votes or surround votes, so key management and slashing protection are critical."
        ],
        "table": {
          "head": [
            "Event",
            "Impact"
          ],
          "rows": [
            [
              "Occasional missed attestation",
              "Small reward loss, negligible over time"
            ],
            [
              "Prolonged offline",
              "Loss of rewards and inactivity penalties if chain not finalizing"
            ],
            [
              "Missed block proposal",
              "Forgo block reward and priority fees"
            ],
            [
              "Double sign or surround vote",
              "Slashing with large penalty and ejection"
            ]
          ]
        }
      },
      {
        "h": "Designing for high uptime",
        "p": [
          "Use reliable power with UPS, redundant internet such as a secondary connection or cellular failover, and monitoring that alerts on missed attestations, peer loss and disk space. Keep clients updated and test upgrades on a backup or test setup. Avoid running the same validator keys on two machines; if migrating, stop the old validator and wait to avoid double-signing."
        ]
      },
      {
        "h": "Profitability rules of thumb",
        "p": [
          "At normal network participation, validator rewards are typically a few percent APR. Staying online the vast majority of the time, often cited as 99 percent or more, keeps rewards positive and avoids inactivity leaks. Short planned downtime for upgrades is normal and usually costs little; extended outage or hardware failure is the main risk to profitability."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much uptime does an Ethereum validator need?",
        "a": "Aim for 99 percent or higher; occasional missed attestations are minor, but prolonged downtime erodes rewards and can trigger inactivity penalties."
      },
      {
        "q": "Does downtime cause slashing?",
        "a": "No. Slashing is for double-signing or provable protocol violations; simple offline time causes missed rewards and inactivity penalties, not slashing."
      },
      {
        "q": "What happens if my validator misses an attestation?",
        "a": "You lose a small reward amount for that duty compared with correct participation; occasional misses have minimal impact."
      },
      {
        "q": "What is the biggest slashing risk?",
        "a": "Running the same validator keys on two machines at once or using broken slashing protection, causing double votes or proposals."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-client-pairing.html",
        "t": "Ethereum validator client pairing",
        "d": "Running EL and CL clients for validator duties."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-dvt-ssv-obol.html",
        "t": "Distributed validator technology",
        "d": "Splitting a validator across nodes to reduce downtime risk."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-client-diversity-slashing.html",
        "t": "Client diversity and slashing",
        "d": "How client choice relates to network risk and slashing protection."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-ethereum-dvt-ssv-obol",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Ethereum",
    "question": "What is distributed validator technology (DVT) with SSV or Obol?",
    "shortQ": "DVT splits a validator's signing key into shares held by multiple operators or nodes, using threshold signatures so the validator can sign duties as long as a threshold of nodes cooperate. SSV Network provides a permissionless DVT network with operators paid in SSV tokens, while Obol runs distributed validator clusters using its Charon middleware. DVT reduces single-node downtime and operator risk but adds coordination and fee costs.",
    "title": "Distributed Validator Technology: SSV and Obol | AutoCat",
    "desc": "DVT splits an Ethereum validator key across multiple nodes with threshold signing. SSV Network and Obol Charon clusters improve uptime and decentralization but add coordination and fees.",
    "keywords": "distributed validator technology, DVT Ethereum, SSV Network, Obol Charon, threshold signature validator, staking DVT cluster",
    "lede": "Usually one machine holds an Ethereum validator key, so if that machine goes offline the validator misses duties. Distributed validator technology changes the key model: a validator key is generated as shares distributed among several operators or nodes. A threshold, such as four of six nodes, signs each attestation or proposal together. No single operator holds the full key, and the validator keeps running even if some nodes are down.",
    "short": [
      {
        "b": "Key is split across nodes.",
        "t": "Threshold signatures require a quorum of operators to sign each validator duty."
      },
      {
        "b": "Less single-point failure.",
        "t": "If some operators go offline, the validator continues signing with the remaining threshold."
      },
      {
        "b": "SSV and Obol differ.",
        "t": "SSV Network is a permissionless operator network with SSV fees; Obol uses Charon clusters."
      }
    ],
    "blocks": [
      {
        "h": "How DVT works",
        "p": [
          "A distributed key generation ceremony creates shares of the validator key among cluster members. For each duty, the validator client sends the signing request to the DVT middleware or network, which runs a threshold signature protocol among nodes. Once the threshold signs, a valid signature is produced and broadcast. Misconfigured clustering or collusion beyond threshold could still cause issues, so standard slashing protection and monitoring remain important."
        ],
        "table": {
          "head": [
            "Approach",
            "Model",
            "Cost"
          ],
          "rows": [
            [
              "SSV Network",
              "Permissionless network of operators running SSV nodes",
              "Operator fees paid in SSV tokens plus network fee"
            ],
            [
              "Obol",
              "Clusters run Charon middleware with multiple operators",
              "Cluster setup cost, Obol fees where applicable"
            ],
            [
              "Solo validator",
              "One node holds the key",
              "No DVT fee but single point of failure"
            ]
          ]
        }
      },
      {
        "h": "Benefits and trade-offs",
        "p": [
          "DVT improves resilience for solo stakers running home setups and for institutional staking by removing single-machine failure and reducing key custody risk. It also allows active-active validator operation across locations without double-signing, because the threshold protocol coordinates signing. Trade-offs include setup complexity, added latency, operator fees and the need to manage cluster membership and software updates."
        ]
      },
      {
        "h": "Getting started",
        "p": [
          "For SSV, choose operators, create a cluster through the SSV web app or CLI, deposit 32 ETH through the SSV contract and fund the cluster balance for fees. For Obol, use the DV Launchpad to form a cluster with other operators, generate keys via DKG and run Charon alongside your validator client. In both cases test on testnet or with small setups first and monitor cluster performance."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is distributed validator technology?",
        "a": "A way to run an Ethereum validator whose key is split among multiple nodes using threshold signing, so no single node can sign alone and some nodes can be offline."
      },
      {
        "q": "What is SSV Network?",
        "a": "A permissionless DVT network where independent operators run SSV nodes for validators and are paid in SSV tokens for their service."
      },
      {
        "q": "How does Obol differ from SSV?",
        "a": "Obol provides Charon middleware for distributed validator clusters, often with a defined group of operators, while SSV is an open operator marketplace network."
      },
      {
        "q": "Does DVT eliminate slashing risk?",
        "a": "It reduces single-point downtime and duplication risk through coordinated threshold signing, but misconfiguration, software bugs or operator collusion still require slashing protection and monitoring."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-uptime-missed.html",
        "t": "Validator uptime and missed attestations",
        "d": "Why reducing downtime matters for validator returns."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-client-pairing.html",
        "t": "Validator client pairing",
        "d": "The EL and CL clients each DVT operator runs."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-client-diversity-slashing.html",
        "t": "Client diversity and slashing",
        "d": "Slashing protection practices in distributed setups."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-ethereum-archive-node-disk-size",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Ethereum",
    "question": "How much disk space does an Ethereum archive node need?",
    "shortQ": "An Ethereum archive node keeps all historical state, not just recent state, so disk usage is in the multiple terabytes range, often ten or more terabytes depending on client, pruning settings and state representation, and grows continuously. Plan fast NVMe storage with headroom and expect long initial sync or snapshot-based bootstrap. Archive nodes are for historical eth_call, analytics and explorers, not typical staking.",
    "title": "Ethereum Archive Node: Disk and Use Cases | AutoCat",
    "desc": "An Ethereum archive node stores full historical state, requiring multiple terabytes, often ten or more, on fast NVMe storage. Use cases include historical eth_call and analytics.",
    "keywords": "Ethereum archive node disk size, archive node storage TB, Ethereum archive node requirements, Geth archive size, Reth archive node, eRigon archive",
    "lede": "A standard Ethereum full node keeps only recent state so it can validate new blocks. An archive node retains the state at every historical block, enabling queries such as eth_call at an old block number or eth_getBalance for any past block. That history is large: state grows with every block, and multiple clients use different storage layouts, so archive disk requirements are several terabytes and keep increasing.",
    "short": [
      {
        "b": "Multiple terabytes.",
        "t": "Archive nodes commonly need ten or more terabytes now, depending on client and format."
      },
      {
        "b": "NVMe strongly recommended.",
        "t": "Random reads and long sync make fast SSD storage important."
      },
      {
        "b": "For historical queries.",
        "t": "Use archive state for old eth_call, analytics and explorers, not normal staking."
      }
    ],
    "blocks": [
      {
        "h": "What makes archive storage large",
        "p": [
          "Every block updates account balances, storage slots and contracts. A full node prunes old state, but an archive node keeps it all. Clients use techniques such as path-based state storage, flat state schemes, and snapshot formats to reduce size and speed access, but the total remains multiple terabytes and rises steadily with chain activity. Exact disk size varies by client version, pruning flags and state diffs, so check current client documentation before buying hardware."
        ],
        "table": {
          "head": [
            "Node type",
            "State kept",
            "Typical disk scale"
          ],
          "rows": [
            [
              "Full node (pruned state)",
              "Recent state",
              "Around a terabyte or more depending on client"
            ],
            [
              "Archive node",
              "All historical state",
              "Multiple terabytes, often ten or more"
            ],
            [
              "Erigon archive-style",
              "History with compact formats",
              "Can be smaller than traditional archive but still multi-TB"
            ],
            [
              "Reth archive",
              "Full historical state",
              "Multi-TB, check current requirements"
            ]
          ]
        }
      },
      {
        "h": "Syncing and operating an archive node",
        "p": [
          "Full sync from genesis of an archive node can take a long time, so many operators bootstrap from trusted snapshots or use clients with faster sync. Use a dedicated NVMe drive, monitor disk growth and leave headroom so the node does not fill unexpectedly. Ensure adequate RAM and CPU, because archive queries are IO-heavy and can compete with block processing."
        ]
      },
      {
        "h": "Alternatives to running one",
        "p": [
          "For occasional historical queries, consider archive RPC providers or pay-per-request archive APIs instead of buying storage. For analytics, data warehouses and indexers may be better. Run your own archive node when you need trustless historical data, high query volume or independence from providers and can budget the hardware and maintenance."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much disk does an Ethereum archive node need?",
        "a": "Multiple terabytes, often ten or more depending on client and format, and it grows over time; check current client requirements before provisioning."
      },
      {
        "q": "What is an archive node used for?",
        "a": "Historical state queries such as eth_call at old block numbers, explorers, analytics and indexers that need past account and storage state."
      },
      {
        "q": "Do I need an archive node to run a validator?",
        "a": "No. Validators need execution and consensus clients in full node mode; archive state is unnecessary for validating and proposing."
      },
      {
        "q": "Are there ways to avoid storing full archive state?",
        "a": "Yes. Use archive RPC providers or analytics data sets, or clients with more compact historical storage, depending on your trust and usage needs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-ethereum-rpc-node-vs-validator.html",
        "t": "RPC node versus validator node",
        "d": "Separating public RPC from validator duties."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-checkpoint-sync-fast.html",
        "t": "Ethereum checkpoint sync",
        "d": "Fast sync methods for nodes that do not need archive history."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-full-node-requirements.html",
        "t": "Bitcoin full node requirements",
        "d": "Storage planning on Bitcoin for comparison."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-ethereum-rpc-node-vs-validator",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Ethereum",
    "question": "Should I run a separate RPC node instead of exposing my validator?",
    "shortQ": "Yes. Run your validator's execution and consensus clients on a dedicated host with RPC and API ports bound to localhost or a private network, and use a separate RPC node for wallets, dApps or monitoring that need public RPC. Exposing validator RPC endpoints to the internet invites scanning, DDoS and exploits, and validator duties only need P2P ports plus local Engine API access. Put any public RPC behind firewalling, TLS, auth and rate limiting.",
    "title": "Ethereum Validator vs RPC Node Security | AutoCat",
    "desc": "Keep validator RPC and APIs private on localhost, expose only P2P ports and run public RPC on a separate node behind firewall, TLS and rate limits. Why separation matters.",
    "keywords": "Ethereum validator RPC security, separate RPC node validator, expose validator RPC, Ethereum validator firewall ports, RPC node vs validator, Engine API security",
    "lede": "An Ethereum validator needs connectivity to peers and local communication between its consensus and execution clients. It does not need to serve public RPC. Opening JSON-RPC ports such as 8545, 8551 or consensus API ports to the internet turns a secure signing machine into an exposed service that attackers can probe, overload or exploit. Separating roles keeps validator uptime and keys safer.",
    "short": [
      {
        "b": "Keep validator APIs local.",
        "t": "Bind engine, RPC and beacon APIs to localhost or a private VLAN."
      },
      {
        "b": "Expose only P2P ports.",
        "t": "Validators need EL and CL peer ports; public HTTP APIs are not required for validating."
      },
      {
        "b": "Use a separate RPC node.",
        "t": "Run public or dApp RPC on its own host with firewall, TLS, authentication and rate limits."
      }
    ],
    "blocks": [
      {
        "h": "Network exposure rules",
        "p": [
          "Execution clients expose JSON-RPC and Engine API. The Engine API needs a JWT secret and must stay local to the consensus client. Public JSON-RPC like eth_sendRawTransaction, debug APIs and admin modules should not be open on a validator. Consensus clients expose beacon API and validator API endpoints used by validator clients; keep them on localhost or private firewall rules."
        ],
        "table": {
          "head": [
            "Port or API",
            "Validator exposure"
          ],
          "rows": [
            [
              "Execution P2P port",
              "Open inbound so peers can reach you"
            ],
            [
              "Consensus P2P ports",
              "Open inbound for gossip and syncing"
            ],
            [
              "Engine API and JWT",
              "Localhost or private network only"
            ],
            [
              "Execution JSON-RPC 8545",
              "Never public on validator; use separate RPC node"
            ],
            [
              "Beacon and validator APIs",
              "Localhost or private network only"
            ],
            [
              "SSH",
              "Restricted to admin IPs or VPN with keys"
            ]
          ]
        },
        "code": {
          "lines": [
            "# example safe binds (client flags vary)",
            "# EL: --http.addr 127.0.0.1 --authrpc.addr 127.0.0.1",
            "# CL: --http-address 127.0.0.1 --metrics-address 127.0.0.1",
            "# firewall: allow P2P ports and SSH from admin, deny the rest"
          ]
        }
      },
      {
        "h": "Running a separate RPC node",
        "p": [
          "If you need RPC for wallets, dApps or monitoring, run it on another server. Harden it with a reverse proxy for TLS, authentication or API keys, rate limiting, method allowlists and disabled admin and wallet modules. RPC nodes are high-value DDoS targets and can be IO-heavy, so keep them off the validator host and budget for their disk and bandwidth separately."
        ]
      },
      {
        "h": "Operational benefits",
        "p": [
          "Isolation means a compromise or overload on the RPC node does not affect validator signing. Validator hosts can run minimal software, and you can monitor them through a private channel or a local Prometheus exporter without exposing endpoints. Use separate hosts for validator client and consensus client only if you understand the added latency and key security."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to expose RPC on an Ethereum validator?",
        "a": "No. Validators only need P2P networking and local client-to-client communication; public RPC should run on a separate node."
      },
      {
        "q": "Which ports should an Ethereum validator open?",
        "a": "P2P ports for execution and consensus clients and restricted SSH for administration; keep RPC, Engine API and beacon APIs local or private."
      },
      {
        "q": "What is the risk of exposing validator RPC?",
        "a": "Attackers can scan, exploit or DDoS the exposed service, potentially taking the validator offline or compromising the host."
      },
      {
        "q": "How do I secure a public RPC node?",
        "a": "Use TLS, authentication or API keys, rate limiting, method allowlists, firewall rules and disabled admin or wallet modules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-validator-server-ssh-firewall.html",
        "t": "Hardening validator server SSH and firewall",
        "d": "Concrete firewall and SSH hardening steps."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-client-pairing.html",
        "t": "Ethereum validator client pairing",
        "d": "How EL and CL connect through Engine API."
      },
      {
        "h": "/qa/crypto-nodeops-solana-rpc-node-bandwidth.html",
        "t": "Solana RPC node bandwidth and storage",
        "d": "RPC resource needs on another chain."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-ethereum-client-diversity-slashing",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Ethereum",
    "question": "Why does Ethereum client diversity matter for slashing risk?",
    "shortQ": "Slashing penalties are correlated: the more validators slashed in the same period, the larger the penalty for each. If one client holds a supermajority and has a bug that causes many validators to double-sign or vote incorrectly, a huge number could be slashed at once with maximal penalties. Spreading validators across minority clients reduces the chance of correlated bugs and protects both your stake and the network's finality.",
    "title": "Ethereum Client Diversity and Correlated Slashing | AutoCat",
    "desc": "If a supermajority Ethereum client has a signing bug, many validators could be slashed together and penalties scale with the number slashed. Client diversity limits correlated risk.",
    "keywords": "Ethereum client diversity, correlated slashing penalty, Geth supermajority risk, validator client diversity, slashing correlation penalty, Ethereum finality bug",
    "lede": "Ethereum validators protect the chain by signing blocks and attestations; they are slashed if they sign conflicting messages. The base slashing penalty is modest, but the protocol adds a correlation penalty that grows when many validators are slashed in the same 8192-epoch period. That design deters attacks, but it also means a software bug in a widely used client could hurt many validators at once if they all share the same bug.",
    "short": [
      {
        "b": "Slashing penalties are correlated.",
        "t": "Penalties increase when many validators are slashed within the same period."
      },
      {
        "b": "Supermajority clients amplify bugs.",
        "t": "One client bug affecting most validators could cause mass slashing or finality issues."
      },
      {
        "b": "Spread across minority clients.",
        "t": "Diversity reduces correlated risk and improves network resilience."
      }
    ],
    "blocks": [
      {
        "h": "How correlation penalties work",
        "p": [
          "When a validator is slashed, the protocol checks how many other validators were slashed in the same window. If only one or a few, the penalty is close to the minimum. If a large fraction of stake is slashed together, the correlation penalty rises sharply and can approach the entire stake for each validator. This discourages coordinated attacks but also raises the stakes of software bugs that affect many validators simultaneously."
        ],
        "table": {
          "head": [
            "Risk source",
            "Client diversity effect"
          ],
          "rows": [
            [
              "Client bug causing double signing",
              "Diversity confines it to a minority of validators"
            ],
            [
              "Client bug causing chain split or finality stall",
              "Diversity limits share of affected stake"
            ],
            [
              "Operator duplicate keys",
              "Individual operational risk, diversity does not help"
            ],
            [
              "Network attack on one client implementation",
              "Diversity makes attack harder"
            ]
          ]
        }
      },
      {
        "h": "Ethereum's current distribution",
        "p": [
          "Execution clients like Geth, Nethermind, Besu, Reth and Erigon and consensus clients like Lighthouse, Prysm, Teku, Nimbus and Lodestar are all compatible. Network client diversity is tracked by community dashboards and institutions encourage validators to switch from any supermajority client. Even when no single client holds over 50 percent, keeping validators spread across several clients is best practice."
        ]
      },
      {
        "h": "What validators should do",
        "p": [
          "Choose minority client combinations, especially for large or institutional operators, and run upgrades carefully with slashing protection databases. Never duplicate validator keys across hosts or VMs, back up slashing protection before migrating, and monitor for duplicate signing. Client diversity is a shared responsibility: your choice affects the whole network's fault tolerance."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is correlated slashing in Ethereum?",
        "a": "Slashing penalties scale up when many validators are slashed in the same period, so mass events cost far more per validator than isolated mistakes."
      },
      {
        "q": "Why is Ethereum client diversity important?",
        "a": "If one client has a bug, minority spread limits how much stake is affected and prevents correlated slashing or finality problems."
      },
      {
        "q": "Does client diversity protect against my own mistakes?",
        "a": "No. Duplicate keys and operator errors still risk slashing; diversity only reduces shared software risk."
      },
      {
        "q": "Which clients are minority clients?",
        "a": "Distribution changes over time. Check community client diversity dashboards and pick combinations with smaller shares when you can."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-client-pairing.html",
        "t": "Ethereum validator client pairing",
        "d": "Selecting EL and CL clients and avoiding supermajority."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-uptime-missed.html",
        "t": "Validator uptime and slashing vs downtime",
        "d": "Difference between downtime losses and slashing penalties."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-dvt-ssv-obol.html",
        "t": "Distributed validator technology",
        "d": "Reducing single-operator and client concentration risks."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-solana-validator-hardware-spec",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Solana",
    "question": "What hardware does a Solana Agave validator require in 2026?",
    "shortQ": "A Solana validator needs a high-end machine: roughly 12 to 16 modern CPU cores or more, 256 GB or more RAM, a fast 2 TB or larger NVMe SSD for ledger and accounts, and a stable high-bandwidth connection, ideally 1 Gbps or faster in a data center with static IP and no data caps. Validators do not need a GPU. Underpowered home hardware leads to skipped votes and low rewards.",
    "title": "Solana Validator Hardware Requirements | AutoCat",
    "desc": "Solana validators need roughly 12 or more CPU cores, 256 GB+ RAM, 2 TB+ NVMe SSD and 1 Gbps stable bandwidth in a data center. GPU is not required for Agave.",
    "keywords": "Solana validator hardware, Solana validator requirements 2026, Agave validator specs, Solana validator RAM CPU NVMe, Solana validator bandwidth, Solana validator server",
    "lede": "Solana processes blocks much faster than Ethereum or Bitcoin, so validating requires serious compute and memory. The Agave client handles high transaction throughput, accounts in RAM, vote transactions and ledger writing in real time. The Solana documentation publishes recommended hardware for mainnet validators, and these specs grow over time as network load and account state grow.",
    "short": [
      {
        "b": "High-end CPU and lots of RAM.",
        "t": "Around 12 or more modern cores and 256 GB or more RAM are the baseline for mainnet validators."
      },
      {
        "b": "Fast NVMe storage.",
        "t": "A 2 TB or larger NVMe drive holds ledger, accounts and snapshots with growth headroom."
      },
      {
        "b": "Data center networking.",
        "t": "Stable 1 Gbps or better, static IP and no data caps; GPU not required for Agave."
      }
    ],
    "blocks": [
      {
        "h": "Typical mainnet validator configuration",
        "p": [
          "A common current mainnet setup is a modern high-clock AMD EPYC or Ryzen or Intel Xeon processor with at least 12 to 16 cores, 256 GB RAM with room for account state, a 2 TB or larger NVMe SSD, and a 1 Gbps unmetered connection. Some operators use 512 GB RAM or bigger disks for growth and upper performance. Data center hosting is strongly recommended because home power, bandwidth caps and latency cause vote misses.",
          "Note that these specifications change as the network evolves; always check the current Agave documentation for the latest minimum and recommended hardware before purchasing."
        ],
        "table": {
          "head": [
            "Component",
            "Typical requirement"
          ],
          "rows": [
            [
              "CPU",
              "12 to 16+ modern cores, high single-thread performance"
            ],
            [
              "RAM",
              "256 GB or more"
            ],
            [
              "Storage",
              "2 TB+ NVMe SSD, fast random IO"
            ],
            [
              "Network",
              "1 Gbps+ stable, static IP, unlimited or high data transfer"
            ],
            [
              "GPU",
              "Not required for Agave validator"
            ],
            [
              "Location",
              "Data center near network backbone for low latency"
            ]
          ]
        }
      },
      {
        "h": "Why hardware matters for rewards",
        "p": [
          "Validators must vote every slot and produce blocks when scheduled as leader. Slow CPUs or insufficient RAM cause skipped votes, vote credit loss and lower rewards at epoch boundaries. Disk bottlenecks slow ledger writes and snapshot creation, risking delinquency. Network jitter and packet loss cause missed votes and failed TurboVote or gossip propagation."
        ]
      },
      {
        "h": "Alternatives to buying hardware",
        "p": [
          "Operators who do not want to buy servers can rent bare metal data center machines or use managed validator hosting. Cloud instances can work but need high-clock CPUs, enough RAM and unmetered network; many cloud offerings have metered bandwidth that makes Solana validation expensive. Compare total monthly cost against expected staking rewards plus MEV tips."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much RAM does a Solana validator need?",
        "a": "Current mainnet guides recommend 256 GB or more, with many operators using 512 GB for headroom as account state grows."
      },
      {
        "q": "Does a Solana validator need a GPU?",
        "a": "Not for the Agave validator client; Solana validates with CPU, RAM, NVMe and fast networking."
      },
      {
        "q": "What internet speed does a Solana validator need?",
        "a": "A stable 1 Gbps or faster connection with static IP and high or unlimited data transfer in a data center."
      },
      {
        "q": "Can I run a Solana validator at home?",
        "a": "It is risky. Home power, bandwidth caps and network jitter cause missed votes and lower rewards; data center hosting is recommended."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-solana-validator-identity-vote.html",
        "t": "Solana validator identity and vote account",
        "d": "Creating keys and vote account before starting a validator."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-startup-snapshot.html",
        "t": "Solana validator snapshots",
        "d": "Starting from a snapshot to join the network."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-downtime-rewards.html",
        "t": "Solana validator downtime rewards",
        "d": "How missed votes affect epoch rewards."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-solana-validator-identity-vote",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Solana",
    "question": "How do I create a Solana validator identity and vote account?",
    "shortQ": "Generate two keypairs with solana-keygen: a validator identity keypair that signs votes and a vote account keypair. Then create the vote account on chain with solana create-vote-account, setting the vote account keypair, validator identity as authorized voter, a commission percentage and ideally a separate withdrawer authority. Fund the identity for fees and the vote account for rent, then delegate stake to the vote account address.",
    "title": "Creating a Solana Validator Identity and Vote Account | AutoCat",
    "desc": "Create a Solana validator identity and vote account with solana-keygen and create-vote-account, setting commission and withdrawer authority, then fund rent and fees and delegate stake.",
    "keywords": "Solana validator identity, Solana vote account setup, solana create-vote-account, solana-keygen validator, Solana validator commission withdrawer, stake to vote account",
    "lede": "Every Solana validator has two key roles: the identity key signs votes and identifies the validator on the network, and the vote account records votes, commission and stake. The vote account has authorities: the voter authority authorizes votes, usually the validator identity, and the withdrawer authority controls rewards and withdrawals, which should be kept separate and secure. Creating both and funding them is the first setup step before starting the validator.",
    "short": [
      {
        "b": "Two keypairs: identity and vote.",
        "t": "The validator identity key signs votes; the vote account keypair creates the vote account."
      },
      {
        "b": "Set commission and withdrawer.",
        "t": "create-vote-account sets the voter authority to the identity and a commission percentage."
      },
      {
        "b": "Fund and delegate.",
        "t": "Fund identity for fees, vote account for rent, then stake delegates to the vote account."
      }
    ],
    "blocks": [
      {
        "h": "Commands for initial setup",
        "p": [
          "Generate the identity and vote account keypairs securely, ideally offline or on a secure machine and keep backups. The validator identity will need to be on the server to sign votes, so protect it with file permissions and avoid committing it anywhere. The withdrawer authority can be a separate cold key so rewards cannot be withdrawn by a server compromise."
        ],
        "code": {
          "lines": [
            "solana-keygen new -o validator-keypair.json",
            "solana-keygen new -o vote-account-keypair.json",
            "solana create-vote-account vote-account-keypair.json validator-keypair.json <identity-pubkey> --commission 5 --withdrawer <withdrawer-pubkey>",
            "solana transfer <identity-pubkey> 1 --from <funded-wallet>",
            "solana delegate-stake <stake-account> <vote-account-pubkey>"
          ]
        }
      },
      {
        "h": "Funding and rent",
        "p": [
          "The validator identity needs SOL for transaction fees and vote costs, and the vote account must be rent exempt; create-vote-account handles the rent deposit based on current parameters. Vote transactions cost small fees per vote, so keep the identity funded. Stake should be delegated to the vote account address, not the identity, for the validator to earn rewards on that stake."
        ],
        "table": {
          "head": [
            "Item",
            "Purpose"
          ],
          "rows": [
            [
              "Validator identity keypair",
              "Signs votes and identifies the node on gossip"
            ],
            [
              "Vote account keypair",
              "Creates the vote account at its public address"
            ],
            [
              "Voter authority",
              "Usually set to validator identity to sign votes"
            ],
            [
              "Withdrawer authority",
              "Controls rewards and vote account closure; keep secure"
            ],
            [
              "Commission",
              "Percentage of rewards kept by validator before split to delegators"
            ]
          ]
        }
      },
      {
        "h": "Security considerations",
        "p": [
          "The identity key must be available to the running validator, while the vote account keypair is only needed for creation and can be stored offline. The withdrawer should be a hardware wallet or multisig if possible. Back up all keys with encryption, never reuse test keys on mainnet and avoid sharing private key material with third-party services."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Solana validator identity?",
        "a": "The keypair that identifies the validator node on the network and signs vote transactions."
      },
      {
        "q": "What is a Solana vote account?",
        "a": "An on-chain account that records the validator's votes, commission and stake delegation target, with voter and withdrawer authorities."
      },
      {
        "q": "How do I create a Solana vote account?",
        "a": "Use solana create-vote-account with the vote account keypair, identity keypair, identity public key, commission and withdrawer."
      },
      {
        "q": "Where do delegators send stake?",
        "a": "Stake is delegated to the vote account public key address, not the validator identity, so delegators and stake accounts point at the vote account."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-solana-validator-hardware-spec.html",
        "t": "Solana validator hardware",
        "d": "Hardware needed to run the validator after creating keys."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-startup-snapshot.html",
        "t": "Solana validator startup snapshots",
        "d": "Booting the validator from snapshot and ledger."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-downtime-rewards.html",
        "t": "Solana validator downtime rewards",
        "d": "How vote performance translates to epoch rewards."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-solana-agave-frankendancer-firedancer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Solana",
    "question": "Agave vs Frankendancer vs Firedancer: what is the difference?",
    "shortQ": "Agave is the main Rust validator client maintained under Anza, used by most Solana validators today. Firedancer is Jump Crypto's independent C validator built for high performance and client diversity. Frankendancer is the hybrid that combines Firedancer's networking and transaction processing with Agave's runtime, running on mainnet as a step toward full Firedancer. Agave supports full features; Firedancer is newer with fewer features and is rolling out gradually.",
    "title": "Agave vs Frankendancer vs Firedancer | AutoCat",
    "desc": "Agave is the standard Rust Solana validator, Firedancer is Jump's C validator for performance and diversity, and Frankendancer is the hybrid running Firedancer networking with Agave runtime.",
    "keywords": "Agave Solana validator, Firedancer vs Agave, Frankendancer Solana, Solana validator clients, Jump Firedancer mainnet, Anza Agave",
    "lede": "Solana validators used to all run the Solana Labs client. After the ecosystem split, Anza maintains Agave, the successor written in Rust. Jump Crypto built Firedancer from scratch in C for higher throughput, resilience and client diversity. Because full Firedancer takes time to mature, Jump released Frankendancer, a hybrid that swaps in Firedancer's high-performance networking and transaction processing while keeping Agave's execution runtime.",
    "short": [
      {
        "b": "Agave: current standard.",
        "t": "Rust validator client under Anza with full feature support and most mainnet stake."
      },
      {
        "b": "Firedancer: independent C client.",
        "t": "Written from scratch by Jump for performance and client diversity; rolling out."
      },
      {
        "b": "Frankendancer: hybrid.",
        "t": "Firedancer networking and TPU with Agave runtime, running on mainnet already."
      }
    ],
    "blocks": [
      {
        "h": "Comparing the three clients",
        "p": [
          "Agave includes the full validator functionality: voting, leader scheduling, RPC, Geyser plugins and snapshot handling, and is the default choice for most operators. Frankendancer replaces Agave's networking and transaction ingest path with Firedancer's implementation, improving packet handling and throughput while using Agave to execute transactions. Full Firedancer uses its own runtime and aims for higher performance and resilience, but it does not yet match every Agave feature such as full RPC or Geyser plugin support."
        ],
        "table": {
          "head": [
            "Client",
            "Language",
            "Maintainer",
            "Status"
          ],
          "rows": [
            [
              "Agave",
              "Rust",
              "Anza",
              "Standard mainnet validator, full features"
            ],
            [
              "Frankendancer",
              "C and Rust hybrid",
              "Jump Crypto",
              "Live on mainnet, Firedancer networking plus Agave runtime"
            ],
            [
              "Firedancer",
              "C",
              "Jump Crypto",
              "Independent full client, rolling out and feature coverage growing"
            ]
          ]
        }
      },
      {
        "h": "Why Firedancer matters",
        "p": [
          "Client diversity strengthens Solana: an independent codebase reduces the risk that a single bug affects all validators. Firedancer is engineered for high throughput and low latency with a modular architecture, targeting 1 million TPS in lab conditions and lower hardware needs over time. Its gradual rollout is deliberate, focusing on stability and feature parity before asking all validators to switch."
        ]
      },
      {
        "h": "Choosing a client",
        "p": [
          "Most validators should run Agave today unless they have a reason to test Frankendancer or Firedancer. Frankendancer is used by operators seeking higher performance with a familiar Agave runtime, while full Firedancer is for early adopters and those testing feature coverage. Follow Solana documentation for installation support, snapshots and Geyser plugins, and plan for client migration with proper key and ledger handling."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Agave in Solana?",
        "a": "Agave is the Rust validator client maintained under Anza, the successor to the original Solana Labs validator and the current mainnet standard."
      },
      {
        "q": "What is Firedancer?",
        "a": "Firedancer is Jump Crypto's independent Solana validator client written in C, designed for high performance and client diversity."
      },
      {
        "q": "What is Frankendancer?",
        "a": "A hybrid client using Firedancer's networking and transaction processing with Agave's runtime, live on mainnet as a step toward full Firedancer."
      },
      {
        "q": "Should I switch my Solana validator to Firedancer?",
        "a": "Most validators still run Agave; test Frankendancer or Firedancer only if you can handle feature differences and follow current Solana docs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-solana-jito-solana-client.html",
        "t": "Jito-Solana validator client",
        "d": "Another validator fork adding MEV bundle rewards."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-hardware-spec.html",
        "t": "Solana validator hardware",
        "d": "Hardware specs for Agave and performance goals of Firedancer."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-client-diversity-slashing.html",
        "t": "Ethereum client diversity",
        "d": "Client diversity considerations on Ethereum for comparison."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-solana-jito-solana-client",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Solana",
    "question": "What does the Jito-Solana validator client add?",
    "shortQ": "Jito-Solana is a validator client fork of Agave that integrates Jito's block engine and relayer so validators receive transaction bundles and capture extra MEV rewards from tips. Validators earn additional tips from searchers bidding to land bundles and share rewards with delegators through Jito's staking programs. The trade-offs are reliance on Jito infrastructure and concentration concerns for client diversity.",
    "title": "Jito-Solana Validator Client: MEV Rewards | AutoCat",
    "desc": "Jito-Solana adds Jito block engine and bundle relays to Agave, letting validators earn MEV tips from bundles. How it works, rewards, dependencies and diversity trade-offs.",
    "keywords": "Jito-Solana, Jito validator client, Solana MEV rewards, Jito bundle tips, Jito block engine, JitoSOL validator, Solana validator fork",
    "lede": "Jito is a Solana MEV infrastructure provider. Its Jito-Solana client is a fork of the Agave validator that connects to Jito's block engine and relayer. Searchers and users send transaction bundles to Jito, and the block engine routes profitable bundles to Jito-Solana leaders, who include them in blocks and receive tips. This gives validators extra revenue beyond standard inflation rewards, and Jito's liquid staking token JitoSOL and stake pools distribute MEV to delegators.",
    "short": [
      {
        "b": "Adds MEV bundle revenue.",
        "t": "Validators connect to Jito's block engine and earn tips from included bundles."
      },
      {
        "b": "Fork of Agave.",
        "t": "It tracks Agave functionality with Jito-specific socket and bundle processing."
      },
      {
        "b": "Reliance and diversity trade-offs.",
        "t": "Extra revenue depends on Jito infrastructure and its share of client usage raises concentration concerns."
      }
    ],
    "blocks": [
      {
        "h": "How Jito bundles and tips work",
        "p": [
          "Searchers build bundles of transactions to capture arbitrage, liquidations or backruns and bid via tips to have them included by validators. The Jito block engine simulates bundles and forwards them to the current leader. A Jito-Solana validator receives these bundles through the relayer, orders them to maximize tip revenue and includes tip payments in its block. Rewards reach validators and are shared with stakers according to the pool or staking program."
        ],
        "table": {
          "head": [
            "Component",
            "Role"
          ],
          "rows": [
            [
              "Jito-Solana client",
              "Validator fork receiving bundles and building blocks with Jito"
            ],
            [
              "Block engine",
              "Matches searchers, simulates bundles, routes to leaders"
            ],
            [
              "Relayer",
              "Delivers bundles to the validator"
            ],
            [
              "Tip payment",
              "SOL paid by searchers to the validator for inclusion"
            ],
            [
              "JitoSOL / stake pools",
              "Pass MEV rewards to delegators"
            ]
          ]
        }
      },
      {
        "h": "Benefits and trade-offs",
        "p": [
          "Validators can increase rewards from Jito tips, especially when they are scheduled as leader. However, running Jito-Solana creates dependency on Jito's off-chain services and contributes to client concentration if a large share of validators run the same fork. If Jito services have an outage, Jito-Solana can usually still process standard transactions, but bundle revenue may be lost during that time."
        ]
      },
      {
        "h": "Running it",
        "p": [
          "Operators install the Jito-Solana release instead of Agave or alongside testing setups, configure the block engine URL and relayer settings and keep the client updated. Delegators can choose stake pools that run Jito-enabled validators to earn MEV share. Review institutional or regulatory policies about MEV if you operate for others."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Jito-Solana?",
        "a": "A Solana validator client fork based on Agave that integrates Jito's block engine and relayer to earn MEV tips from transaction bundles."
      },
      {
        "q": "How do Jito validators earn extra rewards?",
        "a": "Searchers bid tips to include bundles; validators that run Jito-Solana collect these tips when they are scheduled as leader."
      },
      {
        "q": "Does Jito-Solana change consensus?",
        "a": "No. It is still Solana; it adds off-chain bundle infrastructure for better revenue and block ordering."
      },
      {
        "q": "Are there risks to running Jito-Solana?",
        "a": "You depend on Jito services for bundle revenue, and broad use of one client fork raises client diversity concerns for the network."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-solana-agave-frankendancer-firedancer.html",
        "t": "Agave vs Frankendancer vs Firedancer",
        "d": "Solana validator client options and client diversity."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-identity-vote.html",
        "t": "Solana validator identity and vote account",
        "d": "Keys and vote account needed before running any validator client."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-downtime-rewards.html",
        "t": "Solana validator downtime rewards",
        "d": "How vote performance and missed slots affect epoch rewards."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-solana-rpc-node-bandwidth",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Solana",
    "question": "How much bandwidth and storage does a Solana RPC node need?",
    "shortQ": "A Solana RPC node needs far more resources than a validator: 256 to 512 GB or more RAM, many CPU cores, fast NVMe storage of 4 TB or more for ledger, accounts and transaction indexes, and very high network bandwidth, ideally 10 Gbps or at least 1 Gbps with unlimited data transfer because RPC serves large queries such as account and block data. Use a non-voting node with full RPC APIs and rate limiting.",
    "title": "Solana RPC Node: Storage and Bandwidth Needs | AutoCat",
    "desc": "Solana RPC nodes need 256 to 512 GB+ RAM, many cores, 4 TB+ NVMe storage and huge network bandwidth, ideally 10 Gbps. Non-voting nodes with indexes serve heavy queries.",
    "keywords": "Solana RPC node requirements, Solana RPC bandwidth, Solana RPC node storage, Solana non-voting node, Solana RPC 10 Gbps, run Solana RPC node",
    "lede": "Solana RPC nodes serve JSON-RPC calls for wallets, dApps, indexers and bots. They are not voting validators and do not need stake, but they must process all blocks, maintain account state and indexes, and answer potentially expensive queries like getProgramAccounts, getBlock and token holders. That makes bandwidth and storage the hardest constraints, often more demanding than running a validator.",
    "short": [
      {
        "b": "Huge bandwidth.",
        "t": "RPC responses can be large; 10 Gbps with unlimited data transfer is commonly recommended."
      },
      {
        "b": "Large fast storage.",
        "t": "4 TB or more NVMe for ledger, accounts, snapshots and transaction indexes."
      },
      {
        "b": "High RAM and CPU.",
        "t": "256 to 512 GB or more RAM and many cores for account state and query load."
      }
    ],
    "blocks": [
      {
        "h": "Resource profile",
        "p": [
          "An RPC node runs the validator binary in non-voting mode with full RPC API enabled and indexes for transaction history and accounts. Account state and indexes consume large RAM and disk, and serving historical queries can drive heavy IO and network egress. Providers often run retain keys, BigTable or Geyser pipelines to serve history and streams without overloading the node, but those add complexity and cost."
        ],
        "table": {
          "head": [
            "Resource",
            "Typical RPC node need"
          ],
          "rows": [
            [
              "CPU",
              "16+ modern cores"
            ],
            [
              "RAM",
              "256 GB minimum, 512 GB or more for heavy indexes and queries"
            ],
            [
              "Storage",
              "4 TB+ NVMe, more for long history and snapshots"
            ],
            [
              "Bandwidth",
              "10 Gbps recommended, 1 Gbps minimum with unlimited transfer"
            ],
            [
              "Mode",
              "Non-voting validator with full RPC API and indexes enabled"
            ]
          ]
        },
        "code": {
          "lines": [
            "# conceptual Agave flags for an RPC node (check current docs)",
            "# --no-voting --full-rpc-api --enable-rpc-transaction-history --enable-extended-tx-metadata-store",
            "# restrict rpc port behind a proxy with rate limits and method allowlists"
          ]
        }
      },
      {
        "h": "Controlling cost and abuse",
        "p": [
          "Public RPC endpoints attract abuse and scrapers. Use a reverse proxy with per-IP rate limits, API keys, cache frequent queries and disable expensive methods for public callers. For high-throughput apps, use Geyser gRPC plugins to stream account and transaction updates rather than polling RPC. Many projects use hosted RPC providers with usage-based pricing instead of running their own node."
        ]
      },
      {
        "h": "When to self-host",
        "p": [
          "Self-hosted RPC makes sense for high volume, privacy, custom indexes or eliminating provider dependency, if you can afford the hardware and bandwidth in a data center. For small projects or variable load, managed RPC providers are usually cheaper and easier. If you self-host, monitor ingress and egress traffic because monthly transfer caps or bandwidth throttling can make the node unusable."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much bandwidth does a Solana RPC node need?",
        "a": "Very high bandwidth: 10 Gbps is commonly recommended, with 1 Gbps as a minimum and unlimited data transfer because of large query responses."
      },
      {
        "q": "How much storage does a Solana RPC node need?",
        "a": "4 TB or more of fast NVMe storage for ledger, accounts, snapshots and transaction indexes, with growth headroom."
      },
      {
        "q": "Can an RPC node also be a validator?",
        "a": "Yes, a validator can expose RPC, but best practice is to run non-voting RPC nodes so heavy queries do not affect voting and block production."
      },
      {
        "q": "What are Geyser plugins on Solana?",
        "a": "Streaming plugins that push account, transaction and slot updates to external services without polling RPC."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-solana-validator-hardware-spec.html",
        "t": "Solana validator hardware specs",
        "d": "Hardware for voting validators compared with RPC nodes."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-startup-snapshot.html",
        "t": "Solana snapshots and startup",
        "d": "Bootstrapping a node from snapshots."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-rpc-node-vs-validator.html",
        "t": "RPC node versus validator",
        "d": "Separation of RPC and validator roles on Ethereum."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-solana-validator-startup-snapshot",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Solana",
    "question": "Why does a Solana validator start from a snapshot, and how do I pick one?",
    "shortQ": "A Solana validator cannot replay the whole chain history from genesis, so it bootstraps from a recent full snapshot plus incremental snapshots that contain the ledger and account state at a recent slot, then catches up via gossip and blockstream. Pick a snapshot provider you trust, prefer recent snapshots with incremental files, verify the download and checksums and keep enough disk space for unpacking. Agave includes snapshot download options and tooling for bootstrap.",
    "title": "Solana Validator Snapshots: Download and Restore | AutoCat",
    "desc": "Solana validators bootstrap from full plus incremental snapshots of recent ledger and account state. Choose trusted providers, verify files, ensure disk space and catch up via gossip.",
    "keywords": "Solana validator snapshot, Solana snapshot download, Solana snapshot finder, validator bootstrap snapshot, Solana snapshot restore, Agave snapshot download",
    "lede": "Solana produces a block every few hundred milliseconds, so replaying from the first block would take too long. Validators begin from snapshots: a full snapshot contains the account state at a specific slot and an incremental snapshot contains changes since an earlier full snapshot. The node downloads and unpacks them and then joins the network using gossip and TVU/RPC to fetch blocks from peers. Snapshot providers are not all equally fast or trusted, so choosing and verifying well matters.",
    "short": [
      {
        "b": "Snapshots replace genesis replay.",
        "t": "A full snapshot plus incrementals gives the ledger and account state at a recent slot."
      },
      {
        "b": "Pick trusted, recent sources.",
        "t": "Use reputable snapshot providers or public snapshot services and verify checksums."
      },
      {
        "b": "Plan disk and time.",
        "t": "Unpacking needs extra space; catch-up happens through gossip after restore."
      }
    ],
    "blocks": [
      {
        "h": "How snapshot bootstrap works",
        "p": [
          "A validator's ledger directory holds snapshots and blockstore data. On startup Agave looks for the latest full snapshot and compatible incremental snapshots, unpacks them into the ledger and starts catching up from peers. If no local snapshot exists, the node can download one from peers via gossip or fetch from an HTTP snapshot service with flags such as --snapshot-download or by restoring manually. Tools exist to query gossip for the latest snapshot slots from peers."
        ],
        "table": {
          "head": [
            "Term",
            "Meaning"
          ],
          "rows": [
            [
              "Full snapshot",
              "Complete account state at a specific slot"
            ],
            [
              "Incremental snapshot",
              "Delta on top of a full snapshot to reach a later slot"
            ],
            [
              "Ledger",
              "Blocks and account state on disk"
            ],
            [
              "Snapshot download",
              "Fetching a snapshot archive from an HTTP source or peers"
            ],
            [
              "Catch-up",
              "Following consensus from the snapshot slot to the tip via gossip and block circulation"
            ]
          ]
        },
        "code": {
          "lines": [
            "# conceptual bootstrap flow",
            "# 1. download full and incremental snapshot files from a trusted provider",
            "# 2. place them in the validator ledger/snapshot directory and verify checksums",
            "# 3. start validator with --identity validator-keypair.json --vote-account vote-account.json",
            "# 4. monitor gossip peers and catch-up logs until the node reaches the tip"
          ]
        }
      },
      {
        "h": "Picking snapshots safely",
        "p": [
          "Snapshot providers vary in download speed, slot recency and reliability. Use one you trust or multiple sources, and verify file integrity with checksums when available. Snapshots are untrusted input in a sense; the client validates bank hashes and consensus rules during catch-up, but a corrupt or malicious snapshot can still waste time or cause failure. Prefer recent snapshots with matching incremental files to minimize catch-up and vote start time."
        ]
      },
      {
        "h": "Disk space and common errors",
        "p": [
          "Downloading and unpacking snapshots requires temporary double space, so a 2 TB disk can fill quickly if old snapshots and ledger data accumulate. Clean old snapshot files carefully and let Agave prune automatically per its limits. Common issues are disk full, mismatched full and incremental snapshot slots, corrupted downloads and firewall blocking gossip peers, which prevent catch-up."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do Solana validators use snapshots?",
        "a": "Replaying from genesis is too slow; snapshots provide recent account state and ledger so the validator can catch up quickly."
      },
      {
        "q": "What is the difference between a full and incremental snapshot?",
        "a": "A full snapshot contains the complete state at a slot; incremental snapshots contain changes on top of a full snapshot to reach a later slot."
      },
      {
        "q": "Where can I download a Solana snapshot?",
        "a": "From reputable snapshot providers, public snapshot services or peers via gossip tooling; verify checksums and use recent files with matching incrementals."
      },
      {
        "q": "Why does my Solana validator not catch up after restore?",
        "a": "Check disk space, snapshot compatibility and corruption, peer connectivity and firewall, then monitor logs for gossip and catch-up progress."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-solana-validator-hardware-spec.html",
        "t": "Solana validator hardware specs",
        "d": "NVMe and network resources needed for snapshots and catch-up."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-identity-vote.html",
        "t": "Solana validator identity and vote account",
        "d": "Key setup required before starting the validator."
      },
      {
        "h": "/qa/crypto-nodeops-solana-rpc-node-bandwidth.html",
        "t": "Solana RPC node requirements",
        "d": "Storage and bandwidth for non-voting RPC nodes."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-solana-validator-downtime-rewards",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Solana",
    "question": "How much rewards does a Solana validator lose while offline?",
    "shortQ": "Solana validators earn vote credits for timely votes and additional rewards when they produce leader blocks. An offline validator misses votes and leader slots, so it loses those rewards at the epoch boundary, and delegators may move stake to better performing validators. Solana does not currently slash stake for downtime, but prolonged delinquency reduces rewards, can trigger deactivation of some stake and hurts reputation.",
    "title": "Solana Validator Downtime and Epoch Rewards | AutoCat",
    "desc": "Solana validators earn rewards from vote credits and leader blocks each epoch. Downtime misses votes and blocks, cutting rewards without slashing stake. Delegators watch performance.",
    "keywords": "Solana validator downtime rewards, Solana vote credits, Solana validator offline, Solana validator delinquency, Solana epoch rewards, Solana slashing downtime",
    "lede": "On Solana, rewards are distributed at the boundary of each epoch, which lasts roughly two days. A validator's share depends on its stake and its vote credits during the epoch, plus priority fees and tips when it is scheduled as leader. If a validator is offline or lagging, it misses votes and leader slots, directly reducing rewards for itself and its delegators. Unlike some networks, downtime does not slash the validator's stake, but the economic penalty is lost rewards and stake outflow.",
    "short": [
      {
        "b": "Rewards depend on vote credits.",
        "t": "Votes on the correct fork earn credits that determine epoch rewards."
      },
      {
        "b": "Missed votes and leader slots lose income.",
        "t": "Offline time reduces credits and forfeits block production rewards and tips."
      },
      {
        "b": "No slashing for downtime.",
        "t": "Solana does not slash stake for downtime, but delinquency hurts rewards and delegation."
      }
    ],
    "blocks": [
      {
        "h": "Rewards mechanics",
        "p": [
          "Validators vote on blocks via vote transactions. Vote credits accumulate for each voted slot on the correct fork, up to a cap per slot, and reward distribution at epoch end is proportional to vote credits relative to stake. When a validator is the leader for a slot, it can produce a block and earn priority fees and MEV tips. Downtime means missing both vote credits and any leader opportunities during that period."
        ],
        "table": {
          "head": [
            "Event",
            "Effect"
          ],
          "rows": [
            [
              "Missed votes",
              "Lower vote credits, lower epoch rewards"
            ],
            [
              "Missed leader slots",
              "Lost block production rewards and tips"
            ],
            [
              "Delinquent status",
              "Fewer credits, risk of stake deactivation and delegation loss"
            ],
            [
              "Stake not slashed for downtime",
              "No direct loss of principal, but income drops"
            ]
          ]
        }
      },
      {
        "h": "How much is lost",
        "p": [
          "A short outage of minutes or a few slots costs a small fraction of an epoch's rewards. Being offline for a whole epoch loses roughly that epoch's reward share, plus possible delegator reactions. Repeated downtime or poor vote performance makes delegators move stake, which lowers future rewards and voting weight. Validators should monitor vote credits and skipped slots closely during upgrades."
        ]
      },
      {
        "h": "Reducing downtime",
        "p": [
          "Use reliable data center hardware and network, keep several RPC peers and gossip connections, monitor vote lag and delinquency alerts, and update clients carefully with rollback plans. Having backup hardware and snapshots ready reduces recovery time. Do not run two active validators with the same identity and vote account simultaneously, because conflicting votes can disrupt rewards and network behavior."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does a Solana validator lose rewards when offline?",
        "a": "Yes. It misses vote credits and leader block opportunities, reducing rewards at the epoch boundary."
      },
      {
        "q": "Does Solana slash stake for downtime?",
        "a": "No. Solana does not slash stake for simple downtime, but prolonged offline time reduces rewards and can make the validator delinquent."
      },
      {
        "q": "What are vote credits on Solana?",
        "a": "Credits earned when a validator votes on the correct fork, used to calculate its reward share for the epoch."
      },
      {
        "q": "How long is a Solana epoch?",
        "a": "Solana epochs are about 432,000 slots, roughly two days at current slot times."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-solana-validator-identity-vote.html",
        "t": "Solana validator identity and vote account",
        "d": "The keys and vote account that earn credits and rewards."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-hardware-spec.html",
        "t": "Solana validator hardware",
        "d": "Hardware performance needed to avoid missed votes."
      },
      {
        "h": "/qa/crypto-nodeops-solana-jito-solana-client.html",
        "t": "Jito-Solana validator client",
        "d": "Additional MEV tip revenue beyond standard epoch rewards."
      }
    ]
  },
  {
    "slug": "crypto-nodeops-validator-server-ssh-firewall",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Node · Security",
    "question": "How do I harden a crypto validator server's SSH and firewall?",
    "shortQ": "Use SSH key-only authentication, disable password and root logins, restrict SSH to admin IPs or a VPN and consider hardware-backed keys, then set a default-deny inbound firewall that opens only the validator's P2P ports and restricted admin access. Run clients as unprivileged users, keep the OS and clients updated, disable unused services, enable automatic security patches, log and alert on access and never expose RPC or API endpoints.",
    "title": "Hardening a Validator Server: SSH and Firewall | AutoCat",
    "desc": "Harden a validator server with key-only SSH, restricted admin access, default-deny firewall allowing only P2P ports, non-root users, updates, backups and no exposed RPC.",
    "keywords": "validator server hardening, SSH key only validator, UFW firewall validator ports, secure crypto validator server, disable root ssh, validator server security",
    "lede": "A validator server holds signing keys or hot wallet material and must stay online, making it a valuable target. Most compromises come from weak SSH access, exposed services or unpatched software. Hardening starts with tight SSH access and a simple firewall that allows only what the node needs, followed by least-privilege users, updates and monitoring.",
    "short": [
      {
        "b": "Key-only, restricted SSH.",
        "t": "Disable password and root login, use keys or hardware keys and allow SSH only from admin IPs or VPN."
      },
      {
        "b": "Default-deny firewall.",
        "t": "Allow only validator P2P ports and restricted admin access; block everything else."
      },
      {
        "b": "Minimize exposed software.",
        "t": "No public RPC or APIs, unprivileged services, updates and monitoring."
      }
    ],
    "blocks": [
      {
        "h": "SSH hardening",
        "p": [
          "Edit sshd_config to set PasswordAuthentication no, PermitRootLogin no, PubkeyAuthentication yes and allow only specific users via AllowUsers. Restricting SSH to a VPN or admin IP range using firewall rules reduces exposure further. Use ssh-agent forwarding carefully and prefer hardware security keys for human administrators. Keep a second console or recovery access method in case firewall rules lock you out."
        ],
        "code": {
          "lines": [
            "# /etc/ssh/sshd_config",
            "PermitRootLogin no",
            "PasswordAuthentication no",
            "PubkeyAuthentication yes",
            "AllowUsers validator admin",
            "# firewall: default deny inbound, allow SSH only from admin IP or VPN",
            "# allow validator P2P ports per chain, e.g. 30303/9000 or Solana ports"
          ]
        }
      },
      {
        "h": "Firewall rules by role",
        "p": [
          "For an Ethereum validator allow execution and consensus P2P ports from anywhere, allow SSH only from trusted IPs and block all other inbound. For a Solana validator allow its gossip, TVU, TVR and repair ports as documented. For Bitcoin nodes allow 8333. Never open JSON-RPC, Engine API, beacon API, Prometheus metrics or debug ports to the public internet; scrape metrics through VPN, SSH tunnel or a private monitoring network."
        ],
        "table": {
          "head": [
            "Service",
            "Public internet"
          ],
          "rows": [
            [
              "SSH",
              "Only from admin IPs or VPN"
            ],
            [
              "Validator P2P ports",
              "Allowed inbound as required by chain"
            ],
            [
              "RPC and APIs",
              "Blocked or bound to localhost or VPN"
            ],
            [
              "Metrics and dashboards",
              "Private network or SSH tunnel"
            ],
            [
              "Unused services",
              "Disabled"
            ]
          ]
        }
      },
      {
        "h": "Account, update and key hygiene",
        "p": [
          "Run validator clients as dedicated non-root users with limited file permissions; keep validator keys owned by that user and backups offline and encrypted. Enable unattended security updates or patch on a schedule with maintenance windows, and subscribe to client security advisories. Use monitoring and log shipping to detect failed SSH attempts, unexpected logins and process changes, and test recovery from backups."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I disable password login on my validator server?",
        "a": "Yes. Use SSH key-only authentication with password and root logins disabled, and restrict SSH to trusted IPs or a VPN."
      },
      {
        "q": "Which firewall ports does an Ethereum validator need?",
        "a": "Execution and consensus P2P ports inbound, restricted SSH, and everything else blocked; RPC and APIs stay private."
      },
      {
        "q": "Should I run validator software as root?",
        "a": "No. Run each client under a dedicated unprivileged user with minimal file permissions."
      },
      {
        "q": "How do I monitor a validator without exposing metrics?",
        "a": "Use a private monitoring network, VPN, SSH tunnels or local agents that push metrics outbound to your monitoring system."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-ethereum-rpc-node-vs-validator.html",
        "t": "RPC node versus validator security",
        "d": "Why RPC and validator roles should be separated."
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-hardware-spec.html",
        "t": "Solana validator hardware",
        "d": "Server planning for Solana validators."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-core-tor-onion-node.html",
        "t": "Bitcoin node over Tor",
        "d": "Reducing IP exposure for Bitcoin nodes with Tor."
      }
    ]
  },
  {
    "slug": "crypto-exchops-coinbase-advanced-trade-insufficient-fund",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Coinbase API",
    "question": "Why does Coinbase Advanced Trade reject an order with INSUFFICIENT_FUND?",
    "shortQ": "Coinbase Advanced Trade returns INSUFFICIENT_FUND when the account lacks enough available balance of the currency the order needs: quote currency for buys, base currency for sells. Funds may be locked in open orders, held in another portfolio or account, short after fees, or not yet settled. Fetch the balances endpoint for available funds, cancel open orders or reduce order size, and use the right size fields like base_size or quote_size for the order type.",
    "title": "Coinbase Advanced Trade INSUFFICIENT_FUND Error | AutoCat",
    "desc": "Coinbase Advanced Trade INSUFFICIENT_FUND means available balance is below what the order requires. Check balances, open order holds, fees, portfolio selection and order size fields.",
    "keywords": "Coinbase Advanced Trade INSUFFICIENT_FUND, Coinbase API insufficient fund, coinbase advanced trade order error, coinbase balances endpoint, coinbase order base_size quote_size",
    "lede": "Advanced Trade is Coinbase's API and platform for active traders. Before accepting an order it checks that the portfolio has sufficient available balance for the order side and type, including fees and any holds from open orders. If not, the API returns an INSUFFICIENT_FUND error. It is a balance and order-sizing issue rather than a market condition error.",
    "short": [
      {
        "b": "Available balance is too low.",
        "t": "The currency needed for the buy or sell is short after holds and fees."
      },
      {
        "b": "Check holds and portfolio.",
        "t": "Open orders lock funds; funds may be in another portfolio or account."
      },
      {
        "b": "Size orders correctly.",
        "t": "Use base_size or quote_size as required and leave room for fees and price movement."
      }
    ],
    "blocks": [
      {
        "h": "Where the required funds come from",
        "p": [
          "A limit or market buy needs quote currency such as USD or USDC; a sell needs the base asset. Market buys may use quote_size and sells base_size, while limit orders use base_size with limit_price. Funds in open orders are held and reduce available balance. Coinbase portfolios separate funds, and Advanced Trade orders draw from the chosen portfolio, so check the right portfolio ID."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Insufficient available balance",
              "Fetch balances and compare available with required amount"
            ],
            [
              "Funds held by open orders",
              "Cancel orders or reduce new order size"
            ],
            [
              "Wrong portfolio",
              "Use the portfolio that holds the funds"
            ],
            [
              "Fees push cost above balance",
              "Leave a fee buffer or use quote_size for max spend"
            ],
            [
              "Wrong side or pair",
              "Confirm product_id and whether buying or selling base"
            ],
            [
              "Pending deposits or transfers",
              "Wait for funds to become available"
            ]
          ]
        },
        "code": {
          "lines": [
            "// check available balance for the currency needed",
            "// GET /api/v3/brokerage/accounts?currency=USD  (see current Advanced Trade docs for exact endpoint)",
            "// compare available_balance with order cost plus fee estimate",
            "// for market buy, quote_size specifies the quote amount to spend"
          ]
        }
      },
      {
        "h": "Order size fields",
        "p": [
          "Advanced Trade order creation requires either base_size or quote_size depending on order configuration. Sending base_size when the API expects quote_size for a market buy can lead to rejection or unexpected sizing. Limit orders also require limit_price and time_in_force. If you want to spend all available quote, compute quote_size from available balance minus a fee margin rather than the full displayed balance."
        ]
      },
      {
        "h": "Handling in trading bots",
        "p": [
          "Fetch balances immediately before order placement, track open order holds locally and handle the error by refreshing state instead of retrying unchanged. If the error occurs right after funding, check that deposits cleared and that the funds are in the trading portfolio. Log the product ID, side, size field and portfolio ID with the error for fast debugging."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does INSUFFICIENT_FUND mean on Coinbase Advanced Trade?",
        "a": "The account does not have enough available balance of the currency required for the order after holds and fees."
      },
      {
        "q": "Why does Coinbase say insufficient fund when I have a balance?",
        "a": "Funds may be locked in open orders, in another portfolio, pending settlement or consumed by fees or price movement."
      },
      {
        "q": "How do I place a market buy using a specific dollar amount?",
        "a": "Use quote_size for the quote currency amount to spend and ensure your available quote balance covers it plus fees."
      },
      {
        "q": "Should I retry after INSUFFICIENT_FUND?",
        "a": "Not without changing something; refresh balances, reduce size or free funds from open orders, then retry."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-110007-110012-insufficient-balance.html",
        "t": "Bybit balance error codes",
        "d": "Comparable insufficient balance errors on Bybit."
      },
      {
        "h": "/qa/crypto-exchops-okx-51008-insufficient-balance.html",
        "t": "OKX 51008 insufficient balance",
        "d": "Balance errors on OKX Advanced trading."
      },
      {
        "h": "/qa/crypto-exchops-kraken-eorder-insufficient-funds.html",
        "t": "Kraken EOrder:Insufficient funds",
        "d": "Insufficient funds errors on Kraken for comparison."
      }
    ]
  }
];
