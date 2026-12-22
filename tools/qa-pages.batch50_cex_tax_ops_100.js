#!/usr/bin/env node
/* =====================================================================
   Batch 50 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000 for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch39/batch40.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-cex2-binance-withdraw-min-network",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "Why does Binance reject my withdrawal for being below the minimum or the wrong network?",
    "shortQ": "Binance sets a minimum withdrawal amount and a withdrawal fee per coin and per network, so the same coin can have different minimums/fees on ERC-20, BEP-20, Solana or other networks. A withdrawal below the minimum, or to an address for a network not selected, is rejected or lost. Before withdrawing, check the coin's withdrawal page for the network, the fee, the minimum and the memo/tag requirement; send a small test first for large amounts and verify the destination supports that network.",
    "title": "Binance Withdrawal Minimum: Per-Coin, Per-Network Limits and Fees | AutoCat",
    "desc": "Binance sets a minimum withdrawal amount and a withdrawal fee per coin and per network, so the same coin can have different minimums/fees on ERC-20, BEP-20, Solana or other networks.",
    "keywords": "crypto cex2 binance withdraw min, cex · binance & bybit, why does binance reject my withdrawal for being below the minimum or the wrong network",
    "lede": "Each network has its own fee (network fee + processing) and minimum; the exchange sends exactly the chosen network's token, which must match the receiving platform's supported network.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Binance sets a minimum withdrawal amount and a withdrawal fee per coin and per network, so the same coin can have different minimums/fees on ERC-20, BEP-20, Solana or other networks."
      },
      {
        "b": "Most common cause.",
        "t": "A withdrawal is sent on BEP-20 to an ERC-20-only address and is lost."
      },
      {
        "b": "The fix.",
        "t": "Match the network exactly on both sides."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Each network has its own fee (network fee + processing) and minimum; the exchange sends exactly the chosen network's token, which must match the receiving platform's supported network."
        ],
        "code": {
          "lines": [
            "// check before withdrawing",
            "network: ERC-20 vs BEP-20 vs Solana ...",
            "min withdrawal amount, withdrawal fee",
            "memo/tag required? (XRP/XLM/ATOM)",
            "// destination must support the chosen network"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A withdrawal is sent on BEP-20 to an ERC-20-only address and is lost.",
          "The amount is below the network's minimum and the request is rejected.",
          "The memo/tag is omitted for XRP and the deposit is not credited until manual review."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Match the network exactly on both sides.",
          "Check the minimum and fee for that coin/network.",
          "Send a small test transaction first; include the memo/tag when required."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Binance reject my withdrawal for being below the minimum or the wrong network?",
        "a": "Binance sets a minimum withdrawal amount and a withdrawal fee per coin and per network, so the same coin can have different minimums/fees on ERC-20, BEP-20, Solana or other networks. A withdrawal below the minimum, or to an address for a network not selected, is rejected or lost. Before withdrawing, check the coin's withdrawal page for the network, the fee, the minimum and the memo/tag requirement; send a small test first for large amounts and verify the destination supports that network."
      },
      {
        "q": "Why are the fees different across networks?",
        "a": "Each network's on-chain fee, congestion and exchange processing costs differ (e.g., ERC-20 gas vs Solana fees)."
      },
      {
        "q": "Can a wrong-network withdrawal be recovered?",
        "a": "Only if the receiving platform/exchange supports recovery; often it means lost funds, so double-check first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-110001-order-not-exist.html",
        "t": "Why does Bybit say 110001 order does not exist?",
        "d": "Bybit 110001 means the order could not be found or was too late to modify or cancel: it already filled, was canceled, expired or was never…"
      },
      {
        "h": "/qa/crypto-exchops-binance-2021-cancel-replace-failed.html",
        "t": "What do Binance -2021 and -2022 cancel-replace errors mean?",
        "d": "In Binance cancel-replace, -2021 means the new order would immediately trigger or execute (for example a stop price already crossed or a…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-binance-fee-bnb-discount-vip",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "How does Binance's BNB fee discount and VIP tier work?",
    "shortQ": "Binance spot trading fees are reduced by 25% when you choose to pay fees in BNB and hold enough BNB (discount rate set by Binance, can change). VIP tiers are based on 30-day trading volume plus BNB holdings, lowering maker/taker fees; higher VIP levels also get lower withdrawal fees or other perks. Futures fees depend on VIP tier and are separate from spot. Check your current tier and the BNB discount status in the fee page.",
    "title": "Binance Fees: BNB Discount, VIP Tiers and Maker/Taker | AutoCat",
    "desc": "Binance spot trading fees are reduced by 25% when you choose to pay fees in BNB and hold enough BNB (discount rate set by Binance, can change).",
    "keywords": "crypto cex2 binance fee bnb, cex · binance & bybit, how does binance's bnb fee discount and vip tier work",
    "lede": "Fee tiers use rolling 30-day volume and BNB balance; the BNB discount applies to spot fees when enabled and you have BNB.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Binance spot trading fees are reduced by 25% when you choose to pay fees in BNB and hold enough BNB (discount rate set by Binance, can change)."
      },
      {
        "b": "Most common cause.",
        "t": "BNB discount is assumed automatic; it requires enabling 'pay fees with BNB' and holding BNB."
      },
      {
        "b": "The fix.",
        "t": "Enable BNB fee payment and check your VIP tier."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Fee tiers use rolling 30-day volume and BNB balance; the BNB discount applies to spot fees when enabled and you have BNB."
        ],
        "code": {
          "lines": [
            "// spot fee",
            "base fee * (1 - bnbDiscount) if paying with BNB",
            "VIP tier: 30d volume + BNB holdings",
            "futures fees: separate VIP table",
            "// check fee page"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "BNB discount is assumed automatic; it requires enabling 'pay fees with BNB' and holding BNB.",
          "VIP tier is assumed based on lifetime volume; it's rolling 30-day.",
          "Futures fees are assumed the same as spot."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Enable BNB fee payment and check your VIP tier.",
          "Compare the BNB discount with the price risk of holding BNB.",
          "Check futures fee tier separately."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Binance's BNB fee discount and VIP tier work?",
        "a": "Binance spot trading fees are reduced by 25% when you choose to pay fees in BNB and hold enough BNB (discount rate set by Binance, can change). VIP tiers are based on 30-day trading volume plus BNB holdings, lowering maker/taker fees; higher VIP levels also get lower withdrawal fees or other perks. Futures fees depend on VIP tier and are separate from spot. Check your current tier and the BNB discount status in the fee page."
      },
      {
        "q": "Is the BNB discount permanent?",
        "a": "No; Binance can change the discount rate or terms, and it applies only to spot fees paid in BNB."
      },
      {
        "q": "Do VIP tiers expire?",
        "a": "Tiers update based on rolling 30-day volume; lower volume lowers your tier."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1013-filter-failure.html",
        "t": "What does Binance error -1013 INVALID_MESSAGE or a filter failure mean?",
        "d": "Binance -1013 with a filter failure message means your price, quantity or notional value violates the symbol's exchange filters. The…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-110001-order-not-exist.html",
        "t": "Why does Bybit say 110001 order does not exist?",
        "d": "Bybit 110001 means the order could not be found or was too late to modify or cancel: it already filled, was canceled, expired or was never…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-binance-cancel-replace-api",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "How do I cancel and replace an order with the Binance API?",
    "shortQ": "Binance's spot API has a cancelReplace endpoint (POST /api/v3/order/cancelReplace) that cancels an existing order and places a new one in one request, with a cancelReplaceMode (STOP_ON_FAILURE or ALLOW_FAILURE) and the original order's cancelOrderId/origClientOrderId. It also added an order amend feature to change price/quantity while keeping queue priority where allowed. For futures, use the order modification endpoint or cancel + new. It's useful for bots that continuously reprice quotes without a gap.",
    "title": "Binance cancelReplace: Amend or Replace an Order in One Request | AutoCat",
    "desc": "Binance's spot API has a cancelReplace endpoint (POST /api/v3/order/cancelReplace) that cancels an existing order and places a new one in one request, with a cancelReplaceMode (STOP_ON_FAILURE or…",
    "keywords": "crypto cex2 binance cancel replace, cex · binance & bybit, how do i cancel and replace an order with the binance api",
    "lede": "cancelReplace combines cancel and new order atomically from the API caller's perspective; the exchange handles the sequencing and returns both results.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Binance's spot API has a cancelReplace endpoint (POST /api/v3/order/cancelReplace) that cancels an existing order and places a new one in one request, with a cancelReplaceMode (STOP_ON_FAILURE or ALLOW_FAILURE) and the original order's cancelOrderId/origClientOrderId."
      },
      {
        "b": "Most common cause.",
        "t": "The cancelReplaceMode is set to STOP_ON_FAILURE and a cancel failure aborts the new order."
      },
      {
        "b": "The fix.",
        "t": "Use cancelReplace for repricing in one call."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "cancelReplace combines cancel and new order atomically from the API caller's perspective; the exchange handles the sequencing and returns both results."
        ],
        "code": {
          "lines": [
            "POST /api/v3/order/cancelReplace",
            "params: symbol, side, type, timeInForce, quantity, price,",
            "        cancelReplaceMode, cancelOrderId/origClientOrderId, newClientOrderId",
            "// result: cancelResult + newOrderResult"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The cancelReplaceMode is set to STOP_ON_FAILURE and a cancel failure aborts the new order.",
          "The original order's ID is wrong and both cancel and new fail.",
          "The new order has the same clientOrderId and is rejected as duplicate."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use cancelReplace for repricing in one call.",
          "Handle both cancelResult and newOrderResult in the response.",
          "Use a new clientOrderId for the replacement."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I cancel and replace an order with the Binance API?",
        "a": "Binance's spot API has a cancelReplace endpoint (POST /api/v3/order/cancelReplace) that cancels an existing order and places a new one in one request, with a cancelReplaceMode (STOP_ON_FAILURE or ALLOW_FAILURE) and the original order's cancelOrderId/origClientOrderId. It also added an order amend feature to change price/quantity while keeping queue priority where allowed. For futures, use the order modification endpoint or cancel + new. It's useful for bots that continuously reprice quotes without a gap."
      },
      {
        "q": "Does cancelReplace guarantee the new order fills?",
        "a": "No. The endpoint only places the replacement order; whether and at what price it fills is decided by the market."
      },
      {
        "q": "Is cancelReplace available on futures?",
        "a": "Futures has its own order modification/cancel endpoints; check the current API docs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-withdrawal-fee-vs-network-fee.html",
        "t": "Why is Binance's withdrawal fee different from the network fee?",
        "d": "An exchange withdrawal fee is a flat amount the venue sets per coin and network, not the live on-chain gas fee: it covers the network fee…"
      },
      {
        "h": "/qa/crypto-cex-binance-convert-small-balance-dust.html",
        "t": "How do I convert small leftover balances to BNB on Binance?",
        "d": "Binance's Convert Small Balance to BNB feature (dust conversion) sweeps leftover holdings below an exchange-set threshold into BNB in one…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-binance-listenkey-websocket-stream",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "How does Binance's listenKey user data stream work?",
    "shortQ": "Binance's user data stream (account updates, order updates, trades) requires a listenKey: create it with POST /api/v3/userDataStream, subscribe to the WebSocket stream using wss://stream.binance.com:9443/ws/<listenKey>, and keep it alive with PUT every 30 minutes (the key expires after 60 minutes of inactivity). When the connection drops or the key expires, create a new listenKey and resubscribe; the stream doesn't replay missed events, so reconcile balances/orders via REST after reconnecting.",
    "title": "Binance listenKey: User Data Stream and 60-Minute Keepalive | AutoCat",
    "desc": "Binance's user data stream (account updates, order updates, trades) requires a listenKey: create it with POST /api/v3/userDataStream, subscribe to the WebSocket stream using…",
    "keywords": "crypto cex2 binance listenkey websocket, cex · binance & bybit, how does binance's listenkey user data stream work",
    "lede": "The listenKey is an authentication token that binds the user's account events to a WebSocket session; it has a validity window requiring keepalive.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Binance's user data stream (account updates, order updates, trades) requires a listenKey: create it with POST /api/v3/userDataStream, subscribe to the WebSocket stream using wss://stream.binance.com:9443/ws/<listenKey>, and keep it alive with PUT every 30 minutes (the key expires after 60 minutes of inactivity)."
      },
      {
        "b": "Most common cause.",
        "t": "The listenKey expires after 60 minutes and events stop without keepalive."
      },
      {
        "b": "The fix.",
        "t": "Keepalive the listenKey every 30 minutes."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "The listenKey is an authentication token that binds the user's account events to a WebSocket session; it has a validity window requiring keepalive."
        ],
        "code": {
          "lines": [
            "POST /api/v3/userDataStream -> { listenKey }",
            "wss://stream.binance.com:9443/ws/<listenKey>",
            "PUT /api/v3/userDataStream (every 30 min) keepalive",
            "// on close/expiry -> create new listenKey & resync"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The listenKey expires after 60 minutes and events stop without keepalive.",
          "The bot assumes it received all events after reconnect (missed events are not replayed).",
          "The stream URL uses the REST path or wrong port."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keepalive the listenKey every 30 minutes.",
          "Reconcile open orders/balances via REST after reconnect.",
          "Run testnet to validate the stream logic."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Binance's listenKey user data stream work?",
        "a": "Binance's user data stream (account updates, order updates, trades) requires a listenKey: create it with POST /api/v3/userDataStream, subscribe to the WebSocket stream using wss://stream.binance.com:9443/ws/<listenKey>, and keep it alive with PUT every 30 minutes (the key expires after 60 minutes of inactivity). When the connection drops or the key expires, create a new listenKey and resubscribe; the stream doesn't replay missed events, so reconcile balances/orders via REST after reconnecting."
      },
      {
        "q": "Is listenKey the same as an API key?",
        "a": "No; listenKey is a temporary token for the user data stream, created using your API key authentication."
      },
      {
        "q": "Do account events include order fills?",
        "a": "Yes, executionReport/outboundAccountPosition events cover order updates and balance changes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-110017-reduce-only-zero.html",
        "t": "Why does Bybit reject a reduce-only order with 110017?",
        "d": "Bybit 110017 means the order quantity would be truncated to zero after applying the symbol's quantity step or minimum order size. It…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-10005-10010-permission-ip.html",
        "t": "Why does Bybit return 10005 or 10010 despite a valid API key?",
        "d": "Bybit 10005 means the API key permissions do not allow this endpoint, such as missing read, trade or transfer permission or wrong account…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-binance-orderbook-snapshot-diff-sync",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "How do I sync a local order book with Binance depth snapshot plus diff stream?",
    "shortQ": "Binance offers partial book depth streams and a diff depth stream. To maintain an accurate book: open the diff depth WebSocket stream first (buffering events), fetch the REST depth snapshot (GET /api/v3/depth) and note lastUpdateId, drop buffered events with u <= lastUpdateId, apply the first event where U <= lastUpdateId+1 <= u, then apply subsequent events sequentially (each event's U should equal the previous u+1). If a gap appears (pu/u mismatch), re-fetch the snapshot and rebuild—never apply out-of-order updates.",
    "title": "Binance Order Book: Snapshot Plus Diff Depth Stream | AutoCat",
    "desc": "Binance offers partial book depth streams and a diff depth stream. To maintain an accurate book: open the diff depth WebSocket stream first (buffering events), fetch the REST depth snapshot (GET…",
    "keywords": "crypto cex2 binance orderbook snapshot, cex · binance & bybit, how do i sync a local order book with binance depth snapshot plus diff stream",
    "lede": "The diff stream sends incremental updates; the snapshot anchors the state; sequence numbers (U first update id, u final update id, pu previous) let you detect gaps.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Binance offers partial book depth streams and a diff depth stream."
      },
      {
        "b": "Most common cause.",
        "t": "WS events are applied before the snapshot arrives and the book is corrupted."
      },
      {
        "b": "The fix.",
        "t": "Buffer WS events during the snapshot request."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The diff stream sends incremental updates; the snapshot anchors the state; sequence numbers (U first update id, u final update id, pu previous) let you detect gaps."
        ],
        "code": {
          "lines": [
            "1. open WS diff stream, buffer",
            "2. REST /api/v3/depth?limit=1000 -> lastUpdateId",
            "3. drop u <= lastUpdateId",
            "4. first event: U <= lastUpdateId+1 <= u",
            "5. each next: pu == prev u (futures) / sequential (spot)",
            "6. gap -> resnapshot"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "WS events are applied before the snapshot arrives and the book is corrupted.",
          "A gap isn't detected and the local book drifts from the exchange.",
          "The snapshot is fetched from a different data source/venue."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Buffer WS events during the snapshot request.",
          "Validate sequence numbers and rebuild on gaps.",
          "Do the same with the futures stream (pu field)."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I sync a local order book with Binance depth snapshot plus diff stream?",
        "a": "Binance offers partial book depth streams and a diff depth stream. To maintain an accurate book: open the diff depth WebSocket stream first (buffering events), fetch the REST depth snapshot (GET /api/v3/depth) and note lastUpdateId, drop buffered events with u <= lastUpdateId, apply the first event where U <= lastUpdateId+1 <= u, then apply subsequent events sequentially (each event's U should equal the previous u+1). If a gap appears (pu/u mismatch), re-fetch the snapshot and rebuild—never apply out-of-order updates."
      },
      {
        "q": "Does spot depth use 'pu' like futures?",
        "a": "The futures diff stream includes pu (previous u); spot streams are sequential by update id. Check the venue's docs."
      },
      {
        "q": "How often should I resnapshot?",
        "a": "On every gap/disconnect and periodically if you need high accuracy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-10002-time-window.html",
        "t": "Why does Bybit return 10002 request time exceeds recvWindow?",
        "d": "Bybit 10002 means the request timestamp is outside the server's accepted time window: your timestamp is too far from Bybit server time for…"
      },
      {
        "h": "/qa/crypto-binance-p2p-appeal-frozen-order.html",
        "t": "How do I appeal a Binance P2P order that is frozen or disputed?",
        "d": "A Binance P2P order freezes the seller's crypto in escrow while the buyer pays; if the parties disagree, either side opens an appeal and…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-binance-testnet-futures-api",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "How do I test my Binance bot on testnet before using mainnet?",
    "shortQ": "Binance runs separate testnets: spot testnet at testnet.binance.vision (API base testnet.binance.vision) and futures testnet at testnet.binancefuture.com. Register separately, generate testnet API keys, get test funds from the faucet (futures testnet gives test USDT), and point your bot to the testnet base URLs and WebSocket endpoints. Testnet has its own order books, liquidity and quirks (thin books, resets), so verify logic and error handling but not real execution quality.",
    "title": "Binance Testnet: Spot (binance.vision) and Futures Testnet Setup | AutoCat",
    "desc": "Binance runs separate testnets: spot testnet at testnet.binance.vision (API base testnet.binance.vision) and futures testnet at testnet.binancefuture.com.",
    "keywords": "crypto cex2 binance testnet futures, cex · binance & bybit, how do i test my binance bot on testnet before using mainnet",
    "lede": "Testnets replicate the API/engine with separate accounts and funds; keys and URLs are not shared with mainnet.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Binance runs separate testnets: spot testnet at testnet.binance.vision (API base testnet.binance.vision) and futures testnet at testnet.binancefuture.com."
      },
      {
        "b": "Most common cause.",
        "t": "Mainnet keys are used on the testnet URL and authentication fails."
      },
      {
        "b": "The fix.",
        "t": "Use testnet URLs with separate testnet API keys."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Testnets replicate the API/engine with separate accounts and funds; keys and URLs are not shared with mainnet."
        ],
        "code": {
          "lines": [
            "// spot testnet",
            "base: testnet.binance.vision",
            "// futures testnet",
            "base: testnet.binancefuture.com",
            "// separate API keys, faucet test USDT"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Mainnet keys are used on the testnet URL and authentication fails.",
          "The bot uses mainnet URLs after testing without switching config.",
          "Testnet liquidity is assumed to match mainnet (thin books, synthetic fills)."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use testnet URLs with separate testnet API keys.",
          "Test order placement, cancels, errors and reconnect logic.",
          "Switch config explicitly for production and re-test with small size."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I test my Binance bot on testnet before using mainnet?",
        "a": "Binance runs separate testnets: spot testnet at testnet.binance.vision (API base testnet.binance.vision) and futures testnet at testnet.binancefuture.com. Register separately, generate testnet API keys, get test funds from the faucet (futures testnet gives test USDT), and point your bot to the testnet base URLs and WebSocket endpoints. Testnet has its own order books, liquidity and quirks (thin books, resets), so verify logic and error handling but not real execution quality."
      },
      {
        "q": "Can I withdraw testnet funds?",
        "a": "Testnet funds have no value and cannot be withdrawn to mainnet."
      },
      {
        "q": "Is testnet data realistic?",
        "a": "Order book depth and fills differ; use mainnet with tiny size for execution-quality tests."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1121-invalid-symbol.html",
        "t": "Why does Binance return -1121 invalid symbol for a pair I can see?",
        "d": "The symbol is not valid on the endpoint or market you called. Spot, USD-M futures and COIN-M futures use different symbol formats: spot…"
      },
      {
        "h": "/qa/crypto-bybit-order-price-limit-exceeded.html",
        "t": "Why does Bybit say 'Order price is not within the price limit' or reject my limit order?",
        "d": "Bybit rejects a limit price that sits too far from the mark price, has the wrong tick size or breaks the instrument's quantity step, and…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-binance-subaccount-transfer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "How do I move funds between Binance master account and sub-accounts?",
    "shortQ": "Binance sub-accounts (virtual) are separate accounts under a master; you move funds with the Universal Transfer endpoints (POST /sapi/v1/asset/transfer), choosing the transfer type (MAIN_FUNDING/FUNDING_MAIN for master-main/funding, MAIN_UMFUTURE for futures, etc.) and the toEmail/fromEmail or sub-account ID. Transfers between master and sub-accounts are internal and generally free/instant; main↔funding users can use the 'Transfer' page. API keys per sub-account have their own permissions and rate limits.",
    "title": "Binance Sub-Account Transfer: Universal Transfer | AutoCat",
    "desc": "Binance sub-accounts (virtual) are separate accounts under a master; you move funds with the Universal Transfer endpoints (POST /sapi/v1/asset/transfer), choosing the transfer type…",
    "keywords": "crypto cex2 binance subaccount transfer, cex · binance & bybit, how do i move funds between binance master account and sub-accounts",
    "lede": "Sub-accounts have separate balances; universal transfer types define source/destination account types (spot, funding, futures) and can target sub-accounts by email or ID.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Binance sub-accounts (virtual) are separate accounts under a master; you move funds with the Universal Transfer endpoints (POST /sapi/v1/asset/transfer), choosing the transfer type (MAIN_FUNDING/FUNDING_MAIN for master-main/funding, MAIN_UMFUTURE for futures, etc.) and the toEmail/fromEmail or sub-account ID."
      },
      {
        "b": "Most common cause.",
        "t": "The transfer type doesn't match the account types (e.g., using MAIN_FUNDING for a futures transfer)."
      },
      {
        "b": "The fix.",
        "t": "Check the transfer type table in the API docs."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Sub-accounts have separate balances; universal transfer types define source/destination account types (spot, funding, futures) and can target sub-accounts by email or ID."
        ],
        "code": {
          "lines": [
            "POST /sapi/v1/asset/transfer",
            "type: MAIN_FUNDING | FUNDING_MAIN | MAIN_UMFUTURE | ...",
            "toEmail / fromEmail (sub-account) or toSymbol",
            "POST /sapi/v1/sub-account/transfer/subToSub for sub<->sub"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transfer type doesn't match the account types (e.g., using MAIN_FUNDING for a futures transfer).",
          "Sub-account email must be the exact registered email.",
          "Sub-account API key is used to transfer from master without permission."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the transfer type table in the API docs.",
          "Use the sub-account's email/ID as required.",
          "Manage API keys per sub-account with minimal permissions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I move funds between Binance master account and sub-accounts?",
        "a": "Binance sub-accounts (virtual) are separate accounts under a master; you move funds with the Universal Transfer endpoints (POST /sapi/v1/asset/transfer), choosing the transfer type (MAIN_FUNDING/FUNDING_MAIN for master-main/funding, MAIN_UMFUTURE for futures, etc.) and the toEmail/fromEmail or sub-account ID. Transfers between master and sub-accounts are internal and generally free/instant; main↔funding users can use the 'Transfer' page. API keys per sub-account have their own permissions and rate limits."
      },
      {
        "q": "Are master-sub transfers free?",
        "a": "Internal transfers between accounts are generally free and instant (no network fee)."
      },
      {
        "q": "Can a sub-account withdraw to outside?",
        "a": "Yes if enabled, with its own API/withdrawal settings; master can control permissions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-withdrawal-network-congestion.html",
        "t": "Why does Binance say network congestion and pause withdrawals?",
        "d": "Exchanges suspend a coin or network when the chain is busy, upgrading or short"
      },
      {
        "h": "/qa/crypto-exchops-binance-2021-cancel-replace-failed.html",
        "t": "What do Binance -2021 and -2022 cancel-replace errors mean?",
        "d": "In Binance cancel-replace, -2021 means the new order would immediately trigger or execute (for example a stop price already crossed or a…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-binance-position-mode-one-way-hedge",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "What is the difference between one-way and hedge position mode on Binance futures?",
    "shortQ": "In one-way mode, a symbol can have only one net position (long or short), and orders reduce/close or flip it. In hedge mode (dual-side), you can hold a long and a short position on the same symbol simultaneously, and every order must specify positionSide LONG or SHORT; reduce-only applies to that side. You switch position mode via the API/settings, which requires no open positions or orders on the affected symbols; bots built for one mode will fail with errors in the other.",
    "title": "Binance Futures Position Mode: One-Way vs Hedge (Dual-Side) | AutoCat",
    "desc": "In one-way mode, a symbol can have only one net position (long or short), and orders reduce/close or flip it.",
    "keywords": "crypto cex2 binance position mode, cex · binance & bybit, what is the difference between one-way and hedge position mode on binance futures",
    "lede": "Position mode determines whether orders net against a single position or open side-specific positions; the API order's positionSide field is required in hedge mode.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In one-way mode, a symbol can have only one net position (long or short), and orders reduce/close or flip it."
      },
      {
        "b": "Most common cause.",
        "t": "An order in hedge mode is sent without positionSide and is rejected."
      },
      {
        "b": "The fix.",
        "t": "Decide the position mode before building the bot and set positionSide accordingly."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Position mode determines whether orders net against a single position or open side-specific positions; the API order's positionSide field is required in hedge mode."
        ],
        "code": {
          "lines": [
            "// one-way: positionSide defaults BOTH, net position",
            "// hedge: positionSide LONG / SHORT required",
            "POST /fapi/v1/positionSide/dual  dualSidePosition=true",
            "// must have no positions/orders to switch"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An order in hedge mode is sent without positionSide and is rejected.",
          "A bot switches mode while positions are open and the switch fails.",
          "Reduce-only in hedge mode closes the wrong side."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Decide the position mode before building the bot and set positionSide accordingly.",
          "Flatten positions/orders before switching mode.",
          "Test both modes on testnet."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between one-way and hedge position mode on Binance futures?",
        "a": "In one-way mode, a symbol can have only one net position (long or short), and orders reduce/close or flip it. In hedge mode (dual-side), you can hold a long and a short position on the same symbol simultaneously, and every order must specify positionSide LONG or SHORT; reduce-only applies to that side. You switch position mode via the API/settings, which requires no open positions or orders on the affected symbols; bots built for one mode will fail with errors in the other."
      },
      {
        "q": "Can I hold long and short at the same time in one-way mode?",
        "a": "No. In one-way mode a new opposite order first reduces the net position and any excess flips it to the other side instead of opening a separate position."
      },
      {
        "q": "Does position mode affect margin?",
        "a": "Margin is calculated per account/mode rules; hedge mode tracks positions per side."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-110001-order-not-exist.html",
        "t": "Why does Bybit say 110001 order does not exist?",
        "d": "Bybit 110001 means the order could not be found or was too late to modify or cancel: it already filled, was canceled, expired or was never…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-binance-tpsl-stop-orders-query",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "How do Binance futures stop/TP orders work and how do I list them?",
    "shortQ": "On Binance USDⓈ-M futures, a stop-loss or take-profit is an order of type STOP_MARKET / TAKE_PROFIT_MARKET (or STOP/TAKE_PROFIT limit) with a stopPrice; set closePosition=true to close the whole position (reduce-only) or use quantity with reduceOnly. Trigger price type can be MARK_PRICE or CONTRACT_PRICE (last). Open conditional orders don't show in the regular openOrders list in some cases; query them with the openOrders endpoint / openOrder by symbol or with the algo/strategy endpoints depending on order type (e.g., TP/SL attached via strategy or separate order).",
    "title": "Binance Futures TP/SL: STOP_MARKET and closePosition | AutoCat",
    "desc": "On Binance USDⓈ-M futures, a stop-loss or take-profit is an order of type STOP_MARKET / TAKE_PROFIT_MARKET (or STOP/TAKE_PROFIT limit) with a stopPrice; set closePosition=true to close the whole…",
    "keywords": "crypto cex2 binance tpsl stop, cex · binance & bybit, how do binance futures stop/tp orders work and how do i list them",
    "lede": "Stop orders are conditional; the engine watches the trigger price type and submits the order when triggered; closePosition closes the entire position at trigger.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Binance USDⓈ-M futures, a stop-loss or take-profit is an order of type STOP_MARKET / TAKE_PROFIT_MARKET (or STOP/TAKE_PROFIT limit) with a stopPrice; set closePosition=true to close the whole position (reduce-only) or use quantity with reduceOnly."
      },
      {
        "b": "Most common cause.",
        "t": "A stop is placed with the wrong workingType and triggers on a wick of the last price."
      },
      {
        "b": "The fix.",
        "t": "Use MARK_PRICE for stops to avoid wick triggers."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Stop orders are conditional; the engine watches the trigger price type and submits the order when triggered; closePosition closes the entire position at trigger."
        ],
        "code": {
          "lines": [
            "POST /fapi/v1/order",
            "type: STOP_MARKET | TAKE_PROFIT_MARKET",
            "stopPrice, closePosition=true (or quantity + reduceOnly)",
            "workingType: MARK_PRICE | CONTRACT_PRICE",
            "GET /fapi/v1/openOrders?symbol=BTCUSDT"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A stop is placed with the wrong workingType and triggers on a wick of the last price.",
          "closePosition is used with quantity and the order is rejected.",
          "Conditional orders aren't listed in openOrders as expected (check order/algo endpoints)."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use MARK_PRICE for stops to avoid wick triggers.",
          "Use closePosition=true for whole-position TP/SL.",
          "Verify the order appears via the correct query endpoint."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Binance futures stop/TP orders work and how do I list them?",
        "a": "On Binance USDⓈ-M futures, a stop-loss or take-profit is an order of type STOP_MARKET / TAKE_PROFIT_MARKET (or STOP/TAKE_PROFIT limit) with a stopPrice; set closePosition=true to close the whole position (reduce-only) or use quantity with reduceOnly. Trigger price type can be MARK_PRICE or CONTRACT_PRICE (last). Open conditional orders don't show in the regular openOrders list in some cases; query them with the openOrders endpoint / openOrder by symbol or with the algo/strategy endpoints depending on order type (e.g., TP/SL attached via strategy or separate order)."
      },
      {
        "q": "What is the difference between MARK_PRICE and CONTRACT_PRICE?",
        "a": "MARK_PRICE uses the mark price (robust index-based), CONTRACT_PRICE uses the last traded price."
      },
      {
        "q": "Can I attach TP/SL to an entry order?",
        "a": "Some UIs/APIs support attaching TP/SL when placing the entry; via API you can place them after or as separate orders."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-api-key-inactive-deleted.html",
        "t": "Why did my Binance API key stop working or disappear?",
        "d": "Binance.com no longer strips trading permission just for a 90-day pause — that 2021 rule ended on 24 October 2023 — so a key that stops…"
      },
      {
        "h": "/qa/crypto-bybit-2fa-lost-reset.html",
        "t": "How do I reset Bybit 2FA if I lost my authenticator or phone?",
        "d": "Bybit resets 2FA only through its official identity-verification recovery flow and freezes withdrawals during the review"
      }
    ]
  },
  {
    "slug": "crypto-cex2-binance-bracket-oco-order",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "How do I place an OCO or bracket order on Binance?",
    "shortQ": "An OCO (one-cancels-the-other) order places two orders on the same side, e.g., a limit take-profit above the market and a stop-limit below it, linked so when one fills or triggers, the other is cancelled. Binance supports OCO on spot (POST /api/v3/orderList/oco) for sell orders mainly. On USDⓈ-M futures there isn't a native OCO; instead you place separate TP/SL closePosition orders (both reduce-only), or use a bracket order feature in the UI/strategy, and cancel the other manually if needed.",
    "title": "Binance OCO: One-Cancels-the-Other for Take Profit and Stop Loss | AutoCat",
    "desc": "An OCO (one-cancels-the-other) order places two orders on the same side, e.g., a limit take-profit above the market and a stop-limit below it, linked so when one fills or triggers, the other is…",
    "keywords": "crypto cex2 binance bracket oco, cex · binance & bybit, how do i place an oco or bracket order on binance",
    "lede": "OCO is an order-list type in the spot engine that links two orders and cancels the sibling when one executes; futures TP/SL rely on reduce-only orders.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An OCO (one-cancels-the-other) order places two orders on the same side, e.g., a limit take-profit above the market and a stop-limit below it, linked so when one fills or triggers, the other is cancelled."
      },
      {
        "b": "Most common cause.",
        "t": "OCO is assumed available on futures; it's a spot feature."
      },
      {
        "b": "The fix.",
        "t": "Use OCO for spot sells; for futures place reduce-only TP/SL orders."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "OCO is an order-list type in the spot engine that links two orders and cancels the sibling when one executes; futures TP/SL rely on reduce-only orders."
        ],
        "code": {
          "lines": [
            "POST /api/v3/orderList/oco",
            "symbol, side=SELL, quantity",
            "aboveType=LIMIT_MAKER, abovePrice",
            "belowType=STOP_LOSS_LIMIT, belowStopPrice, belowPrice",
            "// futures: separate TP/SL closePosition orders"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "OCO is assumed available on futures; it's a spot feature.",
          "The stop-limit's limit price is set too far and doesn't fill in a crash.",
          "The quantity doesn't match the position and the OCO is rejected."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use OCO for spot sells; for futures place reduce-only TP/SL orders.",
          "Set stop-limit prices with a buffer.",
          "Test on small size/testnet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I place an OCO or bracket order on Binance?",
        "a": "An OCO (one-cancels-the-other) order places two orders on the same side, e.g., a limit take-profit above the market and a stop-limit below it, linked so when one fills or triggers, the other is cancelled. Binance supports OCO on spot (POST /api/v3/orderList/oco) for sell orders mainly. On USDⓈ-M futures there isn't a native OCO; instead you place separate TP/SL closePosition orders (both reduce-only), or use a bracket order feature in the UI/strategy, and cancel the other manually if needed."
      },
      {
        "q": "Does the take-profit need to be LIMIT_MAKER?",
        "a": "Binance OCO requires aboveType LIMIT_MAKER for the take-profit leg in spot OCO."
      },
      {
        "q": "What happens if the stop triggers?",
        "a": "The stop-limit order becomes active and the take-profit leg is cancelled."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-10005-10010-permission-ip.html",
        "t": "Why does Bybit return 10005 or 10010 despite a valid API key?",
        "d": "Bybit 10005 means the API key permissions do not allow this endpoint, such as missing read, trade or transfer permission or wrong account…"
      },
      {
        "h": "/qa/crypto-bybit-unified-trading-margin-liq.html",
        "t": "How does liquidation work in a Bybit Unified Trading Account, and why is my margin ratio near 100%?",
        "d": "A Bybit Unified Trading Account shares one equity pool across spot, derivatives and options; liquidation starts when the account's margin…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-binance-kyc-address-proof",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "When does Binance ask for proof of address and what documents work?",
    "shortQ": "Binance may request a proof of address (PoA) when your KYC level is upgraded, your account triggers compliance checks, or you apply for higher withdrawal limits/fiat. Acceptable documents are usually a bank statement, utility bill (electricity, water, internet), government-issued letter or tax document issued within the last 3 months showing your name and address; screenshots and mobile bills may be rejected. The document must match your registered name/address; use official PDFs from the issuer and avoid editing.",
    "title": "Binance Proof of Address: Bank Statement, Utility Bill, KYC Level | AutoCat",
    "desc": "Binance may request a proof of address (PoA) when your KYC level is upgraded, your account triggers compliance checks, or you apply for higher withdrawal limits/fiat.",
    "keywords": "crypto cex2 binance kyc address, cex · binance & bybit, when does binance ask for proof of address and what documents work",
    "lede": "Proof of address verifies your residential address to meet KYC/AML obligations; the exchange checks the issuer, date, name and address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Binance may request a proof of address (PoA) when your KYC level is upgraded, your account triggers compliance checks, or you apply for higher withdrawal limits/fiat."
      },
      {
        "b": "Most common cause.",
        "t": "A mobile screenshot of a bill is rejected as not an original document."
      },
      {
        "b": "The fix.",
        "t": "Download the official PDF statement from your bank/utility."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Proof of address verifies your residential address to meet KYC/AML obligations; the exchange checks the issuer, date, name and address."
        ],
        "code": {
          "lines": [
            "// accepted examples",
            "bank statement (official PDF, <=3 months)",
            "utility bill (power/gas/water/internet)",
            "government/tax letter",
            "// must show name + address; matches KYC"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A mobile screenshot of a bill is rejected as not an original document.",
          "The address on the document differs from the registered address, causing rejection.",
          "The document is older than 3 months."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Download the official PDF statement from your bank/utility.",
          "Ensure the name and address match your account.",
          "Submit full pages (not cropped) with the document date visible."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does Binance ask for proof of address and what documents work?",
        "a": "Binance may request a proof of address (PoA) when your KYC level is upgraded, your account triggers compliance checks, or you apply for higher withdrawal limits/fiat. Acceptable documents are usually a bank statement, utility bill (electricity, water, internet), government-issued letter or tax document issued within the last 3 months showing your name and address; screenshots and mobile bills may be rejected. The document must match your registered name/address; use official PDFs from the issuer and avoid editing."
      },
      {
        "q": "Can I use a PO box?",
        "a": "Usually not. A residential address is required for proof of address; a PO box or virtual office address is generally rejected."
      },
      {
        "q": "What if my name is in Hangul differently?",
        "a": "The name must match your ID/registered name; a romanization difference may need explanation/phonetic ID."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-withdrawal-network-congestion.html",
        "t": "Why does Binance say network congestion and pause withdrawals?",
        "d": "Exchanges suspend a coin or network when the chain is busy, upgrading or short"
      },
      {
        "h": "/qa/crypto-bybit-unified-trading-margin-liq.html",
        "t": "How does liquidation work in a Bybit Unified Trading Account, and why is my margin ratio near 100%?",
        "d": "A Bybit Unified Trading Account shares one equity pool across spot, derivatives and options; liquidation starts when the account's margin…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-binance-deposit-memo-erc20-no-tag",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "Do ERC-20 deposits need a memo/tag on Binance?",
    "shortQ": "Memo/tag is required for chains/coins that use a shared deposit address (XRP destination tag, XLM memo, ATOM memo, HBAR, TON comment, etc.). ERC-20 and BEP-20 tokens credit by the token contract and the deposit address is unique to you, so no memo is needed (Binance doesn't ask for one for ERC-20). For coins that need a memo, omitting it leaves the deposit uncredited until Binance's manual recovery (which may cost a fee); sending the wrong memo can credit another user's account.",
    "title": "Deposit Memo/Tag: Which Coins Need It and ERC-20 Rule | AutoCat",
    "desc": "Memo/tag is required for chains/coins that use a shared deposit address (XRP destination tag, XLM memo, ATOM memo, HBAR, TON comment, etc.).",
    "keywords": "crypto cex2 binance deposit memo, cex · binance & bybit, do erc-20 deposits need a memo/tag on binance",
    "lede": "Exchanges assign one deposit address per user per chain; coins with memo/tag systems share addresses and the memo routes the credit to the right account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Memo/tag is required for chains/coins that use a shared deposit address (XRP destination tag, XLM memo, ATOM memo, HBAR, TON comment, etc.)."
      },
      {
        "b": "Most common cause.",
        "t": "A memo is added to an ERC-20 deposit and it is ignored/misrouted."
      },
      {
        "b": "The fix.",
        "t": "Check the deposit page's memo/tag requirement."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Exchanges assign one deposit address per user per chain; coins with memo/tag systems share addresses and the memo routes the credit to the right account."
        ],
        "code": {
          "lines": [
            "// memo/tag required (examples)",
            "XRP: destination tag",
            "XLM/ATOM/HBAR: memo",
            "TON: comment",
            "// ERC-20/BEP-20: no memo; unique address"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A memo is added to an ERC-20 deposit and it is ignored/misrouted.",
          "XRP is sent without the tag and the deposit is not automatically credited.",
          "A exchange deposit address is reused across networks."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the deposit page's memo/tag requirement.",
          "Copy the memo/tag exactly; don't add spaces.",
          "Send a small test for new coins/networks."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do ERC-20 deposits need a memo/tag on Binance?",
        "a": "Memo/tag is required for chains/coins that use a shared deposit address (XRP destination tag, XLM memo, ATOM memo, HBAR, TON comment, etc.). ERC-20 and BEP-20 tokens credit by the token contract and the deposit address is unique to you, so no memo is needed (Binance doesn't ask for one for ERC-20). For coins that need a memo, omitting it leaves the deposit uncredited until Binance's manual recovery (which may cost a fee); sending the wrong memo can credit another user's account."
      },
      {
        "q": "What happens if I send XRP without a tag?",
        "a": "The exchange must manually locate and credit it, possibly after a fee; contact support with the tx hash."
      },
      {
        "q": "Can I use a memo field for ERC-20 to label my deposit?",
        "a": "No. ERC-20 tokens have no memo field; the exchange credits the deposit based on your unique deposit address and the token contract."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bybit-copy-trading-slippage.html",
        "t": "Why does Bybit copy trading fill at a worse price or show slippage?",
        "d": "A follower's order is placed after the master's and sized differently, so it fills at the next available price and can differ from the…"
      },
      {
        "h": "/qa/crypto-exchops-binance-1111-bad-precision.html",
        "t": "How do I fix Binance -1111 BAD_PRECISION on price or quantity?",
        "d": "Binance -1111 BAD_PRECISION means the price or quantity has more decimal places than the symbol allows, or does not align with tickSize or…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-bybit-2fa-google-lost",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "What do I do if I lose my Bybit Google Authenticator?",
    "shortQ": "If you lose access to your Bybit Google Authenticator (2FA), use the login/security page's '2FA reset/lost' flow: Bybit asks for account credentials and identity verification (KYC, email/phone verification, sometimes video), and after reset there may be a temporary withdrawal/security hold (e.g., 24-48 hours) to protect the account. If you have backup codes, use one; otherwise contact official support through the app/site only (never Telegram). Once reset, re-enroll 2FA and store backup codes offline.",
    "title": "Bybit 2FA Lost: Recovery and Withdrawal Hold | AutoCat",
    "desc": "If you lose access to your Bybit Google Authenticator (2FA), use the login/security page's '2FA reset/lost' flow: Bybit asks for account credentials and identity verification (KYC, email/phone…",
    "keywords": "crypto cex2 bybit 2fa google, cex · binance & bybit, what do i do if i lose my bybit google authenticator",
    "lede": "2FA is a second factor required for logins/withdrawals; resetting it requires proving identity to prevent attackers from disabling it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If you lose access to your Bybit Google Authenticator (2FA), use the login/security page's '2FA reset/lost' flow: Bybit asks for account credentials and identity verification (KYC, email/phone verification, sometimes video), and after reset there may be a temporary withdrawal/security hold (e.g., 24-48 hours) to protect the account."
      },
      {
        "b": "Most common cause.",
        "t": "A 'support agent' on Telegram offers to reset 2FA — scam."
      },
      {
        "b": "The fix.",
        "t": "Use backup codes and save them offline."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "2FA is a second factor required for logins/withdrawals; resetting it requires proving identity to prevent attackers from disabling it."
        ],
        "code": {
          "lines": [
            "// steps",
            "app/site -> Security -> 2FA -> Reset / Lost",
            "KYC verification + email/phone",
            "temporary withdrawal hold after reset",
            "// official support only"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A 'support agent' on Telegram offers to reset 2FA — scam.",
          "The user has no backup codes and loses access temporarily.",
          "2FA is re-enabled on the same compromised phone without securing it."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use backup codes and save them offline.",
          "Reset via official app/site with KYC verification.",
          "After reset, change password, review devices and API keys."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do I do if I lose my Bybit Google Authenticator?",
        "a": "If you lose access to your Bybit Google Authenticator (2FA), use the login/security page's '2FA reset/lost' flow: Bybit asks for account credentials and identity verification (KYC, email/phone verification, sometimes video), and after reset there may be a temporary withdrawal/security hold (e.g., 24-48 hours) to protect the account. If you have backup codes, use one; otherwise contact official support through the app/site only (never Telegram). Once reset, re-enroll 2FA and store backup codes offline."
      },
      {
        "q": "How long is the withdrawal hold after a 2FA reset?",
        "a": "Bybit typically imposes a temporary hold (hours to days) to protect against account takeover; check the notice."
      },
      {
        "q": "Can 2FA be linked to multiple devices?",
        "a": "You can add a backup authenticator or use backup codes; plan before losing the device."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-10006-10018-rate-limit.html",
        "t": "What is the difference between Bybit rate limit codes 10006 and 10018?",
        "d": "Bybit 10006 is an IP-based rate limit: too many visits from your IP address in the interval. Bybit 10018 is an account or UID-based rate…"
      },
      {
        "h": "/qa/crypto-cex-binance-api-2015-invalid-apikey-ip.html",
        "t": "What does Binance error -2015 'Invalid API-key, IP, or permissions for action' mean?",
        "d": "Binance returns -2015 on a signed endpoint when the request comes from an IP that is not on the API key's whitelist, when the key has been…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-bybit-unified-trading-account",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "How does Bybit's Unified Trading Account (UTA) work and should I upgrade?",
    "shortQ": "Bybit's Unified Trading Account (UTA) consolidates spot, derivatives, options and USDC/USDT balances into one account where assets are shared as collateral across products (with haircuts), so profits in one product offset losses in another and margin is computed on the whole portfolio. Users can upgrade from the classic account via the app; upgrades are usually one-way for a while, and risk/liquidation uses portfolio margin. Check whether your existing bots/API and strategies behave the same after upgrading.",
    "title": "Bybit Unified Trading Account: Collateral Sharing and Margin | AutoCat",
    "desc": "Bybit's Unified Trading Account (UTA) consolidates spot, derivatives, options and USDC/USDT balances into one account where assets are shared as collateral across products (with haircuts), so profits…",
    "keywords": "crypto cex2 bybit unified trading, cex · binance & bybit, how does bybit's unified trading account (uta) work and should i upgrade",
    "lede": "UTA computes margin in USD across all products with collateral haircuts; it changes how balances and PnL are tracked compared to separate accounts.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bybit's Unified Trading Account (UTA) consolidates spot, derivatives, options and USDC/USDT balances into one account where assets are shared as collateral across products (with haircuts), so profits in one product offset losses in another and margin is computed on the whole portfolio."
      },
      {
        "b": "Most common cause.",
        "t": "The upgrade is assumed reversible freely; check Bybit's current policy."
      },
      {
        "b": "The fix.",
        "t": "Review Bybit's UTA docs and current upgrade terms."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "UTA computes margin in USD across all products with collateral haircuts; it changes how balances and PnL are tracked compared to separate accounts."
        ],
        "code": {
          "lines": [
            "// UTA",
            "spot + perps + options in one margin account",
            "shared collateral, portfolio margin",
            "upgrade: account settings (check irreversibility)",
            "// API: unified endpoints"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The upgrade is assumed reversible freely; check Bybit's current policy.",
          "Bots using classic endpoints break or behave differently.",
          "Collateral haircuts/risk limits change the effective leverage."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Review Bybit's UTA docs and current upgrade terms.",
          "Test with small size after upgrading.",
          "Check your API endpoints/version compatibility."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Bybit's Unified Trading Account (UTA) work and should I upgrade?",
        "a": "Bybit's Unified Trading Account (UTA) consolidates spot, derivatives, options and USDC/USDT balances into one account where assets are shared as collateral across products (with haircuts), so profits in one product offset losses in another and margin is computed on the whole portfolio. Users can upgrade from the classic account via the app; upgrades are usually one-way for a while, and risk/liquidation uses portfolio margin. Check whether your existing bots/API and strategies behave the same after upgrading."
      },
      {
        "q": "Does UTA mean free cross-product margin?",
        "a": "Assets are shared with haircuts/risk limits; not all assets count equally as collateral."
      },
      {
        "q": "Can I downgrade?",
        "a": "Bybit's downgrade rules vary; check the current terms before upgrading."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1015-too-many-orders.html",
        "t": "What triggers Binance -1015 TOO_MANY_ORDERS and how long is the block?",
        "d": "Binance -1015 TOO_MANY_ORDERS fires when your account sends more new orders than allowed in a short interval, or exceeds daily order…"
      },
      {
        "h": "/qa/crypto-exchops-binance-1121-invalid-symbol.html",
        "t": "Why does Binance return -1121 invalid symbol for a pair I can see?",
        "d": "The symbol is not valid on the endpoint or market you called. Spot, USD-M futures and COIN-M futures use different symbol formats: spot…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-bybit-kyc-liveness-failed",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "Why did Bybit's KYC liveness check fail and how do I pass it?",
    "shortQ": "Bybit's KYC liveness/video check compares your face with your ID document; failures happen with poor lighting, glare on glasses, hats/masks, low camera quality, the document blurred/damaged, or a face that differs from the ID photo. Try a brightly and evenly lit room, remove glasses/hat, hold the ID flat and close, use a modern phone with a good front camera, and follow the prompts (blink/turn head). If it still fails, contact official support or try the web upload after a few hours (attempt limits may apply).",
    "title": "Bybit KYC Liveness Fail: Lighting, Glare and Retry Tips | AutoCat",
    "desc": "Bybit's KYC liveness/video check compares your face with your ID document; failures happen with poor lighting, glare on glasses, hats/masks, low camera quality, the document blurred/damaged, or a…",
    "keywords": "crypto cex2 bybit kyc liveness, cex · binance & bybit, why did bybit's kyc liveness check fail and how do i pass it",
    "lede": "Liveness detects photos/screens/masks and matches biometrics with the ID photo; quality and consistency matter more than the user's effort.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bybit's KYC liveness/video check compares your face with your ID document; failures happen with poor lighting, glare on glasses, hats/masks, low camera quality, the document blurred/damaged, or a face that differs from the ID photo."
      },
      {
        "b": "Most common cause.",
        "t": "Repeated retries after the attempt limit get the account locked for a period."
      },
      {
        "b": "The fix.",
        "t": "Use a good phone camera in bright, even light."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Liveness detects photos/screens/masks and matches biometrics with the ID photo; quality and consistency matter more than the user's effort."
        ],
        "code": {
          "lines": [
            "// tips",
            "bright even light, no backlight/glare",
            "remove glasses/hat; plain background",
            "ID flat, all corners visible, no glare",
            "follow prompts; retry later if attempts limited"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Repeated retries after the attempt limit get the account locked for a period.",
          "A photo of a screen (monitor) is detected and fails.",
          "The ID document is expired or damaged."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a good phone camera in bright, even light.",
          "Match the appearance/name on the ID.",
          "Contact Bybit support if attempts run out."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did Bybit's KYC liveness check fail and how do I pass it?",
        "a": "Bybit's KYC liveness/video check compares your face with your ID document; failures happen with poor lighting, glare on glasses, hats/masks, low camera quality, the document blurred/damaged, or a face that differs from the ID photo. Try a brightly and evenly lit room, remove glasses/hat, hold the ID flat and close, use a modern phone with a good front camera, and follow the prompts (blink/turn head). If it still fails, contact official support or try the web upload after a few hours (attempt limits may apply)."
      },
      {
        "q": "Are KYC photos safe?",
        "a": "They are processed for identity verification; share only through the official app/site."
      },
      {
        "q": "Does a name change require re-KYC?",
        "a": "Yes; legal name changes need updated ID documents and re-verification."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-10005-10010-permission-ip.html",
        "t": "Why does Bybit return 10005 or 10010 despite a valid API key?",
        "d": "Bybit 10005 means the API key permissions do not allow this endpoint, such as missing read, trade or transfer permission or wrong account…"
      },
      {
        "h": "/qa/crypto-exchops-binance-1015-too-many-orders.html",
        "t": "What triggers Binance -1015 TOO_MANY_ORDERS and how long is the block?",
        "d": "Binance -1015 TOO_MANY_ORDERS fires when your account sends more new orders than allowed in a short interval, or exceeds daily order…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-bybit-copy-trading-lead-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "How do Bybit copy trading fees and profit sharing work for lead traders?",
    "shortQ": "On Bybit's Copy Trading, followers pick a lead trader and copy their trades proportionally; the lead trader earns a profit share (a percentage of the follower's profits, set by the lead within Bybit's limits) and both sides pay normal trading fees. Followers can set copy amounts, stop-loss and leverage limits; there may be a minimum copying amount and a cooldown for withdrawals. Past performance of lead traders doesn't guarantee future results, and copy trading PnL is realized in the follower's account with their own risk settings.",
    "title": "Bybit Copy Trading: Lead Trader Profit Share and Follower Fees | AutoCat",
    "desc": "On Bybit's Copy Trading, followers pick a lead trader and copy their trades proportionally; the lead trader earns a profit share (a percentage of the follower's profits, set by the lead within…",
    "keywords": "crypto cex2 bybit copy trading, cex · binance & bybit, how do bybit copy trading fees and profit sharing work for lead traders",
    "lede": "Copy trading mirrors a lead trader's orders into follower accounts proportionally; the platform calculates profit share from profitable closed trades and settles it periodically.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Bybit's Copy Trading, followers pick a lead trader and copy their trades proportionally; the lead trader earns a profit share (a percentage of the follower's profits, set by the lead within Bybit's limits) and both sides pay normal trading fees."
      },
      {
        "b": "Most common cause.",
        "t": "Copy trading is assumed to assure profits or copy exactly the same positions."
      },
      {
        "b": "The fix.",
        "t": "Check the lead's history, drawdown and strategy."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Copy trading mirrors a lead trader's orders into follower accounts proportionally; the platform calculates profit share from profitable closed trades and settles it periodically."
        ],
        "code": {
          "lines": [
            "follower: choose lead, copy amount, risk settings",
            "lead: profit share % (within platform limits)",
            "fees: normal trading fees on both sides",
            "// profit share settled from profitable trades"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Copy trading is assumed to assure profits or copy exactly the same positions.",
          "Leverage/risk settings of the follower are ignored (size differs).",
          "Lead's profit share is not accounted for in expected returns."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the lead's history, drawdown and strategy.",
          "Set copy amount and stop-loss limits.",
          "Include profit share and fees in expected returns."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Bybit copy trading fees and profit sharing work for lead traders?",
        "a": "On Bybit's Copy Trading, followers pick a lead trader and copy their trades proportionally; the lead trader earns a profit share (a percentage of the follower's profits, set by the lead within Bybit's limits) and both sides pay normal trading fees. Followers can set copy amounts, stop-loss and leverage limits; there may be a minimum copying amount and a cooldown for withdrawals. Past performance of lead traders doesn't guarantee future results, and copy trading PnL is realized in the follower's account with their own risk settings."
      },
      {
        "q": "Can I stop copying anytime?",
        "a": "Yes, turn off copy trading/close copied positions; check withdrawal/cooldown rules."
      },
      {
        "q": "Does the lead trade with my money directly?",
        "a": "No; orders are mirrored into your account under your risk settings."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bybit-2fa-lost-reset.html",
        "t": "How do I reset Bybit 2FA if I lost my authenticator or phone?",
        "d": "Bybit resets 2FA only through its official identity-verification recovery flow and freezes withdrawals during the review"
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-bybit-spot-oco-order",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "How do I place a spot OCO order on Bybit?",
    "shortQ": "Bybit's spot trading supports OCO (one-cancels-the-other) orders: a limit (or limit-maker) take-profit above the market and a stop-loss (stop-limit or stop-market depending on the venue) below, linked so filling one cancels the other. In the API this is the spot OCO order endpoint (POST /v5/order/create with an OCO type/order category or the separate OCO endpoint depending on API version); check the current v5 API docs for the exact parameter names. OCO is a spot feature; derivatives use separate TP/SL positions.",
    "title": "Bybit Spot OCO: Take Profit and Stop Loss in One Order | AutoCat",
    "desc": "Bybit's spot trading supports OCO (one-cancels-the-other) orders: a limit (or limit-maker) take-profit above the market and a stop-loss (stop-limit or stop-market depending on the venue) below,…",
    "keywords": "crypto cex2 bybit spot oco, cex · binance & bybit, how do i place a spot oco order on bybit",
    "lede": "OCO links two spot orders; the engine cancels the sibling when one executes. Parameter names and available types are venue-version specific.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bybit's spot trading supports OCO (one-cancels-the-other) orders: a limit (or limit-maker) take-profit above the market and a stop-loss (stop-limit or stop-market depending on the venue) below, linked so filling one cancels the other."
      },
      {
        "b": "Most common cause.",
        "t": "OCO parameters are copied from Binance's API and don't match Bybit's v5 schema."
      },
      {
        "b": "The fix.",
        "t": "Follow Bybit's v5 API docs for spot OCO."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "OCO links two spot orders; the engine cancels the sibling when one executes. Parameter names and available types are venue-version specific."
        ],
        "code": {
          "lines": [
            "// Bybit spot OCO (v5 API)",
            "category: spot",
            "limitPrice + stopLoss/takeProfit fields per API version",
            "// check: order types & OCO endpoint in v5 docs"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "OCO parameters are copied from Binance's API and don't match Bybit's v5 schema.",
          "The stop leg is a stop-market on a venue/API version that requires stop-limit parameters.",
          "The quantity is not in base coin as required."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Follow Bybit's v5 API docs for spot OCO.",
          "Test with a small order on testnet.",
          "Verify both legs appear and are linked."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I place a spot OCO order on Bybit?",
        "a": "Bybit's spot trading supports OCO (one-cancels-the-other) orders: a limit (or limit-maker) take-profit above the market and a stop-loss (stop-limit or stop-market depending on the venue) below, linked so filling one cancels the other. In the API this is the spot OCO order endpoint (POST /v5/order/create with an OCO type/order category or the separate OCO endpoint depending on API version); check the current v5 API docs for the exact parameter names. OCO is a spot feature; derivatives use separate TP/SL positions."
      },
      {
        "q": "Does Bybit support OCO on futures?",
        "a": "Derivatives use TP/SL/conditional orders attached to the position rather than a spot-style OCO."
      },
      {
        "q": "What happens if neither leg triggers?",
        "a": "The take-profit limit rests until filled, trigger, or cancel."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-convert-small-balance-dust.html",
        "t": "How do I convert small leftover balances to BNB on Binance?",
        "d": "Binance's Convert Small Balance to BNB feature (dust conversion) sweeps leftover holdings below an exchange-set threshold into BNB in one…"
      },
      {
        "h": "/qa/crypto-bybit-2fa-lost-reset.html",
        "t": "How do I reset Bybit 2FA if I lost my authenticator or phone?",
        "d": "Bybit resets 2FA only through its official identity-verification recovery flow and freezes withdrawals during the review"
      }
    ]
  },
  {
    "slug": "crypto-cex2-okx-trading-password-set",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "What is OKX's trading password and when do I need it?",
    "shortQ": "OKX has a separate trading password (Fund password) required for sensitive operations like withdrawals, P2P transfers and some account changes, distinct from the login password and 2FA. Set it in Security; it's used in addition to 2FA/email/SMS checks. If you forget it, reset via identity verification with a temporary withdrawal freeze; the trading password is also used for API operations that require it (some endpoints) and must not be shared. Use a unique password and store it in a password manager.",
    "title": "OKX Trading Password: Withdrawals, P2P and Security Settings | AutoCat",
    "desc": "OKX has a separate trading password (Fund password) required for sensitive operations like withdrawals, P2P transfers and some account changes, distinct from the login password and 2FA.",
    "keywords": "crypto cex2 okx trading password, cex · binance & bybit, what is okx's trading password and when do i need it",
    "lede": "The trading password is an extra knowledge factor checked by the exchange for high-risk operations, independent of the login session and 2FA.",
    "short": [
      {
        "b": "The short answer.",
        "t": "OKX has a separate trading password (Fund password) required for sensitive operations like withdrawals, P2P transfers and some account changes, distinct from the login password and 2FA."
      },
      {
        "b": "Most common cause.",
        "t": "The trading password is confused with the login password/2FA code."
      },
      {
        "b": "The fix.",
        "t": "Use a unique trading password in a password manager."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The trading password is an extra knowledge factor checked by the exchange for high-risk operations, independent of the login session and 2FA."
        ],
        "code": {
          "lines": [
            "// Security -> Trading password",
            "required: withdrawal, P2P transfer, some settings",
            "reset: identity verification + temporary hold",
            "// distinct from login password and 2FA"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The trading password is confused with the login password/2FA code.",
          "It is shared with 'support' — scam.",
          "It is the same as the login password and leaked together."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a unique trading password in a password manager.",
          "Enable 2FA and withdrawal whitelist as well.",
          "Never share it; reset via official flow if lost."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is OKX's trading password and when do I need it?",
        "a": "OKX has a separate trading password (Fund password) required for sensitive operations like withdrawals, P2P transfers and some account changes, distinct from the login password and 2FA. Set it in Security; it's used in addition to 2FA/email/SMS checks. If you forget it, reset via identity verification with a temporary withdrawal freeze; the trading password is also used for API operations that require it (some endpoints) and must not be shared. Use a unique password and store it in a password manager."
      },
      {
        "q": "Does OKX's trading password replace 2FA?",
        "a": "No; it's an additional factor for sensitive actions, alongside 2FA/email verification."
      },
      {
        "q": "What if I forget it?",
        "a": "Reset through identity verification in the app/site; expect a temporary withdrawal hold."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-10002-time-window.html",
        "t": "Why does Bybit return 10002 request time exceeds recvWindow?",
        "d": "Bybit 10002 means the request timestamp is outside the server's accepted time window: your timestamp is too far from Bybit server time for…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-10006-10018-rate-limit.html",
        "t": "What is the difference between Bybit rate limit codes 10006 and 10018?",
        "d": "Bybit 10006 is an IP-based rate limit: too many visits from your IP address in the interval. Bybit 10018 is an account or UID-based rate…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-okx-account-mode-multi-currency",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "What are OKX's account modes (spot, single-currency margin, multi-currency margin, portfolio margin)?",
    "shortQ": "OKX offers account modes: Spot mode (no margin/borrowing, simple), Single-currency margin (one coin as margin for derivatives), Multi-currency margin (multiple currencies as collateral with haircuts), and Portfolio margin (cross-product offsetting for sophisticated accounts). The mode affects which products you can trade, how margin is calculated and liquidation rules; switching requires no open positions/orders/borrowed funds and is restricted in some directions. Choose the simplest mode that covers your trading and upgrade only when needed.",
    "title": "OKX Account Modes: Spot vs Margin vs Portfolio Margin | AutoCat",
    "desc": "OKX offers account modes: Spot mode (no margin/borrowing, simple), Single-currency margin (one coin as margin for derivatives), Multi-currency margin (multiple currencies as collateral with…",
    "keywords": "crypto cex2 okx account mode, cex · binance & bybit, what are okx's account modes (spot, single-currency margin, multi-currency margin, portfolio margin)",
    "lede": "Account mode configures the risk/margin engine: spot mode is cash-only, margin modes enable derivatives and borrowing with collateral rules.",
    "short": [
      {
        "b": "The short answer.",
        "t": "OKX offers account modes: Spot mode (no margin/borrowing, simple), Single-currency margin (one coin as margin for derivatives), Multi-currency margin (multiple currencies as collateral with haircuts), and Portfolio margin (cross-product offsetting for sophisticated accounts)."
      },
      {
        "b": "Most common cause.",
        "t": "The mode is switched with open positions and the switch fails."
      },
      {
        "b": "The fix.",
        "t": "Pick the mode matching your products; start with spot/single-currency."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Account mode configures the risk/margin engine: spot mode is cash-only, margin modes enable derivatives and borrowing with collateral rules."
        ],
        "code": {
          "lines": [
            "// OKX modes",
            "Spot mode",
            "Single-currency margin",
            "Multi-currency margin",
            "Portfolio margin",
            "// switch: no positions/orders; check restrictions"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The mode is switched with open positions and the switch fails.",
          "Portfolio margin is assumed free of risk limits.",
          "The API error 'account mode unsupported' appears because the endpoint requires another mode."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pick the mode matching your products; start with spot/single-currency.",
          "Flatten positions before switching.",
          "Check OKX docs for mode-specific API parameters."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are OKX's account modes (spot, single-currency margin, multi-currency margin, portfolio margin)?",
        "a": "OKX offers account modes: Spot mode (no margin/borrowing, simple), Single-currency margin (one coin as margin for derivatives), Multi-currency margin (multiple currencies as collateral with haircuts), and Portfolio margin (cross-product offsetting for sophisticated accounts). The mode affects which products you can trade, how margin is calculated and liquidation rules; switching requires no open positions/orders/borrowed funds and is restricted in some directions. Choose the simplest mode that covers your trading and upgrade only when needed."
      },
      {
        "q": "Can I switch from multi-currency back to spot?",
        "a": "Some transitions require closing positions and are restricted; check current OKX rules."
      },
      {
        "q": "Does portfolio margin reduce collateral requirements?",
        "a": "It applies cross-product netting/offsetting, lowering margin for hedged portfolios but with model/risk complexity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1003-too-many-requests.html",
        "t": "Why does Binance return -1003 TOO_MANY_REQUESTS and how is weight counted?",
        "d": "Binance -1003 means your IP or account exceeded the request weight or rate limit for the interval. Each endpoint has a weight listed in the…"
      },
      {
        "h": "/qa/crypto-bybit-copy-trading-slippage.html",
        "t": "Why does Bybit copy trading fill at a worse price or show slippage?",
        "d": "A follower's order is placed after the master's and sized differently, so it fills at the next available price and can differ from the…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-okx-withdrawal-email-verification",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Binance & Bybit",
    "question": "Why does OKX ask for email verification on every withdrawal?",
    "shortQ": "OKX adds verification steps on withdrawals depending on the amount and risk: a 2FA code, email/SMS confirmation link or code, and for new addresses a whitelist waiting period. These are anti-theft controls; if you're getting repeated verification requests you didn't initiate, change your password, check devices/API keys and enable withdrawal address whitelisting. The email link expires quickly, so use it soon; if the email isn't arriving, check spam and your email account security.",
    "title": "OKX Withdrawal Verification: Email Codes, 2FA and Whitelist | AutoCat",
    "desc": "OKX adds verification steps on withdrawals depending on the amount and risk: a 2FA code, email/SMS confirmation link or code, and for new addresses a whitelist waiting period.",
    "keywords": "crypto cex2 okx withdrawal email, cex · binance & bybit, why does okx ask for email verification on every withdrawal",
    "lede": "Multi-factor confirmation on withdrawals ensures that a stolen login/session alone can't move funds.",
    "short": [
      {
        "b": "The short answer.",
        "t": "OKX adds verification steps on withdrawals depending on the amount and risk: a 2FA code, email/SMS confirmation link or code, and for new addresses a whitelist waiting period."
      },
      {
        "b": "Most common cause.",
        "t": "The verification link is clicked from a suspicious/unexpected email (phishing)."
      },
      {
        "b": "The fix.",
        "t": "Confirm only withdrawals you initiated; never click unexpected links."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Multi-factor confirmation on withdrawals ensures that a stolen login/session alone can't move funds."
        ],
        "code": {
          "lines": [
            "// OKX withdrawal checks",
            "2FA code + email code/link",
            "new address -> whitelist (with delay)",
            "// unexpected requests -> secure account"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The verification link is clicked from a suspicious/unexpected email (phishing).",
          "The email account is compromised and the attacker confirms withdrawals.",
          "Whitelist delay is ignored and the withdrawal is blocked."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Confirm only withdrawals you initiated; never click unexpected links.",
          "Secure the email account with 2FA.",
          "Enable address whitelisting and check devices."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does OKX ask for email verification on every withdrawal?",
        "a": "OKX adds verification steps on withdrawals depending on the amount and risk: a 2FA code, email/SMS confirmation link or code, and for new addresses a whitelist waiting period. These are anti-theft controls; if you're getting repeated verification requests you didn't initiate, change your password, check devices/API keys and enable withdrawal address whitelisting. The email link expires quickly, so use it soon; if the email isn't arriving, check spam and your email account security."
      },
      {
        "q": "Can I disable email verification?",
        "a": "Generally no; it's a mandatory security control for withdrawals (or only adjustable within limits)."
      },
      {
        "q": "How long is the new-address whitelist wait?",
        "a": "OKX imposes a waiting period (often 24 hours) for newly added addresses; check the current policy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-2021-cancel-replace-failed.html",
        "t": "What do Binance -2021 and -2022 cancel-replace errors mean?",
        "d": "In Binance cancel-replace, -2021 means the new order would immediately trigger or execute (for example a stop price already crossed or a…"
      },
      {
        "h": "/qa/crypto-cex-binance-api-2015-invalid-apikey-ip.html",
        "t": "What does Binance error -2015 'Invalid API-key, IP, or permissions for action' mean?",
        "d": "Binance returns -2015 on a signed endpoint when the request comes from an IP that is not on the API key's whitelist, when the key has been…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-coinbase-advanced-trade-vs-simple",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "What is the difference between Coinbase Simple Trade and Advanced Trade?",
    "shortQ": "Coinbase Simple Trade is a one-click buy/sell screen with a spread built into the quoted price (fees may be bundled) — convenient but often costlier and with fewer order options. Advanced Trade (formerly Coinbase Pro) is an order-book exchange: limit/market orders, limit order types, maker/taker fee tiers based on 30-day volume, and lower fees at higher tiers. For any size beyond small casual buys, Advanced Trade with limit orders usually yields a better price; both use the same Coinbase account and balances.",
    "title": "Coinbase Advanced Trade vs Simple: Fees, Orders and Spread | AutoCat",
    "desc": "Coinbase Simple Trade is a one-click buy/sell screen with a spread built into the quoted price (fees may be bundled) — convenient but often costlier and with fewer order options.",
    "keywords": "crypto cex2 coinbase advanced trade, cex · okx & korean exchanges, what is the difference between coinbase simple trade and advanced trade",
    "lede": "Simple Trade is a retail conversion product priced with a spread; Advanced Trade matches orders on an order book with explicit maker/taker fees.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Coinbase Simple Trade is a one-click buy/sell screen with a spread built into the quoted price (fees may be bundled) — convenient but often costlier and with fewer order options."
      },
      {
        "b": "Most common cause.",
        "t": "Simple Trade is assumed to have the same fee as Advanced Trade."
      },
      {
        "b": "The fix.",
        "t": "Use Advanced Trade for larger trades and limit orders."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Simple Trade is a retail conversion product priced with a spread; Advanced Trade matches orders on an order book with explicit maker/taker fees."
        ],
        "code": {
          "lines": [
            "Simple: instant convert, spread embedded",
            "Advanced: limit/market, order book, maker/taker tiers",
            "// same account; compare total cost before trading"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Simple Trade is assumed to have the same fee as Advanced Trade.",
          "A market order on Advanced Trade is assumed cheaper than a limit order; spread/slippage apply.",
          "Fee tiers are assumed to be based on lifetime volume."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use Advanced Trade for larger trades and limit orders.",
          "Compare the quoted price on both screens.",
          "Check your 30-day volume fee tier."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between Coinbase Simple Trade and Advanced Trade?",
        "a": "Coinbase Simple Trade is a one-click buy/sell screen with a spread built into the quoted price (fees may be bundled) — convenient but often costlier and with fewer order options. Advanced Trade (formerly Coinbase Pro) is an order-book exchange: limit/market orders, limit order types, maker/taker fee tiers based on 30-day volume, and lower fees at higher tiers. For any size beyond small casual buys, Advanced Trade with limit orders usually yields a better price; both use the same Coinbase account and balances."
      },
      {
        "q": "Are balances shared between Simple and Advanced?",
        "a": "Yes. Simple Trade and Advanced Trade are two interfaces to the same Coinbase account, so your balances are shared between them."
      },
      {
        "q": "Which is cheaper for small buys?",
        "a": "Compare the total cost: Simple's spread vs Advanced's fees + spread; for tiny amounts Simple may be simpler."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      },
      {
        "h": "/qa/crypto-okx-withdrawal-suspended-maintenance.html",
        "t": "Why is my OKX withdrawal suspended for maintenance or network congestion?",
        "d": "OKX disables withdrawals for a chain while its wallet or a node is being maintained, and no customer action speeds it up"
      }
    ]
  },
  {
    "slug": "crypto-cex2-coinbase-earn-staking-opt-in",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How does Coinbase staking (Earn) work and how do I opt out?",
    "shortQ": "Coinbase lets you stake supported assets (ETH, SOL, etc.) from your account: you opt in, Coinbase stakes on your behalf and pays rewards net of its commission (a percentage of rewards, e.g., 25% for some assets), with rewards accruing in your account. Staked assets are locked from trading and unstaking takes the network's unbonding period (e.g., days for ETH/SOL), during which they're not tradable. You can opt out/unstake per asset; check the current commission and unbonding terms in the app.",
    "title": "Coinbase Staking: Opt-In, Commission and Unstaking Period | AutoCat",
    "desc": "Coinbase lets you stake supported assets (ETH, SOL, etc.) from your account: you opt in, Coinbase stakes on your behalf and pays rewards net of its commission (a percentage of rewards, e.g., 25% for…",
    "keywords": "crypto cex2 coinbase earn staking, cex · okx & korean exchanges, how does coinbase staking (earn) work and how do i opt out",
    "lede": "Staking delegates your assets to validators; the exchange/operator takes a commission and the network imposes an unbonding period before withdrawal.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Coinbase lets you stake supported assets (ETH, SOL, etc.) from your account: you opt in, Coinbase stakes on your behalf and pays rewards net of its commission (a percentage of rewards, e.g., 25% for some assets), with rewards accruing in your account."
      },
      {
        "b": "Most common cause.",
        "t": "Staked ETH is assumed liquid on Coinbase; it's locked during unbonding."
      },
      {
        "b": "The fix.",
        "t": "Check the commission and net APY before staking."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Staking delegates your assets to validators; the exchange/operator takes a commission and the network imposes an unbonding period before withdrawal."
        ],
        "code": {
          "lines": [
            "// Coinbase: Earn -> stake asset -> opt in",
            "rewards = staking yield - commission",
            "unstake: unbonding period (days)",
            "// not all assets support staking in all regions"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Staked ETH is assumed liquid on Coinbase; it's locked during unbonding.",
          "The commission is ignored and the displayed APY is assumed net (check whether it's gross/net).",
          "Staking rewards are assumed guaranteed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the commission and net APY before staking.",
          "Plan for the unbonding period.",
          "Keep some assets unstaked for liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Coinbase staking (Earn) work and how do I opt out?",
        "a": "Coinbase lets you stake supported assets (ETH, SOL, etc.) from your account: you opt in, Coinbase stakes on your behalf and pays rewards net of its commission (a percentage of rewards, e.g., 25% for some assets), with rewards accruing in your account. Staked assets are locked from trading and unstaking takes the network's unbonding period (e.g., days for ETH/SOL), during which they're not tradable. You can opt out/unstake per asset; check the current commission and unbonding terms in the app."
      },
      {
        "q": "Is Coinbase staking the same as holding LST tokens?",
        "a": "No; Coinbase stakes on your behalf and credits rewards in your account, without giving you a transferable LST."
      },
      {
        "q": "Can staking rewards drop?",
        "a": "Yes. Staking rewards depend on network yields, validator performance and commission, so the APY changes over time."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card in…"
      },
      {
        "h": "/qa/crypto-exchops-upbit-jwt-hs256-authorization.html",
        "t": "How do I build the Upbit JWT Authorization header correctly?",
        "d": "Upbit private endpoints use Authorization: Bearer followed by a JWT signed with HS256 using your secret key. The payload contains…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-coinbase-withdrawal-address-book",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How does Coinbase's address book / trusted address whitelist work?",
    "shortQ": "Coinbase lets you save withdrawal addresses to an address book and, for extra security, enable whitelisting so withdrawals can only go to saved addresses; newly added addresses often have a waiting period (e.g., 24-48 hours) before they can be used. If your account is compromised, the whitelist + delay give you time to react (and attackers can't withdraw to new addresses immediately). Enable it and keep your saved addresses accurate; removing/adding addresses requires confirmation.",
    "title": "Coinbase Address Book: Whitelisted Withdrawal Addresses and Delay | AutoCat",
    "desc": "Coinbase lets you save withdrawal addresses to an address book and, for extra security, enable whitelisting so withdrawals can only go to saved addresses; newly added addresses often have a waiting…",
    "keywords": "crypto cex2 coinbase withdrawal address, cex · okx & korean exchanges, how does coinbase's address book / trusted address whitelist work",
    "lede": "Whitelisting restricts destinations to a saved list and adds a time delay for new addresses, mitigating account-takeover withdrawals.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Coinbase lets you save withdrawal addresses to an address book and, for extra security, enable whitelisting so withdrawals can only go to saved addresses; newly added addresses often have a waiting period (e.g., 24-48 hours) before they can be used."
      },
      {
        "b": "Most common cause.",
        "t": "A new address is used immediately and the withdrawal is blocked by the wait."
      },
      {
        "b": "The fix.",
        "t": "Enable address whitelisting and add your addresses in advance."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Whitelisting restricts destinations to a saved list and adds a time delay for new addresses, mitigating account-takeover withdrawals."
        ],
        "code": {
          "lines": [
            "// Coinbase -> Settings -> Security -> Address book / whitelist",
            "add address -> wait period (e.g., 24-48h)",
            "withdrawals only to saved addresses",
            "// confirmations via 2FA/email"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A new address is used immediately and the withdrawal is blocked by the wait.",
          "An attacker with account access adds their address and waits out the delay.",
          "The whitelist is disabled to 'speed things up'."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Enable address whitelisting and add your addresses in advance.",
          "Use 2FA/hardware key and monitor account emails.",
          "Verify addresses carefully when adding."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Coinbase's address book / trusted address whitelist work?",
        "a": "Coinbase lets you save withdrawal addresses to an address book and, for extra security, enable whitelisting so withdrawals can only go to saved addresses; newly added addresses often have a waiting period (e.g., 24-48 hours) before they can be used. If your account is compromised, the whitelist + delay give you time to react (and attackers can't withdraw to new addresses immediately). Enable it and keep your saved addresses accurate; removing/adding addresses requires confirmation."
      },
      {
        "q": "Does whitelisting prevent all withdrawals by an attacker?",
        "a": "No, but it restricts them to your saved addresses and adds a delay for new ones."
      },
      {
        "q": "How long is the hold?",
        "a": "Coinbase's new-address hold varies (commonly 24-48 hours); check the current policy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-okx-funding-vs-trading-account-transfer.html",
        "t": "Why can't I trade or withdraw my balance on OKX — funding vs trading account?",
        "d": "OKX splits a balance between a Funding account and a Trading account: deposits arrive in Funding, spot and futures orders use the Trading…"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-coinbase-recurring-buy-schedule",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How do recurring buys work on Coinbase and what do they cost?",
    "shortQ": "Coinbase lets you schedule recurring buys (daily/weekly/biweekly/monthly) of an asset from a linked payment method (bank transfer, card, or your cash balance); each buy executes at the scheduled time at the then-current price plus the applicable fee/spread (card fees are higher than bank transfers). You can edit or cancel the schedule in the app; each purchase is a separate taxable acquisition with its own cost basis/timestamp. DCA smooths entry price but doesn't assure a profit.",
    "title": "Coinbase Recurring Buys: DCA Schedule, Fees and Cancellation | AutoCat",
    "desc": "Coinbase lets you schedule recurring buys (daily/weekly/biweekly/monthly) of an asset from a linked payment method (bank transfer, card, or your cash balance); each buy executes at the scheduled time…",
    "keywords": "crypto cex2 coinbase recurring buy, cex · okx & korean exchanges, how do recurring buys work on coinbase and what do they cost",
    "lede": "Recurring buys are automatic market/convert orders at the scheduled time; fees depend on the payment method and product (Simple vs Advanced).",
    "short": [
      {
        "b": "The short answer.",
        "t": "Coinbase lets you schedule recurring buys (daily/weekly/biweekly/monthly) of an asset from a linked payment method (bank transfer, card, or your cash balance); each buy executes at the scheduled time at the then-current price plus the applicable fee/spread (card fees are higher than bank transfers)."
      },
      {
        "b": "Most common cause.",
        "t": "Card-funded recurring buys are assumed low-fee; card fees are higher."
      },
      {
        "b": "The fix.",
        "t": "Use bank transfer/ACH for lower fees where available."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Recurring buys are automatic market/convert orders at the scheduled time; fees depend on the payment method and product (Simple vs Advanced)."
        ],
        "code": {
          "lines": [
            "Coinbase -> Buy -> Recurring",
            "frequency, amount, payment method",
            "// fees: bank (ACH) cheaper than card",
            "// each buy: separate lot for cost basis"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Card-funded recurring buys are assumed low-fee; card fees are higher.",
          "The schedule is forgotten and continues after you no longer want it.",
          "A failed payment is assumed to retry indefinitely without fees."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use bank transfer/ACH for lower fees where available.",
          "Track each recurring buy as a separate tax lot.",
          "Cancel or edit the schedule when your plan changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do recurring buys work on Coinbase and what do they cost?",
        "a": "Coinbase lets you schedule recurring buys (daily/weekly/biweekly/monthly) of an asset from a linked payment method (bank transfer, card, or your cash balance); each buy executes at the scheduled time at the then-current price plus the applicable fee/spread (card fees are higher than bank transfers). You can edit or cancel the schedule in the app; each purchase is a separate taxable acquisition with its own cost basis/timestamp. DCA smooths entry price but doesn't assure a profit."
      },
      {
        "q": "Does DCA guarantee a better price?",
        "a": "No; it averages your entry over time and reduces timing risk but can underperform lump-sum in rising markets."
      },
      {
        "q": "Are recurring buys taxed on each purchase?",
        "a": "The purchase itself isn't a taxable event, but it sets a new cost basis lot for future sales."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card in…"
      },
      {
        "h": "/qa/crypto-exchops-bithumb-api-jwt-v2-migrate.html",
        "t": "How do I migrate to Bithumb's new API v2 authentication?",
        "d": "Bithumb's newer API moves to JWT-based authentication and updated endpoint paths, replacing the legacy API key plus signature headers.…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-coinbase-tax-csv-export",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How do I export my Coinbase transaction history for taxes?",
    "shortQ": "Coinbase provides tax documents (1099-MISC/1099-DA in the US for reportable transactions) and a transaction history CSV (Settings/Reports or Documents) covering buys, sells, sends, receives, rewards and staking. Exchange CSVs often lack cost basis for transfers/airdrops or have gaps, so import them into tax software and reconcile wallet-to-wallet transfers (not taxable) and fees. Export early; Coinbase may charge/limit older reports and some historical data (pre-2013) may be missing.",
    "title": "Coinbase Tax Export: CSV, 1099 Forms and Cost Basis Gaps | AutoCat",
    "desc": "Coinbase provides tax documents (1099-MISC/1099-DA in the US for reportable transactions) and a transaction history CSV (Settings/Reports or Documents) covering buys, sells, sends, receives, rewards…",
    "keywords": "crypto cex2 coinbase tax csv, cex · okx & korean exchanges, how do i export my coinbase transaction history for taxes",
    "lede": "Exchanges report gross proceeds (and in the US starting 2025, 1099-DA basis for covered lots); full cost basis across wallets requires reconciling all sources.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Coinbase provides tax documents (1099-MISC/1099-DA in the US for reportable transactions) and a transaction history CSV (Settings/Reports or Documents) covering buys, sells, sends, receives, rewards and staking."
      },
      {
        "b": "Most common cause.",
        "t": "The exchange CSV is assumed complete cost basis for all transactions."
      },
      {
        "b": "The fix.",
        "t": "Export all years' CSVs and documents."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Exchanges report gross proceeds (and in the US starting 2025, 1099-DA basis for covered lots); full cost basis across wallets requires reconciling all sources."
        ],
        "code": {
          "lines": [
            "// Coinbase: Reports / Tax documents",
            "transaction CSV: buys, sells, sends, rewards",
            "1099-DA/1099-MISC for reportable items",
            "// reconcile transfers & missing basis in tax software"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The exchange CSV is assumed complete cost basis for all transactions.",
          "Transfers between own wallets are treated as taxable sales.",
          "Staking/rewards missing from the CSV are not reported."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Export all years' CSVs and documents.",
          "Reconcile transfers as non-taxable moves.",
          "Import into tax software and review missing basis."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I export my Coinbase transaction history for taxes?",
        "a": "Coinbase provides tax documents (1099-MISC/1099-DA in the US for reportable transactions) and a transaction history CSV (Settings/Reports or Documents) covering buys, sells, sends, receives, rewards and staking. Exchange CSVs often lack cost basis for transfers/airdrops or have gaps, so import them into tax software and reconcile wallet-to-wallet transfers (not taxable) and fees. Export early; Coinbase may charge/limit older reports and some historical data (pre-2013) may be missing."
      },
      {
        "q": "Does Coinbase report to the IRS?",
        "a": "In the US, exchanges file 1099 forms (1099-DA for digital assets) for reportable transactions; in Korea, exchanges report overseas holdings/trading data."
      },
      {
        "q": "Is sending crypto to my own wallet taxable?",
        "a": "No; transferring between wallets you own is not a disposition, but track the cost basis for later sales."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-gateio-startup-kyc-restricted.html",
        "t": "Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?",
        "d": "Gate.io ties Startup participation and fiat or crypto withdrawal limits to identity verification level and region; an unverified, pending…"
      },
      {
        "h": "/qa/crypto-exchops-okx-50113-invalid-signature.html",
        "t": "Why does OKX return 50113 invalid signature?",
        "d": "OKX 50113 means the OK-ACCESS-SIGN HMAC signature does not match what OKX computes. The prehash string is timestamp + method + requestPath…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-coinbase-case-review-wait",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "Why is my Coinbase account under review and how long does it take?",
    "shortQ": "Coinbase puts accounts under review for compliance/security reasons: large or unusual deposits/withdrawals, source-of-funds checks, KYC info mismatch, login from a new country/device, sanctions screening or a chargeback. Review time varies from days to weeks; the account may be restricted (no trading/withdrawals) until resolved. Respond to Coinbase's official requests (from the app/site, not emails/Telegram) with documents (ID, address, source of funds, trade explanation) and keep records; don't send funds into a restricted account.",
    "title": "Coinbase Account Review: Causes, Documents and Timelines | AutoCat",
    "desc": "Coinbase puts accounts under review for compliance/security reasons: large or unusual deposits/withdrawals, source-of-funds checks, KYC info mismatch, login from a new country/device, sanctions…",
    "keywords": "crypto cex2 coinbase case review, cex · okx & korean exchanges, why is my coinbase account under review and how long does it take",
    "lede": "Compliance reviews are triggered by risk signals and require documentation; the exchange holds funds while verifying under its AML/KYC obligations.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Coinbase puts accounts under review for compliance/security reasons: large or unusual deposits/withdrawals, source-of-funds checks, KYC info mismatch, login from a new country/device, sanctions screening or a chargeback."
      },
      {
        "b": "Most common cause.",
        "t": "A 'Coinbase support' Telegram agent asks for a fee or seed — scam."
      },
      {
        "b": "The fix.",
        "t": "Reply through the official app/support ticket with requested documents."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Compliance reviews are triggered by risk signals and require documentation; the exchange holds funds while verifying under its AML/KYC obligations."
        ],
        "code": {
          "lines": [
            "// common causes",
            "unusual deposits/withdrawals, new country login",
            "KYC/source of funds, sanctions match, chargeback",
            "// provide: ID, PoA, source of funds docs",
            "// official support only"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A 'Coinbase support' Telegram agent asks for a fee or seed — scam.",
          "The user sends more deposits during review.",
          "The user ignores the document request and the review is closed/restricted."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Reply through the official app/support ticket with requested documents.",
          "Document deposit sources (exchange statements, bank records).",
          "Don't deposit more until resolved; keep evidence."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Coinbase account under review and how long does it take?",
        "a": "Coinbase puts accounts under review for compliance/security reasons: large or unusual deposits/withdrawals, source-of-funds checks, KYC info mismatch, login from a new country/device, sanctions screening or a chargeback. Review time varies from days to weeks; the account may be restricted (no trading/withdrawals) until resolved. Respond to Coinbase's official requests (from the app/site, not emails/Telegram) with documents (ID, address, source of funds, trade explanation) and keep records; don't send funds into a restricted account."
      },
      {
        "q": "Can I withdraw while under review?",
        "a": "Usually withdrawals/trading are restricted until the review completes; check the account notice."
      },
      {
        "q": "How long does a review take?",
        "a": "Varies from a few days to several weeks depending on the issue and document completeness."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-okx-withdrawal-suspended-maintenance.html",
        "t": "Why is my OKX withdrawal suspended for maintenance or network congestion?",
        "d": "OKX disables withdrawals for a chain while its wallet or a node is being maintained, and no customer action speeds it up"
      },
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
      }
    ]
  },
  {
    "slug": "crypto-cex2-coinbase-deposit-pending-eth",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "Why is my ETH deposit to Coinbase still pending?",
    "shortQ": "ETH deposits to Coinbase usually credit after enough confirmations (Coinbase requires multiple confirmations, e.g., ~12 for ETH) and once the transaction is included in a block; pending status can also mean the transaction is still in the mempool (low gas), the network is congested, or the deposit was sent on a different network (e.g., an L2 or a wrapped ETH contract) that Coinbase doesn't credit automatically. Check the tx on Etherscan, the confirmations count, and whether the deposit address was for Ethereum mainnet ETH.",
    "title": "Coinbase ETH Deposit Pending: Confirmations and Network Choice | AutoCat",
    "desc": "ETH deposits to Coinbase usually credit after enough confirmations (Coinbase requires multiple confirmations, e.g., ~12 for ETH) and once the transaction is included in a block; pending status can…",
    "keywords": "crypto cex2 coinbase deposit pending, cex · okx & korean exchanges, why is my eth deposit to coinbase still pending",
    "lede": "Exchanges credit deposits after their confirmation threshold; sending on an unsupported network or to the wrong asset type requires manual recovery.",
    "short": [
      {
        "b": "The short answer.",
        "t": "ETH deposits to Coinbase usually credit after enough confirmations (Coinbase requires multiple confirmations, e.g., ~12 for ETH) and once the transaction is included in a block; pending status can also mean the transaction is still in the mempool (low gas), the network is congested, or the deposit was sent on a different network (e.g., an L2 or a wrapped ETH contract) that Coinbase doesn't credit automatically."
      },
      {
        "b": "Most common cause.",
        "t": "The transaction is confirmed but on another chain (Arbitrum/Base) and Coinbase doesn't credit it automatically."
      },
      {
        "b": "The fix.",
        "t": "Check the tx status and confirmations on the explorer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Exchanges credit deposits after their confirmation threshold; sending on an unsupported network or to the wrong asset type requires manual recovery."
        ],
        "code": {
          "lines": [
            "// check",
            "tx hash on etherscan.io -> confirmations",
            "Coinbase deposit address network: Ethereum (ERC-20/ETH)",
            "// if sent to the wrong network -> support with tx hash"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transaction is confirmed but on another chain (Arbitrum/Base) and Coinbase doesn't credit it automatically.",
          "Contract interaction/wrapped ETH instead of a plain ETH transfer.",
          "The exchange needs more confirmations and the user panics."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the tx status and confirmations on the explorer.",
          "Confirm the network used matches Coinbase's deposit instructions.",
          "If wrong network, contact support with the tx hash (recovery not guaranteed)."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my ETH deposit to Coinbase still pending?",
        "a": "ETH deposits to Coinbase usually credit after enough confirmations (Coinbase requires multiple confirmations, e.g., ~12 for ETH) and once the transaction is included in a block; pending status can also mean the transaction is still in the mempool (low gas), the network is congested, or the deposit was sent on a different network (e.g., an L2 or a wrapped ETH contract) that Coinbase doesn't credit automatically. Check the tx on Etherscan, the confirmations count, and whether the deposit address was for Ethereum mainnet ETH."
      },
      {
        "q": "How many confirmations does Coinbase need for ETH?",
        "a": "Coinbase's threshold changes; ETH typically needs around a dozen confirmations (~2-3 minutes). Check the deposit page."
      },
      {
        "q": "Can a wrong-network deposit be recovered?",
        "a": "Sometimes via manual recovery with a fee if the exchange controls the address; otherwise it can be lost."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html",
        "t": "Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?",
        "d": "Upbit restricts KRW and crypto withdrawals for 24 hours after a first deposit or a change of bank account or device, as a fraud and…"
      },
      {
        "h": "/qa/crypto-kucoin-trading-password-reset.html",
        "t": "How do I reset my KuCoin trading password if I forgot it?",
        "d": "KuCoin's trading password is separate from the login password; reset it from Security → Trading Password with identity verification, and…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-upbit-krw-fee-schedule",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "What are Upbit's trading fees on KRW and crypto markets?",
    "shortQ": "Upbit charges different fees by market: the KRW market has a low fee (around 0.05% based on recent schedules), while BTC/USDT markets historically had higher fees (around 0.25%) — exact rates change with promotions and policy, so check Upbit's fee notice. Fees are charged on the executed amount for both buys and sells; KRW deposits/withdrawals have bank fees, and crypto withdrawals have network fees (Upbit covers or charges depending on the coin). When comparing exchanges, include fees plus the KRW/USDT spread.",
    "title": "Upbit Fees: KRW Market vs BTC/USDT Market Rates | AutoCat",
    "desc": "Upbit charges different fees by market: the KRW market has a low fee (around 0.05% based on recent schedules), while BTC/USDT markets historically had higher fees (around 0.25%) — exact rates change…",
    "keywords": "crypto cex2 upbit krw fee, cex · okx & korean exchanges, what are upbit's trading fees on krw and crypto markets",
    "lede": "Exchange fees are set per market and charged on each fill; withdrawal/deposit fees depend on the chain and the exchange's policy.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Upbit charges different fees by market: the KRW market has a low fee (around 0.05% based on recent schedules), while BTC/USDT markets historically had higher fees (around 0.25%) — exact rates change with promotions and policy, so check Upbit's fee notice."
      },
      {
        "b": "Most common cause.",
        "t": "The fee is assumed the same across KRW and BTC markets."
      },
      {
        "b": "The fix.",
        "t": "Check Upbit's fee schedule for your market."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Exchange fees are set per market and charged on each fill; withdrawal/deposit fees depend on the chain and the exchange's policy."
        ],
        "code": {
          "lines": [
            "// Upbit fee notice",
            "KRW market: ~0.05% (check current)",
            "BTC/USDT market: ~0.25% (check current)",
            "withdraw: network fee per coin",
            "// include KRW/USDT spread"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The fee is assumed the same across KRW and BTC markets.",
          "Network withdrawal fees are ignored.",
          "Promotions/discounts are assumed permanent."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check Upbit's fee schedule for your market.",
          "Compare total cost with other Korean/global exchanges.",
          "Use limit orders rather than market orders in thin books."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are Upbit's trading fees on KRW and crypto markets?",
        "a": "Upbit charges different fees by market: the KRW market has a low fee (around 0.05% based on recent schedules), while BTC/USDT markets historically had higher fees (around 0.25%) — exact rates change with promotions and policy, so check Upbit's fee notice. Fees are charged on the executed amount for both buys and sells; KRW deposits/withdrawals have bank fees, and crypto withdrawals have network fees (Upbit covers or charges depending on the coin). When comparing exchanges, include fees plus the KRW/USDT spread."
      },
      {
        "q": "Does Upbit charge for KRW deposits?",
        "a": "KRW deposit/withdrawal fees depend on your bank and Upbit's policy; check the notice."
      },
      {
        "q": "Are maker/taker fees different?",
        "a": "Upbit's fee schedule is generally uniform per market rather than maker/taker tiers."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-okx-withdrawal-suspended-maintenance.html",
        "t": "Why is my OKX withdrawal suspended for maintenance or network congestion?",
        "d": "OKX disables withdrawals for a chain while its wallet or a node is being maintained, and no customer action speeds it up"
      },
      {
        "h": "/qa/crypto-cex-okx-kucoin-api-passphrase-invalid.html",
        "t": "Why does OKX or KuCoin say my API passphrase is invalid or missing?",
        "d": "OKX and KuCoin API keys carry a passphrase that you choose when the key is created, separate from your login password: OKX sends it in the…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-upbit-orderbook-api-websocket",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How do I get Upbit order book data via the API?",
    "shortQ": "Upbit's public API provides market data without authentication: REST endpoints under /v1 (e.g., /v1/orderbook for order books, /v1/ticker, /v1/trades, /v1/candles) and WebSocket streams for real-time orderbook/ticker/trade updates. Public endpoints are rate-limited per IP; for trading you need a JWT-signed request with your access key/secret. Markets are named like KRW-BTC, USDT-BTC, BTC-ETH; check the API docs and the upbit-api-spec for parameters and rate limits.",
    "title": "Upbit Public API: Orderbook Endpoint and WebSocket (No Auth) | AutoCat",
    "desc": "Upbit's public API provides market data without authentication: REST endpoints under /v1 (e.g., /v1/orderbook for order books, /v1/ticker, /v1/trades, /v1/candles) and WebSocket streams for real-time…",
    "keywords": "crypto cex2 upbit orderbook api, cex · okx & korean exchanges, how do i get upbit order book data via the api",
    "lede": "Public REST/WS endpoints serve market data; private endpoints require HS256 JWT auth with query parameters hashed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Upbit's public API provides market data without authentication: REST endpoints under /v1 (e.g., /v1/orderbook for order books, /v1/ticker, /v1/trades, /v1/candles) and WebSocket streams for real-time orderbook/ticker/trade updates."
      },
      {
        "b": "Most common cause.",
        "t": "A JWT is required for the public orderbook (it isn't)."
      },
      {
        "b": "The fix.",
        "t": "Use WebSocket for real-time books and REST for snapshots."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Public REST/WS endpoints serve market data; private endpoints require HS256 JWT auth with query parameters hashed."
        ],
        "code": {
          "lines": [
            "GET /v1/orderbook?markets=KRW-BTC",
            "WS: subscribe_format, ticket, type=orderbook, codes=[KRW-BTC]",
            "// market codes: KRW-BTC, USDT-ETH",
            "// public: no auth; private: JWT"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A JWT is required for the public orderbook (it isn't).",
          "The market code format is wrong (BTC-KRW instead of KRW-BTC).",
          "Rate limits are exceeded with tight polling loops."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use WebSocket for real-time books and REST for snapshots.",
          "Use correct market codes and check the API docs.",
          "Respect rate limits and handle reconnects."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get Upbit order book data via the API?",
        "a": "Upbit's public API provides market data without authentication: REST endpoints under /v1 (e.g., /v1/orderbook for order books, /v1/ticker, /v1/trades, /v1/candles) and WebSocket streams for real-time orderbook/ticker/trade updates. Public endpoints are rate-limited per IP; for trading you need a JWT-signed request with your access key/secret. Markets are named like KRW-BTC, USDT-BTC, BTC-ETH; check the API docs and the upbit-api-spec for parameters and rate limits."
      },
      {
        "q": "Does Upbit support WebSocket order books?",
        "a": "Yes; Upbit provides WebSocket streams for orderbook/ticker/trade (check the current API docs for message formats)."
      },
      {
        "q": "Can I place orders with the public API?",
        "a": "No; ordering requires an API key and JWT-signed private requests."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card in…"
      },
      {
        "h": "/qa/crypto-exchops-okx-50102-timestamp-expired.html",
        "t": "How do I fix OKX error 50102 timestamp request expired?",
        "d": "OKX 50102 means the OK-ACCESS-TIMESTAMP header is too far from OKX server time, typically more than 30 seconds off. The timestamp must be…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-upbit-krw-withdraw-bank-account",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How do I withdraw KRW from Upbit to my bank account?",
    "shortQ": "Korean exchanges only allow KRW deposits/withdrawals between your verified real-name bank account and your exchange account (real-name verification ties the bank account to your identity). On Upbit, register/verify your bank account (a small deposit verification may be required), then request a KRW withdrawal; it goes only to your registered account in your name. Limits apply (e.g., daily withdrawal limits, first-time 24-hour limits) and bank processing times vary; a name mismatch or unverified account blocks the withdrawal.",
    "title": "Upbit KRW Withdrawal: Verified Real-Name Bank Account | AutoCat",
    "desc": "Korean exchanges only allow KRW deposits/withdrawals between your verified real-name bank account and your exchange account (real-name verification ties the bank account to your identity).",
    "keywords": "crypto cex2 upbit krw withdraw, cex · okx & korean exchanges, how do i withdraw krw from upbit to my bank account",
    "lede": "Real-name verification (실명확인) and one-account-per-bank rules connect the exchange account to the user's bank account to comply with Korean AML rules.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Korean exchanges only allow KRW deposits/withdrawals between your verified real-name bank account and your exchange account (real-name verification ties the bank account to your identity)."
      },
      {
        "b": "Most common cause.",
        "t": "A third party's bank account is used and the withdrawal is rejected."
      },
      {
        "b": "The fix.",
        "t": "Use your own verified bank account."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Real-name verification (실명확인) and one-account-per-bank rules connect the exchange account to the user's bank account to comply with Korean AML rules."
        ],
        "code": {
          "lines": [
            "// Upbit",
            "KRW deposit/withdraw: verified bank account in your name",
            "register account -> verify 1 KRW / bank auth",
            "daily limits, first-deposit 24h hold",
            "// withdraw -> bank processing"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A third party's bank account is used and the withdrawal is rejected.",
          "The bank account name differs from the exchange name and isn't verified.",
          "Withdrawal limits/first-time holds are ignored."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use your own verified bank account.",
          "Complete the account verification (1 KRW transfer) beforehand.",
          "Check daily limits and processing times."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I withdraw KRW from Upbit to my bank account?",
        "a": "Korean exchanges only allow KRW deposits/withdrawals between your verified real-name bank account and your exchange account (real-name verification ties the bank account to your identity). On Upbit, register/verify your bank account (a small deposit verification may be required), then request a KRW withdrawal; it goes only to your registered account in your name. Limits apply (e.g., daily withdrawal limits, first-time 24-hour limits) and bank processing times vary; a name mismatch or unverified account blocks the withdrawal."
      },
      {
        "q": "Can I withdraw to a different person's account?",
        "a": "No; Korean exchanges require the bank account to be in your verified name."
      },
      {
        "q": "How long does a KRW withdrawal take?",
        "a": "Usually minutes to hours during bank hours; larger or unusual amounts may need review."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card in…"
      },
      {
        "h": "/qa/crypto-exchops-bithumb-api-jwt-v2-migrate.html",
        "t": "How do I migrate to Bithumb's new API v2 authentication?",
        "d": "Bithumb's newer API moves to JWT-based authentication and updated endpoint paths, replacing the legacy API key plus signature headers.…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-upbit-deposit-address-memo",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "Does Upbit require a memo/tag for crypto deposits?",
    "shortQ": "Upbit provides per-user deposit addresses; coins that use destination tags/memos (XRP, XLM, ATOM, etc.) include a required memo/tag shown on the deposit screen, while coins like BTC/ETH/ERC-20 tokens don't need one. Upbit also has deposit policies: certain coins may use a travel-rule verification (external wallet verification) and some coins have deposit restrictions. Always copy the address and memo from Upbit's deposit screen at the time of sending, and verify the coin/network; wrong tags can delay or lose the deposit.",
    "title": "Upbit Deposit Memo/Tag: Coins That Need It and Warnings | AutoCat",
    "desc": "Upbit provides per-user deposit addresses; coins that use destination tags/memos (XRP, XLM, ATOM, etc.) include a required memo/tag shown on the deposit screen, while coins like BTC/ETH/ERC-20 tokens…",
    "keywords": "crypto cex2 upbit deposit address, cex · okx & korean exchanges, does upbit require a memo/tag for crypto deposits",
    "lede": "Memo/tag coins share deposit addresses and rely on the memo to credit the right account; Korean travel-rule rules also require beneficiary verification for certain transfers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Upbit provides per-user deposit addresses; coins that use destination tags/memos (XRP, XLM, ATOM, etc.) include a required memo/tag shown on the deposit screen, while coins like BTC/ETH/ERC-20 tokens don't need one."
      },
      {
        "b": "Most common cause.",
        "t": "XRP is sent without the destination tag and isn't credited automatically."
      },
      {
        "b": "The fix.",
        "t": "Copy address and memo from the Upbit deposit screen each time."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Memo/tag coins share deposit addresses and rely on the memo to credit the right account; Korean travel-rule rules also require beneficiary verification for certain transfers."
        ],
        "code": {
          "lines": [
            "// Upbit deposit screen",
            "address + memo/tag (if required)",
            "XRP/XLM/ATOM: tag/memo required",
            "BTC/ETH/ERC-20: no memo",
            "// travel rule: verify external wallet for some"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "XRP is sent without the destination tag and isn't credited automatically.",
          "The memo is added for BTC (ignored/not required).",
          "The deposit address from another exchange/user is used."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Copy address and memo from the Upbit deposit screen each time.",
          "Send a small test first.",
          "Check travel-rule verification requirements for your account."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Upbit require a memo/tag for crypto deposits?",
        "a": "Upbit provides per-user deposit addresses; coins that use destination tags/memos (XRP, XLM, ATOM, etc.) include a required memo/tag shown on the deposit screen, while coins like BTC/ETH/ERC-20 tokens don't need one. Upbit also has deposit policies: certain coins may use a travel-rule verification (external wallet verification) and some coins have deposit restrictions. Always copy the address and memo from Upbit's deposit screen at the time of sending, and verify the coin/network; wrong tags can delay or lose the deposit."
      },
      {
        "q": "What happens if I forget the memo?",
        "a": "Contact Upbit support with the tx hash; manual recovery may be possible with a fee, not guaranteed."
      },
      {
        "q": "Does Upbit require travel-rule verification for all deposits?",
        "a": "For certain transfers/amounts from external wallets, the travel rule requires beneficiary information (e.g., verifying the external wallet or exchange info)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-51008-insufficient-balance.html",
        "t": "How do I fix OKX 51008 insufficient balance on an order?",
        "d": "OKX 51008 means the account does not have enough available balance of the needed currency to place the order. Check whether the funds sit…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      }
    ]
  },
  {
    "slug": "crypto-cex2-upbit-investment-warning-token",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "What does Upbit's 'investment warning' designation mean?",
    "shortQ": "Upbit can designate a listed coin as an 'investment warning' (투자유의종목) when it finds risk factors such as a sudden price spike, unusual trading volume, disclosure issues, security concerns or failing its review criteria. The warning signals heightened risk; trading may continue with extra restrictions (e.g., no new deposits for a period, limit orders only, or mandatory warning prompts in the app), and the coin could be delisted if issues aren't resolved. It is a risk notice, not automatic delisting.",
    "title": "Upbit Investment Warning (투자유의종목): Meaning and Trading Rules | AutoCat",
    "desc": "Upbit can designate a listed coin as an 'investment warning' (투자유의종목) when it finds risk factors such as a sudden price spike, unusual trading volume, disclosure issues, security concerns or failing…",
    "keywords": "crypto cex2 upbit investment warning, cex · okx & korean exchanges, what does upbit's 'investment warning' designation mean",
    "lede": "Korean exchanges operate listing maintenance reviews and investor-protection designations; the warning status changes trading rules and warns users about potential delisting.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Upbit can designate a listed coin as an 'investment warning' (투자유의종목) when it finds risk factors such as a sudden price spike, unusual trading volume, disclosure issues, security concerns or failing its review criteria."
      },
      {
        "b": "Most common cause.",
        "t": "An investment warning is treated as an automatic delisting."
      },
      {
        "b": "The fix.",
        "t": "Read the exchange notice for the specific reason and restrictions."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Korean exchanges operate listing maintenance reviews and investor-protection designations; the warning status changes trading rules and warns users about potential delisting."
        ],
        "code": {
          "lines": [
            "// Upbit 투자유의종목",
            "reasons: price spike, volume, disclosure, security, review fail",
            "effects: warning prompts, trading restrictions, possible delist",
            "// check the notice page for details"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An investment warning is treated as an automatic delisting.",
          "The warning prompts are dismissed and the risk ignored.",
          "Restrictions (deposit limits, order types) are not checked before trading."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the exchange notice for the specific reason and restrictions.",
          "Reduce or avoid exposure to warned coins.",
          "Watch for delisting deadlines."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Upbit's 'investment warning' designation mean?",
        "a": "Upbit can designate a listed coin as an 'investment warning' (투자유의종목) when it finds risk factors such as a sudden price spike, unusual trading volume, disclosure issues, security concerns or failing its review criteria. The warning signals heightened risk; trading may continue with extra restrictions (e.g., no new deposits for a period, limit orders only, or mandatory warning prompts in the app), and the coin could be delisted if issues aren't resolved. It is a risk notice, not automatic delisting."
      },
      {
        "q": "Can a warned coin be delisted?",
        "a": "Yes, if the issue isn't resolved within the review period; delisting deadlines are announced."
      },
      {
        "q": "Is trading halted immediately?",
        "a": "Not necessarily; it depends on the notice (some warnings restrict deposits/orders rather than halt trading)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-okx-2fa-reset-withdrawal-24h.html",
        "t": "Why is my OKX withdrawal suspended for 24 hours after I changed security settings?",
        "d": "OKX places a 24-hour withdrawal suspension after sensitive security changes such as resetting the password or 2FA, changing the linked…"
      },
      {
        "h": "/qa/crypto-okx-withdrawal-suspended-maintenance.html",
        "t": "Why is my OKX withdrawal suspended for maintenance or network congestion?",
        "d": "OKX disables withdrawals for a chain while its wallet or a node is being maintained, and no customer action speeds it up"
      }
    ]
  },
  {
    "slug": "crypto-cex2-bithumb-account-verify-deposit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How do I verify my bank account on Bithumb (1-won deposit)?",
    "shortQ": "Bithumb (like other Korean exchanges) requires a real-name verified bank account: you confirm your bank account via the exchange's verification process (often by transferring 1 KRW from your account or through bank authentication), after which the account is registered for KRW deposits/withdrawals. The account must be in your name and match your exchange identity; registration is per account and can be reset if you change banks. Without verification, KRW deposits/withdrawals are blocked.",
    "title": "Bithumb Account Verification: Real-Name Bank Account | AutoCat",
    "desc": "Bithumb (like other Korean exchanges) requires a real-name verified bank account: you confirm your bank account via the exchange's verification process (often by transferring 1 KRW from your account…",
    "keywords": "crypto cex2 bithumb account verify, cex · okx & korean exchanges, how do i verify my bank account on bithumb (1-won deposit)",
    "lede": "Korean real-name rules require the bank account used for KRW transfers to be verified and owned by the exchange account holder.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bithumb (like other Korean exchanges) requires a real-name verified bank account: you confirm your bank account via the exchange's verification process (often by transferring 1 KRW from your account or through bank authentication), after which the account is registered for KRW deposits/withdrawals."
      },
      {
        "b": "Most common cause.",
        "t": "The verification deposit is sent from someone else's account and fails."
      },
      {
        "b": "The fix.",
        "t": "Use your own bank account and follow the exchange's verification flow."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Korean real-name rules require the bank account used for KRW transfers to be verified and owned by the exchange account holder."
        ],
        "code": {
          "lines": [
            "// Bithumb",
            "register bank account -> verify (1 KRW transfer / bank auth)",
            "KRW deposit/withdraw only to/from verified account",
            "// name must match"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The verification deposit is sent from someone else's account and fails.",
          "The bank account is not in the user's name.",
          "Verification is assumed automatic without the 1 KRW step."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use your own bank account and follow the exchange's verification flow.",
          "Complete verification before you need to withdraw.",
          "Keep your identity/bank details consistent."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I verify my bank account on Bithumb (1-won deposit)?",
        "a": "Bithumb (like other Korean exchanges) requires a real-name verified bank account: you confirm your bank account via the exchange's verification process (often by transferring 1 KRW from your account or through bank authentication), after which the account is registered for KRW deposits/withdrawals. The account must be in your name and match your exchange identity; registration is per account and can be reset if you change banks. Without verification, KRW deposits/withdrawals are blocked."
      },
      {
        "q": "Can I register multiple bank accounts?",
        "a": "Korean exchanges typically allow one verified real-name account per user; check the current policy."
      },
      {
        "q": "What happens if verification fails?",
        "a": "KRW transfers are blocked until the name/account is verified via the exchange's process."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitget-withdrawal-risk-control.html",
        "t": "Why is my Bitget withdrawal frozen under risk control, and how do I release it?",
        "d": "Bitget's risk-control hold pauses a withdrawal when its system flags a new device, an unusual amount, a mismatched name or a Travel Rule…"
      },
      {
        "h": "/qa/crypto-exchops-okx-50113-invalid-signature.html",
        "t": "Why does OKX return 50113 invalid signature?",
        "d": "OKX 50113 means the OK-ACCESS-SIGN HMAC signature does not match what OKX computes. The prehash string is timestamp + method + requestPath…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-bithumb-krw-withdraw-account",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "Why is my Bithumb KRW withdrawal blocked or delayed?",
    "shortQ": "Bithumb KRW withdrawals can be blocked or delayed when the bank account isn't the verified real-name account, the daily/withdrawal limit is exceeded, the account is subject to a first-time or security hold, or there's an unmatched bank transaction. Check the withdrawal limit tier, verify your account status, and confirm the requested amount is within limits; for large amounts or new accounts, the exchange may request additional verification. KRW withdrawals to an unverified account are rejected.",
    "title": "Bithumb KRW Withdrawal: Account Mismatch, Limits and Holds | AutoCat",
    "desc": "Bithumb KRW withdrawals can be blocked or delayed when the bank account isn't the verified real-name account, the daily/withdrawal limit is exceeded, the account is subject to a first-time or…",
    "keywords": "crypto cex2 bithumb krw withdraw, cex · okx & korean exchanges, why is my bithumb krw withdrawal blocked or delayed",
    "lede": "Exchanges enforce real-name account matching and withdrawal limits; holds can be imposed for security or compliance when anomalies appear.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bithumb KRW withdrawals can be blocked or delayed when the bank account isn't the verified real-name account, the daily/withdrawal limit is exceeded, the account is subject to a first-time or security hold, or there's an unmatched bank transaction."
      },
      {
        "b": "Most common cause.",
        "t": "The withdrawal is attempted to a different bank account and rejected."
      },
      {
        "b": "The fix.",
        "t": "Verify the destination account is the registered one."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Exchanges enforce real-name account matching and withdrawal limits; holds can be imposed for security or compliance when anomalies appear."
        ],
        "code": {
          "lines": [
            "// check",
            "verified account matches destination",
            "daily/monthly limit, security hold",
            "identity verification level",
            "// contact official support for holds"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The withdrawal is attempted to a different bank account and rejected.",
          "The limit is exceeded and only a partial withdrawal is allowed.",
          "A security hold is ignored and the user retries repeatedly."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the destination account is the registered one.",
          "Check limits and KYC level.",
          "Contact official support with evidence if held."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Bithumb KRW withdrawal blocked or delayed?",
        "a": "Bithumb KRW withdrawals can be blocked or delayed when the bank account isn't the verified real-name account, the daily/withdrawal limit is exceeded, the account is subject to a first-time or security hold, or there's an unmatched bank transaction. Check the withdrawal limit tier, verify your account status, and confirm the requested amount is within limits; for large amounts or new accounts, the exchange may request additional verification. KRW withdrawals to an unverified account are rejected."
      },
      {
        "q": "Are KRW withdrawal fees charged?",
        "a": "Banks and the exchange may charge a fee for KRW withdrawals; check the current notice for the exact amount."
      },
      {
        "q": "How long does a KRW withdrawal take?",
        "a": "Usually minutes to hours during bank hours; holds or reviews can take longer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card in…"
      },
      {
        "h": "/qa/crypto-exchops-bithumb-api-jwt-v2-migrate.html",
        "t": "How do I migrate to Bithumb's new API v2 authentication?",
        "d": "Bithumb's newer API moves to JWT-based authentication and updated endpoint paths, replacing the legacy API key plus signature headers.…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-bithumb-fee-rate-actual",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "What is Bithumb's trading fee and are there discounts?",
    "shortQ": "Bithumb charges a trading fee per market (historically around 0.25% for KRW markets, with various discount/promotion programs and membership tiers changing the effective rate — check the current fee schedule). Fees are charged on each executed trade for both buy and sell; withdrawal fees vary by coin/network. Some events or membership programs reduce fees, and maker/taker distinctions are limited. Compare the total cost, including spreads and network fees, across exchanges.",
    "title": "Bithumb Fees: Trading Fee Rate and Discount Programs | AutoCat",
    "desc": "Bithumb charges a trading fee per market (historically around 0.25% for KRW markets, with various discount/promotion programs and membership tiers changing the effective rate — check the current fee…",
    "keywords": "crypto cex2 bithumb fee rate, cex · okx & korean exchanges, what is bithumb's trading fee and are there discounts",
    "lede": "Exchange fees are policy-set per market and can be discounted by promotions/membership; the executed amount is the base.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Bithumb charges a trading fee per market (historically around 0.25% for KRW markets, with various discount/promotion programs and membership tiers changing the effective rate — check the current fee schedule)."
      },
      {
        "b": "Most common cause.",
        "t": "An old fee rate is assumed current; check the notice."
      },
      {
        "b": "The fix.",
        "t": "Check Bithumb's current fee notice."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Exchange fees are policy-set per market and can be discounted by promotions/membership; the executed amount is the base."
        ],
        "code": {
          "lines": [
            "// Bithumb fee notice",
            "KRW market trading fee (check current, ~0.25% historically)",
            "promotions/membership discounts",
            "withdraw network fee per coin"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An old fee rate is assumed current; check the notice.",
          "Promotional discounts are assumed permanent.",
          "Withdrawal fees are ignored in cost comparison."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check Bithumb's current fee notice.",
          "Compare with Upbit/global exchanges and include spreads.",
          "Use limit orders in thin books."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Bithumb's trading fee and are there discounts?",
        "a": "Bithumb charges a trading fee per market (historically around 0.25% for KRW markets, with various discount/promotion programs and membership tiers changing the effective rate — check the current fee schedule). Fees are charged on each executed trade for both buy and sell; withdrawal fees vary by coin/network. Some events or membership programs reduce fees, and maker/taker distinctions are limited. Compare the total cost, including spreads and network fees, across exchanges."
      },
      {
        "q": "Is the fee the same for all coins?",
        "a": "Fee schedules can differ by market; check the notice for the specific market."
      },
      {
        "q": "Does Bithumb charge deposit fees for crypto?",
        "a": "Crypto deposits are usually free (network fees paid by the sender); KRW transfers may have bank fees."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-upbit-krw-deposit-account-name-mismatch.html",
        "t": "Why can't I deposit or withdraw KRW on Upbit because of the bank account name?",
        "d": "Upbit's KRW deposits and withdrawals only work through the single virtual bank account issued to you in your verified legal name, so a…"
      },
      {
        "h": "/qa/crypto-exchops-bithumb-api-jwt-v2-migrate.html",
        "t": "How do I migrate to Bithumb's new API v2 authentication?",
        "d": "Bithumb's newer API moves to JWT-based authentication and updated endpoint paths, replacing the legacy API key plus signature headers.…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-kraken-2fa-master-key",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How does Kraken's 2FA and master key work?",
    "shortQ": "Kraken supports 2FA methods (authenticator app/TOTP, hardware security key, SMS where available) and a 'master key' concept: a 2FA method can be set as master (required for sensitive actions like API key creation, withdrawal settings changes), while other keys are additional. Kraken also offers a Global Settings Lock (GSL) that freezes security setting changes for a period to block attackers. Set up multiple 2FA methods, save backup codes, and add GSL if you want extra protection.",
    "title": "Kraken 2FA: Master Key, Global Settings Lock and Backup | AutoCat",
    "desc": "Kraken supports 2FA methods (authenticator app/TOTP, hardware security key, SMS where available) and a 'master key' concept: a 2FA method can be set as master (required for sensitive actions like API…",
    "keywords": "crypto cex2 kraken 2fa master, cex · okx & korean exchanges, how does kraken's 2fa and master key work",
    "lede": "2FA factors gate logins and sensitive settings; master key requirements and GSL add defense-in-depth against account takeover.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Kraken supports 2FA methods (authenticator app/TOTP, hardware security key, SMS where available) and a 'master key' concept: a 2FA method can be set as master (required for sensitive actions like API key creation, withdrawal settings changes), while other keys are additional."
      },
      {
        "b": "Most common cause.",
        "t": "The master key is assumed unnecessary; creating API keys/withdrawals may require it."
      },
      {
        "b": "The fix.",
        "t": "Add an authenticator/hardware key as master key, keep backup codes offline."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "2FA factors gate logins and sensitive settings; master key requirements and GSL add defense-in-depth against account takeover."
        ],
        "code": {
          "lines": [
            "// Kraken Security settings",
            "2FA: authenticator app, security key (master key designation)",
            "Global Settings Lock (GSL): freezes security changes",
            "// backup codes offline"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The master key is assumed unnecessary; creating API keys/withdrawals may require it.",
          "Only SMS 2FA is used and SIM swap compromises it.",
          "GSL is enabled and the user forgets it blocks legitimate settings changes for a period."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add an authenticator/hardware key as master key, keep backup codes offline.",
          "Enable Global Settings Lock.",
          "Review active API keys and sessions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Kraken's 2FA and master key work?",
        "a": "Kraken supports 2FA methods (authenticator app/TOTP, hardware security key, SMS where available) and a 'master key' concept: a 2FA method can be set as master (required for sensitive actions like API key creation, withdrawal settings changes), while other keys are additional. Kraken also offers a Global Settings Lock (GSL) that freezes security setting changes for a period to block attackers. Set up multiple 2FA methods, save backup codes, and add GSL if you want extra protection."
      },
      {
        "q": "What is a master key on Kraken?",
        "a": "A designated 2FA method required for high-risk actions like API key management and security changes."
      },
      {
        "q": "Does GSL block withdrawals?",
        "a": "It locks security settings changes for a period, not normal trading/withdrawals to existing addresses."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-htx-kyc-level-withdraw-limit.html",
        "t": "Why does HTX limit my withdrawal because of my KYC verification level?",
        "d": "HTX sets daily withdrawal caps by verification tier: a basic or unverified account can withdraw only a small daily amount in crypto, and…"
      },
      {
        "h": "/qa/crypto-exchops-okx-50101-apikey-environment-mismatch.html",
        "t": "What does OKX 50101 API key does not match environment mean?",
        "d": "OKX 50101 means the API key was created in a different environment than the one you are calling: for example a demo trading key used on the…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-kraken-xrp-withdrawal-memo",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How do I withdraw XRP from Kraken and what memo/tag do I need?",
    "shortQ": "XRP transfers on the XRP Ledger require a destination tag to route funds to the right exchange account. On Kraken's withdrawal screen for XRP, you enter the destination address and the destination tag provided by the receiving exchange/wallet (Kraken itself provides a tag for XRP deposits). If the recipient requires a tag and you omit it, the deposit may not be credited or needs manual recovery; the tag is a number, not the memo text of other chains.",
    "title": "Kraken XRP Withdrawal: Destination Tag Required | AutoCat",
    "desc": "XRP transfers on the XRP Ledger require a destination tag to route funds to the right exchange account.",
    "keywords": "crypto cex2 kraken xrp withdrawal, cex · okx & korean exchanges, how do i withdraw xrp from kraken and what memo/tag do i need",
    "lede": "XRP Ledger accounts use destination tags to distinguish customers sharing an exchange's deposit address; the exchange credits by tag.",
    "short": [
      {
        "b": "The short answer.",
        "t": "XRP transfers on the XRP Ledger require a destination tag to route funds to the right exchange account."
      },
      {
        "b": "Most common cause.",
        "t": "The destination tag is omitted and the receiving exchange can't credit automatically."
      },
      {
        "b": "The fix.",
        "t": "Get the address and destination tag from the recipient's deposit page."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "XRP Ledger accounts use destination tags to distinguish customers sharing an exchange's deposit address; the exchange credits by tag."
        ],
        "code": {
          "lines": [
            "// Kraken XRP withdraw",
            "address: r...",
            "destination tag: <recipient's tag>",
            "// Kraken XRP deposit: shows your tag"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The destination tag is omitted and the receiving exchange can't credit automatically.",
          "A memo text is used where a numeric tag is required.",
          "The address is an X-address (packed tag) and the separate tag field is also filled, causing errors."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Get the address and destination tag from the recipient's deposit page.",
          "Double-check the tag digits.",
          "For large amounts, send a small test first."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I withdraw XRP from Kraken and what memo/tag do I need?",
        "a": "XRP transfers on the XRP Ledger require a destination tag to route funds to the right exchange account. On Kraken's withdrawal screen for XRP, you enter the destination address and the destination tag provided by the receiving exchange/wallet (Kraken itself provides a tag for XRP deposits). If the recipient requires a tag and you omit it, the deposit may not be credited or needs manual recovery; the tag is a number, not the memo text of other chains."
      },
      {
        "q": "What is an X-address?",
        "a": "A newer XRP address format that can embed the destination tag; use it only if the recipient supports it."
      },
      {
        "q": "Can a missing tag be fixed?",
        "a": "Contact the recipient exchange with the tx hash; manual recovery may take time/fees."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-okx-kucoin-api-passphrase-invalid.html",
        "t": "Why does OKX or KuCoin say my API passphrase is invalid or missing?",
        "d": "OKX and KuCoin API keys carry a passphrase that you choose when the key is created, separate from your login password: OKX sends it in the…"
      },
      {
        "h": "/qa/crypto-cex-upbit-one-account-per-bank-realname.html",
        "t": "Why does Upbit ask for a bank account in my own name, and can I use one account at two exchanges?",
        "d": "Korean exchange law requires a real-name verified KRW account (실명확인 입출금계좌) in the customer's own name at the exchange's partner bank: KRW…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-kraken-pro-api-rate-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How do Kraken Pro API rate limits and call counters work?",
    "shortQ": "Kraken's API uses a call counter per API key: each private method has a cost (some cost more than others), the counter has a maximum based on your verification tier, and it decays over time (e.g., a portion every few minutes). Exceeding the limit returns EAPI:Rate limit exceeded and can cause temporary blocks; reduce call frequency, batch where possible, and use WebSocket (v2) for market/user data. Public endpoints have per-IP limits separate from the private counter.",
    "title": "Kraken API Rate Limits: Call Counter, Tiers and Decay | AutoCat",
    "desc": "Kraken's API uses a call counter per API key: each private method has a cost (some cost more than others), the counter has a maximum based on your verification tier, and it decays over time (e.g., a…",
    "keywords": "crypto cex2 kraken pro api, cex · okx & korean exchanges, how do kraken pro api rate limits and call counters work",
    "lede": "Rate limiting uses a decaying call counter with per-method costs and tier-based caps; public and private APIs have separate limits.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Kraken's API uses a call counter per API key: each private method has a cost (some cost more than others), the counter has a maximum based on your verification tier, and it decays over time (e.g., a portion every few minutes)."
      },
      {
        "b": "Most common cause.",
        "t": "The limit is assumed per second like other exchanges; Kraken uses a counter with decay."
      },
      {
        "b": "The fix.",
        "t": "Check the call cost of the methods you use."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Rate limiting uses a decaying call counter with per-method costs and tier-based caps; public and private APIs have separate limits."
        ],
        "code": {
          "lines": [
            "// Kraken API",
            "callCounter: max by tier, decays over time",
            "error: EAPI:Rate limit exceeded",
            "// use WebSocket for streams, batch queries"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The limit is assumed per second like other exchanges; Kraken uses a counter with decay.",
          "A high-tier limit is assumed unlimited.",
          "Polling every second hits the limit; use WebSocket instead."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the call cost of the methods you use.",
          "Use WebSocket v2 for order book and user data.",
          "Back off on rate-limit errors and cache data."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Kraken Pro API rate limits and call counters work?",
        "a": "Kraken's API uses a call counter per API key: each private method has a cost (some cost more than others), the counter has a maximum based on your verification tier, and it decays over time (e.g., a portion every few minutes). Exceeding the limit returns EAPI:Rate limit exceeded and can cause temporary blocks; reduce call frequency, batch where possible, and use WebSocket (v2) for market/user data. Public endpoints have per-IP limits separate from the private counter."
      },
      {
        "q": "Does the counter reset all at once?",
        "a": "It decays continuously (e.g., per few minutes) rather than resetting hourly."
      },
      {
        "q": "Are public and private limits separate?",
        "a": "Yes; public market data and private account endpoints have different limits."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-kucoin-trading-password-reset.html",
        "t": "How do I reset my KuCoin trading password if I forgot it?",
        "d": "KuCoin's trading password is separate from the login password; reset it from Security → Trading Password with identity verification, and…"
      },
      {
        "h": "/qa/crypto-exchops-upbit-rate-limit-group.html",
        "t": "What are Upbit's API rate limits, and why am I getting 429?",
        "d": "Upbit limits Exchange API requests per IP, with separate limits by endpoint group such as order endpoints and general queries, and returns…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-kraken-staking-opt-out",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How do I opt out of or unstake from Kraken staking?",
    "shortQ": "Kraken staking is opt-in per asset: you stake from the Earn/Staking page and can unstake/opt out in the app; unstaking has an unbonding period set by the network (e.g., days for ETH/SOL) during which the assets are locked and don't earn rewards, then become tradable/withdrawable. Kraken takes a commission on rewards. If you want to avoid staking (e.g., for tax/regulatory reasons), keep assets unstaked or check whether the account/region auto-enrolls (Kraken generally requires opt-in).",
    "title": "Kraken Staking: Opt-Out, Unbonding Period and Rewards | AutoCat",
    "desc": "Kraken staking is opt-in per asset: you stake from the Earn/Staking page and can unstake/opt out in the app; unstaking has an unbonding period set by the network (e.g., days for ETH/SOL) during which…",
    "keywords": "crypto cex2 kraken staking opt, cex · okx & korean exchanges, how do i opt out of or unstake from kraken staking",
    "lede": "Staking delegates assets to validators; unstaking must follow the network's unbonding rules, and Kraken's commission reduces rewards.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Kraken staking is opt-in per asset: you stake from the Earn/Staking page and can unstake/opt out in the app; unstaking has an unbonding period set by the network (e.g., days for ETH/SOL) during which the assets are locked and don't earn rewards, then become tradable/withdrawable."
      },
      {
        "b": "Most common cause.",
        "t": "Unstaking is assumed instant; the network unbonding applies."
      },
      {
        "b": "The fix.",
        "t": "Check the unbonding period before staking."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Staking delegates assets to validators; unstaking must follow the network's unbonding rules, and Kraken's commission reduces rewards."
        ],
        "code": {
          "lines": [
            "// Kraken -> Earn/Staking -> select asset -> Stake / Unstake",
            "unbonding: network-specific (days)",
            "rewards: minus Kraken commission",
            "// opt-in required"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Unstaking is assumed instant; the network unbonding applies.",
          "The client assumes staking is automatic; check the opt-in status.",
          "Rewards are assumed fixed APY."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the unbonding period before staking.",
          "Review the commission and net APY.",
          "Unstake early if you need liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I opt out of or unstake from Kraken staking?",
        "a": "Kraken staking is opt-in per asset: you stake from the Earn/Staking page and can unstake/opt out in the app; unstaking has an unbonding period set by the network (e.g., days for ETH/SOL) during which the assets are locked and don't earn rewards, then become tradable/withdrawable. Kraken takes a commission on rewards. If you want to avoid staking (e.g., for tax/regulatory reasons), keep assets unstaked or check whether the account/region auto-enrolls (Kraken generally requires opt-in)."
      },
      {
        "q": "Are staked assets tradable on Kraken?",
        "a": "Staked assets are generally locked from trading until unstaked and unbonded."
      },
      {
        "q": "Does Kraken stake without asking?",
        "a": "Kraken staking is opt-in; check your account's Earn settings."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-kraken-withdrawal-limit-tier-verification.html",
        "t": "Why is my Kraken withdrawal limit lower than expected, and how do I raise it?",
        "d": "Kraken sets daily and monthly withdrawal limits by verification tier, asset and payment method, and a recent password or 2FA change, a new…"
      },
      {
        "h": "/qa/crypto-bitget-withdrawal-risk-control.html",
        "t": "Why is my Bitget withdrawal frozen under risk control, and how do I release it?",
        "d": "Bitget's risk-control hold pauses a withdrawal when its system flags a new device, an unusual amount, a mismatched name or a Travel Rule…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-gateio-kucoin-mexc-fee-compare",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · OKX & Korean Exchanges",
    "question": "How do Gate.io, KuCoin and MEXC fees compare for small traders?",
    "shortQ": "Gate.io, KuCoin and MEXC are global exchanges with spot maker/taker fees typically around 0.1-0.2% at base tiers (discounted with their platform tokens/VIP tiers), futures fees around 0.02-0.06%, and withdrawal fees that vary widely by coin/network. They list many small-cap tokens but carry higher counterparty/regulatory/regional-availability risks than top-tier exchanges. Compare total costs: trading fees, withdrawal fees, token discounts (GT/KCS), deposit/withdrawal limits, and whether they serve your jurisdiction.",
    "title": "Gate.io vs KuCoin vs MEXC Fees: Maker/Taker and Withdrawals | AutoCat",
    "desc": "Gate.io, KuCoin and MEXC are global exchanges with spot maker/taker fees typically around 0.1-0.2% at base tiers (discounted with their platform tokens/VIP tiers), futures fees around 0.02-0.06%, and…",
    "keywords": "crypto cex2 gateio kucoin mexc, cex · okx & korean exchanges, how do gate.io, kucoin and mexc fees compare for small traders",
    "lede": "Fee tiers depend on volume and platform-token holdings; withdrawal fees reflect network costs plus a spread. Risk/regulatory posture differs across venues.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Gate.io, KuCoin and MEXC are global exchanges with spot maker/taker fees typically around 0.1-0.2% at base tiers (discounted with their platform tokens/VIP tiers), futures fees around 0.02-0.06%, and withdrawal fees that vary widely by coin/network."
      },
      {
        "b": "Most common cause.",
        "t": "Base fees are assumed the whole cost; withdrawal fees and spreads matter."
      },
      {
        "b": "The fix.",
        "t": "Compare total cost including withdrawal fees and spreads."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Fee tiers depend on volume and platform-token holdings; withdrawal fees reflect network costs plus a spread. Risk/regulatory posture differs across venues."
        ],
        "code": {
          "lines": [
            "// typical base tiers (check current)",
            "spot ~0.1-0.2%, futures ~0.02-0.06%",
            "platform token discounts (GT, KCS)",
            "withdrawal fee per coin/network",
            "// check jurisdiction/availability"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Base fees are assumed the whole cost; withdrawal fees and spreads matter.",
          "They are assumed as safe/regulated as top-tier exchanges.",
          "Token discounts are assumed automatic without holding the token."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare total cost including withdrawal fees and spreads.",
          "Check your jurisdiction's availability and KYC requirements.",
          "Keep large funds on reputable exchanges/hardware wallets."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Gate.io, KuCoin and MEXC fees compare for small traders?",
        "a": "Gate.io, KuCoin and MEXC are global exchanges with spot maker/taker fees typically around 0.1-0.2% at base tiers (discounted with their platform tokens/VIP tiers), futures fees around 0.02-0.06%, and withdrawal fees that vary widely by coin/network. They list many small-cap tokens but carry higher counterparty/regulatory/regional-availability risks than top-tier exchanges. Compare total costs: trading fees, withdrawal fees, token discounts (GT/KCS), deposit/withdrawal limits, and whether they serve your jurisdiction."
      },
      {
        "q": "Are they safe for large balances?",
        "a": "Higher regulatory/operational risk than top-tier exchanges; keep only trading balances there."
      },
      {
        "q": "Do they support Korean users?",
        "a": "Availability/KYC for Korean residents differs; check each exchange's policy and local regulations."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-gateio-startup-kyc-restricted.html",
        "t": "Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?",
        "d": "Gate.io ties Startup participation and fiat or crypto withdrawal limits to identity verification level and region; an unverified, pending…"
      },
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-order-filter-lot-size-tick",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "Why does my order fail the LOT_SIZE or PRICE_FILTER check on the exchange API?",
    "shortQ": "Exchanges validate orders against symbol filters: PRICE_FILTER (tickSize — price must be a multiple of the tick), LOT_SIZE (stepSize — quantity must be a multiple of the step, and minQty/maxQty limits), NOTIONAL/minNotional (order value must be at least a minimum, e.g., $5-10) and sometimes PERCENT_PRICE. Bots must round price down/up to the tick and quantity down to the step, respect minNotional, and format decimals without floating-point artifacts (use integer math or the exchange's precision helper).",
    "title": "Exchange Order Filters: tickSize, stepSize and minNotional | AutoCat",
    "desc": "Exchanges validate orders against symbol filters: PRICE_FILTER (tickSize — price must be a multiple of the tick), LOT_SIZE (stepSize — quantity must be a multiple of the step, and minQty/maxQty…",
    "keywords": "crypto cex2 api order filter, cex · api & bots, why does my order fail the lot_size or price_filter check on the exchange api",
    "lede": "Exchange matching engines enforce symbol filters to standardize prices/sizes; the API returns an error (e.g., -1013 filter failure) if a field violates them.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges validate orders against symbol filters: PRICE_FILTER (tickSize — price must be a multiple of the tick), LOT_SIZE (stepSize — quantity must be a multiple of the step, and minQty/maxQty limits), NOTIONAL/minNotional (order value must be at least a minimum, e.g., $5-10) and sometimes PERCENT_PRICE."
      },
      {
        "b": "Most common cause.",
        "t": "A price like 0.12345678 is sent when tickSize is 0.01 and the order is rejected."
      },
      {
        "b": "The fix.",
        "t": "Fetch exchangeInfo and apply tick/step rounding."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Exchange matching engines enforce symbol filters to standardize prices/sizes; the API returns an error (e.g., -1013 filter failure) if a field violates them."
        ],
        "code": {
          "lines": [
            "// Binance exchangeInfo filters",
            "PRICE_FILTER: tickSize",
            "LOT_SIZE: stepSize, minQty, maxQty",
            "NOTIONAL: minNotional",
            "price = floor(price / tick) * tick",
            "qty = floor(qty / step) * step"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A price like 0.12345678 is sent when tickSize is 0.01 and the order is rejected.",
          "Floating-point rounding produces 0.30000000000000004.",
          "The order meets stepSize but is below minNotional."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Fetch exchangeInfo and apply tick/step rounding.",
          "Use integer/Decimal math for precision.",
          "Check minNotional before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my order fail the LOT_SIZE or PRICE_FILTER check on the exchange API?",
        "a": "Exchanges validate orders against symbol filters: PRICE_FILTER (tickSize — price must be a multiple of the tick), LOT_SIZE (stepSize — quantity must be a multiple of the step, and minQty/maxQty limits), NOTIONAL/minNotional (order value must be at least a minimum, e.g., $5-10) and sometimes PERCENT_PRICE. Bots must round price down/up to the tick and quantity down to the step, respect minNotional, and format decimals without floating-point artifacts (use integer math or the exchange's precision helper)."
      },
      {
        "q": "What is stepSize?",
        "a": "The minimum quantity increment (lot size) for the symbol, e.g., 0.001 BTC."
      },
      {
        "q": "Does rounding up cause a filter failure?",
        "a": "Yes; for buy orders with quote amount some exchanges round down; sending a value not on the tick fails."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1015-too-many-orders.html",
        "t": "What triggers Binance -1015 TOO_MANY_ORDERS and how long is the block?",
        "d": "Binance -1015 TOO_MANY_ORDERS fires when your account sends more new orders than allowed in a short interval, or exceeds daily order…"
      },
      {
        "h": "/qa/crypto-exchops-kraken-eapi-invalid-key-signature.html",
        "t": "Why does Kraken return EAPI:Invalid key or EAPI:Invalid signature?",
        "d": "EAPI:Invalid key means the API-Key header is unknown or wrong; EAPI:Invalid signature means the API-Sign header does not match Kraken's…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-order-status-values",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "What do the order status values NEW, PARTIALLY_FILLED, FILLED, CANCELED, EXPIRED mean?",
    "shortQ": "Exchange APIs report an order's lifecycle status: NEW (accepted, resting or not yet filled), PARTIALLY_FILLED (some quantity executed, remainder open), FILLED (all executed), CANCELED (user/engine canceled), EXPIRED (time-in-force expired, e.g., IOC/FOK/post-only rejected), REJECTED (failed validation) and EXPIRED_IN_MATCH (self-trade prevention). Bots should treat PARTIALLY_FILLED and NEW as still open, reconcile fills via execution reports, and not assume a status is final until FILLED/CANCELED/EXPIRED. Retries must check the order status first to avoid duplicates.",
    "title": "Order Status Lifecycle: NEW to FILLED or CANCELED | AutoCat",
    "desc": "Exchange APIs report an order's lifecycle status: NEW (accepted, resting or not yet filled), PARTIALLY_FILLED (some quantity executed, remainder open), FILLED (all executed), CANCELED (user/engine…",
    "keywords": "crypto cex2 api order status, cex · api & bots, what do the order status values new, partially_filled, filled, canceled, expired mean",
    "lede": "The order state machine updates on each execution or cancel; execution report events carry cumulative filled quantity, average price and the final status.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchange APIs report an order's lifecycle status: NEW (accepted, resting or not yet filled), PARTIALLY_FILLED (some quantity executed, remainder open), FILLED (all executed), CANCELED (user/engine canceled), EXPIRED (time-in-force expired, e.g., IOC/FOK/post-only rejected), REJECTED (failed validation) and EXPIRED_IN_MATCH (self-trade prevention)."
      },
      {
        "b": "Most common cause.",
        "t": "A PARTIALLY_FILLED order is treated as complete and the leftover remains open."
      },
      {
        "b": "The fix.",
        "t": "Track cumulative filled quantity and average price from execution reports."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The order state machine updates on each execution or cancel; execution report events carry cumulative filled quantity, average price and the final status."
        ],
        "code": {
          "lines": [
            "NEW -> PARTIALLY_FILLED -> FILLED",
            "NEW -> CANCELED / EXPIRED / REJECTED",
            "// EXPIRED: IOC/FOK unfilled / post-only rejected",
            "// reconcile: executedQty, cummulativeQuoteQty"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A PARTIALLY_FILLED order is treated as complete and the leftover remains open.",
          "A canceled order's partial fills are ignored in position accounting.",
          "An IOC order with status EXPIRED is treated as an error rather than normal."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Track cumulative filled quantity and average price from execution reports.",
          "Query order status after timeouts before retrying.",
          "Handle EXPIRED/REJECTED as normal outcomes."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do the order status values NEW, PARTIALLY_FILLED, FILLED, CANCELED, EXPIRED mean?",
        "a": "Exchange APIs report an order's lifecycle status: NEW (accepted, resting or not yet filled), PARTIALLY_FILLED (some quantity executed, remainder open), FILLED (all executed), CANCELED (user/engine canceled), EXPIRED (time-in-force expired, e.g., IOC/FOK/post-only rejected), REJECTED (failed validation) and EXPIRED_IN_MATCH (self-trade prevention). Bots should treat PARTIALLY_FILLED and NEW as still open, reconcile fills via execution reports, and not assume a status is final until FILLED/CANCELED/EXPIRED. Retries must check the order status first to avoid duplicates."
      },
      {
        "q": "What is EXPIRED_IN_MATCH?",
        "a": "Self-trade prevention: the order expired because it would have matched your own order."
      },
      {
        "q": "Does CANCELED mean no fills?",
        "a": "No; a partially filled order that is canceled keeps its partial fills."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-api-key-inactive-deleted.html",
        "t": "Why did my Binance API key stop working or disappear?",
        "d": "Binance.com no longer strips trading permission just for a 90-day pause — that 2021 rule ended on 24 October 2023 — so a key that stops…"
      },
      {
        "h": "/qa/crypto-cex-binance-api-2015-invalid-apikey-ip.html",
        "t": "What does Binance error -2015 'Invalid API-key, IP, or permissions for action' mean?",
        "d": "Binance returns -2015 on a signed endpoint when the request comes from an IP that is not on the API key's whitelist, when the key has been…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-cancel-all-open-orders",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "How do I cancel all open orders for a symbol with the exchange API?",
    "shortQ": "Binance spot: DELETE /api/v3/openOrders with symbol cancels all open orders for that symbol (without symbol, if supported, cancels all). Binance USDⓈ-M futures: DELETE /fapi/v1/allOpenOrders with symbol. Other exchanges have similar endpoints (Bybit cancelAll, OKX cancel-all-orders, Upbit DELETE /v1/orders with uuid/identifier or cancel-all via query). Bots should cancel open orders before flattening positions or changing leverage/margin mode, and handle rate limits/partial failures; a cancel-all response can include per-order errors.",
    "title": "Cancel All Orders: DELETE openOrders and allOpenOrders Endpoints | AutoCat",
    "desc": "Binance spot: DELETE /api/v3/openOrders with symbol cancels all open orders for that symbol (without symbol, if supported, cancels all).",
    "keywords": "crypto cex2 api cancel all, cex · api & bots, how do i cancel all open orders for a symbol with the exchange api",
    "lede": "Cancel-all endpoints remove resting orders from the book; they don't close positions. Each exchange has its own route and parameter requirements.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Binance spot: DELETE /api/v3/openOrders with symbol cancels all open orders for that symbol (without symbol, if supported, cancels all)."
      },
      {
        "b": "Most common cause.",
        "t": "Cancel-all is assumed to close positions too; it only cancels orders."
      },
      {
        "b": "The fix.",
        "t": "Use cancel-all per symbol before mode/leverage changes."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Cancel-all endpoints remove resting orders from the book; they don't close positions. Each exchange has its own route and parameter requirements."
        ],
        "code": {
          "lines": [
            "// Binance spot",
            "DELETE /api/v3/openOrders?symbol=BTCUSDT",
            "// Binance futures",
            "DELETE /fapi/v1/allOpenOrders?symbol=BTCUSDT",
            "// Bybit: /v5/order/cancel-all, OKX: /api/v5/trade/cancel-all-orders"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Cancel-all is assumed to close positions too; it only cancels orders.",
          "The symbol parameter is omitted for an endpoint that requires it.",
          "Rate limits are ignored when canceling many orders in a loop."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use cancel-all per symbol before mode/leverage changes.",
          "Then verify open orders via the orders endpoint.",
          "Handle per-order errors in the response."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I cancel all open orders for a symbol with the exchange API?",
        "a": "Binance spot: DELETE /api/v3/openOrders with symbol cancels all open orders for that symbol (without symbol, if supported, cancels all). Binance USDⓈ-M futures: DELETE /fapi/v1/allOpenOrders with symbol. Other exchanges have similar endpoints (Bybit cancelAll, OKX cancel-all-orders, Upbit DELETE /v1/orders with uuid/identifier or cancel-all via query). Bots should cancel open orders before flattening positions or changing leverage/margin mode, and handle rate limits/partial failures; a cancel-all response can include per-order errors."
      },
      {
        "q": "Does cancel-all cancel conditional/TP-SL orders?",
        "a": "Depends on the exchange: futures conditional orders may be in a separate list; check the docs."
      },
      {
        "q": "Can I cancel by client order ID?",
        "a": "Many exchanges support cancel by clientOrderId; useful for bots."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "Why does my exchange API key read balances but fail to place an order?",
        "d": "New exchange API keys are read-only until trading permission is switched on: the key has to be given the separate Spot/Margin or Futures…"
      },
      {
        "h": "/qa/crypto-exchops-binance-2021-cancel-replace-failed.html",
        "t": "What do Binance -2021 and -2022 cancel-replace errors mean?",
        "d": "In Binance cancel-replace, -2021 means the new order would immediately trigger or execute (for example a stop price already crossed or a…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-rate-limit-weight-headers",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "How do exchange API rate-limit weight headers work?",
    "shortQ": "Exchanges return rate-limit usage in response headers so bots can pace themselves: Binance sends X-MBX-USED-WEIGHT-1M (used request weight in the last minute), X-MBX-ORDER-COUNT-10S / -1M (orders placed), and a 429/418 status when limits are exceeded. Each endpoint has a weight (e.g., depth 5-50, order 1-2); bots should track weight usage, stay below the limit (e.g., 70-80%), back off on 429, and avoid immediate retries that extend bans. WebSocket streams reduce REST weight consumption.",
    "title": "API Rate Limit Headers: X-MBX-USED-WEIGHT and Order Counts | AutoCat",
    "desc": "Exchanges return rate-limit usage in response headers so bots can pace themselves: Binance sends X-MBX-USED-WEIGHT-1M (used request weight in the last minute), X-MBX-ORDER-COUNT-10S / -1M (orders…",
    "keywords": "crypto cex2 api rate limit, cex · api & bots, how do exchange api rate-limit weight headers work",
    "lede": "The gateway counts weighted requests and order counts per IP/key; headers expose the current counters, and violating limits yields 429 (rate limit) or 418 (IP ban).",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges return rate-limit usage in response headers so bots can pace themselves: Binance sends X-MBX-USED-WEIGHT-1M (used request weight in the last minute), X-MBX-ORDER-COUNT-10S / -1M (orders placed), and a 429/418 status when limits are exceeded."
      },
      {
        "b": "Most common cause.",
        "t": "The bot retries on 429 immediately and gets banned (418)."
      },
      {
        "b": "The fix.",
        "t": "Read the weight headers and pace requests."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The gateway counts weighted requests and order counts per IP/key; headers expose the current counters, and violating limits yields 429 (rate limit) or 418 (IP ban)."
        ],
        "code": {
          "lines": [
            "// Binance headers",
            "X-MBX-USED-WEIGHT-1M",
            "X-MBX-ORDER-COUNT-10S, X-MBX-ORDER-COUNT-1M",
            "// 429 Too Many Requests, 418 IP ban",
            "// pace: stay < 80% of limit"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot retries on 429 immediately and gets banned (418).",
          "Endpoint weight (e.g., depth 1000 = weight 50) is ignored in the budget.",
          "Limits are assumed per API key only; IP-level limits also apply."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the weight headers and pace requests.",
          "Use WebSocket for market data/user events.",
          "Implement exponential backoff on 429 and stop on 418."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do exchange API rate-limit weight headers work?",
        "a": "Exchanges return rate-limit usage in response headers so bots can pace themselves: Binance sends X-MBX-USED-WEIGHT-1M (used request weight in the last minute), X-MBX-ORDER-COUNT-10S / -1M (orders placed), and a 429/418 status when limits are exceeded. Each endpoint has a weight (e.g., depth 5-50, order 1-2); bots should track weight usage, stay below the limit (e.g., 70-80%), back off on 429, and avoid immediate retries that extend bans. WebSocket streams reduce REST weight consumption."
      },
      {
        "q": "What is 418?",
        "a": "Binance returns 418 when an IP is auto-banned for continuing to exceed limits after a 429."
      },
      {
        "q": "Are weights the same for all endpoints?",
        "a": "No; each endpoint has its own weight in the API docs (e.g., order book depth weight scales with limit)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-110001-order-not-exist.html",
        "t": "Why does Bybit say 110001 order does not exist?",
        "d": "Bybit 110001 means the order could not be found or was too late to modify or cancel: it already filled, was canceled, expired or was never…"
      },
      {
        "h": "/qa/crypto-exchops-okx-50113-invalid-signature.html",
        "t": "Why does OKX return 50113 invalid signature?",
        "d": "OKX 50113 means the OK-ACCESS-SIGN HMAC signature does not match what OKX computes. The prehash string is timestamp + method + requestPath…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-hmac-sha256-signature",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "How is the Binance HMAC-SHA256 API signature built?",
    "shortQ": "For Binance, sign the request with HMAC-SHA256 using your API secret over the full parameter string (query string plus request body, if any), including the timestamp and optional recvWindow; append signature=<hex> as the last parameter and send the API key in the X-MBX-APIKEY header. Order the parameters as they appear in the query string; don't re-sort or re-encode after signing. For POST bodies, signing covers query string + body in the order they are sent (Binance's docs specify concatenation). Errors 1022 (-1022) mean signature mismatch.",
    "title": "Binance API Signature: HMAC-SHA256 Over Query String + Timestamp | AutoCat",
    "desc": "For Binance, sign the request with HMAC-SHA256 using your API secret over the full parameter string (query string plus request body, if any), including the timestamp and optional recvWindow; append…",
    "keywords": "crypto cex2 api hmac sha256, cex · api & bots, how is the binance hmac-sha256 api signature built",
    "lede": "The exchange recomputes the HMAC over the received parameters with your secret and compares; any difference (encoding, order, timestamp) fails.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For Binance, sign the request with HMAC-SHA256 using your API secret over the full parameter string (query string plus request body, if any), including the timestamp and optional recvWindow; append signature=<hex> as the last parameter and send the API key in the X-MBX-APIKEY header."
      },
      {
        "b": "Most common cause.",
        "t": "Parameters are sorted/encoded differently after signing and the signature mismatches."
      },
      {
        "b": "The fix.",
        "t": "Build the exact string you sign and send it unchanged."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The exchange recomputes the HMAC over the received parameters with your secret and compares; any difference (encoding, order, timestamp) fails."
        ],
        "code": {
          "lines": [
            "query = 'symbol=BTCUSDT&side=BUY&type=LIMIT&timeInForce=GTC&quantity=0.001&price=50000&timestamp=1700000000000'",
            "signature = hex(HMAC_SHA256(secret, query))",
            "url = query + '&signature=' + signature",
            "header: X-MBX-APIKEY: <apiKey>"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Parameters are sorted/encoded differently after signing and the signature mismatches.",
          "The timestamp is missing/expired and the request fails with a timestamp error.",
          "The signature is placed before other params or the wrong secret is used."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Build the exact string you sign and send it unchanged.",
          "Include timestamp and recvWindow.",
          "Use the official SDK or a well-tested signing helper."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the Binance HMAC-SHA256 API signature built?",
        "a": "For Binance, sign the request with HMAC-SHA256 using your API secret over the full parameter string (query string plus request body, if any), including the timestamp and optional recvWindow; append signature=<hex> as the last parameter and send the API key in the X-MBX-APIKEY header. Order the parameters as they appear in the query string; don't re-sort or re-encode after signing. For POST bodies, signing covers query string + body in the order they are sent (Binance's docs specify concatenation). Errors 1022 (-1022) mean signature mismatch."
      },
      {
        "q": "Does the API key go in the query?",
        "a": "No. Binance expects the API key in the X-MBX-APIKEY HTTP header, not in the query string; the signature goes in the query/body."
      },
      {
        "q": "What is recvWindow?",
        "a": "A millisecond window (default 5000) within which the request timestamp must arrive; increase slightly if your clock/latency requires."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-51008-insufficient-balance.html",
        "t": "How do I fix OKX 51008 insufficient balance on an order?",
        "d": "OKX 51008 means the account does not have enough available balance of the needed currency to place the order. Check whether the funds sit…"
      },
      {
        "h": "/qa/crypto-sec-leaked-api-key-response.html",
        "t": "My exchange API key leaked — what do I do first, and can funds be stolen?",
        "d": "Delete the key in the exchange's API Management immediately — a leaked key is only the API key, so if withdrawals were never enabled and an…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-ed25519-key-okx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "Does OKX support Ed25519 or RSA API keys instead of HMAC?",
    "shortQ": "OKX supports API keys with HMAC-SHA256 (symmetric secret), RSA (asymmetric key pair) and Ed25519 signature types; you choose the type when creating the key. For RSA/Ed25519, you keep the private key offline and register the public key with OKX; requests are signed with the private key (SHA-256 for RSA; Ed25519 signs the prehash of timestamp+method+path+body). RSA signers must use PKCS#8 keys and set the OK-ACCESS-SIGN header as base64. HMAC uses the API key secret. Choose based on your security needs and library support.",
    "title": "OKX API Keys: HMAC, RSA and Ed25519 Signature Types | AutoCat",
    "desc": "OKX supports API keys with HMAC-SHA256 (symmetric secret), RSA (asymmetric key pair) and Ed25519 signature types; you choose the type when creating the key.",
    "keywords": "crypto cex2 api ed25519 key, cex · api & bots, does okx support ed25519 or rsa api keys instead of hmac",
    "lede": "Asymmetric keys avoid storing a symmetric secret on the server; the exchange verifies with the registered public key.",
    "short": [
      {
        "b": "The short answer.",
        "t": "OKX supports API keys with HMAC-SHA256 (symmetric secret), RSA (asymmetric key pair) and Ed25519 signature types; you choose the type when creating the key."
      },
      {
        "b": "Most common cause.",
        "t": "The prehash string order or body differs and the signature fails."
      },
      {
        "b": "The fix.",
        "t": "Choose Ed25519/RSA for higher security where supported."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Asymmetric keys avoid storing a symmetric secret on the server; the exchange verifies with the registered public key."
        ],
        "code": {
          "lines": [
            "// OKX request signing string",
            "timestamp + method + requestPath + body",
            "HMAC: base64(HMAC_SHA256(secret, prehash))",
            "RSA: base64(RSA_PKCS1_v1_5_SHA256(privateKey, prehash))",
            "Ed25519: sign prehash (check OKX docs)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The prehash string order or body differs and the signature fails.",
          "The RSA key is in the wrong format (PKCS#1 vs PKCS#8).",
          "The API key's passphrase header is missing (OKX requires OK-ACCESS-PASSPHRASE)."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Choose Ed25519/RSA for higher security where supported.",
          "Follow OKX's exact prehash/signing spec and test with the demo environment.",
          "Include OK-ACCESS-KEY, SIGN, TIMESTAMP, PASSPHRASE headers."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does OKX support Ed25519 or RSA API keys instead of HMAC?",
        "a": "OKX supports API keys with HMAC-SHA256 (symmetric secret), RSA (asymmetric key pair) and Ed25519 signature types; you choose the type when creating the key. For RSA/Ed25519, you keep the private key offline and register the public key with OKX; requests are signed with the private key (SHA-256 for RSA; Ed25519 signs the prehash of timestamp+method+path+body). RSA signers must use PKCS#8 keys and set the OK-ACCESS-SIGN header as base64. HMAC uses the API key secret. Choose based on your security needs and library support."
      },
      {
        "q": "Is HMAC less secure than RSA/Ed25519?",
        "a": "HMAC stores a shared secret on the server; asymmetric keys reduce exposure if the server is compromised (the private key is still sensitive)."
      },
      {
        "q": "Does OKX demo trading use separate keys?",
        "a": "Yes; demo keys are environment-specific and not valid on production."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-50102-timestamp-expired.html",
        "t": "How do I fix OKX error 50102 timestamp request expired?",
        "d": "OKX 50102 means the OK-ACCESS-TIMESTAMP header is too far from OKX server time, typically more than 30 seconds off. The timestamp must be…"
      },
      {
        "h": "/qa/crypto-listing-cex-api-market-data.html",
        "t": "How do exchanges add my token to their market data API?",
        "d": "Once trading starts, the exchange publishes the new market through its symbols or instruments API with the pair name, the tick size, the…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-passphrase-header-okx-kucoin",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "How does the API passphrase work on OKX and KuCoin?",
    "shortQ": "OKX and KuCoin require an API passphrase in addition to the API key and secret: OKX sends it in the OK-ACCESS-PASSPHRASE header, KuCoin in the KC-API-PASSPHRASE header (for KuCoin v2, the passphrase is HMAC-signed in some cases). The passphrase is set when you create the API key and is not changeable later except by creating a new key; it's different from your login password. Missing or wrong passphrase returns an error (OKX 50105/50111, KuCoin 400004/400005 depending on the code) and is a common cause of auth failures.",
    "title": "OKX/KuCoin API Passphrase: Header and Creation-Time Password | AutoCat",
    "desc": "OKX and KuCoin require an API passphrase in addition to the API key and secret: OKX sends it in the OK-ACCESS-PASSPHRASE header, KuCoin in the KC-API-PASSPHRASE header (for KuCoin v2, the passphrase…",
    "keywords": "crypto cex2 api passphrase header, cex · api & bots, how does the api passphrase work on okx and kucoin",
    "lede": "Exchanges add a third credential (key + secret + passphrase) to protect API access; the passphrase is part of the auth headers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "OKX and KuCoin require an API passphrase in addition to the API key and secret: OKX sends it in the OK-ACCESS-PASSPHRASE header, KuCoin in the KC-API-PASSPHRASE header (for KuCoin v2, the passphrase is HMAC-signed in some cases)."
      },
      {
        "b": "Most common cause.",
        "t": "The login password is used as the passphrase and auth fails."
      },
      {
        "b": "The fix.",
        "t": "Store the passphrase separately with the key."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Exchanges add a third credential (key + secret + passphrase) to protect API access; the passphrase is part of the auth headers."
        ],
        "code": {
          "lines": [
            "// OKX headers",
            "OK-ACCESS-KEY, OK-ACCESS-SIGN, OK-ACCESS-TIMESTAMP, OK-ACCESS-PASSPHRASE",
            "// KuCoin headers",
            "KC-API-KEY, KC-API-SIGN, KC-API-TIMESTAMP, KC-API-PASSPHRASE, KC-API-KEY-VERSION",
            "// passphrase set at key creation"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The login password is used as the passphrase and auth fails.",
          "The passphrase header is missing or has trailing spaces.",
          "KuCoin key version 2 requires a signed passphrase; v1 uses plain."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Store the passphrase separately with the key.",
          "Use the correct header names/versions per exchange.",
          "Create a new API key if the passphrase is lost."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the API passphrase work on OKX and KuCoin?",
        "a": "OKX and KuCoin require an API passphrase in addition to the API key and secret: OKX sends it in the OK-ACCESS-PASSPHRASE header, KuCoin in the KC-API-PASSPHRASE header (for KuCoin v2, the passphrase is HMAC-signed in some cases). The passphrase is set when you create the API key and is not changeable later except by creating a new key; it's different from your login password. Missing or wrong passphrase returns an error (OKX 50105/50111, KuCoin 400004/400005 depending on the code) and is a common cause of auth failures."
      },
      {
        "q": "Can I reset an API passphrase?",
        "a": "No; you create a new API key with a new passphrase and delete the old one."
      },
      {
        "q": "Is the passphrase the same as 2FA?",
        "a": "No; it's an API credential, separate from your account's 2FA codes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-listing-cex-api-market-data.html",
        "t": "How do exchanges add my token to their market data API?",
        "d": "Once trading starts, the exchange publishes the new market through its symbols or instruments API with the pair name, the tick size, the…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-110017-reduce-only-zero.html",
        "t": "Why does Bybit reject a reduce-only order with 110017?",
        "d": "Bybit 110017 means the order quantity would be truncated to zero after applying the symbol's quantity step or minimum order size. It…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-user-data-stream-listen",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "How do I subscribe to private account events (fills, balances) via WebSocket?",
    "shortQ": "Private WebSocket streams need authentication: Binance uses a listenKey created via REST (userDataStream) and kept alive every 30 minutes; other exchanges (Bybit v5, OKX v5) let you subscribe with the API key/secret to a 'private' channel (Bybit: auth on connect; OKX: login request with API key + passphrase + sign). Events include order updates/fills, balance changes and position updates. Reconnect logic must resubscribe and reconcile state via REST because events during the gap are lost.",
    "title": "Private WebSocket: listenKey, User Data Stream and Reconnects | AutoCat",
    "desc": "Private WebSocket streams need authentication: Binance uses a listenKey created via REST (userDataStream) and kept alive every 30 minutes; other exchanges (Bybit v5, OKX v5) let you subscribe with…",
    "keywords": "crypto cex2 api user data, cex · api & bots, how do i subscribe to private account events (fills, balances) via websocket",
    "lede": "The exchange routes account events to your authenticated session; private streams require credentials in the handshake/listenKey.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Private WebSocket streams need authentication: Binance uses a listenKey created via REST (userDataStream) and kept alive every 30 minutes; other exchanges (Bybit v5, OKX v5) let you subscribe with the API key/secret to a 'private' channel (Bybit: auth on connect; OKX: login request with API key + passphrase + sign)."
      },
      {
        "b": "Most common cause.",
        "t": "Private events are subscribed on the public stream without auth and nothing arrives."
      },
      {
        "b": "The fix.",
        "t": "Follow each exchange's auth flow for private streams."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The exchange routes account events to your authenticated session; private streams require credentials in the handshake/listenKey."
        ],
        "code": {
          "lines": [
            "// Binance: create listenKey -> ws/.../<listenKey>, keepalive every 30m",
            "// Bybit: ws.private -> op auth {apiKey, expires, signature}",
            "// OKX: {op:'login', args:[apiKey, passphrase, timestamp, sign]}",
            "// channels: order/execution/balance/position"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Private events are subscribed on the public stream without auth and nothing arrives.",
          "The listenKey expires and events stop.",
          "State isn't reconciled after reconnect and fills are missed."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Follow each exchange's auth flow for private streams.",
          "Keepalive and resubscribe on reconnect.",
          "Reconcile via REST after reconnects and at intervals."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I subscribe to private account events (fills, balances) via WebSocket?",
        "a": "Private WebSocket streams need authentication: Binance uses a listenKey created via REST (userDataStream) and kept alive every 30 minutes; other exchanges (Bybit v5, OKX v5) let you subscribe with the API key/secret to a 'private' channel (Bybit: auth on connect; OKX: login request with API key + passphrase + sign). Events include order updates/fills, balance changes and position updates. Reconnect logic must resubscribe and reconcile state via REST because events during the gap are lost."
      },
      {
        "q": "Are fills guaranteed to be delivered?",
        "a": "No; delivery is best-effort; always reconcile via REST (order history, balances)."
      },
      {
        "q": "Should I use one stream per sub-account?",
        "a": "Yes. Each sub-account and API key has its own authentication and receives only its own account events on its private stream."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1015-too-many-orders.html",
        "t": "What triggers Binance -1015 TOO_MANY_ORDERS and how long is the block?",
        "d": "Binance -1015 TOO_MANY_ORDERS fires when your account sends more new orders than allowed in a short interval, or exceeds daily order…"
      },
      {
        "h": "/qa/crypto-exchops-okx-50102-timestamp-expired.html",
        "t": "How do I fix OKX error 50102 timestamp request expired?",
        "d": "OKX 50102 means the OK-ACCESS-TIMESTAMP header is too far from OKX server time, typically more than 30 seconds off. The timestamp must be…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-ws-ping-pong-keepalive",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "Why does my exchange WebSocket disconnect after a few minutes?",
    "shortQ": "Exchange WebSockets disconnect idle or non-responsive connections: the server sends ping frames and expects pong frames (browsers respond automatically; custom clients must respond or send their own ping), and some venues also require an application-level ping/heartbeat message (e.g., JSON ping every 15-30 seconds) or close connections after 24 hours regardless. Binance spot sends pings about every 3 minutes and disconnects if no pong within 10 minutes; futures ping more frequently. Implement reconnect with backoff and resubscribe on every close.",
    "title": "WebSocket Ping/Pong: Exchange Heartbeats and Idle Timeouts | AutoCat",
    "desc": "Exchange WebSockets disconnect idle or non-responsive connections: the server sends ping frames and expects pong frames (browsers respond automatically; custom clients must respond or send their own…",
    "keywords": "crypto cex2 api ws ping, cex · api & bots, why does my exchange websocket disconnect after a few minutes",
    "lede": "Heartbeat frames verify the peer is alive; missing pongs or excessive idle time cause the server to drop the connection.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchange WebSockets disconnect idle or non-responsive connections: the server sends ping frames and expects pong frames (browsers respond automatically; custom clients must respond or send their own ping), and some venues also require an application-level ping/heartbeat message (e.g., JSON ping every 15-30 seconds) or close connections after 24 hours regardless."
      },
      {
        "b": "Most common cause.",
        "t": "A custom client doesn't respond to pings and gets disconnected."
      },
      {
        "b": "The fix.",
        "t": "Respond to ping frames (or send app-level pings as documented)."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Heartbeat frames verify the peer is alive; missing pongs or excessive idle time cause the server to drop the connection."
        ],
        "code": {
          "lines": [
            "// respond to ws ping with pong",
            "// some venues: send JSON ping every 15-30s",
            "// reconnect: exponential backoff + resubscribe",
            "// 24h connection lifetime limits on some exchanges"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A custom client doesn't respond to pings and gets disconnected.",
          "No reconnect logic and the bot silently stops receiving data.",
          "The ping interval is assumed the same for spot and futures."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Respond to ping frames (or send app-level pings as documented).",
          "Implement reconnect + resubscribe + state resync.",
          "Monitor data staleness (last message time)."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my exchange WebSocket disconnect after a few minutes?",
        "a": "Exchange WebSockets disconnect idle or non-responsive connections: the server sends ping frames and expects pong frames (browsers respond automatically; custom clients must respond or send their own ping), and some venues also require an application-level ping/heartbeat message (e.g., JSON ping every 15-30 seconds) or close connections after 24 hours regardless. Binance spot sends pings about every 3 minutes and disconnects if no pong within 10 minutes; futures ping more frequently. Implement reconnect with backoff and resubscribe on every close."
      },
      {
        "q": "Does the browser need to handle ping?",
        "a": "Browsers automatically reply with pong; Node/Python clients need explicit handling."
      },
      {
        "q": "Do connections expire even if active?",
        "a": "Some exchanges close connections after 24 hours; reconnect periodically."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "Why does my exchange API key read balances but fail to place an order?",
        "d": "New exchange API keys are read-only until trading permission is switched on: the key has to be given the separate Spot/Margin or Futures…"
      },
      {
        "h": "/qa/crypto-listing-cex-api-market-data.html",
        "t": "How do exchanges add my token to their market data API?",
        "d": "Once trading starts, the exchange publishes the new market through its symbols or instruments API with the pair name, the tick size, the…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-clock-skew-recvwindow",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "Why do I get timestamp or recvWindow errors from the exchange API?",
    "shortQ": "Signed requests include a timestamp (ms) and often a recvWindow (how long after the timestamp the request is accepted). If your server's clock is off by more than the window (default 5000 ms on Binance), the exchange rejects with -1021 'timestamp outside recvWindow' (OKX 50102, Bybit 10002). Fix by syncing the server clock (NTP/chrony) and using the exchange's server time endpoint (e.g., /api/v3/time) to measure the offset; keep recvWindow modest (5000-10000 ms) to limit replay risk. Persistent errors mean clock drift or high latency.",
    "title": "API Timestamp Errors: Clock Skew and recvWindow Tuning | AutoCat",
    "desc": "Signed requests include a timestamp (ms) and often a recvWindow (how long after the timestamp the request is accepted).",
    "keywords": "crypto cex2 api clock skew, cex · api & bots, why do i get timestamp or recvwindow errors from the exchange api",
    "lede": "The exchange compares your timestamp with its server time using recvWindow; it also protects against replay with the short window.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Signed requests include a timestamp (ms) and often a recvWindow (how long after the timestamp the request is accepted)."
      },
      {
        "b": "Most common cause.",
        "t": "The server clock drifts (VM) and timestamps are off by seconds."
      },
      {
        "b": "The fix.",
        "t": "Sync with NTP and/or compute the server time offset."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The exchange compares your timestamp with its server time using recvWindow; it also protects against replay with the short window."
        ],
        "code": {
          "lines": [
            "// measure offset",
            "GET /api/v3/time -> serverTime",
            "offset = serverTime - localTime",
            "timestamp = localTime + offset",
            "recvWindow: 5000 (default) / 10000"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The server clock drifts (VM) and timestamps are off by seconds.",
          "recvWindow is set to 60000 and increases replay risk without fixing a bad clock.",
          "The timestamp is in seconds instead of milliseconds."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Sync with NTP and/or compute the server time offset.",
          "Keep recvWindow small.",
          "Log timestamps to debug skew."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I get timestamp or recvWindow errors from the exchange API?",
        "a": "Signed requests include a timestamp (ms) and often a recvWindow (how long after the timestamp the request is accepted). If your server's clock is off by more than the window (default 5000 ms on Binance), the exchange rejects with -1021 'timestamp outside recvWindow' (OKX 50102, Bybit 10002). Fix by syncing the server clock (NTP/chrony) and using the exchange's server time endpoint (e.g., /api/v3/time) to measure the offset; keep recvWindow modest (5000-10000 ms) to limit replay risk. Persistent errors mean clock drift or high latency."
      },
      {
        "q": "What is recvWindow?",
        "a": "The validity window after the timestamp during which the exchange accepts the request."
      },
      {
        "q": "Can a huge recvWindow fix errors?",
        "a": "Only symptomatically; it weakens replay protection. Fix the clock instead."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-51020-min-order-size.html",
        "t": "What does OKX 51020 order amount below minimum mean?",
        "d": "OKX 51020 means your order size is below the instrument's minimum or does not follow its lot size or precision rules. Fetch the instrument…"
      },
      {
        "h": "/qa/crypto-portfolio-tax-tool-readonly-api-key.html",
        "t": "Is it safe to give a tax tool a read-only exchange API key?",
        "d": "It can be reasonably safe if you create a dedicated read-only API key with no trade or withdrawal permissions, enable IP restrictions if…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-testnet-faucet-funds",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "Where do I get test funds for exchange API testnets?",
    "shortQ": "Each exchange runs its own testnet/demo environment with free test funds: Binance testnet has a faucet page for spot/futures test USDT (e.g., testnet.binancefuture.com faucet), Bybit has a testnet with a faucet (testnet.bybit.com), OKX has a demo trading environment (demo API keys and demo funds). Register a separate testnet account, create testnet API keys, and use the testnet base URLs; test funds are periodically reset and have no value. Don't reuse production keys on test endpoints.",
    "title": "Exchange Testnet Faucets: Binance, Bybit, OKX Test Funds | AutoCat",
    "desc": "Each exchange runs its own testnet/demo environment with free test funds: Binance testnet has a faucet page for spot/futures test USDT (e.g., testnet.binancefuture.com faucet), Bybit has a testnet…",
    "keywords": "crypto cex2 api testnet faucet, cex · api & bots, where do i get test funds for exchange api testnets",
    "lede": "Testnets/demo environments mirror the API with separate accounts, funds and URLs; they may have thinner books and different behavior.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Each exchange runs its own testnet/demo environment with free test funds: Binance testnet has a faucet page for spot/futures test USDT (e.g., testnet.binancefuture.com faucet), Bybit has a testnet with a faucet (testnet.bybit.com), OKX has a demo trading environment (demo API keys and demo funds)."
      },
      {
        "b": "Most common cause.",
        "t": "Testnet keys are used on production URLs or vice versa."
      },
      {
        "b": "The fix.",
        "t": "Register separately and use testnet keys + URLs."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Testnets/demo environments mirror the API with separate accounts, funds and URLs; they may have thinner books and different behavior."
        ],
        "code": {
          "lines": [
            "// Binance: testnet.binance.vision (spot), testnet.binancefuture.com (futures)",
            "// Bybit: testnet.bybit.com",
            "// OKX: demo trading (demo API keys, x-simulated-trading: 1 header)",
            "// faucets: test USDT, periodic resets"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Testnet keys are used on production URLs or vice versa.",
          "Testnet liquidity/behavior is assumed to match production.",
          "Faucet funds are expected to persist."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Register separately and use testnet keys + URLs.",
          "Test order flows and error handling.",
          "Re-test on production with tiny size before scaling."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where do I get test funds for exchange API testnets?",
        "a": "Each exchange runs its own testnet/demo environment with free test funds: Binance testnet has a faucet page for spot/futures test USDT (e.g., testnet.binancefuture.com faucet), Bybit has a testnet with a faucet (testnet.bybit.com), OKX has a demo trading environment (demo API keys and demo funds). Register a separate testnet account, create testnet API keys, and use the testnet base URLs; test funds are periodically reset and have no value. Don't reuse production keys on test endpoints."
      },
      {
        "q": "Does OKX demo need a special header?",
        "a": "OKX demo trading uses a simulated-trading header (x-simulated-trading: 1) with demo API keys; check the docs."
      },
      {
        "q": "Are testnet funds real?",
        "a": "No. Testnet and faucet funds are test tokens with no real value and cannot be withdrawn or moved to mainnet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-listing-cex-api-market-data.html",
        "t": "How do exchanges add my token to their market data API?",
        "d": "Once trading starts, the exchange publishes the new market through its symbols or instruments API with the pair name, the tick size, the…"
      },
      {
        "h": "/qa/crypto-exchops-binance-1003-too-many-requests.html",
        "t": "Why does Binance return -1003 TOO_MANY_REQUESTS and how is weight counted?",
        "d": "Binance -1003 means your IP or account exceeded the request weight or rate limit for the interval. Each endpoint has a weight listed in the…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-key-permissions-trade-only",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "What permissions should a trading bot's API key have?",
    "shortQ": "A bot API key should have the minimum permissions: enable spot/futures trading (and reading balances/orders) but disable withdrawals, transfers and any account-management rights. Restrict the key to your server's IP addresses (IP whitelist) and, where supported, bind it to a sub-account so a compromised key can't touch your main funds. Never use a master key with withdrawal enabled in a bot; if leaked, an attacker could drain the account in seconds. Rotate keys periodically and monitor order/withdrawal logs.",
    "title": "API Key Permissions: Trade-Only, No Withdrawal, IP Whitelist | AutoCat",
    "desc": "A bot API key should have the minimum permissions: enable spot/futures trading (and reading balances/orders) but disable withdrawals, transfers and any account-management rights.",
    "keywords": "crypto cex2 api key permissions, cex · api & bots, what permissions should a trading bot's api key have",
    "lede": "API keys carry scoped permissions; the exchange enforces them per endpoint (e.g., withdrawal endpoints require withdraw permission).",
    "short": [
      {
        "b": "The short answer.",
        "t": "A bot API key should have the minimum permissions: enable spot/futures trading (and reading balances/orders) but disable withdrawals, transfers and any account-management rights."
      },
      {
        "b": "Most common cause.",
        "t": "A key with withdrawal permission is used for trading and leaked in logs."
      },
      {
        "b": "The fix.",
        "t": "Use trade-only keys on a sub-account with limited funds."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "API keys carry scoped permissions; the exchange enforces them per endpoint (e.g., withdrawal endpoints require withdraw permission)."
        ],
        "code": {
          "lines": [
            "// Binance API key permissions",
            "Enable Reading, Enable Spot/Futures Trading",
            "Disable Withdrawals, Disable Internal Transfer",
            "IP whitelist: server IP",
            "// sub-account for the bot"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A key with withdrawal permission is used for trading and leaked in logs.",
          "IP whitelist is off and the key works from anywhere.",
          "The key is committed to a public repository."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use trade-only keys on a sub-account with limited funds.",
          "Whitelist IPs and rotate keys.",
          "Store secrets in a manager, not in code."
        ]
      }
    ],
    "faq": [
      {
        "q": "What permissions should a trading bot's API key have?",
        "a": "A bot API key should have the minimum permissions: enable spot/futures trading (and reading balances/orders) but disable withdrawals, transfers and any account-management rights. Restrict the key to your server's IP addresses (IP whitelist) and, where supported, bind it to a sub-account so a compromised key can't touch your main funds. Never use a master key with withdrawal enabled in a bot; if leaked, an attacker could drain the account in seconds. Rotate keys periodically and monitor order/withdrawal logs."
      },
      {
        "q": "Can a trade-only key move funds out?",
        "a": "It can't withdraw, but it could place bad trades or transfer if transfer permission is enabled — keep both disabled."
      },
      {
        "q": "Are sub-account keys better?",
        "a": "Yes. Keeping the bot on a sub-account with limited funds isolates the damage: a leaked key can only reach what is in that sub-account."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-leaked-api-key-response.html",
        "t": "My exchange API key leaked — what do I do first, and can funds be stolen?",
        "d": "Delete the key in the exchange's API Management immediately — a leaked key is only the API key, so if withdrawals were never enabled and an…"
      },
      {
        "h": "/qa/crypto-portfolio-tax-tool-readonly-api-key.html",
        "t": "Is it safe to give a tax tool a read-only exchange API key?",
        "d": "It can be reasonably safe if you create a dedicated read-only API key with no trade or withdrawal permissions, enable IP restrictions if…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-key-ip-whitelist-change",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "Why did my API key stop working after I changed my server IP?",
    "shortQ": "If you enabled IP whitelisting on an API key, requests from any other IP are rejected (Binance -2015 'Invalid API-key, IP, or permissions for action', OKX 50110 'IP not in whitelist', Bybit 10005/10010). When your server's IP changes (cloud restart, new host, NAT), either update the whitelist in the exchange's API management page with the new IP (requires 2FA/email confirmation) or move to a static/elastic IP. Avoid disabling the whitelist to fix it; instead reserve a fixed egress IP.",
    "title": "API IP Whitelist: Updating Allowed IPs and Common Errors | AutoCat",
    "desc": "If you enabled IP whitelisting on an API key, requests from any other IP are rejected (Binance -2015 'Invalid API-key, IP, or permissions for action', OKX 50110 'IP not in whitelist', Bybit…",
    "keywords": "crypto cex2 api key ip, cex · api & bots, why did my api key stop working after i changed my server ip",
    "lede": "The exchange checks the request source IP against the key's whitelist before authenticating; a mismatch rejects the request.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If you enabled IP whitelisting on an API key, requests from any other IP are rejected (Binance -2015 'Invalid API-key, IP, or permissions for action', OKX 50110 'IP not in whitelist', Bybit 10005/10010)."
      },
      {
        "b": "Most common cause.",
        "t": "The whitelist is removed to fix the error, leaving the key open."
      },
      {
        "b": "The fix.",
        "t": "Use a static/elastic IP for the bot server."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The exchange checks the request source IP against the key's whitelist before authenticating; a mismatch rejects the request."
        ],
        "code": {
          "lines": [
            "// errors",
            "Binance: -2015 Invalid API-key, IP, or permissions",
            "OKX: 50110 IP not in whitelist",
            "// fix: add new IP to the key's whitelist; use static egress IP"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The whitelist is removed to fix the error, leaving the key open.",
          "The server uses multiple egress IPs (IPv4/IPv6) and only one is whitelisted.",
          "The IP was entered in CIDR/incorrect format."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a static/elastic IP for the bot server.",
          "Update the whitelist with the new IP (2FA).",
          "Whitelist all egress IPs the server may use (IPv4 and IPv6)."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my API key stop working after I changed my server IP?",
        "a": "If you enabled IP whitelisting on an API key, requests from any other IP are rejected (Binance -2015 'Invalid API-key, IP, or permissions for action', OKX 50110 'IP not in whitelist', Bybit 10005/10010). When your server's IP changes (cloud restart, new host, NAT), either update the whitelist in the exchange's API management page with the new IP (requires 2FA/email confirmation) or move to a static/elastic IP. Avoid disabling the whitelist to fix it; instead reserve a fixed egress IP."
      },
      {
        "q": "Does IP whitelisting break serverless functions?",
        "a": "Yes. Serverless or auto-scaling servers with changing egress IPs will fail the whitelist check; use a fixed NAT gateway or static IP."
      },
      {
        "q": "How many IPs can I whitelist?",
        "a": "Each exchange caps the number of whitelisted IPs per key (often around 20 to 50); check the specific exchange documentation for the current limit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1015-too-many-orders.html",
        "t": "What triggers Binance -1015 TOO_MANY_ORDERS and how long is the block?",
        "d": "Binance -1015 TOO_MANY_ORDERS fires when your account sends more new orders than allowed in a short interval, or exceeds daily order…"
      },
      {
        "h": "/qa/crypto-exchops-bithumb-api-jwt-v2-migrate.html",
        "t": "How do I migrate to Bithumb's new API v2 authentication?",
        "d": "Bithumb's newer API moves to JWT-based authentication and updated endpoint paths, replacing the legacy API key plus signature headers.…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-readonly-key-tax-tool",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "Is a read-only API key safe to connect to a tax or portfolio tool?",
    "shortQ": "Tax/portfolio tools often ask you to connect an exchange API key for automatic trade import; use a key with only 'Read' permission (no trading, no withdrawals), IP-whitelist it to the tool's published IPs if allowed, and revoke it after the sync. A read-only key can't move funds but exposes your balances, trades and account details — so prefer tools with strong security and avoid keys with trading permission. Some tools also support CSV import, which avoids giving any API access.",
    "title": "Read-Only API Keys for Tax Tools: Permissions and Risks | AutoCat",
    "desc": "Tax/portfolio tools often ask you to connect an exchange API key for automatic trade import; use a key with only 'Read' permission (no trading, no withdrawals), IP-whitelist it to the tool's…",
    "keywords": "crypto cex2 api readonly key, cex · api & bots, is a read-only api key safe to connect to a tax or portfolio tool",
    "lede": "Read-only keys grant data access (balances/orders) without moving funds; privacy and third-party security still matter.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Tax/portfolio tools often ask you to connect an exchange API key for automatic trade import; use a key with only 'Read' permission (no trading, no withdrawals), IP-whitelist it to the tool's published IPs if allowed, and revoke it after the sync."
      },
      {
        "b": "Most common cause.",
        "t": "A full-permission key is handed to a tax tool."
      },
      {
        "b": "The fix.",
        "t": "Use read-only keys and revoke them after use."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Read-only keys grant data access (balances/orders) without moving funds; privacy and third-party security still matter."
        ],
        "code": {
          "lines": [
            "// create key: Read-only (no trade, no withdraw)",
            "// IP whitelist to the tool's IPs if provided",
            "// revoke after sync; CSV import alternative"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A full-permission key is handed to a tax tool.",
          "The key stays active indefinitely.",
          "The tool's API is a phishing copy of a known service."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use read-only keys and revoke them after use.",
          "Check the tool is reputable and where data is stored.",
          "Prefer CSV import if you want zero API access."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a read-only API key safe to connect to a tax or portfolio tool?",
        "a": "Tax/portfolio tools often ask you to connect an exchange API key for automatic trade import; use a key with only 'Read' permission (no trading, no withdrawals), IP-whitelist it to the tool's published IPs if allowed, and revoke it after the sync. A read-only key can't move funds but exposes your balances, trades and account details — so prefer tools with strong security and avoid keys with trading permission. Some tools also support CSV import, which avoids giving any API access."
      },
      {
        "q": "Can a read-only key place orders?",
        "a": "No. A read-only key can only read balances, orders and trade history; it cannot place orders or withdraw funds."
      },
      {
        "q": "Does a read-only key expose my holdings to the tool?",
        "a": "Yes; the tool can see balances and trades, so choose a trusted provider."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-1003-too-many-requests.html",
        "t": "Why does Binance return -1003 TOO_MANY_REQUESTS and how is weight counted?",
        "d": "Binance -1003 means your IP or account exceeded the request weight or rate limit for the interval. Each endpoint has a weight listed in the…"
      },
      {
        "h": "/qa/crypto-cex-binance-api-2015-invalid-apikey-ip.html",
        "t": "What does Binance error -2015 'Invalid API-key, IP, or permissions for action' mean?",
        "d": "Binance returns -2015 on a signed endpoint when the request comes from an IP that is not on the API key's whitelist, when the key has been…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-request-timeout-idempotency",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "How do I retry exchange API orders safely without duplicating them?",
    "shortQ": "Network timeouts after sending an order can leave the order created without the bot knowing. Make retries idempotent: assign a unique clientOrderId (newClientOrderId) per intended order, and on timeout/unknown response query the order by clientOrderId or list open orders before retrying. If the order exists, don't resend; if it doesn't, resend with the same or a new clientOrderId (exchanges reject duplicate clientOrderIds). Also use the order's response (status/orderId) when available, and log everything.",
    "title": "Idempotent Order Retries: clientOrderId and Status Checks | AutoCat",
    "desc": "Network timeouts after sending an order can leave the order created without the bot knowing.",
    "keywords": "crypto cex2 api request timeout, cex · api & bots, how do i retry exchange api orders safely without duplicating them",
    "lede": "The exchange stores clientOrderId with the order; querying by it resolves whether the order was created. Duplicate clientOrderId is rejected.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Network timeouts after sending an order can leave the order created without the bot knowing."
      },
      {
        "b": "Most common cause.",
        "t": "A blind retry creates two orders and doubles the position."
      },
      {
        "b": "The fix.",
        "t": "Use unique deterministic clientOrderIds."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "The exchange stores clientOrderId with the order; querying by it resolves whether the order was created. Duplicate clientOrderId is rejected."
        ],
        "code": {
          "lines": [
            "// send",
            "newClientOrderId = 'mybot-<uuid>'",
            "// on timeout: GET /api/v3/order?origClientOrderId=...",
            "// if not found -> retry; if found -> use it",
            "// don't resend blindly"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A blind retry creates two orders and doubles the position.",
          "A new clientOrderId is generated for each retry, making reconciliation hard.",
          "A response timeout is assumed to mean failure."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use unique deterministic clientOrderIds.",
          "Check order existence before retrying.",
          "Reconcile positions/orders after any error."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I retry exchange API orders safely without duplicating them?",
        "a": "Network timeouts after sending an order can leave the order created without the bot knowing. Make retries idempotent: assign a unique clientOrderId (newClientOrderId) per intended order, and on timeout/unknown response query the order by clientOrderId or list open orders before retrying. If the order exists, don't resend; if it doesn't, resend with the same or a new clientOrderId (exchanges reject duplicate clientOrderIds). Also use the order's response (status/orderId) when available, and log everything."
      },
      {
        "q": "What if the clientOrderId is already used?",
        "a": "The exchange rejects the duplicate; query the existing order to see its status."
      },
      {
        "q": "Does every exchange support clientOrderId?",
        "a": "Most major exchanges do (Bybit orderLinkId, OKX clOrdId); check naming/length rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-okx-51020-min-order-size.html",
        "t": "What does OKX 51020 order amount below minimum mean?",
        "d": "OKX 51020 means your order size is below the instrument's minimum or does not follow its lot size or precision rules. Fetch the instrument…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-110001-order-not-exist.html",
        "t": "Why does Bybit say 110001 order does not exist?",
        "d": "Bybit 110001 means the order could not be found or was too late to modify or cancel: it already filled, was canceled, expired or was never…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-order-reject-post-only",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "Why does my post-only order come back EXPIRED or rejected on the API?",
    "shortQ": "Post-only (maker-only) orders are designed to rest in the book; if the limit price would immediately match an opposite order (e.g., a buy at or above the best ask), the exchange cancels/rejects it — often returning status EXPIRED (Binance) or an error code (Bybit 110017/other venues). Bots that want maker fees should price one tick away from the market (buy below best bid, sell above best ask), check the book before sending, and handle the EXPIRED status as normal (not a failure) rather than retrying blindly at the same price.",
    "title": "Post-Only Order Rejected: Why Maker-Only Orders Expire | AutoCat",
    "desc": "Post-only (maker-only) orders are designed to rest in the book; if the limit price would immediately match an opposite order (e.g., a buy at or above the best ask), the exchange cancels/rejects it —…",
    "keywords": "crypto cex2 api order reject, cex · api & bots, why does my post-only order come back expired or rejected on the api",
    "lede": "The matching engine checks whether a post-only order crosses the book; if so, it prevents taking liquidity by expiring the order.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Post-only (maker-only) orders are designed to rest in the book; if the limit price would immediately match an opposite order (e.g., a buy at or above the best ask), the exchange cancels/rejects it — often returning status EXPIRED (Binance) or an error code (Bybit 110017/other venues)."
      },
      {
        "b": "Most common cause.",
        "t": "A post-only buy is priced at the ask and is immediately expired."
      },
      {
        "b": "The fix.",
        "t": "Price one tick inside the book to rest as maker."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "The matching engine checks whether a post-only order crosses the book; if so, it prevents taking liquidity by expiring the order."
        ],
        "code": {
          "lines": [
            "// post-only (LIMIT_MAKER / ALO / postOnly)",
            "buy price < bestAsk (ideally <= bestBid)",
            "sell price > bestBid (ideally >= bestAsk)",
            "// reject/EXPIRED if crossing"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A post-only buy is priced at the ask and is immediately expired.",
          "The bot retries at the same crossing price in a loop.",
          "Post-only is confused with a marketable limit order."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Price one tick inside the book to rest as maker.",
          "Check the best bid/ask right before sending.",
          "Handle EXPIRED as a normal post-only outcome."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my post-only order come back EXPIRED or rejected on the API?",
        "a": "Post-only (maker-only) orders are designed to rest in the book; if the limit price would immediately match an opposite order (e.g., a buy at or above the best ask), the exchange cancels/rejects it — often returning status EXPIRED (Binance) or an error code (Bybit 110017/other venues). Bots that want maker fees should price one tick away from the market (buy below best bid, sell above best ask), check the book before sending, and handle the EXPIRED status as normal (not a failure) rather than retrying blindly at the same price."
      },
      {
        "q": "Why did my sell post-only get rejected at the bid?",
        "a": "It would cross the book and take liquidity; post-only only allows resting orders."
      },
      {
        "q": "Do post-only orders always earn rebates?",
        "a": "They earn maker fees (lower); rebates depend on the venue/tier."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-2013-no-such-order.html",
        "t": "Why does cancelling an order return Binance -2013 NO_SUCH_ORDER?",
        "d": "Binance -2013 NO_SUCH_ORDER means the orderId or origClientOrderId is not found as an open order for that symbol. The order may have filled…"
      },
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "Why does my exchange API key read balances but fail to place an order?",
        "d": "New exchange API keys are read-only until trading permission is switched on: the key has to be given the separate Spot/Margin or Futures…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-reduce-only-futures-order",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "How does reduceOnly work in futures API orders?",
    "shortQ": "In futures/derivatives APIs, reduceOnly=true marks an order as only able to reduce an existing position: if you have no position or the quantity exceeds the position, the order is capped/canceled/rejected (exchange-specific), preventing accidental opposite positions. On hedge-mode exchanges (Binance positionSide LONG/SHORT) reduceOnly interacts with the side field (it's ignored/rejected in hedge mode on Binance, where positionSide handles it). Bots should use reduceOnly for all close/stop orders and verify the position size before sending.",
    "title": "Futures reduceOnly: Close or Reduce, Never Flip Position | AutoCat",
    "desc": "In futures/derivatives APIs, reduceOnly=true marks an order as only able to reduce an existing position: if you have no position or the quantity exceeds the position, the order is…",
    "keywords": "crypto cex2 api reduce only, cex · api & bots, how does reduceonly work in futures api orders",
    "lede": "The engine checks the order against the current position and only allows reduction; this prevents flipping direction when a close order overshoots.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In futures/derivatives APIs, reduceOnly=true marks an order as only able to reduce an existing position: if you have no position or the quantity exceeds the position, the order is capped/canceled/rejected (exchange-specific), preventing accidental opposite positions."
      },
      {
        "b": "Most common cause.",
        "t": "reduceOnly is sent in hedge mode and is ignored or rejected."
      },
      {
        "b": "The fix.",
        "t": "Use reduceOnly for close/stop orders in one-way mode."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The engine checks the order against the current position and only allows reduction; this prevents flipping direction when a close order overshoots."
        ],
        "code": {
          "lines": [
            "// one-way mode",
            "POST /fapi/v1/order side=SELL reduceOnly=true quantity=posSize",
            "// hedge mode: positionSide=LONG/SHORT (reduceOnly ignored)",
            "// no position -> order rejected/canceled"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "reduceOnly is sent in hedge mode and is ignored or rejected.",
          "The quantity exceeds the position and the excess is not filled (or order rejected).",
          "A stop order without reduceOnly opens an opposite position when changed."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use reduceOnly for close/stop orders in one-way mode.",
          "In hedge mode use the correct positionSide.",
          "Check position size before closing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does reduceOnly work in futures API orders?",
        "a": "In futures/derivatives APIs, reduceOnly=true marks an order as only able to reduce an existing position: if you have no position or the quantity exceeds the position, the order is capped/canceled/rejected (exchange-specific), preventing accidental opposite positions. On hedge-mode exchanges (Binance positionSide LONG/SHORT) reduceOnly interacts with the side field (it's ignored/rejected in hedge mode on Binance, where positionSide handles it). Bots should use reduceOnly for all close/stop orders and verify the position size before sending."
      },
      {
        "q": "Can a reduceOnly order be partially filled?",
        "a": "Yes. A reduce-only order can fill only up to your position size, and any remaining quantity is canceled instead of opening an opposite position."
      },
      {
        "q": "What happens with reduceOnly and no position?",
        "a": "The exchange rejects or cancels the order since it would not reduce anything."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-api-key-inactive-deleted.html",
        "t": "Why did my Binance API key stop working or disappear?",
        "d": "Binance.com no longer strips trading permission just for a 90-day pause — that 2021 rule ended on 24 October 2023 — so a key that stops…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-10006-10018-rate-limit.html",
        "t": "What is the difference between Bybit rate limit codes 10006 and 10018?",
        "d": "Bybit 10006 is an IP-based rate limit: too many visits from your IP address in the interval. Bybit 10018 is an account or UID-based rate…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-max-open-orders-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "Why does the exchange reject my order with 'too many open orders'?",
    "shortQ": "Exchanges limit the number of open orders per symbol and per account (e.g., Binance spot around 200 open orders per symbol, futures limits per symbol/account, plus order-rate limits like 50 orders per 10s). A market-making bot that quotes many levels or never cancels stale orders hits the cap and gets errors like 'Too many open orders' (-1015 on Binance) or rate-limit order count errors. Fix by canceling/replacing orders rather than adding new ones, consolidating levels, tracking open orders, and respecting order-count rate limits.",
    "title": "Max Open Orders: Per-Symbol and Account Limits | AutoCat",
    "desc": "Exchanges limit the number of open orders per symbol and per account (e.g., Binance spot around 200 open orders per symbol, futures limits per symbol/account, plus order-rate limits like 50 orders…",
    "keywords": "crypto cex2 api max open, cex · api & bots, why does the exchange reject my order with 'too many open orders'",
    "lede": "The exchange caps resting orders and order placement rates to protect the matching engine; limits vary by market and VIP tier.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges limit the number of open orders per symbol and per account (e.g., Binance spot around 200 open orders per symbol, futures limits per symbol/account, plus order-rate limits like 50 orders per 10s)."
      },
      {
        "b": "Most common cause.",
        "t": "New orders are added without canceling old ones and the cap is hit."
      },
      {
        "b": "The fix.",
        "t": "Cancel/replace instead of add."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "The exchange caps resting orders and order placement rates to protect the matching engine; limits vary by market and VIP tier."
        ],
        "code": {
          "lines": [
            "// Binance: -1015 Too many open orders",
            "limits: open orders per symbol, orders per 10s",
            "// use cancelReplace, cancel stale orders",
            "// track order count / headers X-MBX-ORDER-COUNT-10S"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "New orders are added without canceling old ones and the cap is hit.",
          "The bot retries on -1015 and hits rate limits.",
          "Per-symbol limit is ignored (different symbols have separate caps)."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Cancel/replace instead of add.",
          "Track open orders and order-count headers.",
          "Back off on -1015 and clean stale orders."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the exchange reject my order with 'too many open orders'?",
        "a": "Exchanges limit the number of open orders per symbol and per account (e.g., Binance spot around 200 open orders per symbol, futures limits per symbol/account, plus order-rate limits like 50 orders per 10s). A market-making bot that quotes many levels or never cancels stale orders hits the cap and gets errors like 'Too many open orders' (-1015 on Binance) or rate-limit order count errors. Fix by canceling/replacing orders rather than adding new ones, consolidating levels, tracking open orders, and respecting order-count rate limits."
      },
      {
        "q": "Are limits per symbol or per account?",
        "a": "Both: per-symbol open-order caps and account/rate limits apply (check the exchange docs)."
      },
      {
        "q": "Do open orders count toward rate limits when placed?",
        "a": "Yes; order placement is rate-limited (order count per 10s/1m)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-leaked-api-key-response.html",
        "t": "My exchange API key leaked — what do I do first, and can funds be stolen?",
        "d": "Delete the key in the exchange's API Management immediately — a leaked key is only the API key, so if withdrawals were never enabled and an…"
      },
      {
        "h": "/qa/crypto-exchops-okx-50102-timestamp-expired.html",
        "t": "How do I fix OKX error 50102 timestamp request expired?",
        "d": "OKX 50102 means the OK-ACCESS-TIMESTAMP header is too far from OKX server time, typically more than 30 seconds off. The timestamp must be…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-api-futures-leverage-endpoint",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · API & Bots",
    "question": "How do I change leverage and margin type via the futures API?",
    "shortQ": "On Binance USDⓈ-M futures: POST /fapi/v1/leverage sets leverage per symbol; POST /fapi/v1/marginType sets ISOLATED or CROSSED (fails if positions/orders are open for the symbol); POST /fapi/v1/positionSide/dual sets one-way vs hedge mode (requires no open positions/orders, account-level). For leverage, the allowed range depends on the notional tier; changing leverage affects initial margin and liquidation price, not position size. Bybit/OKX have analogous endpoints; check each venue's margin-mode rules (e.g., cross/isolated per position).",
    "title": "Futures API: Leverage, Margin Type and Position Mode Endpoints | AutoCat",
    "desc": "On Binance USDⓈ-M futures: POST /fapi/v1/leverage sets leverage per symbol; POST /fapi/v1/marginType sets ISOLATED or CROSSED (fails if positions/orders are open for the symbol); POST…",
    "keywords": "crypto cex2 api futures leverage, cex · api & bots, how do i change leverage and margin type via the futures api",
    "lede": "Leverage and margin type are account/symbol settings stored by the exchange and used in margin calculations; changes are rejected when open positions/orders conflict.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Binance USDⓈ-M futures: POST /fapi/v1/leverage sets leverage per symbol; POST /fapi/v1/marginType sets ISOLATED or CROSSED (fails if positions/orders are open for the symbol); POST /fapi/v1/positionSide/dual sets one-way vs hedge mode (requires no open positions/orders, account-level)."
      },
      {
        "b": "Most common cause.",
        "t": "marginType is changed with open positions and returns an error."
      },
      {
        "b": "The fix.",
        "t": "Close positions/cancel orders before changing margin type/mode."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Leverage and margin type are account/symbol settings stored by the exchange and used in margin calculations; changes are rejected when open positions/orders conflict."
        ],
        "code": {
          "lines": [
            "POST /fapi/v1/leverage {symbol, leverage: 10}",
            "POST /fapi/v1/marginType {symbol, marginType: 'ISOLATED'}",
            "POST /fapi/v1/positionSide/dual {dualSidePosition: 'true'}",
            "// marginType fails if positions/orders open"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "marginType is changed with open positions and returns an error.",
          "Leverage beyond the tier's max is rejected.",
          "Changing leverage is assumed to change position size."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Close positions/cancel orders before changing margin type/mode.",
          "Set leverage before opening positions.",
          "Check tier limits for the notional size."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I change leverage and margin type via the futures API?",
        "a": "On Binance USDⓈ-M futures: POST /fapi/v1/leverage sets leverage per symbol; POST /fapi/v1/marginType sets ISOLATED or CROSSED (fails if positions/orders are open for the symbol); POST /fapi/v1/positionSide/dual sets one-way vs hedge mode (requires no open positions/orders, account-level). For leverage, the allowed range depends on the notional tier; changing leverage affects initial margin and liquidation price, not position size. Bybit/OKX have analogous endpoints; check each venue's margin-mode rules (e.g., cross/isolated per position)."
      },
      {
        "q": "Does cross/isolated margin type apply per symbol?",
        "a": "Yes. On Binance futures the margin type (crossed or isolated) is set per symbol and changing it requires no open positions or orders on that symbol."
      },
      {
        "q": "Can leverage be set per position on Bybit/OKX?",
        "a": "On some venues isolated margin leverage is per position; check the venue docs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-tax-tool-readonly-api-key.html",
        "t": "Is it safe to give a tax tool a read-only exchange API key?",
        "d": "It can be reasonably safe if you create a dedicated read-only API key with no trade or withdrawal permissions, enable IP restrictions if…"
      },
      {
        "h": "/qa/crypto-exchops-binance-1003-too-many-requests.html",
        "t": "Why does Binance return -1003 TOO_MANY_REQUESTS and how is weight counted?",
        "d": "Binance -1003 means your IP or account exceeded the request weight or rate limit for the interval. Each endpoint has a weight listed in the…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-2fa-authenticator-new-phone",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "How do I move my exchange Google Authenticator 2FA to a new phone?",
    "shortQ": "Before wiping the old phone, use Google Authenticator's 'Transfer accounts' (export QR, scan on the new phone) or an authenticator with cloud backup (which has its own security trade-offs). If the old phone is gone and you have no backup codes, you must use the exchange's 2FA reset flow with identity verification (KYC) and possibly a withdrawal hold. After moving, generate new backup codes, store them offline, and consider a hardware security key as a backup factor.",
    "title": "2FA New Phone: Transfer Authenticator or Reset | AutoCat",
    "desc": "Before wiping the old phone, use Google Authenticator's 'Transfer accounts' (export QR, scan on the new phone) or an authenticator with cloud backup (which has its own security trade-offs).",
    "keywords": "crypto cex2 2fa authenticator new, cex · security & kyc, how do i move my exchange google authenticator 2fa to a new phone",
    "lede": "TOTP secrets live in the authenticator app; moving them requires export/import or re-enrolling with the exchange after proving identity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Before wiping the old phone, use Google Authenticator's 'Transfer accounts' (export QR, scan on the new phone) or an authenticator with cloud backup (which has its own security trade-offs)."
      },
      {
        "b": "Most common cause.",
        "t": "The old phone is wiped before exporting and the authenticator is lost."
      },
      {
        "b": "The fix.",
        "t": "Export/import before wiping; do it offline."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "TOTP secrets live in the authenticator app; moving them requires export/import or re-enrolling with the exchange after proving identity."
        ],
        "code": {
          "lines": [
            "// Google Authenticator: menu -> Transfer accounts -> Export QR -> scan on new phone",
            "// if lost: exchange 2FA reset (KYC + hold)",
            "// backup codes: save offline",
            "// extra: add hardware security key"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The old phone is wiped before exporting and the authenticator is lost.",
          "The export QR is photographed/shown to someone (secrets exposed).",
          "Cloud backup of the authenticator is assumed safe; it adds a cloud account risk."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Export/import before wiping; do it offline.",
          "Keep backup codes offline and a second factor (hardware key).",
          "If lost, use the official reset flow (never a 'helper')."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I move my exchange Google Authenticator 2FA to a new phone?",
        "a": "Before wiping the old phone, use Google Authenticator's 'Transfer accounts' (export QR, scan on the new phone) or an authenticator with cloud backup (which has its own security trade-offs). If the old phone is gone and you have no backup codes, you must use the exchange's 2FA reset flow with identity verification (KYC) and possibly a withdrawal hold. After moving, generate new backup codes, store them offline, and consider a hardware security key as a backup factor."
      },
      {
        "q": "Are backup codes reusable?",
        "a": "Each backup code is single-use; generate new ones after using."
      },
      {
        "q": "Does a new phone change my 2FA?",
        "a": "Only if you re-enroll/reset; transferring the secret keeps the same TOTP code."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "What is an exchange anti-phishing code, and should I set one?",
        "d": "An anti-phishing code is a word or phrase you choose in the exchange's security settings: every genuine email from the venue then includes…"
      },
      {
        "h": "/qa/crypto-incident-2fa-disabled-attacker-recovery.html",
        "t": "My 2FA was disabled by an attacker — can I recover the account?",
        "d": "Yes, you can usually recover the account through the exchange's identity verification process, but the attacker may have access to your…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-2fa-hardware-security-key-yubikey",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "Can I use a hardware security key (YubiKey) as exchange 2FA?",
    "shortQ": "Many major exchanges (Coinbase, Kraken, Binance, OKX, Bybit) support hardware security keys (FIDO2/WebAuthn U2F) as a 2FA method; the key signs a challenge with its private key, and it's phishing-resistant because it verifies the site's origin. Register at least two keys (primary + backup) stored separately; keep authenticator app/backup codes as fallback. Hardware key 2FA is much stronger than SMS against SIM swap and phishing (though a user can still be tricked into approving a real prompt on a fake site only if the origin matches).",
    "title": "Hardware Security Key 2FA: FIDO2/WebAuthn on Exchanges | AutoCat",
    "desc": "Many major exchanges (Coinbase, Kraken, Binance, OKX, Bybit) support hardware security keys (FIDO2/WebAuthn U2F) as a 2FA method; the key signs a challenge with its private key, and it's…",
    "keywords": "crypto cex2 2fa hardware security, cex · security & kyc, can i use a hardware security key (yubikey) as exchange 2fa",
    "lede": "WebAuthn binds the credential to the relying party's origin; the browser/OS passes a challenge signed by the key's private key, so a lookalike domain can't use it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Many major exchanges (Coinbase, Kraken, Binance, OKX, Bybit) support hardware security keys (FIDO2/WebAuthn U2F) as a 2FA method; the key signs a challenge with its private key, and it's phishing-resistant because it verifies the site's origin."
      },
      {
        "b": "Most common cause.",
        "t": "Only one key is registered and it's lost; fallback is needed."
      },
      {
        "b": "The fix.",
        "t": "Register two security keys and store separately."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "WebAuthn binds the credential to the relying party's origin; the browser/OS passes a challenge signed by the key's private key, so a lookalike domain can't use it."
        ],
        "code": {
          "lines": [
            "// Security -> 2FA -> Add hardware security key",
            "register primary + backup key",
            "// keep authenticator/backup codes as fallback",
            "// key: FIDO2/WebAuthn/U2F support"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only one key is registered and it's lost; fallback is needed.",
          "The key is left registered to a lost account/computer.",
          "WebAuthn is confused with OTP; the key signs origin-bound challenges."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Register two security keys and store separately.",
          "Keep backup codes offline.",
          "Remove keys you no longer have."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I use a hardware security key (YubiKey) as exchange 2FA?",
        "a": "Many major exchanges (Coinbase, Kraken, Binance, OKX, Bybit) support hardware security keys (FIDO2/WebAuthn U2F) as a 2FA method; the key signs a challenge with its private key, and it's phishing-resistant because it verifies the site's origin. Register at least two keys (primary + backup) stored separately; keep authenticator app/backup codes as fallback. Hardware key 2FA is much stronger than SMS against SIM swap and phishing (though a user can still be tricked into approving a real prompt on a fake site only if the origin matches)."
      },
      {
        "q": "Does the exchange see my key's secret?",
        "a": "No; the private key stays on the hardware key; the exchange stores the public credential."
      },
      {
        "q": "Can a security key be phished?",
        "a": "WebAuthn checks the origin, so a lookalike domain fails; a user could still approve a real login in a real-time relay, but it's much harder than SMS/OTP."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-sms-2fa-exchange-risk.html",
        "t": "Is SMS 2FA safe for a crypto exchange account?",
        "d": "SMS codes are better than a password alone but the weakest second factor: a SIM swap, a message intercepted or a phishing page that relays…"
      },
      {
        "h": "/qa/crypto-coinbase-ach-insufficient-funds-reversal.html",
        "t": "Why did Coinbase reverse my buy or say 'Insufficient funds' during an ACH purchase?",
        "d": "A Coinbase ACH buy is credited before the bank debit clears; if the linked bank returns the debit for insufficient funds, a closed account…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-2fa-app-push-verification",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "Is app-based push 2FA safer than SMS or an authenticator app?",
    "shortQ": "Push-based 2FA (approve/deny a notification in the exchange's app, optionally with a number matching or biometric) is convenient and avoids SMS SIM-swap risk, but is vulnerable to push fatigue: an attacker with your password sends repeated pushes hoping you'll approve one, or calls you pretending to be support. Approve only pushes you initiated, check the details (device, action, amount), and use hardware keys or TOTP for the highest security. Never approve a login you didn't start.",
    "title": "Push 2FA: Convenience vs Push Fatigue and MFA Fatigue Attacks | AutoCat",
    "desc": "Push-based 2FA (approve/deny a notification in the exchange's app, optionally with a number matching or biometric) is convenient and avoids SMS SIM-swap risk, but is vulnerable to push fatigue: an…",
    "keywords": "crypto cex2 2fa app push, cex · security & kyc, is app-based push 2fa safer than sms or an authenticator app",
    "lede": "Push 2FA relies on the user's decision in an authenticated app session; repeatedly spamming pushes exploits fatigue and social engineering.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Push-based 2FA (approve/deny a notification in the exchange's app, optionally with a number matching or biometric) is convenient and avoids SMS SIM-swap risk, but is vulnerable to push fatigue: an attacker with your password sends repeated pushes hoping you'll approve one, or calls you pretending to be support."
      },
      {
        "b": "Most common cause.",
        "t": "Multiple unexpected pushes are approved 'to stop the notifications'."
      },
      {
        "b": "The fix.",
        "t": "Approve only actions you initiated and verify the details."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Push 2FA relies on the user's decision in an authenticated app session; repeatedly spamming pushes exploits fatigue and social engineering."
        ],
        "code": {
          "lines": [
            "// push 2FA",
            "approve login/withdrawal in app",
            "check: device, IP, amount before approving",
            "// never approve unexpected pushes"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Multiple unexpected pushes are approved 'to stop the notifications'.",
          "A caller claiming support asks you to approve a push.",
          "Push 2FA is assumed immune to phishing."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Approve only actions you initiated and verify the details.",
          "Consider a hardware key for high-value accounts.",
          "If you get unexpected pushes, change your password and secure devices."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is app-based push 2FA safer than SMS or an authenticator app?",
        "a": "Push-based 2FA (approve/deny a notification in the exchange's app, optionally with a number matching or biometric) is convenient and avoids SMS SIM-swap risk, but is vulnerable to push fatigue: an attacker with your password sends repeated pushes hoping you'll approve one, or calls you pretending to be support. Approve only pushes you initiated, check the details (device, action, amount), and use hardware keys or TOTP for the highest security. Never approve a login you didn't start."
      },
      {
        "q": "What is MFA fatigue?",
        "a": "An attack that floods a user with 2FA prompts until they approve one out of annoyance or confusion."
      },
      {
        "q": "Is number matching more secure?",
        "a": "Yes; matching a number shown on the login screen prevents approving a login you didn't initiate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-reg-travel-rule-what-data-exchange.html",
        "t": "What information must accompany a crypto transfer under the Travel Rule?",
        "d": "The Travel Rule requires the originating crypto provider to send the originator's name, the account or wallet address used, and the…"
      },
      {
        "h": "/qa/crypto-coinbase-id-verification-failed-retry.html",
        "t": "Why does Coinbase keep asking me to re-verify my identity or fail my ID upload?",
        "d": "Coinbase's identity check fails on poor document photos (glare, crop, expiry), a name that does not exactly match the account, a failed…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-withdrawal-whitelist-wait-period",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "Why do exchanges hold withdrawals to newly added addresses for 24-48 hours?",
    "shortQ": "Exchanges require a waiting period (commonly 24-48 hours) after adding a new withdrawal address before funds can be sent there (Binance, Coinbase, OKX, Bybit, Korean exchanges). This prevents an attacker who takes over the account from immediately withdrawing to their own address: the delay gives the real owner time to notice and cancel. While the delay is active, withdrawals can only go to previously whitelisted addresses. Complete address additions in advance and monitor account activity/emails.",
    "title": "Withdrawal Whitelist: New-Address Delay and Protection | AutoCat",
    "desc": "Exchanges require a waiting period (commonly 24-48 hours) after adding a new withdrawal address before funds can be sent there (Binance, Coinbase, OKX, Bybit, Korean exchanges).",
    "keywords": "crypto cex2 withdrawal whitelist wait, cex · security & kyc, why do exchanges hold withdrawals to newly added addresses for 24-48 hours",
    "lede": "The exchange enforces a time lock on new addresses (per account/security settings) and notifies the user; it is a risk control, not a network rule.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges require a waiting period (commonly 24-48 hours) after adding a new withdrawal address before funds can be sent there (Binance, Coinbase, OKX, Bybit, Korean exchanges)."
      },
      {
        "b": "Most common cause.",
        "t": "A new address is used immediately after adding and the withdrawal is blocked."
      },
      {
        "b": "The fix.",
        "t": "Add trusted addresses in advance."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The exchange enforces a time lock on new addresses (per account/security settings) and notifies the user; it is a risk control, not a network rule."
        ],
        "code": {
          "lines": [
            "// add address -> confirmations -> wait 24-48h",
            "// notifications: email/app",
            "// during wait: withdrawals to old addresses only",
            "// check: security settings / address management"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A new address is used immediately after adding and the withdrawal is blocked.",
          "The attacker adds an address and waits; the real owner ignores the notification.",
          "The delay is assumed only on the first withdrawal ever."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add trusted addresses in advance.",
          "Enable alerts and review security emails.",
          "Use whitelisting + 2FA so attackers can't add addresses."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do exchanges hold withdrawals to newly added addresses for 24-48 hours?",
        "a": "Exchanges require a waiting period (commonly 24-48 hours) after adding a new withdrawal address before funds can be sent there (Binance, Coinbase, OKX, Bybit, Korean exchanges). This prevents an attacker who takes over the account from immediately withdrawing to their own address: the delay gives the real owner time to notice and cancel. While the delay is active, withdrawals can only go to previously whitelisted addresses. Complete address additions in advance and monitor account activity/emails."
      },
      {
        "q": "Can I bypass the wait?",
        "a": "No; it's a security control (support cannot shorten it for you)."
      },
      {
        "q": "Does the wait apply to exchanges you whitelisted earlier?",
        "a": "Only to newly added addresses; already-trusted addresses are usable."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-kyc-name-mismatch.html",
        "t": "Why does my exchange KYC fail with a name mismatch, and how do I fix it?",
        "d": "Exchanges compare the legal name on your ID with the name you entered on the account and with your bank account: a middle name left out,…"
      },
      {
        "h": "/qa/crypto-kraken-ach-withdrawal-7-day-hold.html",
        "t": "Why does Kraken hold my USD deposit or withdrawal for 7 days after an ACH transfer?",
        "d": "ACH deposits are reversible for several days, so Kraken holds the USD and withdrawal availability until the bank transfer clears — commonly…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-email-confirm-withdrawal-link",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "How does email confirmation on withdrawals work and what are the risks?",
    "shortQ": "Exchanges often send an email with a confirmation link/code to complete a withdrawal; the link expires in a short time (minutes) and is tied to the specific withdrawal. Risks: if your email is compromised, the attacker can confirm their own withdrawals; phishing emails can mimic the confirmation and steal your login. Secure the email account with 2FA (hardware key/TOTP), confirm only withdrawals you initiated, and never click links in unexpected emails — log in to the exchange directly instead.",
    "title": "Withdrawal Email Confirmation: Link Expiry and Risk | AutoCat",
    "desc": "Exchanges often send an email with a confirmation link/code to complete a withdrawal; the link expires in a short time (minutes) and is tied to the specific withdrawal.",
    "keywords": "crypto cex2 email confirm withdrawal, cex · security & kyc, how does email confirmation on withdrawals work and what are the risks",
    "lede": "Email confirmation is an out-of-band approval step; it protects against a stolen exchange login but shifts some security to your email account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges often send an email with a confirmation link/code to complete a withdrawal; the link expires in a short time (minutes) and is tied to the specific withdrawal."
      },
      {
        "b": "Most common cause.",
        "t": "The email account is weakly protected and the attacker confirms withdrawals."
      },
      {
        "b": "The fix.",
        "t": "Protect the email account with strong 2FA."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Email confirmation is an out-of-band approval step; it protects against a stolen exchange login but shifts some security to your email account."
        ],
        "code": {
          "lines": [
            "// flow",
            "request withdrawal -> email link/code -> confirm within expiry",
            "// protect email: 2FA, recovery options, no shared access",
            "// unexpected email -> log in to exchange directly"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The email account is weakly protected and the attacker confirms withdrawals.",
          "A phishing email's 'confirm' link is clicked and credentials stolen.",
          "The link expires and the withdrawal is canceled; retry and check."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Protect the email account with strong 2FA.",
          "Log in directly to confirm; don't click email links from unknown senders.",
          "Check withdrawal details before confirming."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does email confirmation on withdrawals work and what are the risks?",
        "a": "Exchanges often send an email with a confirmation link/code to complete a withdrawal; the link expires in a short time (minutes) and is tied to the specific withdrawal. Risks: if your email is compromised, the attacker can confirm their own withdrawals; phishing emails can mimic the confirmation and steal your login. Secure the email account with 2FA (hardware key/TOTP), confirm only withdrawals you initiated, and never click links in unexpected emails — log in to the exchange directly instead."
      },
      {
        "q": "Can I disable email confirmation?",
        "a": "Usually not, or only with other strong factors; it's a security setting."
      },
      {
        "q": "What if I didn't request the withdrawal?",
        "a": "Don't confirm; change your exchange password, revoke sessions, check for malware and contact support."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-withdrawal-address-invalid-contract.html",
        "t": "Why does the exchange say my withdrawal address is invalid for this token?",
        "d": "An exchange rejects a withdrawal address when it is the token's contract address instead of a wallet address, when the address belongs to a…"
      },
      {
        "h": "/qa/crypto-cex-hard-fork-withdrawal-suspension.html",
        "t": "Why does the exchange suspend deposits and withdrawals around a hard fork?",
        "d": "Around a scheduled chain upgrade or hard fork, exchanges pause deposits and withdrawals on that network: a fork can create a new chain,…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-session-device-logout",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "How do I see and log out active sessions and devices on my exchange account?",
    "shortQ": "Exchanges list active sessions/devices in security settings (device, location, last active); you can log out all sessions or revoke individual devices, and review API keys and connected apps. If you suspect compromise: log out all sessions, change the password, reset 2FA, revoke API keys, check withdrawal addresses/whitelist and recent orders, and enable hardware-key 2FA. Attackers often keep a session or API key alive after a password change, so revoke everything.",
    "title": "Exchange Sessions: Log Out Devices and Revoke API Keys | AutoCat",
    "desc": "Exchanges list active sessions/devices in security settings (device, location, last active); you can log out all sessions or revoke individual devices, and review API keys and connected apps.",
    "keywords": "crypto cex2 session device logout, cex · security & kyc, how do i see and log out active sessions and devices on my exchange account",
    "lede": "Session tokens and API keys are separate credentials; changing a password may not revoke existing sessions/keys unless the exchange invalidates them.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges list active sessions/devices in security settings (device, location, last active); you can log out all sessions or revoke individual devices, and review API keys and connected apps."
      },
      {
        "b": "Most common cause.",
        "t": "Only the password is changed and the attacker's session/API key stays valid."
      },
      {
        "b": "The fix.",
        "t": "Log out all sessions, revoke API keys, reset 2FA."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Session tokens and API keys are separate credentials; changing a password may not revoke existing sessions/keys unless the exchange invalidates them."
        ],
        "code": {
          "lines": [
            "// Security -> Devices/Sessions -> Log out all",
            "// API management -> delete unknown keys",
            "// change password + reset 2FA",
            "// check address whitelist & orders"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only the password is changed and the attacker's session/API key stays valid.",
          "Unknown API keys/apps are not reviewed.",
          "Logout-all is done but the email account itself is compromised."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Log out all sessions, revoke API keys, reset 2FA.",
          "Review address whitelist and recent activity.",
          "Secure the email account too."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I see and log out active sessions and devices on my exchange account?",
        "a": "Exchanges list active sessions/devices in security settings (device, location, last active); you can log out all sessions or revoke individual devices, and review API keys and connected apps. If you suspect compromise: log out all sessions, change the password, reset 2FA, revoke API keys, check withdrawal addresses/whitelist and recent orders, and enable hardware-key 2FA. Attackers often keep a session or API key alive after a password change, so revoke everything."
      },
      {
        "q": "Does changing my password log out other devices?",
        "a": "Not always. Changing the password does not always revoke existing sessions, so use the explicit log-out-all or session revocation option."
      },
      {
        "q": "Do third-party apps have access?",
        "a": "Check connected apps/API keys and revoke ones you don't recognize."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-sms-2fa-exchange-risk.html",
        "t": "Is SMS 2FA safe for a crypto exchange account?",
        "d": "SMS codes are better than a password alone but the weakest second factor: a SIM swap, a message intercepted or a phishing page that relays…"
      },
      {
        "h": "/qa/crypto-sim-swap-sms-2fa-recovery-lock.html",
        "t": "My phone number was SIM swapped and my exchange account is locked — how do I recover it?",
        "d": "In a SIM swap the attacker ports your number to their SIM to receive SMS codes; exchanges lock withdrawals when they detect a number change…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-anti-phishing-code-email",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "What is an anti-phishing code and how do I use it?",
    "shortQ": "An anti-phishing code is a personal word/phrase you set in your exchange account; every genuine email from the exchange includes that code near the top. If an email claiming to be from the exchange lacks your code (or shows a wrong one), it is likely phishing — don't click links or enter credentials. Set a code that isn't public and remember it; check it on every email you receive, especially login/withdrawal/KYC notices.",
    "title": "Anti-Phishing Code: Personal Code in Official Exchange Emails | AutoCat",
    "desc": "An anti-phishing code is a personal word/phrase you set in your exchange account; every genuine email from the exchange includes that code near the top.",
    "keywords": "crypto cex2 anti phishing code, cex · security & kyc, what is an anti-phishing code and how do i use it",
    "lede": "The exchange inserts your stored code into outbound emails, so a phisher who doesn't know it can't reproduce it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An anti-phishing code is a personal word/phrase you set in your exchange account; every genuine email from the exchange includes that code near the top."
      },
      {
        "b": "Most common cause.",
        "t": "The code is posted on social media and phishers include it."
      },
      {
        "b": "The fix.",
        "t": "Set a unique code and check it on every exchange email."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The exchange inserts your stored code into outbound emails, so a phisher who doesn't know it can't reproduce it."
        ],
        "code": {
          "lines": [
            "// Security settings -> Anti-phishing code",
            "official email shows your code",
            "// missing/wrong code -> phishing",
            "// never share the code publicly"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The code is posted on social media and phishers include it.",
          "Emails are acted on without checking the code.",
          "The code is set but the user forgets it and trusts a fake email."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set a unique code and check it on every exchange email.",
          "Combine with official domain checks and 2FA.",
          "Report phishing emails to the exchange."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an anti-phishing code and how do I use it?",
        "a": "An anti-phishing code is a personal word/phrase you set in your exchange account; every genuine email from the exchange includes that code near the top. If an email claiming to be from the exchange lacks your code (or shows a wrong one), it is likely phishing — don't click links or enter credentials. Set a code that isn't public and remember it; check it on every email you receive, especially login/withdrawal/KYC notices."
      },
      {
        "q": "Does every exchange support anti-phishing codes?",
        "a": "Many major exchanges do (Binance, OKX, Bybit, Upbit etc.); check your exchange's security settings."
      },
      {
        "q": "Is the code the same as a password?",
        "a": "No; it's only a marker in emails, not an authentication secret."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-coinbase-account-under-review-hold.html",
        "t": "Why is my Coinbase account under review or my funds on hold?",
        "d": "Coinbase places an account under review when its compliance checks need information about you or a transaction; trading and withdrawals…"
      },
      {
        "h": "/qa/crypto-sim-swap-sms-2fa-recovery-lock.html",
        "t": "My phone number was SIM swapped and my exchange account is locked — how do I recover it?",
        "d": "In a SIM swap the attacker ports your number to their SIM to receive SMS codes; exchanges lock withdrawals when they detect a number change…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-account-frozen-appeal-steps",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "My exchange account is frozen — what are the steps to appeal?",
    "shortQ": "If your account is frozen/restricted, contact support only through the exchange's official app/site: submit a ticket, provide the requested documents (ID, proof of address, source of funds, transaction details) and be responsive. Common reasons: KYC/AML review, suspicious login/withdrawal, a deposit linked to illicit funds (tainted crypto), a chargeback, or a court/law-enforcement order. Timelines vary; keep records (tickets, tx hashes, documents) and escalate through official complaint channels/regulators if needed. Ignore any third-party 'unfreeze service'.",
    "title": "Frozen Exchange Account: Support Ticket and Appeal Steps | AutoCat",
    "desc": "If your account is frozen/restricted, contact support only through the exchange's official app/site: submit a ticket, provide the requested documents (ID, proof of address, source of funds,…",
    "keywords": "crypto cex2 account frozen appeal, cex · security & kyc, my exchange account is frozen — what are the steps to appeal",
    "lede": "Custodial exchanges freeze accounts under compliance/security procedures; resolving requires identity and source-of-funds evidence and internal review.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If your account is frozen/restricted, contact support only through the exchange's official app/site: submit a ticket, provide the requested documents (ID, proof of address, source of funds, transaction details) and be responsive."
      },
      {
        "b": "Most common cause.",
        "t": "A 'recovery agent' asks for a fee to unfreeze the account — scam."
      },
      {
        "b": "The fix.",
        "t": "Use official channels only and document everything."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Custodial exchanges freeze accounts under compliance/security procedures; resolving requires identity and source-of-funds evidence and internal review."
        ],
        "code": {
          "lines": [
            "// steps",
            "1. official support ticket (not Telegram/DM)",
            "2. provide ID, PoA, source of funds, tx hashes",
            "3. respond to follow-ups; keep records",
            "4. escalate via official complaint process if delayed"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A 'recovery agent' asks for a fee to unfreeze the account — scam.",
          "The user doesn't have source-of-funds documents and the review stalls.",
          "The account is used by someone else (mule) and the funds are seized."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use official channels only and document everything.",
          "Provide complete, consistent documentation.",
          "Wait and follow up; escalate appropriately."
        ]
      }
    ],
    "faq": [
      {
        "q": "My exchange account is frozen — what are the steps to appeal?",
        "a": "If your account is frozen/restricted, contact support only through the exchange's official app/site: submit a ticket, provide the requested documents (ID, proof of address, source of funds, transaction details) and be responsive. Common reasons: KYC/AML review, suspicious login/withdrawal, a deposit linked to illicit funds (tainted crypto), a chargeback, or a court/law-enforcement order. Timelines vary; keep records (tickets, tx hashes, documents) and escalate through official complaint channels/regulators if needed. Ignore any third-party 'unfreeze service'."
      },
      {
        "q": "How long can a freeze last?",
        "a": "Days to months depending on the issue (law enforcement requests can take longer)."
      },
      {
        "q": "Will I get my funds back?",
        "a": "If the review clears and the funds aren't subject to forfeiture, yes; illicit funds may be frozen/returned to victims."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-coinbase-account-under-review-hold.html",
        "t": "Why is my Coinbase account under review or my funds on hold?",
        "d": "Coinbase places an account under review when its compliance checks need information about you or a transaction; trading and withdrawals…"
      },
      {
        "h": "/qa/crypto-coinbase-id-verification-failed-retry.html",
        "t": "Why does Coinbase keep asking me to re-verify my identity or fail my ID upload?",
        "d": "Coinbase's identity check fails on poor document photos (glare, crop, expiry), a name that does not exactly match the account, a failed…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-kyc-address-proof-document",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "What documents are accepted as proof of address for exchange KYC?",
    "shortQ": "Proof of address (PoA) is usually a recent (last 3 months) official document showing your full name and residential address: a bank statement, utility bill (electricity/water/gas/internet), tax document, or government-issued letter. It must be a clear original PDF/photo of the full document (not cropped), with date and issuer visible, and match the name/address you registered. Mobile bills/screenshots, handwritten documents and documents older than 3 months are often rejected; different exchanges accept slightly different lists.",
    "title": "KYC Proof of Address: Bank Statement or Utility Bill | AutoCat",
    "desc": "Proof of address (PoA) is usually a recent (last 3 months) official document showing your full name and residential address: a bank statement, utility bill (electricity/water/gas/internet), tax…",
    "keywords": "crypto cex2 kyc address proof, cex · security & kyc, what documents are accepted as proof of address for exchange kyc",
    "lede": "PoA verifies residential address for KYC/AML; exchanges check the issuer, date, name and address against the account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Proof of address (PoA) is usually a recent (last 3 months) official document showing your full name and residential address: a bank statement, utility bill (electricity/water/gas/internet), tax document, or government-issued letter."
      },
      {
        "b": "Most common cause.",
        "t": "A cropped photo/PDF is rejected for missing parts of the document."
      },
      {
        "b": "The fix.",
        "t": "Download official PDFs from the issuer's portal."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "PoA verifies residential address for KYC/AML; exchanges check the issuer, date, name and address against the account."
        ],
        "code": {
          "lines": [
            "// accepted",
            "bank statement (official PDF, recent)",
            "utility bill (power/water/gas/internet)",
            "tax document / government letter",
            "// must show: name, address, issuer, date <= 3 months"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A cropped photo/PDF is rejected for missing parts of the document.",
          "The address differs from the registered address.",
          "A screenshot of a mobile bill is rejected."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Download official PDFs from the issuer's portal.",
          "Submit full pages with name/address/date visible.",
          "If the address changed, update the exchange profile consistently."
        ]
      }
    ],
    "faq": [
      {
        "q": "What documents are accepted as proof of address for exchange KYC?",
        "a": "Proof of address (PoA) is usually a recent (last 3 months) official document showing your full name and residential address: a bank statement, utility bill (electricity/water/gas/internet), tax document, or government-issued letter. It must be a clear original PDF/photo of the full document (not cropped), with date and issuer visible, and match the name/address you registered. Mobile bills/screenshots, handwritten documents and documents older than 3 months are often rejected; different exchanges accept slightly different lists."
      },
      {
        "q": "Can a phone bill work?",
        "a": "Some exchanges accept it if it's an official full bill showing name/address/date; screenshots are often rejected."
      },
      {
        "q": "Is a Korean resident registration document accepted?",
        "a": "Korean exchanges accept certain official documents; global exchanges may ask for translated/English or original documents. Check the exchange's list."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-coinbase-id-verification-failed-retry.html",
        "t": "Why does Coinbase keep asking me to re-verify my identity or fail my ID upload?",
        "d": "Coinbase's identity check fails on poor document photos (glare, crop, expiry), a name that does not exactly match the account, a failed…"
      },
      {
        "h": "/qa/crypto-coinbase-ach-insufficient-funds-reversal.html",
        "t": "Why did Coinbase reverse my buy or say 'Insufficient funds' during an ACH purchase?",
        "d": "A Coinbase ACH buy is credited before the bank debit clears; if the linked bank returns the debit for insufficient funds, a closed account…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-travel-rule-self-hosted-proof",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "What information do exchanges require for a withdrawal to my own wallet (travel rule)?",
    "shortQ": "Under travel-rule regulations (FATF, Korean specific rules, EU TFR, UK), exchanges must collect and transmit beneficiary information for crypto transfers above thresholds — including to self-hosted wallets. For a withdrawal to your own wallet, the exchange may ask for the beneficiary's name (you), the wallet address, sometimes a proof of ownership (a signed message or a small verification transfer), and may restrict transfers to unverified self-hosted wallets or to unregistered VASPs. Requirements differ by country and exchange.",
    "title": "Travel Rule Self-Hosted Wallet: Beneficiary Info Needed | AutoCat",
    "desc": "Under travel-rule regulations (FATF, Korean specific rules, EU TFR, UK), exchanges must collect and transmit beneficiary information for crypto transfers above thresholds — including to self-hosted…",
    "keywords": "crypto cex2 travel rule self, cex · security & kyc, what information do exchanges require for a withdrawal to my own wallet (travel rule)",
    "lede": "The travel rule requires originating VASPs to pass originator/beneficiary data to the receiving VASP; for self-hosted wallets there's no receiving VASP, so exchanges use ownership verification.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Under travel-rule regulations (FATF, Korean specific rules, EU TFR, UK), exchanges must collect and transmit beneficiary information for crypto transfers above thresholds — including to self-hosted wallets."
      },
      {
        "b": "Most common cause.",
        "t": "A withdrawal to an unverified wallet is blocked or limited."
      },
      {
        "b": "The fix.",
        "t": "Complete wallet ownership verification in advance."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The travel rule requires originating VASPs to pass originator/beneficiary data to the receiving VASP; for self-hosted wallets there's no receiving VASP, so exchanges use ownership verification."
        ],
        "code": {
          "lines": [
            "// possible requirements",
            "beneficiary name + wallet address",
            "ownership proof: signed message / small deposit",
            "thresholds/limits for unverified wallets",
            "// Korean: 지정/비지정 VASP; travel-rule verification"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A withdrawal to an unverified wallet is blocked or limited.",
          "The beneficiary name doesn't match the account holder.",
          "The user tries to withdraw to someone else's wallet without registering it."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Complete wallet ownership verification in advance.",
          "Use your own wallets matching your name.",
          "Check the exchange's travel-rule notice for limits."
        ]
      }
    ],
    "faq": [
      {
        "q": "What information do exchanges require for a withdrawal to my own wallet (travel rule)?",
        "a": "Under travel-rule regulations (FATF, Korean specific rules, EU TFR, UK), exchanges must collect and transmit beneficiary information for crypto transfers above thresholds — including to self-hosted wallets. For a withdrawal to your own wallet, the exchange may ask for the beneficiary's name (you), the wallet address, sometimes a proof of ownership (a signed message or a small verification transfer), and may restrict transfers to unverified self-hosted wallets or to unregistered VASPs. Requirements differ by country and exchange."
      },
      {
        "q": "Does a signed message prove wallet ownership?",
        "a": "Yes; signing a specific message with the wallet's private key demonstrates control of the address."
      },
      {
        "q": "Are transfers to other exchanges restricted?",
        "a": "They may require the receiving exchange's VASP info; the exchange handles it when the beneficiary VASP is registered."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-2fa-disabled-attacker-recovery.html",
        "t": "My 2FA was disabled by an attacker — can I recover the account?",
        "d": "Yes, you can usually recover the account through the exchange's identity verification process, but the attacker may have access to your…"
      },
      {
        "h": "/qa/crypto-incident-withdrawal-whitelist-changed.html",
        "t": "An attacker changed my exchange withdrawal whitelist — what now?",
        "d": "Disable withdrawals immediately, sign out all sessions and reset your password and 2FA from a clean device. Then contact the exchange…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-proof-of-address-signed-message",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "How do I sign a message to prove I own a wallet address for an exchange?",
    "shortQ": "An exchange may ask you to prove you control a self-hosted wallet by signing a specific message (e.g., containing your account ID/nonce/date) and submitting the signature or the signed message hash. Use your wallet's 'Sign message' feature (personal_sign), verify the requested message text exactly, sign with the private key of that address, and send the resulting signature/hex. Only sign the exact verification message — never sign transaction-like or approval data — and check the signature recovers to your address on the exchange's verification page.",
    "title": "Proof of Wallet Ownership: Sign a Message With Your Private Key | AutoCat",
    "desc": "An exchange may ask you to prove you control a self-hosted wallet by signing a specific message (e.g., containing your account ID/nonce/date) and submitting the signature or the signed message hash.",
    "keywords": "crypto cex2 proof of address, cex · security & kyc, how do i sign a message to prove i own a wallet address for an exchange",
    "lede": "A signature over the exchange's challenge proves control of the private key for that address; the exchange recovers the address and compares it to the claimed wallet.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An exchange may ask you to prove you control a self-hosted wallet by signing a specific message (e.g., containing your account ID/nonce/date) and submitting the signature or the signed message hash."
      },
      {
        "b": "Most common cause.",
        "t": "A malicious site uses the same 'ownership proof' request to get you to sign a permit/transaction."
      },
      {
        "b": "The fix.",
        "t": "Verify the message is the exchange's ownership challenge, not an approval."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "A signature over the exchange's challenge proves control of the private key for that address; the exchange recovers the address and compares it to the claimed wallet."
        ],
        "code": {
          "lines": [
            "// wallet 'Sign message' / personal_sign",
            "message: exchange-specific challenge text",
            "signature: 0x...",
            "// verify: recovered address == your wallet address"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A malicious site uses the same 'ownership proof' request to get you to sign a permit/transaction.",
          "The wrong address's key is used.",
          "The signed message is edited after signing and the signature doesn't verify."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the message is the exchange's ownership challenge, not an approval.",
          "Sign only with the requested wallet/address.",
          "Check the verification succeeds on the exchange's page."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I sign a message to prove I own a wallet address for an exchange?",
        "a": "An exchange may ask you to prove you control a self-hosted wallet by signing a specific message (e.g., containing your account ID/nonce/date) and submitting the signature or the signed message hash. Use your wallet's 'Sign message' feature (personal_sign), verify the requested message text exactly, sign with the private key of that address, and send the resulting signature/hex. Only sign the exact verification message — never sign transaction-like or approval data — and check the signature recovers to your address on the exchange's verification page."
      },
      {
        "q": "Does signing a message cost gas?",
        "a": "No. Signing a message is an off-chain personal_sign signature; it costs no gas and creates no transaction."
      },
      {
        "q": "Can a signature be used to move funds?",
        "a": "A plain message signature cannot; transactions/permits require different data and prompts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-withdrawal-address-invalid-contract.html",
        "t": "Why does the exchange say my withdrawal address is invalid for this token?",
        "d": "An exchange rejects a withdrawal address when it is the token's contract address instead of a wallet address, when the address belongs to a…"
      },
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-source-of-funds-verification",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "What is a source-of-funds request and what documents satisfy it?",
    "shortQ": "Exchanges request source-of-funds (SoF) documentation when deposits/volumes are large or unusual relative to your profile: bank statements showing savings/salary, pay stubs or employment letters, tax returns, business/financial statements, sale contracts, loan agreements, or withdrawal records from other exchanges. The documents should show the origin and legitimacy of the funds; mismatches or vague answers delay reviews. For crypto deposits, provide exchange statements/tx history showing where the coins came from.",
    "title": "Source of Funds: Bank Statements, Pay Stubs and Crypto Records | AutoCat",
    "desc": "Exchanges request source-of-funds (SoF) documentation when deposits/volumes are large or unusual relative to your profile: bank statements showing savings/salary, pay stubs or employment letters, tax…",
    "keywords": "crypto cex2 source of funds, cex · security & kyc, what is a source-of-funds request and what documents satisfy it",
    "lede": "AML rules require regulated exchanges to understand the source of customer funds; a clear documentary trail is what satisfies the review.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges request source-of-funds (SoF) documentation when deposits/volumes are large or unusual relative to your profile: bank statements showing savings/salary, pay stubs or employment letters, tax returns, business/financial statements, sale contracts, loan agreements, or withdrawal records from other exchanges."
      },
      {
        "b": "Most common cause.",
        "t": "Screenshots without account holder name are rejected."
      },
      {
        "b": "The fix.",
        "t": "Provide complete official documents matching your name/account."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "AML rules require regulated exchanges to understand the source of customer funds; a clear documentary trail is what satisfies the review."
        ],
        "code": {
          "lines": [
            "// typical documents",
            "bank statements (6 months)",
            "pay stubs / employment letter / tax return",
            "sale/investment/loan documents",
            "exchange statements for crypto deposits"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Screenshots without account holder name are rejected.",
          "The documents don't explain the size/timing of the deposits.",
          "The user sends funds from a third party without explanation."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Provide complete official documents matching your name/account.",
          "Write a short clear explanation of the fund's source.",
          "Respond through official channels and meet deadlines."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a source-of-funds request and what documents satisfy it?",
        "a": "Exchanges request source-of-funds (SoF) documentation when deposits/volumes are large or unusual relative to your profile: bank statements showing savings/salary, pay stubs or employment letters, tax returns, business/financial statements, sale contracts, loan agreements, or withdrawal records from other exchanges. The documents should show the origin and legitimacy of the funds; mismatches or vague answers delay reviews. For crypto deposits, provide exchange statements/tx history showing where the coins came from."
      },
      {
        "q": "Are salaries in Korea acceptable?",
        "a": "Yes; pay stubs/bank statements showing salary deposits are standard documents."
      },
      {
        "q": "Will my documents be shared?",
        "a": "They're used for compliance review; ask the exchange about its privacy/data handling policy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-reg-travel-rule-what-data-exchange.html",
        "t": "What information must accompany a crypto transfer under the Travel Rule?",
        "d": "The Travel Rule requires the originating crypto provider to send the originator's name, the account or wallet address used, and the…"
      },
      {
        "h": "/qa/crypto-incident-2fa-disabled-attacker-recovery.html",
        "t": "My 2FA was disabled by an attacker — can I recover the account?",
        "d": "Yes, you can usually recover the account through the exchange's identity verification process, but the attacker may have access to your…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-deposit-source-exchange-proof",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "How do I prove the source of a crypto deposit from another exchange?",
    "shortQ": "When an exchange asks where a crypto deposit came from, provide the sending exchange's withdrawal record/screenshot (showing the tx hash, amount, date, destination address) and match it with the blockchain transaction on the explorer. The chain of transfers should be traceable from a KYC exchange or self-custody wallet whose ownership you can prove (signed message); mixing/sanctioned sources or unexplained cross-chain bridges will raise questions. Keep your exchange withdrawal histories/CSVs to answer promptly.",
    "title": "Crypto Deposit Proof: Exchange Withdrawal Record and Tx Hash | AutoCat",
    "desc": "When an exchange asks where a crypto deposit came from, provide the sending exchange's withdrawal record/screenshot (showing the tx hash, amount, date, destination address) and match it with the…",
    "keywords": "crypto cex2 deposit source exchange, cex · security & kyc, how do i prove the source of a crypto deposit from another exchange",
    "lede": "Blockchain traceability plus the sending platform's records links the deposit to a legitimate source; exchanges use chain analytics to check counterparty risk.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When an exchange asks where a crypto deposit came from, provide the sending exchange's withdrawal record/screenshot (showing the tx hash, amount, date, destination address) and match it with the blockchain transaction on the explorer."
      },
      {
        "b": "Most common cause.",
        "t": "Only a screenshot of a balance is provided without the tx link."
      },
      {
        "b": "The fix.",
        "t": "Export the sending exchange's withdrawal history."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Blockchain traceability plus the sending platform's records links the deposit to a legitimate source; exchanges use chain analytics to check counterparty risk."
        ],
        "code": {
          "lines": [
            "// provide",
            "sending exchange withdrawal record (txid, amount, date)",
            "blockchain explorer tx detail",
            "wallet ownership proof if self-custody",
            "// explain any intermediate bridges/wallets"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only a screenshot of a balance is provided without the tx link.",
          "The deposit came from a mixer/sanctioned address and can't be explained.",
          "The sending exchange record shows a different amount/date."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Export the sending exchange's withdrawal history.",
          "Match the tx hash on the explorer.",
          "Keep an explanation of any self-custody transfers."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I prove the source of a crypto deposit from another exchange?",
        "a": "When an exchange asks where a crypto deposit came from, provide the sending exchange's withdrawal record/screenshot (showing the tx hash, amount, date, destination address) and match it with the blockchain transaction on the explorer. The chain of transfers should be traceable from a KYC exchange or self-custody wallet whose ownership you can prove (signed message); mixing/sanctioned sources or unexplained cross-chain bridges will raise questions. Keep your exchange withdrawal histories/CSVs to answer promptly."
      },
      {
        "q": "Does the exchange see my other exchange account?",
        "a": "It sees the withdrawal record you provide and the on-chain counterparty address; it doesn't access your other account."
      },
      {
        "q": "Are mixer deposits a problem?",
        "a": "Yes; funds from mixers/sanctioned sources often trigger freezes or rejection under AML rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-coinbase-ach-insufficient-funds-reversal.html",
        "t": "Why did Coinbase reverse my buy or say 'Insufficient funds' during an ACH purchase?",
        "d": "A Coinbase ACH buy is credited before the bank debit clears; if the linked bank returns the debit for insufficient funds, a closed account…"
      },
      {
        "h": "/qa/crypto-sec-sms-2fa-exchange-risk.html",
        "t": "Is SMS 2FA safe for a crypto exchange account?",
        "d": "SMS codes are better than a password alone but the weakest second factor: a SIM swap, a message intercepted or a phishing page that relays…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-sim-swap-hardware-key-protect",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "How do I protect my exchange account from SIM swap attacks?",
    "shortQ": "A SIM swap attacker convinces your mobile carrier to port your number to their SIM, then resets passwords/2FA sent via SMS. Protect yourself: use an authenticator app or hardware security key (not SMS) for exchange 2FA, set a carrier port-out PIN/account lock and ask the carrier for extra verification, remove your phone number as a recovery option where possible, and use a separate email with strong 2FA. If your number is swapped, contact the carrier and exchange immediately, check sessions/API keys, and freezes.",
    "title": "SIM Swap Protection: Use Authenticator and Hardware Keys | AutoCat",
    "desc": "A SIM swap attacker convinces your mobile carrier to port your number to their SIM, then resets passwords/2FA sent via SMS.",
    "keywords": "crypto cex2 sim swap hardware, cex · security & kyc, how do i protect my exchange account from sim swap attacks",
    "lede": "SMS 2FA trusts the phone number as a possession factor; once ported, the attacker receives SMS codes and can reset credentials.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A SIM swap attacker convinces your mobile carrier to port your number to their SIM, then resets passwords/2FA sent via SMS."
      },
      {
        "b": "Most common cause.",
        "t": "SMS is the only 2FA and the number is ported."
      },
      {
        "b": "The fix.",
        "t": "Disable SMS 2FA in favor of app/hardware keys."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "SMS 2FA trusts the phone number as a possession factor; once ported, the attacker receives SMS codes and can reset credentials."
        ],
        "code": {
          "lines": [
            "// protect",
            "exchange 2FA: authenticator/hardware key (not SMS)",
            "carrier: port-out PIN / lock",
            "email: strong 2FA, no phone recovery",
            "// if swapped: call carrier + exchange, revoke sessions"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "SMS is the only 2FA and the number is ported.",
          "The carrier port-out PIN is not set.",
          "The phone number is used for password recovery of the email account."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Disable SMS 2FA in favor of app/hardware keys.",
          "Add a carrier port-out lock/PIN.",
          "Secure email recovery without SMS."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I protect my exchange account from SIM swap attacks?",
        "a": "A SIM swap attacker convinces your mobile carrier to port your number to their SIM, then resets passwords/2FA sent via SMS. Protect yourself: use an authenticator app or hardware security key (not SMS) for exchange 2FA, set a carrier port-out PIN/account lock and ask the carrier for extra verification, remove your phone number as a recovery option where possible, and use a separate email with strong 2FA. If your number is swapped, contact the carrier and exchange immediately, check sessions/API keys, and freezes."
      },
      {
        "q": "Can I remove my phone number from the exchange?",
        "a": "Some exchanges require a phone for verification; at minimum don't use SMS as the only 2FA."
      },
      {
        "q": "How do I know if my number was swapped?",
        "a": "Sudden loss of service/signal, SMS/calls failing, and password-reset emails you didn't request."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sim-swap-sms-2fa-recovery-lock.html",
        "t": "My phone number was SIM swapped and my exchange account is locked — how do I recover it?",
        "d": "In a SIM swap the attacker ports your number to their SIM to receive SMS codes; exchanges lock withdrawals when they detect a number change…"
      },
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "What is an exchange anti-phishing code, and should I set one?",
        "d": "An anti-phishing code is a word or phrase you choose in the exchange's security settings: every genuine email from the venue then includes…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-passkey-login-support",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "Can I log in to my exchange account with a passkey?",
    "shortQ": "Some exchanges (e.g., Coinbase, OKX and others) support passkey login/2FA using WebAuthn: you use the device's biometrics/security key to sign in, which is phishing-resistant (bound to the site's origin) and avoids passwords/TOTP codes. Passkeys sync through iCloud Keychain/Google Password Manager or are device-bound; register a second passkey on another device and keep recovery methods (backup codes/authenticator) updated. Passkeys don't remove the need to protect your email and device.",
    "title": "Exchange Passkey Login: WebAuthn, Phishing Resistance and Backup | AutoCat",
    "desc": "Some exchanges (e.g., Coinbase, OKX and others) support passkey login/2FA using WebAuthn: you use the device's biometrics/security key to sign in, which is phishing-resistant (bound to the site's…",
    "keywords": "crypto cex2 passkey login support, cex · security & kyc, can i log in to my exchange account with a passkey",
    "lede": "Passkeys are WebAuthn credentials stored in secure hardware/keychains; the exchange verifies the signed challenge for its origin.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Some exchanges (e.g., Coinbase, OKX and others) support passkey login/2FA using WebAuthn: you use the device's biometrics/security key to sign in, which is phishing-resistant (bound to the site's origin) and avoids passwords/TOTP codes."
      },
      {
        "b": "Most common cause.",
        "t": "Only one passkey is registered and the device is lost."
      },
      {
        "b": "The fix.",
        "t": "Register two passkeys (phone + hardware key/second device)."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Passkeys are WebAuthn credentials stored in secure hardware/keychains; the exchange verifies the signed challenge for its origin."
        ],
        "code": {
          "lines": [
            "// exchange security -> Passkey -> add",
            "register on phone + backup device/hardware key",
            "keep recovery codes/2FA fallback",
            "// phishing-resistant login"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only one passkey is registered and the device is lost.",
          "The platform account syncing passkeys lacks 2FA.",
          "Passkey login is assumed to protect against all account takeover (email still matters)."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Register two passkeys (phone + hardware key/second device).",
          "Secure the platform account syncing passkeys.",
          "Keep fallback 2FA/recovery codes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I log in to my exchange account with a passkey?",
        "a": "Some exchanges (e.g., Coinbase, OKX and others) support passkey login/2FA using WebAuthn: you use the device's biometrics/security key to sign in, which is phishing-resistant (bound to the site's origin) and avoids passwords/TOTP codes. Passkeys sync through iCloud Keychain/Google Password Manager or are device-bound; register a second passkey on another device and keep recovery methods (backup codes/authenticator) updated. Passkeys don't remove the need to protect your email and device."
      },
      {
        "q": "Are passkeys supported on all exchanges?",
        "a": "Support varies by exchange and region; check the security settings in your exchange account to see whether passkey login is offered."
      },
      {
        "q": "Can passkeys be phished?",
        "a": "No in the usual sense—WebAuthn checks the origin—but real-time relay or device compromise remain risks."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-withdrawal-whitelist-changed.html",
        "t": "An attacker changed my exchange withdrawal whitelist — what now?",
        "d": "Disable withdrawals immediately, sign out all sessions and reset your password and 2FA from a clean device. Then contact the exchange…"
      },
      {
        "h": "/qa/crypto-incident-2fa-disabled-attacker-recovery.html",
        "t": "My 2FA was disabled by an attacker — can I recover the account?",
        "d": "Yes, you can usually recover the account through the exchange's identity verification process, but the attacker may have access to your…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-browser-extension-session-risk",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "Can a malicious browser extension steal my exchange session?",
    "shortQ": "Yes: browser extensions with permission to read/modify site data can access cookies/session tokens, inject scripts into exchange pages, alter withdrawal addresses or read 2FA codes. Use a dedicated browser profile for exchanges/crypto with only trusted extensions, review extension permissions and remove unused ones, enable 2FA (hardware key) and address whitelisting, log out of exchanges when done, and keep browsers updated. For large funds, use a separate device/browser for exchange access.",
    "title": "Browser Extension Risk: Cookies, Sessions and Exchange Accounts | AutoCat",
    "desc": "Yes: browser extensions with permission to read/modify site data can access cookies/session tokens, inject scripts into exchange pages, alter withdrawal addresses or read 2FA codes.",
    "keywords": "crypto cex2 browser extension session, cex · security & kyc, can a malicious browser extension steal my exchange session",
    "lede": "Extensions run in the browser with broad page permissions; session cookies/tokens or DOM manipulation can bypass login/withdrawal protections.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes: browser extensions with permission to read/modify site data can access cookies/session tokens, inject scripts into exchange pages, alter withdrawal addresses or read 2FA codes."
      },
      {
        "b": "Most common cause.",
        "t": "Many random extensions are installed and one is malicious."
      },
      {
        "b": "The fix.",
        "t": "Use a clean profile for exchanges and audit extensions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Extensions run in the browser with broad page permissions; session cookies/tokens or DOM manipulation can bypass login/withdrawal protections."
        ],
        "code": {
          "lines": [
            "// reduce risk",
            "dedicated browser profile, minimal extensions",
            "review permissions; remove unused",
            "hardware key 2FA + whitelist",
            "log out; keep browser updated"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Many random extensions are installed and one is malicious.",
          "Extensions have 'read and change all your data on all websites' permission.",
          "Exchange sessions are left logged in on a shared computer."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a clean profile for exchanges and audit extensions.",
          "Enable hardware 2FA, whitelist addresses.",
          "Log out and clear sessions; monitor account activity."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a malicious browser extension steal my exchange session?",
        "a": "Yes: browser extensions with permission to read/modify site data can access cookies/session tokens, inject scripts into exchange pages, alter withdrawal addresses or read 2FA codes. Use a dedicated browser profile for exchanges/crypto with only trusted extensions, review extension permissions and remove unused ones, enable 2FA (hardware key) and address whitelisting, log out of exchanges when done, and keep browsers updated. For large funds, use a separate device/browser for exchange access."
      },
      {
        "q": "Does 2FA stop an extension with session access?",
        "a": "It helps for new actions requiring 2FA, but an extension can intercept codes/pages; reduce extensions and use hardware keys."
      },
      {
        "q": "Can I check what extensions can do?",
        "a": "Review Chrome's extension details page for site-access permissions and remove unknown ones."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-coinbase-id-verification-failed-retry.html",
        "t": "Why does Coinbase keep asking me to re-verify my identity or fail my ID upload?",
        "d": "Coinbase's identity check fails on poor document photos (glare, crop, expiry), a name that does not exactly match the account, a failed…"
      },
      {
        "h": "/qa/crypto-incident-reset-passwords-2fa-after-hack.html",
        "t": "Which passwords and 2FA should I reset after a crypto hack?",
        "d": "Reset the passwords on your email, exchange accounts, wallet apps and any site that uses the same password, starting with the email account…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-account-closure-process",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "How do I close my exchange account?",
    "shortQ": "To close an exchange account: withdraw all balances (and convert dust/remaining small balances or forfeit them), cancel open orders, close positions/loans/earn products, settle negative balances, then request account closure in settings (or via support). Exchanges may require zero balance and no pending transactions; some keep records for legal retention even after closure (KYC/AML data for years) and may allow re-opening only after a period. Export your transaction history/tax records before closing since access ends.",
    "title": "Closing an Exchange Account: Withdraw Funds and Cancel Orders | AutoCat",
    "desc": "To close an exchange account: withdraw all balances (and convert dust/remaining small balances or forfeit them), cancel open orders, close positions/loans/earn products, settle negative balances,…",
    "keywords": "crypto cex2 account closure process, cex · security & kyc, how do i close my exchange account",
    "lede": "Closure requires settling obligations (funds, orders, negative balances) and follows the exchange's retention/legal obligations for records.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To close an exchange account: withdraw all balances (and convert dust/remaining small balances or forfeit them), cancel open orders, close positions/loans/earn products, settle negative balances, then request account closure in settings (or via support)."
      },
      {
        "b": "Most common cause.",
        "t": "The user closes with residual dust/orders and the request fails."
      },
      {
        "b": "The fix.",
        "t": "Export history first."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Closure requires settling obligations (funds, orders, negative balances) and follows the exchange's retention/legal obligations for records."
        ],
        "code": {
          "lines": [
            "// checklist",
            "withdraw/convert all balances, cancel orders",
            "close positions/earn/loans",
            "request closure (settings/support)",
            "export statements & tax CSV first"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user closes with residual dust/orders and the request fails.",
          "Transaction history is not exported and access is lost.",
          "Closure is assumed to delete data immediately (legal retention applies)."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Export history first.",
          "Clear balances/orders/positions.",
          "Use the official closure flow and confirm via email."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I close my exchange account?",
        "a": "To close an exchange account: withdraw all balances (and convert dust/remaining small balances or forfeit them), cancel open orders, close positions/loans/earn products, settle negative balances, then request account closure in settings (or via support). Exchanges may require zero balance and no pending transactions; some keep records for legal retention even after closure (KYC/AML data for years) and may allow re-opening only after a period. Export your transaction history/tax records before closing since access ends."
      },
      {
        "q": "Does closing delete my KYC data?",
        "a": "Not immediately; exchanges retain records for legal/AML periods."
      },
      {
        "q": "Can I reopen the account?",
        "a": "Some exchanges allow re-registration after a period; check their policy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "What is an exchange anti-phishing code, and should I set one?",
        "d": "An anti-phishing code is a word or phrase you choose in the exchange's security settings: every genuine email from the venue then includes…"
      },
      {
        "h": "/qa/crypto-reg-travel-rule-what-data-exchange.html",
        "t": "What information must accompany a crypto transfer under the Travel Rule?",
        "d": "The Travel Rule requires the originating crypto provider to send the originator's name, the account or wallet address used, and the…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-inactive-account-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "Do exchanges charge fees on inactive accounts?",
    "shortQ": "Some exchanges have charged monthly inactivity fees on dormant accounts (e.g., Binance's historical policy for accounts inactive for a year with a balance above a threshold: a monthly fee deducted from the balance). Policies vary and change; check your exchange's terms for 'inactive/dormant account fee'. To avoid it, log in periodically, keep balances minimal, or close the account; also watch for abandoned small balances (dust) and forgotten sub-accounts. Withdrawing remaining funds is better than letting fees erode them.",
    "title": "Inactive Account Fee: Dormant Exchange Balance Deduction | AutoCat",
    "desc": "Some exchanges have charged monthly inactivity fees on dormant accounts (e.g., Binance's historical policy for accounts inactive for a year with a balance above a threshold: a monthly fee deducted…",
    "keywords": "crypto cex2 inactive account fee, cex · security & kyc, do exchanges charge fees on inactive accounts",
    "lede": "Inactivity fees are contractual terms in the exchange's user agreement; the exchange deducts from your balance, not from a bank account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Some exchanges have charged monthly inactivity fees on dormant accounts (e.g., Binance's historical policy for accounts inactive for a year with a balance above a threshold: a monthly fee deducted from the balance)."
      },
      {
        "b": "Most common cause.",
        "t": "An old account with a small balance is assumed to stay untouched forever."
      },
      {
        "b": "The fix.",
        "t": "Review the exchange's fee terms for inactive accounts."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Inactivity fees are contractual terms in the exchange's user agreement; the exchange deducts from your balance, not from a bank account."
        ],
        "code": {
          "lines": [
            "// example (check current terms)",
            "inactive > 1 year + balance > threshold -> monthly fee",
            "// log in periodically or withdraw",
            "// close account / sub-accounts if unused"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An old account with a small balance is assumed to stay untouched forever.",
          "The terms are read only at signup and fees are ignored.",
          "Dust balances are forgotten."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Review the exchange's fee terms for inactive accounts.",
          "Log in periodically or withdraw/close.",
          "Check sub-accounts and dust."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do exchanges charge fees on inactive accounts?",
        "a": "Some exchanges have charged monthly inactivity fees on dormant accounts (e.g., Binance's historical policy for accounts inactive for a year with a balance above a threshold: a monthly fee deducted from the balance). Policies vary and change; check your exchange's terms for 'inactive/dormant account fee'. To avoid it, log in periodically, keep balances minimal, or close the account; also watch for abandoned small balances (dust) and forgotten sub-accounts. Withdrawing remaining funds is better than letting fees erode them."
      },
      {
        "q": "Can an inactivity fee overdraw my account?",
        "a": "Fees stop when the balance reaches zero; it can't take funds you don't have."
      },
      {
        "q": "Do Korean exchanges charge inactivity fees?",
        "a": "Check each exchange's terms; policies differ by exchange and can change."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-withdrawal-address-invalid-contract.html",
        "t": "Why does the exchange say my withdrawal address is invalid for this token?",
        "d": "An exchange rejects a withdrawal address when it is the token's contract address instead of a wallet address, when the address belongs to a…"
      },
      {
        "h": "/qa/crypto-kraken-ach-withdrawal-7-day-hold.html",
        "t": "Why does Kraken hold my USD deposit or withdrawal for 7 days after an ACH transfer?",
        "d": "ACH deposits are reversible for several days, so Kraken holds the USD and withdrawal availability until the bank transfer clears — commonly…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-card-payment-credit-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "What fees apply when I buy crypto with a credit or debit card?",
    "shortQ": "Buying crypto with a card is the most expensive funding method: the exchange charges a card processing fee (often ~1.5-5% depending on the exchange and region) on top of its spread/fees, the card network may charge a cash-advance/foreign-transaction fee, and some banks treat crypto purchases as a cash advance with immediate interest and no grace period. Bank transfers/ACH/open banking are usually much cheaper; check the total fees and your bank's policy before buying with a card, especially with credit.",
    "title": "Card Crypto Purchase Fees: Exchange, Network and Cash Advance | AutoCat",
    "desc": "Buying crypto with a card is the most expensive funding method: the exchange charges a card processing fee (often ~1.5-5% depending on the exchange and region) on top of its spread/fees, the card…",
    "keywords": "crypto cex2 card payment credit, cex · security & kyc, what fees apply when i buy crypto with a credit or debit card",
    "lede": "Card payments cost the merchant/exchange an interchange fee plus processing risk; those costs are passed to the buyer, and banks classify crypto purchases differently.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Buying crypto with a card is the most expensive funding method: the exchange charges a card processing fee (often ~1.5-5% depending on the exchange and region) on top of its spread/fees, the card network may charge a cash-advance/foreign-transaction fee, and some banks treat crypto purchases as a cash advance with immediate interest and no grace period."
      },
      {
        "b": "Most common cause.",
        "t": "The exchange spread is assumed to be the only cost."
      },
      {
        "b": "The fix.",
        "t": "Use bank transfer/open banking for lower fees."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Card payments cost the merchant/exchange an interchange fee plus processing risk; those costs are passed to the buyer, and banks classify crypto purchases differently."
        ],
        "code": {
          "lines": [
            "// cost stack",
            "exchange card fee (~1.5-5%)",
            "card network fee / FX fee",
            "bank: cash advance interest/limit (credit cards)",
            "// bank transfer: cheaper"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The exchange spread is assumed to be the only cost.",
          "Credit card cash-advance interest is ignored.",
          "Large card buys are made without checking limits/fraud blocks."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use bank transfer/open banking for lower fees.",
          "Compare total cost across methods.",
          "Check your bank's crypto purchase/cash-advance policy."
        ]
      }
    ],
    "faq": [
      {
        "q": "What fees apply when I buy crypto with a credit or debit card?",
        "a": "Buying crypto with a card is the most expensive funding method: the exchange charges a card processing fee (often ~1.5-5% depending on the exchange and region) on top of its spread/fees, the card network may charge a cash-advance/foreign-transaction fee, and some banks treat crypto purchases as a cash advance with immediate interest and no grace period. Bank transfers/ACH/open banking are usually much cheaper; check the total fees and your bank's policy before buying with a card, especially with credit."
      },
      {
        "q": "Will a card purchase count as a cash advance?",
        "a": "Some banks classify crypto purchases as cash advances; check your bank's policy."
      },
      {
        "q": "Is SEPA/open banking cheaper?",
        "a": "Usually much cheaper (often free or low fixed fee) than card."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-reg-travel-rule-what-data-exchange.html",
        "t": "What information must accompany a crypto transfer under the Travel Rule?",
        "d": "The Travel Rule requires the originating crypto provider to send the originator's name, the account or wallet address used, and the…"
      },
      {
        "h": "/qa/crypto-cex-kyc-liveness-video-fail.html",
        "t": "Why does my KYC liveness selfie or video keep failing?",
        "d": "A liveness check compares a short selfie video with the face on your ID while asking you to turn or blink: it fails for simple reasons —…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-p2p-escrow-release-steps",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Security & KYC",
    "question": "How do I complete a P2P trade on an exchange safely (escrow release)?",
    "shortQ": "On an exchange P2P marketplace, the seller's crypto is locked in escrow when an order is placed; the buyer pays via the chosen method, marks the order paid, and the seller confirms receipt and releases the crypto from escrow. Buyers must pay only through the order's stated method to the seller's name shown in the order (matching bank account name), and never release/confirm before receiving payment (seller side). If there's a problem, raise a dispute with evidence (receipt, bank statement, chat) inside the order; don't move the trade to Telegram/off-platform.",
    "title": "P2P Escrow: Pay, Mark Paid, Release and Dispute Safely | AutoCat",
    "desc": "On an exchange P2P marketplace, the seller's crypto is locked in escrow when an order is placed; the buyer pays via the chosen method, marks the order paid, and the seller confirms receipt and…",
    "keywords": "crypto cex2 p2p escrow release, cex · security & kyc, how do i complete a p2p trade on an exchange safely (escrow release)",
    "lede": "Escrow protects both sides: the platform holds the crypto until the seller confirms the payment; disputes are resolved by the platform with evidence.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On an exchange P2P marketplace, the seller's crypto is locked in escrow when an order is placed; the buyer pays via the chosen method, marks the order paid, and the seller confirms receipt and releases the crypto from escrow."
      },
      {
        "b": "Most common cause.",
        "t": "The buyer pays to a different account/name than the order shows and is scammed."
      },
      {
        "b": "The fix.",
        "t": "Pay only the exact account/name shown in the order."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Escrow protects both sides: the platform holds the crypto until the seller confirms the payment; disputes are resolved by the platform with evidence."
        ],
        "code": {
          "lines": [
            "// flow",
            "seller lists -> buyer places order -> crypto locked in escrow",
            "buyer pays to the shown account (name must match)",
            "buyer marks paid -> seller verifies & releases",
            "// problems -> dispute in-app with evidence"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The buyer pays to a different account/name than the order shows and is scammed.",
          "The buyer releases before paying or the seller releases before receiving.",
          "Communication moves to Telegram and the trade is taken off-platform."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pay only the exact account/name shown in the order.",
          "Keep communication and evidence in the order chat.",
          "Use the dispute system with bank records."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I complete a P2P trade on an exchange safely (escrow release)?",
        "a": "On an exchange P2P marketplace, the seller's crypto is locked in escrow when an order is placed; the buyer pays via the chosen method, marks the order paid, and the seller confirms receipt and releases the crypto from escrow. Buyers must pay only through the order's stated method to the seller's name shown in the order (matching bank account name), and never release/confirm before receiving payment (seller side). If there's a problem, raise a dispute with evidence (receipt, bank statement, chat) inside the order; don't move the trade to Telegram/off-platform."
      },
      {
        "q": "Can the seller cancel after I paid?",
        "a": "The seller can't release/cancel unilaterally once you mark paid; a dispute resolves it with evidence of payment."
      },
      {
        "q": "What if a bank transfer is reversed?",
        "a": "Reversed payments/chargebacks are a common scam; the dispute process reviews evidence and may freeze accounts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-travel-rule-destination-exchange-name.html",
        "t": "Why does my exchange ask for the name of the exchange I'm sending to?",
        "d": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer:…"
      },
      {
        "h": "/qa/crypto-incident-withdrawal-whitelist-changed.html",
        "t": "An attacker changed my exchange withdrawal whitelist — what now?",
        "d": "Disable withdrawals immediately, sign out all sessions and reset your password and 2FA from a clean device. Then contact the exchange…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-trade-history-export-method",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "How do I export and format my exchange trade history for taxes?",
    "shortQ": "Export trade history from each exchange's Reports/Tax documents page or API (fills, deposits, withdrawals, rewards, transfers), and convert pairs into your tax currency using a documented price source. Most CSVs include timestamp (UTC), pair, side, price, quantity, quote amount, fee (and fee currency) — check that fees in the exchange's token (e.g., BNB) are recorded at their value; gaps in transfers/rewards must be filled from statements. Import into tax software and reconcile the year-end balances against the exchange to catch missing rows.",
    "title": "Exchange Trade History Export: CSV Columns and Gaps | AutoCat",
    "desc": "Export trade history from each exchange's Reports/Tax documents page or API (fills, deposits, withdrawals, rewards, transfers), and convert pairs into your tax currency using a documented price…",
    "keywords": "crypto cex2 tax trade history, cex · records & tax, how do i export and format my exchange trade history for taxes",
    "lede": "Tax reporting needs a complete ledger of acquisitions and disposals with fees; exchange CSVs provide the raw events, which must be normalized to a common currency and cost-basis method.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Export trade history from each exchange's Reports/Tax documents page or API (fills, deposits, withdrawals, rewards, transfers), and convert pairs into your tax currency using a documented price source."
      },
      {
        "b": "Most common cause.",
        "t": "Only trades are exported and rewards/airdrops/transfers are missed."
      },
      {
        "b": "The fix.",
        "t": "Export all event types, not only trades."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Tax reporting needs a complete ledger of acquisitions and disposals with fees; exchange CSVs provide the raw events, which must be normalized to a common currency and cost-basis method."
        ],
        "code": {
          "lines": [
            "// export per exchange",
            "trade history, deposits, withdrawals, rewards, transfers",
            "columns: time (UTC), pair, side, price, qty, quote, fee, feeCurrency",
            "// convert to tax currency; reconcile year-end balances"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only trades are exported and rewards/airdrops/transfers are missed.",
          "Fees paid in BNB/other tokens are ignored or valued at $0.",
          "Timestamps in local time are mixed with UTC rows."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Export all event types, not only trades.",
          "Record fee currency values.",
          "Reconcile total balances at year-end against the exchange."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I export and format my exchange trade history for taxes?",
        "a": "Export trade history from each exchange's Reports/Tax documents page or API (fills, deposits, withdrawals, rewards, transfers), and convert pairs into your tax currency using a documented price source. Most CSVs include timestamp (UTC), pair, side, price, quantity, quote amount, fee (and fee currency) — check that fees in the exchange's token (e.g., BNB) are recorded at their value; gaps in transfers/rewards must be filled from statements. Import into tax software and reconcile the year-end balances against the exchange to catch missing rows."
      },
      {
        "q": "Do exchanges provide cost basis?",
        "a": "Some do for covered lots (e.g., US 1099-DA), but for cross-exchange/wallet activity you must track basis yourself."
      },
      {
        "q": "How far back is history available?",
        "a": "Varies; export early before accounts close or data limits apply."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-turbotax-1099-da-import.html",
        "t": "Can I import 1099-DA or exchange reports into TurboTax?",
        "d": "TurboTax supports importing crypto transactions through integrations with exchanges and partners like CoinTracker, and can import certain…"
      },
      {
        "h": "/qa/crypto-tax-us-specific-id-cost-basis.html",
        "t": "Can I use specific identification for crypto cost basis in the US?",
        "d": "Yes. Under Rev. Rul. 2024-21, taxpayers may use specific identification of units of cryptocurrency to determine basis and holding period…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-lot-tracking-average-cost",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "How do I track cost basis lots when the exchange only shows an average price?",
    "shortQ": "An exchange's displayed average buy price is not a tax cost-basis method by itself; you must apply your jurisdiction's allowed method: Korea's crypto tax uses the total average cost method (총평균법) across holdings per asset, the US allows specific identification/FIFO (average cost only for certain assets), and others vary. Track each acquisition (date, quantity, price, fee) in a ledger or tax tool, apply the method consistently, and document transfers between your own wallets so basis follows the coins (not treated as a sale).",
    "title": "Cost Basis Lots: Average Cost vs FIFO for Exchange Trades | AutoCat",
    "desc": "An exchange's displayed average buy price is not a tax cost-basis method by itself; you must apply your jurisdiction's allowed method: Korea's crypto tax uses the total average cost method (총평균법)…",
    "keywords": "crypto cex2 tax lot tracking, cex · records & tax, how do i track cost basis lots when the exchange only shows an average price",
    "lede": "Tax rules define how cost is matched to disposals; an exchange display lumps lots differently, so a lot-level ledger is needed for a defensible calculation.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An exchange's displayed average buy price is not a tax cost-basis method by itself; you must apply your jurisdiction's allowed method: Korea's crypto tax uses the total average cost method (총평균법) across holdings per asset, the US allows specific identification/FIFO (average cost only for certain assets), and others vary."
      },
      {
        "b": "Most common cause.",
        "t": "Exchange average price is used as cost basis without a lot ledger."
      },
      {
        "b": "The fix.",
        "t": "Maintain a lot ledger from all sources."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Tax rules define how cost is matched to disposals; an exchange display lumps lots differently, so a lot-level ledger is needed for a defensible calculation."
        ],
        "code": {
          "lines": [
            "// ledger per asset: date, qty, price, fee",
            "methods: total average / FIFO / specific ID (jurisdiction-specific)",
            "// transfers: carry basis to destination wallet",
            "// document method consistently"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Exchange average price is used as cost basis without a lot ledger.",
          "Transfers between own wallets are treated as disposals and reset basis.",
          "The method is changed year to year without documentation."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Maintain a lot ledger from all sources.",
          "Apply your jurisdiction's method consistently.",
          "Record transfers as basis carry-over."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I track cost basis lots when the exchange only shows an average price?",
        "a": "An exchange's displayed average buy price is not a tax cost-basis method by itself; you must apply your jurisdiction's allowed method: Korea's crypto tax uses the total average cost method (총평균법) across holdings per asset, the US allows specific identification/FIFO (average cost only for certain assets), and others vary. Track each acquisition (date, quantity, price, fee) in a ledger or tax tool, apply the method consistently, and document transfers between your own wallets so basis follows the coins (not treated as a sale)."
      },
      {
        "q": "What is total average cost (총평균법)?",
        "a": "A method averaging the acquisition cost of all holdings of an asset; Korea's virtual asset tax is designed to use it."
      },
      {
        "q": "Can I pick lots in the US?",
        "a": "Specific identification is allowed for crypto in the US if you document which lots were sold."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "How do I import a wallet's transactions into a tax tool with CSV?",
        "d": "Export or sync the wallet's transaction history, then map it to the tax tool's CSV format: date and time in UTC, transaction type (sent,…"
      },
      {
        "h": "/qa/crypto-tax-korea-bithumb-statement-download.html",
        "t": "How do I download a Bithumb transaction statement?",
        "d": "Log in to Bithumb on the PC web, go to My Page or the transaction history section and choose trade history or deposit/withdrawal history…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-transfer-between-own-accounts",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "Is moving crypto between my own accounts or exchanges taxable?",
    "shortQ": "Transferring crypto between wallets/accounts you own is generally not a taxable disposal (no sale/exchange), but it's not free of record-keeping: the cost basis carries over to the destination, the network/withdrawal fee may be a disposal of the fee amount (valued at transfer time) or an acquisition/cost adjustment depending on jurisdiction, and transfers to someone else's account may be a gift/taxable event. Record each transfer with date, quantity, tx hash, fee, and treat it as a move in your ledger, not a sale.",
    "title": "Own-Wallet Transfers: Non-Taxable Moves but Track Basis and Fees | AutoCat",
    "desc": "Transferring crypto between wallets/accounts you own is generally not a taxable disposal (no sale/exchange), but it's not free of record-keeping: the cost basis carries over to the destination, the…",
    "keywords": "crypto cex2 tax transfer between, cex · records & tax, is moving crypto between my own accounts or exchanges taxable",
    "lede": "Taxable events occur on disposal/exchange/income; self-transfers are moves that require basis tracking and fee treatment.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Transferring crypto between wallets/accounts you own is generally not a taxable disposal (no sale/exchange), but it's not free of record-keeping: the cost basis carries over to the destination, the network/withdrawal fee may be a disposal of the fee amount (valued at transfer time) or an acquisition/cost adjustment depending on jurisdiction, and transfers to someone else's account may be a gift/taxable event."
      },
      {
        "b": "Most common cause.",
        "t": "Self-transfers are imported as sales and generate fake gains."
      },
      {
        "b": "The fix.",
        "t": "Mark own-account transfers as transfers in tax software."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Taxable events occur on disposal/exchange/income; self-transfers are moves that require basis tracking and fee treatment."
        ],
        "code": {
          "lines": [
            "// record",
            "date, asset, qty, from/to, hash, fee",
            "basis carries over (not a sale)",
            "// fee: often treated as disposal/adjustment",
            "// transfer to a third party = gift/sale"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Self-transfers are imported as sales and generate fake gains.",
          "Fees are ignored.",
          "A transfer to a friend/family is treated as non-taxable self-transfer."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Mark own-account transfers as transfers in tax software.",
          "Carry the basis to the destination.",
          "Record fees and tx hashes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is moving crypto between my own accounts or exchanges taxable?",
        "a": "Transferring crypto between wallets/accounts you own is generally not a taxable disposal (no sale/exchange), but it's not free of record-keeping: the cost basis carries over to the destination, the network/withdrawal fee may be a disposal of the fee amount (valued at transfer time) or an acquisition/cost adjustment depending on jurisdiction, and transfers to someone else's account may be a gift/taxable event. Record each transfer with date, quantity, tx hash, fee, and treat it as a move in your ledger, not a sale."
      },
      {
        "q": "Does transferring to my hardware wallet trigger tax?",
        "a": "No; it's your own wallet, so no disposal, but keep the basis."
      },
      {
        "q": "What about a gift to family?",
        "a": "Gifting can be a taxable/gift-tax event depending on jurisdiction; check gift tax rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-turbotax-1099-da-import.html",
        "t": "Can I import 1099-DA or exchange reports into TurboTax?",
        "d": "TurboTax supports importing crypto transactions through integrations with exchanges and partners like CoinTracker, and can import certain…"
      },
      {
        "h": "/qa/crypto-tax-us-specific-id-cost-basis.html",
        "t": "Can I use specific identification for crypto cost basis in the US?",
        "d": "Yes. Under Rev. Rul. 2024-21, taxpayers may use specific identification of units of cryptocurrency to determine basis and holding period…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-fee-deductibility-cost-basis",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "Are trading fees and network fees deductible from crypto taxes?",
    "shortQ": "Treatment depends on jurisdiction, but commonly: fees paid to acquire crypto (trading fees, purchase fees) are added to the cost basis, and fees paid to sell (trading fees, network fees on a disposal) reduce the sale proceeds, lowering the gain; gas fees for moving your own coins are generally not deductible unless they relate to a disposal/income event. Rewards/fees paid in kind (e.g., BNB) have their own value. Keep fee records (amount, currency, USD/KRW value at the time) and be consistent with how your tax software/advisor applies them.",
    "title": "Crypto Fees and Taxes: Add Fees to Basis or Reduce Proceeds | AutoCat",
    "desc": "Treatment depends on jurisdiction, but commonly: fees paid to acquire crypto (trading fees, purchase fees) are added to the cost basis, and fees paid to sell (trading fees, network fees on a…",
    "keywords": "crypto cex2 tax fee deductibility, cex · records & tax, are trading fees and network fees deductible from crypto taxes",
    "lede": "Transaction costs adjust the gain calculation (basis or proceeds) rather than being separate deductions in many systems; tracking them precisely requires per-event fee values.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Treatment depends on jurisdiction, but commonly: fees paid to acquire crypto (trading fees, purchase fees) are added to the cost basis, and fees paid to sell (trading fees, network fees on a disposal) reduce the sale proceeds, lowering the gain; gas fees for moving your own coins are generally not deductible unless they relate to a disposal/income event."
      },
      {
        "b": "Most common cause.",
        "t": "All fees are ignored in gain calculations."
      },
      {
        "b": "The fix.",
        "t": "Record fee amount and value per transaction."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Transaction costs adjust the gain calculation (basis or proceeds) rather than being separate deductions in many systems; tracking them precisely requires per-event fee values."
        ],
        "code": {
          "lines": [
            "// common treatment",
            "buy fee -> cost basis += fee",
            "sell fee -> proceeds -= fee",
            "// self-transfer gas: usually not deductible",
            "// fees in BNB/other tokens: value at time"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "All fees are ignored in gain calculations.",
          "BNB fee discounts are valued at zero.",
          "Self-transfer gas is counted as a deduction everywhere."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Record fee amount and value per transaction.",
          "Apply fees to basis/proceeds per your jurisdiction.",
          "Ask a tax advisor for your specific case."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are trading fees and network fees deductible from crypto taxes?",
        "a": "Treatment depends on jurisdiction, but commonly: fees paid to acquire crypto (trading fees, purchase fees) are added to the cost basis, and fees paid to sell (trading fees, network fees on a disposal) reduce the sale proceeds, lowering the gain; gas fees for moving your own coins are generally not deductible unless they relate to a disposal/income event. Rewards/fees paid in kind (e.g., BNB) have their own value. Keep fee records (amount, currency, USD/KRW value at the time) and be consistent with how your tax software/advisor applies them."
      },
      {
        "q": "What about staking/withdrawal fees on rewards?",
        "a": "If they relate to earning income or disposing assets, treatment varies; document and apply consistently."
      },
      {
        "q": "Are exchange withdrawal fees the same as network fees?",
        "a": "The exchange's withdrawal fee includes network cost and may exceed the on-chain fee; use the amount actually charged."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What does Form 1099-DA report for 2025 and 2026 sales?",
        "d": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such as…"
      },
      {
        "h": "/qa/crypto-tax-us-wallet-transfer-not-taxable.html",
        "t": "Is moving crypto between my own wallets taxable in the US?",
        "d": "No. Transferring cryptocurrency between wallets or accounts that you own and control is not a sale or disposition, so there is no gain or…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-referral-rebate-income",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "How are exchange referral rebates and commissions taxed?",
    "shortQ": "Referral commissions, trading rebates and cashback paid by an exchange in USDT/USDC/BNB/tokens are generally taxable income at the time you receive them (ordinary/other income at fair market value), which then becomes your cost basis in the received asset. Some platforms issue vouchers/coupons (non-transferable) which may not be taxable until used/redeemed. Keep a record of each rebate (date, amount, asset, value) and report it per your jurisdiction's rules; business-like activity may be self-employment income.",
    "title": "Referral Rebates: Taxable Income When Received (Misc/Other) | AutoCat",
    "desc": "Referral commissions, trading rebates and cashback paid by an exchange in USDT/USDC/BNB/tokens are generally taxable income at the time you receive them (ordinary/other income at fair market value),…",
    "keywords": "crypto cex2 tax referral rebate, cex · records & tax, how are exchange referral rebates and commissions taxed",
    "lede": "Receiving value for services/referrals is taxable income at receipt; the FMV becomes basis for later disposal.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Referral commissions, trading rebates and cashback paid by an exchange in USDT/USDC/BNB/tokens are generally taxable income at the time you receive them (ordinary/other income at fair market value), which then becomes your cost basis in the received asset."
      },
      {
        "b": "Most common cause.",
        "t": "Rebates are assumed tax-free because they're 'from the exchange'."
      },
      {
        "b": "The fix.",
        "t": "Record each rebate with date and FMV."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Receiving value for services/referrals is taxable income at receipt; the FMV becomes basis for later disposal."
        ],
        "code": {
          "lines": [
            "// record",
            "date, asset, amount, FMV at receipt, source (referral/rebate)",
            "income at FMV -> basis = FMV",
            "// vouchers: taxable when redeemed (check)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Rebates are assumed tax-free because they're 'from the exchange'.",
          "Rebates are recorded at a later price instead of receipt-date value.",
          "Business-level referral activity is ignored as self-employment/other income."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Record each rebate with date and FMV.",
          "Report as income per local rules.",
          "Track basis for later sales."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are exchange referral rebates and commissions taxed?",
        "a": "Referral commissions, trading rebates and cashback paid by an exchange in USDT/USDC/BNB/tokens are generally taxable income at the time you receive them (ordinary/other income at fair market value), which then becomes your cost basis in the received asset. Some platforms issue vouchers/coupons (non-transferable) which may not be taxable until used/redeemed. Keep a record of each rebate (date, amount, asset, value) and report it per your jurisdiction's rules; business-like activity may be self-employment income."
      },
      {
        "q": "What if the rebate is in BNB and I use it for fees?",
        "a": "The receipt is income at FMV; using BNB for fees is a separate disposal/fee event."
      },
      {
        "q": "Are exchange coupons taxable?",
        "a": "Non-transferable coupons/vouchers are often not taxable until used; check local treatment."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-koinly-api-sync-missing-tx.html",
        "t": "Why are transactions missing after Koinly's API sync, and how do I fix it?",
        "d": "Koinly's API sync reads only the rows the exchange or wallet connection exposes and up to the window the venue allows; an unlisted token, a…"
      },
      {
        "h": "/qa/crypto-tax-korea-250-deduction-calculation.html",
        "t": "How does Korea's 2.5 million won crypto deduction work?",
        "d": "Once the virtual asset tax begins, a resident can deduct 2.5 million won per year from virtual asset income when calculating taxable…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-staking-reward-exchange-report",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "How are staking rewards on an exchange reported for tax?",
    "shortQ": "Staking rewards credited by an exchange are generally treated as ordinary income at the fair market value when received (for most jurisdictions that tax staking), and that value becomes your cost basis in the asset; selling later creates capital gain/loss (short or long term depending on holding period). Some countries defer or treat staking differently; the exchange may report rewards separately (e.g., in a rewards statement/tax CSV). Export the reward history with timestamps and values and keep the exchange's commission details if relevant.",
    "title": "Staking Rewards Tax: Income at Receipt and Cost Basis | AutoCat",
    "desc": "Staking rewards credited by an exchange are generally treated as ordinary income at the fair market value when received (for most jurisdictions that tax staking), and that value becomes your cost…",
    "keywords": "crypto cex2 tax staking reward, cex · records & tax, how are staking rewards on an exchange reported for tax",
    "lede": "Staking creates new income at receipt; the FMV at that time sets basis for the subsequent disposal.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Staking rewards credited by an exchange are generally treated as ordinary income at the fair market value when received (for most jurisdictions that tax staking), and that value becomes your cost basis in the asset; selling later creates capital gain/loss (short or long term depending on holding period)."
      },
      {
        "b": "Most common cause.",
        "t": "Staking rewards are treated as capital gains only when sold."
      },
      {
        "b": "The fix.",
        "t": "Export staking/rewards history with dates and values."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Staking creates new income at receipt; the FMV at that time sets basis for the subsequent disposal."
        ],
        "code": {
          "lines": [
            "// event 1: reward received -> income = qty * FMV",
            "// event 2: later sale -> capital gain = proceeds - basis",
            "// export rewards history (date, qty, value)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Staking rewards are treated as capital gains only when sold.",
          "Rewards are valued at year-end price instead of receipt date.",
          "Rewards from exchange Earn (flexible/locked) are ignored in exports."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Export staking/rewards history with dates and values.",
          "Report income at receipt and track basis.",
          "Consult local rules on staking treatment/timing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are staking rewards on an exchange reported for tax?",
        "a": "Staking rewards credited by an exchange are generally treated as ordinary income at the fair market value when received (for most jurisdictions that tax staking), and that value becomes your cost basis in the asset; selling later creates capital gain/loss (short or long term depending on holding period). Some countries defer or treat staking differently; the exchange may report rewards separately (e.g., in a rewards statement/tax CSV). Export the reward history with timestamps and values and keep the exchange's commission details if relevant."
      },
      {
        "q": "Are flexible Earn rewards treated the same?",
        "a": "Generally yes if they're staking/lending rewards; interest from lending may be treated as interest income depending on jurisdiction."
      },
      {
        "q": "What if rewards are auto-compounded?",
        "a": "Each reward/compounding event may be income at receipt; check the exchange's record of events."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Does Korea's exchange reporting identify my trades while tax is deferred?",
        "d": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit…"
      },
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "How do I import a wallet's transactions into a tax tool with CSV?",
        "d": "Export or sync the wallet's transaction history, then map it to the tax tool's CSV format: date and time in UTC, transaction type (sent,…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-futures-pnl-report",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "How do I get my futures PnL report for taxes from an exchange?",
    "shortQ": "Exchanges provide futures transaction history/PnL reports (realized PnL, fees, funding payments, closed positions); export the full period including funding fee history and fee charges, because realized PnL in the dashboard may be net of fees or exclude funding. Tax treatment of derivatives varies: in the US, futures/options may be section 1256 (60/40 mark-to-market) while offshore perpetuals' treatment is debated; in Korea, derivatives income has its own income category/withholding. Consult a tax advisor for your jurisdiction and reconcile the export with account balance changes.",
    "title": "Futures PnL Tax Report: Realized PnL, Fees and Funding Export | AutoCat",
    "desc": "Exchanges provide futures transaction history/PnL reports (realized PnL, fees, funding payments, closed positions); export the full period including funding fee history and fee charges, because…",
    "keywords": "crypto cex2 tax futures pnl, cex · records & tax, how do i get my futures pnl report for taxes from an exchange",
    "lede": "Futures PnL = realized trading PnL + funding − fees; tax reporting needs event-level data and jurisdiction-specific derivative rules.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchanges provide futures transaction history/PnL reports (realized PnL, fees, funding payments, closed positions); export the full period including funding fee history and fee charges, because realized PnL in the dashboard may be net of fees or exclude funding."
      },
      {
        "b": "Most common cause.",
        "t": "Dashboard 'PnL' is used directly without fees/funding."
      },
      {
        "b": "The fix.",
        "t": "Export futures trade, funding and fee history separately."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Futures PnL = realized trading PnL + funding − fees; tax reporting needs event-level data and jurisdiction-specific derivative rules."
        ],
        "code": {
          "lines": [
            "// export",
            "futures trade history: closed PnL, fees, funding fees",
            "reconcile: PnL - fees +/- funding = balance change",
            "// treatment: US 1256 / Korea derivatives / others"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Dashboard 'PnL' is used directly without fees/funding.",
          "Funding payments are not exported and are missed.",
          "Derivative rules are assumed the same as spot."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Export futures trade, funding and fee history separately.",
          "Reconcile with balance changes.",
          "Check derivative tax rules with an advisor."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get my futures PnL report for taxes from an exchange?",
        "a": "Exchanges provide futures transaction history/PnL reports (realized PnL, fees, funding payments, closed positions); export the full period including funding fee history and fee charges, because realized PnL in the dashboard may be net of fees or exclude funding. Tax treatment of derivatives varies: in the US, futures/options may be section 1256 (60/40 mark-to-market) while offshore perpetuals' treatment is debated; in Korea, derivatives income has its own income category/withholding. Consult a tax advisor for your jurisdiction and reconcile the export with account balance changes."
      },
      {
        "q": "Are funding payments deductible?",
        "a": "Treatment varies (cost of position vs capital); document them and follow local rules."
      },
      {
        "q": "What is section 1256?",
        "a": "US tax rule for certain futures/options: 60% long-term/40% short-term and mark-to-market at year-end."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-metamask-export-history.html",
        "t": "How do I export MetaMask transaction history?",
        "d": "MetaMask does not provide a complete built-in CSV export of all on-chain history in every version. You can view activity in MetaMask…"
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What does Form 1099-DA report for 2025 and 2026 sales?",
        "d": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such as…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-convert-trade-event",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "Is using an exchange's Convert function a taxable trade?",
    "shortQ": "Yes, in most jurisdictions (including Korea's planned crypto tax and the US), converting one crypto to another via Convert is a disposal of the first asset at its fair market value, creating a capital gain/loss versus your cost basis; the acquired asset gets a new basis at the conversion value. The Convert price includes a spread (the exchange's fee) which affects the effective price; record the conversion rate/value and fees. Converting to a stablecoin is still a trade (not a tax-free 'cash' move); converting fiat→crypto is an acquisition, not a taxable event.",
    "title": "Exchange Convert: Crypto-to-Crypto Swaps Are Disposals | AutoCat",
    "desc": "Yes, in most jurisdictions (including Korea's planned crypto tax and the US), converting one crypto to another via Convert is a disposal of the first asset at its fair market value, creating a…",
    "keywords": "crypto cex2 tax convert trade, cex · records & tax, is using an exchange's convert function a taxable trade",
    "lede": "A crypto-to-crypto swap is an exchange of property; the fair market value of what you give up is the proceeds, and the new asset's basis is its value.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes, in most jurisdictions (including Korea's planned crypto tax and the US), converting one crypto to another via Convert is a disposal of the first asset at its fair market value, creating a capital gain/loss versus your cost basis; the acquired asset gets a new basis at the conversion value."
      },
      {
        "b": "Most common cause.",
        "t": "Crypto-to-crypto conversions are assumed non-taxable swaps."
      },
      {
        "b": "The fix.",
        "t": "Record each conversion with both values and fees."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A crypto-to-crypto swap is an exchange of property; the fair market value of what you give up is the proceeds, and the new asset's basis is its value."
        ],
        "code": {
          "lines": [
            "// convert",
            "dispose asset A at FMV -> gain = FMV - basis(A)",
            "acquire asset B with basis = FMV",
            "// fiat -> crypto: acquisition only",
            "// crypto -> stablecoin: disposal"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Crypto-to-crypto conversions are assumed non-taxable swaps.",
          "Converting to USDC is treated like withdrawing cash.",
          "The spread/fee is ignored in the value."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Record each conversion with both values and fees.",
          "Report gain/loss on the disposed asset.",
          "Keep consistent FMV sources."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is using an exchange's Convert function a taxable trade?",
        "a": "Yes, in most jurisdictions (including Korea's planned crypto tax and the US), converting one crypto to another via Convert is a disposal of the first asset at its fair market value, creating a capital gain/loss versus your cost basis; the acquired asset gets a new basis at the conversion value. The Convert price includes a spread (the exchange's fee) which affects the effective price; record the conversion rate/value and fees. Converting to a stablecoin is still a trade (not a tax-free 'cash' move); converting fiat→crypto is an acquisition, not a taxable event."
      },
      {
        "q": "Is converting USDC to USDT taxable?",
        "a": "Usually yes if their values differ/a disposal is deemed, though the gain is tiny; check local rules."
      },
      {
        "q": "Does the Convert spread count as a fee?",
        "a": "It's part of the effective price; document both the quoted rate and amount received."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-crypto-tax-fifo-cost-basis-error.html",
        "t": "Why is my crypto tax cost basis wrong when I use FIFO?",
        "d": "FIFO matches each sale to the oldest lots you still hold, including lots bought on another exchange or wallet; a missing transfer, a fee…"
      },
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Does Korea's exchange reporting identify my trades while tax is deferred?",
        "d": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-small-balance-dust-convert",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "Is converting small dust balances on an exchange taxable?",
    "shortQ": "Converting small leftover balances (dust) to BNB/USDT via the exchange's convert-small-balance feature is still a disposal of those assets in most jurisdictions, creating small capital gains/losses based on the conversion value versus basis. The amounts are tiny but should be recorded for completeness; the exchange may include them in trade history exports or report them separately. Check whether the feature has a minimum, fees, and whether the export includes the conversion events; reconcile any missing rows.",
    "title": "Dust Convert: Small-Balance Conversions and Tax Reporting | AutoCat",
    "desc": "Converting small leftover balances (dust) to BNB/USDT via the exchange's convert-small-balance feature is still a disposal of those assets in most jurisdictions, creating small capital gains/losses…",
    "keywords": "crypto cex2 tax small balance, cex · records & tax, is converting small dust balances on an exchange taxable",
    "lede": "Any exchange of crypto for another asset (even dust) is a disposal at FMV; small amounts still need a record though the tax effect is small.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Converting small leftover balances (dust) to BNB/USDT via the exchange's convert-small-balance feature is still a disposal of those assets in most jurisdictions, creating small capital gains/losses based on the conversion value versus basis."
      },
      {
        "b": "Most common cause.",
        "t": "Dust conversions are assumed non-events and skipped in reporting."
      },
      {
        "b": "The fix.",
        "t": "Export trade history after dust conversions and check they appear."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Any exchange of crypto for another asset (even dust) is a disposal at FMV; small amounts still need a record though the tax effect is small."
        ],
        "code": {
          "lines": [
            "// dust convert",
            "dispose dust at FMV -> gain/loss = tiny",
            "// check: included in trade history export?",
            "// record if missing"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Dust conversions are assumed non-events and skipped in reporting.",
          "The rows are missing from the export and balances don't reconcile.",
          "Dust conversion is confused with a fee."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Export trade history after dust conversions and check they appear.",
          "Record missing conversions manually.",
          "Reconcile balances."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is converting small dust balances on an exchange taxable?",
        "a": "Converting small leftover balances (dust) to BNB/USDT via the exchange's convert-small-balance feature is still a disposal of those assets in most jurisdictions, creating small capital gains/losses based on the conversion value versus basis. The amounts are tiny but should be recorded for completeness; the exchange may include them in trade history exports or report them separately. Check whether the feature has a minimum, fees, and whether the export includes the conversion events; reconcile any missing rows."
      },
      {
        "q": "Are dust conversions worth reporting?",
        "a": "Yes for completeness; the amount is small but unreported disposals can cause reconciliation issues."
      },
      {
        "q": "Does the exchange charge a fee for dust conversion?",
        "a": "Some exchanges charge a fee or apply a conversion rate for dust conversion; check the exchange's current terms."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-exchange-trade-to-coin-swap.html",
        "t": "Is a coin-to-coin swap taxed in Korea?",
        "d": "Yes, once the virtual asset tax starts, exchanging one virtual asset for another is treated as a transfer and is taxable. The gain is…"
      },
      {
        "h": "/qa/crypto-portfolio-awaken-tax-defi-import.html",
        "t": "How does Awaken Tax handle DeFi and NFT transactions?",
        "d": "Awaken Tax is a crypto tax tool focused on DeFi and NFTs, syncing on-chain wallet data across EVM chains and Solana to recognize liquidity…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-earn-flexible-redemption",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "Is redeeming from exchange Earn (flexible/locked) a taxable event?",
    "shortQ": "Redeeming the principal from an exchange Earn product (flexible savings/locked staking) is generally returning your own asset, not a disposal (though if the product converted it to another token, that's a trade); the rewards/interest you earned are taxable income at receipt (or when credited, depending on the product and jurisdiction). Locked products may have early-redemption penalties or convert the asset; check what the redemption does and record income events. For lending products, interest is typically income when received.",
    "title": "Earn Redemption: Return of Principal vs Reward Income | AutoCat",
    "desc": "Redeeming the principal from an exchange Earn product (flexible savings/locked staking) is generally returning your own asset, not a disposal (though if the product converted it to another token,…",
    "keywords": "crypto cex2 tax earn flexible, cex · records & tax, is redeeming from exchange earn (flexible/locked) a taxable event",
    "lede": "Taxable events in Earn are the reward/interest accruals and any asset conversion; withdrawing the same asset you deposited is a return of capital.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Redeeming the principal from an exchange Earn product (flexible savings/locked staking) is generally returning your own asset, not a disposal (though if the product converted it to another token, that's a trade); the rewards/interest you earned are taxable income at receipt (or when credited, depending on the product and jurisdiction)."
      },
      {
        "b": "Most common cause.",
        "t": "Rewards are taxed only when redeemed (should be at receipt)."
      },
      {
        "b": "The fix.",
        "t": "Export reward events with dates/values."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "Taxable events in Earn are the reward/interest accruals and any asset conversion; withdrawing the same asset you deposited is a return of capital."
        ],
        "code": {
          "lines": [
            "// deposit: no tax",
            "// rewards: income at FMV when credited",
            "// redeem same asset: return of principal (no tax)",
            "// early redemption penalty / conversion: check"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Rewards are taxed only when redeemed (should be at receipt).",
          "Redemption of a converted product is assumed non-taxable.",
          "Early redemption penalties are ignored."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Export reward events with dates/values.",
          "Check the product's redemption mechanics.",
          "Report income at receipt."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is redeeming from exchange Earn (flexible/locked) a taxable event?",
        "a": "Redeeming the principal from an exchange Earn product (flexible savings/locked staking) is generally returning your own asset, not a disposal (though if the product converted it to another token, that's a trade); the rewards/interest you earned are taxable income at receipt (or when credited, depending on the product and jurisdiction). Locked products may have early-redemption penalties or convert the asset; check what the redemption does and record income events. For lending products, interest is typically income when received."
      },
      {
        "q": "What if Earn pays in a different token?",
        "a": "The reward is income at FMV; any conversion of principal may be a taxable trade."
      },
      {
        "q": "Are lock-up early redemption penalties deductible?",
        "a": "They reduce the value received; treatment varies—document the penalty."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What does Form 1099-DA report for 2025 and 2026 sales?",
        "d": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such as…"
      },
      {
        "h": "/qa/crypto-tax-korea-bithumb-statement-download.html",
        "t": "How do I download a Bithumb transaction statement?",
        "d": "Log in to Bithumb on the PC web, go to My Page or the transaction history section and choose trade history or deposit/withdrawal history…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-withdrawal-fee-record",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "How do I record exchange withdrawal fees for tax purposes?",
    "shortQ": "Exchange withdrawal fees are charged in the asset withdrawn (or another asset like BNB); if the fee is taken from the asset, it can be treated as a disposal/sale of that fee amount at FMV (or a cost adjustment, depending on jurisdiction), and network fees for moving to your own wallet are usually not deductible beyond that. Record the fee amount, asset, USD/KRW value at the time, and the tx hash; the exchange's withdrawal statement shows the fee, and the on-chain transaction shows the actual network fee (which may be less than the exchange fee).",
    "title": "Withdrawal Fees: Record, Value and Treatment | AutoCat",
    "desc": "Exchange withdrawal fees are charged in the asset withdrawn (or another asset like BNB); if the fee is taken from the asset, it can be treated as a disposal/sale of that fee amount at FMV (or a cost…",
    "keywords": "crypto cex2 tax withdrawal fee, cex · records & tax, how do i record exchange withdrawal fees for tax purposes",
    "lede": "Fees on disposals reduce proceeds; fees for self-transfers are generally not deductible but the fee asset's disposition must be accounted for.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchange withdrawal fees are charged in the asset withdrawn (or another asset like BNB); if the fee is taken from the asset, it can be treated as a disposal/sale of that fee amount at FMV (or a cost adjustment, depending on jurisdiction), and network fees for moving to your own wallet are usually not deductible beyond that."
      },
      {
        "b": "Most common cause.",
        "t": "The exchange withdrawal fee is assumed to equal the on-chain fee."
      },
      {
        "b": "The fix.",
        "t": "Record the fee and its FMV at the time."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Fees on disposals reduce proceeds; fees for self-transfers are generally not deductible but the fee asset's disposition must be accounted for."
        ],
        "code": {
          "lines": [
            "// record",
            "withdrawal amount, fee amount + asset, FMV, tx hash",
            "exchange fee vs on-chain network fee may differ",
            "// treatment: disposal/cost per jurisdiction"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The exchange withdrawal fee is assumed to equal the on-chain fee.",
          "Fees in BNB are valued at zero.",
          "Withdrawal fees are ignored in the ledger."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Record the fee and its FMV at the time.",
          "Check the withdrawal record for the fee currency.",
          "Apply local treatment for fee disposal/deduction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I record exchange withdrawal fees for tax purposes?",
        "a": "Exchange withdrawal fees are charged in the asset withdrawn (or another asset like BNB); if the fee is taken from the asset, it can be treated as a disposal/sale of that fee amount at FMV (or a cost adjustment, depending on jurisdiction), and network fees for moving to your own wallet are usually not deductible beyond that. Record the fee amount, asset, USD/KRW value at the time, and the tx hash; the exchange's withdrawal statement shows the fee, and the on-chain transaction shows the actual network fee (which may be less than the exchange fee)."
      },
      {
        "q": "Is the withdrawal fee deductible?",
        "a": "It may reduce proceeds on a disposal; for self-transfers it's usually not deductible but the fee's disposal is accounted for."
      },
      {
        "q": "Why is the exchange fee higher than the network fee?",
        "a": "The exchange bundles processing/margin; the fee charged is what matters for your records."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-wallet-transfer-not-taxable.html",
        "t": "Is moving crypto between my own wallets taxable in the US?",
        "d": "No. Transferring cryptocurrency between wallets or accounts that you own and control is not a sale or disposition, so there is no gain or…"
      },
      {
        "h": "/qa/crypto-tax-korea-vat-on-exchange-fees.html",
        "t": "Is VAT charged on Korean exchange trading fees?",
        "d": "Trading fees paid to Korean virtual asset exchanges are fees for services and are generally subject to VAT at 10 percent, while the sale or…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-deposit-fee-record",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "Do crypto deposits to an exchange have fees, and how are they recorded?",
    "shortQ": "Crypto deposits to an exchange are usually free from the exchange's side, but the sender pays the network (gas) fee on-chain. If you're sending from your own wallet, that gas fee is a cost of moving your own assets—generally not deductible unless it relates to a disposal or income event—and should still be recorded (tx hash, fee, date). For ERC-20 deposits, the gas is paid in ETH and may be separate from the deposit amount; for fiat deposits, bank fees may apply. Keep deposit records for source-of-funds and accounting.",
    "title": "Crypto Deposit Fees: Network Gas vs Exchange Fee | AutoCat",
    "desc": "Crypto deposits to an exchange are usually free from the exchange's side, but the sender pays the network (gas) fee on-chain.",
    "keywords": "crypto cex2 tax deposit fee, cex · records & tax, do crypto deposits to an exchange have fees, and how are they recorded",
    "lede": "On-chain fees are paid by the sender in the network's gas token; exchanges typically don't charge deposit fees; tax treatment depends on whether the move is a disposal or self-transfer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Crypto deposits to an exchange are usually free from the exchange's side, but the sender pays the network (gas) fee on-chain."
      },
      {
        "b": "Most common cause.",
        "t": "Deposit gas fees are counted as deductible in all jurisdictions."
      },
      {
        "b": "The fix.",
        "t": "Record on-chain fees and tx hashes."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "On-chain fees are paid by the sender in the network's gas token; exchanges typically don't charge deposit fees; tax treatment depends on whether the move is a disposal or self-transfer."
        ],
        "code": {
          "lines": [
            "// deposit record",
            "tx hash, amount, gas fee (asset + value), date",
            "// fiat deposit: bank fee",
            "// self-transfer gas: usually not deductible"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Deposit gas fees are counted as deductible in all jurisdictions.",
          "Deposit fee is assumed charged by the exchange.",
          "Deposit records are not kept for source-of-funds."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Record on-chain fees and tx hashes.",
          "Check bank fees for fiat deposits.",
          "Apply local rules on fee deductibility."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do crypto deposits to an exchange have fees, and how are they recorded?",
        "a": "Crypto deposits to an exchange are usually free from the exchange's side, but the sender pays the network (gas) fee on-chain. If you're sending from your own wallet, that gas fee is a cost of moving your own assets—generally not deductible unless it relates to a disposal or income event—and should still be recorded (tx hash, fee, date). For ERC-20 deposits, the gas is paid in ETH and may be separate from the deposit amount; for fiat deposits, bank fees may apply. Keep deposit records for source-of-funds and accounting."
      },
      {
        "q": "Does the exchange charge deposit fees for crypto?",
        "a": "Generally no (the sender pays network gas); fiat deposits may have bank fees."
      },
      {
        "q": "What if a deposit is below the minimum and not credited?",
        "a": "Contact support; the network fee is still spent and may be lost."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Where do I report crypto sales on Form 8949 and Schedule D?",
        "d": "Report each cryptocurrency sale or other capital disposition on Form 8949 with description, date acquired, date sold, proceeds, cost basis…"
      },
      {
        "h": "/qa/crypto-portfolio-awaken-tax-defi-import.html",
        "t": "How does Awaken Tax handle DeFi and NFT transactions?",
        "d": "Awaken Tax is a crypto tax tool focused on DeFi and NFTs, syncing on-chain wallet data across EVM chains and Solana to recognize liquidity…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-accounting-reconcile-ledger",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "How do I reconcile my crypto ledger across exchanges and wallets?",
    "shortQ": "Reconciliation matches your ledger's asset balances against the actual balances on each exchange or wallet at period end: sum acquisitions minus disposals and fees plus or minus transfers, then compare. Common discrepancies: missing rewards/airdrops, unrecorded internal transfers between your own accounts, fees paid in another token, chain-specific tokens with the same symbol, and dust conversions. Fix by exporting all event types, tagging own-account transfers, and using a tax tool with wallet balance checks; investigate differences rather than plugging them.",
    "title": "Crypto Ledger Reconciliation: Balances and Missing Rows | AutoCat",
    "desc": "Reconciliation matches your ledger's asset balances against the actual balances on each exchange or wallet at period end: sum acquisitions minus disposals and fees plus or minus transfers, then…",
    "keywords": "crypto cex2 accounting reconcile ledger, cex · records & tax, how do i reconcile my crypto ledger across exchanges and wallets",
    "lede": "A complete transaction ledger must satisfy balance continuity per asset per location; differences point to missing events or misclassified transfers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Reconciliation matches your ledger's asset balances against the actual balances on each exchange or wallet at period end: sum acquisitions minus disposals and fees plus or minus transfers, then compare."
      },
      {
        "b": "Most common cause.",
        "t": "Year-end balance differences are ignored."
      },
      {
        "b": "The fix.",
        "t": "Export all event types from every venue."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "A complete transaction ledger must satisfy balance continuity per asset per location; differences point to missing events or misclassified transfers."
        ],
        "code": {
          "lines": [
            "// per asset & location",
            "opening + buys + income - sells - fees - withdrawals + deposits = closing",
            "compare to exchange/wallet balance",
            "// tag own transfers; check rewards/dust/fee tokens"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Year-end balance differences are ignored.",
          "Internal transfers are counted as buys/sells.",
          "Tokens with the same symbol on different chains are merged."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Export all event types from every venue.",
          "Tag transfers between your accounts.",
          "Reconcile balances and investigate gaps."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I reconcile my crypto ledger across exchanges and wallets?",
        "a": "Reconciliation matches your ledger's asset balances against the actual balances on each exchange or wallet at period end: sum acquisitions minus disposals and fees plus or minus transfers, then compare. Common discrepancies: missing rewards/airdrops, unrecorded internal transfers between your own accounts, fees paid in another token, chain-specific tokens with the same symbol, and dust conversions. Fix by exporting all event types, tagging own-account transfers, and using a tax tool with wallet balance checks; investigate differences rather than plugging them."
      },
      {
        "q": "Why don't my balances match after importing CSVs?",
        "a": "Missed rewards, transfer fees, dust conversions, or the same token on multiple chains are common causes."
      },
      {
        "q": "Should I include wallets with tiny balances?",
        "a": "Yes for completeness; small discrepancies can be investigated with less effort than audits."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-250-deduction-calculation.html",
        "t": "How does Korea's 2.5 million won crypto deduction work?",
        "d": "Once the virtual asset tax begins, a resident can deduct 2.5 million won per year from virtual asset income when calculating taxable…"
      },
      {
        "h": "/qa/crypto-tax-korea-upbit-statement-download.html",
        "t": "How do I download my Upbit tax statement and transaction file?",
        "d": "Log in to Upbit on the PC web, open the menu for transaction history or customer service and use the trade history download or inquiry…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-pnl-api-vs-export-difference",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "Why does my exchange's PnL display differ from my tax report?",
    "shortQ": "Exchange PnL displays often use average cost, include only activity on that exchange, may not carry cost basis for deposits from elsewhere, and may show unrealized gains or exclude fees/funding differently; a tax calculation applies your jurisdiction's cost-basis method across all venues, treats transfers as basis carry-overs, includes income events and fees, and uses specific FMV sources. Differences are expected; use the exchange's export as raw data, not as the final tax number, and reconcile the difference by explaining basis/transfer/fee items.",
    "title": "Exchange PnL vs Tax Calculation: Basis, Transfers and Fees Differ | AutoCat",
    "desc": "Exchange PnL displays often use average cost, include only activity on that exchange, may not carry cost basis for deposits from elsewhere, and may show unrealized gains or exclude fees/funding…",
    "keywords": "crypto cex2 tax pnl api, cex · records & tax, why does my exchange's pnl display differ from my tax report",
    "lede": "Taxable gain = proceeds − cost basis under a specific method with all events; exchange PnL is a simplified accounting view local to that platform.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchange PnL displays often use average cost, include only activity on that exchange, may not carry cost basis for deposits from elsewhere, and may show unrealized gains or exclude fees/funding differently; a tax calculation applies your jurisdiction's cost-basis method across all venues, treats transfers as basis carry-overs, includes income events and fees, and uses specific FMV sources."
      },
      {
        "b": "Most common cause.",
        "t": "The exchange's 'realized PnL' is copied directly into the tax return."
      },
      {
        "b": "The fix.",
        "t": "Use exchange exports as raw inputs."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Taxable gain = proceeds − cost basis under a specific method with all events; exchange PnL is a simplified accounting view local to that platform."
        ],
        "code": {
          "lines": [
            "// exchange PnL: average cost, local activity, maybe unrealized",
            "// tax: method per jurisdiction + all venues + income/fees",
            "// reconcile: transfers, cost basis imported, fees/funding"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The exchange's 'realized PnL' is copied directly into the tax return.",
          "Deposits from other exchanges are treated as $0 basis.",
          "Unrealized PnL is included as taxable gain."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use exchange exports as raw inputs.",
          "Apply the correct method across all venues.",
          "Explain differences in a reconciliation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my exchange's PnL display differ from my tax report?",
        "a": "Exchange PnL displays often use average cost, include only activity on that exchange, may not carry cost basis for deposits from elsewhere, and may show unrealized gains or exclude fees/funding differently; a tax calculation applies your jurisdiction's cost-basis method across all venues, treats transfers as basis carry-overs, includes income events and fees, and uses specific FMV sources. Differences are expected; use the exchange's export as raw data, not as the final tax number, and reconcile the difference by explaining basis/transfer/fee items."
      },
      {
        "q": "Can exchange PnL be lower than tax gain?",
        "a": "Yes, if it uses a different basis or misses deposits' basis; or higher if it treats transfers as sales."
      },
      {
        "q": "What if my tax tool disagrees with the exchange?",
        "a": "Check the method, FMV source, transfer tagging and fee handling."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Where do I report crypto sales on Form 8949 and Schedule D?",
        "d": "Report each cryptocurrency sale or other capital disposition on Form 8949 with description, date acquired, date sold, proceeds, cost basis…"
      },
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "How do I import a wallet's transactions into a tax tool with CSV?",
        "d": "Export or sync the wallet's transaction history, then map it to the tax tool's CSV format: date and time in UTC, transaction type (sent,…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-1099-da-exchange-reports",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "What does a 1099-DA from a US exchange report?",
    "shortQ": "Starting with transactions in 2025, US brokers (including many exchanges) file Form 1099-DA reporting digital asset sales: gross proceeds, date acquired/sold, and cost basis/fair market value where available (covered lots). The form doesn't cover all economic activity (staking income, airdrops, foreign exchanges, DeFi) and basis may be reported as zero/unknown for assets acquired elsewhere; taxpayers still compute gains on Form 8949/Schedule D and may need to adjust the reported basis. Non-US residents receive different forms (e.g., 1042-S for withholdings).",
    "title": "Form 1099-DA: Digital Asset Proceeds and Basis Reporting | AutoCat",
    "desc": "Starting with transactions in 2025, US brokers (including many exchanges) file Form 1099-DA reporting digital asset sales: gross proceeds, date acquired/sold, and cost basis/fair market value where…",
    "keywords": "crypto cex2 tax 1099 da, cex · records & tax, what does a 1099-da from a us exchange report",
    "lede": "1099-DA reports broker dispositions; it is an information return, not a complete tax computation, and basis gaps must be corrected by the taxpayer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Starting with transactions in 2025, US brokers (including many exchanges) file Form 1099-DA reporting digital asset sales: gross proceeds, date acquired/sold, and cost basis/fair market value where available (covered lots)."
      },
      {
        "b": "Most common cause.",
        "t": "1099-DA basis is assumed correct for all lots."
      },
      {
        "b": "The fix.",
        "t": "Compare 1099-DA with your own ledger."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "1099-DA reports broker dispositions; it is an information return, not a complete tax computation, and basis gaps must be corrected by the taxpayer."
        ],
        "code": {
          "lines": [
            "// 1099-DA fields",
            "description, date acquired, date sold, proceeds, cost basis, gain/loss",
            "// basis may be missing for non-covered lots",
            "// report on 8949/Schedule D; add missing basis"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "1099-DA basis is assumed correct for all lots.",
          "Income events (staking/airdrops) are assumed reported there.",
          "The form is treated as the tax owed calculation."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare 1099-DA with your own ledger.",
          "Add missing basis for transfers/external acquisitions.",
          "Report income separately where applicable."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a 1099-DA from a US exchange report?",
        "a": "Starting with transactions in 2025, US brokers (including many exchanges) file Form 1099-DA reporting digital asset sales: gross proceeds, date acquired/sold, and cost basis/fair market value where available (covered lots). The form doesn't cover all economic activity (staking income, airdrops, foreign exchanges, DeFi) and basis may be reported as zero/unknown for assets acquired elsewhere; taxpayers still compute gains on Form 8949/Schedule D and may need to adjust the reported basis. Non-US residents receive different forms (e.g., 1042-S for withholdings)."
      },
      {
        "q": "What if the basis on 1099-DA is zero?",
        "a": "You may need to report the correction on Form 8949 with your actual basis and documentation."
      },
      {
        "q": "Do non-US people get 1099-DA?",
        "a": "No; non-US persons may receive 1042-S for withholding; their home-country rules apply."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-upbit-statement-download.html",
        "t": "How do I download my Upbit tax statement and transaction file?",
        "d": "Log in to Upbit on the PC web, open the menu for transaction history or customer service and use the trade history download or inquiry…"
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-basis-gaps.html",
        "t": "Why is my 1099-DA basis blank or wrong, and what do I do?",
        "d": "A blank or wrong 1099-DA basis usually means the asset was noncovered or the broker did not receive cost basis data: for example coins…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-w8ben-nonresident-exchange",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "What is a W-8BEN and when does an exchange ask for it?",
    "shortQ": "A W-8BEN (or W-8BEN-E for entities) is a US IRS form that non-US persons give to US withholding agents/brokers to certify foreign status and claim tax treaty benefits; exchanges may ask for it for US-source income (staking/interest from US platforms, certain fees) or to determine withholding. It does not change your home country's tax obligations. Provide accurate info (name, country, TIN where applicable) and update it when it expires (typically 3 years); a W-9 is for US persons instead.",
    "title": "W-8BEN: Non-US Person Tax Status for Exchanges | AutoCat",
    "desc": "A W-8BEN (or W-8BEN-E for entities) is a US IRS form that non-US persons give to US withholding agents/brokers to certify foreign status and claim tax treaty benefits; exchanges may ask for it for…",
    "keywords": "crypto cex2 tax w8ben nonresident, cex · records & tax, what is a w-8ben and when does an exchange ask for it",
    "lede": "US withholding rules require 1099/W-9 for US persons and W-8 series for foreign persons; the form determines withholding and treaty eligibility.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A W-8BEN (or W-8BEN-E for entities) is a US IRS form that non-US persons give to US withholding agents/brokers to certify foreign status and claim tax treaty benefits; exchanges may ask for it for US-source income (staking/interest from US platforms, certain fees) or to determine withholding."
      },
      {
        "b": "Most common cause.",
        "t": "A W-8BEN is assumed to exempt all crypto gains from US tax (it covers US-source income/withholding only)."
      },
      {
        "b": "The fix.",
        "t": "Submit the correct form for your status."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "US withholding rules require 1099/W-9 for US persons and W-8 series for foreign persons; the form determines withholding and treaty eligibility."
        ],
        "code": {
          "lines": [
            "// non-US person -> W-8BEN / W-8BEN-E",
            "US person -> W-9",
            "// treaty benefits: country + TIN",
            "// expires ~3 years; update"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A W-8BEN is assumed to exempt all crypto gains from US tax (it covers US-source income/withholding only).",
          "A US person submits W-8BEN by mistake (should be W-9).",
          "The form is expired and the exchange applies backup withholding."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Submit the correct form for your status.",
          "Keep a copy and update on expiration.",
          "Ask a tax advisor about treaty benefits."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a W-8BEN and when does an exchange ask for it?",
        "a": "A W-8BEN (or W-8BEN-E for entities) is a US IRS form that non-US persons give to US withholding agents/brokers to certify foreign status and claim tax treaty benefits; exchanges may ask for it for US-source income (staking/interest from US platforms, certain fees) or to determine withholding. It does not change your home country's tax obligations. Provide accurate info (name, country, TIN where applicable) and update it when it expires (typically 3 years); a W-9 is for US persons instead."
      },
      {
        "q": "Does W-8BEN affect my Korean taxes?",
        "a": "No; it's for US withholding/reporting purposes; Korean tax rules still apply."
      },
      {
        "q": "What is backup withholding?",
        "a": "US withholding on reportable payments when a valid TIN/status isn't provided."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-coinbase-advanced-trade-insufficient-fund.html",
        "t": "Why does Coinbase Advanced Trade reject an order with INSUFFICIENT_FUND?",
        "d": "Coinbase Advanced Trade returns INSUFFICIENT_FUND when the account lacks enough available balance of the currency the order needs: quote…"
      },
      {
        "h": "/qa/crypto-portfolio-turbotax-1099-da-import.html",
        "t": "Can I import 1099-DA or exchange reports into TurboTax?",
        "d": "TurboTax supports importing crypto transactions through integrations with exchanges and partners like CoinTracker, and can import certain…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-korea-overseas-exchange-reporting",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "Do I need to report overseas crypto exchange accounts to the Korean tax authority?",
    "shortQ": "Korean residents must report overseas financial accounts, including certain overseas virtual asset exchange accounts, to the National Tax Service if the aggregate balance exceeds the threshold (e.g., 500 million KRW on any month-end), usually by June of the following year. Whether and how virtual asset accounts are included has been a subject of guidance/litigation, so check the NTS's current guidance; penalties for failing to report can be significant. Domestic exchange trading is reported by the exchanges, not by you, and crypto tax itself is deferred to 2027/2029 per current law.",
    "title": "Korea Overseas Account Reporting: Threshold and Virtual Assets | AutoCat",
    "desc": "Korean residents must report overseas financial accounts, including certain overseas virtual asset exchange accounts, to the National Tax Service if the aggregate balance exceeds the threshold (e.g.,…",
    "keywords": "crypto cex2 tax korea overseas, cex · records & tax, do i need to report overseas crypto exchange accounts to the korean tax authority",
    "lede": "Korea's foreign account reporting (해외금융계좌 신고) targets residents with overseas accounts above the threshold; overseas crypto exchanges are a evolving area.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Korean residents must report overseas financial accounts, including certain overseas virtual asset exchange accounts, to the National Tax Service if the aggregate balance exceeds the threshold (e.g., 500 million KRW on any month-end), usually by June of the following year."
      },
      {
        "b": "Most common cause.",
        "t": "Only domestic exchanges matter and overseas accounts are ignored."
      },
      {
        "b": "The fix.",
        "t": "Check NTS guidance on virtual asset accounts for your year."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Korea's foreign account reporting (해외금융계좌 신고) targets residents with overseas accounts above the threshold; overseas crypto exchanges are a evolving area."
        ],
        "code": {
          "lines": [
            "// 해외금융계좌 신고",
            "threshold: 5억원 (month-end balance)",
            "report by June next year to NTS",
            "// virtual asset inclusion: check NTS guidance",
            "// domestic: exchange-reported"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only domestic exchanges matter and overseas accounts are ignored.",
          "The threshold is assumed per account, not aggregate.",
          "Crypto tax deferral is assumed to remove reporting obligations."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check NTS guidance on virtual asset accounts for your year.",
          "Aggregate overseas balances and report if over threshold.",
          "Consult a Korean tax advisor."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to report overseas crypto exchange accounts to the Korean tax authority?",
        "a": "Korean residents must report overseas financial accounts, including certain overseas virtual asset exchange accounts, to the National Tax Service if the aggregate balance exceeds the threshold (e.g., 500 million KRW on any month-end), usually by June of the following year. Whether and how virtual asset accounts are included has been a subject of guidance/litigation, so check the NTS's current guidance; penalties for failing to report can be significant. Domestic exchange trading is reported by the exchanges, not by you, and crypto tax itself is deferred to 2027/2029 per current law."
      },
      {
        "q": "Is the deadline June?",
        "a": "Overseas financial account reports are generally due by June 1 of the following year; check the current NTS notice."
      },
      {
        "q": "What are the penalties for not reporting?",
        "a": "Penalties can be a percentage of the unreported balance (with limits); check the current rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Does Korea's exchange reporting identify my trades while tax is deferred?",
        "d": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit…"
      },
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "How do I import a wallet's transactions into a tax tool with CSV?",
        "d": "Export or sync the wallet's transaction history, then map it to the tax tool's CSV format: date and time in UTC, transaction type (sent,…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-bank-transfer-purchase-record",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "What records do I need for crypto bought by bank transfer?",
    "shortQ": "For fiat bank transfer purchases (including Korean exchange KRW deposits and buys), keep the bank transfer record (date, amount, recipient exchange account), the exchange trade confirmation (asset, quantity, price, fee), and the KRW/USD deposit confirmation. Together they establish the cost basis (amount paid + fees) and the acquisition date; if the purchase was made on an exchange, the trade history export contains this, but keep the bank statements too for source-of-funds and audit. For automatic recurring buys (적립식), each purchase is a separate lot with its own price/fee.",
    "title": "Bank Transfer Crypto Purchase: Receipt, Fee, Timestamp and Basis | AutoCat",
    "desc": "For fiat bank transfer purchases (including Korean exchange KRW deposits and buys), keep the bank transfer record (date, amount, recipient exchange account), the exchange trade confirmation (asset,…",
    "keywords": "crypto cex2 tax bank transfer, cex · records & tax, what records do i need for crypto bought by bank transfer",
    "lede": "Cost basis for a purchase = fiat paid plus acquisition fees; the date and amount come from the trade confirmation and bank record.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For fiat bank transfer purchases (including Korean exchange KRW deposits and buys), keep the bank transfer record (date, amount, recipient exchange account), the exchange trade confirmation (asset, quantity, price, fee), and the KRW/USD deposit confirmation."
      },
      {
        "b": "Most common cause.",
        "t": "Only the exchange CSV is kept and bank records are discarded."
      },
      {
        "b": "The fix.",
        "t": "Keep monthly bank statements and exchange trade confirmations."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Cost basis for a purchase = fiat paid plus acquisition fees; the date and amount come from the trade confirmation and bank record."
        ],
        "code": {
          "lines": [
            "// keep",
            "bank transfer record (date, amount)",
            "exchange trade confirmation (asset, qty, price, fee)",
            "// each recurring buy = separate lot"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only the exchange CSV is kept and bank records are discarded.",
          "Fees are not included in basis.",
          "Recurring buys are merged into one average without dates."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep monthly bank statements and exchange trade confirmations.",
          "Record fees in basis.",
          "Track each recurring lot."
        ]
      }
    ],
    "faq": [
      {
        "q": "What records do I need for crypto bought by bank transfer?",
        "a": "For fiat bank transfer purchases (including Korean exchange KRW deposits and buys), keep the bank transfer record (date, amount, recipient exchange account), the exchange trade confirmation (asset, quantity, price, fee), and the KRW/USD deposit confirmation. Together they establish the cost basis (amount paid + fees) and the acquisition date; if the purchase was made on an exchange, the trade history export contains this, but keep the bank statements too for source-of-funds and audit. For automatic recurring buys (적립식), each purchase is a separate lot with its own price/fee."
      },
      {
        "q": "Does the exchange price include the spread?",
        "a": "For Simple-style buys, yes; the total KRW paid is the acquisition cost."
      },
      {
        "q": "Do I need to keep KRW deposit records?",
        "a": "Yes. Keep KRW deposit records for source-of-funds reviews and for reconciling your ledger against bank statements at audit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Does Korea's exchange reporting identify my trades while tax is deferred?",
        "d": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit…"
      },
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "How do I import a wallet's transactions into a tax tool with CSV?",
        "d": "Export or sync the wallet's transaction history, then map it to the tax tool's CSV format: date and time in UTC, transaction type (sent,…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-p2p-trade-record-verification",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "What records should I keep for P2P crypto trades for tax and audit?",
    "shortQ": "For P2P trades (buying/selling crypto for fiat via an exchange P2P marketplace), keep the order details (asset, quantity, price, date, counterparty nickname/ID, order ID), the payment proof (bank transfer receipt/statement showing the amount and counterparty name), the on-chain tx hash of the crypto release, and the exchange's P2P history export. These establish cost basis (buys) and proceeds (sells) plus source-of-funds; if a bank/police inquiry arises due to a tainted counterparty, these records are your evidence of a legitimate trade.",
    "title": "P2P Trade Records: Bank Proof, Tx Hash, Order Details | AutoCat",
    "desc": "For P2P trades (buying/selling crypto for fiat via an exchange P2P marketplace), keep the order details (asset, quantity, price, date, counterparty nickname/ID, order ID), the payment proof (bank…",
    "keywords": "crypto cex2 tax p2p trade, cex · records & tax, what records should i keep for p2p crypto trades for tax and audit",
    "lede": "P2P trades are off the exchange order book but still reportable acquisitions/disposals; documentation ties the fiat payment to the crypto transfer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For P2P trades (buying/selling crypto for fiat via an exchange P2P marketplace), keep the order details (asset, quantity, price, date, counterparty nickname/ID, order ID), the payment proof (bank transfer receipt/statement showing the amount and counterparty name), the on-chain tx hash of the crypto release, and the exchange's P2P history export."
      },
      {
        "b": "Most common cause.",
        "t": "Only the exchange order screenshot is kept, without bank proof."
      },
      {
        "b": "The fix.",
        "t": "Export P2P history and match with bank statements."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange checks",
        "p": [
          "P2P trades are off the exchange order book but still reportable acquisitions/disposals; documentation ties the fiat payment to the crypto transfer."
        ],
        "code": {
          "lines": [
            "// keep per trade",
            "order ID, asset, qty, price, date",
            "bank transfer receipt (amount, counterparty name)",
            "on-chain tx hash",
            "// exchange P2P history export"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only the exchange order screenshot is kept, without bank proof.",
          "The bank transfer is made to a name different from the order and the trade is disputed.",
          "P2P sells are not recorded as disposals."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Export P2P history and match with bank statements.",
          "Keep the on-chain tx hash for each release.",
          "Ensure payment name matches the order."
        ]
      }
    ],
    "faq": [
      {
        "q": "What records should I keep for P2P crypto trades for tax and audit?",
        "a": "For P2P trades (buying/selling crypto for fiat via an exchange P2P marketplace), keep the order details (asset, quantity, price, date, counterparty nickname/ID, order ID), the payment proof (bank transfer receipt/statement showing the amount and counterparty name), the on-chain tx hash of the crypto release, and the exchange's P2P history export. These establish cost basis (buys) and proceeds (sells) plus source-of-funds; if a bank/police inquiry arises due to a tainted counterparty, these records are your evidence of a legitimate trade."
      },
      {
        "q": "Are P2P trades taxable?",
        "a": "Yes; buying establishes basis, selling is a disposal with gain/loss."
      },
      {
        "q": "Why do banks ask for P2P proof?",
        "a": "To verify the source/legitimacy of fiat transfers and counter scam/fraud flows."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-average-cost-vs-fifo.html",
        "t": "Average cost vs FIFO vs LIFO: which crypto cost basis method fits?",
        "d": "The right method depends on your tax jurisdiction. Korea requires a total average cost method; the UK uses its Section 104 pool with…"
      },
      {
        "h": "/qa/crypto-koinly-api-sync-missing-tx.html",
        "t": "Why are transactions missing after Koinly's API sync, and how do I fix it?",
        "d": "Koinly's API sync reads only the rows the exchange or wallet connection exposes and up to the window the venue allows; an unlisted token, a…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-csv-import-cointracking",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "How do I import exchange CSVs into a tax tool like CoinTracking without errors?",
    "shortQ": "Tax tools like CoinTracking have exchange-specific CSV import presets; export from the exchange, pick the matching preset, map columns (timestamp/UTC, pair, type, amount, price, fee, fee currency), and review the import preview. Common errors: duplicate imports (same file twice), wrong timezone, missing transfer/wallet rows (creates fake gains), fees in other tokens not mapped, and trades on pairs the tool doesn't recognize. After import, check the balance page against exchanges/wallets and fix transfer/deposit entries as non-taxable moves.",
    "title": "CoinTracking Import: Exchange Presets and Duplicates | AutoCat",
    "desc": "Tax tools like CoinTracking have exchange-specific CSV import presets; export from the exchange, pick the matching preset, map columns (timestamp/UTC, pair, type, amount, price, fee, fee currency),…",
    "keywords": "crypto cex2 tax csv import, cex · records & tax, how do i import exchange csvs into a tax tool like cointracking without errors",
    "lede": "Importers convert exchange CSV rows into the tool's transaction schema; mismatched columns/timestamps create wrong gains and duplicate holdings.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Tax tools like CoinTracking have exchange-specific CSV import presets; export from the exchange, pick the matching preset, map columns (timestamp/UTC, pair, type, amount, price, fee, fee currency), and review the import preview."
      },
      {
        "b": "Most common cause.",
        "t": "The same file is imported twice and holdings double."
      },
      {
        "b": "The fix.",
        "t": "Import one file once per period; check duplicates."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Importers convert exchange CSV rows into the tool's transaction schema; mismatched columns/timestamps create wrong gains and duplicate holdings."
        ],
        "code": {
          "lines": [
            "// steps",
            "export CSV from exchange (all event types)",
            "select the exchange preset in the tax tool",
            "map columns; review preview",
            "// check balances; tag transfers"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The same file is imported twice and holdings double.",
          "Timestamps are in local time and trades land on the wrong day/year.",
          "Transfers are imported as buys/sells and create fake gains."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Import one file once per period; check duplicates.",
          "Verify timezone and column mapping.",
          "Reconcile balances after import."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I import exchange CSVs into a tax tool like CoinTracking without errors?",
        "a": "Tax tools like CoinTracking have exchange-specific CSV import presets; export from the exchange, pick the matching preset, map columns (timestamp/UTC, pair, type, amount, price, fee, fee currency), and review the import preview. Common errors: duplicate imports (same file twice), wrong timezone, missing transfer/wallet rows (creates fake gains), fees in other tokens not mapped, and trades on pairs the tool doesn't recognize. After import, check the balance page against exchanges/wallets and fix transfer/deposit entries as non-taxable moves."
      },
      {
        "q": "How do I fix a transfer that shows as a sale?",
        "a": "Edit the imported row to a deposit/withdrawal or transfer between your own wallets."
      },
      {
        "q": "Which CSV export is best?",
        "a": "Export the most complete trade + transaction history (including rewards/fees) and use the exchange's official report."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-1099-da-basis-gaps.html",
        "t": "Why is my 1099-DA basis blank or wrong, and what do I do?",
        "d": "A blank or wrong 1099-DA basis usually means the asset was noncovered or the broker did not receive cost basis data: for example coins…"
      },
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "How do I import a wallet's transactions into a tax tool with CSV?",
        "d": "Export or sync the wallet's transaction history, then map it to the tax tool's CSV format: date and time in UTC, transaction type (sent,…"
      }
    ]
  },
  {
    "slug": "crypto-cex2-tax-audit-trail-records",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Records & Tax",
    "question": "What records should I keep and how long for a crypto tax audit?",
    "shortQ": "Keep a complete audit trail: exchange statements and CSV exports, bank statements for fiat flows, wallet transaction histories and tx hashes, P2P order and bank proof records, valuation source evidence for income events, and your tax calculation and reconciliation. Retention periods vary (commonly 3-5 years in Korea, 3-6+ in the US, longer in some jurisdictions); keep records digitally backed up and organized per year. If audited, you'll need to show the link between fiat, crypto, and reported income/gains.",
    "title": "Crypto Tax Records: Statements, Tx Hashes, Valuation Sources | AutoCat",
    "desc": "Keep a complete audit trail: exchange statements and CSV exports, bank statements for fiat flows, wallet transaction histories and tx hashes, P2P order and bank proof records, valuation source…",
    "keywords": "crypto cex2 tax audit trail, cex · records & tax, what records should i keep and how long for a crypto tax audit",
    "lede": "Tax authorities can audit crypto transactions and require proof of basis/income; an organized audit trail shows the source and amount of each event.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Keep a complete audit trail: exchange statements and CSV exports, bank statements for fiat flows, wallet transaction histories and tx hashes, P2P order and bank proof records, valuation source evidence for income events, and your tax calculation and reconciliation."
      },
      {
        "b": "Most common cause.",
        "t": "Only the tax software output is kept without source records."
      },
      {
        "b": "The fix.",
        "t": "Archive exports and statements yearly with backups."
      }
    ],
    "blocks": [
      {
        "h": "How the account or API works",
        "p": [
          "Tax authorities can audit crypto transactions and require proof of basis/income; an organized audit trail shows the source and amount of each event."
        ],
        "code": {
          "lines": [
            "// keep per year",
            "exchange exports, bank statements, tx hashes",
            "FMV source screenshots/API logs",
            "P2P records, tax calculation & reconciliation",
            "// backup; retention per local law"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only the tax software output is kept without source records.",
          "FMV source evidence is missing for income events.",
          "Records older than a few years are deleted (retention may be longer)."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Archive exports and statements yearly with backups.",
          "Keep FMV source evidence for all income events.",
          "Check local retention requirements with your advisor."
        ]
      }
    ],
    "faq": [
      {
        "q": "What records should I keep and how long for a crypto tax audit?",
        "a": "Keep a complete audit trail: exchange statements and CSV exports, bank statements for fiat flows, wallet transaction histories and tx hashes, P2P order and bank proof records, valuation source evidence for income events, and your tax calculation and reconciliation. Retention periods vary (commonly 3-5 years in Korea, 3-6+ in the US, longer in some jurisdictions); keep records digitally backed up and organized per year. If audited, you'll need to show the link between fiat, crypto, and reported income/gains."
      },
      {
        "q": "How long should I keep crypto tax records?",
        "a": "Follow local law (often 3-5+ years from the filing/tax event); when in doubt keep longer."
      },
      {
        "q": "Do exchange CSVs expire?",
        "a": "Access may be limited after account closure, so export and keep copies."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-koinly-api-sync-missing-tx.html",
        "t": "Why are transactions missing after Koinly's API sync, and how do I fix it?",
        "d": "Koinly's API sync reads only the rows the exchange or wallet connection exposes and up to the window the venue allows; an unlisted token, a…"
      },
      {
        "h": "/qa/crypto-tax-korea-250-deduction-calculation.html",
        "t": "How does Korea's 2.5 million won crypto deduction work?",
        "d": "Once the virtual asset tax begins, a resident can deduct 2.5 million won per year from virtual asset income when calculating taxable…"
      }
    ]
  }
];
