#!/usr/bin/env node
/* =====================================================================
   Batch 60 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000-b for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch41-50.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-rpc-helius-dedicated-node-plan",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "What is Helius and what does a dedicated node include?",
    "shortQ": "Helius is a Solana-focused infrastructure provider offering shared RPC, dedicated nodes, enriched APIs such as DAS and webhooks, and transaction sending services like Sender. A dedicated node gives a private RPC endpoint with higher rate limits and lower contention, so a busy bot gets consistent throughput rather than sharing a public pool.",
    "title": "Helius: What a Dedicated Node Includes | AutoCat",
    "desc": "Helius is a Solana-focused infrastructure provider offering shared RPC, dedicated nodes, enriched APIs such as DAS and webhooks, and transaction sending services like Sender.",
    "keywords": "crypto rpc helius dedicated node, api · helius & rpc providers, what is helius and what does a dedicated node include",
    "lede": "Helius bundles standard Solana RPC with specialized indexing and streaming products, and a dedicated node is its private, higher-limit endpoint.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Helius is a Solana-focused infrastructure provider offering shared RPC, dedicated nodes, enriched APIs such as DAS and webhooks, and transaction sending services like Sender."
      },
      {
        "b": "Most common cause.",
        "t": "The bot hit shared RPC limits and moved to a dedicated node plan."
      },
      {
        "b": "The fix.",
        "t": "Start on the shared plan and move to a dedicated node if rate limits hurt."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Helius bundles standard Solana RPC with specialized indexing and streaming products, and a dedicated node is its private, higher-limit endpoint."
        ],
        "code": {
          "lines": [
            "Helius products: RPC (shared/dedicated), DAS API, webhooks, Sender, LaserStream",
            "// endpoint includes your api-key in the URL",
            "// dedicated node: private endpoint, higher limits"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot hit shared RPC limits and moved to a dedicated node plan.",
          "The project used the DAS API for token metadata instead of scanning accounts itself.",
          "The RPC URL with the API key was committed to a public repository."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Start on the shared plan and move to a dedicated node if rate limits hurt.",
          "Use the specialized APIs (DAS, webhooks) instead of polling raw accounts.",
          "Keep the API key in environment variables and rotate it if leaked."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Helius and what does a dedicated node include?",
        "a": "Helius is a Solana-focused infrastructure provider offering shared RPC, dedicated nodes, enriched APIs such as DAS and webhooks, and transaction sending services like Sender. A dedicated node gives a private RPC endpoint with higher rate limits and lower contention, so a busy bot gets consistent throughput rather than sharing a public pool."
      },
      {
        "q": "Is Helius only for Solana?",
        "a": "Yes, all of its products are built around Solana RPC, indexing and streaming."
      },
      {
        "q": "Does a dedicated node change the JSON-RPC methods?",
        "a": "No, it is the standard Solana JSON-RPC API with higher capacity and lower contention."
      },
      {
        "q": "Can I use Helius webhooks for free?",
        "a": "Webhook delivery and usage depend on your plan and may consume account credits."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "What a 429 from a Solana RPC endpoint means and how to back off."
      },
      {
        "h": "/qa/solana-helius-das-api-asset-not-found.html",
        "t": "Why does the Helius DAS API return “asset not found” for a Solana NFT or token?",
        "d": "The DAS getAsset call only knows digital assets in a DAS-enabled index; a wrong asset id, a fungible mint, an unindexed Token-2022 token or…"
      },
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
        "d": "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-helius-das-getassetsbyowner",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "How do I use Helius DAS getAssetsByOwner?",
    "shortQ": "The Digital Asset Standard API's getAssetsByOwner method returns a page of a wallet's assets with metadata, token and interface information in one call, so you do not have to scan token accounts and fetch metadata separately. You pass the owner address, page and limit, and the response includes a cursor for the next page and the total count.",
    "title": "Helius DAS getAssetsByOwner Usage | AutoCat",
    "desc": "The Digital Asset Standard API's getAssetsByOwner method returns a page of a wallet's assets with metadata, token and interface information in one call, so you do not have to scan token accounts and…",
    "keywords": "crypto rpc helius das getassetsbyowner, api · helius & rpc providers, how do i use helius das getassetsbyowner",
    "lede": "DAS treats tokens and NFTs as assets with metadata and grouping, so one indexed call replaces several RPC calls.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The Digital Asset Standard API's getAssetsByOwner method returns a page of a wallet's assets with metadata, token and interface information in one call, so you do not have to scan token accounts and fetch metadata separately."
      },
      {
        "b": "Why it happens.",
        "t": "The response items had metadata and token info in one place and no separate metadata calls were needed."
      },
      {
        "b": "What to do.",
        "t": "Use page and limit to paginate and read the total from the response."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "DAS treats tokens and NFTs as assets with metadata and grouping, so one indexed call replaces several RPC calls."
        ],
        "code": {
          "lines": [
            "POST <helius-rpc-endpoint>/?api-key=KEY",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getAssetsByOwner\",\"params\":{\"ownerAddress\":\"<wallet>\",\"page\":1,\"limit\":100}}",
            "// response: items[] with content.metadata, token_info, grouping"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The response items had metadata and token info in one place and no separate metadata calls were needed.",
          "The call returned only 100 items and the next page needed the cursor or page increment.",
          "The owner address was invalid and the API returned an error."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use page and limit to paginate and read the total from the response.",
          "Filter items by interface or token_info for fungible tokens.",
          "Handle large wallets by fetching pages on demand rather than all at once."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use Helius DAS getAssetsByOwner?",
        "a": "The Digital Asset Standard API's getAssetsByOwner method returns a page of a wallet's assets with metadata, token and interface information in one call, so you do not have to scan token accounts and fetch metadata separately. You pass the owner address, page and limit, and the response includes a cursor for the next page and the total count."
      },
      {
        "q": "Does DAS return NFT metadata?",
        "a": "Yes, the asset content includes metadata, images and grouping for NFTs."
      },
      {
        "q": "Is DAS a standard Solana RPC method?",
        "a": "No, it is a Helius extension implementing the Digital Asset Standard."
      },
      {
        "q": "What is the cursor for?",
        "a": "Some DAS endpoints use page numbers or a cursor to continue past the limit."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "What a 429 from a Solana RPC endpoint means and how to back off."
      },
      {
        "h": "/qa/solana-rpc-withcontext-slot-staleness.html",
        "t": "What does the context slot in getAccountInfo mean?",
        "d": "Many Solana RPC responses wrap the value in a context object with a slot number: getAccountInfo, getBalance, getTokenAccountBalance and…"
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "What does “Node is behind” or a stale slot from a Solana RPC mean?",
        "d": "The RPC endpoint you reached is lagging behind the cluster and its answers describe an older chain state"
      }
    ]
  },
  {
    "slug": "crypto-rpc-helius-webhook-types",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "What transaction types can Helius webhooks send?",
    "shortQ": "Helius webhooks can be configured to fire on raw transactions, enhanced parsed transactions or account address activity, with filters for account addresses and transaction types such as transfers, swaps or NFT sales. The webhook posts a JSON payload to your URL with the transaction details, so your server can react without polling the RPC.",
    "title": "Helius Webhook Transaction Types | AutoCat",
    "desc": "Helius webhooks can be configured to fire on raw transactions, enhanced parsed transactions or account address activity, with filters for account addresses and transaction types such as transfers,…",
    "keywords": "crypto rpc helius webhook types, api · helius & rpc providers, what transaction types can helius webhooks send",
    "lede": "A webhook is a push notification for matching on-chain activity, with the payload format and filters set when you create it.",
    "short": [
      {
        "b": "In short.",
        "t": "Helius webhooks can be configured to fire on raw transactions, enhanced parsed transactions or account address activity, with filters for account addresses and transaction types such as transfers, swaps or NFT sales."
      },
      {
        "b": "Usual trigger.",
        "t": "The webhook fired on every swap of an address and the server filtered for the relevant token."
      },
      {
        "b": "How to resolve it.",
        "t": "Choose enhanced or raw webhook type based on how much parsing you want done."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A webhook is a push notification for matching on-chain activity, with the payload format and filters set when you create it."
        ],
        "code": {
          "lines": [
            "POST /v0/webhooks",
            "{ webhookURL, transactionTypes: [\"SWAP\",\"TRANSFER\"], accountAddresses: [\"<addr>\"], webhookType: \"enhanced\" }",
            "// payload: array of transactions with parsed events"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The webhook fired on every swap of an address and the server filtered for the relevant token.",
          "The webhook URL was not publicly reachable and the deliveries failed.",
          "The transactionType filter was misconfigured and no events arrived."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Choose enhanced or raw webhook type based on how much parsing you want done.",
          "Filter by accountAddresses to avoid a flood of irrelevant transactions.",
          "Make the webhook endpoint publicly reachable and verify the payload quickly."
        ]
      }
    ],
    "faq": [
      {
        "q": "What transaction types can Helius webhooks send?",
        "a": "Helius webhooks can be configured to fire on raw transactions, enhanced parsed transactions or account address activity, with filters for account addresses and transaction types such as transfers, swaps or NFT sales. The webhook posts a JSON payload to your URL with the transaction details, so your server can react without polling the RPC."
      },
      {
        "q": "Does a webhook guarantee delivery?",
        "a": "Webhooks are best-effort with retries; your server should handle duplicates and gaps."
      },
      {
        "q": "How do I verify a webhook?",
        "a": "Helius signs or includes authentication; check the webhook's configuration for the secret header."
      },
      {
        "q": "Can a webhook watch many addresses?",
        "a": "Yes, you can add several account addresses to one webhook within plan limits."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/solana-helius-webhook-not-firing.html",
        "t": "Why is my Helius webhook not firing, and how do I verify its auth header?",
        "d": "A Helius webhook fires only for transactions that involve an address on its account list and match its configured transaction types; a…"
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-helius-sender-staked-connection",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "What is Helius Sender and why stake the connection?",
    "shortQ": "Helius Sender is a transaction-sending service that routes transactions to leaders and Jito with optimized paths and can stake the connection so leaders prioritize them, improving landing rates during congestion. It is used by trading bots for time-sensitive swaps and requires the sender endpoint and its region selection in the client.",
    "title": "Helius Sender: Staked Connections for Landing | AutoCat",
    "desc": "Helius Sender is a transaction-sending service that routes transactions to leaders and Jito with optimized paths and can stake the connection so leaders prioritize them, improving landing rates…",
    "keywords": "crypto rpc helius sender staked, api · helius & rpc providers, what is helius sender and why stake the connection",
    "lede": "Sender is a low-latency sending service that combines leader routing with stake to get transactions included faster.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Helius Sender is a transaction-sending service that routes transactions to leaders and Jito with optimized paths and can stake the connection so leaders prioritize them, improving landing rates during congestion."
      },
      {
        "b": "Common trigger.",
        "t": "The swap landed faster through Sender than through the shared RPC during congestion."
      },
      {
        "b": "What fixes it.",
        "t": "Use Sender for time-sensitive sends and shared RPC for regular reads."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Sender is a low-latency sending service that combines leader routing with stake to get transactions included faster."
        ],
        "code": {
          "lines": [
            "// sender endpoint",
            "sender.helius-rpc.com/fast?api-key=KEY (endpoint path)",
            "// send raw tx base64 via sendTransaction or the sender API"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The swap landed faster through Sender than through the shared RPC during congestion.",
          "The client pointed at the wrong sender region and latency increased.",
          "The API key quota ran out and Sender requests were rejected."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use Sender for time-sensitive sends and shared RPC for regular reads.",
          "Pick the sender region closest to the leader or your bot.",
          "Monitor landing rates and key usage before relying on it for critical sends."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Helius Sender and why stake the connection?",
        "a": "Helius Sender is a transaction-sending service that routes transactions to leaders and Jito with optimized paths and can stake the connection so leaders prioritize them, improving landing rates during congestion. It is used by trading bots for time-sensitive swaps and requires the sender endpoint and its region selection in the client."
      },
      {
        "q": "Is Sender a separate API?",
        "a": "It is a sending endpoint and service from Helius, used with your API key."
      },
      {
        "q": "Does it replace the RPC?",
        "a": "No, you still use the RPC for reads, blockhash and confirmation."
      },
      {
        "q": "Does it guarantee landing?",
        "a": "No send path guarantees inclusion; it improves priority and routing."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/solana-rpc-getprogramaccounts-disabled.html",
        "t": "Why does my Solana RPC return “getProgramAccounts is disabled”?",
        "d": "Many public and hosted Solana RPC providers disable or restrict getProgramAccounts because an unfiltered call can scan millions of…"
      },
      {
        "h": "/qa/solana-helius-das-getassetsbyowner-nfts.html",
        "t": "How do I list a Solana wallet's NFTs with Helius DAS getAssetsByOwner?",
        "d": "Call getAssetsByOwner on a Helius RPC endpoint with the ownerAddress, page and limit; the Digital Asset Standard response lists every asset…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-helius-laserstream-grpc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "What is Helius LaserStream gRPC?",
    "shortQ": "LaserStream is Helius's low-latency gRPC streaming service that delivers real-time blocks, transactions, account updates and slot data over a persistent stream instead of polling JSON-RPC. You subscribe to the streams you need with filters and receive pushed updates, which is suited for bots and indexers that need millisecond-level access.",
    "title": "Helius LaserStream gRPC Streaming | AutoCat",
    "desc": "LaserStream is Helius's low-latency gRPC streaming service that delivers real-time blocks, transactions, account updates and slot data over a persistent stream instead of polling JSON-RPC.",
    "keywords": "crypto rpc helius laserstream grpc, api · helius & rpc providers, what is helius laserstream grpc",
    "lede": "LaserStream is a gRPC stream of Solana data that pushes blocks and account changes instead of you requesting them repeatedly.",
    "short": [
      {
        "b": "The short answer.",
        "t": "LaserStream is Helius's low-latency gRPC streaming service that delivers real-time blocks, transactions, account updates and slot data over a persistent stream instead of polling JSON-RPC."
      },
      {
        "b": "Most common cause.",
        "t": "The bot switched from polling getSlot to a gRPC slot stream and reduced latency."
      },
      {
        "b": "The fix.",
        "t": "Use gRPC streaming for latency-sensitive data instead of polling."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "LaserStream is a gRPC stream of Solana data that pushes blocks and account changes instead of you requesting them repeatedly."
        ],
        "code": {
          "lines": [
            "// gRPC subscription",
            "subscribe(blocks / transactions / accounts / slots) with filters",
            "// streamed data with low latency"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot switched from polling getSlot to a gRPC slot stream and reduced latency.",
          "The gRPC client needed an API key and the endpoint address from the dashboard.",
          "The stream disconnected and the client reconnected from the last known slot."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use gRPC streaming for latency-sensitive data instead of polling.",
          "Handle reconnects and resume from the last processed slot.",
          "Read the provider's docs for the endpoint, auth and filter format."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Helius LaserStream gRPC?",
        "a": "LaserStream is Helius's low-latency gRPC streaming service that delivers real-time blocks, transactions, account updates and slot data over a persistent stream instead of polling JSON-RPC. You subscribe to the streams you need with filters and receive pushed updates, which is suited for bots and indexers that need millisecond-level access."
      },
      {
        "q": "Is gRPC different from websocket?",
        "a": "gRPC streams are typed and more efficient, while websockets are JSON-based subscriptions."
      },
      {
        "q": "Does LaserStream cost extra?",
        "a": "Streaming usage is metered according to the Helius plan you are on."
      },
      {
        "q": "Can I filter account updates?",
        "a": "Yes, subscriptions accept filters for accounts, programs or owners."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-method-not-found-32601.html",
        "t": "JSON-RPC method not found -32601",
        "d": "The endpoint does not expose that RPC method."
      },
      {
        "h": "/qa/solana-rpc-error-32002-transaction-simulation-failed.html",
        "t": "What does JSON-RPC error -32002 Transaction simulation failed mean?",
        "d": "JSON-RPC error -32002 (Transaction simulation failed) is the preflight failure from sendTransaction: the node simulated the transaction, an…"
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-quicknode-solana",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "What does QuickNode provide for Solana?",
    "shortQ": "QuickNode offers Solana RPC endpoints on shared and dedicated plans, add-ons for token and NFT APIs, and streaming through its streams product, with a multi-chain dashboard for keys and usage. It is a general-purpose provider rather than Solana-only, so teams sometimes use it across Ethereum, Solana and other chains with one account.",
    "title": "QuickNode Solana: What It Offers | AutoCat",
    "desc": "QuickNode offers Solana RPC endpoints on shared and dedicated plans, add-ons for token and NFT APIs, and streaming through its streams product, with a multi-chain dashboard for keys and usage.",
    "keywords": "crypto rpc quicknode solana, api · helius & rpc providers, what does quicknode provide for solana",
    "lede": "QuickNode is a multi-chain RPC provider with Solana endpoints and optional marketplace add-ons for indexing and streaming.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "QuickNode offers Solana RPC endpoints on shared and dedicated plans, add-ons for token and NFT APIs, and streaming through its streams product, with a multi-chain dashboard for keys and usage."
      },
      {
        "b": "Why it happens.",
        "t": "The bot used a QuickNode endpoint after hitting public RPC limits."
      },
      {
        "b": "What to do.",
        "t": "Use a dedicated endpoint if shared limits are not enough."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "QuickNode is a multi-chain RPC provider with Solana endpoints and optional marketplace add-ons for indexing and streaming."
        ],
        "code": {
          "lines": [
            "// QuickNode endpoints",
            "<name>.solana-mainnet.quiknode.pro/<token>/ (endpoint host)",
            "// add-ons: token API, streams, marketplace"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot used a QuickNode endpoint after hitting public RPC limits.",
          "The add-on for token metadata was enabled on the account and called through the same endpoint.",
          "The endpoint token was exposed in a client-side bundle."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a dedicated endpoint if shared limits are not enough.",
          "Enable only the add-ons you need and watch usage billing.",
          "Keep the endpoint token in server-side configuration."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does QuickNode provide for Solana?",
        "a": "QuickNode offers Solana RPC endpoints on shared and dedicated plans, add-ons for token and NFT APIs, and streaming through its streams product, with a multi-chain dashboard for keys and usage. It is a general-purpose provider rather than Solana-only, so teams sometimes use it across Ethereum, Solana and other chains with one account."
      },
      {
        "q": "Does QuickNode support Solana websockets?",
        "a": "Yes, it provides websocket endpoints for Solana subscriptions."
      },
      {
        "q": "Is the Solana endpoint standard JSON-RPC?",
        "a": "Yes, it serves the standard Solana JSON-RPC methods at the provider endpoint."
      },
      {
        "q": "Does QuickNode have indexing add-ons?",
        "a": "Yes, marketplace add-ons include token and NFT data APIs and streaming."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-internal-error-32603.html",
        "t": "JSON-RPC internal error -32603",
        "d": "The RPC node failed while handling a valid request."
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-triton-one-solana",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "What is Triton One's Solana RPC?",
    "shortQ": "Triton One is a Solana infrastructure provider offering high-performance RPC nodes, dedicated and shared plans, and products such as a yellowstone gRPC plugin stream for Solana data. It is often chosen by teams that need reliable throughput and custom streaming or dedicated node access to the Solana network.",
    "title": "Triton One Solana RPC Explained | AutoCat",
    "desc": "Triton One is a Solana infrastructure provider offering high-performance RPC nodes, dedicated and shared plans, and products such as a yellowstone gRPC plugin stream for Solana data.",
    "keywords": "crypto rpc triton one solana, api · helius & rpc providers, what is triton one's solana rpc",
    "lede": "Triton One focuses on Solana RPC infrastructure with high-throughput and dedicated options and a gRPC data stream.",
    "short": [
      {
        "b": "In short.",
        "t": "Triton One is a Solana infrastructure provider offering high-performance RPC nodes, dedicated and shared plans, and products such as a yellowstone gRPC plugin stream for Solana data."
      },
      {
        "b": "Usual trigger.",
        "t": "The indexing service used Triton's gRPC stream for real-time account data."
      },
      {
        "b": "How to resolve it.",
        "t": "Compare throughput and dedicated options against your request profile."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Triton One focuses on Solana RPC infrastructure with high-throughput and dedicated options and a gRPC data stream."
        ],
        "code": {
          "lines": [
            "Triton products: RPC (shared/dedicated), gRPC stream (yellowstone), dedicated nodes",
            "// endpoint URL from the dashboard with your key"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The indexing service used Triton's gRPC stream for real-time account data.",
          "The team moved to a dedicated node for consistent block production reads.",
          "The shared plan hit rate limits during a market spike."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare throughput and dedicated options against your request profile.",
          "Use the gRPC stream for real-time data over polling.",
          "Keep the endpoint key server-side and monitor usage."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Triton One's Solana RPC?",
        "a": "Triton One is a Solana infrastructure provider offering high-performance RPC nodes, dedicated and shared plans, and products such as a yellowstone gRPC plugin stream for Solana data. It is often chosen by teams that need reliable throughput and custom streaming or dedicated node access to the Solana network."
      },
      {
        "q": "Is Triton One Solana focused?",
        "a": "Yes, its infrastructure is built around Solana RPC and streaming."
      },
      {
        "q": "Does it offer gRPC streaming?",
        "a": "Yes, a Yellowstone gRPC geyser-style plugin for real-time data."
      },
      {
        "q": "Can I run a dedicated node?",
        "a": "Triton offers dedicated node plans with higher capacity and consistent throughput."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/solana-rpc-error-32002-transaction-simulation-failed.html",
        "t": "What does JSON-RPC error -32002 Transaction simulation failed mean?",
        "d": "JSON-RPC error -32002 (Transaction simulation failed) is the preflight failure from sendTransaction: the node simulated the transaction, an…"
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-alchemy-solana-support",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "Does Alchemy support Solana?",
    "shortQ": "Alchemy is best known for EVM chains and has added Solana support to its platform with RPC endpoints alongside its developer tools, though feature coverage can differ from its EVM product, so check which APIs are available for Solana before depending on them. For pure Solana indexing features such as DAS, providers like Helius are more specialized.",
    "title": "Alchemy Solana Support: What to Know | AutoCat",
    "desc": "Alchemy is best known for EVM chains and has added Solana support to its platform with RPC endpoints alongside its developer tools, though feature coverage can differ from its EVM product, so check…",
    "keywords": "crypto rpc alchemy solana support, api · helius & rpc providers, does alchemy support solana",
    "lede": "Alchemy's product began with EVM chains and its Solana feature set has grown, so verify specific APIs before designing around it.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Alchemy is best known for EVM chains and has added Solana support to its platform with RPC endpoints alongside its developer tools, though feature coverage can differ from its EVM product, so check which APIs are available for Solana before depending on them."
      },
      {
        "b": "Common trigger.",
        "t": "The team used Alchemy for EVM and added a Solana endpoint for a new app."
      },
      {
        "b": "What fixes it.",
        "t": "Check the provider's current per-chain API coverage before designing around it."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Alchemy's product began with EVM chains and its Solana feature set has grown, so verify specific APIs before designing around it."
        ],
        "code": {
          "lines": [
            "Alchemy Solana RPC endpoint in the dashboard",
            "// check available APIs per chain in the docs",
            "// specialized Solana indexing: other providers"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The team used Alchemy for EVM and added a Solana endpoint for a new app.",
          "A Solana-only indexing feature was not available on the provider and a specialized provider was used.",
          "The chain selection in the dashboard had to be changed to see Solana."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the provider's current per-chain API coverage before designing around it.",
          "Use a Solana-specialized provider for DAS and enriched webhooks.",
          "Keep provider access abstracted so you can switch endpoints."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Alchemy support Solana?",
        "a": "Alchemy is best known for EVM chains and has added Solana support to its platform with RPC endpoints alongside its developer tools, though feature coverage can differ from its EVM product, so check which APIs are available for Solana before depending on them. For pure Solana indexing features such as DAS, providers like Helius are more specialized."
      },
      {
        "q": "Is Alchemy Solana RPC standard?",
        "a": "It serves the standard Solana JSON-RPC methods through its endpoint with the chain selected."
      },
      {
        "q": "Does it support Solana webhooks?",
        "a": "Check the provider's current documentation, because feature availability can change over time."
      },
      {
        "q": "Can I use one account for EVM and Solana?",
        "a": "Yes, a provider like Alchemy supports multiple chains in one account."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
        "d": "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its…"
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-ankr-multichain",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "What is Ankr's multichain RPC?",
    "shortQ": "Ankr offers RPC endpoints for many chains through one account and API key, including public endpoints for some chains and paid advanced plans with higher limits and archive data. It is often used when a project wants a single provider covering many EVM chains and some non-EVM networks like Solana.",
    "title": "Ankr Multichain RPC Explained | AutoCat",
    "desc": "Ankr offers RPC endpoints for many chains through one account and API key, including public endpoints for some chains and paid advanced plans with higher limits and archive data.",
    "keywords": "crypto rpc ankr multichain, api · helius & rpc providers, what is ankr's multichain rpc",
    "lede": "Ankr is a multi-chain RPC provider where one key gives access to endpoints for many networks, with limits depending on the plan.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Ankr offers RPC endpoints for many chains through one account and API key, including public endpoints for some chains and paid advanced plans with higher limits and archive data."
      },
      {
        "b": "Most common cause.",
        "t": "The multichain backend used one Ankr key for ETH and BSC endpoints."
      },
      {
        "b": "The fix.",
        "t": "Use the paid key endpoint for production and keep it server-side."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Ankr is a multi-chain RPC provider where one key gives access to endpoints for many networks, with limits depending on the plan."
        ],
        "code": {
          "lines": [
            "endpoint per chain: rpc.ankr.com/<chain>/<apikey> (host path)",
            "// chains: eth, bsc, polygon, solana, ...",
            "// public endpoints without key exist with lower limits"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The multichain backend used one Ankr key for ETH and BSC endpoints.",
          "The public endpoint hit rate limits and the paid plan endpoint was used.",
          "The archive query was not supported on the free plan."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the paid key endpoint for production and keep it server-side.",
          "Check chain support and archive availability for the queries you need.",
          "Abstract the RPC URL so you can switch providers if limits change."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Ankr's multichain RPC?",
        "a": "Ankr offers RPC endpoints for many chains through one account and API key, including public endpoints for some chains and paid advanced plans with higher limits and archive data. It is often used when a project wants a single provider covering many EVM chains and some non-EVM networks like Solana."
      },
      {
        "q": "Is there a free tier?",
        "a": "Yes, Ankr has public endpoints and a free plan with request limits."
      },
      {
        "q": "Does Ankr support Solana?",
        "a": "Yes, it lists Solana among the chains its RPC endpoints support."
      },
      {
        "q": "Are archive queries included?",
        "a": "Archive data may require a higher paid plan depending on the chain and query."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "What a 429 from a Solana RPC endpoint means and how to back off."
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      },
      {
        "h": "/qa/solana-helius-das-api-asset-not-found.html",
        "t": "Why does the Helius DAS API return “asset not found” for a Solana NFT or token?",
        "d": "The DAS getAsset call only knows digital assets in a DAS-enabled index; a wrong asset id, a fungible mint, an unindexed Token-2022 token or…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-public-endpoint-429",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "Why does the public Solana RPC return 429 errors?",
    "shortQ": "The public mainnet-beta endpoint is shared by everyone and applies per-IP rate limits, so a bot polling fast or sending many transactions gets 429 Too Many Requests. Use a private provider endpoint, cache reads, batch requests, reduce poll frequency, and back off on 429 rather than retrying immediately.",
    "title": "Public Solana RPC 429: Rate Limits | AutoCat",
    "desc": "The public mainnet-beta endpoint is shared by everyone and applies per-IP rate limits, so a bot polling fast or sending many transactions gets 429 Too Many Requests.",
    "keywords": "crypto rpc public endpoint 429, api · helius & rpc providers, why does the public solana rpc return 429 errors",
    "lede": "The public endpoint is deliberately rationed per IP, so sustained polling or bursts hit the limit and return 429.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The public mainnet-beta endpoint is shared by everyone and applies per-IP rate limits, so a bot polling fast or sending many transactions gets 429 Too Many Requests."
      },
      {
        "b": "Why it happens.",
        "t": "The bot polled getSlot every 100ms and the public endpoint returned 429."
      },
      {
        "b": "What to do.",
        "t": "Use a private RPC provider for production traffic."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The public endpoint is deliberately rationed per IP, so sustained polling or bursts hit the limit and return 429."
        ],
        "code": {
          "lines": [
            "429 -> exponential backoff; honor retry-after if present",
            "cache reads; poll on demand or subscription",
            "// move to a provider endpoint for production"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot polled getSlot every 100ms and the public endpoint returned 429.",
          "Switching to a provider endpoint fixed the rate limits.",
          "The script retried the failed call in a tight loop and stayed blocked longer."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a private RPC provider for production traffic.",
          "Cache and batch reads to reduce request count.",
          "Back off exponentially on 429 responses."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the public Solana RPC return 429 errors?",
        "a": "The public mainnet-beta endpoint is shared by everyone and applies per-IP rate limits, so a bot polling fast or sending many transactions gets 429 Too Many Requests. Use a private provider endpoint, cache reads, batch requests, reduce poll frequency, and back off on 429 rather than retrying immediately."
      },
      {
        "q": "Is the public RPC meant for production?",
        "a": "No, it is shared and rate limited; production apps should use a provider."
      },
      {
        "q": "What is the public rate limit?",
        "a": "It changes over time and is enforced per IP; the docs publish the current limits."
      },
      {
        "q": "Can I use several IPs?",
        "a": "Splitting traffic to evade limits is not reliable and against the spirit of the public endpoint."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-method-not-found-32601.html",
        "t": "JSON-RPC method not found -32601",
        "d": "The endpoint does not expose that RPC method."
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      }
    ]
  },
  {
    "slug": "crypto-rpc-getslot-commitment-processed",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "What does processed commitment mean for getSlot and other Solana reads?",
    "shortQ": "Commitment levels on Solana decide how confirmed the data you read is: processed is the latest state seen by the node, confirmed has been voted on by a supermajority, and finalized is irreversible. Reads at processed are fastest but can disappear in a fork, so financial or irreversible decisions should use confirmed or finalized.",
    "title": "Solana Commitment Levels: processed | AutoCat",
    "desc": "Commitment levels on Solana decide how confirmed the data you read is: processed is the latest state seen by the node, confirmed has been voted on by a supermajority, and finalized is irreversible.",
    "keywords": "crypto rpc getslot commitment processed, api · helius & rpc providers, what does processed commitment mean for getslot and other solana reads",
    "lede": "Commitment is a tradeoff between freshness and safety, and every RPC read can specify which level it wants.",
    "short": [
      {
        "b": "In short.",
        "t": "Commitment levels on Solana decide how confirmed the data you read is: processed is the latest state seen by the node, confirmed has been voted on by a supermajority, and finalized is irreversible."
      },
      {
        "b": "Usual trigger.",
        "t": "The app read a balance at processed and later saw a different value after confirmation."
      },
      {
        "b": "How to resolve it.",
        "t": "Use confirmed for transactions and balances that matter."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Commitment is a tradeoff between freshness and safety, and every RPC read can specify which level it wants."
        ],
        "code": {
          "lines": [
            "processed -> latest, may be forked",
            "confirmed -> voted by supermajority",
            "finalized -> irreversible",
            "getSlot({ commitment: 'confirmed' })"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The app read a balance at processed and later saw a different value after confirmation.",
          "The bot used confirmed for a swap decision and avoided a fork rollback.",
          "An explorer showed processed data and the value changed a second later."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use confirmed for transactions and balances that matter.",
          "Use finalized for high-value, irreversible accounting.",
          "Use processed only for latency-sensitive display or simulations."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does processed commitment mean for getSlot and other Solana reads?",
        "a": "Commitment levels on Solana decide how confirmed the data you read is: processed is the latest state seen by the node, confirmed has been voted on by a supermajority, and finalized is irreversible. Reads at processed are fastest but can disappear in a fork, so financial or irreversible decisions should use confirmed or finalized."
      },
      {
        "q": "Which commitment does sendTransaction default to?",
        "a": "Many clients default to confirmed for confirmation; the send itself does not set a commitment."
      },
      {
        "q": "Can processed data change?",
        "a": "Yes, processed data can be on a fork that disappears if that fork loses."
      },
      {
        "q": "Does finalized take longer?",
        "a": "It takes longer to reach than processed, around two epochs after inclusion."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-method-not-found-32601.html",
        "t": "JSON-RPC method not found -32601",
        "d": "The endpoint does not expose that RPC method."
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-getlatestblockhash-lastvalidblockheight",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "How do I use getLatestBlockhash with lastValidBlockHeight?",
    "shortQ": "getLatestBlockhash returns the latest blockhash and the last block height at which a transaction using it is still valid, and you build the transaction with that blockhash and track the height to know when it expired. Use confirmTransaction with the blockhash strategy or poll the block height against lastValidBlockHeight to decide when to rebuild.",
    "title": "getLatestBlockhash and lastValidBlockHeight | AutoCat",
    "desc": "getLatestBlockhash returns the latest blockhash and the last block height at which a transaction using it is still valid, and you build the transaction with that blockhash and track the height to…",
    "keywords": "crypto rpc getlatestblockhash lastvalidblockheight, api · helius & rpc providers, how do i use getlatestblockhash with lastvalidblockheight",
    "lede": "The blockhash sets a transaction's validity window and lastValidBlockHeight is the height at which that window ends.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "getLatestBlockhash returns the latest blockhash and the last block height at which a transaction using it is still valid, and you build the transaction with that blockhash and track the height to know when it expired."
      },
      {
        "b": "Common trigger.",
        "t": "The transaction was sent after lastValidBlockHeight and failed with blockhash not found."
      },
      {
        "b": "What fixes it.",
        "t": "Store lastValidBlockHeight with the transaction to know its expiry."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The blockhash sets a transaction's validity window and lastValidBlockHeight is the height at which that window ends."
        ],
        "code": {
          "lines": [
            "const { value: { blockhash, lastValidBlockHeight } } = await connection.getLatestBlockhash('confirmed');",
            "// build tx with blockhash; deadline = lastValidBlockHeight",
            "if (await connection.getBlockHeight() > lastValidBlockHeight) rebuild"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transaction was sent after lastValidBlockHeight and failed with blockhash not found.",
          "The app compared getSlot with lastValidBlockHeight and the units did not match.",
          "The client rebuilt with a fresh blockhash after the deadline and the transaction landed."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Store lastValidBlockHeight with the transaction to know its expiry.",
          "Compare getBlockHeight, not getSlot, with lastValidBlockHeight.",
          "Use confirmTransaction's blockhash strategy for built-in expiry handling."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use getLatestBlockhash with lastValidBlockHeight?",
        "a": "getLatestBlockhash returns the latest blockhash and the last block height at which a transaction using it is still valid, and you build the transaction with that blockhash and track the height to know when it expired. Use confirmTransaction with the blockhash strategy or poll the block height against lastValidBlockHeight to decide when to rebuild."
      },
      {
        "q": "Is lastValidBlockHeight a slot number?",
        "a": "It is a block height, which is close to a slot but distinct; compare it against getBlockHeight."
      },
      {
        "q": "How long is the validity window?",
        "a": "It is roughly 150 blocks, about a minute to a minute and a half of wall time."
      },
      {
        "q": "Can I reuse a blockhash after it expires?",
        "a": "No, an expired blockhash is rejected with the blockhash not found error."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "What a 429 from a Solana RPC endpoint means and how to back off."
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      },
      {
        "h": "/qa/solana-rpc-error-32002-transaction-simulation-failed.html",
        "t": "What does JSON-RPC error -32002 Transaction simulation failed mean?",
        "d": "JSON-RPC error -32002 (Transaction simulation failed) is the preflight failure from sendTransaction: the node simulated the transaction, an…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-getsignaturesforaddress-pagination",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "How does getSignaturesForAddress paginate on Solana?",
    "shortQ": "getSignaturesForAddress returns signature history for an address newest first, with a limit per call, and you continue by passing the last signature returned as the before parameter for the next page. Use until to stop at a known signature, and note that the history is limited by what the node retains, so very old signatures may require an archive or indexer.",
    "title": "Solana getSignaturesForAddress Pagination | AutoCat",
    "desc": "getSignaturesForAddress returns signature history for an address newest first, with a limit per call, and you continue by passing the last signature returned as the before parameter for the next page.",
    "keywords": "crypto rpc getsignaturesforaddress pagination, api · helius & rpc providers, how does getsignaturesforaddress paginate on solana",
    "lede": "History is returned in pages using before and until cursors around the returned signatures, not with page numbers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "getSignaturesForAddress returns signature history for an address newest first, with a limit per call, and you continue by passing the last signature returned as the before parameter for the next page."
      },
      {
        "b": "Most common cause.",
        "t": "The first call returned 1000 signatures and the loop used before to fetch older ones."
      },
      {
        "b": "The fix.",
        "t": "Paginate by passing the last signature as before."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "History is returned in pages using before and until cursors around the returned signatures, not with page numbers."
        ],
        "code": {
          "lines": [
            "getSignaturesForAddress(addr, { limit: 1000 })",
            "// next page: { before: lastSignature }",
            "// older than node retention -> use archive/indexer"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The first call returned 1000 signatures and the loop used before to fetch older ones.",
          "The history stopped at the node's retention limit and older signatures were missing.",
          "The until parameter was used to stop at a known transaction signature."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Paginate by passing the last signature as before.",
          "Stop at a known signature with until if you already have newer history.",
          "For long history use an indexer or archive provider rather than the RPC."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does getSignaturesForAddress paginate on Solana?",
        "a": "getSignaturesForAddress returns signature history for an address newest first, with a limit per call, and you continue by passing the last signature returned as the before parameter for the next page. Use until to stop at a known signature, and note that the history is limited by what the node retains, so very old signatures may require an archive or indexer."
      },
      {
        "q": "What order are signatures returned?",
        "a": "It returns newest first, so you page backward in time using the before cursor."
      },
      {
        "q": "Is there a total count?",
        "a": "No, you continue until an empty page or your until signature."
      },
      {
        "q": "Why is history missing?",
        "a": "Nodes prune old signature history; archival data needs a specialized provider."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "What a 429 from a Solana RPC endpoint means and how to back off."
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "What does “Node is behind” or a stale slot from a Solana RPC mean?",
        "d": "The RPC endpoint you reached is lagging behind the cluster and its answers describe an older chain state"
      }
    ]
  },
  {
    "slug": "crypto-rpc-gettransaction-encoding",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "Which encoding should I use for getTransaction?",
    "shortQ": "getTransaction supports encodings such as json, jsonParsed and base64, where jsonParsed returns decoded instructions and token balances for common programs and base64 returns the raw transaction for your own parsing. Use jsonParsed for quick inspection and base64 with a decoder when you need full fidelity or when the program is not parsed by the node.",
    "title": "getTransaction Encoding Options | AutoCat",
    "desc": "getTransaction supports encodings such as json, jsonParsed and base64, where jsonParsed returns decoded instructions and token balances for common programs and base64 returns the raw transaction for…",
    "keywords": "crypto rpc gettransaction encoding, api · helius & rpc providers, which encoding should i use for gettransaction",
    "lede": "The encoding field decides how much the node decodes for you and how much raw bytes you get back.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "getTransaction supports encodings such as json, jsonParsed and base64, where jsonParsed returns decoded instructions and token balances for common programs and base64 returns the raw transaction for your own parsing."
      },
      {
        "b": "Why it happens.",
        "t": "The versioned transaction returned null until maxSupportedTransactionVersion was set."
      },
      {
        "b": "What to do.",
        "t": "Pass maxSupportedTransactionVersion for version 0 transactions."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The encoding field decides how much the node decodes for you and how much raw bytes you get back."
        ],
        "code": {
          "lines": [
            "getTransaction(sig, { encoding: 'jsonParsed', maxSupportedTransactionVersion: 0 })",
            "// base64: raw serialized tx for custom decoding",
            "// versioned tx needs maxSupportedTransactionVersion"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The versioned transaction returned null until maxSupportedTransactionVersion was set.",
          "jsonParsed returned decoded inner instructions and token balances.",
          "The base64 encoding was used for a custom decoder of an unknown program."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass maxSupportedTransactionVersion for version 0 transactions.",
          "Use jsonParsed for common programs and base64 for custom decoding.",
          "Set commitment to confirmed or finalized for settled data."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which encoding should I use for getTransaction?",
        "a": "getTransaction supports encodings such as json, jsonParsed and base64, where jsonParsed returns decoded instructions and token balances for common programs and base64 returns the raw transaction for your own parsing. Use jsonParsed for quick inspection and base64 with a decoder when you need full fidelity or when the program is not parsed by the node."
      },
      {
        "q": "Why does getTransaction return null?",
        "a": "The transaction may not be in the node's history or the version parameter is missing."
      },
      {
        "q": "Does jsonParsed decode all programs?",
        "a": "Only common programs like the system and token programs; others come as raw data."
      },
      {
        "q": "What is maxSupportedTransactionVersion?",
        "a": "It tells the node to return versioned transactions up to that version."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      },
      {
        "h": "/qa/solana-rpc-getprogramaccounts-disabled.html",
        "t": "Why does my Solana RPC return “getProgramAccounts is disabled”?",
        "d": "Many public and hosted Solana RPC providers disable or restrict getProgramAccounts because an unfiltered call can scan millions of…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-getblock-transactions",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "How do I read the transactions in a getBlock response?",
    "shortQ": "getBlock returns a block with a transactions array, each entry containing the transaction, its metadata and the pre and post balances, with the encoding you request and maxSupportedTransactionVersion set for versioned transactions. The block's blockTime and blockHeight let you align transactions with time, and you match transaction signatures to index them.",
    "title": "Reading getBlock Transactions on Solana | AutoCat",
    "desc": "getBlock returns a block with a transactions array, each entry containing the transaction, its metadata and the pre and post balances, with the encoding you request and maxSupportedTransactionVersion…",
    "keywords": "crypto rpc getblock transactions, api · helius & rpc providers, how do i read the transactions in a getblock response",
    "lede": "The block is a list of transaction records with meta and balances, so you decode each entry and read its signature and status.",
    "short": [
      {
        "b": "In short.",
        "t": "getBlock returns a block with a transactions array, each entry containing the transaction, its metadata and the pre and post balances, with the encoding you request and maxSupportedTransactionVersion set for versioned transactions."
      },
      {
        "b": "Usual trigger.",
        "t": "The block response was null because the slot was skipped and no block was produced."
      },
      {
        "b": "How to resolve it.",
        "t": "Set transactionDetails to full, and rewards to false to reduce size."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The block is a list of transaction records with meta and balances, so you decode each entry and read its signature and status."
        ],
        "code": {
          "lines": [
            "getBlock(slot, { encoding: 'jsonParsed', transactionDetails: 'full', maxSupportedTransactionVersion: 0, rewards: false })",
            "// block.transactions[] -> { transaction, meta }",
            "// block.blockTime, block.blockHeight"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The block response was null because the slot was skipped and no block was produced.",
          "The block returned versioned transactions only after setting maxSupportedTransactionVersion.",
          "The script read transaction.signatures to index each transaction."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set transactionDetails to full, and rewards to false to reduce size.",
          "Handle a null block for skipped slots.",
          "Set maxSupportedTransactionVersion when reading recent blocks."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read the transactions in a getBlock response?",
        "a": "getBlock returns a block with a transactions array, each entry containing the transaction, its metadata and the pre and post balances, with the encoding you request and maxSupportedTransactionVersion set for versioned transactions. The block's blockTime and blockHeight let you align transactions with time, and you match transaction signatures to index them."
      },
      {
        "q": "What does transactionDetails control?",
        "a": "It selects full, signatures, accounts or none to limit the response size."
      },
      {
        "q": "Why is getBlock null?",
        "a": "The slot may be skipped or the block is older than the node's retention."
      },
      {
        "q": "How do I get block time?",
        "a": "Use the blockTime field of the block when it is available for that slot."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-method-not-found-32601.html",
        "t": "JSON-RPC method not found -32601",
        "d": "The endpoint does not expose that RPC method."
      },
      {
        "h": "/qa/solana-rpc-error-32002-transaction-simulation-failed.html",
        "t": "What does JSON-RPC error -32002 Transaction simulation failed mean?",
        "d": "JSON-RPC error -32002 (Transaction simulation failed) is the preflight failure from sendTransaction: the node simulated the transaction, an…"
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-batch-request-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "What is the JSON-RPC batch request limit on Solana providers?",
    "shortQ": "JSON-RPC batch requests send an array of calls in one HTTP request, and Solana RPC providers usually cap the batch size, commonly around 100 or fewer calls, and may reject or return errors for oversized batches. Batching is a good way to lower HTTP overhead, but keep batches within the provider's limit and handle per-call errors in the response array.",
    "title": "JSON-RPC Batch Request Limits on Solana | AutoCat",
    "desc": "JSON-RPC batch requests send an array of calls in one HTTP request, and Solana RPC providers usually cap the batch size, commonly around 100 or fewer calls, and may reject or return errors for…",
    "keywords": "crypto rpc batch request limit, api · helius & rpc providers, what is the json-rpc batch request limit on solana providers",
    "lede": "Batching packs multiple JSON-RPC calls into one HTTP body, and providers limit the array size and rate cost per batch.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "JSON-RPC batch requests send an array of calls in one HTTP request, and Solana RPC providers usually cap the batch size, commonly around 100 or fewer calls, and may reject or return errors for oversized batches."
      },
      {
        "b": "Common trigger.",
        "t": "A batch of 500 calls was rejected and the script split it into smaller batches."
      },
      {
        "b": "What fixes it.",
        "t": "Split large batches to stay within the provider's limit."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Batching packs multiple JSON-RPC calls into one HTTP body, and providers limit the array size and rate cost per batch."
        ],
        "code": {
          "lines": [
            "POST [{ jsonrpc, id: 1, method: ... }, { jsonrpc, id: 2, method: ... }]",
            "// response is an array in the same order; each has id, result or error",
            "// keep batch under provider limit (often <= 100)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A batch of 500 calls was rejected and the script split it into smaller batches.",
          "One call in the batch errored and the script had to read per-call error fields.",
          "Batching cut HTTP overhead and kept the request count lower."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Split large batches to stay within the provider's limit.",
          "Handle each item's result or error separately.",
          "Count batch weight against your provider's rate limits."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the JSON-RPC batch request limit on Solana providers?",
        "a": "JSON-RPC batch requests send an array of calls in one HTTP request, and Solana RPC providers usually cap the batch size, commonly around 100 or fewer calls, and may reject or return errors for oversized batches. Batching is a good way to lower HTTP overhead, but keep batches within the provider's limit and handle per-call errors in the response array."
      },
      {
        "q": "Is batch faster?",
        "a": "It reduces HTTP round trips, though the node still processes each call."
      },
      {
        "q": "Does a batch count as one request for rate limits?",
        "a": "Providers often weight batch requests by the number of calls inside them."
      },
      {
        "q": "Can I mix methods in one batch?",
        "a": "Yes, any JSON-RPC methods, and each response entry has its own id."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 forbidden",
        "d": "The endpoint refused the request, often from CORS or an allowlist."
      },
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
        "d": "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its…"
      },
      {
        "h": "/qa/solana-helius-webhook-not-firing.html",
        "t": "Why is my Helius webhook not firing, and how do I verify its auth header?",
        "d": "A Helius webhook fires only for transactions that involve an address on its account list and match its configured transaction types; a…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-logs-subscribe-disconnect",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "Why does my logsSubscribe websocket keep disconnecting?",
    "shortQ": "Solana websocket subscriptions can be dropped when the connection is idle, when the node restarts or load-balances, when the subscription limit or message rate is exceeded, or because the provider closes long-lived sockets on a timer. Handle onclose with reconnect and resubscribe logic, keep a heartbeat or ping, and resume from the last processed slot rather than assuming continuity.",
    "title": "logsSubscribe Websocket Disconnects | AutoCat",
    "desc": "Solana websocket subscriptions can be dropped when the connection is idle, when the node restarts or load-balances, when the subscription limit or message rate is exceeded, or because the provider…",
    "keywords": "crypto rpc logs subscribe disconnect, api · helius & rpc providers, why does my logssubscribe websocket keep disconnecting",
    "lede": "Websockets are long-lived connections that nodes and providers close for maintenance, limits or timeouts, so clients must reconnect and resubscribe.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Solana websocket subscriptions can be dropped when the connection is idle, when the node restarts or load-balances, when the subscription limit or message rate is exceeded, or because the provider closes long-lived sockets on a timer."
      },
      {
        "b": "Most common cause.",
        "t": "The provider closed idle websockets and the client did not reconnect."
      },
      {
        "b": "The fix.",
        "t": "Implement reconnect with exponential backoff and resubscribe."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Websockets are long-lived connections that nodes and providers close for maintenance, limits or timeouts, so clients must reconnect and resubscribe."
        ],
        "code": {
          "lines": [
            "// reconnect pattern",
            "ws.onclose -> backoff -> reconnect -> logsSubscribe again",
            "// track lastSlot; on reconnect fetch missed blocks or transactions"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The provider closed idle websockets and the client did not reconnect.",
          "The subscription limit for the plan was exceeded and the socket was closed.",
          "The bot reconnected and backfilled missing slots from the last processed slot."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Implement reconnect with exponential backoff and resubscribe.",
          "Track the last processed slot and backfill after reconnecting.",
          "Keep the subscription count and message rate within your plan limits."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my logsSubscribe websocket keep disconnecting?",
        "a": "Solana websocket subscriptions can be dropped when the connection is idle, when the node restarts or load-balances, when the subscription limit or message rate is exceeded, or because the provider closes long-lived sockets on a timer. Handle onclose with reconnect and resubscribe logic, keep a heartbeat or ping, and resume from the last processed slot rather than assuming continuity."
      },
      {
        "q": "How do I resubscribe?",
        "a": "Send the logsSubscribe request again after the connection opens and restore your filters."
      },
      {
        "q": "Are websocket notifications guaranteed?",
        "a": "No, they are best-effort, so reconciliation with RPC reads is needed."
      },
      {
        "q": "Should I use an indexer instead?",
        "a": "For reliable history an indexer or gRPC stream with resume may be better."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "RPC 429 rate limit",
        "d": "What a 429 from a Solana RPC endpoint means and how to back off."
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "What does “Node is behind” or a stale slot from a Solana RPC mean?",
        "d": "The RPC endpoint you reached is lagging behind the cluster and its answers describe an older chain state"
      }
    ]
  },
  {
    "slug": "crypto-rpc-node-health-check",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "How do I check if my Solana RPC node is healthy and in sync?",
    "shortQ": "Use getHealth for the basic health check, getSlot to compare the node's slot with a reference, getBlockHeight to check the height, and getVersion to confirm the software version, plus getEpochInfo for the current epoch and slot index. A node that is behind or returning errors will show a slot gap or a health error, so monitor these values rather than only checking that the HTTP endpoint responds.",
    "title": "Checking Solana RPC Node Health | AutoCat",
    "desc": "Use getHealth for the basic health check, getSlot to compare the node's slot with a reference, getBlockHeight to check the height, and getVersion to confirm the software version, plus getEpochInfo…",
    "keywords": "crypto rpc node health check, api · helius & rpc providers, how do i check if my solana rpc node is healthy and in sync",
    "lede": "Health is about being on the current fork at the right slot and version, not just that the JSON-RPC endpoint answers.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Use getHealth for the basic health check, getSlot to compare the node's slot with a reference, getBlockHeight to check the height, and getVersion to confirm the software version, plus getEpochInfo for the current epoch and slot index."
      },
      {
        "b": "Why it happens.",
        "t": "getHealth returned ok but the slot was hundreds behind the reference node."
      },
      {
        "b": "What to do.",
        "t": "Monitor slot lag against a reference as the primary health metric."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Health is about being on the current fork at the right slot and version, not just that the JSON-RPC endpoint answers."
        ],
        "code": {
          "lines": [
            "getHealth() -> 'ok' or error",
            "getSlot(), getBlockHeight(), getVersion(), getEpochInfo()",
            "// compare slot with a reference provider; monitor lag"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "getHealth returned ok but the slot was hundreds behind the reference node.",
          "The version was old and the node was restarting for an upgrade.",
          "The endpoint responded with HTTP 200 but every call returned a node unhealthy error."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Monitor slot lag against a reference as the primary health metric.",
          "Alert on getHealth errors and version changes.",
          "Plan provider failover if the node falls behind during upgrades."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check if my Solana RPC node is healthy and in sync?",
        "a": "Use getHealth for the basic health check, getSlot to compare the node's slot with a reference, getBlockHeight to check the height, and getVersion to confirm the software version, plus getEpochInfo for the current epoch and slot index. A node that is behind or returning errors will show a slot gap or a health error, so monitor these values rather than only checking that the HTTP endpoint responds."
      },
      {
        "q": "What does getHealth return?",
        "a": "It returns ok when the node is healthy, or an error code when it is not."
      },
      {
        "q": "How much lag is acceptable?",
        "a": "A few slots for reads; for trading you want to be at or near the tip."
      },
      {
        "q": "Does a restart cause a lag?",
        "a": "Yes, a node catching up after a restart can be behind for a while."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-internal-error-32603.html",
        "t": "JSON-RPC internal error -32603",
        "d": "The RPC node failed while handling a valid request."
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      },
      {
        "h": "/qa/solana-helius-webhook-not-firing.html",
        "t": "Why is my Helius webhook not firing, and how do I verify its auth header?",
        "d": "A Helius webhook fires only for transactions that involve an address on its account list and match its configured transaction types; a…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-provider-failover",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "How do I fail over between Solana RPC providers?",
    "shortQ": "Run a primary and a secondary provider endpoint behind your own router, send reads to the primary while monitoring slot lag and error rate, and switch to the secondary when the primary lags or returns errors. Keep the API keys server-side, use consistent commitment settings, and for writes be careful not to send the same signed transaction through both paths without deduplication.",
    "title": "Solana RPC Provider Failover Setup | AutoCat",
    "desc": "Run a primary and a secondary provider endpoint behind your own router, send reads to the primary while monitoring slot lag and error rate, and switch to the secondary when the primary lags or…",
    "keywords": "crypto rpc provider failover, api · helius & rpc providers, how do i fail over between solana rpc providers",
    "lede": "Failover needs a router that picks the endpoint per request and switches on lag or errors, since providers occasionally have outages.",
    "short": [
      {
        "b": "In short.",
        "t": "Run a primary and a secondary provider endpoint behind your own router, send reads to the primary while monitoring slot lag and error rate, and switch to the secondary when the primary lags or returns errors."
      },
      {
        "b": "Usual trigger.",
        "t": "The primary provider had an outage and the router switched reads to the secondary."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the secondary's slot lag before switching reads to it."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Failover needs a router that picks the endpoint per request and switches on lag or errors, since providers occasionally have outages."
        ],
        "code": {
          "lines": [
            "// router",
            "primary: helius endpoint, secondary: quicknode endpoint",
            "on lag > N slots or error rate high -> switch reads",
            "// writes: one path, or dedupe by signature"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The primary provider had an outage and the router switched reads to the secondary.",
          "The secondary endpoint was behind and the failover made stale reads.",
          "The app sent the same transaction to both providers and handling the duplicate was needed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the secondary's slot lag before switching reads to it.",
          "Send writes through one endpoint or deduplicate by signature.",
          "Keep keys server-side and monitor errors per provider."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I fail over between Solana RPC providers?",
        "a": "Run a primary and a secondary provider endpoint behind your own router, send reads to the primary while monitoring slot lag and error rate, and switch to the secondary when the primary lags or returns errors. Keep the API keys server-side, use consistent commitment settings, and for writes be careful not to send the same signed transaction through both paths without deduplication."
      },
      {
        "q": "Does failover help during provider outages?",
        "a": "Yes, if the secondary provider is healthy and you check its slot lag before switching."
      },
      {
        "q": "Can I send transactions to both?",
        "a": "Sending the same signed transaction to multiple endpoints is fine, but the same nonce or blockhash can cause duplicates and rejections."
      },
      {
        "q": "How do I route per region?",
        "a": "Run your router close to the provider's region or use a provider with regional endpoints."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-method-not-found-32601.html",
        "t": "JSON-RPC method not found -32601",
        "d": "The endpoint does not expose that RPC method."
      },
      {
        "h": "/qa/solana-helius-webhook-not-firing.html",
        "t": "Why is my Helius webhook not firing, and how do I verify its auth header?",
        "d": "A Helius webhook fires only for transactions that involve an address on its account list and match its configured transaction types; a…"
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      }
    ]
  },
  {
    "slug": "crypto-rpc-getprogramaccounts-dataslice",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "Why is getProgramAccounts slow and how does dataSlice help?",
    "shortQ": "getProgramAccounts scans all accounts owned by a program, which can be millions on a large program, so it is slow and often disabled unless you filter by account data or request a dataSlice. Add memcmp and dataSize filters to narrow the result and use dataSlice to return only the bytes you need, or use a provider's indexed API instead.",
    "title": "getProgramAccounts: Speed and dataSlice | AutoCat",
    "desc": "getProgramAccounts scans all accounts owned by a program, which can be millions on a large program, so it is slow and often disabled unless you filter by account data or request a dataSlice.",
    "keywords": "crypto rpc getprogramaccounts dataslice, api · helius & rpc providers, why is getprogramaccounts slow and how does dataslice help",
    "lede": "The method does a full program-account scan unless filters reduce it, so response size and node load both matter.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "getProgramAccounts scans all accounts owned by a program, which can be millions on a large program, so it is slow and often disabled unless you filter by account data or request a dataSlice."
      },
      {
        "b": "Common trigger.",
        "t": "The unfiltered query timed out and the filtered one returned quickly."
      },
      {
        "b": "What fixes it.",
        "t": "Add memcmp or dataSize filters to avoid full scans."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The method does a full program-account scan unless filters reduce it, so response size and node load both matter."
        ],
        "code": {
          "lines": [
            "getProgramAccounts(programId, {",
            "  filters: [{ dataSize: 165 }, { memcmp: { offset: 0, bytes: owner } }],",
            "  dataSlice: { offset: 0, length: 72 }",
            "})"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The unfiltered query timed out and the filtered one returned quickly.",
          "The dataSlice returned only the bytes needed and the response was much smaller.",
          "The provider disabled the method and a DAS or indexed API was used instead."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add memcmp or dataSize filters to avoid full scans.",
          "Use dataSlice to fetch only the needed bytes.",
          "For token holders and metadata use an indexing API rather than getProgramAccounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is getProgramAccounts slow and how does dataSlice help?",
        "a": "getProgramAccounts scans all accounts owned by a program, which can be millions on a large program, so it is slow and often disabled unless you filter by account data or request a dataSlice. Add memcmp and dataSize filters to narrow the result and use dataSlice to return only the bytes you need, or use a provider's indexed API instead."
      },
      {
        "q": "What does dataSize filter do?",
        "a": "It matches accounts whose data length equals the given size, which isolates one account type."
      },
      {
        "q": "How big can a memcmp offset be?",
        "a": "The offset is a byte position in the account data where the pattern must match."
      },
      {
        "q": "Can getProgramAccounts be disabled?",
        "a": "Some providers disable or limit it on shared endpoints because of load."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-method-not-found-32601.html",
        "t": "JSON-RPC method not found -32601",
        "d": "The endpoint does not expose that RPC method."
      },
      {
        "h": "/qa/solana-rpc-error-32002-transaction-simulation-failed.html",
        "t": "What does JSON-RPC error -32002 Transaction simulation failed mean?",
        "d": "JSON-RPC error -32002 (Transaction simulation failed) is the preflight failure from sendTransaction: the node simulated the transaction, an…"
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-token-accounts-by-owner",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "How do I list all token accounts for an owner with getTokenAccountsByOwner?",
    "shortQ": "getTokenAccountsByOwner takes the owner address and either a mint filter or the token program id, returning the token accounts with their lamports and parsed token amounts. Pass the mint to get one token's account or the token program id to get all SPL token accounts, and add the Token-2022 program id to include those too.",
    "title": "getTokenAccountsByOwner Usage on Solana | AutoCat",
    "desc": "getTokenAccountsByOwner takes the owner address and either a mint filter or the token program id, returning the token accounts with their lamports and parsed token amounts.",
    "keywords": "crypto rpc token accounts by, api · helius & rpc providers, how do i list all token accounts for an owner with gettokenaccountsbyowner",
    "lede": "The method filters token accounts by the mint or by the owning token program for a given wallet owner.",
    "short": [
      {
        "b": "The short answer.",
        "t": "getTokenAccountsByOwner takes the owner address and either a mint filter or the token program id, returning the token accounts with their lamports and parsed token amounts."
      },
      {
        "b": "Most common cause.",
        "t": "The query returned only SPL Token accounts and the Token-2022 token was missing."
      },
      {
        "b": "The fix.",
        "t": "Query both the SPL Token and Token-2022 program ids to list all token accounts."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The method filters token accounts by the mint or by the owning token program for a given wallet owner."
        ],
        "code": {
          "lines": [
            "getTokenAccountsByOwner(owner, { mint }, { encoding: 'jsonParsed' })",
            "getTokenAccountsByOwner(owner, { programId: TOKEN_PROGRAM_ID }, { encoding: 'jsonParsed' })",
            "// include TOKEN_2022_PROGRAM_ID for Token-2022 accounts"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The query returned only SPL Token accounts and the Token-2022 token was missing.",
          "The mint filter returned the single token account with its uiAmount.",
          "The owner was a PDA and the lookup used the PDA's address as owner."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Query both the SPL Token and Token-2022 program ids to list all token accounts.",
          "Use the mint filter when you need only one token's account.",
          "Use jsonParsed to decode the token amount and decimals."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I list all token accounts for an owner with getTokenAccountsByOwner?",
        "a": "getTokenAccountsByOwner takes the owner address and either a mint filter or the token program id, returning the token accounts with their lamports and parsed token amounts. Pass the mint to get one token's account or the token program id to get all SPL token accounts, and add the Token-2022 program id to include those too."
      },
      {
        "q": "Does it return closed accounts?",
        "a": "No, it returns only token accounts that currently exist on chain."
      },
      {
        "q": "What if the owner has many tokens?",
        "a": "The response can be large; pagination is not built in, so filter by mint for specific tokens."
      },
      {
        "q": "Is the owner the same as the token account address?",
        "a": "No, the owner is the wallet or PDA that controls the token account."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-internal-error-32603.html",
        "t": "JSON-RPC internal error -32603",
        "d": "The RPC node failed while handling a valid request."
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      }
    ]
  },
  {
    "slug": "crypto-rpc-simulate-replacerecentblockhash",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "What does simulateTransaction's replaceRecentBlockhash option do?",
    "shortQ": "Setting replaceRecentBlockhash to true makes the node replace the transaction's blockhash with a recent one before simulating, so a simulation does not fail just because the blockhash is old or expired. It only changes the simulation and does not affect the transaction you send, and it can be combined with sigVerify false when you want to test an unsigned transaction.",
    "title": "simulateTransaction: replaceRecentBlockhash | AutoCat",
    "desc": "Setting replaceRecentBlockhash to true makes the node replace the transaction's blockhash with a recent one before simulating, so a simulation does not fail just because the blockhash is old or…",
    "keywords": "crypto rpc simulate replacerecentblockhash, api · helius & rpc providers, what does simulatetransaction's replacerecentblockhash option do",
    "lede": "The option ignores the blockhash you put in the transaction for the simulation, letting you test older or unsigned transaction data.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Setting replaceRecentBlockhash to true makes the node replace the transaction's blockhash with a recent one before simulating, so a simulation does not fail just because the blockhash is old or expired."
      },
      {
        "b": "Why it happens.",
        "t": "The simulation failed on an old blockhash until replaceRecentBlockhash was set to true."
      },
      {
        "b": "What to do.",
        "t": "Use replaceRecentBlockhash for simulations of transactions built earlier."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The option ignores the blockhash you put in the transaction for the simulation, letting you test older or unsigned transaction data."
        ],
        "code": {
          "lines": [
            "simulateTransaction(tx, { sigVerify: false, replaceRecentBlockhash: true, commitment: 'confirmed' })",
            "// or specify accounts: { addresses: [...], encoding: 'base64' }"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The simulation failed on an old blockhash until replaceRecentBlockhash was set to true.",
          "The simulation returned logs that helped decode the failure.",
          "The simulated transaction was unsigned and sigVerify false was needed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use replaceRecentBlockhash for simulations of transactions built earlier.",
          "Set sigVerify false when simulating an unsigned transaction.",
          "Read the logs and unitsConsumed from the simulation response."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does simulateTransaction's replaceRecentBlockhash option do?",
        "a": "Setting replaceRecentBlockhash to true makes the node replace the transaction's blockhash with a recent one before simulating, so a simulation does not fail just because the blockhash is old or expired. It only changes the simulation and does not affect the transaction you send, and it can be combined with sigVerify false when you want to test an unsigned transaction."
      },
      {
        "q": "Does the option change what I send?",
        "a": "No, it only affects the node's simulation run and does not change the transaction you send."
      },
      {
        "q": "Can I simulate without a signature?",
        "a": "Yes, with sigVerify false for a transaction where signatures are not checked."
      },
      {
        "q": "What does err in the response mean?",
        "a": "It contains the error the transaction would hit when it executes on chain."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-method-not-found-32601.html",
        "t": "JSON-RPC method not found -32601",
        "d": "The endpoint does not expose that RPC method."
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "What does “Node is behind” or a stale slot from a Solana RPC mean?",
        "d": "The RPC endpoint you reached is lagging behind the cluster and its answers describe an older chain state"
      }
    ]
  },
  {
    "slug": "crypto-rpc-getfeeformessage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "How do I estimate a Solana transaction fee with getFeeForMessage?",
    "shortQ": "getFeeForMessage takes a compiled message in base64 and returns the fee in lamports the node would charge to process it, based on signatures and current fee conditions. The fee includes the base fee per signature plus any priority fee set by the compute budget instructions inside the message, so you build the message with your instructions first and then query.",
    "title": "getFeeForMessage Fee Estimate | AutoCat",
    "desc": "getFeeForMessage takes a compiled message in base64 and returns the fee in lamports the node would charge to process it, based on signatures and current fee conditions.",
    "keywords": "crypto rpc getfeeformessage, api · helius & rpc providers, how do i estimate a solana transaction fee with getfeeformessage",
    "lede": "The method prices a specific compiled message, reflecting its signature count and compute budget priority fee.",
    "short": [
      {
        "b": "In short.",
        "t": "getFeeForMessage takes a compiled message in base64 and returns the fee in lamports the node would charge to process it, based on signatures and current fee conditions."
      },
      {
        "b": "Usual trigger.",
        "t": "The message was built without a compute budget instruction and the fee was only the base fee."
      },
      {
        "b": "How to resolve it.",
        "t": "Compile the message with all instructions before asking for the fee."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The method prices a specific compiled message, reflecting its signature count and compute budget priority fee."
        ],
        "code": {
          "lines": [
            "const msg = tx.compileMessage();",
            "const base64 = Buffer.from(msg.serialize()).toString('base64');",
            "getFeeForMessage(base64, { commitment: 'confirmed' }) -> { value: lamports }"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The message was built without a compute budget instruction and the fee was only the base fee.",
          "The message included a priority fee instruction and the quote was higher.",
          "The message was a versioned message and the method needed the serialized v0 message."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compile the message with all instructions before asking for the fee.",
          "Include the compute budget priority fee instruction to get the total fee.",
          "Use confirmed commitment for a representative fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I estimate a Solana transaction fee with getFeeForMessage?",
        "a": "getFeeForMessage takes a compiled message in base64 and returns the fee in lamports the node would charge to process it, based on signatures and current fee conditions. The fee includes the base fee per signature plus any priority fee set by the compute budget instructions inside the message, so you build the message with your instructions first and then query."
      },
      {
        "q": "Does the fee include priority fee?",
        "a": "Yes, if the message contains a setComputeUnitPrice compute budget instruction."
      },
      {
        "q": "What is the base fee per signature?",
        "a": "The base fee is 5,000 lamports per signature required by the message."
      },
      {
        "q": "Why does the fee differ from the receipt?",
        "a": "The fee depends on the compute budget and network conditions at the time."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-internal-error-32603.html",
        "t": "JSON-RPC internal error -32603",
        "d": "The RPC node failed while handling a valid request."
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-mincontextslot",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "What does the minContextSlot parameter do in Solana RPC?",
    "shortQ": "Several Solana RPC methods accept minContextSlot, which makes the node refuse to answer unless its state is at least that slot, returning an error instead of stale data. This lets a client ensure a read after sending a transaction is against a bank that includes the transaction, preventing confusion when a load-balanced node is slightly behind.",
    "title": "minContextSlot: Preventing Stale Reads | AutoCat",
    "desc": "Several Solana RPC methods accept minContextSlot, which makes the node refuse to answer unless its state is at least that slot, returning an error instead of stale data.",
    "keywords": "crypto rpc mincontextslot, api · helius & rpc providers, what does the mincontextslot parameter do in solana rpc",
    "lede": "minContextSlot enforces a minimum slot for the response, so a lagging node errors rather than returning old data.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Several Solana RPC methods accept minContextSlot, which makes the node refuse to answer unless its state is at least that slot, returning an error instead of stale data."
      },
      {
        "b": "Common trigger.",
        "t": "The read after a swap returned old state from a lagging node until minContextSlot was set."
      },
      {
        "b": "What fixes it.",
        "t": "Pass the relevant slot as minContextSlot for reads after transactions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "minContextSlot enforces a minimum slot for the response, so a lagging node errors rather than returning old data."
        ],
        "code": {
          "lines": [
            "getAccountInfo(pubkey, { minContextSlot: txSlot, commitment: 'confirmed' })",
            "// ERR: node is behind the requested slot -> retry another node"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The read after a swap returned old state from a lagging node until minContextSlot was set.",
          "The node returned an error for minContextSlot higher than its slot and the app retried.",
          "The client used the transaction's confirmation slot as minContextSlot."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass the relevant slot as minContextSlot for reads after transactions.",
          "Retry the read when the node returns an error for being behind.",
          "Combine with confirmed commitment for consistent state."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the minContextSlot parameter do in Solana RPC?",
        "a": "Several Solana RPC methods accept minContextSlot, which makes the node refuse to answer unless its state is at least that slot, returning an error instead of stale data. This lets a client ensure a read after sending a transaction is against a bank that includes the transaction, preventing confusion when a load-balanced node is slightly behind."
      },
      {
        "q": "Which methods accept minContextSlot?",
        "a": "Many account and state reads do, including getAccountInfo and getBalance."
      },
      {
        "q": "What error does it return?",
        "a": "An error indicating the node's slot is below the requested minimum."
      },
      {
        "q": "Is it needed for all reads?",
        "a": "Only where stale data would be harmful, such as post-transaction checks."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-method-not-found-32601.html",
        "t": "JSON-RPC method not found -32601",
        "d": "The endpoint does not expose that RPC method."
      },
      {
        "h": "/qa/solana-helius-das-api-asset-not-found.html",
        "t": "Why does the Helius DAS API return “asset not found” for a Solana NFT or token?",
        "d": "The DAS getAsset call only knows digital assets in a DAS-enabled index; a wrong asset id, a fungible mint, an unindexed Token-2022 token or…"
      },
      {
        "h": "/qa/solana-helius-das-getassetsbyowner-nfts.html",
        "t": "How do I list a Solana wallet's NFTs with Helius DAS getAssetsByOwner?",
        "d": "Call getAssetsByOwner on a Helius RPC endpoint with the ownerAddress, page and limit; the Digital Asset Standard response lists every asset…"
      }
    ]
  },
  {
    "slug": "crypto-rpc-api-key-leak-frontend",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · Helius & RPC Providers",
    "question": "How do I stop leaking my RPC API key in a frontend?",
    "shortQ": "An API key included in browser JavaScript or a mobile app is visible to anyone, so frontend code should call your own backend proxy that adds the key and forwards the RPC request. Alternatively set domain allowlists and usage limits on the key, monitor for abuse, and rotate the key if it appears in a public repository or bundle.",
    "title": "Prevent RPC API Key Leaks in Frontends | AutoCat",
    "desc": "An API key included in browser JavaScript or a mobile app is visible to anyone, so frontend code should call your own backend proxy that adds the key and forwards the RPC request.",
    "keywords": "crypto rpc api key leak, api · helius & rpc providers, how do i stop leaking my rpc api key in a frontend",
    "lede": "Frontend code is public, so key secrecy requires a server-side proxy or strict key restrictions rather than a hidden client key.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An API key included in browser JavaScript or a mobile app is visible to anyone, so frontend code should call your own backend proxy that adds the key and forwards the RPC request."
      },
      {
        "b": "Most common cause.",
        "t": "The API key was found in a client bundle and abused by a third party."
      },
      {
        "b": "The fix.",
        "t": "Proxy RPC calls through your backend and keep the key server-side."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Frontend code is public, so key secrecy requires a server-side proxy or strict key restrictions rather than a hidden client key."
        ],
        "code": {
          "lines": [
            "// bad: frontend URL with api-key",
            "// better: frontend -> your /rpc proxy -> provider endpoint with server key",
            "// provider restrictions: domain allowlist, spend limits"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The API key was found in a client bundle and abused by a third party.",
          "A backend proxy kept the key server-side and rate limited per user.",
          "The key was restricted to the app's domain and usage dropped after abuse."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Proxy RPC calls through your backend and keep the key server-side.",
          "Set allowlists, rate limits and spend caps on the key.",
          "Rotate any key that has been committed to a repository or shipped in a bundle."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I stop leaking my RPC API key in a frontend?",
        "a": "An API key included in browser JavaScript or a mobile app is visible to anyone, so frontend code should call your own backend proxy that adds the key and forwards the RPC request. Alternatively set domain allowlists and usage limits on the key, monitor for abuse, and rotate the key if it appears in a public repository or bundle."
      },
      {
        "q": "Can I hide a key in frontend code?",
        "a": "No, everything shipped in a client bundle can be read by any user of the app."
      },
      {
        "q": "Are public endpoints okay for frontends?",
        "a": "They can be for light use, but they have strict rate limits and no guarantee."
      },
      {
        "q": "How do I detect key abuse?",
        "a": "Monitor usage dashboards and alerts for spikes or unknown origins."
      }
    ],
    "links": [
      {
        "h": "/errors/json-rpc-method-not-found-32601.html",
        "t": "JSON-RPC method not found -32601",
        "d": "The endpoint does not expose that RPC method."
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      }
    ]
  },
  {
    "slug": "crypto-api-jupiter-quote-params",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "What parameters does the Jupiter quote API require?",
    "shortQ": "The Jupiter quote endpoint takes the input mint, the output mint, the amount in base units and the slippage in basis points, and returns a quote with the route, the out amount and the price impact. Optional parameters let you restrict the DEXes or exclude certain pools, and the quote is the input the swap endpoint expects.",
    "title": "Jupiter Quote API Parameters | AutoCat",
    "desc": "The Jupiter quote endpoint takes the input mint, the output mint, the amount in base units and the slippage in basis points, and returns a quote with the route, the out amount and the price impact.",
    "keywords": "crypto api jupiter quote params, api · dex & market apis, what parameters does the jupiter quote api require",
    "lede": "A quote request is defined by the two mints, the amount and the slippage tolerance, plus optional pool filters that shape the route.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The Jupiter quote endpoint takes the input mint, the output mint, the amount in base units and the slippage in basis points, and returns a quote with the route, the out amount and the price impact."
      },
      {
        "b": "Why it happens.",
        "t": "The amount was passed in whole tokens and the quote came back tiny."
      },
      {
        "b": "What to do.",
        "t": "Pass the amount in the smallest unit of the input token."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "A quote request is defined by the two mints, the amount and the slippage tolerance, plus optional pool filters that shape the route."
        ],
        "code": {
          "lines": [
            "GET /swap/v1/quote?inputMint=<mintA>&outputMint=<mintB>&amount=1000000&slippageBps=50",
            "// response: outAmount, otherAmountThreshold, priceImpactPct, routePlan"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The amount was passed in whole tokens and the quote came back tiny.",
          "The slippageBps was too small and the quote was restrictive.",
          "The DEX restriction parameter excluded the best route and the out amount dropped."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass the amount in the smallest unit of the input token.",
          "Set slippageBps in basis points (50 = 0.5%).",
          "Use the quote response unmodified as the input to the swap request."
        ]
      }
    ],
    "faq": [
      {
        "q": "What parameters does the Jupiter quote API require?",
        "a": "The Jupiter quote endpoint takes the input mint, the output mint, the amount in base units and the slippage in basis points, and returns a quote with the route, the out amount and the price impact. Optional parameters let you restrict the DEXes or exclude certain pools, and the quote is the input the swap endpoint expects."
      },
      {
        "q": "What is slippageBps?",
        "a": "It is the slippage tolerance in basis points, so 50 means 0.5 percent."
      },
      {
        "q": "Does the quote guarantee a price?",
        "a": "It is an estimate valid for the state at query time; the swap can execute differently."
      },
      {
        "q": "Can I restrict which DEXes the quote uses?",
        "a": "Yes, the dexes and excludeDexes parameters restrict which DEXes the quote route may use."
      }
    ],
    "links": [
      {
        "h": "/errors/jupiter-no-route-found.html",
        "t": "Jupiter no route found",
        "d": "No route matched the token pair, amount or constraints."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10001-request-param-error.html",
        "t": "How do I debug Bybit V5 retCode 10001 request parameter error?",
        "d": "Bybit V5 retCode 10001 means one or more request parameters are missing, malformed or invalid for that endpoint. Check the required fields…"
      },
      {
        "h": "/qa/crypto-exchops-okx-51008-insufficient-balance.html",
        "t": "How do I fix OKX 51008 insufficient balance on an order?",
        "d": "OKX 51008 means the account does not have enough available balance of the needed currency to place the order. Check whether the funds sit…"
      }
    ]
  },
  {
    "slug": "crypto-api-jupiter-swap-versioned-tx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I use the Jupiter swap API with a versioned transaction?",
    "shortQ": "The Jupiter swap endpoint takes the quote response, the user's public key and a priority fee setting, and returns a base64-encoded versioned transaction that you deserialize, sign with the user's wallet and send to the RPC. Set wrapAndUnwrapSol to handle native SOL and use dynamicComputeUnitLimit to estimate compute automatically.",
    "title": "Jupiter Swap API with Versioned Transactions | AutoCat",
    "desc": "The Jupiter swap endpoint takes the quote response, the user's public key and a priority fee setting, and returns a base64-encoded versioned transaction that you deserialize, sign with the user's…",
    "keywords": "crypto api jupiter swap versioned, api · dex & market apis, how do i use the jupiter swap api with a versioned transaction",
    "lede": "The API builds and serializes the versioned transaction for you, so the client only signs and sends it.",
    "short": [
      {
        "b": "In short.",
        "t": "The Jupiter swap endpoint takes the quote response, the user's public key and a priority fee setting, and returns a base64-encoded versioned transaction that you deserialize, sign with the user's wallet and send to the RPC."
      },
      {
        "b": "Usual trigger.",
        "t": "The returned transaction was base64 and needed deserialization as a versioned transaction."
      },
      {
        "b": "How to resolve it.",
        "t": "Deserialize the returned base64 into a VersionedTransaction before signing."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The API builds and serializes the versioned transaction for you, so the client only signs and sends it."
        ],
        "code": {
          "lines": [
            "POST /swap/v1/swap { quoteResponse, userPublicKey, wrapAndUnwrapSol: true, dynamicComputeUnitLimit: true }",
            "// response: swapTransaction (base64 versioned tx)",
            "const tx = VersionedTransaction.deserialize(Buffer.from(base64, 'base64')); tx.sign([wallet]); sendRawTransaction(tx.serialize())"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The returned transaction was base64 and needed deserialization as a versioned transaction.",
          "wrapAndUnwrapSol was false and the swap with native SOL failed.",
          "The transaction was signed but the blockhash expired before it landed."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Deserialize the returned base64 into a VersionedTransaction before signing.",
          "Set wrapAndUnwrapSol true when swapping native SOL.",
          "Send quickly and resubmit with a fresh blockhash if it expires."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use the Jupiter swap API with a versioned transaction?",
        "a": "The Jupiter swap endpoint takes the quote response, the user's public key and a priority fee setting, and returns a base64-encoded versioned transaction that you deserialize, sign with the user's wallet and send to the RPC. Set wrapAndUnwrapSol to handle native SOL and use dynamicComputeUnitLimit to estimate compute automatically."
      },
      {
        "q": "Do I need to add compute budget instructions?",
        "a": "Jupiter usually includes the compute budget instructions inside the returned transaction."
      },
      {
        "q": "How do I set a priority fee?",
        "a": "Pass the prioritizationFeeLamports or set it in the request body to the swap endpoint."
      },
      {
        "q": "What is the difference between the quote and swap endpoints?",
        "a": "Quote returns a route estimate and swap returns the transaction to execute it."
      }
    ],
    "links": [
      {
        "h": "/errors/jupiter-no-route-found.html",
        "t": "Jupiter no route found",
        "d": "No route matched the token pair, amount or constraints."
      },
      {
        "h": "/qa/crypto-exchops-okx-50101-apikey-environment-mismatch.html",
        "t": "What does OKX 50101 API key does not match environment mean?",
        "d": "OKX 50101 means the API key was created in a different environment than the one you are calling: for example a demo trading key used on the…"
      },
      {
        "h": "/qa/crypto-exchops-upbit-rate-limit-group.html",
        "t": "What are Upbit's API rate limits, and why am I getting 429?",
        "d": "Upbit limits Exchange API requests per IP, with separate limits by endpoint group such as order endpoints and general queries, and returns…"
      }
    ]
  },
  {
    "slug": "crypto-api-jupiter-price-api",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I get token prices from the Jupiter price API?",
    "shortQ": "The Jupiter price API v3 returns USD prices for one or more token mints in a single call, with fields such as price and the liquidity and update timestamp per token, and it has a versioned endpoint path. It is a quick price source for Solana tokens but it is a market aggregator, so verify against the pool you trade if price precision matters.",
    "title": "Jupiter Price API Usage | AutoCat",
    "desc": "The Jupiter price API v3 returns USD prices for one or more token mints in a single call, with fields such as price and the liquidity and update timestamp per token, and it has a versioned endpoint…",
    "keywords": "crypto api jupiter price api, api · dex & market apis, how do i get token prices from the jupiter price api",
    "lede": "The price endpoint takes a comma-separated list of mints with an optional showExtraInfo parameter and returns price data per mint.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The Jupiter price API v3 returns USD prices for one or more token mints in a single call, with fields such as price and the liquidity and update timestamp per token, and it has a versioned endpoint path."
      },
      {
        "b": "Common trigger.",
        "t": "The mint list was too long and the API rejected the request."
      },
      {
        "b": "What fixes it.",
        "t": "Batch up to the API's limit of mints per request and cache the results."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The price endpoint takes a comma-separated list of mints with an optional showExtraInfo parameter and returns price data per mint."
        ],
        "code": {
          "lines": [
            "GET /price/v3?ids=<mint1>,<mint2>",
            "// response: { mint: { usdPrice, decimals, blockId, liquidity } }",
            "// v2 included extra info via showExtraInfo=true"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The mint list was too long and the API rejected the request.",
          "The price data had a blockId and the script used it to judge freshness.",
          "The price differed from the user's DEX quote because of price impact."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Batch up to the API's limit of mints per request and cache the results.",
          "Use the blockId or timestamp to judge how fresh a price is.",
          "Use the actual swap quote for execution price rather than the price API."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get token prices from the Jupiter price API?",
        "a": "The Jupiter price API v3 returns USD prices for one or more token mints in a single call, with fields such as price and the liquidity and update timestamp per token, and it has a versioned endpoint path. It is a quick price source for Solana tokens but it is a market aggregator, so verify against the pool you trade if price precision matters."
      },
      {
        "q": "Does it need an API key?",
        "a": "The public endpoint has rate limits; higher limits use an API key."
      },
      {
        "q": "Is the price in USD?",
        "a": "Yes, the price field is in USD for tokens with enough indexed liquidity."
      },
      {
        "q": "Which tokens are supported?",
        "a": "Listed Solana tokens with sufficient liquidity on indexed DEXes."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/crypto-exchops-binance-1103-unknown-param.html",
        "t": "Why does Binance reject a request with -1103 unknown parameter?",
        "d": "Binance -1103 UNKNOWN_PARAM means your request included a parameter that the endpoint does not recognize. Common causes are using a…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-10006-10018-rate-limit.html",
        "t": "What is the difference between Bybit rate limit codes 10006 and 10018?",
        "d": "Bybit 10006 is an IP-based rate limit: too many visits from your IP address in the interval. Bybit 10018 is an account or UID-based rate…"
      }
    ]
  },
  {
    "slug": "crypto-api-jupiter-token-search",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I search Solana tokens with the Jupiter token API?",
    "shortQ": "Jupiter's token API lets you search and list tokens by symbol, name or mint, returning metadata such as decimals, logo, tags and whether the token is verified. You can use it to resolve a user's symbol input to a mint address, then validate the mint and its tags before building a swap, since tokens with the same symbol exist.",
    "title": "Jupiter Token API Search | AutoCat",
    "desc": "Jupiter's token API lets you search and list tokens by symbol, name or mint, returning metadata such as decimals, logo, tags and whether the token is verified.",
    "keywords": "crypto api jupiter token search, api · dex & market apis, how do i search solana tokens with the jupiter token api",
    "lede": "The token API resolves a search query or mint to token metadata, which you can filter by tags and verification status.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Jupiter's token API lets you search and list tokens by symbol, name or mint, returning metadata such as decimals, logo, tags and whether the token is verified."
      },
      {
        "b": "Most common cause.",
        "t": "Two tokens shared the symbol and the search returned both, so the mint had to be chosen carefully."
      },
      {
        "b": "The fix.",
        "t": "Resolve a symbol search to choices and let the user pick a mint."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The token API resolves a search query or mint to token metadata, which you can filter by tags and verification status."
        ],
        "code": {
          "lines": [
            "GET /tokens/v2/search?query=bonk",
            "GET /tokens/v2/tag?query=verified (filter by tag)",
            "// response: [{ id: mint, symbol, name, decimals, tags, isVerified }]"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Two tokens shared the symbol and the search returned both, so the mint had to be chosen carefully.",
          "The user pasted a mint address and the search endpoint resolved it directly.",
          "The token had no verified tag and the app warned the user."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Resolve a symbol search to choices and let the user pick a mint.",
          "Check isVerified and tags before offering a token for a swap.",
          "Use the mint address, not the symbol, to build the swap."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I search Solana tokens with the Jupiter token API?",
        "a": "Jupiter's token API lets you search and list tokens by symbol, name or mint, returning metadata such as decimals, logo, tags and whether the token is verified. You can use it to resolve a user's symbol input to a mint address, then validate the mint and its tags before building a swap, since tokens with the same symbol exist."
      },
      {
        "q": "Are unverified tokens listed?",
        "a": "Yes, search can include unverified tokens, so filter by tags or isVerified."
      },
      {
        "q": "Can I get tokens by tag?",
        "a": "Yes, the tag endpoint lists tokens matching a tag such as verified."
      },
      {
        "q": "Is the logo field reliable?",
        "a": "It is metadata from the API and can be mirrored from other sources."
      }
    ],
    "links": [
      {
        "h": "/glossary/dex-aggregator.html",
        "t": "DEX aggregator",
        "d": "How a router splits an order across pools."
      },
      {
        "h": "/qa/crypto-exchops-coinbase-commerce-webhook-confirm.html",
        "t": "How do I confirm a Coinbase Commerce payment from its webhook?",
        "d": "Coinbase Commerce sends webhook events for charge status changes such as charge:pending, charge:confirmed, charge:failed and…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-10001-request-param-error.html",
        "t": "How do I debug Bybit V5 retCode 10001 request parameter error?",
        "d": "Bybit V5 retCode 10001 means one or more request parameters are missing, malformed or invalid for that endpoint. Check the required fields…"
      }
    ]
  },
  {
    "slug": "crypto-api-jupiter-api-key-plan",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "Does the Jupiter API require an API key?",
    "shortQ": "Jupiter's swap and quote APIs have a public tier with rate limits, and it introduced API key tiers for higher throughput and paid plans for bots and trading services. If you send at high frequency you will hit the public rate limits and need a key or a paid plan, so check the current limits in the documentation and set the key in the request header.",
    "title": "Jupiter API Key and Access Plans | AutoCat",
    "desc": "Jupiter's swap and quote APIs have a public tier with rate limits, and it introduced API key tiers for higher throughput and paid plans for bots and trading services.",
    "keywords": "crypto api jupiter api key, api · dex & market apis, does the jupiter api require an api key",
    "lede": "The API is open at low usage and requires a key for higher limits, with the key sent in a request header.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Jupiter's swap and quote APIs have a public tier with rate limits, and it introduced API key tiers for higher throughput and paid plans for bots and trading services."
      },
      {
        "b": "Why it happens.",
        "t": "The bot got rate limited on the public endpoint and needed a key plan."
      },
      {
        "b": "What to do.",
        "t": "Check the current rate limits and key requirements in the docs."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The API is open at low usage and requires a key for higher limits, with the key sent in a request header."
        ],
        "code": {
          "lines": [
            "// header",
            "x-api-key: <key>",
            "// public tier: low rate; key tiers: higher limits"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot got rate limited on the public endpoint and needed a key plan.",
          "The key was sent in the query string instead of the header and was not recognized.",
          "The team tested on the public tier and sized the production plan from the needed request rate."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the current rate limits and key requirements in the docs.",
          "Send the key in the expected header and keep it server-side.",
          "Monitor for 429 responses and upgrade the plan as volume grows."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the Jupiter API require an API key?",
        "a": "Jupiter's swap and quote APIs have a public tier with rate limits, and it introduced API key tiers for higher throughput and paid plans for bots and trading services. If you send at high frequency you will hit the public rate limits and need a key or a paid plan, so check the current limits in the documentation and set the key in the request header."
      },
      {
        "q": "Is the public API free?",
        "a": "The public tier is free with rate limits, and paid plans offer higher limits."
      },
      {
        "q": "Does the price API need a key?",
        "a": "The public price endpoint is limited; higher usage requires a key."
      },
      {
        "q": "What happens if I exceed the limit?",
        "a": "The API returns 429 and the client should back off before trying again."
      }
    ],
    "links": [
      {
        "h": "/errors/jupiter-no-route-found.html",
        "t": "Jupiter no route found",
        "d": "No route matched the token pair, amount or constraints."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110001-order-not-exist.html",
        "t": "Why does Bybit say 110001 order does not exist?",
        "d": "Bybit 110001 means the order could not be found or was too late to modify or cancel: it already filled, was canceled, expired or was never…"
      },
      {
        "h": "/qa/crypto-exchops-okx-51020-min-order-size.html",
        "t": "What does OKX 51020 order amount below minimum mean?",
        "d": "OKX 51020 means your order size is below the instrument's minimum or does not follow its lot size or precision rules. Fetch the instrument…"
      }
    ]
  },
  {
    "slug": "crypto-api-raydium-pools-api",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I list Raydium pools with the API?",
    "shortQ": "Raydium's API serves pool lists with pool ids, mints, liquidity, fee and volume data, and you can query all pools or filter to specific pool types or mints depending on the endpoint version. Use the pool id from the API rather than guessing from a token symbol, and check the pool's age and liquidity before trading or providing liquidity.",
    "title": "Listing Raydium Pools via API | AutoCat",
    "desc": "Raydium's API serves pool lists with pool ids, mints, liquidity, fee and volume data, and you can query all pools or filter to specific pool types or mints depending on the endpoint version.",
    "keywords": "crypto api raydium pools api, api · dex & market apis, how do i list raydium pools with the api",
    "lede": "The Raydium API exposes its pools as structured JSON with the pool id and market metrics used by the UI and bots.",
    "short": [
      {
        "b": "In short.",
        "t": "Raydium's API serves pool lists with pool ids, mints, liquidity, fee and volume data, and you can query all pools or filter to specific pool types or mints depending on the endpoint version."
      },
      {
        "b": "Usual trigger.",
        "t": "The user selected a pool by symbol and ended up in a thin pool."
      },
      {
        "b": "How to resolve it.",
        "t": "Query pools by mint to find the pairs and compare their liquidity."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The Raydium API exposes its pools as structured JSON with the pool id and market metrics used by the UI and bots."
        ],
        "code": {
          "lines": [
            "GET /pools - pool ids, mints, liquidity, fee, volume",
            "GET /pools/info/mint?mint1=<mint>&poolType=all",
            "// use pool id for the swap and liquidity calls"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user selected a pool by symbol and ended up in a thin pool.",
          "The API returned pool types such as AMM and CLMM with different parameters.",
          "The pool list was cached and the new pool was not in the response."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Query pools by mint to find the pairs and compare their liquidity.",
          "Use the pool id for program calls and the API data for metrics.",
          "Check pool type and fee tier before choosing where to trade or add liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I list Raydium pools with the API?",
        "a": "Raydium's API serves pool lists with pool ids, mints, liquidity, fee and volume data, and you can query all pools or filter to specific pool types or mints depending on the endpoint version. Use the pool id from the API rather than guessing from a token symbol, and check the pool's age and liquidity before trading or providing liquidity."
      },
      {
        "q": "What pool types are there?",
        "a": "Raydium has AMM, CPMM and CLMM pools with different mechanics and parameters."
      },
      {
        "q": "Is the pool list real-time?",
        "a": "It updates periodically, so pools created very recently may not appear immediately."
      },
      {
        "q": "Does the API include volume?",
        "a": "The pool list includes volume and fee data for filtering and analysis."
      }
    ],
    "links": [
      {
        "h": "/errors/jupiter-no-route-found.html",
        "t": "Jupiter no route found",
        "d": "No route matched the token pair, amount or constraints."
      },
      {
        "h": "/qa/crypto-exchops-bybit-card-available-balance-funding.html",
        "t": "Why does my Bybit card show less available balance than my account?",
        "d": "Bybit Card spends from your Funding Account (or the card's designated source balance), not from your Unified Trading Account or trading…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-110020-110025-110045-limits.html",
        "t": "What do Bybit 110020, 110025 and 110045 mean?",
        "d": "These Bybit V5 retCodes cover three different state changes: 110020 concerns an order that cannot be acted on in its current state, such as…"
      }
    ]
  },
  {
    "slug": "crypto-api-birdeye-multi-price",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I get multiple token prices from the Birdeye API?",
    "shortQ": "Birdeye's price endpoints include a multi_price endpoint that accepts several token addresses and returns the price data for each in one call, which saves requests compared with one call per token. You pass the addresses as comma-separated values and the chain in the request path, and the API key goes in the X-API-KEY header.",
    "title": "Birdeye Multi-Token Price API | AutoCat",
    "desc": "Birdeye's price endpoints include a multi_price endpoint that accepts several token addresses and returns the price data for each in one call, which saves requests compared with one call per token.",
    "keywords": "crypto api birdeye multi price, api · dex & market apis, how do i get multiple token prices from the birdeye api",
    "lede": "The multi_price endpoint batches several token addresses into one price request for efficiency.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Birdeye's price endpoints include a multi_price endpoint that accepts several token addresses and returns the price data for each in one call, which saves requests compared with one call per token."
      },
      {
        "b": "Common trigger.",
        "t": "The token list was longer than the endpoint allows and the request failed."
      },
      {
        "b": "What fixes it.",
        "t": "Batch addresses up to the endpoint's limit and cache the results."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The multi_price endpoint batches several token addresses into one price request for efficiency."
        ],
        "code": {
          "lines": [
            "GET /defi/multi_price?list_address=<addr1>,<addr2>",
            "header: X-API-KEY: <key>",
            "// chain via endpoint path; response maps address -> price data"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token list was longer than the endpoint allows and the request failed.",
          "The response keys were the addresses and the script matched them case-sensitively.",
          "The chain was wrong and the request returned empty price data."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Batch addresses up to the endpoint's limit and cache the results.",
          "Match the response keys against the addresses you sent.",
          "Use the chain-specific endpoint path for the token's chain."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get multiple token prices from the Birdeye API?",
        "a": "Birdeye's price endpoints include a multi_price endpoint that accepts several token addresses and returns the price data for each in one call, which saves requests compared with one call per token. You pass the addresses as comma-separated values and the chain in the request path, and the API key goes in the X-API-KEY header."
      },
      {
        "q": "Is there a free tier?",
        "a": "Birdeye has limited free access and paid plans with higher rate limits."
      },
      {
        "q": "What price fields are returned?",
        "a": "Each entry has value, updateUnixTime and the liquidity if available."
      },
      {
        "q": "Does it include liquidity?",
        "a": "Price endpoints can include liquidity fields depending on the endpoint."
      }
    ],
    "links": [
      {
        "h": "/glossary/dex-aggregator.html",
        "t": "DEX aggregator",
        "d": "How a router splits an order across pools."
      },
      {
        "h": "/qa/crypto-exchops-okx-51400-cancel-failed-not-exist.html",
        "t": "Why does OKX cancel return 51400 order already filled or not found?",
        "d": "OKX 51400 means the cancel request could not find an open order with that instId and ordId or clOrdId: it already filled, was canceled…"
      },
      {
        "h": "/qa/crypto-exchops-bithumb-api-jwt-v2-migrate.html",
        "t": "How do I migrate to Bithumb's new API v2 authentication?",
        "d": "Bithumb's newer API moves to JWT-based authentication and updated endpoint paths, replacing the legacy API key plus signature headers.…"
      }
    ]
  },
  {
    "slug": "crypto-api-coingecko-onchain-token-price",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I use CoinGecko's onchain API for DEX token prices?",
    "shortQ": "CoinGecko's onchain API covers tokens traded on DEXes across chains, with endpoints for a token's price, pools, trades and OHLCV keyed by the network and token address and authorized with the onchain demo or pro key header. It is useful for tokens not listed on centralized exchanges, and the data is aggregated from DEX pools.",
    "title": "CoinGecko Onchain API for DEX Prices | AutoCat",
    "desc": "CoinGecko's onchain API covers tokens traded on DEXes across chains, with endpoints for a token's price, pools, trades and OHLCV keyed by the network and token address and authorized with the onchain…",
    "keywords": "crypto api coingecko onchain token, api · dex & market apis, how do i use coingecko's onchain api for dex token prices",
    "lede": "The onchain API is a separate product from the main coin price API and is keyed by network and token address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "CoinGecko's onchain API covers tokens traded on DEXes across chains, with endpoints for a token's price, pools, trades and OHLCV keyed by the network and token address and authorized with the onchain demo or pro key header."
      },
      {
        "b": "Most common cause.",
        "t": "The request used the main coingecko coin id instead of the network and token address."
      },
      {
        "b": "The fix.",
        "t": "Use the network id such as eth or solana and the token address in the path."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The onchain API is a separate product from the main coin price API and is keyed by network and token address."
        ],
        "code": {
          "lines": [
            "GET /onchain/networks/{network}/tokens/{address}",
            "header: x-cg-demo-api-key or x-cg-pro-api-key",
            "// endpoints: token info, pools, trades, ohlcv"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The request used the main coingecko coin id instead of the network and token address.",
          "The header key name was wrong and the response was unauthorized.",
          "The token was too new and the onchain API had no data yet."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the network id such as eth or solana and the token address in the path.",
          "Send the key in the product-specific header.",
          "Fall back to a DEX API for tokens with no data yet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use CoinGecko's onchain API for DEX token prices?",
        "a": "CoinGecko's onchain API covers tokens traded on DEXes across chains, with endpoints for a token's price, pools, trades and OHLCV keyed by the network and token address and authorized with the onchain demo or pro key header. It is useful for tokens not listed on centralized exchanges, and the data is aggregated from DEX pools."
      },
      {
        "q": "Is the onchain API separate from the main API?",
        "a": "Yes, the onchain API has its own endpoints, plans and key headers separate from the main API."
      },
      {
        "q": "Does it include pool data?",
        "a": "Yes, there are pool and trade endpoints for the token on each network."
      },
      {
        "q": "How fresh is the data?",
        "a": "It updates as DEX trades are indexed, usually within minutes."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/solana-jupiter-price-api-showextrainfo.html",
        "t": "What does showExtraInfo add to the Jupiter Price API v3?",
        "d": "Jupiter's Price API v3 returns a USD price per mint; with showExtraInfo=true it adds extra context such as the price timestamp, confidence…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-10002-time-window.html",
        "t": "Why does Bybit return 10002 request time exceeds recvWindow?",
        "d": "Bybit 10002 means the request timestamp is outside the server's accepted time window: your timestamp is too far from Bybit server time for…"
      }
    ]
  },
  {
    "slug": "crypto-api-coingecko-simple-price",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I get simple prices from the CoinGecko API?",
    "shortQ": "The simple price endpoint takes one or more coin ids, the target currencies and optional flags such as include_market_cap or include_24hr_change, and returns the current price in the chosen currencies. It is the lightest price endpoint, and you should request by coin id rather than ticker symbol to avoid ambiguity.",
    "title": "CoinGecko Simple Price Endpoint | AutoCat",
    "desc": "The simple price endpoint takes one or more coin ids, the target currencies and optional flags such as include_market_cap or include_24hr_change, and returns the current price in the chosen…",
    "keywords": "crypto api coingecko simple price, api · dex & market apis, how do i get simple prices from the coingecko api",
    "lede": "The simple/price endpoint is the most direct way to get a coin's current price in a chosen currency.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The simple price endpoint takes one or more coin ids, the target currencies and optional flags such as include_market_cap or include_24hr_change, and returns the current price in the chosen currencies."
      },
      {
        "b": "Why it happens.",
        "t": "The request used the symbol btc and returned an error instead of a price."
      },
      {
        "b": "What to do.",
        "t": "Use coin ids from the coins/list endpoint, not ticker symbols."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The simple/price endpoint is the most direct way to get a coin's current price in a chosen currency."
        ],
        "code": {
          "lines": [
            "GET /api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true",
            "// response: { bitcoin: { usd: 90000, usd_24h_change: 1.2 } }"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The request used the symbol btc and returned an error instead of a price.",
          "The response had the extra market cap fields the request enabled.",
          "The rate limit was hit when polling every second."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use coin ids from the coins/list endpoint, not ticker symbols.",
          "Enable extra fields only when needed to keep responses small.",
          "Cache the price for the interval you actually need."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get simple prices from the CoinGecko API?",
        "a": "The simple price endpoint takes one or more coin ids, the target currencies and optional flags such as include_market_cap or include_24hr_change, and returns the current price in the chosen currencies. It is the lightest price endpoint, and you should request by coin id rather than ticker symbol to avoid ambiguity."
      },
      {
        "q": "What are coin ids?",
        "a": "They are CoinGecko's internal names such as bitcoin or ethereum."
      },
      {
        "q": "Can I request multiple currencies?",
        "a": "Yes, pass a comma-separated list in the vs_currencies parameter for multiple currencies."
      },
      {
        "q": "Is there a change percentage field?",
        "a": "Yes, setting include_24hr_change returns the 24-hour percentage change field."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/crypto-exchops-solana-pay-transfer-request-url.html",
        "t": "What is in a Solana Pay transfer request URL?",
        "d": "A Solana Pay transfer request is a URL like solana:RECIPIENT?amount=...&spl-token=...&reference=...&label=...&message=...&memo=... The…"
      },
      {
        "h": "/qa/crypto-exchops-okx-50102-timestamp-expired.html",
        "t": "How do I fix OKX error 50102 timestamp request expired?",
        "d": "OKX 50102 means the OK-ACCESS-TIMESTAMP header is too far from OKX server time, typically more than 30 seconds off. The timestamp must be…"
      }
    ]
  },
  {
    "slug": "crypto-api-coingecko-429-rate-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I handle CoinGecko 429 rate limit errors?",
    "shortQ": "CoinGecko returns 429 when you exceed the per-minute request limit for your plan, and continued requests during the block can extend it, so on a 429 back off exponentially and honor any retry-after header. Cache responses, batch ids into fewer calls and upgrade the plan for a higher rate instead of retrying rapidly.",
    "title": "Handling CoinGecko 429 Rate Limits | AutoCat",
    "desc": "CoinGecko returns 429 when you exceed the per-minute request limit for your plan, and continued requests during the block can extend it, so on a 429 back off exponentially and honor any retry-after…",
    "keywords": "crypto api coingecko 429 rate, api · dex & market apis, how do i handle coingecko 429 rate limit errors",
    "lede": "The public API is rate limited per minute, and 429 means you should slow down or upgrade rather than keep firing requests.",
    "short": [
      {
        "b": "In short.",
        "t": "CoinGecko returns 429 when you exceed the per-minute request limit for your plan, and continued requests during the block can extend it, so on a 429 back off exponentially and honor any retry-after header."
      },
      {
        "b": "Usual trigger.",
        "t": "The bot polled prices for dozens of coins per second and was blocked with 429."
      },
      {
        "b": "How to resolve it.",
        "t": "Back off exponentially on 429 and read the retry-after header."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The public API is rate limited per minute, and 429 means you should slow down or upgrade rather than keep firing requests."
        ],
        "code": {
          "lines": [
            "429 -> wait >= retry-after; exponential backoff",
            "cache price responses per interval",
            "/coins/markets instead of many /simple/price calls"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot polled prices for dozens of coins per second and was blocked with 429.",
          "The script honored retry-after and recovered after the window.",
          "Switching to batched endpoints reduced the request count by an order of magnitude."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Back off exponentially on 429 and read the retry-after header.",
          "Batch ids into one call and cache responses.",
          "Upgrade to a paid plan with higher limits for production traffic."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I handle CoinGecko 429 rate limit errors?",
        "a": "CoinGecko returns 429 when you exceed the per-minute request limit for your plan, and continued requests during the block can extend it, so on a 429 back off exponentially and honor any retry-after header. Cache responses, batch ids into fewer calls and upgrade the plan for a higher rate instead of retrying rapidly."
      },
      {
        "q": "What is the free rate limit?",
        "a": "The demo plan has a fixed per-minute limit listed in the docs."
      },
      {
        "q": "Does the limit apply per IP or per key?",
        "a": "The rate limit applies per API key for the demo and pro plans on the platform."
      },
      {
        "q": "Should I retry immediately?",
        "a": "No, rapid retries during a block can keep you rate limited longer."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110007-110012-insufficient-balance.html",
        "t": "What is the difference between Bybit 110007, 110012 and 170131?",
        "d": "These are Bybit balance-related retCodes raised in different trading contexts rather than one generic error: 110007 for insufficient…"
      },
      {
        "h": "/qa/crypto-exchops-okx-51020-min-order-size.html",
        "t": "What does OKX 51020 order amount below minimum mean?",
        "d": "OKX 51020 means your order size is below the instrument's minimum or does not follow its lot size or precision rules. Fetch the instrument…"
      }
    ]
  },
  {
    "slug": "crypto-api-coinmarketcap-quotes-latest",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I get quotes from the CoinMarketCap API?",
    "shortQ": "CoinMarketCap's quotes latest endpoint takes a symbol or id of one or more assets and a convert currency and returns the price and market data, with the API key in the X-CMC_PRO_API_KEY header. Use the numeric ids for accuracy because ticker symbols can collide, and respect the monthly credit limit on your plan.",
    "title": "CoinMarketCap Quotes Latest API | AutoCat",
    "desc": "CoinMarketCap's quotes latest endpoint takes a symbol or id of one or more assets and a convert currency and returns the price and market data, with the API key in the X-CMC_PRO_API_KEY header.",
    "keywords": "crypto api coinmarketcap quotes latest, api · dex & market apis, how do i get quotes from the coinmarketcap api",
    "lede": "The CMC quotes endpoint returns current price and market data for assets by id or symbol, with a plan-based credit cost.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "CoinMarketCap's quotes latest endpoint takes a symbol or id of one or more assets and a convert currency and returns the price and market data, with the API key in the X-CMC_PRO_API_KEY header."
      },
      {
        "b": "Common trigger.",
        "t": "Two tokens shared the symbol and the response returned one of them by id order."
      },
      {
        "b": "What fixes it.",
        "t": "Use numeric ids for tokens with ambiguous symbols."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The CMC quotes endpoint returns current price and market data for assets by id or symbol, with a plan-based credit cost."
        ],
        "code": {
          "lines": [
            "GET /v1/cryptocurrency/quotes/latest?symbol=BTC,ETH&convert=USD",
            "header: X-CMC_PRO_API_KEY: <key>",
            "// use id= for unambiguous tokens"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Two tokens shared the symbol and the response returned one of them by id order.",
          "The monthly credit limit was exhausted and the API returned an error.",
          "The key was passed as a query parameter and it was rejected."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use numeric ids for tokens with ambiguous symbols.",
          "Send the API key in the X-CMC_PRO_API_KEY header.",
          "Track credit usage and cache quotes to stay within the plan."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get quotes from the CoinMarketCap API?",
        "a": "CoinMarketCap's quotes latest endpoint takes a symbol or id of one or more assets and a convert currency and returns the price and market data, with the API key in the X-CMC_PRO_API_KEY header. Use the numeric ids for accuracy because ticker symbols can collide, and respect the monthly credit limit on your plan."
      },
      {
        "q": "How are credits counted?",
        "a": "Each call has a credit cost based on the endpoint and number of assets requested."
      },
      {
        "q": "Does it support multiple convert currencies?",
        "a": "Yes, pass a comma-separated list in convert for multiple quote currencies."
      },
      {
        "q": "Can I get historical quotes?",
        "a": "Yes, the historical quotes endpoint is available on paid plans with date-range limits."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/crypto-listing-cex-api-market-data.html",
        "t": "How do exchanges add my token to their market data API?",
        "d": "Once trading starts, the exchange publishes the new market through its symbols or instruments API with the pair name, the tick size, the…"
      },
      {
        "h": "/qa/solana-jupiter-swap-api-slippage-vs-priority.html",
        "t": "Are slippage and priority fee separate settings in the Jupiter swap API?",
        "d": "Yes: slippage (slippageBps) bounds the worst acceptable output amount in the swap instruction; priority fee (computeUnitPriceMicroLamports…"
      }
    ]
  },
  {
    "slug": "crypto-api-binance-klines",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I fetch candlestick klines from the Binance API?",
    "shortQ": "Binance's klines endpoint takes the symbol, the interval such as 1m or 1h, and optional startTime, endTime and limit, returning arrays of open time, open, high, low, close, volume and related fields. The maximum limit per request is 1000 for spot, so backfill by moving the end time backwards with each call.",
    "title": "Binance API: Fetching Klines | AutoCat",
    "desc": "Binance's klines endpoint takes the symbol, the interval such as 1m or 1h, and optional startTime, endTime and limit, returning arrays of open time, open, high, low, close, volume and related fields.",
    "keywords": "crypto api binance klines, api · dex & market apis, how do i fetch candlestick klines from the binance api",
    "lede": "Klines return candles as arrays per interval with a 1000-candle cap per request, so history requires pagination.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Binance's klines endpoint takes the symbol, the interval such as 1m or 1h, and optional startTime, endTime and limit, returning arrays of open time, open, high, low, close, volume and related fields."
      },
      {
        "b": "Most common cause.",
        "t": "The request asked for 5000 candles and got only the latest 1000."
      },
      {
        "b": "The fix.",
        "t": "Request at most 1000 candles per call and paginate by endTime."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Klines return candles as arrays per interval with a 1000-candle cap per request, so history requires pagination."
        ],
        "code": {
          "lines": [
            "GET /api/v3/klines?symbol=BTCUSDT&interval=1h&limit=1000",
            "GET /api/v3/klines?symbol=BTCUSDT&interval=1h&endTime=1700000000000&limit=1000",
            "// response: [[openTime, open, high, low, close, volume, closeTime, ...]]"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The request asked for 5000 candles and got only the latest 1000.",
          "The backfill loop reused the same endTime and returned duplicates.",
          "The interval string was not supported and the endpoint returned an error."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Request at most 1000 candles per call and paginate by endTime.",
          "Use the timestamp in milliseconds and the supported interval strings.",
          "Store candles by open time to deduplicate across pages."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I fetch candlestick klines from the Binance API?",
        "a": "Binance's klines endpoint takes the symbol, the interval such as 1m or 1h, and optional startTime, endTime and limit, returning arrays of open time, open, high, low, close, volume and related fields. The maximum limit per request is 1000 for spot, so backfill by moving the end time backwards with each call."
      },
      {
        "q": "What is the max limit?",
        "a": "The maximum is 1,000 candles per request on the Binance spot API endpoint."
      },
      {
        "q": "Is the data weight costly?",
        "a": "Klines have a weight based on the limit, so plan your request rate."
      },
      {
        "q": "What are the last array fields?",
        "a": "Quote volume, number of trades, taker buy base and quote volume, and ignore."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/crypto-exchops-solana-pay-transfer-request-url.html",
        "t": "What is in a Solana Pay transfer request URL?",
        "d": "A Solana Pay transfer request is a URL like solana:RECIPIENT?amount=...&spl-token=...&reference=...&label=...&message=...&memo=... The…"
      },
      {
        "h": "/qa/crypto-exchops-crypto-card-settlement-purchase.html",
        "t": "How does a crypto debit card settle a purchase against my balance?",
        "d": "At checkout the card network authorizes the fiat purchase amount, and the card issuer places a hold for that amount in your card account.…"
      }
    ]
  },
  {
    "slug": "crypto-api-binance-websocket-ticker",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I use Binance's websocket ticker stream?",
    "shortQ": "Binance's websocket streams provide real-time updates such as individual symbol tickers, mini tickers for all symbols and kline streams, with the stream name in the connection URL and messages as JSON events. Connections are dropped after 24 hours and need reconnect logic, and you should subscribe to specific symbols rather than all-market streams unless you need everything.",
    "title": "Binance Websocket Ticker Stream | AutoCat",
    "desc": "Binance's websocket streams provide real-time updates such as individual symbol tickers, mini tickers for all symbols and kline streams, with the stream name in the connection URL and messages as…",
    "keywords": "crypto api binance websocket ticker, api · dex & market apis, how do i use binance's websocket ticker stream",
    "lede": "Streams push real-time market events over a websocket, so the client subscribes to the stream names it needs and reconnects on drop.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Binance's websocket streams provide real-time updates such as individual symbol tickers, mini tickers for all symbols and kline streams, with the stream name in the connection URL and messages as JSON events."
      },
      {
        "b": "Why it happens.",
        "t": "The websocket disconnected after a day and the bot did not reconnect."
      },
      {
        "b": "What to do.",
        "t": "Subscribe to only the symbols and streams you need."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Streams push real-time market events over a websocket, so the client subscribes to the stream names it needs and reconnects on drop."
        ],
        "code": {
          "lines": [
            "ws: /ws/<symbol>@ticker",
            "ws: /ws/<symbol>@kline_1m",
            "// combined: /stream?streams=btcusdt@ticker/ethusdt@ticker"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The websocket disconnected after a day and the bot did not reconnect.",
          "The stream name was wrong and no messages arrived.",
          "Using the all-market mini ticker was too heavy and the client fell behind."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Subscribe to only the symbols and streams you need.",
          "Implement reconnect with backoff and resubscribe after disconnects.",
          "Handle the 24-hour connection limit by rotating connections."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use Binance's websocket ticker stream?",
        "a": "Binance's websocket streams provide real-time updates such as individual symbol tickers, mini tickers for all symbols and kline streams, with the stream name in the connection URL and messages as JSON events. Connections are dropped after 24 hours and need reconnect logic, and you should subscribe to specific symbols rather than all-market streams unless you need everything."
      },
      {
        "q": "What is the 24-hour limit?",
        "a": "Binance closes websocket connections after 24 hours and expects a reconnect."
      },
      {
        "q": "Can I combine several streams?",
        "a": "Yes, the combined stream endpoint accepts several stream names."
      },
      {
        "q": "Does the stream include trades?",
        "a": "Yes, there are trade, aggTrade, kline and ticker stream types."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/crypto-exchops-crypto-card-payment-declined-merchant.html",
        "t": "Why is my crypto card payment declined at some merchants?",
        "d": "Crypto cards are issued through banking partners, and declines usually come from the card program rather than your crypto wallet:…"
      },
      {
        "h": "/qa/crypto-exchops-binance-1121-invalid-symbol.html",
        "t": "Why does Binance return -1121 invalid symbol for a pair I can see?",
        "d": "The symbol is not valid on the endpoint or market you called. Spot, USD-M futures and COIN-M futures use different symbol formats: spot…"
      }
    ]
  },
  {
    "slug": "crypto-api-binance-filter-min-notional",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "Why does the Binance API reject my order with a filter error?",
    "shortQ": "Binance enforces symbol filters such as MIN_NOTIONAL, LOT_SIZE step and tick size on every order, so an order below the minimum notional value or with a price or quantity that does not match the step size is rejected with a filter error. Read the symbol's filters from the exchangeInfo endpoint and round the price and quantity to the allowed steps before sending.",
    "title": "Binance API Order Filter Errors | AutoCat",
    "desc": "Binance enforces symbol filters such as MIN_NOTIONAL, LOT_SIZE step and tick size on every order, so an order below the minimum notional value or with a price or quantity that does not match the step…",
    "keywords": "crypto api binance filter min, api · dex & market apis, why does the binance api reject my order with a filter error",
    "lede": "Filters define the minimum order value and the allowed price and quantity increments, and orders outside them are rejected.",
    "short": [
      {
        "b": "In short.",
        "t": "Binance enforces symbol filters such as MIN_NOTIONAL, LOT_SIZE step and tick size on every order, so an order below the minimum notional value or with a price or quantity that does not match the step size is rejected with a filter error."
      },
      {
        "b": "Usual trigger.",
        "t": "The order value was below the minimum notional and the API returned a filter failure."
      },
      {
        "b": "How to resolve it.",
        "t": "Fetch exchangeInfo and apply LOT_SIZE, PRICE_FILTER and MIN_NOTIONAL rules."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Filters define the minimum order value and the allowed price and quantity increments, and orders outside them are rejected."
        ],
        "code": {
          "lines": [
            "get /api/v3/exchangeInfo?symbol=BTCUSDT -> filters[]",
            "MIN_NOTIONAL: minNotional",
            "LOT_SIZE: stepSize, minQty, maxQty",
            "PRICE_FILTER: tickSize"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The order value was below the minimum notional and the API returned a filter failure.",
          "The quantity did not match the step size and the order was rejected.",
          "The price had too many decimals for the tick size."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Fetch exchangeInfo and apply LOT_SIZE, PRICE_FILTER and MIN_NOTIONAL rules.",
          "Round the quantity and price down or to the nearest valid step.",
          "Check the error code and message for which filter failed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the Binance API reject my order with a filter error?",
        "a": "Binance enforces symbol filters such as MIN_NOTIONAL, LOT_SIZE step and tick size on every order, so an order below the minimum notional value or with a price or quantity that does not match the step size is rejected with a filter error. Read the symbol's filters from the exchangeInfo endpoint and round the price and quantity to the allowed steps before sending."
      },
      {
        "q": "What is MIN_NOTIONAL?",
        "a": "It is the minimum order value in the quote asset that the symbol allows."
      },
      {
        "q": "What is a step size?",
        "a": "It is the increment by which the quantity or price must change to be valid."
      },
      {
        "q": "Does this apply to market orders?",
        "a": "Yes, market orders also have minimum notional and quantity rules."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/crypto-exchops-bithumb-api-jwt-v2-migrate.html",
        "t": "How do I migrate to Bithumb's new API v2 authentication?",
        "d": "Bithumb's newer API moves to JWT-based authentication and updated endpoint paths, replacing the legacy API key plus signature headers.…"
      },
      {
        "h": "/qa/crypto-exchops-binance-1013-filter-failure.html",
        "t": "What does Binance error -1013 INVALID_MESSAGE or a filter failure mean?",
        "d": "Binance -1013 with a filter failure message means your price, quantity or notional value violates the symbol's exchange filters. The…"
      }
    ]
  },
  {
    "slug": "crypto-api-binance-weight-rate-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do Binance API weight and rate limits work?",
    "shortQ": "Binance assigns each endpoint a request weight and tracks the total weight per minute per IP against a limit, returning 429 with a Retry-After and possibly a 418 ban if requests continue. Headers such as X-MBX-USED-WEIGHT-1M show current usage, so rate-limit your client, spread requests and stop sending when you hit 429.",
    "title": "Binance API Weight and Rate Limits | AutoCat",
    "desc": "Binance assigns each endpoint a request weight and tracks the total weight per minute per IP against a limit, returning 429 with a Retry-After and possibly a 418 ban if requests continue.",
    "keywords": "crypto api binance weight rate, api · dex & market apis, how do binance api weight and rate limits work",
    "lede": "Limits are weight-based per minute per IP, and one heavy endpoint can consume most of the budget in a few calls.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Binance assigns each endpoint a request weight and tracks the total weight per minute per IP against a limit, returning 429 with a Retry-After and possibly a 418 ban if requests continue."
      },
      {
        "b": "Common trigger.",
        "t": "The bot polled a heavy endpoint repeatedly and hit 429, then a 418 IP ban."
      },
      {
        "b": "What fixes it.",
        "t": "Monitor the weight headers and pace requests under the limit."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Limits are weight-based per minute per IP, and one heavy endpoint can consume most of the budget in a few calls."
        ],
        "code": {
          "lines": [
            "headers: X-MBX-USED-WEIGHT-1M, X-MBX-ORDER-COUNT-10S",
            "429 -> wait Retry-After seconds",
            "418 -> IP banned for continuing after 429"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot polled a heavy endpoint repeatedly and hit 429, then a 418 IP ban.",
          "Reading the weight headers let the client pace itself under the limit.",
          "The order rate limit was hit separately from the weight limit."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Monitor the weight headers and pace requests under the limit.",
          "Honor Retry-After on 429 and stop rather than retrying immediately.",
          "Use websocket streams instead of polling for market data."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Binance API weight and rate limits work?",
        "a": "Binance assigns each endpoint a request weight and tracks the total weight per minute per IP against a limit, returning 429 with a Retry-After and possibly a 418 ban if requests continue. Headers such as X-MBX-USED-WEIGHT-1M show current usage, so rate-limit your client, spread requests and stop sending when you hit 429."
      },
      {
        "q": "What is 418?",
        "a": "It is an IP ban issued when a client keeps sending after a 429."
      },
      {
        "q": "Is there a separate order limit?",
        "a": "Yes, order rate limits are counted per 10 seconds and per day."
      },
      {
        "q": "Do API keys have different limits?",
        "a": "Limits depend on your VIP level and the weight of the endpoints you call."
      }
    ],
    "links": [
      {
        "h": "/glossary/dex-aggregator.html",
        "t": "DEX aggregator",
        "d": "How a router splits an order across pools."
      },
      {
        "h": "/qa/crypto-exchops-binance-2021-cancel-replace-failed.html",
        "t": "What do Binance -2021 and -2022 cancel-replace errors mean?",
        "d": "In Binance cancel-replace, -2021 means the new order would immediately trigger or execute (for example a stop price already crossed or a…"
      },
      {
        "h": "/qa/crypto-exchops-upbit-rate-limit-group.html",
        "t": "What are Upbit's API rate limits, and why am I getting 429?",
        "d": "Upbit limits Exchange API requests per IP, with separate limits by endpoint group such as order endpoints and general queries, and returns…"
      }
    ]
  },
  {
    "slug": "crypto-api-okx-market-tickers",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I get OKX market tickers through its API?",
    "shortQ": "OKX's public market data endpoints include tickers for a single instrument or all instruments of a type, with fields such as last, bid, ask, volume and timestamp, and public endpoints do not require a signature. For private account endpoints you also need the API key, passphrase and timestamp signature headers.",
    "title": "OKX Market Ticker API | AutoCat",
    "desc": "OKX's public market data endpoints include tickers for a single instrument or all instruments of a type, with fields such as last, bid, ask, volume and timestamp, and public endpoints do not require…",
    "keywords": "crypto api okx market tickers, api · dex & market apis, how do i get okx market tickers through its api",
    "lede": "Public market data on OKX is read without authentication, while private order and account endpoints require signed headers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "OKX's public market data endpoints include tickers for a single instrument or all instruments of a type, with fields such as last, bid, ask, volume and timestamp, and public endpoints do not require a signature."
      },
      {
        "b": "Most common cause.",
        "t": "The public ticker call worked without any API key."
      },
      {
        "b": "The fix.",
        "t": "Use public market endpoints for prices and tickers without signing."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Public market data on OKX is read without authentication, while private order and account endpoints require signed headers."
        ],
        "code": {
          "lines": [
            "GET /api/v5/market/ticker?instId=BTC-USDT",
            "GET /api/v5/market/tickers?instType=SPOT",
            "// private: OK-ACCESS-KEY, OK-ACCESS-SIGN, OK-ACCESS-TIMESTAMP, OK-ACCESS-PASSPHRASE"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The public ticker call worked without any API key.",
          "A private endpoint returned an auth error because the passphrase header was missing.",
          "The instrument id format BTC-USDT was passed as BTCUSDT and the call returned no data."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use public market endpoints for prices and tickers without signing.",
          "Sign private calls with the four OKX headers including the passphrase.",
          "Use the instId format the API expects, such as BTC-USDT."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get OKX market tickers through its API?",
        "a": "OKX's public market data endpoints include tickers for a single instrument or all instruments of a type, with fields such as last, bid, ask, volume and timestamp, and public endpoints do not require a signature. For private account endpoints you also need the API key, passphrase and timestamp signature headers."
      },
      {
        "q": "Do public calls need an API key?",
        "a": "No, OKX market data endpoints are public and do not require a signature."
      },
      {
        "q": "What is the OKX passphrase?",
        "a": "It is a string set when creating the API key and required in the header."
      },
      {
        "q": "Which endpoint gives all tickers?",
        "a": "The tickers endpoint by instType returns all instruments of that type."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/crypto-exchops-binance-2013-no-such-order.html",
        "t": "Why does cancelling an order return Binance -2013 NO_SUCH_ORDER?",
        "d": "Binance -2013 NO_SUCH_ORDER means the orderId or origClientOrderId is not found as an open order for that symbol. The order may have filled…"
      },
      {
        "h": "/qa/crypto-exchops-binance-2010-new-order-rejected.html",
        "t": "How do I read the real reason behind Binance -2010 NEW_ORDER_REJECTED?",
        "d": "Binance -2010 NEW_ORDER_REJECTED is a generic wrapper; the actual reason is in the response message field, such as 'Account has…"
      }
    ]
  },
  {
    "slug": "crypto-api-bybit-kline",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I fetch Bybit klines through its API?",
    "shortQ": "Bybit's kline endpoint takes the category, symbol and interval plus optional start and end times and limit, returning a list of candles with open, high, low, close and volume. The v5 API groups instruments by category such as spot, linear or inverse, so you must pass the matching category for the symbol.",
    "title": "Bybit Kline API Usage | AutoCat",
    "desc": "Bybit's kline endpoint takes the category, symbol and interval plus optional start and end times and limit, returning a list of candles with open, high, low, close and volume.",
    "keywords": "crypto api bybit kline, api · dex & market apis, how do i fetch bybit klines through its api",
    "lede": "Bybit v5 kline requests require the category alongside the symbol and interval, and return candles in arrays.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Bybit's kline endpoint takes the category, symbol and interval plus optional start and end times and limit, returning a list of candles with open, high, low, close and volume."
      },
      {
        "b": "Why it happens.",
        "t": "The category was missing and the endpoint returned a parameter error."
      },
      {
        "b": "What to do.",
        "t": "Pass the correct category for the symbol: spot, linear or inverse."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Bybit v5 kline requests require the category alongside the symbol and interval, and return candles in arrays."
        ],
        "code": {
          "lines": [
            "GET /v5/market/kline?category=linear&symbol=BTCUSDT&interval=60&limit=200",
            "// response: list of [start, open, high, low, close, volume, turnover]"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The category was missing and the endpoint returned a parameter error.",
          "The interval was passed as 1h instead of the minute value Bybit expects.",
          "The limit exceeded the maximum and the response capped it."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass the correct category for the symbol: spot, linear or inverse.",
          "Use Bybit's interval format, such as 1, 5, 60, D.",
          "Paginate with end time to fetch older candles beyond the limit."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I fetch Bybit klines through its API?",
        "a": "Bybit's kline endpoint takes the category, symbol and interval plus optional start and end times and limit, returning a list of candles with open, high, low, close and volume. The v5 API groups instruments by category such as spot, linear or inverse, so you must pass the matching category for the symbol."
      },
      {
        "q": "Are public market calls authenticated?",
        "a": "No, Bybit market data endpoints are public and need no authentication."
      },
      {
        "q": "What is the max limit?",
        "a": "The kline endpoint caps the candles per request; check the current docs."
      },
      {
        "q": "What is the turnover field?",
        "a": "It is the traded volume valued in the quote asset of the symbol."
      }
    ],
    "links": [
      {
        "h": "/errors/jupiter-no-route-found.html",
        "t": "Jupiter no route found",
        "d": "No route matched the token pair, amount or constraints."
      },
      {
        "h": "/qa/crypto-exchops-banxa-partner-onramp-kyc.html",
        "t": "Who is Banxa and why does a wallet send me to its checkout?",
        "d": "Banxa is a fiat on-ramp and off-ramp provider that wallets, exchanges and dApps embed so users can buy crypto with cards or bank transfers.…"
      },
      {
        "h": "/qa/crypto-exchops-binance-1130-invalid-parameter.html",
        "t": "What does Binance -1130 INVALID_PARAMETER mean?",
        "d": "Binance -1130 INVALID_PARAMETER means a parameter was present but its value is not accepted. The message names the field, such as side or…"
      }
    ]
  },
  {
    "slug": "crypto-api-dexscreener-boosts-profiles",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I query DexScreener's boosts and token profiles API?",
    "shortQ": "DexScreener exposes endpoints for the latest paid token boosts and token profiles, which list the chain, token address and boost amounts, useful for tracking which tokens are paying for visibility rather than for judging token safety. These are promotional data endpoints, so combine them with liquidity and security checks before acting on any listed token.",
    "title": "DexScreener Boosts and Profiles API | AutoCat",
    "desc": "DexScreener exposes endpoints for the latest paid token boosts and token profiles, which list the chain, token address and boost amounts, useful for tracking which tokens are paying for visibility…",
    "keywords": "crypto api dexscreener boosts profiles, api · dex & market apis, how do i query dexscreener's boosts and token profiles api",
    "lede": "The boosts and profiles endpoints report paid promotions and profile metadata, not a safety or quality score.",
    "short": [
      {
        "b": "In short.",
        "t": "DexScreener exposes endpoints for the latest paid token boosts and token profiles, which list the chain, token address and boost amounts, useful for tracking which tokens are paying for visibility rather than for judging token safety."
      },
      {
        "b": "Usual trigger.",
        "t": "The boost list showed a spike of paid promotions and the tokens had low liquidity."
      },
      {
        "b": "How to resolve it.",
        "t": "Use boost and profile endpoints to monitor promotions, not to screen for quality."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The boosts and profiles endpoints report paid promotions and profile metadata, not a safety or quality score."
        ],
        "code": {
          "lines": [
            "GET /token-boosts/latest/v1 (latest boosts)",
            "GET /token-boosts/top/v1",
            "GET /token-profiles/latest/v1"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The boost list showed a spike of paid promotions and the tokens had low liquidity.",
          "The script used the profiles endpoint to fetch the token's website and logo.",
          "The endpoint was rate limited and the response returned 429."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use boost and profile endpoints to monitor promotions, not to screen for quality.",
          "Cross-check any listed token with liquidity and contract security.",
          "Cache the lists and respect the rate limits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I query DexScreener's boosts and token profiles API?",
        "a": "DexScreener exposes endpoints for the latest paid token boosts and token profiles, which list the chain, token address and boost amounts, useful for tracking which tokens are paying for visibility rather than for judging token safety. These are promotional data endpoints, so combine them with liquidity and security checks before acting on any listed token."
      },
      {
        "q": "Does a boost mean the token is safe?",
        "a": "No, it only means someone paid for visibility; it says nothing about quality or safety."
      },
      {
        "q": "What fields does a boost record have?",
        "a": "It includes the chain, token address, amount and description depending on the endpoint."
      },
      {
        "q": "Are these endpoints public?",
        "a": "Yes, they are public endpoints with rate limits applied per IP."
      }
    ],
    "links": [
      {
        "h": "/errors/jupiter-no-route-found.html",
        "t": "Jupiter no route found",
        "d": "No route matched the token pair, amount or constraints."
      },
      {
        "h": "/qa/solana-jupiter-swap-api-tokenledger-param.html",
        "t": "What is the tokenLedger parameter in the Jupiter swap API?",
        "d": "tokenLedger is an optional Jupiter parameter that makes the swap also update an on-chain TokenLedger account with the input and output…"
      },
      {
        "h": "/qa/crypto-exchops-ramp-network-bank-vs-card-limit.html",
        "t": "How do Ramp Network's limits and KYC work for a first purchase?",
        "d": "Ramp Network requires identity verification (KYC) for purchases, usually an ID document and selfie, and may take additional steps for…"
      }
    ]
  },
  {
    "slug": "crypto-api-moralis-token-price",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I get token prices from the Moralis API?",
    "shortQ": "Moralis offers token price endpoints for EVM chains and Solana, including a single token price and a multi-token price endpoint, with the API key sent in the X-API-Key header. The endpoints return USD price and 24-hour change and vary in plan limits, so batch tokens where the endpoint allows and cache results.",
    "title": "Moralis Token Price API | AutoCat",
    "desc": "Moralis offers token price endpoints for EVM chains and Solana, including a single token price and a multi-token price endpoint, with the API key sent in the X-API-Key header.",
    "keywords": "crypto api moralis token price, api · dex & market apis, how do i get token prices from the moralis api",
    "lede": "Moralis price endpoints return token prices per chain with an API key header, and its multi-price endpoint handles several tokens per call.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Moralis offers token price endpoints for EVM chains and Solana, including a single token price and a multi-token price endpoint, with the API key sent in the X-API-Key header."
      },
      {
        "b": "Common trigger.",
        "t": "The token price call returned native price and USD price fields for the token."
      },
      {
        "b": "What fixes it.",
        "t": "Send the API key in the X-API-Key header."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Moralis price endpoints return token prices per chain with an API key header, and its multi-price endpoint handles several tokens per call."
        ],
        "code": {
          "lines": [
            "GET /erc20/<address>/price?chain=eth",
            "GET /erc20/prices?chain=eth&include=...",
            "header: X-API-Key: <key>"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token price call returned native price and USD price fields for the token.",
          "The multi-price request included too many tokens and the server rejected it.",
          "The wrong chain parameter was passed and the response was for another network."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Send the API key in the X-API-Key header.",
          "Use the chain parameter matching the token's network.",
          "Batch tokens with the multi endpoint and cache the responses."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get token prices from the Moralis API?",
        "a": "Moralis offers token price endpoints for EVM chains and Solana, including a single token price and a multi-token price endpoint, with the API key sent in the X-API-Key header. The endpoints return USD price and 24-hour change and vary in plan limits, so batch tokens where the endpoint allows and cache results."
      },
      {
        "q": "Does Moralis support Solana?",
        "a": "Yes, Moralis has Solana endpoints alongside its EVM chain endpoints."
      },
      {
        "q": "What price fields are returned?",
        "a": "Usually the native price and the USD price with 24-hour changes."
      },
      {
        "q": "Is there a free tier?",
        "a": "There is a free plan with rate limits and paid plans for more."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/crypto-exchops-binance-1121-invalid-symbol.html",
        "t": "Why does Binance return -1121 invalid symbol for a pair I can see?",
        "d": "The symbol is not valid on the endpoint or market you called. Spot, USD-M futures and COIN-M futures use different symbol formats: spot…"
      },
      {
        "h": "/qa/crypto-exchops-upbit-api-invalid-parameter.html",
        "t": "Why does Upbit API return an invalid_parameter error?",
        "d": "Upbit invalid_parameter means a request parameter is wrong: a malformed UUID when querying or canceling an order, a wrong market code like…"
      }
    ]
  },
  {
    "slug": "crypto-api-covalent-historical-balances",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I get historical token balances with Covalent?",
    "shortQ": "Covalent's balances endpoints return an address's token balances per chain, and a historical balances endpoint returns the balances at a specific block height, which is useful for portfolio snapshots and tax tools. You pass the chain, the address and the block height and read the items with contract address, balance and contract metadata.",
    "title": "Covalent Historical Token Balances | AutoCat",
    "desc": "Covalent's balances endpoints return an address's token balances per chain, and a historical balances endpoint returns the balances at a specific block height, which is useful for portfolio snapshots…",
    "keywords": "crypto api covalent historical balances, api · dex & market apis, how do i get historical token balances with covalent",
    "lede": "The historical endpoint answers what a wallet held at a given block, not just the current balance.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Covalent's balances endpoints return an address's token balances per chain, and a historical balances endpoint returns the balances at a specific block height, which is useful for portfolio snapshots and tax tools."
      },
      {
        "b": "Most common cause.",
        "t": "The snapshot at a past block showed the balances on that date for the portfolio report."
      },
      {
        "b": "The fix.",
        "t": "Pass the block height to get balances as of that block."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The historical endpoint answers what a wallet held at a given block, not just the current balance."
        ],
        "code": {
          "lines": [
            "GET /v1/{chainName}/address/{address}/historical_balances/?block-height=<n>",
            "// items: contract_address, balance, contract_decimals, contract_ticker_symbol",
            "// current balances endpoint without block height"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The snapshot at a past block showed the balances on that date for the portfolio report.",
          "The block height was omitted and the endpoint returned the current balances instead.",
          "The chain name differed from the chain where the token lived and the balance was missing."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass the block height to get balances as of that block.",
          "Use the chain name parameter matching the network.",
          "Normalize balances with the contract decimals before valuing them."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get historical token balances with Covalent?",
        "a": "Covalent's balances endpoints return an address's token balances per chain, and a historical balances endpoint returns the balances at a specific block height, which is useful for portfolio snapshots and tax tools. You pass the chain, the address and the block height and read the items with contract address, balance and contract metadata."
      },
      {
        "q": "Does Covalent support many chains?",
        "a": "Yes, it indexes many EVM chains and several non-EVM chains as well."
      },
      {
        "q": "How fresh is the data?",
        "a": "Current balances update as new blocks are indexed by the platform."
      },
      {
        "q": "Is the historical endpoint included in all plans?",
        "a": "Plan limits apply to historical queries and to the chains available on your plan."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/crypto-exchops-bithumb-api-jwt-v2-migrate.html",
        "t": "How do I migrate to Bithumb's new API v2 authentication?",
        "d": "Bithumb's newer API moves to JWT-based authentication and updated endpoint paths, replacing the legacy API key plus signature headers.…"
      },
      {
        "h": "/qa/crypto-exchops-kraken-eorder-insufficient-funds.html",
        "t": "What does Kraken EOrder:Insufficient funds mean?",
        "d": "Kraken EOrder:Insufficient funds means the account does not have enough available balance of the required asset to place or modify the…"
      }
    ]
  },
  {
    "slug": "crypto-api-helius-das-token-metadata",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I fetch token metadata from the Helius DAS API?",
    "shortQ": "The DAS API has methods such as getAsset and getAssetBatch that take asset ids, usually the token or NFT mint address, and return metadata, token supply, decimals and authorities. For a list of mints use getAssetBatch to reduce calls, and for an owner's tokens use getAssetsByOwner or getTokenAccounts.",
    "title": "Helius DAS: Fetch Token Metadata | AutoCat",
    "desc": "The DAS API has methods such as getAsset and getAssetBatch that take asset ids, usually the token or NFT mint address, and return metadata, token supply, decimals and authorities.",
    "keywords": "crypto api helius das token, api · dex & market apis, how do i fetch token metadata from the helius das api",
    "lede": "DAS indexes asset metadata so you fetch metadata by mint id rather than decoding Metaplex accounts yourself.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The DAS API has methods such as getAsset and getAssetBatch that take asset ids, usually the token or NFT mint address, and return metadata, token supply, decimals and authorities."
      },
      {
        "b": "Why it happens.",
        "t": "The mint address was passed as the asset id and the metadata came back with supply and decimals."
      },
      {
        "b": "What to do.",
        "t": "Use the mint address as the asset id for token metadata."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "DAS indexes asset metadata so you fetch metadata by mint id rather than decoding Metaplex accounts yourself."
        ],
        "code": {
          "lines": [
            "POST <helius-rpc-endpoint>/?api-key=KEY",
            "{\"method\":\"getAsset\",\"params\":{\"id\":\"<mint>\"}}",
            "{\"method\":\"getAssetBatch\",\"params\":{\"ids\":[\"<mint1>\",\"<mint2>\"]}}"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The mint address was passed as the asset id and the metadata came back with supply and decimals.",
          "The batch call reduced the number of requests for a token list.",
          "The asset had no metadata and the response returned only basic token info."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the mint address as the asset id for token metadata.",
          "Batch requests with getAssetBatch for token lists.",
          "Handle assets with no metadata gracefully."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I fetch token metadata from the Helius DAS API?",
        "a": "The DAS API has methods such as getAsset and getAssetBatch that take asset ids, usually the token or NFT mint address, and return metadata, token supply, decimals and authorities. For a list of mints use getAssetBatch to reduce calls, and for an owner's tokens use getAssetsByOwner or getTokenAccounts."
      },
      {
        "q": "Is DAS a standard Solana method?",
        "a": "No, it is a Helius API extension implementing the Digital Asset Standard."
      },
      {
        "q": "What does getAsset return?",
        "a": "Metadata, token info, authorities and grouping for the asset."
      },
      {
        "q": "Can I get multiple assets?",
        "a": "Yes, getAssetBatch accepts an array of asset ids and returns them in one call."
      }
    ],
    "links": [
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Turn a slippage percentage into the minimum amount out."
      },
      {
        "h": "/qa/crypto-exchops-redotpay-card-kyc-recharge.html",
        "t": "How does a RedotPay crypto card work, and why does it require KYC?",
        "d": "RedotPay issues Visa cards funded by crypto: you complete KYC with an ID and selfie, then top up the card with supported crypto such as…"
      },
      {
        "h": "/qa/solana-jupiter-swap-api-tokenledger-param.html",
        "t": "What is the tokenLedger parameter in the Jupiter swap API?",
        "d": "tokenLedger is an optional Jupiter parameter that makes the swap also update an on-chain TokenLedger account with the input and output…"
      }
    ]
  },
  {
    "slug": "crypto-api-etherscan-token-supply",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I get a token's total supply from the Etherscan API?",
    "shortQ": "Etherscan's tokensupply action returns the total supply of an ERC-20 token contract as a string in the token's smallest unit, and you divide by ten to the decimals to get the human amount. You pass the contract address and your API key, and for the V2 API include the chainid parameter.",
    "title": "Etherscan API: Token Total Supply | AutoCat",
    "desc": "Etherscan's tokensupply action returns the total supply of an ERC-20 token contract as a string in the token's smallest unit, and you divide by ten to the decimals to get the human amount.",
    "keywords": "crypto api etherscan token supply, api · dex & market apis, how do i get a token's total supply from the etherscan api",
    "lede": "The tokensupply endpoint returns the raw uint256 supply, so decimals handling is on the caller.",
    "short": [
      {
        "b": "In short.",
        "t": "Etherscan's tokensupply action returns the total supply of an ERC-20 token contract as a string in the token's smallest unit, and you divide by ten to the decimals to get the human amount."
      },
      {
        "b": "Usual trigger.",
        "t": "The raw supply was displayed as the human supply and it looked a million times too large."
      },
      {
        "b": "How to resolve it.",
        "t": "Divide the returned supply by ten to the token's decimals."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The tokensupply endpoint returns the raw uint256 supply, so decimals handling is on the caller."
        ],
        "code": {
          "lines": [
            "GET ?chainid=1&module=stats&action=tokensupply&contractaddress=0x...&apikey=KEY",
            "// result: '1000000000000000000000000' (raw units)",
            "// human = result / 10**decimals"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The raw supply was displayed as the human supply and it looked a million times too large.",
          "The chainid was missing and the token was on an L2.",
          "The contract was not an ERC-20 token and the endpoint returned an error."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Divide the returned supply by ten to the token's decimals.",
          "Include the chainid for the V2 API and the token's chain.",
          "Check the token's decimals from the contract's decimals function."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get a token's total supply from the Etherscan API?",
        "a": "Etherscan's tokensupply action returns the total supply of an ERC-20 token contract as a string in the token's smallest unit, and you divide by ten to the decimals to get the human amount. You pass the contract address and your API key, and for the V2 API include the chainid parameter."
      },
      {
        "q": "Is the supply returned as a number?",
        "a": "It is returned as a string to preserve large integer precision."
      },
      {
        "q": "Does it work for ERC-721?",
        "a": "Supply semantics differ; the token supply endpoint is for ERC-20 style tokens."
      },
      {
        "q": "What about max supply?",
        "a": "The endpoint returns total supply; max supply needs the contract's own function."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/crypto-exchops-bank-card-declined-buying-crypto.html",
        "t": "Why was my debit card declined when buying crypto?",
        "d": "Cards often decline crypto purchases because the issuer blocks crypto merchants (category code 6051 or crypto MCC), 3DS or SCA…"
      },
      {
        "h": "/qa/solana-jupiter-price-api-showextrainfo.html",
        "t": "What does showExtraInfo add to the Jupiter Price API v3?",
        "d": "Jupiter's Price API v3 returns a USD price per mint; with showExtraInfo=true it adds extra context such as the price timestamp, confidence…"
      }
    ]
  },
  {
    "slug": "crypto-api-etherscan-txlist",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How do I fetch an address's transactions with Etherscan's txlist?",
    "shortQ": "Etherscan's account txlist action returns the normal transactions for an address with a page and offset and optional start and end block, and txlistinternal returns internal transactions separately. Token transfers are a different action, so use tokentx for ERC-20 transfers, and remember the docs limit results to the recent range of latest 10,000 transactions.",
    "title": "Etherscan API txlist Endpoint | AutoCat",
    "desc": "Etherscan's account txlist action returns the normal transactions for an address with a page and offset and optional start and end block, and txlistinternal returns internal transactions separately.",
    "keywords": "crypto api etherscan txlist, api · dex & market apis, how do i fetch an address's transactions with etherscan's txlist",
    "lede": "txlist covers normal transactions only, with separate actions for internal transactions and token transfers.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Etherscan's account txlist action returns the normal transactions for an address with a page and offset and optional start and end block, and txlistinternal returns internal transactions separately."
      },
      {
        "b": "Common trigger.",
        "t": "The address's token transfers were missing because txlist only returns normal transactions."
      },
      {
        "b": "What fixes it.",
        "t": "Use tokentx for ERC-20 transfers and txlistinternal for internal ones."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "txlist covers normal transactions only, with separate actions for internal transactions and token transfers."
        ],
        "code": {
          "lines": [
            "GET ?chainid=1&module=account&action=txlist&address=0x...&sort=asc&apikey=KEY",
            "action=txlistinternal -> internal txs",
            "action=tokentx -> ERC-20 transfers"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The address's token transfers were missing because txlist only returns normal transactions.",
          "The pagination used page and offset to fetch additional results.",
          "The API returned a notice about the 10,000 result limit for the query range."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use tokentx for ERC-20 transfers and txlistinternal for internal ones.",
          "Paginate with page and offset or narrow the block range.",
          "Check the API docs for the result limit on your plan."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I fetch an address's transactions with Etherscan's txlist?",
        "a": "Etherscan's account txlist action returns the normal transactions for an address with a page and offset and optional start and end block, and txlistinternal returns internal transactions separately. Token transfers are a different action, so use tokentx for ERC-20 transfers, and remember the docs limit results to the recent range of latest 10,000 transactions."
      },
      {
        "q": "What is the difference between txlist and tokentx?",
        "a": "txlist returns normal transactions and tokentx returns ERC-20 token transfer events."
      },
      {
        "q": "Why are some transactions missing?",
        "a": "Internal transactions and token transfers need the separate actions."
      },
      {
        "q": "Is the response sorted by block?",
        "a": "Use the sort parameter to order the results ascending or descending by block."
      }
    ],
    "links": [
      {
        "h": "/glossary/dex-aggregator.html",
        "t": "DEX aggregator",
        "d": "How a router splits an order across pools."
      },
      {
        "h": "/qa/crypto-exchops-moonpay-transaction-failed-refund.html",
        "t": "Why did my MoonPay purchase fail or get cancelled, and how do refunds work?",
        "d": "MoonPay purchases fail or cancel because of a declined payment, failed 3DS authentication, incomplete KYC, limits, name mismatch on bank…"
      },
      {
        "h": "/qa/crypto-exchops-okx-51001-instrument-not-found.html",
        "t": "What does OKX 51001 instrument ID does not exist mean?",
        "d": "OKX 51001 means the instId you sent is not a valid instrument on the endpoint or instrument type you called. OKX IDs are uppercase with…"
      }
    ]
  },
  {
    "slug": "crypto-api-jupiter-quote-slippage-bps",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "How does slippageBps change a Jupiter quote?",
    "shortQ": "slippageBps is the tolerance in basis points that Jupiter uses to compute the quote's minimum received amount, so a quote with 50 means the otherAmountThreshold is about 0.5 percent below the expected out amount. A higher tolerance allows the swap to fill in more volatile conditions but accepts a worse price, so keep it tight for stable pairs and wider for thin or volatile tokens.",
    "title": "Jupiter Quote: How slippageBps Works | AutoCat",
    "desc": "slippageBps is the tolerance in basis points that Jupiter uses to compute the quote's minimum received amount, so a quote with 50 means the otherAmountThreshold is about 0.5 percent below the…",
    "keywords": "crypto api jupiter quote slippage, api · dex & market apis, how does slippagebps change a jupiter quote",
    "lede": "The slippage setting changes the minimum out threshold in the quote, not the expected price itself.",
    "short": [
      {
        "b": "The short answer.",
        "t": "slippageBps is the tolerance in basis points that Jupiter uses to compute the quote's minimum received amount, so a quote with 50 means the otherAmountThreshold is about 0.5 percent below the expected out amount."
      },
      {
        "b": "Most common cause.",
        "t": "The quote with 10 bps showed a minimum very close to the expected out."
      },
      {
        "b": "The fix.",
        "t": "Set slippageBps from the pair's volatility and your tolerance."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The slippage setting changes the minimum out threshold in the quote, not the expected price itself."
        ],
        "code": {
          "lines": [
            "slippageBps = 50 -> 0.50%",
            "otherAmountThreshold = outAmount x (1 - slippageBps/10000)",
            "// passed into the swap request"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The quote with 10 bps showed a minimum very close to the expected out.",
          "A 1 percent slippage on a volatile token gave more room but a worse minimum.",
          "The swap failed with slippage error because the pool moved beyond the tolerance."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set slippageBps from the pair's volatility and your tolerance.",
          "Check otherAmountThreshold in the quote to see the minimum you accept.",
          "Increase the tolerance or split the trade if swaps keep failing on slippage."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does slippageBps change a Jupiter quote?",
        "a": "slippageBps is the tolerance in basis points that Jupiter uses to compute the quote's minimum received amount, so a quote with 50 means the otherAmountThreshold is about 0.5 percent below the expected out amount. A higher tolerance allows the swap to fill in more volatile conditions but accepts a worse price, so keep it tight for stable pairs and wider for thin or volatile tokens."
      },
      {
        "q": "Does slippageBps change the expected out?",
        "a": "It changes the minimum out threshold; the expected out comes from the route."
      },
      {
        "q": "What does 100 bps mean?",
        "a": "100 bps equals 1 percent, and 50 bps equals half a percent of tolerance."
      },
      {
        "q": "Is a wider slippage risky?",
        "a": "Yes, a wider tolerance allows the swap to execute at a worse price before it fails."
      }
    ],
    "links": [
      {
        "h": "/glossary/dex-aggregator.html",
        "t": "DEX aggregator",
        "d": "How a router splits an order across pools."
      },
      {
        "h": "/qa/crypto-exchops-kraken-equery-unknown-asset-pair.html",
        "t": "Why does Kraken return EQuery:Unknown asset pair?",
        "d": "Kraken EQuery:Unknown asset pair means the pair name you sent is not recognized by the endpoint. Kraken uses pair names like XBTUSD, ETHUSD…"
      },
      {
        "h": "/qa/crypto-exchops-binance-1013-filter-failure.html",
        "t": "What does Binance error -1013 INVALID_MESSAGE or a filter failure mean?",
        "d": "Binance -1013 with a filter failure message means your price, quantity or notional value violates the symbol's exchange filters. The…"
      }
    ]
  },
  {
    "slug": "crypto-api-jupiter-swap-instructions-endpoint",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "API · DEX & Market APIs",
    "question": "When should I use Jupiter's swap-instructions endpoint instead of the swap endpoint?",
    "shortQ": "The swap-instructions endpoint returns the list of instructions for a swap, including setup, swap and cleanup instructions with their accounts, so you can combine the swap with your own instructions in a single transaction. You still need to add the compute budget and sign with the user and any new accounts, and you must handle the cleanup instructions at the end.",
    "title": "Jupiter swap-instructions for Custom Transactions | AutoCat",
    "desc": "The swap-instructions endpoint returns the list of instructions for a swap, including setup, swap and cleanup instructions with their accounts, so you can combine the swap with your own instructions…",
    "keywords": "crypto api jupiter swap instructions, api · dex & market apis, when should i use jupiter's swap-instructions endpoint instead of the swap endpoint",
    "lede": "The endpoint gives raw instructions instead of a full transaction so you can compose the swap inside your own flow.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The swap-instructions endpoint returns the list of instructions for a swap, including setup, swap and cleanup instructions with their accounts, so you can combine the swap with your own instructions in a single transaction."
      },
      {
        "b": "Why it happens.",
        "t": "The user added a custom instruction after the swap before the cleanup instructions and broke the flow."
      },
      {
        "b": "What to do.",
        "t": "Keep the setup, swap and cleanup instruction order and insert your own between them."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The endpoint gives raw instructions instead of a full transaction so you can compose the swap inside your own flow."
        ],
        "code": {
          "lines": [
            "POST /swap/v1/swap-instructions { quoteResponse, userPublicKey }",
            "// response: setupInstructions, swapInstruction, cleanupInstruction, addressLookupTableAddresses",
            "// compose with your instructions, compile v0 message with ALTs"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user added a custom instruction after the swap before the cleanup instructions and broke the flow.",
          "The response included address lookup table addresses that were needed to compile the v0 message.",
          "The transaction exceeded size and the script batched fewer instructions."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep the setup, swap and cleanup instruction order and insert your own between them.",
          "Pass the returned lookup table addresses when compiling the versioned message.",
          "Watch the transaction size and compute budget when adding instructions."
        ]
      }
    ],
    "faq": [
      {
        "q": "When should I use Jupiter's swap-instructions endpoint instead of the swap endpoint?",
        "a": "The swap-instructions endpoint returns the list of instructions for a swap, including setup, swap and cleanup instructions with their accounts, so you can combine the swap with your own instructions in a single transaction. You still need to add the compute budget and sign with the user and any new accounts, and you must handle the cleanup instructions at the end."
      },
      {
        "q": "Why use this instead of swap?",
        "a": "It lets you combine the swap with other instructions in a custom transaction."
      },
      {
        "q": "Do I need to add compute budget myself?",
        "a": "Yes, the endpoint returns swap instructions, so add compute budget instructions as needed."
      },
      {
        "q": "What are the ALT addresses for?",
        "a": "They are lookup tables the swap needs when compiled into a version 0 message."
      }
    ],
    "links": [
      {
        "h": "/glossary/price-impact.html",
        "t": "Price impact",
        "d": "Why a swap moves the pool price against you."
      },
      {
        "h": "/qa/crypto-exchops-sepa-transfer-crypto-exchange-time.html",
        "t": "How long does a SEPA transfer take to reach a crypto exchange?",
        "d": "A SEPA credit transfer usually reaches a crypto exchange within the same or next business day, and SEPA Instant can arrive in minutes if…"
      },
      {
        "h": "/qa/crypto-exchops-okx-51001-instrument-not-found.html",
        "t": "What does OKX 51001 instrument ID does not exist mean?",
        "d": "OKX 51001 means the instId you sent is not a valid instrument on the endpoint or instrument type you called. OKX IDs are uppercase with…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-bots-fee-structure",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How do Telegram trading bots like Trojan and BonkBot charge fees?",
    "shortQ": "Telegram trading bots usually take a percentage fee on each trade, often around one percent, which goes to the bot operator and may be shared with referrers, and some add priority fee or service charges on top. The fee is built into the transaction's token movement or extracted from the swap, so compare the fee and route quality against a direct DEX swap.",
    "title": "Telegram Trading Bot Fee Structure | AutoCat",
    "desc": "Telegram trading bots usually take a percentage fee on each trade, often around one percent, which goes to the bot operator and may be shared with referrers, and some add priority fee or service…",
    "keywords": "crypto bot telegram bots fee, bots · telegram & trading bots, how do telegram trading bots like trojan and bonkbot charge fees",
    "lede": "The bot's revenue is a per-trade fee on the trades it executes for you, usually taken from the swapped amount.",
    "short": [
      {
        "b": "In short.",
        "t": "Telegram trading bots usually take a percentage fee on each trade, often around one percent, which goes to the bot operator and may be shared with referrers, and some add priority fee or service charges on top."
      },
      {
        "b": "Usual trigger.",
        "t": "The user compared the bot's fee with a direct swap and found the bot much higher for large trades."
      },
      {
        "b": "How to resolve it.",
        "t": "Calculate the percentage fee against your trade size before using a bot."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The bot's revenue is a per-trade fee on the trades it executes for you, usually taken from the swapped amount."
        ],
        "code": {
          "lines": [
            "fee ~ 1% of trade (varies by bot)",
            "// referrer share from the fee",
            "// plus network fee and priority fee"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user compared the bot's fee with a direct swap and found the bot much higher for large trades.",
          "A referral link gave a share of the fee back to the referrer, not a discount to the trader.",
          "The bot added a priority fee on top of the percentage fee."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Calculate the percentage fee against your trade size before using a bot.",
          "Compare the executed price against a direct DEX or aggregator quote.",
          "Accept a referral from someone you trust only if you understand it rewards them."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Telegram trading bots like Trojan and BonkBot charge fees?",
        "a": "Telegram trading bots usually take a percentage fee on each trade, often around one percent, which goes to the bot operator and may be shared with referrers, and some add priority fee or service charges on top. The fee is built into the transaction's token movement or extracted from the swap, so compare the fee and route quality against a direct DEX swap."
      },
      {
        "q": "Is the fee always one percent?",
        "a": "The rate varies by bot and may change; check the bot's displayed fee."
      },
      {
        "q": "Does the fee include network fees?",
        "a": "No, network and priority fees are typically separate from the bot's fee."
      },
      {
        "q": "Can I get a fee discount?",
        "a": "Some bots offer lower fees for holding their token or for higher volume tiers."
      }
    ],
    "links": [
      {
        "h": "/glossary/sniper-bot.html",
        "t": "Sniper bot",
        "d": "How sniper bots buy in the first block of a token launch."
      },
      {
        "h": "/qa/solana-memecoin-jito-tip-snipe.html",
        "t": "How does a Jito tip help when sniping a Solana memecoin launch?",
        "d": "A Jito tip is a SOL transfer to one of Jito's tip accounts inside a bundle. For a launch snipe, the searcher creates a bundle containing…"
      },
      {
        "h": "/qa/solana-photon-sol-priority-fee-setting.html",
        "t": "How do I set the priority fee in Photon, and why is my swap paying too much SOL?",
        "d": "Photon adds a priority fee and often a Jito tip to every transaction in SOL; a high preset or a tip on small trades takes a visible bite…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-private-key-custody",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "Where does a Telegram trading bot keep my private key?",
    "shortQ": "Most Telegram trading bots generate a wallet for you and store its private key on their server, sometimes encrypted and sometimes in plaintext, because the bot signs trades on your behalf without your wallet. That makes the bot a custodial service, so only keep amounts you are willing to leave with it, export and move funds to self-custody, and check the bot's terms.",
    "title": "Telegram Bot Custody: Where Keys Live | AutoCat",
    "desc": "Most Telegram trading bots generate a wallet for you and store its private key on their server, sometimes encrypted and sometimes in plaintext, because the bot signs trades on your behalf without…",
    "keywords": "crypto bot telegram private key, bots · telegram & trading bots, where does a telegram trading bot keep my private key",
    "lede": "To trade automatically the bot needs signing ability, which means it holds the key rather than you, a custodial arrangement with counter-party risk.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Most Telegram trading bots generate a wallet for you and store its private key on their server, sometimes encrypted and sometimes in plaintext, because the bot signs trades on your behalf without your wallet."
      },
      {
        "b": "Common trigger.",
        "t": "The bot stored the private key on its server and the user could not control it."
      },
      {
        "b": "What fixes it.",
        "t": "Treat Telegram bots as custodial: keep only small amounts on them."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "To trade automatically the bot needs signing ability, which means it holds the key rather than you, a custodial arrangement with counter-party risk."
        ],
        "code": {
          "lines": [
            "bot generates wallet -> key stored on bot server",
            "// you trade via bot commands, bot signs",
            "// non-custodial bots ask your wallet to sign instead"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot stored the private key on its server and the user could not control it.",
          "The user exported the wallet to self-custody and used the bot with small amounts only.",
          "A bot operator was hacked and user wallets funded through the bot were drained."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Treat Telegram bots as custodial: keep only small amounts on them.",
          "Look for export or withdraw options to move funds to your own wallet.",
          "Prefer non-custodial bots where your wallet signs transactions directly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does a Telegram trading bot keep my private key?",
        "a": "Most Telegram trading bots generate a wallet for you and store its private key on their server, sometimes encrypted and sometimes in plaintext, because the bot signs trades on your behalf without your wallet. That makes the bot a custodial service, so only keep amounts you are willing to leave with it, export and move funds to self-custody, and check the bot's terms."
      },
      {
        "q": "Is the key encrypted?",
        "a": "Depends on the bot's implementation; you cannot verify it from the outside."
      },
      {
        "q": "Can I export my bot wallet?",
        "a": "Most bots provide an export private key command; use it and move funds."
      },
      {
        "q": "What happens if the bot closes?",
        "a": "A custodial bot may leave you unable to withdraw, which is why small balances matter."
      }
    ],
    "links": [
      {
        "h": "/glossary/bundler.html",
        "t": "Bundler",
        "d": "A group of wallets that buys a launch in one transaction."
      },
      {
        "h": "/qa/solana-gmgn-bundled-insider-tag-meaning.html",
        "t": "What do GMGN's 'bundled' and 'insider' tags mean for a Solana token?",
        "d": "They are GMGN's heuristics, not on-chain labels: 'bundled' flags a share of supply bought together by wallets linked through funding or the…"
      },
      {
        "h": "/qa/solana-trojan-bot-mev-protect-slow.html",
        "t": "Why is Trojan Bot with MEV Protect on so much slower than a normal buy?",
        "d": "MEV Protect sends the trade privately through a Jito bundle or a shielded route instead of the public mempool, so it waits for a bundle to…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-slippage-setting",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How do I set slippage in a Telegram trading bot?",
    "shortQ": "Telegram bots have per-token or per-trade slippage settings, often set through commands or buttons, and the setting becomes the slippage tolerance in the swap so a low value can cause failed trades on volatile tokens while a high value lets a trade execute at a much worse price. Keep it tight for liquid tokens and accept wider tolerance only for very volatile or low-liquidity memecoins.",
    "title": "Setting Slippage in Telegram Trading Bots | AutoCat",
    "desc": "Telegram bots have per-token or per-trade slippage settings, often set through commands or buttons, and the setting becomes the slippage tolerance in the swap so a low value can cause failed trades…",
    "keywords": "crypto bot telegram slippage setting, bots · telegram & trading bots, how do i set slippage in a telegram trading bot",
    "lede": "The bot's slippage setting becomes the swap's minimum out tolerance, which trades execution certainty against price protection.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Telegram bots have per-token or per-trade slippage settings, often set through commands or buttons, and the setting becomes the slippage tolerance in the swap so a low value can cause failed trades on volatile tokens while a high value lets a trade execute at a much worse price."
      },
      {
        "b": "Most common cause.",
        "t": "The bot's default slippage was far too low for a volatile token and the trade kept failing."
      },
      {
        "b": "The fix.",
        "t": "Check the bot's slippage setting before each trade on a volatile token."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The bot's slippage setting becomes the swap's minimum out tolerance, which trades execution certainty against price protection."
        ],
        "code": {
          "lines": [
            "default slippage e.g. 1-5% for memecoins; lower for majors",
            "// too low -> slippage error / trade fails",
            "// high -> sandwich and bad fill risk"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot's default slippage was far too low for a volatile token and the trade kept failing.",
          "A high slippage setting let a sandwich take most of the trade value.",
          "The user set slippage per token and the bot remembered it for the next trade."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the bot's slippage setting before each trade on a volatile token.",
          "Set tight slippage for liquid tokens and only raise it when needed.",
          "After a failed trade, compare the price move with the slippage setting."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set slippage in a Telegram trading bot?",
        "a": "Telegram bots have per-token or per-trade slippage settings, often set through commands or buttons, and the setting becomes the slippage tolerance in the swap so a low value can cause failed trades on volatile tokens while a high value lets a trade execute at a much worse price. Keep it tight for liquid tokens and accept wider tolerance only for very volatile or low-liquidity memecoins."
      },
      {
        "q": "What slippage is typical for memecoins?",
        "a": "Often a few percent, though it depends on the token's liquidity."
      },
      {
        "q": "Does slippage affect the fee?",
        "a": "Slippage affects the execution price; the bot fee is separate."
      },
      {
        "q": "Why did my trade fail with high slippage?",
        "a": "The price may have moved past even the high tolerance, or the pool reverted."
      }
    ],
    "links": [
      {
        "h": "/glossary/sniper-bot.html",
        "t": "Sniper bot",
        "d": "How sniper bots buy in the first block of a token launch."
      },
      {
        "h": "/qa/solana-memecoin-sell-into-bonding-curve.html",
        "t": "What happens when everyone sells into a bonding curve?",
        "d": "On a bonding curve, sells redeem tokens for the curve's real SOL reserve at the current curve price. As holders sell, the virtual SOL and…"
      },
      {
        "h": "/qa/solana-memecoin-fee-route-compare.html",
        "t": "How do I compare swap fees across routes for a memecoin?",
        "d": "The cost of a memecoin swap has three parts: pool/route fee (the LP/protocol fee per hop, for example 0.25% or 1% on launchpads), price…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-export-wallet",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How do I export the wallet from a Telegram trading bot?",
    "shortQ": "Most bots provide a wallet or export command that shows the private key for the bot-generated wallet, and you can import that key into a standard Solana or EVM wallet to take self-custody. Treat the exported key as compromised because it has been displayed in a chat and stored on the bot's server: move the funds to a newly generated wallet instead of reusing it long-term.",
    "title": "Export a Telegram Bot Wallet to Self-Custody | AutoCat",
    "desc": "Most bots provide a wallet or export command that shows the private key for the bot-generated wallet, and you can import that key into a standard Solana or EVM wallet to take self-custody.",
    "keywords": "crypto bot telegram export wallet, bots · telegram & trading bots, how do i export the wallet from a telegram trading bot",
    "lede": "Export reveals the key for the bot wallet, so self-custody is a migration to a fresh wallet rather than continued use of the same key.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Most bots provide a wallet or export command that shows the private key for the bot-generated wallet, and you can import that key into a standard Solana or EVM wallet to take self-custody."
      },
      {
        "b": "Why it happens.",
        "t": "The user exported the bot wallet key and swept the funds to a new self-custody wallet."
      },
      {
        "b": "What to do.",
        "t": "Export the bot wallet key and immediately sweep funds to a fresh wallet."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Export reveals the key for the bot wallet, so self-custody is a migration to a fresh wallet rather than continued use of the same key."
        ],
        "code": {
          "lines": [
            "bot: /wallet or /export -> private key shown",
            "// import into a wallet app -> sweep to a NEW wallet",
            "// do not keep funds on the exported key"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user exported the bot wallet key and swept the funds to a new self-custody wallet.",
          "The user imported the exported key and kept using it, and the funds remained tied to a key the bot had seen.",
          "The export command required a confirmation code before showing the key."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Export the bot wallet key and immediately sweep funds to a fresh wallet.",
          "Treat the exported key as exposed and never reuse it for long-term funds.",
          "Delete messages containing the key from chat history after use."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I export the wallet from a Telegram trading bot?",
        "a": "Most bots provide a wallet or export command that shows the private key for the bot-generated wallet, and you can import that key into a standard Solana or EVM wallet to take self-custody. Treat the exported key as compromised because it has been displayed in a chat and stored on the bot's server: move the funds to a newly generated wallet instead of reusing it long-term."
      },
      {
        "q": "Is the exported key safe to use?",
        "a": "It was shown in chat and held by the bot, so treat it as compromised."
      },
      {
        "q": "Can I export to a hardware wallet?",
        "a": "Hardware wallets do not import raw private keys; sweep to an address from the hardware wallet instead."
      },
      {
        "q": "Does exporting close the bot account?",
        "a": "No, the bot can still trade from its wallet if you leave funds there."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/solana-sniper-wallet-identify-first-buyers.html",
        "t": "How do I identify sniper wallets on a new Solana token?",
        "d": "Sniper wallets are the addresses that bought in the first slot or first few seconds of trading, often through a bot with high priority…"
      },
      {
        "h": "/qa/solana-memecoin-snipe-first-block-slippage.html",
        "t": "Why do launch snipes often fail with slippage errors?",
        "d": "In the first block of a launch, many bots buy at the same time, so the curve price can move between your quote and your transaction…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-mev-protection",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How do Telegram bots protect trades from MEV?",
    "shortQ": "Some bots route trades through private RPCs, Jito bundles or anti-MEV services so searchers cannot see and sandwich the transaction before it lands, and they may use a custom priority fee or tip to get included. Older or cheaper bots often send through the public path where sandwiching is more likely, so check the bot's documentation for how it sends transactions.",
    "title": "Telegram Bot MEV Protection Explained | AutoCat",
    "desc": "Some bots route trades through private RPCs, Jito bundles or anti-MEV services so searchers cannot see and sandwich the transaction before it lands, and they may use a custom priority fee or tip to…",
    "keywords": "crypto bot telegram mev protection, bots · telegram & trading bots, how do telegram bots protect trades from mev",
    "lede": "MEV protection comes from hiding the transaction from the public mempool or bundling it with a tip so it lands without being front-run.",
    "short": [
      {
        "b": "In short.",
        "t": "Some bots route trades through private RPCs, Jito bundles or anti-MEV services so searchers cannot see and sandwich the transaction before it lands, and they may use a custom priority fee or tip to get included."
      },
      {
        "b": "Usual trigger.",
        "t": "The bot sent the swap through a private RPC and no sandwich occurred on a large trade."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the bot's send path and whether it uses private or bundle routing."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "MEV protection comes from hiding the transaction from the public mempool or bundling it with a tip so it lands without being front-run."
        ],
        "code": {
          "lines": [
            "// anti-MEV paths",
            "private RPC / Jito bundle + tip / MEV-protected aggregator",
            "// public RPC path -> sandwich risk"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot sent the swap through a private RPC and no sandwich occurred on a large trade.",
          "A bot without MEV protection was sandwiched on a volatile token.",
          "The Jito tip was set too low and the bundle did not land."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the bot's send path and whether it uses private or bundle routing.",
          "Use slippage limits together with MEV protection.",
          "For large trades verify the executed price against the quote."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Telegram bots protect trades from MEV?",
        "a": "Some bots route trades through private RPCs, Jito bundles or anti-MEV services so searchers cannot see and sandwich the transaction before it lands, and they may use a custom priority fee or tip to get included. Older or cheaper bots often send through the public path where sandwiching is more likely, so check the bot's documentation for how it sends transactions."
      },
      {
        "q": "Does a bot guarantee no sandwich?",
        "a": "No, it reduces the risk by routing privately or using bundles."
      },
      {
        "q": "What is a Jito tip?",
        "a": "It is a bid paid to Jito validators to include a bundle of transactions."
      },
      {
        "q": "Is the public path always risky?",
        "a": "It is riskier for large trades or thin pools, where sandwiching is profitable."
      }
    ],
    "links": [
      {
        "h": "/glossary/copy-trading.html",
        "t": "Copy trading",
        "d": "Following another wallet's trades, and the risks of doing it."
      },
      {
        "h": "/qa/solana-sniper-wallet-identify-first-buyers.html",
        "t": "How do I identify sniper wallets on a new Solana token?",
        "d": "Sniper wallets are the addresses that bought in the first slot or first few seconds of trading, often through a bot with high priority…"
      },
      {
        "h": "/qa/solana-memecoin-influencer-call-coordinated-wallets.html",
        "t": "What does a big account's 'call' do to a Solana memecoin, and how do I check if it is coordinated?",
        "d": "A call is a public post turning attention to a token, and you check coordination by comparing the call's time with on-chain buys: wallets…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-copy-trade",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How does copy trading a wallet through a Telegram bot work?",
    "shortQ": "A copy trading bot watches a target wallet's transactions and mirrors its buys and sells in your bot wallet, usually with configurable size, slippage and filters, and may add a delay as it detects the trade. The copy executes later than the original and at a different price, so copying works best on liquid tokens and with limits on size, and it carries the original wallet's risks without its information.",
    "title": "Copy Trading via Telegram Bots | AutoCat",
    "desc": "A copy trading bot watches a target wallet's transactions and mirrors its buys and sells in your bot wallet, usually with configurable size, slippage and filters, and may add a delay as it detects…",
    "keywords": "crypto bot telegram copy trade, bots · telegram & trading bots, how does copy trading a wallet through a telegram bot work",
    "lede": "The bot detects the target's swap and replays a similar swap from your wallet, which is inherently a step behind.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A copy trading bot watches a target wallet's transactions and mirrors its buys and sells in your bot wallet, usually with configurable size, slippage and filters, and may add a delay as it detects the trade."
      },
      {
        "b": "Common trigger.",
        "t": "The copied trade executed at a worse price because the target's buy had already moved the pool."
      },
      {
        "b": "What fixes it.",
        "t": "Copy only liquid tokens and set clear size and slippage limits."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The bot detects the target's swap and replays a similar swap from your wallet, which is inherently a step behind."
        ],
        "code": {
          "lines": [
            "watch target wallet -> detect swap -> copy swap with your size",
            "// latency: price moved between target trade and yours",
            "// filters: min liquidity, max token age, slippage"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The copied trade executed at a worse price because the target's buy had already moved the pool.",
          "The target wallet sold a token and the copy bot's sell was too late.",
          "The user set size and slippage filters so the bot skipped low-liquidity tokens."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Copy only liquid tokens and set clear size and slippage limits.",
          "Expect price slippage and possible faster sells by the target.",
          "Understand the target's strategy by watching its history before copying."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does copy trading a wallet through a Telegram bot work?",
        "a": "A copy trading bot watches a target wallet's transactions and mirrors its buys and sells in your bot wallet, usually with configurable size, slippage and filters, and may add a delay as it detects the trade. The copy executes later than the original and at a different price, so copying works best on liquid tokens and with limits on size, and it carries the original wallet's risks without its information."
      },
      {
        "q": "Can copy trading be front-run?",
        "a": "The target trades first and others may also copy, so you may be late."
      },
      {
        "q": "Does the bot need the target's key?",
        "a": "No, it only watches the public wallet and trades from your wallet."
      },
      {
        "q": "Can I copy a wallet that is a deployer?",
        "a": "Copying a deployer is risky because its sells may dump the price."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/solana-memecoin-price-difference-wallets.html",
        "t": "Why does the same memecoin show different prices in different wallets?",
        "d": "Wallets and apps show different prices because each quotes from different pools, at different times, with different route fees and price…"
      },
      {
        "h": "/qa/solana-bonkbot-import-wallet-seed-risk.html",
        "t": "BONKbot or Trojan Bot asks to import my wallet — is giving a trading bot my seed phrase safe?",
        "d": "No — a Telegram trading bot that asks for a seed phrase holds your full key, so any bug, hack or fake bot drains the whole wallet; if you…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-rate-limited",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "Why does a Telegram bot say I am rate limited?",
    "shortQ": "Telegram enforces limits both on the bot's API calls and on a user's message frequency, so a bot that sends too many messages or receives too many commands returns errors or replies that you are rate limited. Wait for the cooldown, reduce repeated commands, and for your own bot apply queueing and per-user throttles to stay within Telegram's limits.",
    "title": "Telegram Bot Rate Limit Messages | AutoCat",
    "desc": "Telegram enforces limits both on the bot's API calls and on a user's message frequency, so a bot that sends too many messages or receives too many commands returns errors or replies that you are rate…",
    "keywords": "crypto bot telegram rate limited, bots · telegram & trading bots, why does a telegram bot say i am rate limited",
    "lede": "Telegram caps message sending per bot and per chat, and exceeding them leads to delays and 429 responses.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Telegram enforces limits both on the bot's API calls and on a user's message frequency, so a bot that sends too many messages or receives too many commands returns errors or replies that you are rate limited."
      },
      {
        "b": "Most common cause.",
        "t": "The user spammed the bot's buttons and it replied with a rate limit warning."
      },
      {
        "b": "The fix.",
        "t": "Wait for the cooldown before sending more commands."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Telegram caps message sending per bot and per chat, and exceeding them leads to delays and 429 responses."
        ],
        "code": {
          "lines": [
            "429: Too Many Requests -> retry_after seconds",
            "// own bot: queue + per-user throttle",
            "// broadcast: stay under 30 messages/sec globally"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user spammed the bot's buttons and it replied with a rate limit warning.",
          "The bot's broadcast exceeded 30 messages per second and Telegram throttled it.",
          "The bot implemented a per-user cooldown and the rate limits stopped."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Wait for the cooldown before sending more commands.",
          "Implement per-user throttling and a send queue in your bot.",
          "Keep global broadcast under Telegram's message rate."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a Telegram bot say I am rate limited?",
        "a": "Telegram enforces limits both on the bot's API calls and on a user's message frequency, so a bot that sends too many messages or receives too many commands returns errors or replies that you are rate limited. Wait for the cooldown, reduce repeated commands, and for your own bot apply queueing and per-user throttles to stay within Telegram's limits."
      },
      {
        "q": "What is the global limit?",
        "a": "Telegram recommends no more than about 30 messages per second globally for a bot."
      },
      {
        "q": "What is the per-chat limit?",
        "a": "There are limits around one message per second per chat and 20 messages per minute per group."
      },
      {
        "q": "What does 429 include?",
        "a": "It includes a retry_after field with the number of seconds to wait."
      }
    ],
    "links": [
      {
        "h": "/glossary/bundler.html",
        "t": "Bundler",
        "d": "A group of wallets that buys a launch in one transaction."
      },
      {
        "h": "/qa/crypto-telegram-fake-safeguard-bot-scam.html",
        "t": "Is a Telegram “safeguard” or “security” bot asking me to verify my wallet a scam?",
        "d": "Yes — Telegram has no official bot that checks your wallet or freezes an account; a bot claiming to be a safeguard, support or validator…"
      },
      {
        "h": "/qa/solana-memecoin-wash-volume-detection.html",
        "t": "How do I detect wash trading volume on a Solana memecoin?",
        "d": "Wash trading is fake volume created by wallets buying and selling to themselves or a linked group. On Solana it shows as repeated…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-fake-bot-impersonation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How do I spot a fake Telegram trading bot?",
    "shortQ": "Fake bots copy a popular bot's name, logo and commands to collect deposits or get you to import a wallet with funds, and they often ask for a deposit to a bot-provided wallet or a seed phrase. Verify the bot's official username from the project's website or verified channel, check the bot has a verified badge where applicable, and never deposit more than you are willing to lose with a bot.",
    "title": "Spotting Fake Telegram Trading Bots | AutoCat",
    "desc": "Fake bots copy a popular bot's name, logo and commands to collect deposits or get you to import a wallet with funds, and they often ask for a deposit to a bot-provided wallet or a seed phrase.",
    "keywords": "crypto bot telegram fake bot, bots · telegram & trading bots, how do i spot a fake telegram trading bot",
    "lede": "The fake bot sits behind a lookalike username and persuades you to use its wallet, so it can take deposits or keys.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Fake bots copy a popular bot's name, logo and commands to collect deposits or get you to import a wallet with funds, and they often ask for a deposit to a bot-provided wallet or a seed phrase."
      },
      {
        "b": "Why it happens.",
        "t": "A fake bot with a similar username asked for a deposit to unlock trading."
      },
      {
        "b": "What to do.",
        "t": "Get the bot's username from the project's official website or channel."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The fake bot sits behind a lookalike username and persuades you to use its wallet, so it can take deposits or keys."
        ],
        "code": {
          "lines": [
            "// verify",
            "official website / verified channel -> bot @username",
            "// red flags: asks seed, 'deposit to verify', unverified username",
            "// never: seed phrase to a bot"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A fake bot with a similar username asked for a deposit to unlock trading.",
          "The user verified the bot username from the official site and used the right bot.",
          "The bot asked for the wallet's seed phrase and the user refused."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Get the bot's username from the project's official website or channel.",
          "Check the bot's username for subtle character changes.",
          "Never send a seed phrase to a bot or deposit to unlock a withdrawal."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I spot a fake Telegram trading bot?",
        "a": "Fake bots copy a popular bot's name, logo and commands to collect deposits or get you to import a wallet with funds, and they often ask for a deposit to a bot-provided wallet or a seed phrase. Verify the bot's official username from the project's website or verified channel, check the bot has a verified badge where applicable, and never deposit more than you are willing to lose with a bot."
      },
      {
        "q": "Is a verified badge enough?",
        "a": "It helps, but some fake accounts still mimic names and logos; verify with the site."
      },
      {
        "q": "Do real bots ask for a seed?",
        "a": "No, a real bot generates a wallet and never needs your seed phrase."
      },
      {
        "q": "What if I deposited to a fake bot?",
        "a": "Report it to Telegram and the official project, and stop sending funds."
      }
    ],
    "links": [
      {
        "h": "/glossary/copy-trading.html",
        "t": "Copy trading",
        "d": "Following another wallet's trades, and the risks of doing it."
      },
      {
        "h": "/qa/solana-memecoin-priority-fee-setting-trade.html",
        "t": "How do I choose a priority fee for a memecoin trade on Solana?",
        "d": "Priority fee on Solana is set with setComputeUnitPrice in micro-lamports per compute unit and multiplies the compute unit limit. For a…"
      },
      {
        "h": "/qa/solana-sniper-activity-launch-cost-signal.html",
        "t": "How much does sniper activity cost a new Solana token, and is it a rug signal?",
        "d": "A sniper is a small tax on every permissionless launch — it buys in the first slots and sells into the first wave, and its exit is usually…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-polling-vs-webhook",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "Should a Telegram bot use long polling or a webhook?",
    "shortQ": "Long polling has your bot call getUpdates repeatedly, which is simpler and needs no public server, while a webhook has Telegram push updates to a public HTTPS endpoint, which is more efficient and lower latency. Use polling for development, local scripts or small bots, and a webhook for production bots that need to scale and respond quickly.",
    "title": "Telegram Bot: Polling vs Webhook | AutoCat",
    "desc": "Long polling has your bot call getUpdates repeatedly, which is simpler and needs no public server, while a webhook has Telegram push updates to a public HTTPS endpoint, which is more efficient and…",
    "keywords": "crypto bot telegram polling vs, bots · telegram & trading bots, should a telegram bot use long polling or a webhook",
    "lede": "Polling pulls updates from Telegram and webhook lets Telegram push them to your server, a tradeoff of simplicity against efficiency and latency.",
    "short": [
      {
        "b": "In short.",
        "t": "Long polling has your bot call getUpdates repeatedly, which is simpler and needs no public server, while a webhook has Telegram push updates to a public HTTPS endpoint, which is more efficient and lower latency."
      },
      {
        "b": "Usual trigger.",
        "t": "The bot had both a webhook set and polling running and Telegram returned a conflict error."
      },
      {
        "b": "How to resolve it.",
        "t": "Use polling in development and a webhook in production."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Polling pulls updates from Telegram and webhook lets Telegram push them to your server, a tradeoff of simplicity against efficiency and latency."
        ],
        "code": {
          "lines": [
            "polling: getUpdates(timeout=30) loop",
            "webhook: setWebhook(url, secret_token)",
            "// only one mode at a time; deleteWebhook before polling"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot had both a webhook set and polling running and Telegram returned a conflict error.",
          "The webhook was behind HTTPS and updates arrived instantly.",
          "The polling loop with a long timeout kept the bot responsive on a small server."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use polling in development and a webhook in production.",
          "Call deleteWebhook before switching to polling.",
          "Serve the webhook over HTTPS on a public domain."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should a Telegram bot use long polling or a webhook?",
        "a": "Long polling has your bot call getUpdates repeatedly, which is simpler and needs no public server, while a webhook has Telegram push updates to a public HTTPS endpoint, which is more efficient and lower latency. Use polling for development, local scripts or small bots, and a webhook for production bots that need to scale and respond quickly."
      },
      {
        "q": "What happens if both are used?",
        "a": "Telegram returns a 409 conflict; only one update method can be active."
      },
      {
        "q": "Is a webhook faster?",
        "a": "Yes, Telegram pushes the update immediately instead of waiting for the next poll."
      },
      {
        "q": "Can I use polling on a laptop?",
        "a": "Yes, polling without a public IP works well on a local machine."
      }
    ],
    "links": [
      {
        "h": "/glossary/copy-trading.html",
        "t": "Copy trading",
        "d": "Following another wallet's trades, and the risks of doing it."
      },
      {
        "h": "/qa/solana-memecoin-limit-order-no-trigger.html",
        "t": "Why didn't my Jupiter limit order on a memecoin trigger?",
        "d": "A limit order triggers only when the market price crosses its target price. For a memecoin, that fails most often because the target price…"
      },
      {
        "h": "/qa/solana-sniper-wallet-identify-first-buyers.html",
        "t": "How do I identify sniper wallets on a new Solana token?",
        "d": "Sniper wallets are the addresses that bought in the first slot or first few seconds of trading, often through a bot with high priority…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-setmycommands",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How do I register my Telegram bot's commands with setMyCommands?",
    "shortQ": "setMyCommands registers a list of commands with descriptions so Telegram shows them in the bot's menu, and you can set a default list or per-language and per-chat scopes. Commands must start with a slash, be lowercase and simple, and the menu appears when users type the slash in the chat.",
    "title": "Telegram setMyCommands Guide | AutoCat",
    "desc": "setMyCommands registers a list of commands with descriptions so Telegram shows them in the bot's menu, and you can set a default list or per-language and per-chat scopes.",
    "keywords": "crypto bot telegram setmycommands, bots · telegram & trading bots, how do i register my telegram bot's commands with setmycommands",
    "lede": "The command list is metadata Telegram displays in the menu, separate from your bot's handler code.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "setMyCommands registers a list of commands with descriptions so Telegram shows them in the bot's menu, and you can set a default list or per-language and per-chat scopes."
      },
      {
        "b": "Common trigger.",
        "t": "The bot menu showed no commands until setMyCommands was called after the update."
      },
      {
        "b": "What fixes it.",
        "t": "Call setMyCommands with lowercase command names and clear descriptions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The command list is metadata Telegram displays in the menu, separate from your bot's handler code."
        ],
        "code": {
          "lines": [
            "setMyCommands([{ command: 'start', description: 'Start the bot' }, { command: 'buy', description: 'Buy a token' }])",
            "// scopes: default, all_private_chats, all_group_chats, chat",
            "// getMyCommands to read back"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot menu showed no commands until setMyCommands was called after the update.",
          "The command description had uppercase or invalid characters and was rejected.",
          "The commands were set for a specific language and not shown to other users."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call setMyCommands with lowercase command names and clear descriptions.",
          "Keep the command list in sync with your handlers after updates.",
          "Use scopes to set different commands for private chats and groups."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I register my Telegram bot's commands with setMyCommands?",
        "a": "setMyCommands registers a list of commands with descriptions so Telegram shows them in the bot's menu, and you can set a default list or per-language and per-chat scopes. Commands must start with a slash, be lowercase and simple, and the menu appears when users type the slash in the chat."
      },
      {
        "q": "Are commands case sensitive?",
        "a": "They must be lowercase, 1-32 characters, using letters, digits and underscores."
      },
      {
        "q": "Can I set different commands per chat?",
        "a": "Yes, you can set commands for a specific chat with the scope parameter set to that chat."
      },
      {
        "q": "Does setting commands create handlers?",
        "a": "No, it only populates the menu; your code must handle each command."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/solana-memecoin-sell-into-bonding-curve.html",
        "t": "What happens when everyone sells into a bonding curve?",
        "d": "On a bonding curve, sells redeem tokens for the curve's real SOL reserve at the current curve price. As holders sell, the virtual SOL and…"
      },
      {
        "h": "/qa/solana-memecoin-dca-memecoin.html",
        "t": "Does DCA work for a new memecoin on Solana?",
        "d": "DCA (dollar-cost averaging) buys a fixed amount at set intervals through a program like Jupiter DCA. On a memecoin it only works while the…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-webhook-secret-token",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How do I secure a Telegram bot webhook with secret_token?",
    "shortQ": "When you call setWebhook you can pass a secret_token, and Telegram sends it in the X-Telegram-Bot-Api-Secret-Token header with every update so your server can reject requests that do not match. This stops random internet traffic from posting fake updates to your endpoint, and you should also restrict the path and use HTTPS.",
    "title": "Securing Telegram Webhook with secret_token | AutoCat",
    "desc": "When you call setWebhook you can pass a secret_token, and Telegram sends it in the X-Telegram-Bot-Api-Secret-Token header with every update so your server can reject requests that do not match.",
    "keywords": "crypto bot telegram webhook secret, bots · telegram & trading bots, how do i secure a telegram bot webhook with secret_token",
    "lede": "The secret token is a shared secret header that lets your webhook verify the request really came from Telegram.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When you call setWebhook you can pass a secret_token, and Telegram sends it in the X-Telegram-Bot-Api-Secret-Token header with every update so your server can reject requests that do not match."
      },
      {
        "b": "Most common cause.",
        "t": "The random scanner posted fake updates to the endpoint until the secret header check was added."
      },
      {
        "b": "The fix.",
        "t": "Pass a long random secret_token and verify the header on every request."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The secret token is a shared secret header that lets your webhook verify the request really came from Telegram."
        ],
        "code": {
          "lines": [
            "setWebhook(url, { secret_token: '<random-string>' })",
            "// verify header: X-Telegram-Bot-Api-Secret-Token == secret",
            "// reject other requests with 401"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The random scanner posted fake updates to the endpoint until the secret header check was added.",
          "The webhook verified the header on every request and rejected mismatches.",
          "The secret token contained invalid characters and setWebhook rejected it."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass a long random secret_token and verify the header on every request.",
          "Use a non-obvious webhook path and HTTPS.",
          "Rotate the secret by calling setWebhook again with a new value."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I secure a Telegram bot webhook with secret_token?",
        "a": "When you call setWebhook you can pass a secret_token, and Telegram sends it in the X-Telegram-Bot-Api-Secret-Token header with every update so your server can reject requests that do not match. This stops random internet traffic from posting fake updates to your endpoint, and you should also restrict the path and use HTTPS."
      },
      {
        "q": "What characters are allowed in secret_token?",
        "a": "The docs specify A-Z, a-z, 0-9, underscore and hyphen, up to 256 characters."
      },
      {
        "q": "Does Telegram sign updates?",
        "a": "It sends the secret header; the check is the main verification."
      },
      {
        "q": "Can I change the secret later?",
        "a": "Yes, calling setWebhook again with a new secret token rotates the value."
      }
    ],
    "links": [
      {
        "h": "/glossary/copy-trading.html",
        "t": "Copy trading",
        "d": "Following another wallet's trades, and the risks of doing it."
      },
      {
        "h": "/qa/solana-memecoin-holder-count-vs-price.html",
        "t": "Why is the holder count rising while the memecoin price is falling?",
        "d": "A rising holder count with a falling price is a classic distribution pattern: large holders sell into many small new buyers, who each hold…"
      },
      {
        "h": "/qa/solana-memecoin-liquidity-migration-buy.html",
        "t": "Should I buy a memecoin before or after its liquidity migrates?",
        "d": "Before migration a launchpad token trades on its bonding curve with deterministic pricing and a known remaining supply; at migration the…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-inline-keyboard-callback",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How do Telegram inline buttons and callback queries work?",
    "shortQ": "An inline keyboard attaches buttons to a message, and pressing one sends a callback_query update with the button's callback_data to your bot, which must answer the callback with answerCallbackQuery to stop the loading spinner. The callback_data is limited to 64 bytes, so use short ids and store the rest of the state on your server.",
    "title": "Telegram Inline Keyboard Callback Queries | AutoCat",
    "desc": "An inline keyboard attaches buttons to a message, and pressing one sends a callback_query update with the button's callback_data to your bot, which must answer the callback with answerCallbackQuery…",
    "keywords": "crypto bot telegram inline keyboard, bots · telegram & trading bots, how do telegram inline buttons and callback queries work",
    "lede": "Buttons carry a small callback_data payload, and the bot responds to the callback query to update the message or acknowledge it.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An inline keyboard attaches buttons to a message, and pressing one sends a callback_query update with the button's callback_data to your bot, which must answer the callback with answerCallbackQuery to stop the loading spinner."
      },
      {
        "b": "Why it happens.",
        "t": "The button showed a spinner because answerCallbackQuery was not called."
      },
      {
        "b": "What to do.",
        "t": "Keep callback_data short and store detailed state server-side."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Buttons carry a small callback_data payload, and the bot responds to the callback query to update the message or acknowledge it."
        ],
        "code": {
          "lines": [
            "reply_markup: { inline_keyboard: [[{ text: 'Buy', callback_data: 'buy:123' }]] }",
            "on callback_query -> answerCallbackQuery(id)",
            "// callback_data max 64 bytes"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The button showed a spinner because answerCallbackQuery was not called.",
          "The callback_data was too long with full token data and the API rejected the keyboard.",
          "The button's callback data contained an id that mapped to state on the server."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep callback_data short and store detailed state server-side.",
          "Always call answerCallbackQuery after handling a callback query.",
          "Use editMessageReplyMarkup or editMessageText to update the message after the click."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Telegram inline buttons and callback queries work?",
        "a": "An inline keyboard attaches buttons to a message, and pressing one sends a callback_query update with the button's callback_data to your bot, which must answer the callback with answerCallbackQuery to stop the loading spinner. The callback_data is limited to 64 bytes, so use short ids and store the rest of the state on your server."
      },
      {
        "q": "What is the callback_data limit?",
        "a": "64 bytes, which is why you should use short ids instead of full data."
      },
      {
        "q": "Can inline buttons work in channels?",
        "a": "Inline keyboards attach to messages sent by the bot; callback queries come from users in chats with the bot."
      },
      {
        "q": "How do I change the message after a click?",
        "a": "Call editMessageText or editMessageReplyMarkup with the chat and message id."
      }
    ],
    "links": [
      {
        "h": "/glossary/sniper-bot.html",
        "t": "Sniper bot",
        "d": "How sniper bots buy in the first block of a token launch."
      },
      {
        "h": "/qa/solana-memecoin-influencer-call-coordinated-wallets.html",
        "t": "What does a big account's 'call' do to a Solana memecoin, and how do I check if it is coordinated?",
        "d": "A call is a public post turning attention to a token, and you check coordination by comparing the call's time with on-chain buys: wallets…"
      },
      {
        "h": "/qa/solana-trojan-bot-mev-protect-slow.html",
        "t": "Why is Trojan Bot with MEV Protect on so much slower than a normal buy?",
        "d": "MEV Protect sends the trade privately through a Jito bundle or a shielded route instead of the public mempool, so it waits for a bundle to…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-channel-post-permission",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How does a bot get permission to post in a Telegram channel?",
    "shortQ": "A bot can post to a channel only when an administrator adds it to the channel as an admin with the post messages permission, and then it uses sendMessage or sendPhoto with the channel's id, such as a @username or numeric id. A bot cannot join channels on its own or post as a normal member, and channel ids for private channels start with -100.",
    "title": "Bot Channel Posting Permissions | AutoCat",
    "desc": "A bot can post to a channel only when an administrator adds it to the channel as an admin with the post messages permission, and then it uses sendMessage or sendPhoto with the channel's id, such as a…",
    "keywords": "crypto bot telegram channel post, bots · telegram & trading bots, how does a bot get permission to post in a telegram channel",
    "lede": "Channel posting requires the bot to be added as an admin with posting rights, after which it sends messages using the channel chat id.",
    "short": [
      {
        "b": "In short.",
        "t": "A bot can post to a channel only when an administrator adds it to the channel as an admin with the post messages permission, and then it uses sendMessage or sendPhoto with the channel's id, such as a @username or numeric id."
      },
      {
        "b": "Usual trigger.",
        "t": "The bot was added as a member but not an admin and the post failed with a permission error."
      },
      {
        "b": "How to resolve it.",
        "t": "Add the bot to the channel as an admin with the post messages permission."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Channel posting requires the bot to be added as an admin with posting rights, after which it sends messages using the channel chat id."
        ],
        "code": {
          "lines": [
            "channel admin -> Add bot as administrator -> Post messages",
            "sendMessage(chat_id: '@channelusername' or '-100...', text)",
            "// private channel: chat id starts with -100"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot was added as a member but not an admin and the post failed with a permission error.",
          "The channel id was wrong for a private channel and the message went nowhere.",
          "The bot posted with a delay from the rate limit during a broadcast."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add the bot to the channel as an admin with the post messages permission.",
          "Use the correct chat id, @username for public channels or -100... for private.",
          "Throttle posts to stay within Telegram's rate limits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a bot get permission to post in a Telegram channel?",
        "a": "A bot can post to a channel only when an administrator adds it to the channel as an admin with the post messages permission, and then it uses sendMessage or sendPhoto with the channel's id, such as a @username or numeric id. A bot cannot join channels on its own or post as a normal member, and channel ids for private channels start with -100."
      },
      {
        "q": "Can the bot post without admin rights?",
        "a": "No, posting to a channel requires it to be an admin with permission."
      },
      {
        "q": "How do I find a private channel's id?",
        "a": "Forward a message to a helper bot or call getUpdates after the bot is admin."
      },
      {
        "q": "Is posting automated allowed?",
        "a": "You need the channel owner's consent and should respect Telegram's rules."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/solana-memecoin-holder-count-vs-price.html",
        "t": "Why is the holder count rising while the memecoin price is falling?",
        "d": "A rising holder count with a falling price is a classic distribution pattern: large holders sell into many small new buyers, who each hold…"
      },
      {
        "h": "/qa/solana-sniper-wallet-funder-trace.html",
        "t": "How do I trace which wallet funded a Solana sniper or early buyer?",
        "d": "Walk the sniper wallet back to its very first transaction with getSignaturesForAddress, then read the incoming SOL transfer or the fee…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-price-alert-bot",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How do I build a price alert Telegram bot?",
    "shortQ": "A price alert bot stores users' alert conditions such as a token mint, a target price and direction, then a scheduled worker polls or subscribes to a price source like a DEX API or RPC and sends a Telegram message when the condition is met. Keep per-user state in a database, dedupe alerts with cooldowns, and respect the price API's rate limits by batching requests.",
    "title": "Building a Telegram Price Alert Bot | AutoCat",
    "desc": "A price alert bot stores users' alert conditions such as a token mint, a target price and direction, then a scheduled worker polls or subscribes to a price source like a DEX API or RPC and sends a…",
    "keywords": "crypto bot telegram price alert, bots · telegram & trading bots, how do i build a price alert telegram bot",
    "lede": "The bot combines a condition store, a price feed and a Telegram sender, checking conditions on a schedule or on price events.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A price alert bot stores users' alert conditions such as a token mint, a target price and direction, then a scheduled worker polls or subscribes to a price source like a DEX API or RPC and sends a Telegram message when the condition is met."
      },
      {
        "b": "Common trigger.",
        "t": "The alerts fired repeatedly because there was no cooldown or triggered flag."
      },
      {
        "b": "What fixes it.",
        "t": "Store alerts in a database and mark them triggered with a cooldown."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The bot combines a condition store, a price feed and a Telegram sender, checking conditions on a schedule or on price events."
        ],
        "code": {
          "lines": [
            "store alert: { chatId, mint, target, direction, cooldown }",
            "worker: fetch prices batch -> compare -> sendMessage",
            "// dedupe: mark triggered, cool down"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The alerts fired repeatedly because there was no cooldown or triggered flag.",
          "The bot polled the price API per user and hit the rate limit.",
          "The worker batched price requests and reduced the API calls."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Store alerts in a database and mark them triggered with a cooldown.",
          "Batch price requests for many tokens instead of one request per alert.",
          "Let users set the direction and cooldown to avoid spam."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I build a price alert Telegram bot?",
        "a": "A price alert bot stores users' alert conditions such as a token mint, a target price and direction, then a scheduled worker polls or subscribes to a price source like a DEX API or RPC and sends a Telegram message when the condition is met. Keep per-user state in a database, dedupe alerts with cooldowns, and respect the price API's rate limits by batching requests."
      },
      {
        "q": "What price source should I use?",
        "a": "A DEX price API or on-chain quotes for the token's pools, with caching."
      },
      {
        "q": "How often should I check?",
        "a": "Every 15 to 60 seconds is typical and balances freshness against rate limits."
      },
      {
        "q": "Can I use websocket prices?",
        "a": "Yes, for frequently traded tokens a price stream can reduce polling."
      }
    ],
    "links": [
      {
        "h": "/glossary/copy-trading.html",
        "t": "Copy trading",
        "d": "Following another wallet's trades, and the risks of doing it."
      },
      {
        "h": "/qa/solana-memecoin-token-age-filter.html",
        "t": "How do I filter Solana memecoins by token age?",
        "d": "A token's age is the time since its first pool (pairCreatedAt on DexScreener) or its creation transaction. Many rugs happen in the first…"
      },
      {
        "h": "/qa/solana-memecoin-slippage-setting-percent.html",
        "t": "What slippage should I set for a Solana memecoin trade?",
        "d": "Slippage on a memecoin should be just enough to cover the expected price movement and fees, not a large round number. Volatile launches…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-message-rate-limits",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "What are Telegram's message rate limits for bots?",
    "shortQ": "Telegram advises bots to send no more than about 30 messages per second overall, around 20 messages per minute to the same group and roughly one message per second per chat, and exceeding the limits yields 429 errors with a retry_after value. For broadcasts or alerts use a queue and spread sends over time, especially to large groups or channels.",
    "title": "Telegram Bot Message Rate Limits | AutoCat",
    "desc": "Telegram advises bots to send no more than about 30 messages per second overall, around 20 messages per minute to the same group and roughly one message per second per chat, and exceeding the limits…",
    "keywords": "crypto bot telegram message rate, bots · telegram & trading bots, what are telegram's message rate limits for bots",
    "lede": "The limits apply globally and per chat, so a bot broadcasting to thousands of users must pace its sends.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Telegram advises bots to send no more than about 30 messages per second overall, around 20 messages per minute to the same group and roughly one message per second per chat, and exceeding the limits yields 429 errors with a retry_after value."
      },
      {
        "b": "Most common cause.",
        "t": "The bot broadcast to all users at once and hit 429 errors."
      },
      {
        "b": "The fix.",
        "t": "Queue broadcasts and pace them under the global limit."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The limits apply globally and per chat, so a bot broadcasting to thousands of users must pace its sends."
        ],
        "code": {
          "lines": [
            "global: ~30 msg/sec",
            "per group: ~20 msg/min; per chat: ~1 msg/sec",
            "// 429 -> wait retry_after then continue the queue"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot broadcast to all users at once and hit 429 errors.",
          "A queue with delays delivered the full broadcast over several minutes.",
          "The group got flooded and Telegram throttled the bot's messages to it."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Queue broadcasts and pace them under the global limit.",
          "Throttle messages per chat and per group.",
          "Honor retry_after on 429 and resume the queue."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are Telegram's message rate limits for bots?",
        "a": "Telegram advises bots to send no more than about 30 messages per second overall, around 20 messages per minute to the same group and roughly one message per second per chat, and exceeding the limits yields 429 errors with a retry_after value. For broadcasts or alerts use a queue and spread sends over time, especially to large groups or channels."
      },
      {
        "q": "What does retry_after mean?",
        "a": "It is the number of seconds to wait before retrying after a 429."
      },
      {
        "q": "Can I exceed the limit briefly?",
        "a": "Short bursts may pass but sustained sending above the limits gets throttled."
      },
      {
        "q": "Is the limit different for channels?",
        "a": "Channels are subject to similar message rate limits as chats for bots."
      }
    ],
    "links": [
      {
        "h": "/glossary/bundler.html",
        "t": "Bundler",
        "d": "A group of wallets that buys a launch in one transaction."
      },
      {
        "h": "/qa/solana-memecoin-limit-order-no-trigger.html",
        "t": "Why didn't my Jupiter limit order on a memecoin trigger?",
        "d": "A limit order triggers only when the market price crosses its target price. For a memecoin, that fails most often because the target price…"
      },
      {
        "h": "/qa/solana-bonkbot-import-wallet-seed-risk.html",
        "t": "BONKbot or Trojan Bot asks to import my wallet — is giving a trading bot my seed phrase safe?",
        "d": "No — a Telegram trading bot that asks for a seed phrase holds your full key, so any bug, hack or fake bot drains the whole wallet; if you…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-conversation-state",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How do I keep conversation state in a Telegram bot?",
    "shortQ": "Telegram is stateless, so a multi-step flow such as asking for an amount then a token needs the bot to store the user's partial state in a database or cache keyed by user id or chat id. Store a state machine per user, include a step and any values, and handle timeouts or a /cancel command so users can reset the flow.",
    "title": "Keeping Conversation State in Telegram Bots | AutoCat",
    "desc": "Telegram is stateless, so a multi-step flow such as asking for an amount then a token needs the bot to store the user's partial state in a database or cache keyed by user id or chat id.",
    "keywords": "crypto bot telegram conversation state, bots · telegram & trading bots, how do i keep conversation state in a telegram bot",
    "lede": "The bot has to remember where each user is in a flow by storing state itself, since Telegram only sends individual updates.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Telegram is stateless, so a multi-step flow such as asking for an amount then a token needs the bot to store the user's partial state in a database or cache keyed by user id or chat id."
      },
      {
        "b": "Why it happens.",
        "t": "The bot forgot the user's step after a restart and the flow broke."
      },
      {
        "b": "What to do.",
        "t": "Store state per user or chat in a persistent store."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The bot has to remember where each user is in a flow by storing state itself, since Telegram only sends individual updates."
        ],
        "code": {
          "lines": [
            "state[userId] = { step: 'await_amount', mint: '...' }",
            "// on message: route by state step; /cancel resets",
            "// DB or Redis instead of in-memory for scaling"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot forgot the user's step after a restart and the flow broke.",
          "State stored per chat id worked for private chats and groups.",
          "The user started a second flow while the first was open and the state was overwritten without warning."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Store state per user or chat in a persistent store.",
          "Add a cancel command and a timeout for stale state.",
          "Handle overlapping flows by asking the user to finish or cancel."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I keep conversation state in a Telegram bot?",
        "a": "Telegram is stateless, so a multi-step flow such as asking for an amount then a token needs the bot to store the user's partial state in a database or cache keyed by user id or chat id. Store a state machine per user, include a step and any values, and handle timeouts or a /cancel command so users can reset the flow."
      },
      {
        "q": "Why is state needed?",
        "a": "Each update is independent, so the bot must remember the user's progress."
      },
      {
        "q": "Should I key by user or chat?",
        "a": "Key by user id for private flows and consider chat id for group commands."
      },
      {
        "q": "Is in-memory state okay?",
        "a": "Only for development; it is lost on restart and not shared across instances."
      }
    ],
    "links": [
      {
        "h": "/glossary/sniper-bot.html",
        "t": "Sniper bot",
        "d": "How sniper bots buy in the first block of a token launch."
      },
      {
        "h": "/qa/solana-bonkbot-buy-failed-slippage.html",
        "t": "Why does BONKbot say my buy failed because of slippage or “too much slippage”?",
        "d": "BONKbot sends a swap with a fixed slippage ceiling; on a fast or thin pool the price moves past it before the transaction lands and the…"
      },
      {
        "h": "/qa/solana-sniper-wallet-funder-trace.html",
        "t": "How do I trace which wallet funded a Solana sniper or early buyer?",
        "d": "Walk the sniper wallet back to its very first transaction with getSignaturesForAddress, then read the incoming SOL transfer or the fee…"
      }
    ]
  },
  {
    "slug": "crypto-bot-sniper-jito-bundle",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How do sniper bots use Jito bundles and tips?",
    "shortQ": "Jito bundles group several Solana transactions that execute atomically and are included by Jito validators, so a sniper can combine its buy with other steps and pay a tip to be included early in the block. The tip goes to the validator as an auction bid, so a higher tip improves landing chances in a competitive snipe, but it also raises the cost of every trade.",
    "title": "Sniper Bots: Jito Bundles and Tips | AutoCat",
    "desc": "Jito bundles group several Solana transactions that execute atomically and are included by Jito validators, so a sniper can combine its buy with other steps and pay a tip to be included early in the…",
    "keywords": "crypto bot sniper jito bundle, bots · telegram & trading bots, how do sniper bots use jito bundles and tips",
    "lede": "A bundle is an atomic group sent to Jito with a tip to the validator, which is how snipers try to get their buy into the first block.",
    "short": [
      {
        "b": "In short.",
        "t": "Jito bundles group several Solana transactions that execute atomically and are included by Jito validators, so a sniper can combine its buy with other steps and pay a tip to be included early in the block."
      },
      {
        "b": "Usual trigger.",
        "t": "The snipe failed because the tip was low and another bundle won the auction."
      },
      {
        "b": "How to resolve it.",
        "t": "Set the tip based on the competition and the trade size."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "A bundle is an atomic group sent to Jito with a tip to the validator, which is how snipers try to get their buy into the first block."
        ],
        "code": {
          "lines": [
            "sendBundle([tx1, tx2]) + tip transfer to Jito tip account",
            "// atomic execution; auction decides inclusion",
            "// tip = cost of priority in the block"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The snipe failed because the tip was low and another bundle won the auction.",
          "The bundle's transactions were atomic and did not partially execute.",
          "Jito was down and the bot fell back to a normal send."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set the tip based on the competition and the trade size.",
          "Handle Jito outages and bundle failures with a fallback.",
          "Remember the tip adds cost to every snipe, which hurts small trades."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do sniper bots use Jito bundles and tips?",
        "a": "Jito bundles group several Solana transactions that execute atomically and are included by Jito validators, so a sniper can combine its buy with other steps and pay a tip to be included early in the block. The tip goes to the validator as an auction bid, so a higher tip improves landing chances in a competitive snipe, but it also raises the cost of every trade."
      },
      {
        "q": "What is a Jito bundle?",
        "a": "It is an ordered group of transactions executed atomically by Jito validators."
      },
      {
        "q": "Is the bundle guaranteed to land?",
        "a": "No, inclusion depends on the tip auction and the validator's block building."
      },
      {
        "q": "Can a bundle be front-run?",
        "a": "Bundles are designed to prevent front-running within the bundle order."
      }
    ],
    "links": [
      {
        "h": "/glossary/bundler.html",
        "t": "Bundler",
        "d": "A group of wallets that buys a launch in one transaction."
      },
      {
        "h": "/qa/solana-memecoin-influencer-call-coordinated-wallets.html",
        "t": "What does a big account's 'call' do to a Solana memecoin, and how do I check if it is coordinated?",
        "d": "A call is a public post turning attention to a token, and you check coordination by comparing the call's time with on-chain buys: wallets…"
      },
      {
        "h": "/qa/solana-memecoin-holder-count-vs-price.html",
        "t": "Why is the holder count rising while the memecoin price is falling?",
        "d": "A rising holder count with a falling price is a classic distribution pattern: large holders sell into many small new buyers, who each hold…"
      }
    ]
  },
  {
    "slug": "crypto-bot-pumpfun-sniper-risks",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "What are the risks of using a sniper bot on pump.fun tokens?",
    "shortQ": "Sniper bots try to buy a token at launch before others, but launching tokens include ones set to trap snipers with high sell taxes, dev dumps, mint revokes and concentrated bundles, so early buys can be unsellable or immediately down. The bot's speed is not an edge if the token is a rug, and the fees and tips per attempt add up quickly.",
    "title": "Sniper Bot Risks on pump.fun Tokens | AutoCat",
    "desc": "Sniper bots try to buy a token at launch before others, but launching tokens include ones set to trap snipers with high sell taxes, dev dumps, mint revokes and concentrated bundles, so early buys can…",
    "keywords": "crypto bot pumpfun sniper risks, bots · telegram & trading bots, what are the risks of using a sniper bot on pump.fun tokens",
    "lede": "Sniping buys the earliest and least-information point of a token, where scams and sell restrictions are most common.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Sniper bots try to buy a token at launch before others, but launching tokens include ones set to trap snipers with high sell taxes, dev dumps, mint revokes and concentrated bundles, so early buys can be unsellable or immediately down."
      },
      {
        "b": "Common trigger.",
        "t": "The sniped token had a sell tax that locked the position."
      },
      {
        "b": "What fixes it.",
        "t": "Check the token contract for mint authority, freeze authority and sell tax before buying."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Sniping buys the earliest and least-information point of a token, where scams and sell restrictions are most common."
        ],
        "code": {
          "lines": [
            "// sniper risks",
            "honeypot / high sell tax, dev bundle dump, mint still active",
            "// cost: tip + fee per attempt regardless of outcome"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The sniped token had a sell tax that locked the position.",
          "The dev's bundle sold on the snipers right after launch.",
          "The bot paid tips on several failed launch attempts."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the token contract for mint authority, freeze authority and sell tax before buying.",
          "Size sniper positions small enough to lose and check the dev's holdings.",
          "Count the tip and fee cost of failed attempts."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the risks of using a sniper bot on pump.fun tokens?",
        "a": "Sniper bots try to buy a token at launch before others, but launching tokens include ones set to trap snipers with high sell taxes, dev dumps, mint revokes and concentrated bundles, so early buys can be unsellable or immediately down. The bot's speed is not an edge if the token is a rug, and the fees and tips per attempt add up quickly."
      },
      {
        "q": "Can a sniper avoid honeypots?",
        "a": "Not always; a contract can change behaviour after launch, so post-buy sell checks matter."
      },
      {
        "q": "Do all snipes fail?",
        "a": "No, but the earliest buys include the highest share of scams and traps."
      },
      {
        "q": "Is sniping profitable overall?",
        "a": "Most retail snipers lose after tips, fees and the tokens that dump."
      }
    ],
    "links": [
      {
        "h": "/glossary/sniper-bot.html",
        "t": "Sniper bot",
        "d": "How sniper bots buy in the first block of a token launch."
      },
      {
        "h": "/qa/solana-memecoin-price-difference-wallets.html",
        "t": "Why does the same memecoin show different prices in different wallets?",
        "d": "Wallets and apps show different prices because each quotes from different pools, at different times, with different route fees and price…"
      },
      {
        "h": "/qa/solana-sniper-activity-launch-cost-signal.html",
        "t": "How much does sniper activity cost a new Solana token, and is it a rug signal?",
        "d": "A sniper is a small tax on every permissionless launch — it buys in the first slots and sells into the first wave, and its exit is usually…"
      }
    ]
  },
  {
    "slug": "crypto-bot-solana-triangle-arbitrage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How does a Solana triangular arbitrage bot work?",
    "shortQ": "A triangular arbitrage bot looks for a cycle of three swaps such as A to B to C to A where the ending amount exceeds the start, builds the three swaps into one atomic transaction with quotes for each leg, and sends it with a priority fee or bundle. The trade must include all pool fees and slippage, and the three legs execute in one transaction so either the whole cycle completes or it reverts.",
    "title": "Solana Triangular Arbitrage Bot Explained | AutoCat",
    "desc": "A triangular arbitrage bot looks for a cycle of three swaps such as A to B to C to A where the ending amount exceeds the start, builds the three swaps into one atomic transaction with quotes for each…",
    "keywords": "crypto bot solana triangle arbitrage, bots · telegram & trading bots, how does a solana triangular arbitrage bot work",
    "lede": "The bot quotes a cycle across pools and submits it atomically so all three swaps succeed together or none do.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A triangular arbitrage bot looks for a cycle of three swaps such as A to B to C to A where the ending amount exceeds the start, builds the three swaps into one atomic transaction with quotes for each leg, and sends it with a priority fee or bundle."
      },
      {
        "b": "Most common cause.",
        "t": "The cycle was profitable on quotes but a pool moved before execution and the transaction reverted."
      },
      {
        "b": "The fix.",
        "t": "Include all pool fees and a slippage buffer in profitability checks."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The bot quotes a cycle across pools and submits it atomically so all three swaps succeed together or none do."
        ],
        "code": {
          "lines": [
            "cycle: A->B (pool1), B->C (pool2), C->A (pool3)",
            "profit = amountOut - amountIn - fees",
            "// one tx: all three swaps, revert if unprofitable"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The cycle was profitable on quotes but a pool moved before execution and the transaction reverted.",
          "The bot included priority fees that consumed the small arbitrage profit.",
          "The transaction failed atomically and only the fee was lost."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Include all pool fees and a slippage buffer in profitability checks.",
          "Send the cycle atomically so a failed leg reverts the whole trade.",
          "Account for priority fees and compute cost before treating a cycle as profitable."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Solana triangular arbitrage bot work?",
        "a": "A triangular arbitrage bot looks for a cycle of three swaps such as A to B to C to A where the ending amount exceeds the start, builds the three swaps into one atomic transaction with quotes for each leg, and sends it with a priority fee or bundle. The trade must include all pool fees and slippage, and the three legs execute in one transaction so either the whole cycle completes or it reverts."
      },
      {
        "q": "Is triangular arbitrage risk-free?",
        "a": "Execution risk and fees can turn a quoted profit into a loss if the trade reverts or the price moves."
      },
      {
        "q": "Why do bots use atomic transactions?",
        "a": "So no partial cycle can leave you holding an unwanted intermediate token."
      },
      {
        "q": "Can retail compete?",
        "a": "Highly competitive; latency and fee advantages matter more than the strategy itself."
      }
    ],
    "links": [
      {
        "h": "/glossary/sniper-bot.html",
        "t": "Sniper bot",
        "d": "How sniper bots buy in the first block of a token launch."
      },
      {
        "h": "/qa/solana-bonkbot-buy-failed-slippage.html",
        "t": "Why does BONKbot say my buy failed because of slippage or “too much slippage”?",
        "d": "BONKbot sends a swap with a fixed slippage ceiling; on a fast or thin pool the price moves past it before the transaction lands and the…"
      },
      {
        "h": "/qa/solana-sniper-wallet-funder-trace.html",
        "t": "How do I trace which wallet funded a Solana sniper or early buyer?",
        "d": "Walk the sniper wallet back to its very first transaction with getSignaturesForAddress, then read the incoming SOL transfer or the fee…"
      }
    ]
  },
  {
    "slug": "crypto-bot-arbitrage-fees-slippage-loss",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "Why do most arbitrage bots lose money after fees?",
    "shortQ": "Quoted arbitrage spreads look larger than they are because fees, price impact, priority fees, failed transaction costs and the speed of competing bots all take a cut, and the pool state can change before execution. A bot that does not model every cost and does not simulate the trade on current state will show paper profits while losing money on failed attempts and reverted transactions.",
    "title": "Why Arbitrage Bots Lose After Fees | AutoCat",
    "desc": "Quoted arbitrage spreads look larger than they are because fees, price impact, priority fees, failed transaction costs and the speed of competing bots all take a cut, and the pool state can change…",
    "keywords": "crypto bot arbitrage fees slippage, bots · telegram & trading bots, why do most arbitrage bots lose money after fees",
    "lede": "The visible price gap is gross profit; after pool fees, slippage, gas and failed attempts, many apparent arbitrages are negative.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Quoted arbitrage spreads look larger than they are because fees, price impact, priority fees, failed transaction costs and the speed of competing bots all take a cut, and the pool state can change before execution."
      },
      {
        "b": "Why it happens.",
        "t": "The bot's gross spread was 0.3 percent and the pool fees plus priority fee were 0.4 percent."
      },
      {
        "b": "What to do.",
        "t": "Model pool fees, slippage, priority fees and failed transaction costs."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The visible price gap is gross profit; after pool fees, slippage, gas and failed attempts, many apparent arbitrages are negative."
        ],
        "code": {
          "lines": [
            "net = grossSpread - poolFees - slippage - priorityFee - failedTxFees",
            "// simulate on current state; count reverted attempts",
            "// competition closes the gap fast"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot's gross spread was 0.3 percent and the pool fees plus priority fee were 0.4 percent.",
          "Failed transactions cost fees on every reverted attempt and wiped out the strategy.",
          "The pool moved between quote and execution and the trade reverted."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Model pool fees, slippage, priority fees and failed transaction costs.",
          "Simulate against current state before sending.",
          "Only execute when net profit after all costs is clearly positive."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do most arbitrage bots lose money after fees?",
        "a": "Quoted arbitrage spreads look larger than they are because fees, price impact, priority fees, failed transaction costs and the speed of competing bots all take a cut, and the pool state can change before execution. A bot that does not model every cost and does not simulate the trade on current state will show paper profits while losing money on failed attempts and reverted transactions."
      },
      {
        "q": "Are arbitrage bots a scam if they lose money?",
        "a": "Losing to costs is normal market competition, but claims of guaranteed arbitrage profits are a scam."
      },
      {
        "q": "How do I check if a bot is viable?",
        "a": "Simulate or paper trade with all costs and count failed transactions."
      },
      {
        "q": "Does priority fee matter?",
        "a": "Yes, it is often the largest cost for small arbitrage trades."
      }
    ],
    "links": [
      {
        "h": "/glossary/bundler.html",
        "t": "Bundler",
        "d": "A group of wallets that buys a launch in one transaction."
      },
      {
        "h": "/qa/solana-sniper-sold-or-still-holding.html",
        "t": "How do I tell a Solana sniper that already sold from one that is still holding?",
        "d": "Read each first-slot wallet's current token balance for the mint with getTokenAccountsByOwner: a zero balance means it sold, and its sell…"
      },
      {
        "h": "/qa/solana-memecoin-price-difference-wallets.html",
        "t": "Why does the same memecoin show different prices in different wallets?",
        "d": "Wallets and apps show different prices because each quotes from different pools, at different times, with different route fees and price…"
      }
    ]
  },
  {
    "slug": "crypto-bot-copy-trade-wallet-latency",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "Why does copy trading a wallet lag behind the original?",
    "shortQ": "A copy bot detects the target wallet's confirmed transaction, then builds and sends its own, so the copy executes one or more blocks later at a different price, and other copy bots do the same. On thin or fast-moving tokens that lag can mean a much worse entry or being the exit liquidity for the target, so filter for liquidity and size and accept that you will not match the price.",
    "title": "Copy Trading Latency: Why You Are Behind | AutoCat",
    "desc": "A copy bot detects the target wallet's confirmed transaction, then builds and sends its own, so the copy executes one or more blocks later at a different price, and other copy bots do the same.",
    "keywords": "crypto bot copy trade wallet, bots · telegram & trading bots, why does copy trading a wallet lag behind the original",
    "lede": "The copy is a reaction to an already-mined transaction, so latency and competing copiers push the price before your trade lands.",
    "short": [
      {
        "b": "In short.",
        "t": "A copy bot detects the target wallet's confirmed transaction, then builds and sends its own, so the copy executes one or more blocks later at a different price, and other copy bots do the same."
      },
      {
        "b": "Usual trigger.",
        "t": "The copied buy filled 15 percent higher after the target's buy moved the pool."
      },
      {
        "b": "How to resolve it.",
        "t": "Set liquidity minimums and slippage limits to avoid copying thin tokens."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The copy is a reaction to an already-mined transaction, so latency and competing copiers push the price before your trade lands."
        ],
        "code": {
          "lines": [
            "target tx mined -> bot detects -> quote -> your tx lands later",
            "// price impact of the target's own trade + copiers",
            "// slippage and filters matter"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The copied buy filled 15 percent higher after the target's buy moved the pool.",
          "The target sold and the copy's sell landed too late and at a lower price.",
          "The bot filtered low-liquidity tokens and avoided the worst lag."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set liquidity minimums and slippage limits to avoid copying thin tokens.",
          "Understand the target's holding period and whether it front-runs its own copiers.",
          "Track the difference between the target's execution price and yours."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does copy trading a wallet lag behind the original?",
        "a": "A copy bot detects the target wallet's confirmed transaction, then builds and sends its own, so the copy executes one or more blocks later at a different price, and other copy bots do the same. On thin or fast-moving tokens that lag can mean a much worse entry or being the exit liquidity for the target, so filter for liquidity and size and accept that you will not match the price."
      },
      {
        "q": "Can a copy bot match the target price?",
        "a": "No, it trades after the target, so the price has already moved."
      },
      {
        "q": "Does copying a large wallet work?",
        "a": "Large wallets move markets, so following them late is especially costly."
      },
      {
        "q": "Are copy trading bots profitable?",
        "a": "Some traders profit on liquid tokens, but many lose to lag and fees."
      }
    ],
    "links": [
      {
        "h": "/glossary/copy-trading.html",
        "t": "Copy trading",
        "d": "Following another wallet's trades, and the risks of doing it."
      },
      {
        "h": "/qa/solana-memecoin-round-trip-tax-cost.html",
        "t": "What is the real cost of a memecoin round trip (buy then sell)?",
        "d": "A round trip (buy then sell) costs both legs' pool fees, price impact twice, the network fee on both transactions (base plus priority), any…"
      },
      {
        "h": "/qa/solana-memecoin-snipe-first-block-slippage.html",
        "t": "Why do launch snipes often fail with slippage errors?",
        "d": "In the first block of a launch, many bots buy at the same time, so the curve price can move between your quote and your transaction…"
      }
    ]
  },
  {
    "slug": "crypto-bot-store-api-keys-securely",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How should a trading bot store API keys and private keys?",
    "shortQ": "A trading bot's exchange API keys and wallet private keys should live in environment variables or a secrets manager on the server, never in code, source control or logs, with API keys restricted to the permissions needed, withdrawal disabled and an IP allowlist set. For wallet keys, prefer signing through a hardware or remote signer so the raw key never touches the bot's hot path.",
    "title": "Storing Bot API Keys and Private Keys | AutoCat",
    "desc": "A trading bot's exchange API keys and wallet private keys should live in environment variables or a secrets manager on the server, never in code, source control or logs, with API keys restricted to…",
    "keywords": "crypto bot store api keys, bots · telegram & trading bots, how should a trading bot store api keys and private keys",
    "lede": "Secrets on the bot server are high-value targets, so least-privilege keys, secret managers and a remote signer reduce the blast radius.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A trading bot's exchange API keys and wallet private keys should live in environment variables or a secrets manager on the server, never in code, source control or logs, with API keys restricted to the permissions needed, withdrawal disabled and an IP allowlist set."
      },
      {
        "b": "Common trigger.",
        "t": "An API key with withdrawal permission was leaked and funds were moved."
      },
      {
        "b": "What fixes it.",
        "t": "Store secrets in environment variables or a secrets manager, never in source control."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Secrets on the bot server are high-value targets, so least-privilege keys, secret managers and a remote signer reduce the blast radius."
        ],
        "code": {
          "lines": [
            "// do",
            "env vars / secrets manager, read-only or trade-only API key, IP allowlist",
            "// don't",
            "keys in repo, logs, screenshots, or chat messages"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An API key with withdrawal permission was leaked and funds were moved.",
          "The key was moved to a secrets manager and the repo history was scrubbed.",
          "The bot signed through a hardware signer and the private key was never on the server."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Store secrets in environment variables or a secrets manager, never in source control.",
          "Create exchange API keys with trade-only permissions and IP allowlists.",
          "Use a hardware or remote signer for wallet keys on important accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should a trading bot store API keys and private keys?",
        "a": "A trading bot's exchange API keys and wallet private keys should live in environment variables or a secrets manager on the server, never in code, source control or logs, with API keys restricted to the permissions needed, withdrawal disabled and an IP allowlist set. For wallet keys, prefer signing through a hardware or remote signer so the raw key never touches the bot's hot path."
      },
      {
        "q": "Should I disable withdrawals on API keys?",
        "a": "Yes, a trading bot only needs trade permissions, not withdrawal."
      },
      {
        "q": "Can I put keys in Docker env?",
        "a": "Environment variables in the container are better than code, though a secrets manager is safer."
      },
      {
        "q": "What if a key leaks?",
        "a": "Revoke it immediately on the exchange, rotate, and check the account activity."
      }
    ],
    "links": [
      {
        "h": "/glossary/mev-sandwich.html",
        "t": "MEV sandwich",
        "d": "How priority ordering lets a searcher sandwich a swap."
      },
      {
        "h": "/qa/solana-sniper-wallet-funder-trace.html",
        "t": "How do I trace which wallet funded a Solana sniper or early buyer?",
        "d": "Walk the sniper wallet back to its very first transaction with getSignaturesForAddress, then read the incoming SOL transfer or the fee…"
      },
      {
        "h": "/qa/solana-memecoin-price-difference-wallets.html",
        "t": "Why does the same memecoin show different prices in different wallets?",
        "d": "Wallets and apps show different prices because each quotes from different pools, at different times, with different route fees and price…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-getupdates-offset",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How does the offset in Telegram's getUpdates work?",
    "shortQ": "getUpdates returns pending updates and the offset parameter tells Telegram which update id to start from, so passing the last update_id plus one confirms all earlier updates and prevents fetching them again. A polling bot tracks the highest update_id it has processed and passes it plus one on the next call, and uses a timeout for long polling.",
    "title": "Telegram getUpdates Offset Explained | AutoCat",
    "desc": "getUpdates returns pending updates and the offset parameter tells Telegram which update id to start from, so passing the last update_id plus one confirms all earlier updates and prevents fetching…",
    "keywords": "crypto bot telegram getupdates offset, bots · telegram & trading bots, how does the offset in telegram's getupdates work",
    "lede": "The offset confirms updates as processed, so a polling loop advances it by one past the last handled update.",
    "short": [
      {
        "b": "The short answer.",
        "t": "getUpdates returns pending updates and the offset parameter tells Telegram which update id to start from, so passing the last update_id plus one confirms all earlier updates and prevents fetching them again."
      },
      {
        "b": "Most common cause.",
        "t": "The bot did not update the offset and kept processing the same update repeatedly."
      },
      {
        "b": "The fix.",
        "t": "Advance offset to last update_id plus one only after processing."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The offset confirms updates as processed, so a polling loop advances it by one past the last handled update."
        ],
        "code": {
          "lines": [
            "updates = getUpdates(offset, timeout=30)",
            "offset = max(u.update_id) + 1",
            "// do not acknowledge an update before processing it successfully"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bot did not update the offset and kept processing the same update repeatedly.",
          "The offset was set past an update that failed processing and the update was lost.",
          "Long polling with a 30-second timeout returned an empty array when there were no updates."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Advance offset to last update_id plus one only after processing.",
          "Use a timer to run getUpdates again after an empty long-poll response.",
          "Persist the offset so a restart does not reprocess old updates."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the offset in Telegram's getUpdates work?",
        "a": "getUpdates returns pending updates and the offset parameter tells Telegram which update id to start from, so passing the last update_id plus one confirms all earlier updates and prevents fetching them again. A polling bot tracks the highest update_id it has processed and passes it plus one on the next call, and uses a timeout for long polling."
      },
      {
        "q": "What happens if I don't pass offset?",
        "a": "Telegram returns the earliest unconfirmed updates again, so you may process duplicates."
      },
      {
        "q": "Can an update be lost?",
        "a": "If you confirm it with a higher offset before processing it, yes."
      },
      {
        "q": "Is long polling better than a short interval?",
        "a": "Long polling reduces empty requests and lowers latency compared with frequent short polls."
      }
    ],
    "links": [
      {
        "h": "/glossary/copy-trading.html",
        "t": "Copy trading",
        "d": "Following another wallet's trades, and the risks of doing it."
      },
      {
        "h": "/qa/solana-photon-dev-sniper-badge-meaning.html",
        "t": "What do the dev-holding and sniper badges on Photon mean for a new Solana token?",
        "d": "They are the trading terminal's summaries of public data: dev holding is the creator wallet's share of the token (its launch buy and…"
      },
      {
        "h": "/qa/solana-trojan-bot-mev-protect-slow.html",
        "t": "Why is Trojan Bot with MEV Protect on so much slower than a normal buy?",
        "d": "MEV Protect sends the trade privately through a Jito bundle or a shielded route instead of the public mempool, so it waits for a bundle to…"
      }
    ]
  },
  {
    "slug": "crypto-bot-backtest-overfitting",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "Why does a backtested trading bot fail live?",
    "shortQ": "A backtest assumes perfect fills, zero or underestimated fees and no latency, and a strategy tuned on historical data can fit noise rather than a real edge, called overfitting. Live trading adds real slippage, priority fees, partial fills and regime changes, so validate with out-of-sample data, realistic costs and a small live test before scaling.",
    "title": "Why Backtested Trading Bots Fail Live | AutoCat",
    "desc": "A backtest assumes perfect fills, zero or underestimated fees and no latency, and a strategy tuned on historical data can fit noise rather than a real edge, called overfitting.",
    "keywords": "crypto bot backtest overfitting, bots · telegram & trading bots, why does a backtested trading bot fail live",
    "lede": "The backtest simulates an idealized market; overfitting and missing costs explain most of the gap between backtest and live.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A backtest assumes perfect fills, zero or underestimated fees and no latency, and a strategy tuned on historical data can fit noise rather than a real edge, called overfitting."
      },
      {
        "b": "Why it happens.",
        "t": "The backtest showed a steady equity curve and live trading lost money to fees and slippage."
      },
      {
        "b": "What to do.",
        "t": "Include fees, slippage, priority fees and latency in the backtest."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The backtest simulates an idealized market; overfitting and missing costs explain most of the gap between backtest and live."
        ],
        "code": {
          "lines": [
            "// realistic backtest",
            "fees + slippage + priority fee + latency + partial fills",
            "out-of-sample / walk-forward test; small live test"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The backtest showed a steady equity curve and live trading lost money to fees and slippage.",
          "The strategy was optimized on one year and failed on the next year's data.",
          "The bot used a realistic fee model and live results were close to the backtest."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Include fees, slippage, priority fees and latency in the backtest.",
          "Test on out-of-sample data and walk-forward windows.",
          "Run a small live test before increasing size."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a backtested trading bot fail live?",
        "a": "A backtest assumes perfect fills, zero or underestimated fees and no latency, and a strategy tuned on historical data can fit noise rather than a real edge, called overfitting. Live trading adds real slippage, priority fees, partial fills and regime changes, so validate with out-of-sample data, realistic costs and a small live test before scaling."
      },
      {
        "q": "How do I detect overfitting?",
        "a": "The strategy performs much worse out of sample or on data not used for tuning."
      },
      {
        "q": "Are backtests useless?",
        "a": "They help filter ideas, but only with realistic costs and out-of-sample testing."
      },
      {
        "q": "How long should a live test be?",
        "a": "Long enough to see varied market conditions, with small size."
      }
    ],
    "links": [
      {
        "h": "/glossary/sniper-bot.html",
        "t": "Sniper bot",
        "d": "How sniper bots buy in the first block of a token launch."
      },
      {
        "h": "/qa/solana-memecoin-influencer-call-coordinated-wallets.html",
        "t": "What does a big account's 'call' do to a Solana memecoin, and how do I check if it is coordinated?",
        "d": "A call is a public post turning attention to a token, and you check coordination by comparing the call's time with on-chain buys: wallets…"
      },
      {
        "h": "/qa/solana-memecoin-snipe-first-block-slippage.html",
        "t": "Why do launch snipes often fail with slippage errors?",
        "d": "In the first block of a launch, many bots buy at the same time, so the curve price can move between your quote and your transaction…"
      }
    ]
  },
  {
    "slug": "crypto-bot-telegram-inline-mode",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Bots · Telegram & Trading Bots",
    "question": "How does Telegram inline mode work for bots?",
    "shortQ": "With inline mode enabled in BotFather, a user can type the bot's username followed by a query in any chat and the bot returns results through the answerInlineQuery method, which the user can tap to send as a message. Inline mode lets your bot share a message in a group or chat without being a member, which makes it useful for price lookups and shareable token cards.",
    "title": "Telegram Inline Mode for Bots | AutoCat",
    "desc": "With inline mode enabled in BotFather, a user can type the bot's username followed by a query in any chat and the bot returns results through the answerInlineQuery method, which the user can tap to…",
    "keywords": "crypto bot telegram inline mode, bots · telegram & trading bots, how does telegram inline mode work for bots",
    "lede": "Inline mode sends the bot results through Telegram's query interface rather than a chat command, allowing sharing in any chat.",
    "short": [
      {
        "b": "In short.",
        "t": "With inline mode enabled in BotFather, a user can type the bot's username followed by a query in any chat and the bot returns results through the answerInlineQuery method, which the user can tap to send as a message."
      },
      {
        "b": "Usual trigger.",
        "t": "Inline mode was not enabled in BotFather and the bot never received inline queries."
      },
      {
        "b": "How to resolve it.",
        "t": "Enable inline mode in BotFather and handle inline_query updates."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Inline mode sends the bot results through Telegram's query interface rather than a chat command, allowing sharing in any chat."
        ],
        "code": {
          "lines": [
            "BotFather: /setinline -> enable inline mode",
            "update: inline_query -> answerInlineQuery(inline_query_id, results)",
            "// results: articles, photos, etc. with id, title, input_message_content"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Inline mode was not enabled in BotFather and the bot never received inline queries.",
          "The bot answered the inline query with a token card that could be sent to any chat.",
          "The result id was duplicated across items and Telegram rejected the response."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Enable inline mode in BotFather and handle inline_query updates.",
          "Give each result a unique id and a valid input message content.",
          "Keep responses fast because inline queries time out quickly."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Telegram inline mode work for bots?",
        "a": "With inline mode enabled in BotFather, a user can type the bot's username followed by a query in any chat and the bot returns results through the answerInlineQuery method, which the user can tap to send as a message. Inline mode lets your bot share a message in a group or chat without being a member, which makes it useful for price lookups and shareable token cards."
      },
      {
        "q": "Does inline mode need the bot in the chat?",
        "a": "No, the user can use inline results in any chat without adding the bot there."
      },
      {
        "q": "What is an inline_query_id?",
        "a": "It is the id you pass to answerInlineQuery to associate the results with the query."
      },
      {
        "q": "Can inline results include buttons?",
        "a": "Yes, inline results can include reply markup with buttons for follow-up actions."
      }
    ],
    "links": [
      {
        "h": "/glossary/bundler.html",
        "t": "Bundler",
        "d": "A group of wallets that buys a launch in one transaction."
      },
      {
        "h": "/qa/solana-memecoin-snipe-first-block-slippage.html",
        "t": "Why do launch snipes often fail with slippage errors?",
        "d": "In the first block of a launch, many bots buy at the same time, so the curve price can move between your quote and your transaction…"
      },
      {
        "h": "/qa/solana-memecoin-token-age-filter.html",
        "t": "How do I filter Solana memecoins by token age?",
        "d": "A token's age is the time since its first pool (pairCreatedAt on DexScreener) or its creation transaction. Many rugs happen in the first…"
      }
    ]
  },
  {
    "slug": "crypto-webhook-helius-verify-authentication",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I verify that a Helius webhook request is genuine?",
    "shortQ": "Helius webhooks can include an authentication header configured when you create the webhook, so your endpoint compares that header to the secret value you set and rejects anything that does not match. Use a long random secret, check it before parsing or acting on the payload, and rotate it if you suspect exposure.",
    "title": "Verify a Helius Webhook Request | AutoCat",
    "desc": "Helius webhooks can include an authentication header configured when you create the webhook, so your endpoint compares that header to the secret value you set and rejects anything that does not match.",
    "keywords": "crypto webhook helius verify authentication, dev · webhooks & automation, how do i verify that a helius webhook request is genuine",
    "lede": "The webhook's configured authentication header acts as a shared secret that lets the receiver confirm the request came from the provider's system.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Helius webhooks can include an authentication header configured when you create the webhook, so your endpoint compares that header to the secret value you set and rejects anything that does not match."
      },
      {
        "b": "Common trigger.",
        "t": "The endpoint accepted any request until the authentication header check was added."
      },
      {
        "b": "What fixes it.",
        "t": "Set an authentication header when creating the webhook and verify it on every request."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The webhook's configured authentication header acts as a shared secret that lets the receiver confirm the request came from the provider's system."
        ],
        "code": {
          "lines": [
            "create webhook: { authorizationHeader: 'Bearer <secret>' }",
            "if (req.headers['authorization'] !== 'Bearer <secret>') return 401",
            "// then parse and verify payload contents"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The endpoint accepted any request until the authentication header check was added.",
          "The header value was short and guessable and the endpoint was spammed.",
          "The receiver compared the header against the secret from environment variables."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set an authentication header when creating the webhook and verify it on every request.",
          "Use a long random secret stored in environment variables.",
          "Reject mismatches with 401 before processing the payload."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I verify that a Helius webhook request is genuine?",
        "a": "Helius webhooks can include an authentication header configured when you create the webhook, so your endpoint compares that header to the secret value you set and rejects anything that does not match. Use a long random secret, check it before parsing or acting on the payload, and rotate it if you suspect exposure."
      },
      {
        "q": "Is the payload signed with HMAC?",
        "a": "Helius uses the configured auth header; check the docs for the current header and any additional verification."
      },
      {
        "q": "What if I don't set a header?",
        "a": "Anyone could post fake payloads to the URL, so always set one."
      },
      {
        "q": "Should I verify the transaction on chain?",
        "a": "Yes, for high-value actions corroborate the payload by fetching the transaction from RPC."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-client-pairing.html",
        "t": "Which consensus and execution clients do I pair for an Ethereum validator?",
        "d": "An Ethereum validator needs one execution client such as Geth, Nethermind, Besu, Reth or Erigon for execution and one consensus client such…"
      },
      {
        "h": "/qa/solana-getslot-vs-getblockheight-skipped-slots.html",
        "t": "Why is getSlot always ahead of getBlockHeight by millions?",
        "d": "Why getSlot runs ahead of getBlockHeight"
      }
    ]
  },
  {
    "slug": "crypto-webhook-idempotency-dedupe",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I make a webhook handler idempotent?",
    "shortQ": "Webhook providers retry deliveries and may deliver the same event more than once, so the handler should dedupe by a stable event id or transaction signature stored in a database with a unique constraint before processing. If the same event arrives again, return 200 without repeating the side effect, and make the side effect itself safe to retry.",
    "title": "Making Webhook Handlers Idempotent | AutoCat",
    "desc": "Webhook providers retry deliveries and may deliver the same event more than once, so the handler should dedupe by a stable event id or transaction signature stored in a database with a unique…",
    "keywords": "crypto webhook idempotency dedupe, dev · webhooks & automation, how do i make a webhook handler idempotent",
    "lede": "Idempotency means processing the same delivery twice produces the same result as once, which needs a dedupe key stored outside memory.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Webhook providers retry deliveries and may deliver the same event more than once, so the handler should dedupe by a stable event id or transaction signature stored in a database with a unique constraint before processing."
      },
      {
        "b": "Most common cause.",
        "t": "The same transaction webhook arrived twice and the handler credited the user twice."
      },
      {
        "b": "The fix.",
        "t": "Dedupe by event id or transaction signature in a persistent store."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Idempotency means processing the same delivery twice produces the same result as once, which needs a dedupe key stored outside memory."
        ],
        "code": {
          "lines": [
            "insert into processed (event_id) values (?) on conflict do nothing",
            "if inserted 0 rows -> already processed -> return 200",
            "// then perform side effect"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The same transaction webhook arrived twice and the handler credited the user twice.",
          "A unique constraint on the signature prevented the duplicate side effect.",
          "In-memory dedupe failed after the server restarted."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Dedupe by event id or transaction signature in a persistent store.",
          "Return 200 for duplicates so the provider stops retrying.",
          "Make external side effects idempotent with their own idempotency keys."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I make a webhook handler idempotent?",
        "a": "Webhook providers retry deliveries and may deliver the same event more than once, so the handler should dedupe by a stable event id or transaction signature stored in a database with a unique constraint before processing. If the same event arrives again, return 200 without repeating the side effect, and make the side effect itself safe to retry."
      },
      {
        "q": "How do I get an event id?",
        "a": "Use the transaction signature or an id field in the payload as the key."
      },
      {
        "q": "Why not dedupe in memory?",
        "a": "In-memory dedupe is lost on restart and is not shared between multiple instances."
      },
      {
        "q": "Do providers retry on timeouts?",
        "a": "Yes, many retry deliveries when the endpoint does not respond with success in time."
      }
    ],
    "links": [
      {
        "h": "/errors/cors-missing-allow-origin.html",
        "t": "CORS missing Allow-Origin",
        "d": "The browser blocked a response that lacks the CORS header."
      },
      {
        "h": "/qa/crypto-nodeops-solana-jito-solana-client.html",
        "t": "What does the Jito-Solana validator client add?",
        "d": "Jito-Solana is a validator client fork of Agave that integrates Jito's block engine and relayer so validators receive transaction bundles…"
      },
      {
        "h": "/qa/solana-getblocktime-null-vs-skipped-slot.html",
        "t": "Why does getBlockTime return null or -32007 for a slot?",
        "d": "Why getBlockTime answers null or -32007"
      }
    ]
  },
  {
    "slug": "crypto-webhook-hmac-signature",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I verify an HMAC webhook signature?",
    "shortQ": "A signed webhook includes a signature computed as an HMAC over the raw request body with a shared secret, and the receiver recomputes the HMAC with the same secret and compares it with a constant-time comparison. Check the signature before parsing or acting on the payload, and support multiple active secrets during rotation.",
    "title": "Verifying HMAC Webhook Signatures | AutoCat",
    "desc": "A signed webhook includes a signature computed as an HMAC over the raw request body with a shared secret, and the receiver recomputes the HMAC with the same secret and compares it with a…",
    "keywords": "crypto webhook hmac signature, dev · webhooks & automation, how do i verify an hmac webhook signature",
    "lede": "HMAC verification proves the body was signed with your secret and was not altered in transit.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A signed webhook includes a signature computed as an HMAC over the raw request body with a shared secret, and the receiver recomputes the HMAC with the same secret and compares it with a constant-time comparison."
      },
      {
        "b": "Why it happens.",
        "t": "The signature was compared with a normal string equality and the code was flagged for timing attacks."
      },
      {
        "b": "What to do.",
        "t": "Compute the HMAC over the exact raw request body."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "HMAC verification proves the body was signed with your secret and was not altered in transit."
        ],
        "code": {
          "lines": [
            "expected = hmac_sha256(secret, rawBody) hex",
            "compare: crypto.timingSafeEqual(sig, expected)",
            "// reject if mismatch; rotate secret with two active keys"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The signature was compared with a normal string equality and the code was flagged for timing attacks.",
          "The handler parsed the body into JSON and re-serialized it before HMAC, breaking the signature.",
          "During secret rotation the receiver accepted both old and new secrets."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute the HMAC over the exact raw request body.",
          "Use a constant-time comparison for the signature.",
          "Keep two active secrets during rotation and remove the old one after the switch."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I verify an HMAC webhook signature?",
        "a": "A signed webhook includes a signature computed as an HMAC over the raw request body with a shared secret, and the receiver recomputes the HMAC with the same secret and compares it with a constant-time comparison. Check the signature before parsing or acting on the payload, and support multiple active secrets during rotation."
      },
      {
        "q": "Which hash does HMAC use?",
        "a": "Usually SHA-256; the provider's docs specify the exact algorithm and encoding."
      },
      {
        "q": "Why does re-serialized JSON fail?",
        "a": "The signature covers the exact bytes, and JSON serialization can reorder keys or change whitespace."
      },
      {
        "q": "Should I include a timestamp in the signature?",
        "a": "Many providers do to prevent replay; verify it if the signature format includes one."
      }
    ],
    "links": [
      {
        "h": "/errors/http-405-method-not-allowed.html",
        "t": "HTTP 405 method not allowed",
        "d": "The endpoint exists but does not accept that HTTP method."
      },
      {
        "h": "/qa/solana-getslot-vs-getblockheight-skipped-slots.html",
        "t": "Why is getSlot always ahead of getBlockHeight by millions?",
        "d": "Why getSlot runs ahead of getBlockHeight"
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-rpc-node-vs-validator.html",
        "t": "Should I run a separate RPC node instead of exposing my validator?",
        "d": "Yes. Run your validator's execution and consensus clients on a dedicated host with RPC and API ports bound to localhost or a private…"
      }
    ]
  },
  {
    "slug": "crypto-webhook-raw-body-verification",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "Why does my HMAC verification fail when I use req.body JSON?",
    "shortQ": "A webhook signature is computed over the raw request bytes, but most frameworks parse JSON into an object and lose the original formatting, so signing JSON.stringify(req.body) produces a different digest. Capture the raw body with a raw body middleware or middleware option and compute the HMAC on that buffer before parsing.",
    "title": "HMAC Fails with Parsed JSON Body | AutoCat",
    "desc": "A webhook signature is computed over the raw request bytes, but most frameworks parse JSON into an object and lose the original formatting, so signing JSON.stringify(req.body) produces a different…",
    "keywords": "crypto webhook raw body verification, dev · webhooks & automation, why does my hmac verification fail when i use req.body json",
    "lede": "Parsing and re-serializing changes byte order and whitespace, so the HMAC over the parsed object does not match the signature.",
    "short": [
      {
        "b": "In short.",
        "t": "A webhook signature is computed over the raw request bytes, but most frameworks parse JSON into an object and lose the original formatting, so signing JSON.stringify(req.body) produces a different digest."
      },
      {
        "b": "Usual trigger.",
        "t": "The HMAC computed on JSON.stringify(req.body) did not match and verification always failed."
      },
      {
        "b": "How to resolve it.",
        "t": "Capture the raw request body before JSON parsing."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Parsing and re-serializing changes byte order and whitespace, so the HMAC over the parsed object does not match the signature."
        ],
        "code": {
          "lines": [
            "// express",
            "app.use('/webhook', express.raw({ type: 'application/json' }))",
            "const sig = hmac(secret, req.body); // req.body is a Buffer",
            "const payload = JSON.parse(req.body.toString())"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The HMAC computed on JSON.stringify(req.body) did not match and verification always failed.",
          "Switching to a raw body parser fixed verification and the JSON was parsed after it.",
          "The framework had its own raw body option that preserved the original bytes."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Capture the raw request body before JSON parsing.",
          "Compute the HMAC on the raw bytes and only then parse the JSON.",
          "Test with a real provider delivery to confirm the signature matches."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my HMAC verification fail when I use req.body JSON?",
        "a": "A webhook signature is computed over the raw request bytes, but most frameworks parse JSON into an object and lose the original formatting, so signing JSON.stringify(req.body) produces a different digest. Capture the raw body with a raw body middleware or middleware option and compute the HMAC on that buffer before parsing."
      },
      {
        "q": "Does key order change in JSON.stringify?",
        "a": "Yes, if the provider's JSON had a different key order, re-serialization changes the bytes."
      },
      {
        "q": "What if I use a framework with a body parser by default?",
        "a": "Many frameworks can expose the raw body or let you disable the parser on the webhook route."
      },
      {
        "q": "Does gzip encoding affect this?",
        "a": "Yes, the signature is over the body bytes; decompress only if the provider says the signature covers the raw stream."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-jito-solana-client.html",
        "t": "What does the Jito-Solana validator client add?",
        "d": "Jito-Solana is a validator client fork of Agave that integrates Jito's block engine and relayer so validators receive transaction bundles…"
      }
    ]
  },
  {
    "slug": "crypto-webhook-alchemy-address-activity",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do Alchemy address activity webhooks work?",
    "shortQ": "Alchemy's Address Activity webhook notifies your endpoint when one of a list of addresses is involved in a transaction on the configured network, which is used to detect deposits and transfers without polling. You create the webhook in the Alchemy dashboard with the addresses and the network, and your endpoint verifies the signature before processing.",
    "title": "Alchemy Address Activity Webhooks | AutoCat",
    "desc": "Alchemy's Address Activity webhook notifies your endpoint when one of a list of addresses is involved in a transaction on the configured network, which is used to detect deposits and transfers…",
    "keywords": "crypto webhook alchemy address activity, dev · webhooks & automation, how do alchemy address activity webhooks work",
    "lede": "The webhook watches a set of addresses on a chain and pushes a notification whenever activity touches them.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Alchemy's Address Activity webhook notifies your endpoint when one of a list of addresses is involved in a transaction on the configured network, which is used to detect deposits and transfers without polling."
      },
      {
        "b": "Common trigger.",
        "t": "The webhook delivered deposit notifications for the exchange wallet addresses."
      },
      {
        "b": "What fixes it.",
        "t": "Add the addresses you monitor to the webhook and enable the needed networks."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The webhook watches a set of addresses on a chain and pushes a notification whenever activity touches them."
        ],
        "code": {
          "lines": [
            "Alchemy dashboard -> Notify -> Address Activity",
            "webhook body: event.activity[] with from, to, value, asset, hash",
            "// verify signature header (X-Alchemy-Signature)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The webhook delivered deposit notifications for the exchange wallet addresses.",
          "The address list filled up the webhook limit and a second webhook was created.",
          "The signature header check rejected fake requests."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add the addresses you monitor to the webhook and enable the needed networks.",
          "Verify the X-Alchemy-Signature header over the raw body.",
          "Dedupe by transaction hash in your handler."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Alchemy address activity webhooks work?",
        "a": "Alchemy's Address Activity webhook notifies your endpoint when one of a list of addresses is involved in a transaction on the configured network, which is used to detect deposits and transfers without polling. You create the webhook in the Alchemy dashboard with the addresses and the network, and your endpoint verifies the signature before processing."
      },
      {
        "q": "Does it monitor all networks?",
        "a": "You select the network to monitor for each webhook when you create it in the dashboard."
      },
      {
        "q": "Is there a limit on addresses?",
        "a": "Each webhook supports a limited address count and you can add more webhooks."
      },
      {
        "q": "Does it include token transfers?",
        "a": "The activity payload includes asset transfers the provider indexes."
      }
    ],
    "links": [
      {
        "h": "/errors/http-405-method-not-allowed.html",
        "t": "HTTP 405 method not allowed",
        "d": "The endpoint exists but does not accept that HTTP method."
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      },
      {
        "h": "/qa/solana-rpc-withcontext-slot-staleness.html",
        "t": "What does the context slot in getAccountInfo mean?",
        "d": "Many Solana RPC responses wrap the value in a context object with a slot number: getAccountInfo, getBalance, getTokenAccountBalance and…"
      }
    ]
  },
  {
    "slug": "crypto-webhook-quicknode-streams",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do QuickNode Streams deliver webhook data?",
    "shortQ": "QuickNode Streams lets you define a filter over blocks, transactions or account events, and deliver matching data to a webhook URL or a destination such as S3, with retries and a backfill option. Streams run on the provider's infrastructure, so your server receives enriched or raw data as HTTP POSTs, and you verify the configured auth header on each request.",
    "title": "QuickNode Streams Webhook Delivery | AutoCat",
    "desc": "QuickNode Streams lets you define a filter over blocks, transactions or account events, and deliver matching data to a webhook URL or a destination such as S3, with retries and a backfill option.",
    "keywords": "crypto webhook quicknode streams, dev · webhooks & automation, how do quicknode streams deliver webhook data",
    "lede": "Streams is a managed event filter pipeline that pushes matching on-chain data to your endpoint or storage.",
    "short": [
      {
        "b": "The short answer.",
        "t": "QuickNode Streams lets you define a filter over blocks, transactions or account events, and deliver matching data to a webhook URL or a destination such as S3, with retries and a backfill option."
      },
      {
        "b": "Most common cause.",
        "t": "The stream delivered filtered transfer events to the webhook endpoint."
      },
      {
        "b": "The fix.",
        "t": "Use filters to reduce the volume delivered to your webhook."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Streams is a managed event filter pipeline that pushes matching on-chain data to your endpoint or storage."
        ],
        "code": {
          "lines": [
            "Streams dashboard: filter (event/log/account) -> destination webhook",
            "// delivery: HTTP POST with configured security header",
            "// backfill option for missed ranges"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The stream delivered filtered transfer events to the webhook endpoint.",
          "The endpoint was down during a deploy and the stream retried deliveries.",
          "The auth header was missing in the handler and unauthenticated requests got through."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use filters to reduce the volume delivered to your webhook.",
          "Verify the stream's security header and dedupe deliveries.",
          "Use backfill or a replay when your endpoint was down."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do QuickNode Streams deliver webhook data?",
        "a": "QuickNode Streams lets you define a filter over blocks, transactions or account events, and deliver matching data to a webhook URL or a destination such as S3, with retries and a backfill option. Streams run on the provider's infrastructure, so your server receives enriched or raw data as HTTP POSTs, and you verify the configured auth header on each request."
      },
      {
        "q": "Does Streams support Solana?",
        "a": "Yes, QuickNode Streams support Solana data sets as well as EVM chains."
      },
      {
        "q": "Can a stream send to S3?",
        "a": "Destinations include webhook URLs and cloud storage depending on the product."
      },
      {
        "q": "How are retries handled?",
        "a": "Failed deliveries are retried with backoff according to the stream's settings."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/crypto-nodeops-solana-jito-solana-client.html",
        "t": "What does the Jito-Solana validator client add?",
        "d": "Jito-Solana is a validator client fork of Agave that integrates Jito's block engine and relayer so validators receive transaction bundles…"
      },
      {
        "h": "/qa/crypto-soldev-helius-das-getassetsbygroup-collection.html",
        "t": "How do I list a Solana collection's NFTs with Helius DAS?",
        "d": "Call the Helius DAS method getAssetsByGroup with groupKey \"collection\" and groupValue set to the collection address, such as a Metaplex…"
      }
    ]
  },
  {
    "slug": "crypto-webhook-moralis-streams",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "What are Moralis Streams webhooks?",
    "shortQ": "Moralis Streams monitors addresses or events and sends webhooks when matching transactions occur, with filters for address activity and smart contract events and delivery to a webhook URL. You register the stream through the API or dashboard with the chains and filter, and your endpoint verifies the stream's signature before processing.",
    "title": "Moralis Streams Webhooks Explained | AutoCat",
    "desc": "Moralis Streams monitors addresses or events and sends webhooks when matching transactions occur, with filters for address activity and smart contract events and delivery to a webhook URL.",
    "keywords": "crypto webhook moralis streams, dev · webhooks & automation, what are moralis streams webhooks",
    "lede": "Streams is Moralis's push service for address and contract events, so your backend does not have to poll.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Moralis Streams monitors addresses or events and sends webhooks when matching transactions occur, with filters for address activity and smart contract events and delivery to a webhook URL."
      },
      {
        "b": "Why it happens.",
        "t": "The stream delivered a transaction and its logs to the webhook."
      },
      {
        "b": "What to do.",
        "t": "Define the filter by address or contract event topic to control volume."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Streams is Moralis's push service for address and contract events, so your backend does not have to poll."
        ],
        "code": {
          "lines": [
            "create stream: chains, address or topic filter, webhookUrl",
            "// payload: txs[] with confirmed, hash, to, from, logs",
            "// verify: X-Signature HMAC over raw body"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The stream delivered a transaction and its logs to the webhook.",
          "The filter used a contract event topic and only matching logs were delivered.",
          "The signature did not match because the body was re-serialized before hashing."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Define the filter by address or contract event topic to control volume.",
          "Verify the signature on the raw body.",
          "Handle confirmations and reorgs using the confirmed flag or your own check."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are Moralis Streams webhooks?",
        "a": "Moralis Streams monitors addresses or events and sends webhooks when matching transactions occur, with filters for address activity and smart contract events and delivery to a webhook URL. You register the stream through the API or dashboard with the chains and filter, and your endpoint verifies the stream's signature before processing."
      },
      {
        "q": "Does Moralis Streams support confirmations?",
        "a": "The payload includes a confirmed flag based on the configured confirmation threshold."
      },
      {
        "q": "Which chains are supported?",
        "a": "Many EVM chains and some non-EVM chains depending on the current docs."
      },
      {
        "q": "Can I update a stream?",
        "a": "Yes, streams can be updated or paused through the API or dashboard."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/solana-getblock-transactiondetails-mode.html",
        "t": "What does getBlock transactionDetails: accounts return?",
        "d": "getBlock takes transactionDetails: \"full\" for full transactions with account keys and instructions, \"accounts\" for a version with account…"
      },
      {
        "h": "/qa/crypto-nodeops-validator-server-ssh-firewall.html",
        "t": "How do I harden a crypto validator server's SSH and firewall?",
        "d": "Use SSH key-only authentication, disable password and root logins, restrict SSH to admin IPs or a VPN and consider hardware-backed keys,…"
      }
    ]
  },
  {
    "slug": "crypto-webhook-tenderly-alerts",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do Tenderly alerts and webhooks work?",
    "shortQ": "Tenderly Alerts lets you define conditions on transactions, such as failed transactions, specific function calls or value transfers above a threshold, and deliver them to a webhook URL or other destinations like Slack and email. This is used to monitor a protocol or wallet for suspicious or important activity and is configured in the Tenderly dashboard.",
    "title": "Tenderly Alerts and Webhooks | AutoCat",
    "desc": "Tenderly Alerts lets you define conditions on transactions, such as failed transactions, specific function calls or value transfers above a threshold, and deliver them to a webhook URL or other…",
    "keywords": "crypto webhook tenderly alerts, dev · webhooks & automation, how do tenderly alerts and webhooks work",
    "lede": "Alerts evaluate your rules over incoming transactions and push notifications to the destinations you configure, including webhooks.",
    "short": [
      {
        "b": "In short.",
        "t": "Tenderly Alerts lets you define conditions on transactions, such as failed transactions, specific function calls or value transfers above a threshold, and deliver them to a webhook URL or other destinations like Slack and email."
      },
      {
        "b": "Usual trigger.",
        "t": "The alert fired on a function call and delivered the decoded transaction to the webhook."
      },
      {
        "b": "How to resolve it.",
        "t": "Define precise conditions to avoid alert fatigue."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Alerts evaluate your rules over incoming transactions and push notifications to the destinations you configure, including webhooks."
        ],
        "code": {
          "lines": [
            "Tenderly -> Alerts -> new alert: network, contract, condition",
            "destination: webhook URL",
            "// payload: transaction, logs and decoded calls"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The alert fired on a function call and delivered the decoded transaction to the webhook.",
          "The alert threshold was too low and the webhook received a flood of notifications.",
          "The webhook endpoint verified the secret and stored the alert for review."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Define precise conditions to avoid alert fatigue.",
          "Verify the webhook secret and dedupe notifications.",
          "Use alerts for monitoring and pair them with an on-chain confirmation check."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Tenderly alerts and webhooks work?",
        "a": "Tenderly Alerts lets you define conditions on transactions, such as failed transactions, specific function calls or value transfers above a threshold, and deliver them to a webhook URL or other destinations like Slack and email. This is used to monitor a protocol or wallet for suspicious or important activity and is configured in the Tenderly dashboard."
      },
      {
        "q": "Can Tenderly decode contract calls?",
        "a": "Yes, for verified contracts it includes the decoded function and parameters."
      },
      {
        "q": "Does it support all EVM chains?",
        "a": "It supports the networks available in your Tenderly workspace."
      },
      {
        "q": "Is there a free tier?",
        "a": "Tenderly offers plans with different alert limits and features."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/solana-rpc-withcontext-slot-staleness.html",
        "t": "What does the context slot in getAccountInfo mean?",
        "d": "Many Solana RPC responses wrap the value in a context object with a slot number: getAccountInfo, getBalance, getTokenAccountBalance and…"
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      }
    ]
  },
  {
    "slug": "crypto-webhook-covalent-notify",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "What is Covalent's webhook notification service?",
    "shortQ": "Covalent's notify or webhook service can watch addresses and events on supported chains and push notifications to your endpoint when new data matches, which saves polling its balances and transactions APIs. You configure the chains, addresses and event types, and the payload contains the matched data for your handler to verify and process.",
    "title": "Covalent Webhook Notifications | AutoCat",
    "desc": "Covalent's notify or webhook service can watch addresses and events on supported chains and push notifications to your endpoint when new data matches, which saves polling its balances and…",
    "keywords": "crypto webhook covalent notify, dev · webhooks & automation, what is covalent's webhook notification service",
    "lede": "Covalent's webhook product pushes matched on-chain data to your backend, built on top of its indexing platform.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Covalent's notify or webhook service can watch addresses and events on supported chains and push notifications to your endpoint when new data matches, which saves polling its balances and transactions APIs."
      },
      {
        "b": "Common trigger.",
        "t": "The webhook sent token transfer events for a set of addresses."
      },
      {
        "b": "What fixes it.",
        "t": "Configure only the event types you need to keep volume manageable."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Covalent's webhook product pushes matched on-chain data to your backend, built on top of its indexing platform."
        ],
        "code": {
          "lines": [
            "create webhook: chain, address, events (e.g. token transfer)",
            "// delivery: HTTP POST payload with the matched data",
            "// verify and dedupe"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The webhook sent token transfer events for a set of addresses.",
          "The handler deduplicated by transaction hash and block.",
          "The endpoint was rate limited on its own side and the webhook retried later."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Configure only the event types you need to keep volume manageable.",
          "Verify the delivery and dedupe by transaction and log index.",
          "Use the API for backfill of missed events."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Covalent's webhook notification service?",
        "a": "Covalent's notify or webhook service can watch addresses and events on supported chains and push notifications to your endpoint when new data matches, which saves polling its balances and transactions APIs. You configure the chains, addresses and event types, and the payload contains the matched data for your handler to verify and process."
      },
      {
        "q": "Which chains does it cover?",
        "a": "The chains supported by Covalent's data platform at the time."
      },
      {
        "q": "Does it include internal transactions?",
        "a": "Event coverage depends on the notification options your chain supports."
      },
      {
        "q": "Is it included in the API plan?",
        "a": "Webhook usage is part of the platform's plans with usage limits."
      }
    ],
    "links": [
      {
        "h": "/errors/failed-to-fetch.html",
        "t": "Failed to fetch",
        "d": "What a fetch rejection hides about the network or CORS."
      },
      {
        "h": "/qa/crypto-nodeops-validator-server-ssh-firewall.html",
        "t": "How do I harden a crypto validator server's SSH and firewall?",
        "d": "Use SSH key-only authentication, disable password and root logins, restrict SSH to admin IPs or a VPN and consider hardware-backed keys,…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-agave-frankendancer-firedancer.html",
        "t": "Agave vs Frankendancer vs Firedancer: what is the difference?",
        "d": "Agave is the main Rust validator client maintained under Anza, used by most Solana validators today. Firedancer is Jump Crypto's…"
      }
    ]
  },
  {
    "slug": "crypto-webhook-burst-backpressure",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I handle webhook bursts without dropping events?",
    "shortQ": "Webhook traffic can spike during busy blocks or market events, so the endpoint should verify and enqueue the event quickly, return 200, and process it asynchronously with a queue that can buffer bursts. Add a durable queue or message broker, rate limit processing per user, and use dead-letter handling for events that keep failing.",
    "title": "Handling Webhook Bursts and Backpressure | AutoCat",
    "desc": "Webhook traffic can spike during busy blocks or market events, so the endpoint should verify and enqueue the event quickly, return 200, and process it asynchronously with a queue that can buffer…",
    "keywords": "crypto webhook burst backpressure, dev · webhooks & automation, how do i handle webhook bursts without dropping events",
    "lede": "The receiver should not do heavy work inline; a queue decouples fast acknowledgement from slow processing.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Webhook traffic can spike during busy blocks or market events, so the endpoint should verify and enqueue the event quickly, return 200, and process it asynchronously with a queue that can buffer bursts."
      },
      {
        "b": "Most common cause.",
        "t": "The handler processed each event synchronously and timed out during a burst."
      },
      {
        "b": "The fix.",
        "t": "Acknowledge fast and process asynchronously through a queue."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "The receiver should not do heavy work inline; a queue decouples fast acknowledgement from slow processing."
        ],
        "code": {
          "lines": [
            "receive -> verify -> write to queue -> return 200",
            "worker: process queue with retries and dead-letter",
            "// monitor queue depth and lag"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The handler processed each event synchronously and timed out during a burst.",
          "The queue buffered the burst and the workers processed with a delay but no loss.",
          "Failed events went to a dead-letter queue for manual review."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Acknowledge fast and process asynchronously through a queue.",
          "Use retries with backoff and a dead-letter queue for failures.",
          "Monitor queue depth and processing lag."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I handle webhook bursts without dropping events?",
        "a": "Webhook traffic can spike during busy blocks or market events, so the endpoint should verify and enqueue the event quickly, return 200, and process it asynchronously with a queue that can buffer bursts. Add a durable queue or message broker, rate limit processing per user, and use dead-letter handling for events that keep failing."
      },
      {
        "q": "Does returning 200 early lose events?",
        "a": "No, the event is in your queue; but write it durably before responding."
      },
      {
        "q": "What queue should I use?",
        "a": "A managed queue or broker such as SQS, Redis streams or a database-backed queue."
      },
      {
        "q": "What is a dead-letter queue?",
        "a": "It stores events that failed after retries so they can be inspected and replayed."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/crypto-nodeops-solana-agave-frankendancer-firedancer.html",
        "t": "Agave vs Frankendancer vs Firedancer: what is the difference?",
        "d": "Agave is the main Rust validator client maintained under Anza, used by most Solana validators today. Firedancer is Jump Crypto's…"
      },
      {
        "h": "/qa/solana-rpc-error-32005-node-is-behind.html",
        "t": "What does JSON-RPC error -32005 Node is behind mean?",
        "d": "JSON-RPC error -32005 (Node is behind) means the RPC node's latest slot has not caught up with the cluster at the requested commitment, so…"
      }
    ]
  },
  {
    "slug": "crypto-webhook-https-tls-required",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "Why do webhook providers require HTTPS?",
    "shortQ": "Webhooks carry transaction and account data and are sent over the internet, so providers require an HTTPS endpoint with a valid TLS certificate to prevent interception and tampering in transit. A self-signed or expired certificate fails the delivery, so use a trusted certificate, keep it renewed, and allow the provider's IP ranges or verify signatures as a second layer.",
    "title": "Why Webhook Endpoints Require HTTPS | AutoCat",
    "desc": "Webhooks carry transaction and account data and are sent over the internet, so providers require an HTTPS endpoint with a valid TLS certificate to prevent interception and tampering in transit.",
    "keywords": "crypto webhook https tls required, dev · webhooks & automation, why do webhook providers require https",
    "lede": "HTTPS protects the delivery from eavesdropping and modification, and providers reject plain HTTP or invalid certificates.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Webhooks carry transaction and account data and are sent over the internet, so providers require an HTTPS endpoint with a valid TLS certificate to prevent interception and tampering in transit."
      },
      {
        "b": "Why it happens.",
        "t": "The webhook endpoint used HTTP and the provider refused to deliver."
      },
      {
        "b": "What to do.",
        "t": "Serve the webhook over HTTPS with a trusted, auto-renewed certificate."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "HTTPS protects the delivery from eavesdropping and modification, and providers reject plain HTTP or invalid certificates."
        ],
        "code": {
          "lines": [
            "// requirements",
            "HTTPS with trusted cert (Let's Encrypt etc.), valid chain",
            "// optional: IP allowlist, signature/auth header"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The webhook endpoint used HTTP and the provider refused to deliver.",
          "The TLS certificate expired and deliveries failed until it was renewed.",
          "A valid HTTPS endpoint plus signature verification secured the flow."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Serve the webhook over HTTPS with a trusted, auto-renewed certificate.",
          "Verify signatures or auth headers in addition to TLS.",
          "Monitor certificate expiry and delivery failures."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do webhook providers require HTTPS?",
        "a": "Webhooks carry transaction and account data and are sent over the internet, so providers require an HTTPS endpoint with a valid TLS certificate to prevent interception and tampering in transit. A self-signed or expired certificate fails the delivery, so use a trusted certificate, keep it renewed, and allow the provider's IP ranges or verify signatures as a second layer."
      },
      {
        "q": "Can I use a self-signed cert?",
        "a": "Most webhook providers reject self-signed or otherwise untrusted certificates."
      },
      {
        "q": "Do I need an IP allowlist?",
        "a": "It is an extra layer, but IPs can change; signature verification is usually stronger."
      },
      {
        "q": "Is TLS enough security?",
        "a": "No, because anyone with URL access can post; verify the signature or secret too."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-client-diversity-slashing.html",
        "t": "Why does Ethereum client diversity matter for slashing risk?",
        "d": "Slashing penalties are correlated: the more validators slashed in the same period, the larger the penalty for each. If one client holds a…"
      },
      {
        "h": "/qa/crypto-soldev-helius-das-getassetsbygroup-collection.html",
        "t": "How do I list a Solana collection's NFTs with Helius DAS?",
        "d": "Call the Helius DAS method getAssetsByGroup with groupKey \"collection\" and groupValue set to the collection address, such as a Metaplex…"
      }
    ]
  },
  {
    "slug": "crypto-webhook-response-timeout",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How fast must a webhook endpoint respond?",
    "shortQ": "Webhook providers typically expect a 2xx response within a few seconds, often under five seconds, or they mark the delivery as failed and retry later, so the endpoint should do minimal work before responding. Verify the request, enqueue the event and return 200, then process the heavier work asynchronously.",
    "title": "Webhook Response Timeouts Explained | AutoCat",
    "desc": "Webhook providers typically expect a 2xx response within a few seconds, often under five seconds, or they mark the delivery as failed and retry later, so the endpoint should do minimal work before…",
    "keywords": "crypto webhook response timeout, dev · webhooks & automation, how fast must a webhook endpoint respond",
    "lede": "The provider waits for a quick success response and treats a slow or non-2xx response as a failed delivery to retry.",
    "short": [
      {
        "b": "In short.",
        "t": "Webhook providers typically expect a 2xx response within a few seconds, often under five seconds, or they mark the delivery as failed and retry later, so the endpoint should do minimal work before responding."
      },
      {
        "b": "Usual trigger.",
        "t": "The handler did a slow database query before responding and the delivery timed out."
      },
      {
        "b": "How to resolve it.",
        "t": "Respond with 2xx quickly after verifying and enqueuing."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The provider waits for a quick success response and treats a slow or non-2xx response as a failed delivery to retry."
        ],
        "code": {
          "lines": [
            "// target: respond 200 in < 3-5 seconds",
            "verify -> enqueue -> 200; process later",
            "// return non-2xx only for transient failures you want retried"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The handler did a slow database query before responding and the delivery timed out.",
          "The endpoint returned 200 after enqueuing and the processing ran in a worker.",
          "The handler returned 500 on errors and the provider retried the delivery."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Respond with 2xx quickly after verifying and enqueuing.",
          "Do heavy processing asynchronously.",
          "Return 5xx only when you want the provider to retry."
        ]
      }
    ],
    "faq": [
      {
        "q": "How fast must a webhook endpoint respond?",
        "a": "Webhook providers typically expect a 2xx response within a few seconds, often under five seconds, or they mark the delivery as failed and retry later, so the endpoint should do minimal work before responding. Verify the request, enqueue the event and return 200, then process the heavier work asynchronously."
      },
      {
        "q": "What happens after a timeout?",
        "a": "The provider treats it as failed and retries, so your handler may see duplicates."
      },
      {
        "q": "Should I return 4xx for bad payloads?",
        "a": "Yes, a 4xx tells the provider not to keep retrying a malformed request."
      },
      {
        "q": "Is retry timing the same across providers?",
        "a": "No, the number of retries and the backoff schedule vary between providers."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-full-node-requirements.html",
        "t": "What hardware and bandwidth do I need for a Bitcoin full node?",
        "d": "For an unpruned Bitcoin Core full node, plan on an SSD with at least 1 TB now and room to grow, since the blockchain is several hundred…"
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-client-diversity-slashing.html",
        "t": "Why does Ethereum client diversity matter for slashing risk?",
        "d": "Slashing penalties are correlated: the more validators slashed in the same period, the larger the penalty for each. If one client holds a…"
      }
    ]
  },
  {
    "slug": "crypto-webhook-replay-attack",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I prevent webhook replay attacks?",
    "shortQ": "A replay attack resends a genuine signed webhook so the handler repeats the action, so defense is to check a signed timestamp or nonce from the payload and reject messages older than a short window, then dedupe by event id. Keep the idempotency record for longer than the replay window so an old event cannot take effect twice.",
    "title": "Preventing Webhook Replay Attacks | AutoCat",
    "desc": "A replay attack resends a genuine signed webhook so the handler repeats the action, so defense is to check a signed timestamp or nonce from the payload and reject messages older than a short window,…",
    "keywords": "crypto webhook replay attack, dev · webhooks & automation, how do i prevent webhook replay attacks",
    "lede": "Signatures prove authenticity but not freshness, so replay prevention needs a timestamp or nonce check in addition to verification.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A replay attack resends a genuine signed webhook so the handler repeats the action, so defense is to check a signed timestamp or nonce from the payload and reject messages older than a short window, then dedupe by event id."
      },
      {
        "b": "Common trigger.",
        "t": "A captured webhook was replayed and the handler repeated a credit until the timestamp check was added."
      },
      {
        "b": "What fixes it.",
        "t": "Reject webhooks whose signed timestamp is outside a short window."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Signatures prove authenticity but not freshness, so replay prevention needs a timestamp or nonce check in addition to verification."
        ],
        "code": {
          "lines": [
            "verify signature -> check timestamp within 5 minutes -> dedupe event id",
            "// reject old or reused events"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A captured webhook was replayed and the handler repeated a credit until the timestamp check was added.",
          "Events older than five minutes were rejected.",
          "The dedupe table kept event ids past the replay window."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Reject webhooks whose signed timestamp is outside a short window.",
          "Dedupe by event id for longer than the replay window.",
          "Verify the signature over the raw body before applying any checks."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I prevent webhook replay attacks?",
        "a": "A replay attack resends a genuine signed webhook so the handler repeats the action, so defense is to check a signed timestamp or nonce from the payload and reject messages older than a short window, then dedupe by event id. Keep the idempotency record for longer than the replay window so an old event cannot take effect twice."
      },
      {
        "q": "What if the provider has no timestamp?",
        "a": "Use the event id dedupe and, where possible, corroborate the transaction on chain."
      },
      {
        "q": "How long should the dedupe window be?",
        "a": "At least as long as the provider's retry period, so late retries are still caught."
      },
      {
        "q": "Does TLS prevent replay?",
        "a": "No, a captured request over TLS can still be replayed if it reaches your endpoint."
      }
    ],
    "links": [
      {
        "h": "/errors/http-405-method-not-allowed.html",
        "t": "HTTP 405 method not allowed",
        "d": "The endpoint exists but does not accept that HTTP method."
      },
      {
        "h": "/qa/solana-helius-das-getassetsbyowner-nfts.html",
        "t": "How do I list a Solana wallet's NFTs with Helius DAS getAssetsByOwner?",
        "d": "Call getAssetsByOwner on a Helius RPC endpoint with the ownerAddress, page and limit; the Digital Asset Standard response lists every asset…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-jito-solana-client.html",
        "t": "What does the Jito-Solana validator client add?",
        "d": "Jito-Solana is a validator client fork of Agave that integrates Jito's block engine and relayer so validators receive transaction bundles…"
      }
    ]
  },
  {
    "slug": "crypto-soldev-create-helius-webhook-api",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I create a Helius webhook through the API?",
    "shortQ": "You create a Helius webhook with a POST to the webhooks endpoint with your API key in the query string, sending a JSON body with the webhookURL, transactionTypes, accountAddresses and webhookType. The response returns the webhook id to update or delete it later, and webhooks can be listed and edited through the same endpoints.",
    "title": "Create a Helius Webhook via API | AutoCat",
    "desc": "You create a Helius webhook with a POST to the webhooks endpoint with your API key in the query string, sending a JSON body with the webhookURL, transactionTypes, accountAddresses and webhookType.",
    "keywords": "crypto soldev create helius webhook, dev · webhooks & automation, how do i create a helius webhook through the api",
    "lede": "The webhook is a managed resource created and updated through the provider's REST API with the key in the URL.",
    "short": [
      {
        "b": "The short answer.",
        "t": "You create a Helius webhook with a POST to the webhooks endpoint with your API key in the query string, sending a JSON body with the webhookURL, transactionTypes, accountAddresses and webhookType."
      },
      {
        "b": "Most common cause.",
        "t": "The create call returned a webhook id that was stored for later updates."
      },
      {
        "b": "The fix.",
        "t": "Send the required fields and store the returned webhook id."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "The webhook is a managed resource created and updated through the provider's REST API with the key in the URL."
        ],
        "code": {
          "lines": [
            "POST /v0/webhooks?api-key=KEY",
            "{ webhookURL: '<url>', transactionTypes: ['TRANSFER','SWAP'], accountAddresses: ['<addr>'], webhookType: 'enhanced' }",
            "GET /v0/webhooks?api-key=KEY (list); PUT /v0/webhooks/{id} (update)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The create call returned a webhook id that was stored for later updates.",
          "The transactionTypes were invalid and the request was rejected.",
          "The webhook was updated with a new address through the PUT endpoint."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send the required fields and store the returned webhook id.",
          "Use valid transaction type names from the API documentation.",
          "List webhooks periodically to review and remove unused ones."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create a Helius webhook through the API?",
        "a": "You create a Helius webhook with a POST to the webhooks endpoint with your API key in the query string, sending a JSON body with the webhookURL, transactionTypes, accountAddresses and webhookType. The response returns the webhook id to update or delete it later, and webhooks can be listed and edited through the same endpoints."
      },
      {
        "q": "Where is the API key passed?",
        "a": "It is passed in the query string as api-key for the Helius webhook endpoints."
      },
      {
        "q": "Can I set an auth header?",
        "a": "Yes, the authorizationHeader field in the webhook configuration."
      },
      {
        "q": "How do I delete a webhook?",
        "a": "Call the DELETE method on the webhook id to remove the webhook."
      }
    ],
    "links": [
      {
        "h": "/errors/failed-to-fetch.html",
        "t": "Failed to fetch",
        "d": "What a fetch rejection hides about the network or CORS."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-knots-vs-core-policy.html",
        "t": "What is Bitcoin Knots, and how does it differ from Bitcoin Core policy?",
        "d": "Bitcoin Knots is a fork of Bitcoin Core with the same consensus rules and full validation, but stricter default relay and mempool policies.…"
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-uptime-missed.html",
        "t": "What uptime does an Ethereum validator need to stay profitable?",
        "d": "Ethereum validators earn rewards for timely attestations and proposals but are penalized for missed duties. Missing occasional attestations…"
      }
    ]
  },
  {
    "slug": "crypto-soldev-parse-helius-enhanced-webhook",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I parse a Helius enhanced webhook payload?",
    "shortQ": "An enhanced Helius webhook delivers an array of parsed transactions with type, description, tokenTransfers, nativeTransfers, accountData and events, so you can read transferred amounts and involved accounts without decoding raw instructions. Iterate the array, filter by type and the accounts you care about, and still verify the transaction signature on chain for critical actions.",
    "title": "Parsing Helius Enhanced Webhook Payload | AutoCat",
    "desc": "An enhanced Helius webhook delivers an array of parsed transactions with type, description, tokenTransfers, nativeTransfers, accountData and events, so you can read transferred amounts and involved…",
    "keywords": "crypto soldev parse helius enhanced, dev · webhooks & automation, how do i parse a helius enhanced webhook payload",
    "lede": "The enhanced payload is already decoded into transfers, events and account changes, which is simpler than raw instruction data.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An enhanced Helius webhook delivers an array of parsed transactions with type, description, tokenTransfers, nativeTransfers, accountData and events, so you can read transferred amounts and involved accounts without decoding raw instructions."
      },
      {
        "b": "Why it happens.",
        "t": "The payload was an array of transactions and the handler processed each one."
      },
      {
        "b": "What to do.",
        "t": "Iterate the payload array and dedupe by transaction signature."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The enhanced payload is already decoded into transfers, events and account changes, which is simpler than raw instruction data."
        ],
        "code": {
          "lines": [
            "for (const tx of payload) {",
            "  if (tx.type === 'TRANSFER' && tx.tokenTransfers.length) { ... }",
            "  // tx.signature, tx.tokenTransfers[].fromUserAccount / toUserAccount / tokenAmount",
            "}"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The payload was an array of transactions and the handler processed each one.",
          "The token transfer amount was a formatted string and needed number conversion.",
          "The handler checked the signature on chain before updating the balance."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Iterate the payload array and dedupe by transaction signature.",
          "Use the parsed tokenTransfers and nativeTransfers fields with their units.",
          "Verify the signature on chain for high-value decisions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I parse a Helius enhanced webhook payload?",
        "a": "An enhanced Helius webhook delivers an array of parsed transactions with type, description, tokenTransfers, nativeTransfers, accountData and events, so you can read transferred amounts and involved accounts without decoding raw instructions. Iterate the array, filter by type and the accounts you care about, and still verify the transaction signature on chain for critical actions."
      },
      {
        "q": "Is the payload always parsed?",
        "a": "For enhanced webhooks yes; raw webhooks deliver the raw transaction for you to decode."
      },
      {
        "q": "What does type mean?",
        "a": "It is the transaction category such as TRANSFER, SWAP or NFT_SALE."
      },
      {
        "q": "Are amounts strings or numbers?",
        "a": "They are usually formatted strings for display and raw amounts need care with precision."
      }
    ],
    "links": [
      {
        "h": "/errors/cors-missing-allow-origin.html",
        "t": "CORS missing Allow-Origin",
        "d": "The browser blocked a response that lacks the CORS header."
      },
      {
        "h": "/qa/crypto-nodeops-solana-jito-solana-client.html",
        "t": "What does the Jito-Solana validator client add?",
        "d": "Jito-Solana is a validator client fork of Agave that integrates Jito's block engine and relayer so validators receive transaction bundles…"
      },
      {
        "h": "/qa/solana-getblocktime-null-vs-skipped-slot.html",
        "t": "Why does getBlockTime return null or -32007 for a slot?",
        "d": "Why getBlockTime answers null or -32007"
      }
    ]
  },
  {
    "slug": "crypto-soldev-schedule-recurring-transactions",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I schedule recurring Solana transactions?",
    "shortQ": "Solana has no native recurring timer, so scheduled payments use an off-chain cron worker that builds, signs and sends a transaction at the scheduled time, or a program with a crank that someone calls. For the off-chain approach, store the schedule and use durable nonces or retries so a missed window can be recovered, and monitor for failed transactions.",
    "title": "Scheduling Recurring Solana Transactions | AutoCat",
    "desc": "Solana has no native recurring timer, so scheduled payments use an off-chain cron worker that builds, signs and sends a transaction at the scheduled time, or a program with a crank that someone calls.",
    "keywords": "crypto soldev schedule recurring transactions, dev · webhooks & automation, how do i schedule recurring solana transactions",
    "lede": "Recurring actions rely on an external scheduler or a program crank because the chain itself cannot run code on a timer.",
    "short": [
      {
        "b": "In short.",
        "t": "Solana has no native recurring timer, so scheduled payments use an off-chain cron worker that builds, signs and sends a transaction at the scheduled time, or a program with a crank that someone calls."
      },
      {
        "b": "Usual trigger.",
        "t": "The cron worker ran every hour and sent the scheduled payment."
      },
      {
        "b": "How to resolve it.",
        "t": "Run a reliable cron worker with alerting on failures and retries."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Recurring actions rely on an external scheduler or a program crank because the chain itself cannot run code on a timer."
        ],
        "code": {
          "lines": [
            "cron -> build tx -> sign -> send -> confirm",
            "// or program with a crank: anyone calls execute() on schedule",
            "// durable nonce for a recoverable signed tx"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The cron worker ran every hour and sent the scheduled payment.",
          "The transaction failed when the worker missed a window and the user was paid late.",
          "A program crank was used for trustless recurring execution."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Run a reliable cron worker with alerting on failures and retries.",
          "Use durable nonces if a scheduled transaction must be sent later.",
          "Consider a program crank for trustless automation with on-chain conditions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I schedule recurring Solana transactions?",
        "a": "Solana has no native recurring timer, so scheduled payments use an off-chain cron worker that builds, signs and sends a transaction at the scheduled time, or a program with a crank that someone calls. For the off-chain approach, store the schedule and use durable nonces or retries so a missed window can be recovered, and monitor for failed transactions."
      },
      {
        "q": "Is there a native scheduler on Solana?",
        "a": "No, you use an off-chain scheduler or an on-chain crank pattern."
      },
      {
        "q": "What is a crank?",
        "a": "It is a function anyone can call to advance a program's scheduled task."
      },
      {
        "q": "Can a scheduled tx fail silently?",
        "a": "Yes, so monitor the confirmation and receipt rather than assuming the send succeeded."
      }
    ],
    "links": [
      {
        "h": "/errors/cors-missing-allow-origin.html",
        "t": "CORS missing Allow-Origin",
        "d": "The browser blocked a response that lacks the CORS header."
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-core-tor-onion-node.html",
        "t": "How does a Bitcoin node run over Tor and advertise an onion address?",
        "d": "Run Tor locally, point Bitcoin Core at it with proxy settings such as -proxy=127.0.0.1:9050 and -listenonion=1 with Tor control access, and…"
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-uptime-missed.html",
        "t": "What uptime does an Ethereum validator need to stay profitable?",
        "d": "Ethereum validators earn rewards for timely attestations and proposals but are penalized for missed duties. Missing occasional attestations…"
      }
    ]
  },
  {
    "slug": "crypto-soldev-durable-nonce-scheduled-payments",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do durable nonces help scheduled payments on Solana?",
    "shortQ": "A durable nonce lets you sign a transaction ahead of time with a nonce value instead of a recent blockhash, so it stays valid until the nonce advances and can be submitted at the scheduled time even if a worker was late. The signer must store the signed transaction and send the advance instruction first, and if the transaction must be cancelled, spend the nonce with another transaction.",
    "title": "Durable Nonces for Scheduled Payments | AutoCat",
    "desc": "A durable nonce lets you sign a transaction ahead of time with a nonce value instead of a recent blockhash, so it stays valid until the nonce advances and can be submitted at the scheduled time even…",
    "keywords": "crypto soldev durable nonce scheduled, dev · webhooks & automation, how do durable nonces help scheduled payments on solana",
    "lede": "Durable nonces remove the short blockhash expiry for pre-signed scheduled transactions, letting a service send them whenever needed.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A durable nonce lets you sign a transaction ahead of time with a nonce value instead of a recent blockhash, so it stays valid until the nonce advances and can be submitted at the scheduled time even if a worker was late."
      },
      {
        "b": "Common trigger.",
        "t": "The payment was signed a day in advance and sent at the scheduled time with a durable nonce."
      },
      {
        "b": "What fixes it.",
        "t": "Create a nonce account and use its value as the blockhash in the pre-signed transaction."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Durable nonces remove the short blockhash expiry for pre-signed scheduled transactions, letting a service send them whenever needed."
        ],
        "code": {
          "lines": [
            "// create nonce account (80 bytes) + authority",
            "// tx: nonceAdvance at ix 0, rest of instructions, durable nonce as blockhash",
            "sign now -> send later (same nonce once)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The payment was signed a day in advance and sent at the scheduled time with a durable nonce.",
          "The nonce was already used by another transaction and the scheduled send failed.",
          "The worker sent the advance instruction and the payment instruction in one transaction."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Create a nonce account and use its value as the blockhash in the pre-signed transaction.",
          "Include the advance instruction at index zero when sending.",
          "Treat each nonce as single use and create new ones for each scheduled payment."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do durable nonces help scheduled payments on Solana?",
        "a": "A durable nonce lets you sign a transaction ahead of time with a nonce value instead of a recent blockhash, so it stays valid until the nonce advances and can be submitted at the scheduled time even if a worker was late. The signer must store the signed transaction and send the advance instruction first, and if the transaction must be cancelled, spend the nonce with another transaction."
      },
      {
        "q": "Does the nonce expire?",
        "a": "No, it stays valid until it is used, unlike a recent blockhash."
      },
      {
        "q": "Can I cancel a pre-signed transaction?",
        "a": "Yes, by spending the nonce with a different transaction from the authority."
      },
      {
        "q": "What authority signs the advance?",
        "a": "The nonce account's authority must sign the advance instruction."
      }
    ],
    "links": [
      {
        "h": "/errors/cors-missing-allow-origin.html",
        "t": "CORS missing Allow-Origin",
        "d": "The browser blocked a response that lacks the CORS header."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-checkpoint-sync-fast.html",
        "t": "How does checkpoint sync speed up a new Ethereum node?",
        "d": "Checkpoint sync lets a consensus client start from a recent finalized checkpoint state instead of replaying the beacon chain from genesis.…"
      },
      {
        "h": "/qa/solana-helius-webhook-not-firing.html",
        "t": "Why is my Helius webhook not firing, and how do I verify its auth header?",
        "d": "A Helius webhook fires only for transactions that involve an address on its account list and match its configured transaction types; a…"
      }
    ]
  },
  {
    "slug": "crypto-soldev-recurring-payment-automation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I automate recurring crypto payments on Solana?",
    "shortQ": "Recurring payments can be automated with a backend scheduler holding a limited wallet key, a program with delegated authority and a schedule stored on chain, or a subscription contract that pulls an approved amount each period. Whichever you use, limit the wallet's balance, set a max amount and monitor the transactions, because automation means a bug can repeat on every schedule.",
    "title": "Automating Recurring Payments on Solana | AutoCat",
    "desc": "Recurring payments can be automated with a backend scheduler holding a limited wallet key, a program with delegated authority and a schedule stored on chain, or a subscription contract that pulls an…",
    "keywords": "crypto soldev recurring payment automation, dev · webhooks & automation, how do i automate recurring crypto payments on solana",
    "lede": "The pattern is an authority that is allowed to pay on a schedule, with a cap and monitoring so automation cannot run away.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Recurring payments can be automated with a backend scheduler holding a limited wallet key, a program with delegated authority and a schedule stored on chain, or a subscription contract that pulls an approved amount each period."
      },
      {
        "b": "Most common cause.",
        "t": "The scheduler paid a subscription each month from a dedicated limited-balance wallet."
      },
      {
        "b": "The fix.",
        "t": "Use a dedicated wallet with a limited balance for automation."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The pattern is an authority that is allowed to pay on a schedule, with a cap and monitoring so automation cannot run away."
        ],
        "code": {
          "lines": [
            "option A: backend key with limited balance + cron",
            "option B: program with delegate + on-chain schedule, crank executes",
            "// cap amount, alert failures, use a separate wallet"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The scheduler paid a subscription each month from a dedicated limited-balance wallet.",
          "The automation used an unlimited balance wallet and a bug sent repeated payments.",
          "A program with delegated authority handled the payment and the crank triggered it."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a dedicated wallet with a limited balance for automation.",
          "Set a per-payment cap and monitor every transaction.",
          "Consider on-chain delegated authority for trustless subscriptions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I automate recurring crypto payments on Solana?",
        "a": "Recurring payments can be automated with a backend scheduler holding a limited wallet key, a program with delegated authority and a schedule stored on chain, or a subscription contract that pulls an approved amount each period. Whichever you use, limit the wallet's balance, set a max amount and monitor the transactions, because automation means a bug can repeat on every schedule."
      },
      {
        "q": "Can Solana pull payments like a card subscription?",
        "a": "A program or delegation can pull an approved amount under the rules you set."
      },
      {
        "q": "What is the main risk?",
        "a": "A bug repeating payments, which a limited balance and caps mitigate."
      },
      {
        "q": "Should I use a durable nonce?",
        "a": "It helps if the transaction is signed ahead and may be sent later."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/solana-helius-webhook-not-firing.html",
        "t": "Why is my Helius webhook not firing, and how do I verify its auth header?",
        "d": "A Helius webhook fires only for transactions that involve an address on its account list and match its configured transaction types; a…"
      },
      {
        "h": "/qa/crypto-soldev-helius-enhanced-transactions-api.html",
        "t": "How do I get readable Solana transaction history from Helius?",
        "d": "Call the Helius Enhanced Transactions API at /v0/addresses/{address}/transactions with your API key. It returns parsed transactions with a…"
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-actions-blinks",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "What are Solana Actions and Blinks?",
    "shortQ": "Solana Actions are APIs that return a transaction for a user to sign, defined by a specification over an actions URL, and Blinks are shareable links or social media cards that render the action's metadata and let a user execute it with a wallet. They let a website or social post offer an on-chain action such as a swap, tip or mint directly in the client, and the action endpoint answers with a transaction and its metadata.",
    "title": "Solana Actions and Blinks Explained | AutoCat",
    "desc": "Solana Actions are APIs that return a transaction for a user to sign, defined by a specification over an actions URL, and Blinks are shareable links or social media cards that render the action's…",
    "keywords": "crypto soldev solana actions blinks, dev · webhooks & automation, what are solana actions and blinks",
    "lede": "An Action is an HTTP endpoint following the Solana Actions spec that returns a signable transaction, and a Blink is its client-rendered link.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Solana Actions are APIs that return a transaction for a user to sign, defined by a specification over an actions URL, and Blinks are shareable links or social media cards that render the action's metadata and let a user execute it with a wallet."
      },
      {
        "b": "Why it happens.",
        "t": "The Blink link rendered a button and the user signed the transaction through the action API."
      },
      {
        "b": "What to do.",
        "t": "Implement the action endpoint per the spec with metadata GET and transaction POST."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "An Action is an HTTP endpoint following the Solana Actions spec that returns a signable transaction, and a Blink is its client-rendered link."
        ],
        "code": {
          "lines": [
            "GET action URL -> metadata (title, icon, label)",
            "POST action URL with account -> transaction (base64, serialized)",
            "// client signs with wallet and sends; confirm endpoint optional"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The Blink link rendered a button and the user signed the transaction through the action API.",
          "The action endpoint did not return the required CORS headers and the client could not fetch it.",
          "The action linked to a GET URL that only returned metadata and the button handled the POST."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Implement the action endpoint per the spec with metadata GET and transaction POST.",
          "Set the CORS headers required for Blinks clients.",
          "Validate the account in the POST and return a transaction the client can sign."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are Solana Actions and Blinks?",
        "a": "Solana Actions are APIs that return a transaction for a user to sign, defined by a specification over an actions URL, and Blinks are shareable links or social media cards that render the action's metadata and let a user execute it with a wallet. They let a website or social post offer an on-chain action such as a swap, tip or mint directly in the client, and the action endpoint answers with a transaction and its metadata."
      },
      {
        "q": "Is a Blink a transaction?",
        "a": "No, it is a link that clients render as an interactive card and the action returns the transaction."
      },
      {
        "q": "What can an Action do?",
        "a": "Any on-chain operation a transaction can express, such as tip, swap, mint or vote."
      },
      {
        "q": "Is an Action trusted by wallets?",
        "a": "Wallets apply their own caution, so action authors should validate input and explain the action."
      }
    ],
    "links": [
      {
        "h": "/errors/failed-to-fetch.html",
        "t": "Failed to fetch",
        "d": "What a fetch rejection hides about the network or CORS."
      },
      {
        "h": "/qa/crypto-nodeops-solana-jito-solana-client.html",
        "t": "What does the Jito-Solana validator client add?",
        "d": "Jito-Solana is a validator client fork of Agave that integrates Jito's block engine and relayer so validators receive transaction bundles…"
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-pay-request",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How does Solana Pay work for payment requests?",
    "shortQ": "Solana Pay encodes a payment request as a URL with the recipient in the path and the amount, token mint, reference and message as query parameters, which wallets scan to build a transfer transaction. The reference is a public key used to find the transaction on chain, and the merchant watches for a transaction that includes it to confirm payment.",
    "title": "Solana Pay Payment Requests | AutoCat",
    "desc": "Solana Pay encodes a payment request as a URL with the recipient in the path and the amount, token mint, reference and message as query parameters, which wallets scan to build a transfer transaction.",
    "keywords": "crypto soldev solana pay request, dev · webhooks & automation, how does solana pay work for payment requests",
    "lede": "Solana Pay is a URL standard that wallets turn into a transfer transaction, with a reference key for matching the payment on chain.",
    "short": [
      {
        "b": "In short.",
        "t": "Solana Pay encodes a payment request as a URL with the recipient in the path and the amount, token mint, reference and message as query parameters, which wallets scan to build a transfer transaction."
      },
      {
        "b": "Usual trigger.",
        "t": "The customer scanned the QR and the wallet built a transfer with the reference key."
      },
      {
        "b": "How to resolve it.",
        "t": "Generate a unique reference public key for each payment request."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "Solana Pay is a URL standard that wallets turn into a transfer transaction, with a reference key for matching the payment on chain."
        ],
        "code": {
          "lines": [
            "solana:<recipient>?amount=1.5&spl-token=<mint>&reference=<pubkey>&label=Shop&message=Order%20123",
            "// wallet transfers to recipient, includes reference in account keys",
            "// merchant: getSignaturesForAddress(reference) -> confirm"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The customer scanned the QR and the wallet built a transfer with the reference key.",
          "The merchant polled for the reference key and found the payment transaction.",
          "The amount was encoded incorrectly and the wallet showed the wrong figure."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Generate a unique reference public key for each payment request.",
          "Watch for a transaction that includes the reference to confirm payment.",
          "Test the URL format with a wallet before rolling it out."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Solana Pay work for payment requests?",
        "a": "Solana Pay encodes a payment request as a URL with the recipient in the path and the amount, token mint, reference and message as query parameters, which wallets scan to build a transfer transaction. The reference is a public key used to find the transaction on chain, and the merchant watches for a transaction that includes it to confirm payment."
      },
      {
        "q": "What is the reference for?",
        "a": "It is a key included in the transaction's account list so the merchant can find the payment."
      },
      {
        "q": "Is Solana Pay a protocol transaction?",
        "a": "It is a URL standard; the transaction is a normal Solana transfer."
      },
      {
        "q": "Can it work for tokens?",
        "a": "Yes, the spl-token parameter specifies the token mint for the payment."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/crypto-nodeops-validator-server-ssh-firewall.html",
        "t": "How do I harden a crypto validator server's SSH and firewall?",
        "d": "Use SSH key-only authentication, disable password and root logins, restrict SSH to admin IPs or a VPN and consider hardware-backed keys,…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-downtime-rewards.html",
        "t": "How much rewards does a Solana validator lose while offline?",
        "d": "Solana validators earn vote credits for timely votes and additional rewards when they produce leader blocks. An offline validator misses…"
      }
    ]
  },
  {
    "slug": "crypto-soldev-solana-pay-transaction-request",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I build a Solana Pay transaction request URL?",
    "shortQ": "A Solana Pay transaction request URL points to a link with a link parameter, such as solana:<link>?label=..., and the wallet sends a GET to the endpoint to receive a transaction and a POST with the account to receive a transaction the user can sign. This lets a web3 action, not only a simple transfer, be requested through a wallet via a URL, and the endpoint should return the transaction serialized in the spec's JSON format.",
    "title": "Solana Pay Transaction Request URL | AutoCat",
    "desc": "A Solana Pay transaction request URL points to a link with a link parameter, such as solana:?label=..., and the wallet sends a GET to the endpoint to receive a transaction and a POST with the account…",
    "keywords": "crypto soldev solana pay transaction, dev · webhooks & automation, how do i build a solana pay transaction request url",
    "lede": "For non-transfer actions, the wallet calls a transaction request endpoint following the Solana Pay transaction request spec.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A Solana Pay transaction request URL points to a link with a link parameter, such as solana:<link>?label=..., and the wallet sends a GET to the endpoint to receive a transaction and a POST with the account to receive a transaction the user can sign."
      },
      {
        "b": "Common trigger.",
        "t": "The wallet fetched the GET endpoint for the label and then POSTed the account for a transaction."
      },
      {
        "b": "What fixes it.",
        "t": "Implement the GET metadata and POST transaction steps per the specification."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "For non-transfer actions, the wallet calls a transaction request endpoint following the Solana Pay transaction request spec."
        ],
        "code": {
          "lines": [
            "solana:<link>?label=Shop (solana:... link param)",
            "GET link -> { label, icon }",
            "POST link { account } -> { transaction: base64 }",
            "// wallet signs and sends; spec confirms via signature"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet fetched the GET endpoint for the label and then POSTed the account for a transaction.",
          "The endpoint returned a raw transaction without the JSON wrapper and the wallet rejected it.",
          "The endpoint used the account to set the user as the transaction signer."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Implement the GET metadata and POST transaction steps per the specification.",
          "Return the transaction serialized in the JSON shape the spec expects.",
          "Use the account from the POST to set the fee payer and signer as intended."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I build a Solana Pay transaction request URL?",
        "a": "A Solana Pay transaction request URL points to a link with a link parameter, such as solana:<link>?label=..., and the wallet sends a GET to the endpoint to receive a transaction and a POST with the account to receive a transaction the user can sign. This lets a web3 action, not only a simple transfer, be requested through a wallet via a URL, and the endpoint should return the transaction serialized in the spec's JSON format."
      },
      {
        "q": "How is this different from a payment request?",
        "a": "A payment request is a simple transfer URL; a transaction request points to an endpoint that returns a custom transaction."
      },
      {
        "q": "Does the endpoint sign the transaction?",
        "a": "No, it returns the transaction for the wallet to sign and send."
      },
      {
        "q": "Can it include a reference?",
        "a": "Yes, the transaction can include reference keys for confirmation."
      }
    ],
    "links": [
      {
        "h": "/errors/http-405-method-not-allowed.html",
        "t": "HTTP 405 method not allowed",
        "d": "The endpoint exists but does not accept that HTTP method."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-client-pairing.html",
        "t": "Which consensus and execution clients do I pair for an Ethereum validator?",
        "d": "An Ethereum validator needs one execution client such as Geth, Nethermind, Besu, Reth or Erigon for execution and one consensus client such…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-hardware-spec.html",
        "t": "What hardware does a Solana Agave validator require in 2026?",
        "d": "A Solana validator needs a high-end machine: roughly 12 to 16 modern CPU cores or more, 256 GB or more RAM, a fast 2 TB or larger NVMe SSD…"
      }
    ]
  },
  {
    "slug": "crypto-soldev-clockwork-automation-status",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "What happened to Clockwork automation on Solana?",
    "shortQ": "Clockwork was a Solana automation protocol that let you schedule program calls with on-chain timers, but the team wound down the project and the platform is not relied on for new automation. Current scheduled workflows usually use off-chain cron and keeper services or other automation layers, so check that the automation service you pick is currently active before depending on it.",
    "title": "Clockwork Automation on Solana: Status | AutoCat",
    "desc": "Clockwork was a Solana automation protocol that let you schedule program calls with on-chain timers, but the team wound down the project and the platform is not relied on for new automation.",
    "keywords": "crypto soldev clockwork automation status, dev · webhooks & automation, what happened to clockwork automation on solana",
    "lede": "On-chain scheduling protocols on Solana have come and gone, which is why builders verify the service is still live before building on it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Clockwork was a Solana automation protocol that let you schedule program calls with on-chain timers, but the team wound down the project and the platform is not relied on for new automation."
      },
      {
        "b": "Most common cause.",
        "t": "The project integrated Clockwork and had to migrate when the platform wound down."
      },
      {
        "b": "The fix.",
        "t": "Check whether an automation service is actively maintained before building on it."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "On-chain scheduling protocols on Solana have come and gone, which is why builders verify the service is still live before building on it."
        ],
        "code": {
          "lines": [
            "// before depending on an automation service",
            "check last commit, community status, TVL/usage",
            "// alternatives: off-chain cron, keeper services"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The project integrated Clockwork and had to migrate when the platform wound down.",
          "The developer checked the automation service status before choosing it.",
          "The team used an off-chain scheduler for recurring transactions."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check whether an automation service is actively maintained before building on it.",
          "Keep the scheduling logic portable so you can move to another keeper.",
          "Have a fallback trigger for critical scheduled actions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happened to Clockwork automation on Solana?",
        "a": "Clockwork was a Solana automation protocol that let you schedule program calls with on-chain timers, but the team wound down the project and the platform is not relied on for new automation. Current scheduled workflows usually use off-chain cron and keeper services or other automation layers, so check that the automation service you pick is currently active before depending on it."
      },
      {
        "q": "Can I still use Clockwork?",
        "a": "The project was wound down, so new integrations should use a current alternative."
      },
      {
        "q": "What are the alternatives?",
        "a": "Off-chain cron workers, keeper networks and programs with crank functions."
      },
      {
        "q": "Why does on-chain automation fail?",
        "a": "Cost, funding and maintenance challenges for the service protocols."
      }
    ],
    "links": [
      {
        "h": "/errors/failed-to-fetch.html",
        "t": "Failed to fetch",
        "d": "What a fetch rejection hides about the network or CORS."
      },
      {
        "h": "/qa/crypto-soldev-helius-das-getassetsbygroup-collection.html",
        "t": "How do I list a Solana collection's NFTs with Helius DAS?",
        "d": "Call the Helius DAS method getAssetsByGroup with groupKey \"collection\" and groupValue set to the collection address, such as a Metaplex…"
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-client-diversity-slashing.html",
        "t": "Why does Ethereum client diversity matter for slashing risk?",
        "d": "Slashing penalties are correlated: the more validators slashed in the same period, the larger the penalty for each. If one client holds a…"
      }
    ]
  },
  {
    "slug": "crypto-soldev-github-actions-cron-solana",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I run a Solana script on a schedule with GitHub Actions?",
    "shortQ": "A GitHub Actions workflow with a schedule cron runs a job on GitHub's runners, which can run a Node or Bun script that sends Solana transactions using a secret key stored in the repository secrets. It is simple for low-frequency automation, but scheduled workflows can be delayed and may be disabled after inactivity, so it is not ideal for precise timing.",
    "title": "Scheduled Solana Scripts with GitHub Actions | AutoCat",
    "desc": "A GitHub Actions workflow with a schedule cron runs a job on GitHub's runners, which can run a Node or Bun script that sends Solana transactions using a secret key stored in the repository secrets.",
    "keywords": "crypto soldev github actions cron, dev · webhooks & automation, how do i run a solana script on a schedule with github actions",
    "lede": "GitHub Actions provides a cron trigger and a runner, making it a convenient scheduler for scripts without your own server.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A GitHub Actions workflow with a schedule cron runs a job on GitHub's runners, which can run a Node or Bun script that sends Solana transactions using a secret key stored in the repository secrets."
      },
      {
        "b": "Why it happens.",
        "t": "The workflow ran every hour and sent the scheduled Solana transaction."
      },
      {
        "b": "What to do.",
        "t": "Use GitHub Actions for low-frequency, non-time-critical automation."
      }
    ],
    "blocks": [
      {
        "h": "What the service checks",
        "p": [
          "GitHub Actions provides a cron trigger and a runner, making it a convenient scheduler for scripts without your own server."
        ],
        "code": {
          "lines": [
            "on: schedule: - cron: '0 * * * *'",
            "jobs: run: steps: uses actions/checkout; run: bun script.ts",
            "// secrets: RPC_URL, WALLET_KEY in repository secrets"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The workflow ran every hour and sent the scheduled Solana transaction.",
          "The GitHub Actions schedule was delayed during high load and the timing was off.",
          "The private key was stored in repository secrets and injected as an environment variable."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use GitHub Actions for low-frequency, non-time-critical automation.",
          "Store keys in repository secrets and never print them in logs.",
          "Add a manual workflow_dispatch trigger for testing and recovery."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I run a Solana script on a schedule with GitHub Actions?",
        "a": "A GitHub Actions workflow with a schedule cron runs a job on GitHub's runners, which can run a Node or Bun script that sends Solana transactions using a secret key stored in the repository secrets. It is simple for low-frequency automation, but scheduled workflows can be delayed and may be disabled after inactivity, so it is not ideal for precise timing."
      },
      {
        "q": "How precise is GitHub cron?",
        "a": "Schedules can be delayed by several minutes during busy periods."
      },
      {
        "q": "Are scheduled workflows disabled?",
        "a": "Yes, in repos with no activity for a long period GitHub may disable schedules."
      },
      {
        "q": "Can I use a hardware wallet?",
        "a": "No, the runner is a server; use a limited key or a remote signer."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-uptime-missed.html",
        "t": "What uptime does an Ethereum validator need to stay profitable?",
        "d": "Ethereum validators earn rewards for timely attestations and proposals but are penalized for missed duties. Missing occasional attestations…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-startup-snapshot.html",
        "t": "Why does a Solana validator start from a snapshot, and how do I pick one?",
        "d": "A Solana validator cannot replay the whole chain history from genesis, so it bootstraps from a recent full snapshot plus incremental…"
      }
    ]
  },
  {
    "slug": "crypto-soldev-serverless-cron-secrets",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I store secrets in a scheduled serverless function?",
    "shortQ": "A scheduled serverless function should read its API keys and wallet secrets from the platform's secret manager or environment variables configured in the console, never from source code or logs. Grant the function least-privilege access, use a limited wallet key for the automation, and rotate secrets if they are ever printed or exposed.",
    "title": "Secrets in Serverless Cron Functions | AutoCat",
    "desc": "A scheduled serverless function should read its API keys and wallet secrets from the platform's secret manager or environment variables configured in the console, never from source code or logs.",
    "keywords": "crypto soldev serverless cron secrets, dev · webhooks & automation, how do i store secrets in a scheduled serverless function",
    "lede": "Serverless platforms provide encrypted environment variables or a secrets store, which is the right place for keys used by a scheduled job.",
    "short": [
      {
        "b": "In short.",
        "t": "A scheduled serverless function should read its API keys and wallet secrets from the platform's secret manager or environment variables configured in the console, never from source code or logs."
      },
      {
        "b": "Usual trigger.",
        "t": "The wallet key was stored in the serverless platform's encrypted environment variables."
      },
      {
        "b": "How to resolve it.",
        "t": "Store secrets in the platform's encrypted environment variables or secret manager."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Serverless platforms provide encrypted environment variables or a secrets store, which is the right place for keys used by a scheduled job."
        ],
        "code": {
          "lines": [
            "// platform secret manager",
            "set env vars in console / secret store (encrypted at rest)",
            "// function reads process.env; never console.log the key",
            "// least privilege: dedicated wallet with limited balance"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet key was stored in the serverless platform's encrypted environment variables.",
          "A debug log printed the key and it had to be rotated.",
          "The function used a dedicated limited-balance wallet for automation."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Store secrets in the platform's encrypted environment variables or secret manager.",
          "Use a dedicated wallet with limited funds for scheduled automation.",
          "Rotate any secret that appears in logs or errors."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I store secrets in a scheduled serverless function?",
        "a": "A scheduled serverless function should read its API keys and wallet secrets from the platform's secret manager or environment variables configured in the console, never from source code or logs. Grant the function least-privilege access, use a limited wallet key for the automation, and rotate secrets if they are ever printed or exposed."
      },
      {
        "q": "Are serverless env vars secure?",
        "a": "They are encrypted at rest and injected at runtime, though anyone with console access can read them."
      },
      {
        "q": "Should I use a hardware wallet?",
        "a": "Serverless functions cannot use hardware wallets directly; a remote signer service is an option."
      },
      {
        "q": "How do I limit damage if the key leaks?",
        "a": "Keep a small balance on the automated wallet and monitor activity."
      }
    ],
    "links": [
      {
        "h": "/dev/cron-parser.html",
        "t": "Cron parser",
        "d": "Explain a cron expression and its next run times."
      },
      {
        "h": "/qa/crypto-nodeops-ethereum-validator-uptime-missed.html",
        "t": "What uptime does an Ethereum validator need to stay profitable?",
        "d": "Ethereum validators earn rewards for timely attestations and proposals but are penalized for missed duties. Missing occasional attestations…"
      },
      {
        "h": "/qa/crypto-soldev-helius-webhook-setup-auth.html",
        "t": "How do I set up a Helius webhook for incoming transfers?",
        "d": "Create a webhook with the Helius API: POST /v0/webhooks with your API key, the webhookURL, the transactionTypes to send, the…"
      }
    ]
  },
  {
    "slug": "crypto-soldev-subscription-resubscribe-restart",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Dev · Webhooks & Automation",
    "question": "How do I keep a Solana websocket subscription alive across restarts?",
    "shortQ": "A websocket subscription lives only for the connection, so after a restart or disconnect the bot must resubscribe and fill the gap by fetching transactions or blocks since the last processed slot. Store the last processed slot or signature, resubscribe on startup, and reconcile the missed range with RPC or an indexer before resuming live processing.",
    "title": "Keeping Solana Subscriptions Alive | AutoCat",
    "desc": "A websocket subscription lives only for the connection, so after a restart or disconnect the bot must resubscribe and fill the gap by fetching transactions or blocks since the last processed slot.",
    "keywords": "crypto soldev subscription resubscribe restart, dev · webhooks & automation, how do i keep a solana websocket subscription alive across restarts",
    "lede": "Subscriptions are stateful connections, so clients rebuild them on reconnect and backfill what they missed.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A websocket subscription lives only for the connection, so after a restart or disconnect the bot must resubscribe and fill the gap by fetching transactions or blocks since the last processed slot."
      },
      {
        "b": "Common trigger.",
        "t": "The bot restarted and missed transactions during the gap until it backfilled the missed slots."
      },
      {
        "b": "What fixes it.",
        "t": "Persist the last processed slot or signature so restarts can resume."
      }
    ],
    "blocks": [
      {
        "h": "How the API or bot works",
        "p": [
          "Subscriptions are stateful connections, so clients rebuild them on reconnect and backfill what they missed."
        ],
        "code": {
          "lines": [
            "persist lastSlot / lastSignature",
            "on start: subscribe -> fetch missed range (getBlock/getSignatures) -> resume",
            "// handle duplicate overlap with dedupe"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot restarted and missed transactions during the gap until it backfilled the missed slots.",
          "The last processed slot was stored in a database and restored on boot.",
          "The overlap between backfill and live subscription was deduped by signature."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Persist the last processed slot or signature so restarts can resume.",
          "Backfill the gap between the stored point and the live stream on startup.",
          "Dedupe overlapping events from the backfill and the live subscription."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I keep a Solana websocket subscription alive across restarts?",
        "a": "A websocket subscription lives only for the connection, so after a restart or disconnect the bot must resubscribe and fill the gap by fetching transactions or blocks since the last processed slot. Store the last processed slot or signature, resubscribe on startup, and reconcile the missed range with RPC or an indexer before resuming live processing."
      },
      {
        "q": "Are subscriptions durable?",
        "a": "No, a subscription belongs to its connection and ends when that connection closes."
      },
      {
        "q": "How do I fill the gap?",
        "a": "Fetch blocks or signatures for the missed slots and process them in order."
      },
      {
        "q": "Can websocket notifications be missed?",
        "a": "Yes, so periodic reconciliation against RPC reads is good practice."
      }
    ],
    "links": [
      {
        "h": "/errors/cors-missing-allow-origin.html",
        "t": "CORS missing Allow-Origin",
        "d": "The browser blocked a response that lacks the CORS header."
      },
      {
        "h": "/qa/crypto-nodeops-solana-rpc-node-bandwidth.html",
        "t": "How much bandwidth and storage does a Solana RPC node need?",
        "d": "A Solana RPC node needs far more resources than a validator: 256 to 512 GB or more RAM, many CPU cores, fast NVMe storage of 4 TB or more…"
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-knots-vs-core-policy.html",
        "t": "What is Bitcoin Knots, and how does it differ from Bitcoin Core policy?",
        "d": "Bitcoin Knots is a fork of Bitcoin Core with the same consensus rules and full validation, but stricter default relay and mempool policies.…"
      }
    ]
  }
];
