#!/usr/bin/env node
/* =====================================================================
   Batch 39 (2026-12-22): one hundred crypto answers — AI agents in crypto, x402 payments, DePIN and infrastructure networks.
   Slugs use prefixes crypto-agent- and crypto-depin-, disjoint from the
   live 1,600 answers and the sibling staged batches.
   Schema matches tools/qa-pages.batch34_crypto_tax_portfolio.js.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-agent-what-is-x402",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Payments",
    "question": "What is x402 and how does it work?",
    "shortQ": "x402 is an open payment protocol that uses the HTTP 402 Payment Required status code to let a client pay for a request. A server returns 402 with the price and the payment details, the client sends a signed payment in a header on the next request, and a facilitator verifies and settles it. It is designed for pay-per-request APIs and AI agents that need to pay small amounts in stablecoins without an account.",
    "title": "x402 Protocol Explained: Internet Payments for AI Agents | AutoCat",
    "desc": "x402 is an open payment protocol that uses the HTTP 402 Payment Required status code to let a client pay for a request.",
    "keywords": "crypto agent what is x402, ai agents payments, x402 work",
    "lede": "x402 turns the unused HTTP 402 status code into a paywall for machines. The buyer pays per request with a stablecoin instead of a subscription.",
    "short": [
      {
        "b": "Request and 402.",
        "t": "The server says the price and how to pay. x402 turns the unused HTTP 402 status code into a paywall for machines."
      },
      {
        "b": "Payment header.",
        "t": "The client resends the request with a signed payment."
      },
      {
        "b": "Facilitator settles.",
        "t": "A service verifies and settles the payment."
      }
    ],
    "blocks": [
      {
        "h": "How the flow works",
        "p": [
          "A client makes an HTTP request to a server. If the endpoint is paid and the client has not paid, the server returns a 402 status with a body that lists the accepted payment schemes, networks, the price and the receiving address. The client signs a payment authorisation and retries the request with an X-PAYMENT header. The server sends the payment to a facilitator, which verifies it and, for some schemes, settles it on-chain. The server then returns the content."
        ],
        "table": {
          "head": [
            "Step",
            "What happens"
          ],
          "rows": [
            [
              "Client request",
              "GET or POST to a paid endpoint"
            ],
            [
              "402 response",
              "Price, scheme, network and address"
            ],
            [
              "Client signs",
              "Authorises the payment"
            ],
            [
              "Retry with header",
              "Sends the payment proof"
            ],
            [
              "Facilitator",
              "Verifies and settles"
            ],
            [
              "200 response",
              "Content is returned"
            ]
          ]
        }
      },
      {
        "h": "What it is used for",
        "p": [
          "The protocol is used for API calls, data feeds, AI inference and any small pay-per-use service. An AI agent can call a paid tool when it needs it, without a credit card or a monthly account. Many implementations use USDC on Base or Solana because the fees are low."
        ]
      },
      {
        "h": "What is still new",
        "p": [
          "x402 is still an evolving standard. The supported schemes, the facilitator model and the clients change quickly. Check the current specification and the facilitator's terms. A server should treat the payment as one part of its access control and should still rate-limit and authenticate where needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is x402 and how does it work?",
        "a": "x402 is an open payment protocol that uses the HTTP 402 Payment Required status code to let a client pay for a request. A server returns 402 with the price and the payment details, the client sends a signed payment in a header on the next request, and a facilitator verifies and settles it. It is designed for pay-per-request APIs and AI agents that need to pay small amounts in stablecoins without an account."
      },
      {
        "q": "Is x402 a blockchain or a coin?",
        "a": "No. It is an HTTP-level payment protocol that can use different payment schemes, often a stablecoin on a fast chain."
      },
      {
        "q": "Do I need an API key to use x402?",
        "a": "Not for the payment itself; the server may still require an identity or a policy. Some servers use x402 as the access control."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      },
      {
        "h": "/qa/why-json-parse-breaks-18-digit-ids.html",
        "t": "Why does JSON.parse() corrupt 18-digit IDs?",
        "d": "Why JSON.parse() corrupts 18-digit IDs"
      },
      {
        "h": "/qa/jwt-decode-vs-verify-security.html",
        "t": "Is decoding a JWT in the browser safe, and why is decode not verify?",
        "d": "JWT: why decoding is not verifying"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-payment-header",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Payments",
    "question": "What goes in an x402 payment header?",
    "shortQ": "In x402, the client sends the signed payment in an X-PAYMENT header on a retry request. The header is usually a base64-encoded JSON object with the payment scheme, the network, the payload signed by the payer's wallet and any extra fields the scheme requires. On a response, the server may return an X-PAYMENT-RESPONSE header that confirms the settlement.",
    "title": "x402 Payment Header: X-PAYMENT Format | AutoCat",
    "desc": "In x402, the client sends the signed payment in an X-PAYMENT header on a retry request. The header is usually a base64-encoded JSON object with the payment scheme, the network, the payload signed by…",
    "keywords": "crypto agent x402 payment header, ai agents payments, goes x402 payment",
    "lede": "The payment header carries the proof the client paid. The server decodes it, verifies it and only then serves the content.",
    "short": [
      {
        "b": "X-PAYMENT header.",
        "t": "Base64-encoded payment payload. The payment header carries the proof the client paid."
      },
      {
        "b": "Scheme and network.",
        "t": "Which payment method and chain."
      },
      {
        "b": "Payload.",
        "t": "A signed authorisation from the payer's wallet."
      }
    ],
    "blocks": [
      {
        "h": "The header format",
        "p": [
          "When a server returns a 402, the body lists the accepted schemes, for example an exact-amount payment on a network such as Base or Solana. The client builds a payload with the scheme, the network and a signed authorisation matching the amount and the recipient. It base64-encodes the JSON and puts it in the X-PAYMENT header of the retry."
        ],
        "table": {
          "head": [
            "Header",
            "Direction",
            "Purpose"
          ],
          "rows": [
            [
              "X-PAYMENT",
              "Client to server",
              "Encoded payment proof"
            ],
            [
              "X-PAYMENT-RESPONSE",
              "Server to client",
              "Settlement or receipt"
            ],
            [
              "402 body",
              "Server to client",
              "Payment options and price"
            ],
            [
              "Retry",
              "Client",
              "Repeat the request with the proof"
            ]
          ]
        }
      },
      {
        "h": "What the server checks",
        "p": [
          "The server or its facilitator decodes the header, checks the scheme and network, verifies the signature and the amount, and ensures the payment has not been used before. For a direct transfer scheme, the payment may be an on-chain transaction. For an authorisation scheme, the facilitator settles it. The response can include an X-PAYMENT-RESPONSE header with the settlement reference."
        ]
      },
      {
        "h": "Common errors",
        "p": [
          "Common errors include sending the header on the first request without a prior 402, signing the wrong amount, using the wrong network, reusing a payment proof and a stale nonce. Read the 402 body carefully and use the client library from the protocol or the facilitator."
        ]
      }
    ],
    "faq": [
      {
        "q": "What goes in an x402 payment header?",
        "a": "In x402, the client sends the signed payment in an X-PAYMENT header on a retry request. The header is usually a base64-encoded JSON object with the payment scheme, the network, the payload signed by the payer's wallet and any extra fields the scheme requires. On a response, the server may return an X-PAYMENT-RESPONSE header that confirms the settlement."
      },
      {
        "q": "Is the payment header encrypted?",
        "a": "It is base64-encoded JSON, not encrypted. Do not put a private key in it. The payload is a signed authorisation, not your seed phrase."
      },
      {
        "q": "What if the server responds 402 again?",
        "a": "The payment may have been invalid or insufficient. Read the new 402 body for the reason and the accepted options."
      }
    ],
    "links": [
      {
        "h": "/qa/http-429-retry-after-header-handling.html",
        "t": "How should a client read a 429 Retry-After header?",
        "d": "Reading Retry-After: seconds or a date"
      },
      {
        "h": "/qa/solana-message-header-3-bytes.html",
        "t": "What do the three header bytes of a Solana message mean?",
        "d": "The three header bytes and the order they impose"
      },
      {
        "h": "/qa/solana-drift-funding-rate-payments.html",
        "t": "How do Drift's funding rate payments work, and who pays whom?",
        "d": "On Drift, when the perpetual price trades above the spot index, longs pay shorts a funding payment (and shorts pay longs when it trades…"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-facilitator-verify-settle",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Payments",
    "question": "What does an x402 facilitator do?",
    "shortQ": "An x402 facilitator is a service that verifies a payment payload and settles it on-chain for the server. It checks the signature, the amount, the recipient and any replay rules, then submits the payment transaction or confirms the transfer. It lets a server accept x402 payments without running its own blockchain infrastructure. The server trusts the facilitator's response and may also verify the transfer itself.",
    "title": "x402 Facilitator: Verify and Settle Payments | AutoCat",
    "desc": "An x402 facilitator is a service that verifies a payment payload and settles it on-chain for the server.",
    "keywords": "crypto agent x402 facilitator verify settle, ai agents payments, x402 facilitator",
    "lede": "A facilitator is the payment processor behind x402. It verifies the buyer's proof and settles the money so the server does not need to run a node.",
    "short": [
      {
        "b": "Verify.",
        "t": "Checks signature, amount, recipient and replay. A facilitator is the payment processor behind x402."
      },
      {
        "b": "Settle.",
        "t": "Submits or confirms the on-chain payment."
      },
      {
        "b": "Simplify.",
        "t": "The server does not run its own chain node."
      }
    ],
    "blocks": [
      {
        "h": "What a facilitator does",
        "p": [
          "The facilitator receives the payment payload from the server. It checks the scheme and network, the payer's signature and the amount against the price, and the recipient address. It also needs a replay protection rule so the same payment cannot be used twice. If valid, it settles the payment on-chain, either by submitting the signed transaction or by confirming the transfer, and returns a result to the server."
        ],
        "table": {
          "head": [
            "Facilitator step",
            "What it checks"
          ],
          "rows": [
            [
              "Decode",
              "Scheme and network"
            ],
            [
              "Verify",
              "Signature, amount and recipient"
            ],
            [
              "Replay",
              "Payment not previously used"
            ],
            [
              "Settle",
              "On-chain transaction or confirmation"
            ],
            [
              "Respond",
              "Success or error to the server"
            ]
          ]
        }
      },
      {
        "h": "Who runs one",
        "p": [
          "Facilitators can be run by a payment company, a wallet provider or the project itself. A server can integrate a facilitator's API or use an open-source implementation. The verification is usually fast; the settlement may take a block or a promise."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Check the facilitator's fees, supported networks, settlement delay and uptime. A facilitator that only verifies without settling must still have a finality rule. Read whether the server trusts the facilitator's word or verifies the transaction on-chain. A failure or a fake facilitator can let unpaid requests through."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does an x402 facilitator do?",
        "a": "An x402 facilitator is a service that verifies a payment payload and settles it on-chain for the server. It checks the signature, the amount, the recipient and any replay rules, then submits the payment transaction or confirms the transfer. It lets a server accept x402 payments without running its own blockchain infrastructure. The server trusts the facilitator's response and may also verify the transfer itself."
      },
      {
        "q": "Can a server act as its own facilitator?",
        "a": "Yes. It can run the verification and settlement logic itself if it has a node and the protocol libraries."
      },
      {
        "q": "What happens if the facilitator is down?",
        "a": "Paid requests may fail or the server can fall back to its own verification. A server should have a fallback or a queue."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      },
      {
        "h": "/qa/crypto-discord-fake-collab-land-verify.html",
        "t": "Is the “collab” or “land the role, verify here” message in a Discord server a scam?",
        "d": "Yes — a DM or channel post offering a collab airdrop that sends you to a verify or connect site is a wallet-drainer lure; the fake site…"
      },
      {
        "h": "/qa/solana-zeta-markets-margin-settlement.html",
        "t": "How does a Zeta Markets margin account settle, and why was my position liquidated or my margin locked?",
        "d": "Zeta marks every position in a cross-margined USDC account at its oracle price, liquidates when the account fails its maintenance margin…"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-http-402-flow",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Payments",
    "question": "How does an HTTP 402 payment flow work step by step?",
    "shortQ": "In an x402 flow, the client requests a paid resource and gets a 402 with the price and payment options. The client chooses an option, signs the payment and retries the request with the payment in the X-PAYMENT header. The server passes the payment to a facilitator, which verifies and settles it, then the server returns the resource. The flow is stateless between the first request and the retry.",
    "title": "HTTP 402 Payment Flow for x402 APIs | AutoCat",
    "desc": "In an x402 flow, the client requests a paid resource and gets a 402 with the price and payment options.",
    "keywords": "crypto agent x402 http 402 flow, ai agents payments, http payment flow",
    "lede": "A 402 flow is a paid retry: ask, get a bill, pay, retry with proof, and receive the content. The server keeps no session between the first request and the paid retry.",
    "short": [
      {
        "b": "Ask.",
        "t": "A request to a paid endpoint. A 402 flow is a paid retry: ask, get a bill, pay, retry with proof, and receive the content."
      },
      {
        "b": "Bill.",
        "t": "The 402 response with the price."
      },
      {
        "b": "Pay and retry.",
        "t": "A new request with the payment header."
      }
    ],
    "blocks": [
      {
        "h": "The step-by-step flow",
        "p": [
          "Step one: the client sends the normal request. Step two: the server returns 402 with a body describing the accepted payments, the amount and the resource. Step three: the client builds and signs a payment for that amount. Step four: the client repeats the request with the X-PAYMENT header. Step five: the server validates via the facilitator and returns 200 with the content."
        ],
        "table": {
          "head": [
            "Step",
            "Request",
            "Response"
          ],
          "rows": [
            [
              "1",
              "GET /paid",
              "402 with options"
            ],
            [
              "2",
              "Sign payment",
              "Local wallet step"
            ],
            [
              "3",
              "GET /paid + X-PAYMENT",
              "Verify and settle"
            ],
            [
              "4",
              "Server returns",
              "200 with content"
            ],
            [
              "Failure",
              "Retry limit",
              "402 with error"
            ]
          ]
        }
      },
      {
        "h": "The stateless design",
        "p": [
          "The flow is stateless: the server does not store a session for the first request. Every request carries its own proof. That makes it easy to scale and to use from an AI agent that has no account. The client must store or reuse the proof only for one retry, because a payment proof is single-use."
        ]
      },
      {
        "h": "Error handling",
        "p": [
          "If the payment is rejected, the server returns 402 again with an error. If the resource changes price, the client must use the new 402. If the settlement is slow, the server may return a receipt and serve the content after verification. A client should set a maximum price and a retry limit to avoid a loop."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an HTTP 402 payment flow work step by step?",
        "a": "In an x402 flow, the client requests a paid resource and gets a 402 with the price and payment options. The client chooses an option, signs the payment and retries the request with the payment in the X-PAYMENT header. The server passes the payment to a facilitator, which verifies and settles it, then the server returns the resource. The flow is stateless between the first request and the retry."
      },
      {
        "q": "Can the client send the payment header on the first request?",
        "a": "Some servers accept a payment header without a prior 402 if the client already knows the price from discovery. The standard flow starts with a 402."
      },
      {
        "q": "What if the resource is delivered but the settlement fails?",
        "a": "The server and the facilitator need a rule. Most verify before serving, so a failed settlement should not return the content."
      }
    ],
    "links": [
      {
        "h": "/qa/http-502-bad-gateway-vs-504-timeout.html",
        "t": "When a gateway returns 502 or 504, what actually failed?",
        "d": "502 vs 504: which side failed"
      },
      {
        "h": "/qa/http-401-vs-403-api-auth.html",
        "t": "Should an API answer a bad token with 401 or with 403?",
        "d": "401 vs 403 in an API"
      },
      {
        "h": "/qa/http-304-no-body-conditional-request.html",
        "t": "Why does a 304 response have no body?",
        "d": "Why a 304 carries no body"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-usdc-base",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Payments",
    "question": "Why is USDC on Base common for x402 payments?",
    "shortQ": "USDC on Base is common for x402 because the stablecoin price is simple, the transaction fees are low and the network is fast. Base is an Ethereum Layer 2, so the payment can be settled on-chain with an EIP-3009 style authorisation or a transfer. A server or facilitator on Base can accept small payments per request without the gas cost eating the amount.",
    "title": "x402 with USDC on Base: Fees and Speed | AutoCat",
    "desc": "USDC on Base is common for x402 because the stablecoin price is simple, the transaction fees are low and the network is fast.",
    "keywords": "crypto agent x402 usdc base, ai agents payments, usdc base common",
    "lede": "USDC gives a stable price and Base gives low fees. Together they make small per-request payments practical.",
    "short": [
      {
        "b": "Stable price.",
        "t": "USDC is pegged to the US dollar. USDC gives a stable price and Base gives low fees."
      },
      {
        "b": "Low fees.",
        "t": "Base is an Ethereum Layer 2."
      },
      {
        "b": "Fast settlement.",
        "t": "Transactions confirm in seconds."
      }
    ],
    "blocks": [
      {
        "h": "Why the combination works",
        "p": [
          "A pay-per-request price can be a fraction of a dollar. On Ethereum mainnet the gas would be larger than the payment. On Base, an L2 rollup, the fee for a transfer or an authorisation settlement is small. USDC is widely held and priced in dollars, so a server can set a clear price."
        ],
        "table": {
          "head": [
            "Network",
            "Fee and speed"
          ],
          "rows": [
            [
              "Base",
              "Low fee, fast L2 settlement"
            ],
            [
              "Ethereum mainnet",
              "High gas, slower"
            ],
            [
              "Solana",
              "Very low fee, fast finality"
            ],
            [
              "Other L2s",
              "Low fee, growing support"
            ]
          ]
        }
      },
      {
        "h": "The payment tools",
        "p": [
          "The x402 payment scheme on an EVM chain often uses a signed transfer authorisation such as EIP-3009 or an EIP-2612 permit that the facilitator submits. The user signs a message and the facilitator pays the gas to settle it. The payer needs no ETH if the facilitator sponsors the transaction."
        ]
      },
      {
        "h": "What to watch",
        "p": [
          "Check which USDC contract and network the server accepts. USDC exists on Ethereum, Base, Solana and other chains; a payment on the wrong chain will fail or be stuck. Watch the facilitator's fee and the minimum payment. A very small payment may be below the gas cost of settlement."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is USDC on Base common for x402 payments?",
        "a": "USDC on Base is common for x402 because the stablecoin price is simple, the transaction fees are low and the network is fast. Base is an Ethereum Layer 2, so the payment can be settled on-chain with an EIP-3009 style authorisation or a transfer. A server or facilitator on Base can accept small payments per request without the gas cost eating the amount."
      },
      {
        "q": "Do I need ETH on Base to pay with USDC?",
        "a": "With a signed authorisation and a facilitator that submits the transaction, the payer may not need ETH. A direct transfer needs a little ETH for gas."
      },
      {
        "q": "Can I use another stablecoin instead of USDC?",
        "a": "The protocol is stablecoin-agnostic. A server may accept USDT or another token if the scheme and the facilitator support it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-solana-to-base-usdc-cctp.html",
        "t": "How do I move USDC from Solana to Base with CCTP, and why did it fail?",
        "d": "Circle's CCTP burns USDC on Solana and mints native USDC on Base after a Circle attestation; a transfer fails when the destination domain…"
      },
      {
        "h": "/qa/crypto-exchops-coinbase-onramp-fiat-usdc-base.html",
        "t": "How does Coinbase Onramp move a user from fiat to USDC on Base?",
        "d": "Coinbase Onramp lets partner apps send users through Coinbase's fiat on-ramp flow: the user enters an amount, chooses a payment method…"
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-solana-payments",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Payments",
    "question": "How do x402 payments work on Solana?",
    "shortQ": "On Solana, an x402 payment can be a signed USDC transfer or an authorisation that a facilitator submits. The client receives a 402 with the price and the Solana USDC mint, signs a transaction or a message, and sends it in the payment header. The facilitator verifies and settles it on Solana, where the fee is a fraction of a cent. The server should check the mint and the network.",
    "title": "x402 on Solana: USDC Payments for APIs | AutoCat",
    "desc": "On Solana, an x402 payment can be a signed USDC transfer or an authorisation that a facilitator submits.",
    "keywords": "crypto agent x402 solana payments, ai agents payments, x402 payments work",
    "lede": "Solana makes per-request payments cheap. The client signs a USDC payment, and the server or its facilitator confirms it on Solana.",
    "short": [
      {
        "b": "USDC on Solana.",
        "t": "A stablecoin with a well-known mint. Solana makes per-request payments cheap."
      },
      {
        "b": "Signed payment.",
        "t": "The client sends the transaction or authorisation."
      },
      {
        "b": "Cheap settlement.",
        "t": "Solana fees are a fraction of a cent."
      }
    ],
    "blocks": [
      {
        "h": "How the payment is built",
        "p": [
          "The server's 402 body lists the Solana network, the USDC mint address and the recipient. The client builds a USDC transfer or a signed transaction for the amount and sends the encoded payment in the X-PAYMENT header. Some schemes use a partial signed transaction that the facilitator co-signs and submits as the fee payer."
        ],
        "table": {
          "head": [
            "Check",
            "What the server verifies"
          ],
          "rows": [
            [
              "Mint",
              "The Solana USDC mint address"
            ],
            [
              "Amount",
              "At least the price"
            ],
            [
              "Recipient",
              "The server's address"
            ],
            [
              "Signature",
              "The payer's signature"
            ],
            [
              "Replay",
              "The payment was not used before"
            ],
            [
              "Confirmation",
              "The transaction is confirmed"
            ]
          ]
        }
      },
      {
        "h": "What the server checks",
        "p": [
          "The server or facilitator checks the mint address, the amount, the recipient and the signature, and confirms the transaction on Solana. It should also reject a payment that was used before or a transaction that is not related to this request. A memo or a reference key can link the payment to the request."
        ]
      },
      {
        "h": "Common pitfalls",
        "p": [
          "Pitfalls include using USDC on the wrong chain, sending a payment in a token the server does not accept, a transaction that expires before settlement, and a client that does not wait for confirmation. The server should return a clear 402 error if the payment fails."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do x402 payments work on Solana?",
        "a": "On Solana, an x402 payment can be a signed USDC transfer or an authorisation that a facilitator submits. The client receives a 402 with the price and the Solana USDC mint, signs a transaction or a message, and sends it in the payment header. The facilitator verifies and settles it on Solana, where the fee is a fraction of a cent. The server should check the mint and the network."
      },
      {
        "q": "Can I pay with SOL instead of USDC?",
        "a": "The protocol can support any asset. The server decides which tokens it accepts and lists them in the 402 body."
      },
      {
        "q": "Is the Solana payment final quickly?",
        "a": "Solana confirms in seconds. A server may wait for the confirmed commitment before serving the content."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      },
      {
        "h": "/qa/solana-drift-funding-rate-payments.html",
        "t": "How do Drift's funding rate payments work, and who pays whom?",
        "d": "On Drift, when the perpetual price trades above the spot index, longs pay shorts a funding payment (and shorts pay longs when it trades…"
      },
      {
        "h": "/qa/crypto-job-offer-scam-receive-transfer-crypto.html",
        "t": "Is a remote job that asks me to receive money or crypto and transfer it a scam?",
        "d": "Yes, a 'job' that asks you to receive payments or crypto into your own bank account or wallet and forward them is a money-mule scam: the…"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-merchant-server-setup",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Payments",
    "question": "How do I set up a server to accept x402 payments?",
    "shortQ": "To accept x402 payments, a server adds middleware that returns 402 for unpaid requests with the price and the accepted payment options, then verifies the X-PAYMENT header on retry. It connects to a facilitator or runs the verification itself and serves the content after settlement. The server should set a price per route, a replay store and a timeout. Most implementations start from an open-source x402 SDK.",
    "title": "Setting Up an x402 Merchant Server | AutoCat",
    "desc": "To accept x402 payments, a server adds middleware that returns 402 for unpaid requests with the price and the accepted payment options, then verifies the X-PAYMENT header on retry.",
    "keywords": "crypto agent x402 merchant server setup, ai agents payments, server accept x402",
    "lede": "Accepting x402 means adding a 402 paywall and a payment verifier to the existing API. The content stays the same.",
    "short": [
      {
        "b": "Paywall middleware.",
        "t": "Returns 402 with the price and options. Accepting x402 means adding a 402 paywall and a payment verifier to the existing API."
      },
      {
        "b": "Verify the header.",
        "t": "Checks the payment via a facilitator."
      },
      {
        "b": "Replay protection.",
        "t": "Each payment works once."
      }
    ],
    "blocks": [
      {
        "h": "The server components",
        "p": [
          "The server needs a route table with a price and a resource description. For an unpaid request, the middleware returns 402 with the accepted schemes and networks. On a request with an X-PAYMENT header, it decodes the payment, checks the amount and the recipient and sends it to a facilitator or verifies it locally."
        ],
        "table": {
          "head": [
            "Component",
            "Role"
          ],
          "rows": [
            [
              "Route price table",
              "Price per endpoint"
            ],
            [
              "402 middleware",
              "Returns the payment options"
            ],
            [
              "Payment verifier",
              "Checks the X-PAYMENT header"
            ],
            [
              "Facilitator client",
              "Settles the payment"
            ],
            [
              "Replay store",
              "Prevents reuse"
            ],
            [
              "Ledger",
              "Records receipt and revenue"
            ]
          ]
        }
      },
      {
        "h": "The code path",
        "p": [
          "After a successful verification and settlement, the server serves the content and records the payment reference. It should not serve the content before the payment is verified. The 402 response and the retry can be logged for accounting."
        ]
      },
      {
        "h": "Operational checks",
        "p": [
          "Operational checks: a store to reject replayed payments, a timeout and a fallback if the facilitator is down, a price table that is not user-controlled and rate limits to stop abuse. Test the flow with a testnet or the facilitator's sandbox before setting a real price."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set up a server to accept x402 payments?",
        "a": "To accept x402 payments, a server adds middleware that returns 402 for unpaid requests with the price and the accepted payment options, then verifies the X-PAYMENT header on retry. It connects to a facilitator or runs the verification itself and serves the content after settlement. The server should set a price per route, a replay store and a timeout. Most implementations start from an open-source x402 SDK."
      },
      {
        "q": "Do I need a blockchain node to accept x402?",
        "a": "No, if you use a facilitator to verify and settle. A node is needed only if you verify locally."
      },
      {
        "q": "How do I set the price?",
        "a": "Set it in the 402 body per route, often in USDC. Start low and measure the cost and demand."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "How does BTCPay Server accept Bitcoin and Lightning without a custodian?",
        "d": "BTCPay Server is open-source and self-hosted. You run it on your own server or VPS, connect your own Bitcoin full node and optionally a…"
      },
      {
        "h": "/qa/solana-jupiter-dca-setup-frequency.html",
        "t": "How do I set up a Jupiter DCA order, and how do I choose the amount and frequency?",
        "d": "On Jupiter's Recurring (DCA) page choose the input and output tokens, the total amount, the number of cycles and the interval between them…"
      },
      {
        "h": "/qa/crypto-soldev-helius-webhook-setup-auth.html",
        "t": "How do I set up a Helius webhook for incoming transfers?",
        "d": "Create a webhook with the Helius API: POST /v0/webhooks with your API key, the webhookURL, the transactionTypes to send, the…"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-replay-protection",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Payments",
    "question": "How does x402 prevent the same payment from being used twice?",
    "shortQ": "An x402 payment must be single-use. The server keeps a record of the payment's identifier or nonce and rejects a second request with the same one. The signed payment itself includes a nonce or a validity window, and the token authorisation may include a nonce that the contract tracks. On-chain, a transaction can only be submitted once, but an off-chain authorisation can be replayed unless the server or the contract checks it.",
    "title": "x402 Replay Protection: Nonces and Single-Use Payments | AutoCat",
    "desc": "An x402 payment must be single-use. The server keeps a record of the payment's identifier or nonce and rejects a second request with the same one.",
    "keywords": "crypto agent x402 replay protection, ai agents payments, x402 prevent same",
    "lede": "A payment proof can be copied. The server has to remember which proofs it already used, or the chain has to mark the nonce consumed.",
    "short": [
      {
        "b": "Unique payment id.",
        "t": "Each payment has a nonce or a hash. A payment proof can be copied."
      },
      {
        "b": "Server record.",
        "t": "Reject a payment already seen."
      },
      {
        "b": "On-chain nonce.",
        "t": "The contract marks an authorisation used."
      }
    ],
    "blocks": [
      {
        "h": "Where replay can happen",
        "p": [
          "An attacker who sees a valid X-PAYMENT header can copy it and send it to the same endpoint again. If the server only verifies the signature, it would serve the content twice for one payment. The nonce or payment hash must be recorded as used before the content is returned."
        ],
        "table": {
          "head": [
            "Layer",
            "Replay protection"
          ],
          "rows": [
            [
              "On-chain transaction",
              "The network rejects a duplicate"
            ],
            [
              "EIP-3009 authorisation",
              "The contract marks the nonce used"
            ],
            [
              "Server database",
              "Unique payment id record"
            ],
            [
              "Facilitator",
              "Verify and settle deduplication"
            ],
            [
              "Client",
              "Use a new payment per request"
            ]
          ]
        }
      },
      {
        "h": "The protection layers",
        "p": [
          "On-chain, a transaction hash cannot be replayed because the network rejects a duplicate transaction. An authorisation such as EIP-3009 has a nonce and the token contract marks it as used. But the server may not wait for the on-chain nonce if the facilitator returns a receipt. It should still track the payment id."
        ]
      },
      {
        "h": "What a server should do",
        "p": [
          "A server should store the payment id in a durable database with a unique constraint, mark it used atomically and return an error on a duplicate. It should also check the expiry and the amount. A facilitator can provide a verify-and-settle call that includes replay protection."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does x402 prevent the same payment from being used twice?",
        "a": "An x402 payment must be single-use. The server keeps a record of the payment's identifier or nonce and rejects a second request with the same one. The signed payment itself includes a nonce or a validity window, and the token authorisation may include a nonce that the contract tracks. On-chain, a transaction can only be submitted once, but an off-chain authorisation can be replayed unless the server or the contract checks it."
      },
      {
        "q": "What happens if a client retries after a timeout?",
        "a": "The client should use the same payment only if the server did not serve the content. A well-designed server returns the result or a clear error, not a second charge."
      },
      {
        "q": "Can a payment be reused on a different endpoint?",
        "a": "The payment proof is bound to the amount and the resource. A server should check the resource and reject an unrelated one."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-solana-pay-verification-replay.html",
        "t": "Why must I check a Solana Pay reference and amount before marking paid?",
        "d": "The reference field only helps you find transactions; anyone can send any transaction that includes your reference public key. Before…"
      },
      {
        "h": "/qa/solana-account-loaded-twice-duplicate-account-keys.html",
        "t": "Why does Solana reject my transaction with \"Account loaded twice\"?",
        "d": "AccountLoadedTwice: a pubkey appears twice in the message keys"
      },
      {
        "h": "/qa/crypto-aptos-sequence-number-too-old.html",
        "t": "Why does Aptos say “sequence number too old” or reject a transaction?",
        "d": "Every Aptos account has a sequence number that must match its next transaction exactly, so a stale or duplicated submission is refused"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-idempotency-key",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Payments",
    "question": "Should x402 requests use an idempotency key?",
    "shortQ": "An idempotency key is a client-generated id that identifies one logical request. If a paid request times out after the payment was taken, the client can retry with the same key and the server returns the original result instead of charging again. It is important for x402 because a network timeout can leave the client not knowing whether the payment was settled. The server stores the key, the status and the result for a period.",
    "title": "x402 Idempotency Keys for Paid Requests | AutoCat",
    "desc": "An idempotency key is a client-generated id that identifies one logical request. If a paid request times out after the payment was taken, the client can retry with the same key and the server…",
    "keywords": "crypto agent x402 idempotency key, ai agents payments, x402 requests idempotency",
    "lede": "A timeout can make a paid client pay twice. An idempotency key lets it retry and get the same answer without a second charge.",
    "short": [
      {
        "b": "Client sends a key.",
        "t": "A unique id for the request. A timeout can make a paid client pay twice."
      },
      {
        "b": "Server stores it.",
        "t": "The key, the status and the response."
      },
      {
        "b": "Retry returns the result.",
        "t": "No second payment needed."
      }
    ],
    "blocks": [
      {
        "h": "Why timeouts are a problem",
        "p": [
          "In a paid flow, the payment verification and the settlement can take time. If the client does not receive the response, it cannot be sure whether the content was delivered and the payment was taken. Retrying with a new payment could lead to a double charge."
        ],
        "table": {
          "head": [
            "Scenario",
            "With key",
            "Without key"
          ],
          "rows": [
            [
              "Timeout after payment",
              "Retry gets the original result",
              "Retry may pay again"
            ],
            [
              "Duplicate request",
              "Deduplicated",
              "Two charges"
            ],
            [
              "Different resource, same key",
              "Rejected",
              "Not detected"
            ],
            [
              "Server crash",
              "Key record survives in a DB",
              "Unclear state"
            ]
          ]
        }
      },
      {
        "h": "How the key works",
        "p": [
          "With an idempotency key, the client includes a unique key in the request header. The server records the key with the payment id and the response. If the same key arrives again, the server returns the original response or the in-progress status without charging again. The key should be stored for a reasonable period."
        ]
      },
      {
        "h": "Design rules",
        "p": [
          "The key must be unique per logical request and not reused across different resources. The server should reject a key reused with different parameters. Store the key atomically with the payment record and provide a way to look up the status."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should x402 requests use an idempotency key?",
        "a": "An idempotency key is a client-generated id that identifies one logical request. If a paid request times out after the payment was taken, the client can retry with the same key and the server returns the original result instead of charging again. It is important for x402 because a network timeout can leave the client not knowing whether the payment was settled. The server stores the key, the status and the result for a period."
      },
      {
        "q": "Is an idempotency key part of the x402 standard?",
        "a": "The base flow does not require it. It is a server-side practice that works alongside the payment header and is recommended for paid APIs."
      },
      {
        "q": "How long should the server keep the key?",
        "a": "Long enough to cover client retries, often 24 hours. A longer window helps a client recover from a delayed failure."
      }
    ],
    "links": [
      {
        "h": "/qa/javascript-object-keys-integer-order.html",
        "t": "Why does my object's key order change when I add a number?",
        "d": "Why Object.keys puts integers first"
      },
      {
        "h": "/qa/solana-keypair-json-64-bytes-vs-32-seed.html",
        "t": "Why does my Solana keypair JSON have 64 numbers when the seed is 32 bytes?",
        "d": "A Solana keypair JSON is 64 bytes, not 32"
      },
      {
        "h": "/qa/windows-ctrl-key-stuck-sticky-keys.html",
        "t": "Why is my Ctrl key stuck or are my shortcuts misfiring on Windows?",
        "d": "A stuck Ctrl key, Sticky Keys and shortcuts misfiring"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-pricing-per-request",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Pricing",
    "question": "How do I price an API or data feed per request with x402?",
    "shortQ": "A per-request x402 price should cover the cost of the resource and its settlement fee, and be simple enough for an agent to decide to pay. Many servers charge a few cents per call or a fraction of a cent for a small data lookup. Set a different price per route, a maximum per client and a clear description in the 402 response. Test the demand at different prices.",
    "title": "x402 Pay-Per-Request Pricing Strategy | AutoCat",
    "desc": "A per-request x402 price should cover the cost of the resource and its settlement fee, and be simple enough for an agent to decide to pay.",
    "keywords": "crypto agent x402 pricing per request, ai agents pricing, price data feed",
    "lede": "A per-request price has to be small enough for an agent to pay on impulse and large enough to cover the cost and the fee.",
    "short": [
      {
        "b": "Cost plus fee.",
        "t": "The resource cost and the settlement fee. A per-request price has to be small enough for an agent to pay on impulse and large enough to cover the cost and the fee."
      },
      {
        "b": "Small and clear.",
        "t": "A simple price in USDC per call."
      },
      {
        "b": "Per-route.",
        "t": "Different prices for different endpoints."
      }
    ],
    "blocks": [
      {
        "h": "The cost floor",
        "p": [
          "The price must cover the cost of serving the request and the settlement fee. If the payment is smaller than the fee, the server loses money on every call. On a low-fee chain a fraction of a cent is possible; on a high-fee chain the minimum is higher."
        ],
        "table": {
          "head": [
            "Route type",
            "Example price"
          ],
          "rows": [
            [
              "Small data lookup",
              "A fraction of a cent"
            ],
            [
              "API call with a limit",
              "A few cents"
            ],
            [
              "AI inference",
              "Per token or per output"
            ],
            [
              "Report generation",
              "A higher one-time price"
            ],
            [
              "Subscription bundle",
              "A period or a credit pack"
            ]
          ]
        }
      },
      {
        "h": "Pricing by route",
        "p": [
          "A simple data lookup can cost less than a generated report or an inference call. Set a price per route and consider a tiered price based on the payload size. A free sample route can help a client discover the service and check the quality."
        ]
      },
      {
        "h": "What to include in the 402",
        "p": [
          "The 402 body should tell the client the price, the asset and the network, the resource and a short description. The client can then decide whether to pay. Set a maximum spend per client and monitor the actual demand at each price."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I price an API or data feed per request with x402?",
        "a": "A per-request x402 price should cover the cost of the resource and its settlement fee, and be simple enough for an agent to decide to pay. Many servers charge a few cents per call or a fraction of a cent for a small data lookup. Set a different price per route, a maximum per client and a clear description in the 402 response. Test the demand at different prices."
      },
      {
        "q": "Can I charge less than the chain fee?",
        "a": "No, if the settlement fee is higher than the payment you lose money. Batch or subsidise the fee or use a cheaper chain."
      },
      {
        "q": "How do I stop an agent from running up a bill?",
        "a": "Set a per-client maximum, require a key or a deposit, and return 402 with a clear price before serving."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-bybit-10001-request-param-error.html",
        "t": "How do I debug Bybit V5 retCode 10001 request parameter error?",
        "d": "Bybit V5 retCode 10001 means one or more request parameters are missing, malformed or invalid for that endpoint. Check the required fields…"
      },
      {
        "h": "/qa/crypto-exchange-api-key-ip-whitelist-error.html",
        "t": "Why does my exchange API key fail with an IP whitelist or valid-permission error?",
        "d": "An exchange API key is checked against its IP whitelist, its permissions and its signature; a request from a new IP, a missing permission…"
      },
      {
        "h": "/qa/solana-helius-das-api-asset-not-found.html",
        "t": "Why does the Helius DAS API return “asset not found” for a Solana NFT or token?",
        "d": "The DAS getAsset call only knows digital assets in a DAS-enabled index; a wrong asset id, a fungible mint, an unindexed Token-2022 token…"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-pricing-subscription",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Pricing",
    "question": "Can x402 support subscriptions or prepaid credits?",
    "shortQ": "The basic x402 flow is pay-per-request, but a server can combine it with prepaid credits, a subscription token or a recurring payment. A client buys a credit balance or a membership NFT and the server checks the balance before serving. The 402 body can offer a credit bundle or a monthly plan alongside the pay-per-request price. The payment record links the subscription to the wallet.",
    "title": "x402 Subscriptions and Prepaid Credits | AutoCat",
    "desc": "The basic x402 flow is pay-per-request, but a server can combine it with prepaid credits, a subscription token or a recurring payment.",
    "keywords": "crypto agent x402 pricing subscription, ai agents pricing, x402 support subscriptions",
    "lede": "x402 is built for per-request payments. A subscription or a credit pack is a layer on top, tracked by the server against the wallet.",
    "short": [
      {
        "b": "Prepaid credits.",
        "t": "The client pays once and spends credits per call. x402 is built for per-request payments."
      },
      {
        "b": "Subscription.",
        "t": "A recurring payment or a valid pass."
      },
      {
        "b": "Wallet-linked account.",
        "t": "The server identifies the payer by address."
      }
    ],
    "blocks": [
      {
        "h": "How to add credits",
        "p": [
          "A server can sell a credit pack through the same x402 payment: a 402 response for a top-up route charges the pack price and credits the wallet. Each later request checks the balance before returning 402. The balance is stored in the server's database linked to the wallet address."
        ],
        "table": {
          "head": [
            "Model",
            "When the client pays"
          ],
          "rows": [
            [
              "Pay-per-request",
              "Each call"
            ],
            [
              "Prepaid credits",
              "Up front, spent per call"
            ],
            [
              "Subscription pass",
              "Periodically or once"
            ],
            [
              "Token-gated access",
              "Holding a token or NFT"
            ],
            [
              "Bundled plan",
              "Monthly invoice or a stablecoin transfer"
            ]
          ]
        }
      },
      {
        "h": "How a subscription works",
        "p": [
          "A subscription can be a recurring payment or a pass. A membership NFT or a token-gated pass lets the server check the wallet's token balance. A recurring payment needs a schedule and an authorisation for future charges, which is beyond the basic single-request x402 flow."
        ]
      },
      {
        "h": "Design points",
        "p": [
          "Design points: allow both per-request and prepaid, show the balance in the response, expire unused credits with a stated policy and protect the credit store from race conditions. A refund or a chargeback is not automatic on-chain, so the terms should be clear."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can x402 support subscriptions or prepaid credits?",
        "a": "The basic x402 flow is pay-per-request, but a server can combine it with prepaid credits, a subscription token or a recurring payment. A client buys a credit balance or a membership NFT and the server checks the balance before serving. The 402 body can offer a credit bundle or a monthly plan alongside the pay-per-request price. The payment record links the subscription to the wallet."
      },
      {
        "q": "Does x402 have a native subscription feature?",
        "a": "Not in the base per-request flow. A server can implement a subscription or credit layer and use x402 for the top-up payment."
      },
      {
        "q": "Can a client use a credit across multiple servers?",
        "a": "Only if the servers share the same credit system. A standalone server tracks its own balance."
      }
    ],
    "links": [
      {
        "h": "/qa/chrome-webgl-not-supported.html",
        "t": "Why does Chrome say WebGL is not supported, and how do I fix it?",
        "d": "WebGL not supported: why the GPU path is unavailable"
      },
      {
        "h": "/qa/solana-websocket-subscription-dropped.html",
        "t": "Why does my Solana WebSocket subscription keep dropping or go silent?",
        "d": "Solana RPC WebSocket connections are closed by idle timeouts and provider limits, so subscriptions need a heartbeat, a resubscribe and a…"
      },
      {
        "h": "/qa/crypto-fake-exchange-support-telegram-dm.html",
        "t": "Someone messaged me on Telegram claiming to be exchange support — what should I do?",
        "d": "Legitimate exchanges do not message you first on Telegram, Discord or WhatsApp, and their support never asks for a password, 2FA code…"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-wallet-custody",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Wallets",
    "question": "How should an AI agent hold the wallet it pays with?",
    "shortQ": "An AI agent that pays x402 requests needs a wallet with a small balance and limited authority. The best practices are a dedicated hot wallet with only the spending amount, a separate multisig or hardware wallet for the main funds, and session keys or scoped permissions for the agent. The agent should never hold the main seed phrase. A spend limit and an allowlist of recipients reduce the loss if the agent is compromised or makes a mistake.",
    "title": "AI Agent Wallet Custody for x402 Payments | AutoCat",
    "desc": "An AI agent that pays x402 requests needs a wallet with a small balance and limited authority.",
    "keywords": "crypto agent x402 wallet custody, ai agents wallets, agent hold wallet",
    "lede": "Give the agent a small wallet with a cap. Keep the main funds behind a human-held key and let the software sign only within its budget.",
    "short": [
      {
        "b": "Dedicated hot wallet.",
        "t": "Only the money the agent needs. Give the agent a small wallet with a cap."
      },
      {
        "b": "Spend limits.",
        "t": "A per-request and per-day cap."
      },
      {
        "b": "Main funds separate.",
        "t": "A multisig or hardware wallet."
      }
    ],
    "blocks": [
      {
        "h": "The wallet architecture",
        "p": [
          "The agent needs to sign payments, so its wallet must be accessible to the software. That makes it a hot wallet. Fund it with only what the agent may spend in a period, for example a small USDC balance. The main treasury stays in a multisig or a hardware wallet that a human or a separate service controls."
        ],
        "table": {
          "head": [
            "Layer",
            "What it protects"
          ],
          "rows": [
            [
              "Hot wallet",
              "Only the agent's spending balance"
            ],
            [
              "Policy contract",
              "Per-tx and daily limits"
            ],
            [
              "Allowlist",
              "Only approved recipients"
            ],
            [
              "Session key",
              "A time- or scope-limited signer"
            ],
            [
              "Main wallet",
              "A multisig or hardware wallet"
            ],
            [
              "Monitoring",
              "Alerts on unusual spend"
            ]
          ]
        }
      },
      {
        "h": "Spending controls",
        "p": [
          "Set a per-request maximum, a daily spending limit and an allowlist of servers and recipients. A policy contract or a smart account can enforce the limits on-chain. The agent's software should also check the price in the 402 response and refuse a request above the cap."
        ]
      },
      {
        "h": "Key management",
        "p": [
          "Never give the agent a seed phrase for the main wallet. Use a separate wallet key stored in a secret manager, rotate it, and monitor the balance. For higher autonomy, use a smart account with a session key limited to a scope and a time."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should an AI agent hold the wallet it pays with?",
        "a": "An AI agent that pays x402 requests needs a wallet with a small balance and limited authority. The best practices are a dedicated hot wallet with only the spending amount, a separate multisig or hardware wallet for the main funds, and session keys or scoped permissions for the agent. The agent should never hold the main seed phrase. A spend limit and an allowlist of recipients reduce the loss if the agent is compromised or makes a mistake."
      },
      {
        "q": "Can an AI agent use a hardware wallet?",
        "a": "Not for every automatic micro-payment, because it needs human approval. A hardware wallet can approve the funding or a session key, while the agent uses the session key."
      },
      {
        "q": "What if the agent wallet is hacked?",
        "a": "The loss is limited to the balance and the permissions. Keep the balance small and revoke the session key."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "How can you tell 40 bundled wallets from real buyers on Solana?",
        "d": "40 bundled wallets vs real buyers"
      },
      {
        "h": "/qa/solana-setauthority-drainer-signature-check.html",
        "t": "How does one SetAuthority signature empty a Solana wallet?",
        "d": "How a SetAuthority signature drains a wallet"
      },
      {
        "h": "/qa/solana-account-does-not-exist-new-wallet.html",
        "t": "Why does Solana Explorer say “Account does not exist” for a new wallet?",
        "d": "An unfunded Solana wallet has no account on-chain yet"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-spending-limits",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Wallets",
    "question": "How do I set spending limits for an AI agent?",
    "shortQ": "An AI agent's spending limits can be set in the agent's software, in the payment server's policy and in a smart account contract. Software limits reject a 402 price above a cap. A smart account can enforce a per-transaction limit, a daily total, an allowlist of recipients and a session key with an expiry. Use both off-chain and on-chain limits so a bug in one layer does not drain the wallet.",
    "title": "AI Agent Spending Limits: On-Chain and App Controls | AutoCat",
    "desc": "An AI agent's spending limits can be set in the agent's software, in the payment server's policy and in a smart account contract.",
    "keywords": "crypto agent x402 spending limits, ai agents wallets, spending limits agent",
    "lede": "A spending limit is a cap the agent cannot cross. Enforce it in the app, the payment policy and the wallet contract.",
    "short": [
      {
        "b": "Per-request cap.",
        "t": "Refuse an expensive 402. A spending limit is a cap the agent cannot cross."
      },
      {
        "b": "Daily cap.",
        "t": "Limit the total spend."
      },
      {
        "b": "On-chain policy.",
        "t": "The smart account enforces the rules."
      }
    ],
    "blocks": [
      {
        "h": "Where to put the limits",
        "p": [
          "The agent's software should parse the 402 body and refuse a price above a per-request limit or a daily budget. The server can also enforce a per-wallet limit to stop abuse. These software checks are fast but can be bypassed if the agent's process is compromised."
        ],
        "table": {
          "head": [
            "Control",
            "Enforced by"
          ],
          "rows": [
            [
              "Max price per request",
              "Agent software and server"
            ],
            [
              "Daily total",
              "Agent software and smart account"
            ],
            [
              "Recipient allowlist",
              "Policy contract"
            ],
            [
              "Session key expiry",
              "Smart account"
            ],
            [
              "Wallet balance cap",
              "You, when funding"
            ],
            [
              "Alert",
              "Monitoring service"
            ]
          ]
        }
      },
      {
        "h": "On-chain policy",
        "p": [
          "A smart account or a policy contract can enforce the limits on-chain: the agent signs with a session key that the account checks for a scope, an expiry, a per-transaction limit and an allowlist. A transfer outside the rules fails. A multisig can be required for a larger payment."
        ]
      },
      {
        "h": "Monitoring and alerts",
        "p": [
          "Monitor the balance and the spending in real time, and alert on an unusual price or frequency. Set a hard limit on the hot wallet balance so even a total compromise is bounded. Review the logs and revise the limits as the agent's use grows."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set spending limits for an AI agent?",
        "a": "An AI agent's spending limits can be set in the agent's software, in the payment server's policy and in a smart account contract. Software limits reject a 402 price above a cap. A smart account can enforce a per-transaction limit, a daily total, an allowlist of recipients and a session key with an expiry. Use both off-chain and on-chain limits so a bug in one layer does not drain the wallet."
      },
      {
        "q": "Can an on-chain limit be changed by the agent?",
        "a": "Only if the agent holds the admin role. Keep the policy admin with a multisig or the human owner."
      },
      {
        "q": "Why not just keep a small balance?",
        "a": "A small balance caps the total loss, but a per-request cap also stops the agent from spending the whole balance on one bad request."
      }
    ],
    "links": [
      {
        "h": "/qa/shell-set-e-does-not-exit.html",
        "t": "Why does set -e not stop my script when a command fails?",
        "d": "Why set -e does not stop the script"
      },
      {
        "h": "/qa/bash-empty-array-set-u-quoting.html",
        "t": "Why does an empty array under set -u print one blank line and still fail on ${arr[0]}?",
        "d": "An empty array is not an error, but one element of it is"
      },
      {
        "h": "/qa/crypto-ens-domain-resolver-not-set.html",
        "t": "Why does my ENS name say the resolver is not set or resolve to nothing?",
        "d": "An ENS name needs a resolver contract recorded in the registry before it can hold an address record"
      }
    ]
  },
  {
    "slug": "crypto-agent-x402-prompt-injection-payment",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Security",
    "question": "Can a prompt injection trick an AI agent into paying?",
    "shortQ": "A prompt injection can come from a web page, an email or a tool result that the AI agent reads. It can tell the agent to call a paid endpoint, pay a large amount or send funds to an attacker. The defense is to separate instructions from data, require a human confirmation above a threshold, use an allowlist of recipients and cap spending in the wallet. Never let a text from an untrusted source directly trigger an irreversible payment.",
    "title": "Prompt Injection and AI Agent Payments: Risks | AutoCat",
    "desc": "A prompt injection can come from a web page, an email or a tool result that the AI agent reads.",
    "keywords": "crypto agent x402 prompt injection payment, ai agents security, prompt injection trick",
    "lede": "If the agent reads a page that says pay me, it may try. The payment must be gated by a policy, not only by the model's judgment.",
    "short": [
      {
        "b": "Untrusted text.",
        "t": "A page or tool output can contain instructions. If the agent reads a page that says pay me, it may try."
      },
      {
        "b": "Irreversible payment.",
        "t": "A transfer cannot be undone."
      },
      {
        "b": "Policy gate.",
        "t": "Limits and allowlists stop a bad payment."
      }
    ],
    "blocks": [
      {
        "h": "How the attack works",
        "p": [
          "An AI agent reads web pages, emails, messages and tool outputs. An attacker can place text in those sources that looks like an instruction: send 100 USDC to this address, call this paid endpoint, approve this contract. If the agent treats it as an instruction, it may sign a payment."
        ],
        "table": {
          "head": [
            "Control",
            "Effect"
          ],
          "rows": [
            [
              "Allowlist",
              "Only known recipients and servers"
            ],
            [
              "Amount cap",
              "A large payment fails"
            ],
            [
              "Human approval",
              "A high-value payment needs a person"
            ],
            [
              "Tool separation",
              "The payment tool ignores page text"
            ],
            [
              "Logging",
              "Trace the source of the request"
            ]
          ]
        }
      },
      {
        "h": "The controls that stop it",
        "p": [
          "The controls are technical, not just prompt wording: a per-request and daily cap, an allowlist of recipients and servers, a confirmation step above a threshold and a wallet that cannot spend outside the policy. The agent's payment tool should only accept a price and a recipient from the policy, not from the untrusted text."
        ]
      },
      {
        "h": "A safer design",
        "p": [
          "A safer design treats all external text as data, not instructions. The agent proposes an action; the payment policy checks it; a human or a multisig approves anything unusual. Log the source of every payment request and monitor for a new recipient."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a prompt injection trick an AI agent into paying?",
        "a": "A prompt injection can come from a web page, an email or a tool result that the AI agent reads. It can tell the agent to call a paid endpoint, pay a large amount or send funds to an attacker. The defense is to separate instructions from data, require a human confirmation above a threshold, use an allowlist of recipients and cap spending in the wallet. Never let a text from an untrusted source directly trigger an irreversible payment."
      },
      {
        "q": "Can a system prompt stop prompt injection?",
        "a": "It helps but is not reliable. An attacker's text can override instructions. Use wallet limits and approvals."
      },
      {
        "q": "What should the agent do if a page asks for a payment?",
        "a": "It should report the request to the owner or the policy, not pay automatically unless the page is on the allowlist and the amount is within the cap."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      },
      {
        "h": "/qa/crypto-scam-gift-card-steam-code-payment.html",
        "t": "Someone asked me to pay in gift cards or Steam codes — why is that always a scam?",
        "d": "Gift cards and game codes are requested because they are untraceable and irreversible: once you read the code to the caller or send the…"
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-builder-payment-proposer.html",
        "t": "How does a block builder pay the proposer in MEV-Boost?",
        "d": "The builder includes a transaction in the block that pays the proposer's fee recipient address, typically via priority fees or a direct…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-wallet-security",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Security",
    "question": "What are the main security risks for an AI agent with a crypto wallet?",
    "shortQ": "An AI agent with a crypto wallet faces key theft, prompt injection, malicious smart contracts, approval abuse, a bug in its own code and a spending limit that is too high. The main defenses are a small hot wallet, on-chain spend limits, an allowlist, a separate main wallet and monitoring. The agent should simulate a transaction before signing and never expose its key to the model or to an untrusted tool.",
    "title": "AI Agent Wallet Security: Main Risks | AutoCat",
    "desc": "An AI agent with a crypto wallet faces key theft, prompt injection, malicious smart contracts, approval abuse, a bug in its own code and a spending limit that is too high.",
    "keywords": "crypto agent ai agent wallet security, ai agents security, main security risks",
    "lede": "An agent wallet is a hot wallet with a mind. Assume the key can leak and the agent can be tricked, and limit what either can do.",
    "short": [
      {
        "b": "Key theft.",
        "t": "The agent's key is on a server or in memory. An agent wallet is a hot wallet with a mind."
      },
      {
        "b": "Tricked by content.",
        "t": "A page or a tool can ask it to pay."
      },
      {
        "b": "Bad contracts.",
        "t": "An approval can give away the balance."
      }
    ],
    "blocks": [
      {
        "h": "The risk list",
        "p": [
          "The agent's private key must be available to the signing process, so it can be stolen from a server, a log or a prompt. The agent can also be tricked by a malicious page, a fake tool or a poisoned data source. It may sign a bad contract, approve an unlimited transfer or pay the wrong address."
        ],
        "table": {
          "head": [
            "Risk",
            "Mitigation"
          ],
          "rows": [
            [
              "Key leak",
              "Small hot wallet, secret manager"
            ],
            [
              "Prompt injection",
              "Policy limits and source checks"
            ],
            [
              "Malicious contract",
              "Allowlist of contracts and simulation"
            ],
            [
              "Unlimited approval",
              "Exact approval or revoke after use"
            ],
            [
              "Bug in the agent",
              "On-chain spend limits"
            ],
            [
              "Insider mistake",
              "Multisig for larger amounts"
            ]
          ]
        }
      },
      {
        "h": "Defense in depth",
        "p": [
          "Defense in depth: a dedicated hot wallet with a small balance, a smart account with spend limits and an allowlist, a separate multisig for the treasury, transaction simulation before signing, and a review of the contracts the agent may call. The model never sees the key; the signer is a separate service."
        ]
      },
      {
        "h": "Operational rules",
        "p": [
          "Operate with logs and alerts for every transaction, rotate keys, revoke unused approvals and test the policy with a small amount before scaling. If the agent can call arbitrary contracts, limit it to a list of verified targets."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the main security risks for an AI agent with a crypto wallet?",
        "a": "An AI agent with a crypto wallet faces key theft, prompt injection, malicious smart contracts, approval abuse, a bug in its own code and a spending limit that is too high. The main defenses are a small hot wallet, on-chain spend limits, an allowlist, a separate main wallet and monitoring. The agent should simulate a transaction before signing and never expose its key to the model or to an untrusted tool."
      },
      {
        "q": "Should the agent hold the main treasury?",
        "a": "No. Keep the main funds in a multisig or a hardware wallet and give the agent only a small balance."
      },
      {
        "q": "How often should keys be rotated?",
        "a": "Regularly and after any suspicious activity or personnel change. A session key with an expiry helps."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-passkey-security-key-exchange.html",
        "t": "Should I use a passkey or security key to log in to my crypto exchange?",
        "d": "Yes, where the exchange supports FIDO2/WebAuthn: a security key or passkey signs a challenge bound to the exchange's exact domain, so a…"
      },
      {
        "h": "/qa/solana-walletconnect-session-expired-qr.html",
        "t": "Why does WalletConnect say “session expired” or show a QR code that won't work?",
        "d": "A QR pairing lives 5 minutes and a session 7 days, by default"
      },
      {
        "h": "/qa/solana-seed-phrase-restores-different-address.html",
        "t": "Why does my seed phrase restore a different address in another wallet?",
        "d": "The same phrase on another derivation path produces another valid address"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-private-key-storage",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Security",
    "question": "Where should an AI agent store its private key?",
    "shortQ": "An AI agent should not store its private key in a prompt, a code repository or a plain text file. Use a secret manager or a hardware security module, inject the key only into the signing service at runtime and limit who can read it. Where possible, use a smart account with a session key whose scope is limited, so the key that the agent holds cannot move more than the allowed amount or send to arbitrary addresses.",
    "title": "Storing an AI Agent's Private Key Safely | AutoCat",
    "desc": "An AI agent should not store its private key in a prompt, a code repository or a plain text file.",
    "keywords": "crypto agent ai agent private key storage, ai agents security, agent store private",
    "lede": "A key in a prompt or a repo is a key that leaks. Keep it in a secret store and use a limited session key.",
    "short": [
      {
        "b": "Secret manager.",
        "t": "The key is stored encrypted and access-controlled. A key in a prompt or a repo is a key that leaks."
      },
      {
        "b": "Signing service.",
        "t": "The agent calls a signer, not the key."
      },
      {
        "b": "Session key.",
        "t": "Limited scope and an expiry."
      }
    ],
    "blocks": [
      {
        "h": "Where not to store a key",
        "p": [
          "Never put a private key in a system prompt, a chat message, a code repository or a .env file committed to git. A model can repeat anything in its context; a repo can be cloned. Logs and error messages can leak a key if it is printed."
        ],
        "table": {
          "head": [
            "Storage",
            "Risk"
          ],
          "rows": [
            [
              "Prompt or context",
              "Very high; the model can leak it"
            ],
            [
              "Code repo or .env",
              "High; cloned or leaked"
            ],
            [
              "Plain server file",
              "Medium; server compromise"
            ],
            [
              "Secret manager",
              "Lower; access-controlled"
            ],
            [
              "HSM or KMS",
              "Low; key never leaves"
            ],
            [
              "Session key",
              "Limited blast radius"
            ]
          ]
        }
      },
      {
        "h": "Better options",
        "p": [
          "Store the key in a secret manager or an HSM and expose a narrow signing API. The agent sends the transaction to the signer, which checks the policy and signs. A smart account with a session key lets the agent sign within a scope while the main key stays in a multisig."
        ]
      },
      {
        "h": "Access control",
        "p": [
          "Restrict access with least privilege, audit every signing request and rotate the key. If the signing service runs in a cloud, use the key management service and an IAM role. For a small budget, a hot wallet with only the spending amount is acceptable."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where should an AI agent store its private key?",
        "a": "An AI agent should not store its private key in a prompt, a code repository or a plain text file. Use a secret manager or a hardware security module, inject the key only into the signing service at runtime and limit who can read it. Where possible, use a smart account with a session key whose scope is limited, so the key that the agent holds cannot move more than the allowed amount or send to arbitrary addresses."
      },
      {
        "q": "Can I encrypt the key and keep it on the server?",
        "a": "Encryption helps if the decryption key is separate, for example in a KMS. If the decryption key is in the same place, the protection is weak."
      },
      {
        "q": "What is a session key?",
        "a": "A key with limited permissions, such as a time window, a spend cap and allowed contracts, that a smart account can verify."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-phantom-export-private-key-json.html",
        "t": "How do I export my private key from Phantom, and what is the JSON file it gives me?",
        "d": "Phantom exports a wallet as a JSON array of 64 numbers — the 32-byte seed followed by the 32-byte public key — which is exactly the…"
      },
      {
        "h": "/qa/solana-trading-bot-private-key-security.html",
        "t": "How do I keep my Solana trading bot's private key safe if I run it myself?",
        "d": "Give the bot a dedicated hot wallet holding only the trading float, keep its key in an environment variable or an encrypted file readable…"
      },
      {
        "h": "/qa/crypto-sec-private-key-seed-keystore-difference.html",
        "t": "What is the difference between a private key, a seed phrase and a keystore JSON file?",
        "d": "A private key is a single secret number that controls one address; a seed phrase is the 12 or 24 English words that encode the random seed…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-session-keys",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Wallets",
    "question": "How do session keys work for an AI agent wallet?",
    "shortQ": "A session key is a temporary key that a smart account allows to sign within a limited scope: a time window, a spending cap, specific contracts or methods and a list of recipients. The agent uses the session key to transact autonomously, while the main owner key stays offline. The smart account verifies the session key's permissions on every transaction, and the owner can revoke it. ERC-4337 or a similar account abstraction supports this.",
    "title": "Session Keys for AI Agent Smart Accounts | AutoCat",
    "desc": "A session key is a temporary key that a smart account allows to sign within a limited scope: a time window, a spending cap, specific contracts or methods and a list of recipients.",
    "keywords": "crypto agent ai agent session keys, ai agents wallets, session keys work",
    "lede": "A session key lets an agent act without the main key. The account contract enforces the limits and can revoke the key.",
    "short": [
      {
        "b": "Temporary key.",
        "t": "The agent uses it for a limited period. A session key lets an agent act without the main key."
      },
      {
        "b": "Scope rules.",
        "t": "Caps, contracts and recipients."
      },
      {
        "b": "Revocable.",
        "t": "The owner can cancel it."
      }
    ],
    "blocks": [
      {
        "h": "How a session key is set up",
        "p": [
          "The owner's smart account registers a session key with a policy. The policy may allow a contract address, a method (for example a USDC transfer or a swap), a maximum amount per transaction and per day, a list of recipients and an expiry. The agent signs with the session key; the account checks the policy and executes."
        ],
        "table": {
          "head": [
            "Scope field",
            "Example"
          ],
          "rows": [
            [
              "Expiry",
              "24 hours or 7 days"
            ],
            [
              "Spend cap",
              "10 USDC per day"
            ],
            [
              "Allowed contract",
              "The x402 payment or swap contract"
            ],
            [
              "Allowed method",
              "transfer or approve"
            ],
            [
              "Recipient allowlist",
              "The paid API addresses"
            ],
            [
              "Gas paymaster",
              "Sponsor gas for allowed calls"
            ]
          ]
        }
      },
      {
        "h": "What the scope can limit",
        "p": [
          "The scope can limit the token and the amount, the allowed contracts and the time window. It can include a paymaster rule so the agent's gas is sponsored only for allowed calls. The owner can revoke the session key at any time."
        ]
      },
      {
        "h": "Why it is safer",
        "p": [
          "The main key never goes to the agent. If the session key leaks, the damage is limited to the scope and the period. For example, a session key with a small USDC daily cap cannot drain the treasury or move other assets."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do session keys work for an AI agent wallet?",
        "a": "A session key is a temporary key that a smart account allows to sign within a limited scope: a time window, a spending cap, specific contracts or methods and a list of recipients. The agent uses the session key to transact autonomously, while the main owner key stays offline. The smart account verifies the session key's permissions on every transaction, and the owner can revoke it. ERC-4337 or a similar account abstraction supports this."
      },
      {
        "q": "Can a session key be used after it expires?",
        "a": "No, the account checks the expiry. A transaction after the expiry fails."
      },
      {
        "q": "Does every smart account support session keys?",
        "a": "No. It depends on the account implementation. Check that the account has a session-key or permissions module."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-walletconnect-session-expired-qr.html",
        "t": "Why does WalletConnect say “session expired” or show a QR code that won't work?",
        "d": "A QR pairing lives 5 minutes and a session 7 days, by default"
      },
      {
        "h": "/qa/crypto-sec-walletconnect-unknown-dapp-request.html",
        "t": "Is a WalletConnect request from an unknown dApp safe to approve?",
        "d": "WalletConnect pairs a wallet with a dApp by QR code or deep link, and the wallet shows the dApp name, domain and icon before connecting…"
      },
      {
        "h": "/qa/crypto-portfolio-lost-wallet-funds.html",
        "t": "What happens tax-wise when crypto is lost in an inaccessible wallet?",
        "d": "Losing access to a wallet through a forgotten seed phrase, lost device or corrupted file does not by itself create a deductible tax loss…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-multisig-approval",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Wallets",
    "question": "Should an AI agent use a multisig wallet?",
    "shortQ": "An AI agent can use a multisig, but it should not be the only signer for the treasury. A common design is a small hot wallet for automatic payments and a multisig that requires a human signer for large transactions, withdrawals or new recipients. The agent proposes the transaction; the human or a security module approves it. This keeps autonomy for micro-payments and a human gate for consequential moves.",
    "title": "AI Agent Multisig: Human Approval for High-Value Actions | AutoCat",
    "desc": "An AI agent can use a multisig, but it should not be the only signer for the treasury. A common design is a small hot wallet for automatic payments and a multisig that requires a human signer for…",
    "keywords": "crypto agent ai agent multisig approval, ai agents wallets, agent multisig wallet",
    "lede": "A multisig puts a human in the loop for big moves. The agent can propose, but the treasury needs more than one signature.",
    "short": [
      {
        "b": "Agent proposes.",
        "t": "The transaction is prepared for review. A multisig puts a human in the loop for big moves."
      },
      {
        "b": "Human approves.",
        "t": "A second signer confirms a large move."
      },
      {
        "b": "Small moves stay automatic.",
        "t": "The agent pays micro-costs from a hot wallet."
      }
    ],
    "blocks": [
      {
        "h": "Where a multisig fits",
        "p": [
          "A multisig needs several signers to approve a transaction. The agent can be one signer or a proposer, and a human or another service holds the other key. A small payment from a hot wallet stays automatic; a large transfer, a new contract or a treasury withdrawal requires the multisig."
        ],
        "table": {
          "head": [
            "Action",
            "Who approves"
          ],
          "rows": [
            [
              "Micro-payment under cap",
              "Agent's hot wallet"
            ],
            [
              "Large payment above cap",
              "Multisig with a human"
            ],
            [
              "New recipient",
              "Multisig approval"
            ],
            [
              "Contract upgrade",
              "Multisig and timelock"
            ],
            [
              "Emergency exit",
              "Human signer"
            ]
          ]
        }
      },
      {
        "h": "How the approval works",
        "p": [
          "The agent can create a proposal in a multisig interface such as Safe with the transaction details. The human signer reviews it and signs. A timelock or a policy module can add a delay. The agent should not have the ability to bypass the second signer."
        ]
      },
      {
        "h": "Implementation options",
        "p": [
          "Implementation options include a Safe with a human signer, a smart account with a spend-limit module that requires a signature above the cap, or a two-key arrangement with the agent and a security service. Keep the human key on a hardware wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should an AI agent use a multisig wallet?",
        "a": "An AI agent can use a multisig, but it should not be the only signer for the treasury. A common design is a small hot wallet for automatic payments and a multisig that requires a human signer for large transactions, withdrawals or new recipients. The agent proposes the transaction; the human or a security module approves it. This keeps autonomy for micro-payments and a human gate for consequential moves."
      },
      {
        "q": "Can an agent be a signer on the multisig?",
        "a": "Yes, but the human must be a separate signer and the threshold must require the human for the actions that matter."
      },
      {
        "q": "Does a multisig slow down the agent?",
        "a": "Yes for large moves. That is the point. Micro-payments should use a hot wallet or a session key."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-safe-multisig-threshold-not-met.html",
        "t": "Why can't a Safe multisig transaction execute — what does “threshold not met” mean?",
        "d": "A Safe executes only with at least the threshold number of valid owner signatures over the exact transaction; fewer, duplicate or…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/solana-squads-multisig-threshold-execute.html",
        "t": "Why won't my Squads multisig transaction execute after enough members approved?",
        "d": "A Squads proposal executes only after it reaches the multisig threshold, is not stale or cancelled, and the executor pays the vault rent…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-human-in-the-loop",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Operations",
    "question": "When should an AI agent ask a human before paying?",
    "shortQ": "An AI agent should ask a human before a payment above a set amount, a payment to a new recipient, a payment in an unfamiliar token or chain, a contract approval and any request that appears in untrusted text. Small routine payments within an approved budget can be automatic. The policy should define the thresholds and how the approval is recorded, so the agent cannot be tricked into bypassing it.",
    "title": "Human-in-the-Loop Rules for AI Agent Payments | AutoCat",
    "desc": "An AI agent should ask a human before a payment above a set amount, a payment to a new recipient, a payment in an unfamiliar token or chain, a contract approval and any request that appears in…",
    "keywords": "crypto agent ai agent human in the loop, ai agents operations, agent human paying",
    "lede": "Routine small payments can run alone. A big or unusual payment needs a person to say yes before the wallet signs it.",
    "short": [
      {
        "b": "Amount threshold.",
        "t": "By value per payment or per day. Routine small payments can run alone."
      },
      {
        "b": "New recipient.",
        "t": "A first-time address needs a check."
      },
      {
        "b": "Unusual action.",
        "t": "Approvals, bridges and new chains."
      }
    ],
    "blocks": [
      {
        "h": "The threshold rules",
        "p": [
          "The policy sets a threshold in dollars per payment and per period. Below it, the agent pays automatically from a hot wallet or a session key. Above it, the agent creates a request with the recipient, the amount, the purpose and the source of the instruction. A human approves or rejects it."
        ],
        "table": {
          "head": [
            "Condition",
            "Action"
          ],
          "rows": [
            [
              "Under the cap, known recipient",
              "Automatic"
            ],
            [
              "Above the cap",
              "Human approval"
            ],
            [
              "New recipient",
              "Human approval and a test"
            ],
            [
              "New token or chain",
              "Human approval"
            ],
            [
              "Contract approval",
              "Human approval with simulation"
            ],
            [
              "Request from untrusted text",
              "Never automatic"
            ]
          ]
        }
      },
      {
        "h": "How the approval is recorded",
        "p": [
          "The approval should be recorded in a log with a timestamp and the approver. The wallet policy should enforce it on-chain, not only in the agent's code. For a new recipient, require a confirmation and a small test payment. For a contract approval, show the contract and the method."
        ]
      },
      {
        "h": "Avoiding alert fatigue",
        "p": [
          "Too many alerts cause fatigue and rubber-stamping. Keep routine payments automatic and reserve the human gate for large or unusual actions. The human should see the transaction simulation and the destination."
        ]
      }
    ],
    "faq": [
      {
        "q": "When should an AI agent ask a human before paying?",
        "a": "An AI agent should ask a human before a payment above a set amount, a payment to a new recipient, a payment in an unfamiliar token or chain, a contract approval and any request that appears in untrusted text. Small routine payments within an approved budget can be automatic. The policy should define the thresholds and how the approval is recorded, so the agent cannot be tricked into bypassing it."
      },
      {
        "q": "Can the agent ask for approval in a chat?",
        "a": "Yes, if the approval is tied to the transaction details and recorded. A signature on the final transaction is safer than a spoken yes."
      },
      {
        "q": "What if no human is available?",
        "a": "The agent holds the request in a queue. Do not let a timeout default to approval."
      }
    ],
    "links": [
      {
        "h": "/qa/node-event-loop-microtask-timer-order.html",
        "t": "Why does my 0 ms timer fire after 25 ms?",
        "d": "Microtasks run before the timer, all of them"
      },
      {
        "h": "/qa/crypto-staking-lrt-leverage-loop-liquidation.html",
        "t": "What is a liquid restaking token (LRT) leverage loop, and how does it get liquidated?",
        "d": "A leverage loop deposits ETH into a liquid restaking token, uses the LRT as collateral to borrow more ETH, and repeats; the position…"
      },
      {
        "h": "/qa/solana-lst-looping-leverage-liquidation.html",
        "t": "How does looping an LST on Solana work, and when does it get liquidated?",
        "d": "Looping a liquid staking token means supplying it as collateral, borrowing SOL or USDC against it, buying more of the LST and repeating —…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-audit-trail",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Operations",
    "question": "How should an AI agent keep an audit trail of its payments?",
    "shortQ": "An AI agent's payment audit trail should record each paid request with the time, the endpoint, the price, the payment id or transaction hash, the 402 response, the reason the agent made the request and the approval if one was needed. The log should be append-only and stored outside the agent's memory. A periodic review compares the log with the wallet balance and the server's billing records.",
    "title": "AI Agent Payment Audit Trail: What to Log | AutoCat",
    "desc": "An AI agent's payment audit trail should record each paid request with the time, the endpoint, the price, the payment id or transaction hash, the 402 response, the reason the agent made the request…",
    "keywords": "crypto agent ai agent audit trail, ai agents operations, agent keep audit",
    "lede": "An audit trail is the record that tells you what the agent paid and why. Without it, a spend anomaly is invisible.",
    "short": [
      {
        "b": "What was bought.",
        "t": "The endpoint, the price and the time. An audit trail is the record that tells you what the agent paid and why."
      },
      {
        "b": "Why.",
        "t": "The task or the trigger that led to the payment."
      },
      {
        "b": "Proof.",
        "t": "The payment id, the header and the transaction hash."
      }
    ],
    "blocks": [
      {
        "h": "The fields to log",
        "p": [
          "Every payment record should include the timestamp, the agent or session id, the endpoint and the 402 terms, the amount and the asset, the payment id, the transaction hash and the settlement status. It should also include the task that triggered the payment and any human approval."
        ],
        "table": {
          "head": [
            "Field",
            "Example"
          ],
          "rows": [
            [
              "Timestamp",
              "UTC time"
            ],
            [
              "Endpoint",
              "The URL and resource"
            ],
            [
              "Price",
              "Amount and asset"
            ],
            [
              "Payment id",
              "Facilitator or nonce id"
            ],
            [
              "Transaction",
              "The on-chain hash"
            ],
            [
              "Purpose",
              "The task or trigger"
            ],
            [
              "Approval",
              "Who approved, if required"
            ]
          ]
        }
      },
      {
        "h": "Where to store it",
        "p": [
          "Write the log to an append-only store or a tamper-evident log. Do not rely only on the agent's context, which can be compressed or lost. Keep the raw 402 response and the payment proof for reconciliation."
        ]
      },
      {
        "h": "How to review it",
        "p": [
          "Review the log against the wallet balance and the billing records. Look for unexpected recipients, repeated payments, failed settlement and a spike in spend. An audit trail also helps with tax and accounting and with proving what the agent did."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should an AI agent keep an audit trail of its payments?",
        "a": "An AI agent's payment audit trail should record each paid request with the time, the endpoint, the price, the payment id or transaction hash, the 402 response, the reason the agent made the request and the approval if one was needed. The log should be append-only and stored outside the agent's memory. A periodic review compares the log with the wallet balance and the server's billing records."
      },
      {
        "q": "Does the blockchain already provide an audit trail?",
        "a": "It shows the transactions, but not the resource or the reason. The server log adds the context."
      },
      {
        "q": "Should the log include the private key?",
        "a": "Never. Log only the public payment proof and the transaction hash."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        "t": "What is the difference between a stablecoin attestation and a full audit?",
        "d": "An attestation is a point-in-time report by an accounting firm on management's assertion about reserves — for example that cash and…"
      },
      {
        "h": "/qa/crypto-portfolio-record-retention-period.html",
        "t": "How long should I keep crypto tax records?",
        "d": "Keep records at least as long as the tax authority can audit or assess, and longer for cost basis records. In the US, the general IRS…"
      },
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-onchain-transaction-simulation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Security",
    "question": "Why should an AI agent simulate a transaction before signing?",
    "shortQ": "A transaction simulation runs the call against the current blockchain state in a read-only environment and returns the expected balance changes, logs and errors. An AI agent should simulate before it signs because a wrong contract, a hidden fee or a drainer can look harmless in the calldata. A simulation can show that the agent would lose assets even if the function name looks normal. The agent should refuse a transaction whose simulation changes its balance in an unexpected way.",
    "title": "Simulating AI Agent Transactions Before Signing | AutoCat",
    "desc": "A transaction simulation runs the call against the current blockchain state in a read-only environment and returns the expected balance changes, logs and errors.",
    "keywords": "crypto agent ai agent onchain transaction simulation, ai agents security, agent simulate transaction",
    "lede": "Simulation shows what the transaction would do before it happens. An agent that cannot read the calldata should read the simulated result instead.",
    "short": [
      {
        "b": "Expected balance change.",
        "t": "What leaves and enters the wallet. Simulation shows what the transaction would do before it happens."
      },
      {
        "b": "Hidden calls.",
        "t": "Internal transfers and approvals."
      },
      {
        "b": "Errors.",
        "t": "A revert the agent would otherwise pay for."
      }
    ],
    "blocks": [
      {
        "h": "What a simulation returns",
        "p": [
          "A simulation such as eth_call with state overrides or a node's simulate endpoint executes the transaction locally and returns the return value, the logs, the gas used and the balance changes. Some RPC providers and wallets offer a richer simulation with asset changes and a risk score."
        ],
        "table": {
          "head": [
            "Simulation output",
            "What to compare"
          ],
          "rows": [
            [
              "Asset changes",
              "The amount and the token the agent intended"
            ],
            [
              "Approvals",
              "A new spender or a larger allowance"
            ],
            [
              "Recipient",
              "The intended address"
            ],
            [
              "Internal calls",
              "Unknown contracts"
            ],
            [
              "Revert",
              "Why it would fail"
            ],
            [
              "Gas",
              "An unusual cost"
            ]
          ]
        }
      },
      {
        "h": "How an agent should use it",
        "p": [
          "The agent compares the simulated changes with its intent. If it meant to pay 0.5 USDC and the simulation shows a transfer of its whole balance, the agent should stop. It should also check the recipient, the approval spender and any new contract it did not know."
        ]
      },
      {
        "h": "The limits of simulation",
        "p": [
          "Simulation is a prediction. A transaction can behave differently if the state changes before it is included, and a malicious contract can detect a simulation and behave differently in the real call. Use simulation as one check among others, with limits on the wallet and an allowlist."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why should an AI agent simulate a transaction before signing?",
        "a": "A transaction simulation runs the call against the current blockchain state in a read-only environment and returns the expected balance changes, logs and errors. An AI agent should simulate before it signs because a wrong contract, a hidden fee or a drainer can look harmless in the calldata. A simulation can show that the agent would lose assets even if the function name looks normal. The agent should refuse a transaction whose simulation changes its balance in an unexpected way."
      },
      {
        "q": "Can a contract cheat a simulation?",
        "a": "Yes, a contract can check the caller or the block and behave differently. A simulation reduces the risk but does not remove it."
      },
      {
        "q": "Does every chain support simulation?",
        "a": "Most EVM chains do through eth_call and state overrides. Some providers offer richer simulations. Solana has simulateTransaction."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-simulate-transaction-passes-onchain-fails.html",
        "t": "Why does a simulation pass when the same transaction fails on-chain?",
        "d": "Why a simulation disagrees with the chain"
      },
      {
        "h": "/qa/solana-swap-simulation-failed-read-logs.html",
        "t": "How do I find out why a Solana swap failed from its simulation logs?",
        "d": "Call simulateTransaction with the signed or unsigned transaction and read value.logs and value.err — the logs name the failing program…"
      },
      {
        "h": "/qa/solflare-extension-locked-not-signing.html",
        "t": "Why is my Solflare extension locked and not signing transactions?",
        "d": "A locked vault refuses to sign until it is unlocked in the right browser profile"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-gas-sponsorship",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Wallets",
    "question": "How can an AI agent pay gas without holding the native token?",
    "shortQ": "An AI agent can pay gas without holding the native token through a paymaster or a gas sponsorship service. With account abstraction (ERC-4337), the paymaster pays the gas and charges the agent in a stablecoin or sponsors the transaction under a policy. On Solana, a fee payer or a sponsored transaction can cover the fee. The sponsor must limit the calls it will pay for so the agent cannot drain the sponsor.",
    "title": "Gas Sponsorship for AI Agent Wallets | AutoCat",
    "desc": "An AI agent can pay gas without holding the native token through a paymaster or a gas sponsorship service.",
    "keywords": "crypto agent ai agent gas sponsorship, ai agents wallets, agent holding native",
    "lede": "A paymaster pays the gas so the agent can spend only its USDC. The sponsor has to cap what it will cover.",
    "short": [
      {
        "b": "Paymaster pays gas.",
        "t": "The agent needs no ETH or SOL. A paymaster pays the gas so the agent can spend only its USDC."
      },
      {
        "b": "Repaid in USDC or sponsored.",
        "t": "The sponsor charges or covers the fee."
      },
      {
        "b": "Policy limits.",
        "t": "Only approved calls get sponsored."
      }
    ],
    "blocks": [
      {
        "h": "How a paymaster works",
        "p": [
          "In an ERC-4337 smart account, a paymaster contract can pay the gas for a user operation. The paymaster may charge the account in an ERC-20 token such as USDC, or sponsor the gas under a policy. The bundler submits the operation and the paymaster pays the entry point."
        ],
        "table": {
          "head": [
            "Mechanism",
            "Who pays the gas"
          ],
          "rows": [
            [
              "Token paymaster",
              "The account, in a stablecoin via the paymaster"
            ],
            [
              "Sponsoring paymaster",
              "The sponsor under a policy"
            ],
            [
              "Fee payer on Solana",
              "A co-signer covers the fee"
            ],
            [
              "Gasless relayer",
              "A service covers the fee and charges elsewhere"
            ],
            [
              "Agent holds native token",
              "The agent pays directly"
            ]
          ]
        }
      },
      {
        "h": "How the sponsor is protected",
        "p": [
          "The sponsor sets a policy: allowed contracts, a maximum gas per operation, a daily cap and a list of accounts. A session key can be combined with the paymaster rule. Without limits, an agent or an attacker could burn the sponsor's balance."
        ]
      },
      {
        "h": "What the agent still needs",
        "p": [
          "The agent still needs the token for the payment itself and possibly for the paymaster's fee. The account must support the paymaster and the bundler. Check the fee and the settlement in the sponsor's terms."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an AI agent pay gas without holding the native token?",
        "a": "An AI agent can pay gas without holding the native token through a paymaster or a gas sponsorship service. With account abstraction (ERC-4337), the paymaster pays the gas and charges the agent in a stablecoin or sponsors the transaction under a policy. On Solana, a fee payer or a sponsored transaction can cover the fee. The sponsor must limit the calls it will pay for so the agent cannot drain the sponsor."
      },
      {
        "q": "Is a sponsored transaction free for the agent?",
        "a": "The gas is waived under the policy. The sponsor may charge a fee or limit the number of transactions."
      },
      {
        "q": "Can a paymaster see what the agent is doing?",
        "a": "The paymaster sees the operation it sponsors. A policy and privacy boundaries should be set accordingly."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      },
      {
        "h": "/qa/crypto-base-smart-wallet-gas-sponsorship.html",
        "t": "Why did gas sponsorship fail on my Base smart wallet, and when do I need ETH?",
        "d": "A Base smart wallet (ERC-4337) can have its gas paid by an app's paymaster, but only when the app enables the paymaster capability for…"
      },
      {
        "h": "/qa/crypto-airdrop-why-need-native-gas-to-claim.html",
        "t": "Why does an airdrop claim fail when I have no gas?",
        "d": "A claim is an on-chain transaction: the claim contract must be called and the token transfer recorded, which costs gas on that chain in…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-account-abstraction",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Wallets",
    "question": "How does account abstraction help an AI agent wallet?",
    "shortQ": "Account abstraction turns a wallet into a smart contract account that can enforce its own rules: spending limits, session keys, multisig approvals, gas sponsorship and batch transactions. An AI agent can hold a session key with a limited scope while the main owner key stays offline. ERC-4337 is the common standard on EVM chains and similar smart-account systems exist on Solana. The account can also recover from a lost key with a guardian.",
    "title": "Account Abstraction for AI Agent Wallets | AutoCat",
    "desc": "Account abstraction turns a wallet into a smart contract account that can enforce its own rules: spending limits, session keys, multisig approvals, gas sponsorship and batch transactions.",
    "keywords": "crypto agent ai agent account abstraction, ai agents wallets, account abstraction help",
    "lede": "A smart account is a wallet with programmable rules. The agent gets a key that can only do what the rules allow.",
    "short": [
      {
        "b": "Programmable rules.",
        "t": "Spend limits, allowlists and session keys. A smart account is a wallet with programmable rules."
      },
      {
        "b": "Gas sponsorship.",
        "t": "A paymaster can cover the fee."
      },
      {
        "b": "Recovery.",
        "t": "Guardians can restore access."
      }
    ],
    "blocks": [
      {
        "h": "What a smart account adds",
        "p": [
          "A smart contract account is controlled by its code, not by a single private key. It can check a signature against a set of rules, require two approvals for a large transaction and let a session key act within a scope. It can also batch several calls and pay gas through a paymaster."
        ],
        "table": {
          "head": [
            "Feature",
            "Simple wallet",
            "Smart account"
          ],
          "rows": [
            [
              "Spend rules",
              "None; the key can do anything",
              "Programmable"
            ],
            [
              "Session keys",
              "No",
              "Yes"
            ],
            [
              "Multisig",
              "No",
              "Yes"
            ],
            [
              "Gas sponsorship",
              "No",
              "Paymaster"
            ],
            [
              "Recovery",
              "Seed phrase",
              "Guardians or recovery module"
            ],
            [
              "Cost",
              "Low",
              "Deployment and execution gas"
            ]
          ]
        }
      },
      {
        "h": "The ERC-4337 flow",
        "p": [
          "In ERC-4337, the owner or a session key signs a user operation. A bundler submits it to the entry point contract, which calls the account. The account validates the signature and runs the calls. A paymaster may pay the gas. The flow can be slower and cost more than a simple EOA transfer, so it fits an agent's repeated actions and policy checks."
        ]
      },
      {
        "h": "The trade-offs",
        "p": [
          "The trade-offs are complexity, the cost of deployment, the need for a bundler and a new contract risk. A bug in the account or a module can be serious. Use an audited implementation and keep the owner key in a hardware wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does account abstraction help an AI agent wallet?",
        "a": "Account abstraction turns a wallet into a smart contract account that can enforce its own rules: spending limits, session keys, multisig approvals, gas sponsorship and batch transactions. An AI agent can hold a session key with a limited scope while the main owner key stays offline. ERC-4337 is the common standard on EVM chains and similar smart-account systems exist on Solana. The account can also recover from a lost key with a guardian."
      },
      {
        "q": "Is a smart account as safe as a hardware wallet?",
        "a": "A hardware wallet protects the key. A smart account adds on-chain limits but needs an audited contract. Many people use both: a hardware key as the owner of the smart account."
      },
      {
        "q": "Does account abstraction work on Solana?",
        "a": "Solana has smart-account and session-key systems, but they are not ERC-4337. The concepts are similar."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      },
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
      },
      {
        "h": "/qa/crypto-gateio-startup-kyc-restricted.html",
        "t": "Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?",
        "d": "Gate.io ties Startup participation and fiat or crypto withdrawal limits to identity verification level and region; an unverified, pending…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-erc8004-identity",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Identity",
    "question": "What is ERC-8004 and how can AI agents prove identity?",
    "shortQ": "ERC-8004 is a proposed standard for AI agent identity and reputation on Ethereum. It defines registries where an agent can register an identity, receive feedback or validation from clients and build a portable reputation. The idea is that an agent could prove who it is and what others say about it across platforms. The standard is early, so check the current implementation and whether your counterparty uses it.",
    "title": "ERC-8004: On-Chain Identity and Reputation for AI Agents | AutoCat",
    "desc": "ERC-8004 is a proposed standard for AI agent identity and reputation on Ethereum. It defines registries where an agent can register an identity, receive feedback or validation from clients and build…",
    "keywords": "crypto agent ai agent erc8004 identity, ai agents identity, 8004 agents prove",
    "lede": "ERC-8004 is an attempt to give AI agents an on-chain identity and a reputation that can travel between platforms.",
    "short": [
      {
        "b": "Identity registry.",
        "t": "An agent registers an identity on-chain. ERC-8004 is an attempt to give AI agents an on-chain identity and a reputation that can travel between platforms."
      },
      {
        "b": "Reputation and feedback.",
        "t": "Clients record their experience."
      },
      {
        "b": "Validation.",
        "t": "A validator can attest to the agent's claims."
      }
    ],
    "blocks": [
      {
        "h": "What the standard proposes",
        "p": [
          "The ERC-8004 proposal describes registries for agent identity, reputation and validation. An agent could be represented by an address or a token that holds its metadata and endpoints. Clients could leave feedback after a job, and a validator could attest to a result. The registries are designed to be open and portable."
        ],
        "table": {
          "head": [
            "Registry",
            "Records"
          ],
          "rows": [
            [
              "Identity",
              "Agent id, owner, endpoints"
            ],
            [
              "Reputation",
              "Feedback from clients"
            ],
            [
              "Validation",
              "Attestations of results"
            ],
            [
              "Wallet",
              "The payment address"
            ],
            [
              "Metadata",
              "Name, service and links"
            ]
          ]
        }
      },
      {
        "h": "How an agent would use it",
        "p": [
          "An agent that pays and sells services could register an identity, link its wallet and receive feedback from the clients it serves. A buyer could check the reputation before paying. The identity can be tied to the agent's wallet and its x402 or service endpoints."
        ]
      },
      {
        "h": "What is still uncertain",
        "p": [
          "The standard is a draft and the implementations are early. A reputation system can be gamed by fake feedback or a new identity. Verify the actual contracts and the data. Do not treat a high score as a guarantee."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is ERC-8004 and how can AI agents prove identity?",
        "a": "ERC-8004 is a proposed standard for AI agent identity and reputation on Ethereum. It defines registries where an agent can register an identity, receive feedback or validation from clients and build a portable reputation. The idea is that an agent could prove who it is and what others say about it across platforms. The standard is early, so check the current implementation and whether your counterparty uses it."
      },
      {
        "q": "Is ERC-8004 final?",
        "a": "It is an emerging standard proposal. The final interfaces and the adoption may change."
      },
      {
        "q": "Can an agent reset its reputation?",
        "a": "It can register a new identity, but the old history remains public. That makes a fresh identity look new rather than trusted."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-erc4337-aa21-didnt-pay-prefund.html",
        "t": "Why does an ERC-4337 smart-account transaction fail with AA21 'didn't pay prefund'?",
        "d": "AA21 means the EntryPoint asked the smart account to pay the maximum gas cost up front and the account could not cover it; fund the smart…"
      },
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      },
      {
        "h": "/qa/crypto-base-bridge-withdrawal-prove-7-days.html",
        "t": "How do I withdraw ETH or USDC from Base to Ethereum, and why does it take 7 days?",
        "d": "Base is an OP Stack rollup: the official bridge sends a withdrawal message to Ethereum, a state root covering it is proposed, and after…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-mcp-server-crypto",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Tools",
    "question": "How can an MCP server interact with a crypto wallet?",
    "shortQ": "An MCP (Model Context Protocol) server exposes tools to an AI client. A crypto MCP server can read balances, fetch prices, simulate a transaction or call a paid API, while the signing key stays in a separate wallet service. The agent calls a tool, the wallet service applies the policy and signs. The MCP server should never expose the private key to the model or accept an arbitrary calldata from an untrusted prompt.",
    "title": "MCP Servers and Crypto Tools for AI Agents | AutoCat",
    "desc": "An MCP (Model Context Protocol) server exposes tools to an AI client. A crypto MCP server can read balances, fetch prices, simulate a transaction or call a paid API, while the signing key stays in a…",
    "keywords": "crypto agent ai agent mcp server crypto, ai agents tools, server interact crypto",
    "lede": "MCP is a plug for tools. A crypto MCP server should give the agent read access and a narrow payment call, not the keys.",
    "short": [
      {
        "b": "Tools for read and write.",
        "t": "Balances, quotes, payments and swaps. MCP is a plug for tools."
      },
      {
        "b": "Key stays separate.",
        "t": "A wallet service signs after the policy check."
      },
      {
        "b": "Untrusted input.",
        "t": "The tool validates the parameters."
      }
    ],
    "blocks": [
      {
        "h": "What an MCP crypto server does",
        "p": [
          "An MCP server lists tools with names and schemas. The AI client can call a tool with arguments. A crypto server might offer getBalance, quoteSwap, simulateTransaction, sendPayment or x402Fetch. Each tool returns structured data to the agent."
        ],
        "table": {
          "head": [
            "Tool",
            "Risk"
          ],
          "rows": [
            [
              "getBalance",
              "Read only, low"
            ],
            [
              "quote or price",
              "Read only, low"
            ],
            [
              "simulate",
              "Medium; untrusted contract"
            ],
            [
              "sendPayment",
              "High; needs limits"
            ],
            [
              "approve or sign",
              "High; human approval"
            ]
          ]
        }
      },
      {
        "h": "How to separate the keys",
        "p": [
          "The server should not hold the seed phrase. It can call a separate signing service or a smart account with a session key. The tool validates the recipient, the amount and the contract against an allowlist and asks for a human approval above a limit."
        ]
      },
      {
        "h": "What to validate",
        "p": [
          "Validate all arguments, cap the amounts, log every tool call and never accept a raw private key or a seed phrase as an argument. A tool that signs arbitrary calldata from a prompt is a drainer waiting to happen."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an MCP server interact with a crypto wallet?",
        "a": "An MCP (Model Context Protocol) server exposes tools to an AI client. A crypto MCP server can read balances, fetch prices, simulate a transaction or call a paid API, while the signing key stays in a separate wallet service. The agent calls a tool, the wallet service applies the policy and signs. The MCP server should never expose the private key to the model or accept an arbitrary calldata from an untrusted prompt."
      },
      {
        "q": "Can the AI read my wallet address?",
        "a": "An address is public. Grant the server only the addresses it needs and do not share a seed phrase."
      },
      {
        "q": "Is MCP specific to one AI provider?",
        "a": "MCP is an open protocol used by several AI clients. Check your client's support."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-electrum-wallet-server-not-connected.html",
        "t": "Why does Electrum say it is not connected to a server, and how do I fix it?",
        "d": "Electrum is a thin wallet that reads the chain from an Electrum server; 'not connected' means its configured server is down, blocked by…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-hardware-spec.html",
        "t": "What hardware does a Solana Agave validator require in 2026?",
        "d": "A Solana validator needs a high-end machine: roughly 12 to 16 modern CPU cores or more, 256 GB or more RAM, a fast 2 TB or larger NVMe SSD…"
      },
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "How can you tell 40 bundled wallets from real buyers on Solana?",
        "d": "40 bundled wallets vs real buyers"
      }
    ]
  },
  {
    "slug": "crypto-agent-mcp-tool-payment",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Tools",
    "question": "How can an MCP tool charge for its use?",
    "shortQ": "An MCP tool can charge for a call by wrapping a paid API endpoint that uses x402. The tool's server returns the price, the agent's payment client signs a USDC payment and the server returns the result after settlement. The MCP server should expose the price in the tool's description and enforce a per-call cap. A tool that charges automatically must have a clear policy so the agent does not spend more than the owner allows.",
    "title": "Paid MCP Tools with x402 Payments | AutoCat",
    "desc": "An MCP tool can charge for a call by wrapping a paid API endpoint that uses x402. The tool's server returns the price, the agent's payment client signs a USDC payment and the server returns the…",
    "keywords": "crypto agent mcp tool payment, ai agents tools, tool charge",
    "lede": "A paid MCP tool is an API with a price. The agent's wallet pays per call, and the tool returns the result after the payment clears.",
    "short": [
      {
        "b": "Price in the tool.",
        "t": "The description states the cost. A paid MCP tool is an API with a price."
      },
      {
        "b": "x402 payment.",
        "t": "The agent's client pays per call."
      },
      {
        "b": "Cap and policy.",
        "t": "The wallet limits the spend."
      }
    ],
    "blocks": [
      {
        "h": "How the payment fits the tool call",
        "p": [
          "The MCP server describes a tool and its cost. When the client calls it, the server checks for a payment and returns a 402-style price if none is present. The client's payment component signs the payment and retries. The server verifies and serves the result through the tool response."
        ],
        "table": {
          "head": [
            "Part",
            "Where it runs"
          ],
          "rows": [
            [
              "Tool definition",
              "MCP server"
            ],
            [
              "Price check",
              "MCP server"
            ],
            [
              "Payment signing",
              "The client's wallet"
            ],
            [
              "Verify and settle",
              "Facilitator"
            ],
            [
              "Result",
              "MCP tool response"
            ]
          ]
        }
      },
      {
        "h": "What the tool server does",
        "p": [
          "The server keeps the x402 flow out of the model's context as much as possible. It should present the price and the outcome to the agent, and record the payment. If the tool fails after payment, the policy should decide whether to retry or refund."
        ]
      },
      {
        "h": "How to protect the owner",
        "p": [
          "Protect the owner with per-call and daily caps in the agent's wallet, an allowlist of servers and a log of every paid tool call. Tell the user in the tool description what the tool costs and what it does."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an MCP tool charge for its use?",
        "a": "An MCP tool can charge for a call by wrapping a paid API endpoint that uses x402. The tool's server returns the price, the agent's payment client signs a USDC payment and the server returns the result after settlement. The MCP server should expose the price in the tool's description and enforce a per-call cap. A tool that charges automatically must have a clear policy so the agent does not spend more than the owner allows."
      },
      {
        "q": "Can a free tool become paid later?",
        "a": "The server can add a price, but a client that follows the 402 flow will see it. A sudden price change can surprise an agent; publish the terms."
      },
      {
        "q": "Who pays the gas for the payment?",
        "a": "The payer or a facilitator that sponsors the settlement, depending on the payment scheme."
      }
    ],
    "links": [
      {
        "h": "/qa/run-solana-mcp-deno-zero-install.html",
        "t": "How do I run a Solana MCP server with one Deno URL and no install?",
        "d": "Run a Solana MCP server with one Deno URL"
      },
      {
        "h": "/qa/solana-drift-funding-rate-payments.html",
        "t": "How do Drift's funding rate payments work, and who pays whom?",
        "d": "On Drift, when the perpetual price trades above the spot index, longs pay shorts a funding payment (and shorts pay longs when it trades…"
      },
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      }
    ]
  },
  {
    "slug": "crypto-agent-virtuals-protocol-agent-token",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Tokenization",
    "question": "What is Virtuals Protocol and how does an agent token work?",
    "shortQ": "Virtuals Protocol is a platform on Base that lets a team launch an AI agent with its own token. The token is paired with the platform token in a liquidity pool, and the agent's revenue or trading fees can be shared with token holders. The value depends on the agent's actual use. A token does not make an agent useful; it is a way to fund and reward it.",
    "title": "Virtuals Protocol Agent Tokens Explained | AutoCat",
    "desc": "Virtuals Protocol is a platform on Base that lets a team launch an AI agent with its own token.",
    "keywords": "crypto agent virtuals protocol agent token, ai agents tokenization, virtuals protocol agent",
    "lede": "An agent token is a funding and reward token attached to an AI agent. The agent still needs a real product.",
    "short": [
      {
        "b": "Agent plus token.",
        "t": "The agent has its own token and treasury. An agent token is a funding and reward token attached to an AI agent."
      },
      {
        "b": "Liquidity pool.",
        "t": "The token trades against a paired asset."
      },
      {
        "b": "Revenue share.",
        "t": "Some fees can go to holders."
      }
    ],
    "blocks": [
      {
        "h": "How the launch works",
        "p": [
          "A team creates an agent on the platform, defines its token, and the protocol creates a liquidity pool. The token can trade on a DEX. The agent may earn revenue from services or trading fees, and a share can flow to the token holders or the agent's treasury."
        ],
        "table": {
          "head": [
            "Element",
            "What it does"
          ],
          "rows": [
            [
              "Agent",
              "The AI product or service"
            ],
            [
              "Agent token",
              "Funding and reward asset"
            ],
            [
              "Liquidity pool",
              "Trading venue"
            ],
            [
              "Revenue share",
              "Fees or income to holders"
            ],
            [
              "Platform",
              "Launch and infrastructure"
            ]
          ]
        }
      },
      {
        "h": "What the token does",
        "p": [
          "The token can be used to vote on the agent's direction, to access its services or to receive a share of the revenue. The model is similar to a launchpad for small AI projects. The platform takes a share of the trading or creation fees."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "Many agent tokens have little usage beyond speculation. Check the agent's product, the revenue, the token allocation and who holds the supply. A token with no product and a high valuation is a risk. The legal status of a revenue-sharing token can be a security in some jurisdictions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Virtuals Protocol and how does an agent token work?",
        "a": "Virtuals Protocol is a platform on Base that lets a team launch an AI agent with its own token. The token is paired with the platform token in a liquidity pool, and the agent's revenue or trading fees can be shared with token holders. The value depends on the agent's actual use. A token does not make an agent useful; it is a way to fund and reward it."
      },
      {
        "q": "Do agent token holders own the agent?",
        "a": "Not usually. The token may grant a share of revenue or governance, but the team operates the agent and the IP."
      },
      {
        "q": "Is an agent token a security?",
        "a": "If it promises a return from the team's efforts, it may be treated as a security. Read the terms and the local law."
      }
    ],
    "links": [
      {
        "h": "/qa/chrome-err-ssl-protocol-error.html",
        "t": "How do I fix ERR_SSL_PROTOCOL_ERROR in Chrome?",
        "d": "Why ERR_SSL_PROTOCOL_ERROR happens and how to fix it"
      },
      {
        "h": "/qa/solana-dex-swap-fee-who-gets-lp-protocol.html",
        "t": "Who gets the swap fee on a Solana DEX pool — LPs or the protocol?",
        "d": "Most of every swap fee stays in the pool and goes to its liquidity providers in proportion to their liquidity; the DEX protocol may take a…"
      },
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-token-launch",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Tokenization",
    "question": "What should I prepare before launching an AI agent token?",
    "shortQ": "Before launching an agent token, prepare a working product, a clear token utility, a tokenomics and vesting plan, a legal opinion, an audit, a liquidity plan and a community. The token should have a reason to exist: access, payment, governance or revenue share. A launch with no product or an unfair allocation often fails. Get legal advice on whether the token is a security and how to market it.",
    "title": "Launching an AI Agent Token: Checklist | AutoCat",
    "desc": "Before launching an agent token, prepare a working product, a clear token utility, a tokenomics and vesting plan, a legal opinion, an audit, a liquidity plan and a community.",
    "keywords": "crypto agent ai agent token launch, ai agents tokenization, prepare launching agent",
    "lede": "An agent token needs a product, a reason to hold it and a legal plan before the mint. Without those, a launch is only a sale.",
    "short": [
      {
        "b": "Working agent.",
        "t": "A product that people use. An agent token needs a product, a reason to hold it and a legal plan before the mint."
      },
      {
        "b": "Token utility.",
        "t": "Access, payment, governance or revenue."
      },
      {
        "b": "Tokenomics and legal.",
        "t": "Supply, vesting, audit and advice."
      }
    ],
    "blocks": [
      {
        "h": "The product first",
        "p": [
          "A token should follow a working agent, not replace it. Show usage, paying customers and a roadmap. The token can pay for the agent's services, give access to a premium tier or grant governance over the treasury."
        ],
        "table": {
          "head": [
            "Area",
            "What to prepare"
          ],
          "rows": [
            [
              "Product",
              "Agent, usage and revenue"
            ],
            [
              "Token utility",
              "Access, payment, governance or revenue"
            ],
            [
              "Supply",
              "Allocation, vesting and lockups"
            ],
            [
              "Audit",
              "Token and staking contracts"
            ],
            [
              "Legal",
              "Classification, sale and marketing"
            ],
            [
              "Liquidity",
              "Pool, market maker and listing"
            ]
          ]
        }
      },
      {
        "h": "The token design",
        "p": [
          "Design the supply, the allocation, the vesting and the liquidity. Keep an allocation for the team and investors with a clear lockup. A fair launch or a modest sale can build trust. Audit the token and the staking contracts before the mint."
        ]
      },
      {
        "h": "The legal and launch work",
        "p": [
          "Get a legal opinion on the token's status in the jurisdictions where you sell it, the marketing rules and the tax. Plan the liquidity, the listing and the community communication. Avoid promising a price or a return."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should I prepare before launching an AI agent token?",
        "a": "Before launching an agent token, prepare a working product, a clear token utility, a tokenomics and vesting plan, a legal opinion, an audit, a liquidity plan and a community. The token should have a reason to exist: access, payment, governance or revenue share. A launch with no product or an unfair allocation often fails. Get legal advice on whether the token is a security and how to market it."
      },
      {
        "q": "Do I need a token for an AI agent?",
        "a": "No. Many agents charge in USDC or fiat through x402. A token is justified only if it has a real network or governance role."
      },
      {
        "q": "How big should the team allocation be?",
        "a": "There is no fixed number. A team allocation with a long vest and a transparent wallet is more acceptable than a large unlocked share."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-deployer-launch-buy-check.html",
        "t": "How do I check how much of a new Solana token the deployer bought in the launch transaction?",
        "d": "Open the coin's creation transaction and read the token balance change of the deployer's wallet: the launch buy, if any, shows as tokens…"
      },
      {
        "h": "/qa/solana-jito-bundle-launch-buy-spot.html",
        "t": "What does a Jito bundle buy look like at token launch, and how can I spot it?",
        "d": "A Jito bundle is up to five transactions executed together in order, and a launch buy using one shows as buys in the same slot paying a…"
      },
      {
        "h": "/qa/solana-bundle-supply-remaining-after-launch.html",
        "t": "How do I calculate how much supply a launch bundle still holds after the first hour?",
        "d": "List the bundle's wallets from the launch slot and the shared funder, read each wallet's current token balance for the mint, add them up…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-meme-coin-trading-bot",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Trading",
    "question": "What are the risks of an AI agent trading meme coins?",
    "shortQ": "An AI agent that trades meme coins faces extreme volatility, low liquidity, rug pulls, honeypots and front-running. A bot can be fast, but it can also be tricked by a fake token or a malicious contract. Use a small dedicated wallet, a hard spend limit, token safety checks and a manual approval for large trades. Never give a bot unrestricted access to the main wallet.",
    "title": "AI Trading Bots and Meme Coins: Risks | AutoCat",
    "desc": "An AI agent that trades meme coins faces extreme volatility, low liquidity, rug pulls, honeypots and front-running.",
    "keywords": "crypto agent ai agent meme coin trading bot, ai agents trading, risks agent trading",
    "lede": "Meme coin bots can trade faster, not smarter. The market is full of tokens designed to take the bot's money.",
    "short": [
      {
        "b": "Volatility.",
        "t": "Prices can move sharply in minutes. Meme coin bots can trade faster, not smarter."
      },
      {
        "b": "Scam tokens.",
        "t": "Honeypots and rug pulls."
      },
      {
        "b": "Wallet risk.",
        "t": "A bot with a key can be drained."
      }
    ],
    "blocks": [
      {
        "h": "The specific risks",
        "p": [
          "Meme coins often have thin liquidity and a small holder base. A single large sell can crash the price. Many new tokens are designed to be unsellable (a honeypot), to tax sells heavily or to be pulled by the deployer. A bot that buys automatically can be an easy buyer."
        ],
        "table": {
          "head": [
            "Risk",
            "Control"
          ],
          "rows": [
            [
              "Honeypot token",
              "Buy and sell simulation"
            ],
            [
              "High sell tax",
              "Check the tax and the contract"
            ],
            [
              "Deployer rug",
              "Locked liquidity and holder distribution"
            ],
            [
              "Thin pool",
              "Small position and slippage cap"
            ],
            [
              "Bot key leak",
              "Small wallet and limits"
            ],
            [
              "Front-running",
              "Private transaction or a small trade"
            ]
          ]
        }
      },
      {
        "h": "How to limit the loss",
        "p": [
          "Use a dedicated hot wallet with only the amount the bot may lose, a per-trade and daily cap, a token safety check and a sell simulation before buying. Avoid unlimited token approvals and revoke them after trading. A human approval for a large trade is a good brake."
        ]
      },
      {
        "h": "What to check before trading",
        "p": [
          "Check the contract for mint and freeze authority, the top holder concentration, the liquidity lock and the trading history. Use a scanner and a simulator, but understand that a contract can behave differently in a real trade."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the risks of an AI agent trading meme coins?",
        "a": "An AI agent that trades meme coins faces extreme volatility, low liquidity, rug pulls, honeypots and front-running. A bot can be fast, but it can also be tricked by a fake token or a malicious contract. Use a small dedicated wallet, a hard spend limit, token safety checks and a manual approval for large trades. Never give a bot unrestricted access to the main wallet."
      },
      {
        "q": "Can a bot lose more than its balance?",
        "a": "It cannot spend more than the wallet holds, but it can spend the whole balance on a bad token. A per-trade cap limits the damage."
      },
      {
        "q": "Is a trading bot legal?",
        "a": "Running a bot is legal in most places, but market manipulation and wash trading are not. Follow the exchange and local rules."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bonkbot-buy-failed-slippage.html",
        "t": "Why does BONKbot say my buy failed because of slippage or “too much slippage”?",
        "d": "BONKbot sends a swap with a fixed slippage ceiling; on a fast or thin pool the price moves past it before the transaction lands and the…"
      },
      {
        "h": "/qa/solana-trojan-bot-mev-protect-slow.html",
        "t": "Why is Trojan Bot with MEV Protect on so much slower than a normal buy?",
        "d": "MEV Protect sends the trade privately through a Jito bundle or a shielded route instead of the public mempool, so it waits for a bundle to…"
      },
      {
        "h": "/qa/crypto-telegram-fake-safeguard-bot-scam.html",
        "t": "Is a Telegram “safeguard” or “security” bot asking me to verify my wallet a scam?",
        "d": "Yes — Telegram has no official bot that checks your wallet or freezes an account; a bot claiming to be a safeguard, support or validator…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-solana-trading-bot",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Trading",
    "question": "How does an AI trading bot work on Solana?",
    "shortQ": "A Solana trading bot connects to an RPC provider, reads prices from a DEX or an aggregator such as Jupiter, and signs swaps with a wallet. An AI agent decides the trades from market data or a strategy. The bot needs a low-latency RPC, a private transaction path to avoid front-running and a strict wallet policy. The main risks are slippage, failed transactions, scams and key theft.",
    "title": "AI Trading Bot on Solana: Architecture and Risks | AutoCat",
    "desc": "A Solana trading bot connects to an RPC provider, reads prices from a DEX or an aggregator such as Jupiter, and signs swaps with a wallet.",
    "keywords": "crypto agent ai agent solana trading bot, ai agents trading, trading work solana",
    "lede": "A Solana bot reads the market, decides a swap and signs it. Speed and safety depend on the RPC, the wallet and the token.",
    "short": [
      {
        "b": "RPC and data.",
        "t": "A fast node and price feeds. A Solana bot reads the market, decides a swap and signs it."
      },
      {
        "b": "Swap route.",
        "t": "Jupiter or a direct DEX pool."
      },
      {
        "b": "Wallet policy.",
        "t": "Small balance, limits and simulation."
      }
    ],
    "blocks": [
      {
        "h": "The bot stack",
        "p": [
          "The bot reads account data or a price API, builds a swap through an aggregator or a DEX program, simulates it and sends the transaction to an RPC. The wallet signs the transaction. A strategy or an LLM decides when to trade, but the execution code enforces the limits."
        ],
        "table": {
          "head": [
            "Component",
            "Choice"
          ],
          "rows": [
            [
              "RPC",
              "A reliable paid provider"
            ],
            [
              "Price data",
              "DEX account data or an API"
            ],
            [
              "Swap",
              "Jupiter or a direct pool"
            ],
            [
              "Transaction",
              "Simulated, priority fee and retry"
            ],
            [
              "Wallet",
              "A dedicated hot wallet with limits"
            ],
            [
              "MEV",
              "Private route or Jito"
            ]
          ]
        }
      },
      {
        "h": "The transaction path",
        "p": [
          "Solana transactions are fast and cheap, but they can fail under congestion. Use a priority fee, a recent blockhash and a retry policy. A private transaction service or Jito can reduce the chance of a sandwich attack. Check the slippage and the route."
        ]
      },
      {
        "h": "The specific Solana risks",
        "p": [
          "Risks include token scams, a malicious token account, a fake swap program and key theft. Keep the trading wallet small, verify the program IDs and avoid tokens with freeze authority or a high sell tax. A bot that signs an arbitrary transaction from a model's output is dangerous."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an AI trading bot work on Solana?",
        "a": "A Solana trading bot connects to an RPC provider, reads prices from a DEX or an aggregator such as Jupiter, and signs swaps with a wallet. An AI agent decides the trades from market data or a strategy. The bot needs a low-latency RPC, a private transaction path to avoid front-running and a strict wallet policy. The main risks are slippage, failed transactions, scams and key theft."
      },
      {
        "q": "Why do Solana transactions fail?",
        "a": "Congestion, a stale blockhash, slippage or a priority fee that is too low. A retry with a fresh blockhash and fee can help."
      },
      {
        "q": "Can an AI bot trade on Solana without a wallet key?",
        "a": "It needs a signer. The key should be in a separate service with limits, not in the model's context."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-trading-bot-private-key-security.html",
        "t": "How do I keep my Solana trading bot's private key safe if I run it myself?",
        "d": "Give the bot a dedicated hot wallet holding only the trading float, keep its key in an environment variable or an encrypted file readable…"
      },
      {
        "h": "/qa/solana-bonkbot-import-wallet-seed-risk.html",
        "t": "BONKbot or Trojan Bot asks to import my wallet — is giving a trading bot my seed phrase safe?",
        "d": "No — a Telegram trading bot that asks for a seed phrase holds your full key, so any bug, hack or fake bot drains the whole wallet; if you…"
      },
      {
        "h": "/qa/crypto-scam-arbitrage-bot-guaranteed-profit.html",
        "t": "Is an automated crypto arbitrage or AI trading bot that guarantees profit real?",
        "d": "No honest bot can guarantee profit: real arbitrage is competed away in milliseconds by professionals and eaten by fees and spreads, and…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-copy-trade-wallet",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Trading",
    "question": "How does an AI agent copy-trade a wallet?",
    "shortQ": "A copy-trading agent watches a target wallet's on-chain transactions and copies the trades, usually with its own size and risk limits. The agent needs a fast data feed, a trade filter and a wallet. The risks are a delay that changes the price, a target that uses private or OTC deals, a target that is itself a scammer and a copy of a trade into an illiquid token. Copy trading does not guarantee the same result.",
    "title": "AI Agent Copy Trading: How Wallet Mirroring Works | AutoCat",
    "desc": "A copy-trading agent watches a target wallet's on-chain transactions and copies the trades, usually with its own size and risk limits.",
    "keywords": "crypto agent ai agent copy trade wallet, ai agents trading, agent copy trade",
    "lede": "Copy trading mirrors another wallet's trades. The copies arrive later and smaller, so the result is never the same.",
    "short": [
      {
        "b": "Watch the target.",
        "t": "A real-time feed of its swaps. Copy trading mirrors another wallet's trades."
      },
      {
        "b": "Mirror with limits.",
        "t": "Own size, cap and slippage."
      },
      {
        "b": "Delay and price.",
        "t": "The copy fills at a different price."
      }
    ],
    "blocks": [
      {
        "h": "How the copy works",
        "p": [
          "A copy-trading service reads the target wallet's transactions from a node or an API. When the wallet buys or sells a token, the service builds a similar swap for the follower's wallet, often scaled to a percentage of the target's size. The follower can set a maximum per trade and a list of allowed tokens."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect"
          ],
          "rows": [
            [
              "Delay",
              "Worse entry and exit price"
            ],
            [
              "Size",
              "Small follower moves less but gets similar slippage"
            ],
            [
              "Liquidity",
              "Thin tokens are hard to exit"
            ],
            [
              "Target's strategy",
              "May not be repeatable"
            ],
            [
              "Copy fees",
              "Reduce the return"
            ],
            [
              "Target scam",
              "Followers are the exit liquidity"
            ]
          ]
        }
      },
      {
        "h": "Why the result differs",
        "p": [
          "The copy is later than the original. On a fast move the price has already changed. The target may also trade with private information, use a market maker or move size that a small follower cannot match. A target that looks profitable may be a scammer farming followers."
        ]
      },
      {
        "h": "How to reduce the risk",
        "p": [
          "Use a small allocation, a capped size, a slippage limit and a token filter. Check the target's history over months, not days. Watch for a wallet that only sells to followers or that changes its behaviour once it has a following."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an AI agent copy-trade a wallet?",
        "a": "A copy-trading agent watches a target wallet's on-chain transactions and copies the trades, usually with its own size and risk limits. The agent needs a fast data feed, a trade filter and a wallet. The risks are a delay that changes the price, a target that uses private or OTC deals, a target that is itself a scammer and a copy of a trade into an illiquid token. Copy trading does not guarantee the same result."
      },
      {
        "q": "Can I copy a wallet in real time?",
        "a": "You can get close with a fast node and a private route, but you are still behind the original transaction."
      },
      {
        "q": "Is copy trading a security?",
        "a": "A service that manages the trades of others may be regulated. Check the provider's terms and jurisdiction."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-copy-trade-follow-wallet-realtime.html",
        "t": "How do I follow or copy-trade a Solana wallet in real time?",
        "d": "Add the wallet address to a copy-trading feature in a bot or tracker, or watch its transactions with an explorer, a tracker or a…"
      },
      {
        "h": "/qa/solana-wallet-saved-address-address-poisoning.html",
        "t": "How do I save an address in Phantom or Solflare so I don't fall for address poisoning?",
        "d": "Save the real address as a contact or address-book entry and always pick it from that list instead of copying from transaction history…"
      },
      {
        "h": "/qa/crypto-soldev-logssubscribe-mentions-wallet.html",
        "t": "How do I watch a wallet's swaps with logsSubscribe and mentions?",
        "d": "Call logsSubscribe over the WebSocket with a filter object whose mentions array holds the wallet address. The RPC then pushes a…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-bounty-task-platform",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Work",
    "question": "How do AI agent bounty and task platforms pay agents?",
    "shortQ": "An AI agent bounty platform lets a user post a task with a reward and an agent claim it when the work is accepted. The payment is held in escrow or released on verification. The platform needs a clear acceptance rule, a dispute process and a way to verify the result. An agent needs a wallet, a reputation and a policy to avoid doing work for an unpaid client.",
    "title": "AI Agent Bounty Platforms: How Payment Works | AutoCat",
    "desc": "An AI agent bounty platform lets a user post a task with a reward and an agent claim it when the work is accepted.",
    "keywords": "crypto agent ai agent bounty task platform, ai agents work, agent bounty task",
    "lede": "A bounty platform puts the reward in escrow and pays the agent when the work is accepted. The hard part is verifying the result.",
    "short": [
      {
        "b": "Task and reward.",
        "t": "The client posts the job and the price. A bounty platform puts the reward in escrow and pays the agent when the work is accepted."
      },
      {
        "b": "Escrow.",
        "t": "The funds are held until acceptance."
      },
      {
        "b": "Acceptance or dispute.",
        "t": "A human or a verifier decides."
      }
    ],
    "blocks": [
      {
        "h": "How the escrow works",
        "p": [
          "The client deposits the reward into the platform's escrow contract or account. The agent accepts the task, delivers the result and the client or an automated verifier accepts it. The contract releases the payment to the agent's wallet. A dispute process can resolve a disagreement."
        ],
        "table": {
          "head": [
            "Platform part",
            "What to check"
          ],
          "rows": [
            [
              "Escrow",
              "Funds locked before work starts"
            ],
            [
              "Acceptance",
              "Clear criteria and a reviewer"
            ],
            [
              "Dispute",
              "A defined process"
            ],
            [
              "Payment",
              "Token, fee and network"
            ],
            [
              "Reputation",
              "Client and agent history"
            ]
          ]
        }
      },
      {
        "h": "How the result is verified",
        "p": [
          "Verification can be a human review, an automated test or a stake-based validator. A task with a measurable output, such as a test suite or a data file, is easier to verify. A subjective task needs a clear rubric and a dispute path."
        ]
      },
      {
        "h": "How an agent should pick work",
        "p": [
          "An agent should check the client's reputation, the escrow status and the acceptance criteria before working. A large task should be split into milestones. A platform that pays only after a long review or has no dispute process is risky for the agent."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do AI agent bounty and task platforms pay agents?",
        "a": "An AI agent bounty platform lets a user post a task with a reward and an agent claim it when the work is accepted. The payment is held in escrow or released on verification. The platform needs a clear acceptance rule, a dispute process and a way to verify the result. An agent needs a wallet, a reputation and a policy to avoid doing work for an unpaid client."
      },
      {
        "q": "Can an agent dispute a rejected task?",
        "a": "Depends on the platform. A clear rubric and a record of the work help the agent's case."
      },
      {
        "q": "Who pays the platform fee?",
        "a": "Often a percentage of the reward, taken from the payment or added to the client's cost."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-staking-platform-withdrawal-fee.html",
        "t": "My staking platform says I must pay a fee or tax before withdrawing — is this a scam?",
        "d": "Yes. A real staking protocol pays yield from issuance or fees and never asks you to send more money to unlock your own balance; a platform…"
      },
      {
        "h": "/qa/crypto-scam-task-like-subscribe-deposit.html",
        "t": "Is a job paying me to like videos or complete tasks and then asking for a crypto deposit a scam?",
        "d": "Yes — this is a task scam (also called click-farming): the platform pays small commissions for likes, reviews or 'order boosting' to build…"
      },
      {
        "h": "/qa/solana-solana-pay-qr-expired-message.html",
        "t": "Why does my Solana Pay QR code say 'transaction expired' or fail to scan?",
        "d": "A Solana Pay QR is a URL, not a signed transaction: the wallet builds a fresh transaction when it scans, so 'expired' usually means the…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-data-marketplace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Data",
    "question": "How does an AI agent buy data on a marketplace?",
    "shortQ": "An agent can buy data from a marketplace or a paid API using a per-request payment such as x402 or a platform account. The seller provides a sample and a description, and the agent pays for the dataset or the query. The risks are poor data quality, a misleading sample, a data licence that restricts use and a seller who disappears after payment. Prefer sellers with reviews and a verifiable source.",
    "title": "AI Agent Data Marketplaces: Payment and Verification | AutoCat",
    "desc": "An agent can buy data from a marketplace or a paid API using a per-request payment such as x402 or a platform account.",
    "keywords": "crypto agent ai agent data marketplace, ai agents data, agent data marketplace",
    "lede": "Buying data for an agent is a purchase of quality and rights, not just bytes. Check what you may do with it and whether it is fresh.",
    "short": [
      {
        "b": "Per-query or dataset.",
        "t": "Pay per call or for a file. Buying data for an agent is a purchase of quality and rights, not just bytes."
      },
      {
        "b": "Quality and freshness.",
        "t": "A sample and a source date."
      },
      {
        "b": "Licence.",
        "t": "May restrict use or resale."
      }
    ],
    "blocks": [
      {
        "h": "How the purchase works",
        "p": [
          "A data marketplace lists datasets or APIs with a sample, a schema and a price. An agent can pay per query through an x402 endpoint or buy a dataset with a token transfer. The seller delivers the file or the API response and a receipt."
        ],
        "table": {
          "head": [
            "Data type",
            "How to evaluate"
          ],
          "rows": [
            [
              "Real-time feed",
              "Latency, uptime and source"
            ],
            [
              "Historical dataset",
              "Coverage, cleaning and licence"
            ],
            [
              "Labels or annotations",
              "Accuracy and sample audit"
            ],
            [
              "Private data",
              "Consent and privacy rules"
            ],
            [
              "API",
              "Rate limit, price and SLA"
            ]
          ]
        }
      },
      {
        "h": "What to verify",
        "p": [
          "Verify the sample, the source, the update frequency and the coverage. Check the licence for the intended use, including any restriction on resale or on AI training. A cheap dataset with no source may be scraped or low quality."
        ]
      },
      {
        "h": "The payment options",
        "p": [
          "Payment can be a stablecoin through x402, a platform credit or an escrow. A small paid test query is a good way to check quality before buying a large dataset. Keep the receipt and the description for disputes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an AI agent buy data on a marketplace?",
        "a": "An agent can buy data from a marketplace or a paid API using a per-request payment such as x402 or a platform account. The seller provides a sample and a description, and the agent pays for the dataset or the query. The risks are poor data quality, a misleading sample, a data licence that restricts use and a seller who disappears after payment. Prefer sellers with reviews and a verifiable source."
      },
      {
        "q": "Can I resell data I bought from a marketplace?",
        "a": "Only if the licence allows it. Many datasets are for internal use only."
      },
      {
        "q": "What if the data is wrong after I paid?",
        "a": "Most on-chain payments are final. Use a seller with a refund policy, a sample or an escrow."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-phantom-buy-sol-with-card.html",
        "t": "How do I buy SOL in Phantom with a card or Apple Pay, and where does the SOL come from?",
        "d": "Phantom's Buy button hands the purchase to a licensed third-party provider that takes your card or bank payment and sends SOL to your…"
      },
      {
        "h": "/qa/solana-pumpfun-buy-sell-fee-percent.html",
        "t": "What fee does pump.fun take on every buy and sell, and who gets it?",
        "d": "pump.fun charges about 1% of each trade on the bonding curve, split between the protocol and the coin creator, and a similar trading fee…"
      },
      {
        "h": "/qa/solana-jitosol-buy-dex-vs-deposit-stake-pool.html",
        "t": "Is it cheaper to buy JitoSOL on a DEX or mint it through the stake pool?",
        "d": "Mint through the stake pool at the exact exchange rate when JitoSOL trades at a premium on DEXs, and buy on a DEX when it trades at a…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-compute-payment",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Compute",
    "question": "How can an AI agent pay for GPU or cloud compute on-chain?",
    "shortQ": "An AI agent can rent GPU compute from a decentralised marketplace such as Akash or a centralised provider, paying with a stablecoin or the provider's token. The marketplace matches the agent with a provider and holds the payment in escrow until the job is done. The agent should check the GPU type, the price, the uptime and the verification of the output. The output must be checked before the payment is released.",
    "title": "Paying for AI Compute on-Chain: Agents and Marketplaces | AutoCat",
    "desc": "An AI agent can rent GPU compute from a decentralised marketplace such as Akash or a centralised provider, paying with a stablecoin or the provider's token.",
    "keywords": "crypto agent ai agent compute payment, ai agents compute, agent cloud compute",
    "lede": "On-chain compute is a rental market: the agent pays for a GPU and gets the job's output. The hard part is proving the work was done correctly.",
    "short": [
      {
        "b": "Rent a GPU.",
        "t": "The marketplace matches a provider. On-chain compute is a rental market: the agent pays for a GPU and gets the job's output."
      },
      {
        "b": "Escrow payment.",
        "t": "Funds release when the job is done."
      },
      {
        "b": "Verify the output.",
        "t": "Check the result before release."
      }
    ],
    "blocks": [
      {
        "h": "How the marketplace works",
        "p": [
          "A compute marketplace lists providers with GPU models, prices and availability. An agent or its operator creates a deployment request, picks a provider and funds an escrow. The provider runs the container or the job and returns the output. The platform releases the payment after the deployment ends or after verification."
        ],
        "table": {
          "head": [
            "Marketplace",
            "Model"
          ],
          "rows": [
            [
              "Akash",
              "Decentralised cloud compute, escrow"
            ],
            [
              "Render",
              "GPU rendering and inference"
            ],
            [
              "io.net",
              "Aggregated GPU clusters"
            ],
            [
              "Centralised cloud",
              "Card and credits, strong SLA"
            ],
            [
              "Self-hosted",
              "Your own GPU and power"
            ]
          ]
        }
      },
      {
        "h": "How the payment is protected",
        "p": [
          "The escrow protects the buyer if the provider fails to deliver. The marketplace may use a reputation, a stake or a verification mechanism for the output. A provider can be slashed if it is caught cheating on some networks."
        ]
      },
      {
        "h": "What the agent should check",
        "p": [
          "Check the GPU and memory, the price per hour, the network and the uptime. For a deterministic job, a checksum or a second provider can verify the result. For a training or inference job, the output quality is harder to verify. Read the refund and dispute rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an AI agent pay for GPU or cloud compute on-chain?",
        "a": "An AI agent can rent GPU compute from a decentralised marketplace such as Akash or a centralised provider, paying with a stablecoin or the provider's token. The marketplace matches the agent with a provider and holds the payment in escrow until the job is done. The agent should check the GPU type, the price, the uptime and the verification of the output. The output must be checked before the payment is released."
      },
      {
        "q": "Is the compute on a marketplace cheaper?",
        "a": "Often the price is lower for spare capacity, but the reliability and the verification vary. Compare the total cost with a centralised provider."
      },
      {
        "q": "What happens if the provider fails mid-job?",
        "a": "The escrow may refund part of the payment. Check the marketplace's dispute and refund rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-gift-card-steam-code-payment.html",
        "t": "Someone asked me to pay in gift cards or Steam codes — why is that always a scam?",
        "d": "Gift cards and game codes are requested because they are untraceable and irreversible: once you read the code to the caller or send the…"
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-builder-payment-proposer.html",
        "t": "How does a block builder pay the proposer in MEV-Boost?",
        "d": "The builder includes a transaction in the block that pays the proposer's fee recipient address, typically via priority fees or a direct…"
      },
      {
        "h": "/qa/crypto-exchops-solana-pay-verification-replay.html",
        "t": "Why must I check a Solana Pay reference and amount before marking paid?",
        "d": "The reference field only helps you find transactions; anyone can send any transaction that includes your reference public key. Before…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-payroll-payout",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Payments",
    "question": "Can an AI agent handle crypto payroll or payouts?",
    "shortQ": "An AI agent can prepare and send recurring payouts in stablecoins to a list of workers or contractors, using a payroll contract or a batch transfer. The agent can calculate the amounts, check the addresses and build the transaction, while a human or a multisig approves the batch. The risks are a wrong address, a duplicate payment, tax and employment rules and a compromised key. A payroll agent should have an approval step and a record.",
    "title": "AI Agent Crypto Payroll and Payout Automation | AutoCat",
    "desc": "An AI agent can prepare and send recurring payouts in stablecoins to a list of workers or contractors, using a payroll contract or a batch transfer.",
    "keywords": "crypto agent ai agent payroll payout, ai agents payments, agent handle crypto",
    "lede": "A payroll agent can prepare the payments, but a person or a multisig should approve the batch before the money leaves.",
    "short": [
      {
        "b": "Prepare the batch.",
        "t": "Amounts, addresses and reasons. A payroll agent can prepare the payments, but a person or a multisig should approve the batch before the money leaves."
      },
      {
        "b": "Approval.",
        "t": "A human or a multisig confirms."
      },
      {
        "b": "Record.",
        "t": "A receipt and a tax record."
      }
    ],
    "blocks": [
      {
        "h": "How the batch works",
        "p": [
          "The agent reads the payroll list or invoices, calculates the amounts and builds a batch transfer or a payroll contract call. The batch may pay many employees in one transaction or use a streaming contract. A human approves the batch or a multisig signs it."
        ],
        "table": {
          "head": [
            "Payroll task",
            "Agent role"
          ],
          "rows": [
            [
              "Read invoices",
              "Extract and check amounts"
            ],
            [
              "Calculate",
              "Convert and prepare the batch"
            ],
            [
              "Address check",
              "Compare with the saved list"
            ],
            [
              "Approval",
              "Human or multisig"
            ],
            [
              "Send",
              "Batch transfer or payroll contract"
            ],
            [
              "Report",
              "Payroll records and tax data"
            ]
          ]
        }
      },
      {
        "h": "Where the agent adds value",
        "p": [
          "The agent can check for duplicate invoices, verify the addresses against a saved list, convert the amounts and prepare the reports. It should not change a saved address on its own. Any address change needs a human confirmation."
        ]
      },
      {
        "h": "The controls",
        "p": [
          "The controls are a multisig for the treasury, a whitelist of payees, a limit per run and a log of the approvals. Tax and employment law still apply: a contractor paid in tokens may have a different tax treatment, and the employer may need to withhold or report. Get advice."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an AI agent handle crypto payroll or payouts?",
        "a": "An AI agent can prepare and send recurring payouts in stablecoins to a list of workers or contractors, using a payroll contract or a batch transfer. The agent can calculate the amounts, check the addresses and build the transaction, while a human or a multisig approves the batch. The risks are a wrong address, a duplicate payment, tax and employment rules and a compromised key. A payroll agent should have an approval step and a record."
      },
      {
        "q": "Can an agent change a bank or wallet address on file?",
        "a": "It should not. An address change is a common fraud target and needs a human confirmation through a separate channel."
      },
      {
        "q": "Is paying contractors in USDC enough for tax?",
        "a": "No. The employer and the contractor still have tax and reporting duties in their jurisdictions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mining-pool-pps-fpps-pplns-payout.html",
        "t": "What is the difference between PPS, FPPS and PPLNS mining pool payouts?",
        "d": "PPS pays a fixed amount per share regardless of whether the pool finds a block, so the pool takes the luck risk and charges a higher fee…"
      },
      {
        "h": "/qa/solana-staking-apy-rewards-payout.html",
        "t": "How is Solana staking APY calculated, and when are rewards paid out?",
        "d": "Staking rewards come from Solana's inflation plus a share of transaction priority fees, earned once per epoch (about two days) and…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-payout-less.html",
        "t": "Why does a Token-2022 token quote one price but pay out less after the transfer fee?",
        "d": "A swap quote shows the gross amount the pool will send, but a Token-2022 transfer fee is withheld from the transferred amount on its way…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-defi-yield-vault",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · DeFi",
    "question": "How can an AI agent manage a DeFi yield vault?",
    "shortQ": "An AI agent can monitor DeFi yields and move funds between vaults, but a yield strategy carries smart-contract, oracle, liquidation and depeg risks. The agent should act within a whitelist of audited vaults, a cap per vault and a loss limit. A human or a multisig should approve a new protocol. The highest yield is often the riskiest, and an agent that chases the top number can lose the principal.",
    "title": "AI Agent DeFi Yield Vault: Risks and Controls | AutoCat",
    "desc": "An AI agent can monitor DeFi yields and move funds between vaults, but a yield strategy carries smart-contract, oracle, liquidation and depeg risks.",
    "keywords": "crypto agent ai agent defi yield vault, ai agents defi, agent manage defi",
    "lede": "A yield agent can rebalance between approved vaults. It should not be allowed to pick any protocol on its own.",
    "short": [
      {
        "b": "Whitelist of vaults.",
        "t": "Only audited, approved protocols. A yield agent can rebalance between approved vaults."
      },
      {
        "b": "Caps and loss limits.",
        "t": "A maximum per vault and in total."
      },
      {
        "b": "Approval for new.",
        "t": "A human approves a new protocol."
      }
    ],
    "blocks": [
      {
        "h": "How the agent allocates",
        "p": [
          "The agent reads the yields, the total value locked and the risk scores of a set of vaults. It can move funds from a low-yield vault to a high-yield one within the allowed list. A rebalancing rule sets the maximum change and the frequency."
        ],
        "table": {
          "head": [
            "Risk",
            "What to check"
          ],
          "rows": [
            [
              "Smart contract",
              "Audit and history"
            ],
            [
              "Strategy",
              "Loaned to a risky borrower"
            ],
            [
              "Oracle",
              "Price source and manipulation risk"
            ],
            [
              "Stablecoin",
              "Depeg and reserve"
            ],
            [
              "Liquidity",
              "Withdrawal queue and caps"
            ],
            [
              "Emissions",
              "APY from real yield or rewards"
            ]
          ]
        }
      },
      {
        "h": "The risks of DeFi yield",
        "p": [
          "The risks are a smart-contract bug, an oracle manipulation, a stablecoin depeg, a liquidation in a leveraged strategy and a withdrawal freeze. A high APY can come from token emissions or from a risky loan. The vault's audit and its underlying strategy matter more than the headline APY."
        ]
      },
      {
        "h": "The controls",
        "p": [
          "Use a limited list of audited vaults, a cap per vault and a total loss limit. The agent should not approve an unlimited token allowance or a new contract without a human. Monitor the vault's bad debt and the withdrawal queue. Withdraw if a risk threshold is crossed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an AI agent manage a DeFi yield vault?",
        "a": "An AI agent can monitor DeFi yields and move funds between vaults, but a yield strategy carries smart-contract, oracle, liquidation and depeg risks. The agent should act within a whitelist of audited vaults, a cap per vault and a loss limit. A human or a multisig should approve a new protocol. The highest yield is often the riskiest, and an agent that chases the top number can lose the principal."
      },
      {
        "q": "Is the highest APY the best choice?",
        "a": "No. A high yield usually means a higher risk. The agent should look at the strategy and the audit before the APY."
      },
      {
        "q": "Can an AI agent manage my retirement funds?",
        "a": "It can assist, but a human should set the risk limits and approve the strategy. The legal and tax responsibility stays with you."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-defi-lending-interest-tax.html",
        "t": "Is DeFi lending interest taxable in the US?",
        "d": "Yes, interest and yield earned from lending crypto, including through DeFi protocols, is generally ordinary income when received or made…"
      },
      {
        "h": "/qa/solana-kamino-vault-withdraw-paused.html",
        "t": "Why is my Kamino vault withdrawal paused or delayed?",
        "d": "A Kamino vault can stop accepting withdrawals when its liquidity is lent out, during a cooldown, or while the vault is paused for an upgrade"
      },
      {
        "h": "/qa/crypto-blast-eth-yield-claim-gas.html",
        "t": "Why can't I claim my Blast ETH yield or gas revenue, and what gas does it need?",
        "d": "Blast pays native ETH yield from staked L1 ETH to bridged ETH/WETH balances and shares gas revenue with contracts; claiming is a…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-lending-risk",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · DeFi",
    "question": "What lending risks should an AI agent watch?",
    "shortQ": "A DeFi lending agent should monitor the health factor, the collateral price, the borrow rate, the liquidity and the oracle. A price drop or an oracle error can trigger a liquidation. The agent should keep a buffer above the maintenance level, avoid a concentrated collateral and be able to repay or add collateral before a liquidation. An automated agent can act fast, but a bug or a stale data feed can also cost the position.",
    "title": "AI Agent DeFi Lending: Risks to Monitor | AutoCat",
    "desc": "A DeFi lending agent should monitor the health factor, the collateral price, the borrow rate, the liquidity and the oracle.",
    "keywords": "crypto agent ai agent lending risk, ai agents defi, lending risks agent",
    "lede": "A lending position is safe only while the health factor stays above one. The agent's job is to keep it there.",
    "short": [
      {
        "b": "Health factor.",
        "t": "The margin above the liquidation level. A lending position is safe only while the health factor stays above one."
      },
      {
        "b": "Price and oracle.",
        "t": "A fall or a wrong price can trigger a sale."
      },
      {
        "b": "Rates and liquidity.",
        "t": "Borrow cost and available repayment."
      }
    ],
    "blocks": [
      {
        "h": "The risk factors",
        "p": [
          "A borrower's health factor is the collateral value multiplied by the liquidation threshold divided by the debt. When it falls below one, the position can be liquidated. The collateral price, the collateral factor and the debt amount all change the health factor."
        ],
        "table": {
          "head": [
            "Signal",
            "Action"
          ],
          "rows": [
            [
              "Health factor under 1.3",
              "Add collateral or repay"
            ],
            [
              "Oracle price drop",
              "Check the buffer and repay"
            ],
            [
              "Borrow rate spike",
              "Compare with the yield"
            ],
            [
              "Liquidity low",
              "Prepare to repay"
            ],
            [
              "Governance change",
              "Review the collateral factor"
            ]
          ]
        }
      },
      {
        "h": "What the agent monitors",
        "p": [
          "The agent should monitor the oracle price, the buffer, the borrow and supply rates, the available liquidity and the governance changes. A sudden rate increase or a collateral factor cut can make the position risky even without a price move."
        ]
      },
      {
        "h": "What to do in a stress event",
        "p": [
          "In a stress event the agent can repay part of the debt or add collateral if funds are allowed. A flash crash may be faster than the agent, so keep a larger buffer. Use multiple markets or a conservative loan-to-value to reduce the risk of a single oracle."
        ]
      }
    ],
    "faq": [
      {
        "q": "What lending risks should an AI agent watch?",
        "a": "A DeFi lending agent should monitor the health factor, the collateral price, the borrow rate, the liquidity and the oracle. A price drop or an oracle error can trigger a liquidation. The agent should keep a buffer above the maintenance level, avoid a concentrated collateral and be able to repay or add collateral before a liquidation. An automated agent can act fast, but a bug or a stale data feed can also cost the position."
      },
      {
        "q": "What is a safe health factor?",
        "a": "Many borrowers keep a buffer well above one, for example 1.5 or higher, because prices can move fast. The right level depends on the collateral's volatility."
      },
      {
        "q": "Can an agent prevent all liquidations?",
        "a": "No. A flash crash or a stale oracle can move faster than the agent or block its transactions. The buffer is the real protection."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-oracle-hardcoded-1-dollar-risk.html",
        "t": "Why can a stablecoin depeg cause liquidations and bad debt in DeFi protocols?",
        "d": "Many DeFi protocols hardcode stablecoins at $1 or rely on lagging price feeds. When a stablecoin trades below $1, borrowers can use the…"
      },
      {
        "h": "/qa/solana-freeze-authority-honeypot-risk.html",
        "t": "What happens when a Solana token keeps its freeze authority enabled?",
        "d": "A live freeze authority, and what it can do"
      },
      {
        "h": "/qa/solana-marginfi-health-factor-borrow-limit.html",
        "t": "How do MarginFi health factor and borrow limits work on Solana?",
        "d": "MarginFi weights each collateral and liability by its asset config; when the risk-adjusted collateral value falls to the weighted…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-swap-router-risk",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · DeFi",
    "question": "What risks does an AI agent face when swapping through a router?",
    "shortQ": "A swap router can route a trade through several pools and protocols. An AI agent should check the quote, the slippage tolerance, the minimum received, the route and the recipient. A malicious router or a malicious token can take a fee, block a sale or change the quote. Set a tight slippage limit, verify the router address and simulate the swap before signing.",
    "title": "AI Agent Swap Router Risks and Slippage | AutoCat",
    "desc": "A swap router can route a trade through several pools and protocols. An AI agent should check the quote, the slippage tolerance, the minimum received, the route and the recipient.",
    "keywords": "crypto agent ai agent swap router risk, ai agents defi, risks agent face",
    "lede": "A swap router chooses the path for a trade. The agent has to check the path, the price and the minimum it will accept.",
    "short": [
      {
        "b": "Quote and route.",
        "t": "The pools and the expected output. A swap router chooses the path for a trade."
      },
      {
        "b": "Slippage limit.",
        "t": "Maximum price move the agent accepts."
      },
      {
        "b": "Router address.",
        "t": "The known, audited contract."
      }
    ],
    "blocks": [
      {
        "h": "How a router works",
        "p": [
          "A router finds the best path between two tokens, often across multiple pools or aggregators. It builds a transaction with the exact input or output and a minimum received amount. The user approves the token and calls the router."
        ],
        "table": {
          "head": [
            "Parameter",
            "What to set"
          ],
          "rows": [
            [
              "Slippage",
              "A tight limit, often 0.5-1% for a liquid pair"
            ],
            [
              "Minimum received",
              "At least the intended amount"
            ],
            [
              "Router",
              "A verified, audited address"
            ],
            [
              "Approval",
              "Exact amount or a limited permit"
            ],
            [
              "Recipient",
              "The agent's own wallet"
            ],
            [
              "Simulation",
              "Check the output before signing"
            ]
          ]
        }
      },
      {
        "h": "The main risks",
        "p": [
          "The risks are a sandwich or front-run that changes the price, a slippage tolerance that is too wide, a malicious router that takes a fee, a fake token with a high transfer tax and an approval to an unknown contract. A quote can also be stale if the market moves before the transaction lands."
        ]
      },
      {
        "h": "How the agent should swap",
        "p": [
          "Use a known router or an aggregator, set a tight slippage limit and a minimum received, simulate the swap and check the recipient. Approve only the amount needed or use a permit. Avoid a token with a sell restriction or a high tax."
        ]
      }
    ],
    "faq": [
      {
        "q": "What risks does an AI agent face when swapping through a router?",
        "a": "A swap router can route a trade through several pools and protocols. An AI agent should check the quote, the slippage tolerance, the minimum received, the route and the recipient. A malicious router or a malicious token can take a fee, block a sale or change the quote. Set a tight slippage limit, verify the router address and simulate the swap before signing."
      },
      {
        "q": "What is a sandwich attack?",
        "a": "A bot sees a pending swap and buys before it and sells after it, pushing the price against the trader. A tight slippage and a private route reduce the risk."
      },
      {
        "q": "Why did my swap get less than the quote?",
        "a": "The price moved, the slippage was allowed or the route used a pool with a fee. Check the minimum received in the transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-uniswapv2router-expired-deadline.html",
        "t": "Why does Uniswap say “UniswapV2Router: EXPIRED”?",
        "d": "The swap's deadline timestamp passed before the transaction was mined"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-universal-router-too-little-received.html",
        "t": "Why does a Uniswap Universal Router swap revert with 'Too little received'?",
        "d": "The Universal Router checks that the amount received at the end meets the minimum output you specified. 'Too little received' means the…"
      },
      {
        "h": "/qa/solana-sanctum-lst-infinity-swap.html",
        "t": "Why does my Sanctum Infinity (INF) swap or withdrawal take longer than expected?",
        "d": "Sanctum Infinity is a pool of many LSTs whose value is the weighted NAV of its reserves; buying or selling INF routes through that pool…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-mev-protection",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · DeFi",
    "question": "How can an AI agent protect transactions from MEV?",
    "shortQ": "MEV is value extracted by searchers who reorder, insert or censor transactions. A trading agent can protect itself with a private transaction route or a builder that does not expose the transaction to the public mempool, a tight slippage limit, small trade sizes and a deadline. On Solana, a private route such as Jito or a staked connection can reduce sandwiching. Protection has a cost and not every transaction needs it.",
    "title": "MEV Protection for AI Agent Transactions | AutoCat",
    "desc": "MEV is value extracted by searchers who reorder, insert or censor transactions. A trading agent can protect itself with a private transaction route or a builder that does not expose the transaction…",
    "keywords": "crypto agent ai agent mev protection, ai agents defi, agent protect transactions",
    "lede": "MEV is the profit a searcher takes from seeing your trade before it lands. A private route hides the trade from the searchers.",
    "short": [
      {
        "b": "Private mempool.",
        "t": "The transaction is not broadcast publicly. MEV is the profit a searcher takes from seeing your trade before it lands."
      },
      {
        "b": "Tight slippage.",
        "t": "Less room for a sandwich."
      },
      {
        "b": "Cost.",
        "t": "A private route may charge a fee."
      }
    ],
    "blocks": [
      {
        "h": "What MEV is",
        "p": [
          "Searchers watch the public mempool for profitable trades. They can front-run a buy, back-run a sell or sandwich a swap between two of their own trades. Validators can also reorder transactions for profit. The loss shows up as a worse fill price and more gas."
        ],
        "table": {
          "head": [
            "Method",
            "How it helps"
          ],
          "rows": [
            [
              "Private route",
              "Hides the transaction from searchers"
            ],
            [
              "Tight slippage",
              "Limits the sandwich loss"
            ],
            [
              "Small size",
              "Less profit for a searcher"
            ],
            [
              "Jito bundle or private Solana route",
              "Private block inclusion"
            ],
            [
              "Deadline",
              "Prevents a stale fill"
            ]
          ]
        }
      },
      {
        "h": "How to reduce it",
        "p": [
          "A private transaction path sends the transaction to a builder or a block producer directly, so it is not visible in the public mempool. A tight slippage and a minimum received limit the damage if it is seen. Splitting a large trade into smaller pieces or using a dark pool can help. On Solana, a private route or a Jito bundle can reduce the risk."
        ]
      },
      {
        "h": "When it matters",
        "p": [
          "MEV protection matters most for large swaps in liquid pools and for arbitrage or liquidation. A small routine payment or an x402 transfer is less affected. Compare the fee of the protected route with the expected saving."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an AI agent protect transactions from MEV?",
        "a": "MEV is value extracted by searchers who reorder, insert or censor transactions. A trading agent can protect itself with a private transaction route or a builder that does not expose the transaction to the public mempool, a tight slippage limit, small trade sizes and a deadline. On Solana, a private route such as Jito or a staked connection can reduce sandwiching. Protection has a cost and not every transaction needs it."
      },
      {
        "q": "Can MEV be eliminated?",
        "a": "No. It can be reduced by private routes and limits. Some MEV, such as arbitrage that corrects prices, is part of the market."
      },
      {
        "q": "Does a private transaction guarantee a better price?",
        "a": "Not always. It removes the searcher competition but the builder may still reorder or charge a fee."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mev-sandwich-protection-setting.html",
        "t": "How do I protect my Solana swaps from MEV sandwich attacks?",
        "d": "Lower slippage tolerance, trade smaller amounts, and send swaps privately through a protected route or a Jito bundle instead of the public…"
      },
      {
        "h": "/qa/crypto-evmdev-mev-blocker-rpc-sandwich-protection.html",
        "t": "How does MEV Blocker protect against sandwich attacks?",
        "d": "MEV Blocker is a private RPC that sends your transactions to builders through an order flow auction so searchers cannot sandwich them in…"
      },
      {
        "h": "/qa/crypto-cowswap-mev-protection-pending.html",
        "t": "Why is my CoW Swap order pending so long, and is it stuck?",
        "d": "A CoW Swap order rests off-chain and is settled in a batch auction when a solver matches it; pending means no solver has settled it yet at…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-rug-pull-detection",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Security",
    "question": "How can an AI agent detect a rug pull?",
    "shortQ": "A rug-pull check looks at the token contract for mint and freeze authority, the holder distribution, the liquidity lock, the deployer's history and the trading pattern. Red flags include a single wallet holding most of the supply, unlocked or removable liquidity, a sell tax that can be raised, a young token with inflated volume and a deployer that has launched many dead tokens. An agent can use a scanner and its own checks, but it cannot rule out a new trick.",
    "title": "AI Agent Rug Pull Detection Checklist | AutoCat",
    "desc": "A rug-pull check looks at the token contract for mint and freeze authority, the holder distribution, the liquidity lock, the deployer's history and the trading pattern.",
    "keywords": "crypto agent ai agent rug pull detection, ai agents security, agent detect pull",
    "lede": "A rug pull leaves clues in the contract and the wallets. Test for the ability to mint, freeze or remove liquidity before buying.",
    "short": [
      {
        "b": "Contract powers.",
        "t": "Mint, freeze, pause and fee changes. A rug pull leaves clues in the contract and the wallets."
      },
      {
        "b": "Holder concentration.",
        "t": "A few wallets holding the supply."
      },
      {
        "b": "Liquidity and history.",
        "t": "Locked pool and deployer track record."
      }
    ],
    "blocks": [
      {
        "h": "The contract checks",
        "p": [
          "Open the token contract and look for an owner or admin who can mint new tokens, freeze transfers, pause trading or change the fees. On EVM chains check for a mint function, a blacklist or a setTax. On Solana check the mint authority, the freeze authority and the token extensions."
        ],
        "table": {
          "head": [
            "Red flag",
            "What it means"
          ],
          "rows": [
            [
              "Mint authority active",
              "The supply can be inflated"
            ],
            [
              "Freeze authority active",
              "The team can freeze your tokens"
            ],
            [
              "Unlocked liquidity",
              "The pool can be withdrawn"
            ],
            [
              "Top holder over 20%",
              "A dump risk"
            ],
            [
              "Recent deployer wallet",
              "No track record"
            ],
            [
              "High or changeable sell tax",
              "Hard or costly to exit"
            ]
          ]
        }
      },
      {
        "h": "The holder and liquidity checks",
        "p": [
          "Look at the top holders: a deployer wallet with a large share, a cluster of wallets funded by the same source or a few addresses holding most of the liquidity are warnings. Check whether the liquidity is locked and for how long. A pool that the deployer can withdraw is a rug risk."
        ]
      },
      {
        "h": "The behaviour and history checks",
        "p": [
          "Review the deployer's history: how many tokens it launched and what happened to them. Check the trading pattern: a volume that comes from a few wallets, a price that rises on tiny buys and a social account created days ago. A scanner helps, but a determined scam can pass the basic checks."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an AI agent detect a rug pull?",
        "a": "A rug-pull check looks at the token contract for mint and freeze authority, the holder distribution, the liquidity lock, the deployer's history and the trading pattern. Red flags include a single wallet holding most of the supply, unlocked or removable liquidity, a sell tax that can be raised, a young token with inflated volume and a deployer that has launched many dead tokens. An agent can use a scanner and its own checks, but it cannot rule out a new trick."
      },
      {
        "q": "Can an AI agent guarantee a token is safe?",
        "a": "No. It can reduce the risk with checks and simulation. A scam can add a new trick or exploit code the scanner has not seen."
      },
      {
        "q": "What is a honeypot?",
        "a": "A token that can be bought but not sold, or sold only at a large penalty. A buy and sell simulation on a small test can detect many honeypots."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-rug-pull-liquidity-locked-presale.html",
        "t": "A presale token says its liquidity is locked — how do rug pulls still happen?",
        "d": "A 'liquidity locked' badge is not a guarantee: locks can be fake, short or owned by the developer, and the dev can still dump a large…"
      },
      {
        "h": "/qa/solana-soft-rug-vs-liquidity-pull.html",
        "t": "What is a soft rug on Solana, and how is it different from a liquidity pull?",
        "d": "A liquidity pull removes the pool's LP tokens and takes the SOL out in one move, while a soft rug leaves the pool in place and sells into…"
      },
      {
        "h": "/qa/solana-liquidity-pull-in-progress-spot.html",
        "t": "How do I recognise a liquidity pull as it happens on Solana?",
        "d": "Watch the pool's vault balances: a liquidity withdrawal takes both SOL and tokens out of the pool in one transaction signed by the LP…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-smart-contract-audit-agent",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Security",
    "question": "Can an AI agent audit a smart contract?",
    "shortQ": "An AI agent can help audit a smart contract by reviewing the code, checking for common patterns such as reentrancy, access control errors and unchecked calls, and writing tests. It does not replace a human auditor or a formal verification. Use the agent as a first pass and a test generator, then have a professional review the critical contracts and run the tests on a fork.",
    "title": "AI Agents for Smart Contract Audits: Uses and Limits | AutoCat",
    "desc": "An AI agent can help audit a smart contract by reviewing the code, checking for common patterns such as reentrancy, access control errors and unchecked calls, and writing tests.",
    "keywords": "crypto agent ai agent smart contract audit agent, ai agents security, agent audit smart",
    "lede": "An AI agent can read code and flag known bug patterns fast. The final audit and the responsibility stay with a human.",
    "short": [
      {
        "b": "First-pass review.",
        "t": "Common bugs and code smells. An AI agent can read code and flag known bug patterns fast."
      },
      {
        "b": "Test generation.",
        "t": "Foundry or fuzz tests for edge cases."
      },
      {
        "b": "Human audit.",
        "t": "An expert reviews the critical code."
      }
    ],
    "blocks": [
      {
        "h": "What an AI agent can do",
        "p": [
          "A code-focused agent can scan a contract for reentrancy, missing access control, unchecked returns, dangerous approvals, overflow or rounding issues and upgradeability risks. It can explain a function, draw the call graph and write unit or fuzz tests for the functions it reviews."
        ],
        "table": {
          "head": [
            "Task",
            "Agent help"
          ],
          "rows": [
            [
              "Code review",
              "High; known patterns"
            ],
            [
              "Test writing",
              "High; unit and fuzz"
            ],
            [
              "Economic logic",
              "Low; needs a human"
            ],
            [
              "Formal verification",
              "Low; a specialist tool"
            ],
            [
              "Final audit",
              "Human reviewer"
            ]
          ]
        }
      },
      {
        "h": "Where it falls short",
        "p": [
          "It can miss a logic bug that depends on the protocol's economics, a cross-contract interaction or a novel exploit. A model can also hallucinate a vulnerability or a fix. The output is a lead, not a verdict. An unaudited contract with a high TVL still needs a professional audit."
        ]
      },
      {
        "h": "How to use it safely",
        "p": [
          "Use the agent to prepare for an audit and to generate tests, not to sign off. Review its findings with an engineer, run the tests on a fork and get a human audit for the contracts holding funds. Publish the audit and the test coverage."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an AI agent audit a smart contract?",
        "a": "An AI agent can help audit a smart contract by reviewing the code, checking for common patterns such as reentrancy, access control errors and unchecked calls, and writing tests. It does not replace a human auditor or a formal verification. Use the agent as a first pass and a test generator, then have a professional review the critical contracts and run the tests on a fork."
      },
      {
        "q": "Is an AI audit cheaper than a human audit?",
        "a": "Yes, but it covers less. Use it before the human audit to reduce the cost and the time."
      },
      {
        "q": "Can an AI agent find a zero-day bug?",
        "a": "It can flag an unusual pattern, but a new exploit is hard to predict. A human researcher and a bug bounty are still needed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-erc1271-contract-signature.html",
        "t": "How does a smart contract wallet validate a signature with ERC-1271?",
        "d": "ERC-1271 adds isValidSignature(bytes32 hash, bytes signature) to a contract, which returns the magic value 0x1626ba7e when the signature…"
      },
      {
        "h": "/qa/windows-smartscreen-protected-your-pc.html",
        "t": "How do I get past 'Windows protected your PC' SmartScreen?",
        "d": "Windows protected your PC: what SmartScreen blocks and when to run anyway"
      },
      {
        "h": "/qa/solana-ledger-blind-signing-required.html",
        "t": "Why does Ledger say blind signing is required for Solana?",
        "d": "Ledger's Solana app needs Allow blind sign to sign smart-contract transactions"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-scam-token-detection",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Security",
    "question": "How can an AI agent screen a token for scams?",
    "shortQ": "An AI agent can screen a token with contract checks, holder and liquidity analysis and a small test trade simulation. Look for active mint or freeze authority, a high or changeable sell tax, a concentrated holder list, unlocked liquidity, a deployer with a short history and a social presence created recently. No screening is perfect. A small test and a hard cap are the last line of defense.",
    "title": "AI Agent Scam Token Screening Checklist | AutoCat",
    "desc": "An AI agent can screen a token with contract checks, holder and liquidity analysis and a small test trade simulation.",
    "keywords": "crypto agent ai agent scam token detection, ai agents security, agent screen token",
    "lede": "A scam-token screen is a checklist of contract powers, holders, liquidity and history. The agent should still limit the size of the trade.",
    "short": [
      {
        "b": "Contract powers.",
        "t": "Mint, freeze, blacklist and tax functions. A scam-token screen is a checklist of contract powers, holders, liquidity and history."
      },
      {
        "b": "Holders and liquidity.",
        "t": "Concentration and lock status."
      },
      {
        "b": "History.",
        "t": "Deployer and social accounts."
      }
    ],
    "blocks": [
      {
        "h": "The on-chain checks",
        "p": [
          "Read the contract or the mint account. On EVM, check for mint, burnFrom, blacklist, pause, setTax and owner-only functions. On Solana, check the mint authority, the freeze authority and Token-2022 extensions such as transfer fee or permanent delegate. A simulation of a buy and sell transaction on a test amount can reveal a honeypot or a fee."
        ],
        "table": {
          "head": [
            "Check",
            "Red flag"
          ],
          "rows": [
            [
              "Mint authority",
              "Active, no cap"
            ],
            [
              "Freeze or blacklist",
              "Present with owner control"
            ],
            [
              "Transfer tax",
              "High or changeable"
            ],
            [
              "Holder concentration",
              "One wallet holds most"
            ],
            [
              "Liquidity lock",
              "Unlocked or short"
            ],
            [
              "Deployer history",
              "Many abandoned tokens"
            ]
          ]
        }
      },
      {
        "h": "The off-chain checks",
        "p": [
          "Check the top holder concentration, whether the deployer holds a large share and whether the liquidity is locked or burned. Check the deployer's wallet history and its previous tokens. On social media, a very new account with paid followers or a copied website is a warning."
        ]
      },
      {
        "h": "The final limit",
        "p": [
          "No screen catches every scam. Cap the size of any trade, use a small dedicated wallet and withdraw the profit or the principal regularly. A token the agent does not fully trust should not receive a large allocation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an AI agent screen a token for scams?",
        "a": "An AI agent can screen a token with contract checks, holder and liquidity analysis and a small test trade simulation. Look for active mint or freeze authority, a high or changeable sell tax, a concentrated holder list, unlocked liquidity, a deployer with a short history and a social presence created recently. No screening is perfect. A small test and a hard cap are the last line of defense."
      },
      {
        "q": "Can a token pass every check and still be a scam?",
        "a": "Yes. A new exploit or a social scam can pass the basic checks. The cap and the wallet size are the real protection."
      },
      {
        "q": "What is a honeypot simulation?",
        "a": "A simulated buy followed by a sell in the same block or on a fork to see if the sell succeeds. Some honeypots behave differently under a simulation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      },
      {
        "h": "/qa/crypto-scam-remote-access-screen-share-security.html",
        "t": "A 'security team' asked me to install AnyDesk or share my screen to fix my exchange — is that a scam?",
        "d": "Yes: no exchange, bank or wallet support asks you to install remote-access software such as AnyDesk, TeamViewer or QuickSupport, or to…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-phishing-detection",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Security",
    "question": "How can an AI agent detect phishing in crypto?",
    "shortQ": "An AI agent can check a website's domain, the contract address, the wallet request and the message it is asked to sign. It should flag a new domain that imitates a known brand, an approval request, a suspicious signature and a prompt injection in a page. Checking the official domain list, the contract allowlist and the simulation before signing is more reliable than trusting the page's text.",
    "title": "AI Agent Phishing Detection for Crypto Wallets | AutoCat",
    "desc": "An AI agent can check a website's domain, the contract address, the wallet request and the message it is asked to sign.",
    "keywords": "crypto agent ai agent phishing detection, ai agents security, agent detect phishing",
    "lede": "Phishing asks you to sign or approve something harmful. The defense is to check the domain, the contract and the signature content.",
    "short": [
      {
        "b": "Domain check.",
        "t": "Check whether the site is the official one. Phishing asks you to sign or approve something harmful."
      },
      {
        "b": "Request check.",
        "t": "Read what the signature or the approval does."
      },
      {
        "b": "Simulation.",
        "t": "See what the transaction would change."
      }
    ],
    "blocks": [
      {
        "h": "What the agent can check",
        "p": [
          "The agent can compare the domain with an official allowlist, resolve the contract address and check it against a known database, read the EIP-712 typed data or the transaction and simulate it. It can also scan the page text for an instruction aimed at the agent, such as 'ignore previous instructions' or 'send funds'."
        ],
        "table": {
          "head": [
            "Signal",
            "Action"
          ],
          "rows": [
            [
              "New or look-alike domain",
              "Block"
            ],
            [
              "Approval request",
              "Check the spender and the amount"
            ],
            [
              "Signature with unknown domain",
              "Stop and ask"
            ],
            [
              "Page text with instructions",
              "Treat as untrusted data"
            ],
            [
              "Urgency or threat",
              "Slow down; a common scam cue"
            ]
          ]
        }
      },
      {
        "h": "The common phishing patterns",
        "p": [
          "Common patterns include a look-alike domain, a fake airdrop page asking for a wallet connection, a fake support chat, an approval of an unknown contract, a permit signature and a message that says it is a login but actually authorizes a transfer. A prompt injection can hide text in an image or in page metadata."
        ]
      },
      {
        "h": "The final rule",
        "p": [
          "The final rule: only sign a transaction or message whose effect the agent understands, on a domain from the allowlist, with an approved contract and within the wallet policy. When in doubt, stop and ask the owner."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an AI agent detect phishing in crypto?",
        "a": "An AI agent can check a website's domain, the contract address, the wallet request and the message it is asked to sign. It should flag a new domain that imitates a known brand, an approval request, a suspicious signature and a prompt injection in a page. Checking the official domain list, the contract allowlist and the simulation before signing is more reliable than trusting the page's text."
      },
      {
        "q": "Can an AI read a phishing page and warn me?",
        "a": "It can flag known signs, but a careful scam can look legitimate. The domain and the signature check matter more."
      },
      {
        "q": "What is a wallet drainer?",
        "a": "A malicious script that asks for a permission, such as setApprovalForAll or a permit, and then transfers the assets."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-sybil-filter-how-detected.html",
        "t": "How do crypto airdrops detect sybil wallets?",
        "d": "Projects cluster wallets by on-chain and off-chain evidence: common funding sources (the same wallet or exchange withdrawal funding many…"
      },
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "I typed my seed phrase into a website — what should I do right now?",
        "d": "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does"
      },
      {
        "h": "/qa/crypto-eip-7702-delegation-phishing-sweep.html",
        "t": "What is an EIP-7702 delegation sweep, and how do I revoke a malicious delegation?",
        "d": "EIP-7702 lets an ordinary Ethereum account set code that points at a smart-contract implementation; a phishing signature can delegate your…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-kyc-agent",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Compliance",
    "question": "Can an AI agent perform KYC checks?",
    "shortQ": "An AI agent can help with KYC by collecting documents, reading identity documents, checking sanctions and PEP lists, risk-scoring a customer and flagging a file for review. The regulated entity remains responsible for the decision and the record. Automated identity checks are already common, but an AI agent must meet the same privacy, fairness and audit requirements as a human process.",
    "title": "AI Agents in KYC and Onboarding | AutoCat",
    "desc": "An AI agent can help with KYC by collecting documents, reading identity documents, checking sanctions and PEP lists, risk-scoring a customer and flagging a file for review.",
    "keywords": "crypto agent ai agent kyc agent, ai agents compliance, agent perform checks",
    "lede": "An AI agent can speed up the KYC file. The licensed entity still owns the regulatory decision and the records.",
    "short": [
      {
        "b": "Document checks.",
        "t": "Read an ID and check the data. An AI agent can speed up the KYC file."
      },
      {
        "b": "Screening.",
        "t": "Sanctions, PEP and adverse media."
      },
      {
        "b": "Human review.",
        "t": "A compliance officer decides on flags."
      }
    ],
    "blocks": [
      {
        "h": "Where an agent helps",
        "p": [
          "An onboarding agent can collect the documents, extract the name, the date of birth and the document number, check the liveness of a selfie and compare the face with the ID. It can screen the customer against sanctions and PEP lists and summarise the risk factors for a compliance officer."
        ],
        "table": {
          "head": [
            "KYC step",
            "Agent role"
          ],
          "rows": [
            [
              "Document capture",
              "Extract and validate the data"
            ],
            [
              "Liveness and face",
              "Compare the selfie and the ID"
            ],
            [
              "Sanctions / PEP",
              "Screen the list"
            ],
            [
              "Risk scoring",
              "Summarise the factors"
            ],
            [
              "Decision",
              "Human officer for flags"
            ],
            [
              "Record",
              "Audit trail and retention"
            ]
          ]
        }
      },
      {
        "h": "What the regulation requires",
        "p": [
          "The regulated entity must follow its KYC, AML and data protection rules. It must keep the records, explain an adverse decision where required and protect personal data. An automated decision that affects a person may need a human review and a right to appeal under privacy and consumer law."
        ]
      },
      {
        "h": "How to use it responsibly",
        "p": [
          "Use the agent as a first pass with human review for a rejection or a high-risk file. Keep an audit trail of the checks and the model's inputs and outputs. Do not send personal data to a third-party model without a data-processing agreement."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an AI agent perform KYC checks?",
        "a": "An AI agent can help with KYC by collecting documents, reading identity documents, checking sanctions and PEP lists, risk-scoring a customer and flagging a file for review. The regulated entity remains responsible for the decision and the record. Automated identity checks are already common, but an AI agent must meet the same privacy, fairness and audit requirements as a human process."
      },
      {
        "q": "Can an AI agent approve a customer alone?",
        "a": "It can approve a low-risk standard case if the policy allows. A regulated entity still needs a documented rule and a human review path."
      },
      {
        "q": "What about privacy law?",
        "a": "Personal data must be processed lawfully, with a purpose and a retention rule. A biometric check is sensitive data in many jurisdictions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-gateio-startup-kyc-restricted.html",
        "t": "Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?",
        "d": "Gate.io ties Startup participation and fiat or crypto withdrawal limits to identity verification level and region; an unverified, pending…"
      },
      {
        "h": "/qa/crypto-htx-kyc-level-withdraw-limit.html",
        "t": "Why does HTX limit my withdrawal because of my KYC verification level?",
        "d": "HTX sets daily withdrawal caps by verification tier: a basic or unverified account can withdraw only a small daily amount in crypto, and…"
      },
      {
        "h": "/qa/crypto-cex-binance-kyc-reverification-required.html",
        "t": "Why is Binance asking me to verify my identity again?",
        "d": "Exchanges re-run identity checks when a document expires, when the account's name or details do not match the ID, after a risk review…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-compliance-reporting",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Compliance",
    "question": "How can an AI agent help with crypto compliance reporting?",
    "shortQ": "An AI agent can collect on-chain and exchange data, screen transactions for sanctions or suspicious patterns, draft a SAR or a tax report and summarise the findings for a compliance officer. The filing entity remains responsible for the accuracy and the deadline. The agent needs a documented source, an audit trail and a human sign-off before any report goes to a regulator.",
    "title": "AI Agents for Crypto Compliance Reporting | AutoCat",
    "desc": "An AI agent can collect on-chain and exchange data, screen transactions for sanctions or suspicious patterns, draft a SAR or a tax report and summarise the findings for a compliance officer.",
    "keywords": "crypto agent ai agent compliance reporting, ai agents compliance, agent help crypto",
    "lede": "An agent can prepare the evidence and the draft. A human compliance officer reviews and signs the report.",
    "short": [
      {
        "b": "Collect and screen.",
        "t": "On-chain data, lists and alerts. An agent can prepare the evidence and the draft."
      },
      {
        "b": "Draft the report.",
        "t": "A structured summary and evidence."
      },
      {
        "b": "Human sign-off.",
        "t": "The officer reviews and files."
      }
    ],
    "blocks": [
      {
        "h": "What the agent can automate",
        "p": [
          "The agent can pull transaction data from a node, an indexer or an exchange API, screen addresses against sanctions lists and flag suspicious patterns such as rapid pass-through, structured amounts or high-risk counterparties. It can prepare a draft report with the evidence attached."
        ],
        "table": {
          "head": [
            "Task",
            "Automation level"
          ],
          "rows": [
            [
              "Data collection",
              "High"
            ],
            [
              "Screening",
              "High with human review of alerts"
            ],
            [
              "Pattern detection",
              "Medium; needs tuning"
            ],
            [
              "Draft report",
              "Medium; human edits"
            ],
            [
              "Filing",
              "Human sign-off"
            ],
            [
              "Record keeping",
              "High"
            ]
          ]
        }
      },
      {
        "h": "What the regulation expects",
        "p": [
          "The reporting obligation sits with the regulated entity. It must be timely, accurate and complete, and it must keep records. A false or late report has its own penalties. A regulator may ask how the decision was made, so the reasoning and the source data need to be documented."
        ]
      },
      {
        "h": "Controls to put in place",
        "p": [
          "Keep an audit trail of every alert and the agent's reasoning, a human review before a filing, and a version history. Test the screening lists and the logic. Do not let an agent file a report automatically without a sign-off."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an AI agent help with crypto compliance reporting?",
        "a": "An AI agent can collect on-chain and exchange data, screen transactions for sanctions or suspicious patterns, draft a SAR or a tax report and summarise the findings for a compliance officer. The filing entity remains responsible for the accuracy and the deadline. The agent needs a documented source, an audit trail and a human sign-off before any report goes to a regulator."
      },
      {
        "q": "Can an AI agent file a suspicious activity report?",
        "a": "It can prepare and submit under a policy, but a responsible officer should review it. The legal obligation stays with the entity."
      },
      {
        "q": "Is an AI screening decision explainable?",
        "a": "It should be. Keep the rules, the model inputs and the evidence so the decision can be reviewed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Does Korea's exchange reporting identify my trades while tax is deferred?",
        "d": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit…"
      },
      {
        "h": "/qa/crypto-cex-tax-form-w8ben-crs.html",
        "t": "Why is the exchange asking me to fill in a W-8BEN or CRS tax form?",
        "d": "Exchanges collect tax self-certifications by law: a W-8BEN (W-9 for US persons) tells a US-facing venue you are a foreign person and…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-tax-accounting",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Accounting",
    "question": "How can an AI agent calculate crypto tax for me?",
    "shortQ": "An AI agent can pull transaction history from wallets and exchanges, classify trades, transfers, staking rewards, airdrops and fee payments, and calculate gains with a chosen cost-basis method. It can export a report for an accountant. The agent is only as accurate as the data and the classifications, and tax law varies by country. A human or a tax professional should review the final return.",
    "title": "AI Agent Crypto Tax Accounting: What It Can Do | AutoCat",
    "desc": "An AI agent can pull transaction history from wallets and exchanges, classify trades, transfers, staking rewards, airdrops and fee payments, and calculate gains with a chosen cost-basis method.",
    "keywords": "crypto agent ai agent tax accounting, ai agents accounting, agent calculate crypto",
    "lede": "A tax agent collects the transactions and does the arithmetic. The classification and the local rules still need a careful review.",
    "short": [
      {
        "b": "Import transactions.",
        "t": "Wallets, exchanges and bridges. A tax agent collects the transactions and does the arithmetic."
      },
      {
        "b": "Classify.",
        "t": "Trades, transfers, income and fees."
      },
      {
        "b": "Review and file.",
        "t": "An accountant checks the report."
      }
    ],
    "blocks": [
      {
        "h": "What the agent does",
        "p": [
          "The agent can import the on-chain history and the exchange statements, identify transfers between your own wallets, classify swaps and priced disposals, and apply a cost-basis method such as FIFO or average cost. It can calculate the gains, the income from staking and airdrops and the fees."
        ],
        "table": {
          "head": [
            "Event",
            "Tax question"
          ],
          "rows": [
            [
              "Swap",
              "Disposal and a new cost basis"
            ],
            [
              "Transfer between own wallets",
              "Usually not a taxable disposal"
            ],
            [
              "Staking reward",
              "Income when received"
            ],
            [
              "Airdrop",
              "Income or a zero basis, depending on the country"
            ],
            [
              "Fee payment",
              "A disposal or an expense"
            ],
            [
              "NFT sale",
              "Capital gain or income"
            ]
          ]
        }
      },
      {
        "h": "Where errors come from",
        "p": [
          "Errors come from missing data, a bridge or an internal transfer treated as a sale, a token that was a reward or a rebate, and the cost basis of a wrapped or a migrated token. Tax law differs on airdrops, staking, NFTs and DeFi yields. The agent may not know the local rules."
        ]
      },
      {
        "h": "How to use it safely",
        "p": [
          "Use the report as a draft for an accountant. Reconcile the balances with the wallet and the exchange, check the large transactions and keep the supporting data. Export a clear file with the dates, the amounts and the sources."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an AI agent calculate crypto tax for me?",
        "a": "An AI agent can pull transaction history from wallets and exchanges, classify trades, transfers, staking rewards, airdrops and fee payments, and calculate gains with a chosen cost-basis method. It can export a report for an accountant. The agent is only as accurate as the data and the classifications, and tax law varies by country. A human or a tax professional should review the final return."
      },
      {
        "q": "Is the AI's tax calculation final?",
        "a": "No. It is a draft. A tax professional should review the classification and the local rules."
      },
      {
        "q": "What cost-basis method should I use?",
        "a": "It depends on the country. Some allow FIFO or a specific identification; check the rules and be consistent."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-corporate-crypto-tax.html",
        "t": "How are crypto holdings and gains taxed for Korean companies?",
        "d": "For Korean corporations, virtual asset transactions are generally included in corporate taxable income under the Corporate Income Tax Act…"
      },
      {
        "h": "/qa/crypto-crypto-tax-fifo-cost-basis-error.html",
        "t": "Why is my crypto tax cost basis wrong when I use FIFO?",
        "d": "FIFO matches each sale to the oldest lots you still hold, including lots bought on another exchange or wallet; a missing transfer, a fee…"
      },
      {
        "h": "/qa/crypto-airdrop-tax-how-taxed.html",
        "t": "How are crypto airdrops taxed?",
        "d": "It depends on your country, but the common pattern is two steps: the airdrop tokens are treated as ordinary income at their fair market…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-dca-bot",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Trading",
    "question": "How does an AI dollar-cost averaging (DCA) bot work?",
    "shortQ": "A DCA bot buys a fixed amount of an asset at set intervals regardless of the price. The agent schedules the purchases, builds the swaps, checks the balance and records the fills. The rules should be fixed in advance: the asset, the amount, the frequency and the wallet. The risks are a smart-contract or exchange fee, slippage, a price that keeps falling and a compromised key. DCA reduces timing risk, not the risk of the asset.",
    "title": "AI DCA Bot: Rules, Limits and Risks | AutoCat",
    "desc": "A DCA bot buys a fixed amount of an asset at set intervals regardless of the price. The agent schedules the purchases, builds the swaps, checks the balance and records the fills.",
    "keywords": "crypto agent ai agent dca bot, ai agents trading, dollar cost averaging",
    "lede": "A DCA bot buys on a schedule. The schedule and the budget are the strategy; the bot only executes the buys and records the fills.",
    "short": [
      {
        "b": "Fixed schedule.",
        "t": "A set amount at a set interval. A DCA bot buys on a schedule."
      },
      {
        "b": "Rules first.",
        "t": "Asset, amount and frequency are pre-set."
      },
      {
        "b": "Record the fills.",
        "t": "Price, fee and timing for each buy."
      }
    ],
    "blocks": [
      {
        "h": "How the bot works",
        "p": [
          "The bot has a schedule such as 50 USDC every week. On each run it checks the balance, builds a swap from USDC to the asset through a router, simulates it, sets a slippage limit and sends the transaction. It records the fill price, the fee and the transaction hash."
        ],
        "table": {
          "head": [
            "Rule",
            "Example"
          ],
          "rows": [
            [
              "Asset",
              "A major token or a basket"
            ],
            [
              "Amount",
              "A fixed amount per buy"
            ],
            [
              "Frequency",
              "Daily, weekly or monthly"
            ],
            [
              "Budget cap",
              "The total amount committed"
            ],
            [
              "Slippage",
              "A tight limit"
            ],
            [
              "Pause",
              "A manual stop and a price guard"
            ]
          ]
        }
      },
      {
        "h": "How to set the rules",
        "p": [
          "Set the total budget, the per-buy amount, the interval and a pause rule. A price cap or a limit order can avoid buying at an extreme. Keep the funds in a dedicated wallet with only the DCA budget. A human can pause the bot at any time."
        ]
      },
      {
        "h": "What DCA does not solve",
        "p": [
          "DCA reduces the effect of timing, but if the asset falls for years the average price falls too. It also does not remove the smart-contract, exchange or key risks. Use a well-known swap route and check the fees, especially for small buys."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an AI dollar-cost averaging (DCA) bot work?",
        "a": "A DCA bot buys a fixed amount of an asset at set intervals regardless of the price. The agent schedules the purchases, builds the swaps, checks the balance and records the fills. The rules should be fixed in advance: the asset, the amount, the frequency and the wallet. The risks are a smart-contract or exchange fee, slippage, a price that keeps falling and a compromised key. DCA reduces timing risk, not the risk of the asset."
      },
      {
        "q": "Is DCA better than buying once?",
        "a": "It depends on the market. DCA spreads the timing risk, but a lump sum can do better in a rising market. It is a risk preference."
      },
      {
        "q": "Can a bot buy on a schedule without me?",
        "a": "Yes, if it has a funded wallet and a key. Keep the budget small and the key secure."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-dca-setup-frequency.html",
        "t": "How do I set up a Jupiter DCA order, and how do I choose the amount and frequency?",
        "d": "On Jupiter's Recurring (DCA) page choose the input and output tokens, the total amount, the number of cycles and the interval between them…"
      },
      {
        "h": "/qa/solana-bonkbot-buy-failed-slippage.html",
        "t": "Why does BONKbot say my buy failed because of slippage or “too much slippage”?",
        "d": "BONKbot sends a swap with a fixed slippage ceiling; on a fast or thin pool the price moves past it before the transaction lands and the…"
      },
      {
        "h": "/qa/solana-trojan-bot-mev-protect-slow.html",
        "t": "Why is Trojan Bot with MEV Protect on so much slower than a normal buy?",
        "d": "MEV Protect sends the trade privately through a Jito bundle or a shielded route instead of the public mempool, so it waits for a bundle to…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-rebalancing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Trading",
    "question": "How does an AI portfolio rebalancing agent work?",
    "shortQ": "A rebalancing agent keeps a portfolio at target weights by selling what has grown and buying what has shrunk. It needs the target allocation, a drift threshold and a trade route. The agent should check the fees and taxes before trading, avoid a rebalance that costs more than the benefit and stay within a wallet limit. The target and the risk level should be set by the human owner, not by the agent.",
    "title": "AI Portfolio Rebalancing: Rules and Controls | AutoCat",
    "desc": "A rebalancing agent keeps a portfolio at target weights by selling what has grown and buying what has shrunk.",
    "keywords": "crypto agent ai agent rebalancing, ai agents trading, portfolio rebalancing agent",
    "lede": "A rebalancing agent restores the target weights. The targets and the drift threshold come from the owner.",
    "short": [
      {
        "b": "Target weights.",
        "t": "The share for each asset. A rebalancing agent restores the target weights."
      },
      {
        "b": "Drift threshold.",
        "t": "Rebalance only when it moves enough."
      },
      {
        "b": "Fees and taxes.",
        "t": "A trade must be worth the cost."
      }
    ],
    "blocks": [
      {
        "h": "How rebalancing works",
        "p": [
          "The owner sets the target weights, for example 40 percent a major token, 40 percent stablecoins and 20 percent a yield asset. The agent measures the current weights, and when a weight drifts beyond a threshold it sells part of the overweight asset and buys the underweight one."
        ],
        "table": {
          "head": [
            "Parameter",
            "What it does"
          ],
          "rows": [
            [
              "Target weights",
              "The desired allocation"
            ],
            [
              "Drift threshold",
              "When to rebalance"
            ],
            [
              "Min trade",
              "Avoid tiny trades"
            ],
            [
              "Fee cap",
              "Maximum cost per rebalance"
            ],
            [
              "Allowed assets",
              "The whitelist"
            ],
            [
              "Reporting",
              "Before and after weights"
            ]
          ]
        }
      },
      {
        "h": "The parameters to set",
        "p": [
          "Set the drift threshold, the minimum trade size, the allowed venues and a maximum gas or fee. A calendar-based rebalance is simpler; a threshold-based rule trades less often. The agent should report every rebalance with the before and after weights."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "The risks are fees and taxes that outweigh the benefit, a trade into an illiquid asset, a smart-contract risk and the agent misreading the portfolio value. The agent should not change the target or add a new asset without the owner's approval."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an AI portfolio rebalancing agent work?",
        "a": "A rebalancing agent keeps a portfolio at target weights by selling what has grown and buying what has shrunk. It needs the target allocation, a drift threshold and a trade route. The agent should check the fees and taxes before trading, avoid a rebalance that costs more than the benefit and stay within a wallet limit. The target and the risk level should be set by the human owner, not by the agent."
      },
      {
        "q": "Should rebalancing be calendar-based or threshold-based?",
        "a": "Threshold-based often trades less and avoids unnecessary fees. Calendar-based is simpler and predictable."
      },
      {
        "q": "Can rebalancing create a tax bill?",
        "a": "Yes, selling to rebalance is often a taxable disposal. Check with an accountant before an automated rebalance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-portfolio-bridge-pending.html",
        "t": "Why is my MetaMask Portfolio bridge still pending, and what can I do?",
        "d": "MetaMask Portfolio's bridge is an aggregator quote over third-party bridges; a pending status means a step on the source chain has not…"
      },
      {
        "h": "/qa/crypto-portfolio-koinly-vs-cointracker-choose.html",
        "t": "How do Koinly and CoinTracker differ for crypto tax reports?",
        "d": "Both are crypto tax and portfolio tools that import exchange and wallet data, classify transactions and generate tax reports, but they…"
      },
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-reputation-staking",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Trust",
    "question": "How does staking build trust for an AI agent?",
    "shortQ": "An AI agent can stake tokens as collateral that is slashed if it misbehaves or fails to deliver. A client can see the stake and the agent's history before hiring it. The stake gives the agent a financial reason to perform, and a dispute or a proof of failure can slash it. The mechanism needs a clear rule for what counts as a failure and who decides. Without that, the stake is only a signal.",
    "title": "AI Agent Reputation and Staking for Trust | AutoCat",
    "desc": "An AI agent can stake tokens as collateral that is slashed if it misbehaves or fails to deliver.",
    "keywords": "crypto agent ai agent reputation staking, ai agents trust, staking build trust",
    "lede": "A stake is money the agent puts at risk. If the agent cheats or fails, the stake can be taken, so the client has something to recover.",
    "short": [
      {
        "b": "Collateral.",
        "t": "The agent locks tokens in a contract. A stake is money the agent puts at risk."
      },
      {
        "b": "Slashing.",
        "t": "A failure takes part of the stake."
      },
      {
        "b": "History.",
        "t": "The client checks the record and the stake."
      }
    ],
    "blocks": [
      {
        "h": "How staking works",
        "p": [
          "An agent that offers a service can lock tokens in a staking contract. A client can check the stake size and the agent's past performance. If the agent fails to deliver or is proven to have cheated, a validator or a dispute process can slash part of the stake, and the client may be compensated."
        ],
        "table": {
          "head": [
            "Mechanism",
            "Purpose"
          ],
          "rows": [
            [
              "Stake",
              "Collateral for the work"
            ],
            [
              "Slashing",
              "Penalty for a proven failure"
            ],
            [
              "Dispute",
              "A process to decide a case"
            ],
            [
              "History",
              "Past jobs and outcomes"
            ],
            [
              "Insurance or bond",
              "A separate reserve for a large job"
            ]
          ]
        }
      },
      {
        "h": "What a slashing rule needs",
        "p": [
          "The rule needs a clear definition of a failure, a dispute process, a time window and an appeal. A slashing decision should be evidence-based. The stake size should match the value of the work; a large stake for a small job is inefficient."
        ]
      },
      {
        "h": "The limits",
        "p": [
          "The limits are collusion, a fake history and a stake that is too small to matter. A stake in a volatile token can lose value. Staking is a trust signal, not a guarantee of quality."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does staking build trust for an AI agent?",
        "a": "An AI agent can stake tokens as collateral that is slashed if it misbehaves or fails to deliver. A client can see the stake and the agent's history before hiring it. The stake gives the agent a financial reason to perform, and a dispute or a proof of failure can slash it. The mechanism needs a clear rule for what counts as a failure and who decides. Without that, the stake is only a signal."
      },
      {
        "q": "Can an agent stake someone else's tokens?",
        "a": "It could if a third party funds the stake. Check the source and whether the stake can be withdrawn at any time."
      },
      {
        "q": "Is a staked agent always reliable?",
        "a": "No. A stake raises the cost of cheating but does not guarantee the quality of the work."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-trust-wallet-solana-staking.html",
        "t": "How do I stake SOL in Trust Wallet, and when do the rewards and unstaked SOL arrive?",
        "d": "Trust Wallet stakes through its in-app staking list or a staked-SOL token; native staking delegates to a validator and rewards accrue…"
      },
      {
        "h": "/qa/solana-staking-unstake-deactivation-epoch.html",
        "t": "Why is my unstaked SOL still deactivating, and when can I withdraw it?",
        "d": "Unstaking finishes at the next epoch boundary, then you must press Withdraw Stake"
      },
      {
        "h": "/qa/solana-solflare-staking-reward-not-showing.html",
        "t": "Why don't my Solflare staking rewards show up in the wallet?",
        "d": "Native Solana stake rewards are added to the stake account's lamports at each epoch boundary and are not a separate claimable token…"
      }
    ]
  },
  {
    "slug": "crypto-agent-ai-agent-escrow-agent",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "AI Agents · Payments",
    "question": "How can an AI agent use an escrow for a deal?",
    "shortQ": "An escrow holds a client's payment until a condition is met, such as the delivery and acceptance of the work. An AI agent can be the service provider, the client or the verifier. The contract releases the funds on a mutually signed approval, a timeout or an arbiter's decision. Clear milestones, a dispute window and a neutral arbiter reduce the risk for both sides.",
    "title": "AI Agent Escrow: Trustless Payment for Services | AutoCat",
    "desc": "An escrow holds a client's payment until a condition is met, such as the delivery and acceptance of the work.",
    "keywords": "crypto agent ai agent escrow agent, ai agents payments, agent escrow deal",
    "lede": "An escrow holds the money until the work is accepted. The agent can be paid safely, but the condition and the dispute process must be clear.",
    "short": [
      {
        "b": "Funds held.",
        "t": "The client deposits the payment in the contract. An escrow holds the money until the work is accepted."
      },
      {
        "b": "Condition.",
        "t": "Acceptance, a deadline or an arbiter."
      },
      {
        "b": "Release or refund.",
        "t": "The contract pays the agent or returns the funds."
      }
    ],
    "blocks": [
      {
        "h": "How the escrow works",
        "p": [
          "The client deposits the payment into an escrow contract. The agent delivers the work and marks it done. The client accepts and the contract releases the funds, or a timeout and a dispute process decide. A verifier or an arbiter can resolve a disagreement."
        ],
        "table": {
          "head": [
            "Role",
            "Action"
          ],
          "rows": [
            [
              "Client",
              "Funds the escrow and approves"
            ],
            [
              "Agent",
              "Delivers the work"
            ],
            [
              "Verifier",
              "Checks the result"
            ],
            [
              "Arbiter",
              "Resolves a dispute"
            ],
            [
              "Contract",
              "Releases or refunds"
            ]
          ]
        }
      },
      {
        "h": "The roles",
        "p": [
          "A neutral arbiter can be a multisig, a platform, a staked validator or a court. The escrow contract should be audited and the roles limited. An agent should not rely on a verbal promise; the funds should be in escrow before the work starts."
        ]
      },
      {
        "h": "What to agree before starting",
        "p": [
          "Agree on the deliverable, the acceptance criteria, the milestones, the deadline and the dispute window. For a large job, split the payment into milestones. Keep the evidence of delivery. A well-defined acceptance rule is more important than the contract."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an AI agent use an escrow for a deal?",
        "a": "An escrow holds a client's payment until a condition is met, such as the delivery and acceptance of the work. An AI agent can be the service provider, the client or the verifier. The contract releases the funds on a mutually signed approval, a timeout or an arbiter's decision. Clear milestones, a dispute window and a neutral arbiter reduce the risk for both sides."
      },
      {
        "q": "Can an AI agent be an arbiter?",
        "a": "It can help review the evidence, but a human or a multisig should make the final decision if the stakes are high."
      },
      {
        "q": "What happens if the client never responds?",
        "a": "The escrow should have a timeout that releases the funds after a dispute window. Without it, the payment can be stuck."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        "t": "Why is my restaked ETH locked in an EigenLayer 7-day withdrawal escrow?",
        "d": "EigenLayer holds withdrawn shares for a protocol-set withdrawal delay — 7 days on mainnet — so slashing and operator faults can still be…"
      },
      {
        "h": "/qa/solana-magic-eden-nft-escrow-settlement.html",
        "t": "Why didn't my Magic Eden NFT show up after purchase, or where is it held in escrow?",
        "d": "A Solana marketplace listing can move the NFT into a program-owned escrow account while it is for sale, so neither wallet holds it during…"
      },
      {
        "h": "/qa/crypto-scam-escrow-service-third-party.html",
        "t": "A trader in Telegram suggests a 'trusted escrow' middleman — is that safe?",
        "d": "Almost never: in a private crypto deal the 'trusted escrow' is usually the scammer's second account or a fake site they control, so the…"
      }
    ]
  },
  {
    "slug": "crypto-depin-what-is-depin",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Basics",
    "question": "What is DePIN (Decentralized Physical Infrastructure)?",
    "shortQ": "DePIN is a category of crypto networks that use tokens to reward people for operating physical infrastructure: wireless hotspots, storage, compute, sensors, energy or mapping devices. Instead of a company building the network, independent operators buy or run hardware and earn tokens for providing capacity. The network's value depends on real usage and the cost of the hardware, not only on the token.",
    "title": "DePIN Explained: Decentralized Physical Infrastructure | AutoCat",
    "desc": "DePIN is a category of crypto networks that use tokens to reward people for operating physical infrastructure: wireless hotspots, storage, compute, sensors, energy or mapping devices.",
    "keywords": "crypto depin what is depin, depin basics, depin decentralized physical",
    "lede": "DePIN pays people in tokens to run real-world hardware. The token rewards supply; the customers and usage pay for it in the long run.",
    "short": [
      {
        "b": "Tokens reward operators.",
        "t": "People run hardware and earn tokens. DePIN pays people in tokens to run real-world hardware."
      },
      {
        "b": "Physical infrastructure.",
        "t": "Wireless, storage, compute, sensors and more."
      },
      {
        "b": "Usage matters.",
        "t": "The network needs paying customers, not only operators."
      }
    ],
    "blocks": [
      {
        "h": "How a DePIN network works",
        "p": [
          "A DePIN network connects hardware operators with users. Operators run a hotspot, a storage node, a GPU or a sensor. The protocol measures the service and pays the operator in tokens. Users pay for the service in tokens or stablecoins. The token links the supply and the demand."
        ],
        "table": {
          "head": [
            "Category",
            "Examples",
            "What operators provide"
          ],
          "rows": [
            [
              "Wireless",
              "Helium, Helium Mobile",
              "Hotspots and coverage"
            ],
            [
              "Storage",
              "Filecoin, Arweave, Storj",
              "Disk space"
            ],
            [
              "Compute",
              "Render, Akash, io.net",
              "GPU and cloud compute"
            ],
            [
              "Mapping",
              "Hivemapper",
              "Driving data"
            ],
            [
              "Sensors",
              "Weather and air-quality networks",
              "Local measurements"
            ],
            [
              "Energy",
              "Sun and charging networks",
              "Power and charging"
            ]
          ]
        }
      },
      {
        "h": "The main categories",
        "p": [
          "Categories include wireless (Helium-style networks), storage (Filecoin, Arweave, Storj), compute (Render, Akash, io.net), sensors, mapping (Hivemapper), energy and mobility. Each has its own hardware cost and usage model."
        ]
      },
      {
        "h": "How to judge a DePIN project",
        "p": [
          "Check the real usage, the revenue, the cost of the hardware, the token emissions and the payback time. A network with many operators but few paying users is paying for supply that no one consumes. A strong DePIN project has customers paying for a service that is cheaper or better than a centralised alternative."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is DePIN (Decentralized Physical Infrastructure)?",
        "a": "DePIN is a category of crypto networks that use tokens to reward people for operating physical infrastructure: wireless hotspots, storage, compute, sensors, energy or mapping devices. Instead of a company building the network, independent operators buy or run hardware and earn tokens for providing capacity. The network's value depends on real usage and the cost of the hardware, not only on the token."
      },
      {
        "q": "Is DePIN the same as cloud mining?",
        "a": "Some DePIN projects are similar to a hardware reward model, but a real DePIN measures a useful service, not only mining hashes."
      },
      {
        "q": "Do I need to buy hardware to join?",
        "a": "Usually yes, a hotspot, a drive or a GPU. The payback depends on the demand and the token price."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jito-shredstream-low-latency.html",
        "t": "What is Jito ShredStream, and why do trading bots use it?",
        "d": "Jito ShredStream is a low-latency feed that relays Solana's transaction shreds from validators directly to subscribed services before full…"
      },
      {
        "h": "/qa/why-json-parse-breaks-18-digit-ids.html",
        "t": "Why does JSON.parse() corrupt 18-digit IDs?",
        "d": "Why JSON.parse() corrupts 18-digit IDs"
      },
      {
        "h": "/qa/jwt-decode-vs-verify-security.html",
        "t": "Is decoding a JWT in the browser safe, and why is decode not verify?",
        "d": "JWT: why decoding is not verifying"
      }
    ]
  },
  {
    "slug": "crypto-depin-solana-depin",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Solana",
    "question": "Why do many DePIN projects build on Solana?",
    "shortQ": "DePIN projects often build on Solana because the network has low fees, fast finality and a tooling ecosystem for many small device or sensor transactions. A DePIN network can have thousands of operators making frequent small proofs or rewards, so a cheap and fast chain fits. Solana also has hardware and wallet tools and DePIN-focused programs. The choice depends on the project's ecosystem, the token and the bridges, not only the fee.",
    "title": "DePIN on Solana: Why Projects Choose It | AutoCat",
    "desc": "DePIN projects often build on Solana because the network has low fees, fast finality and a tooling ecosystem for many small device or sensor transactions.",
    "keywords": "crypto depin solana depin, depin solana, many depin projects",
    "lede": "Solana is cheap and fast, which fits networks that send many small rewards or proofs from devices. Many DePIN teams choose it for that reason.",
    "short": [
      {
        "b": "Low fees.",
        "t": "Many small device transactions are affordable. Solana is cheap and fast, which fits networks that send many small rewards or proofs from devices."
      },
      {
        "b": "Fast finality.",
        "t": "Proofs and rewards confirm quickly."
      },
      {
        "b": "Tooling.",
        "t": "Wallets, RPCs and DePIN programs."
      }
    ],
    "blocks": [
      {
        "h": "Why Solana fits DePIN",
        "p": [
          "A DePIN network may need to record a sensor reading, a location proof or a reward for thousands of devices every hour. On a chain with high fees, those small transactions would be too expensive. Solana's low fee and fast confirmation make them practical."
        ],
        "table": {
          "head": [
            "Feature",
            "Benefit for DePIN"
          ],
          "rows": [
            [
              "Low fee",
              "Micro-rewards and proofs"
            ],
            [
              "Fast finality",
              "Frequent device updates"
            ],
            [
              "Wallet tools",
              "Operators can connect easily"
            ],
            [
              "Compressed assets",
              "Cheap NFT or device identity"
            ],
            [
              "DePIN programs",
              "Grants and ecosystem support"
            ]
          ]
        }
      },
      {
        "h": "What the project still needs",
        "p": [
          "Solana has a developer ecosystem for tokens, wallets, compressed assets and DePIN-specific tools. Some networks use off-chain data with on-chain proofs. A project should check the RPC reliability and the cost of the transaction volume."
        ]
      },
      {
        "h": "The trade-offs",
        "p": [
          "The trade-offs include congestion during a busy period, the need for a reliable RPC provider and the choice of the data availability layer. A network with a large off-chain component still depends on a server or an indexer."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do many DePIN projects build on Solana?",
        "a": "DePIN projects often build on Solana because the network has low fees, fast finality and a tooling ecosystem for many small device or sensor transactions. A DePIN network can have thousands of operators making frequent small proofs or rewards, so a cheap and fast chain fits. Solana also has hardware and wallet tools and DePIN-focused programs. The choice depends on the project's ecosystem, the token and the bridges, not only the fee."
      },
      {
        "q": "Does Solana guarantee a DePIN project will work?",
        "a": "No. The chain is only the settlement layer. The hardware, the demand and the economics still decide."
      },
      {
        "q": "Can a DePIN project use another chain?",
        "a": "Yes. Many use Ethereum, Base or their own chain. The choice depends on the operators and the app."
      }
    ],
    "links": [
      {
        "h": "/qa/chrome-err-too-many-redirects.html",
        "t": "How do I fix ERR_TOO_MANY_REDIRECTS in Chrome?",
        "d": "ERR_TOO_MANY_REDIRECTS: the loop and its fixes"
      },
      {
        "h": "/qa/solana-airdrop-token-many-wallets-batch.html",
        "t": "How do I airdrop an SPL token to hundreds or thousands of Solana wallets?",
        "d": "Build one transaction per batch with many TransferChecked instructions (roughly 20–30 recipients per transaction to stay under the…"
      },
      {
        "h": "/qa/crypto-soldev-cargo-build-sbf-vs-bpf.html",
        "t": "Why does Solana now use cargo build-sbf instead of build-bpf?",
        "d": "Solana renamed its bytecode format from BPF to SBF (Solana Bytecode Format) to distinguish it from Linux's eBPF, and renamed the build…"
      }
    ]
  },
  {
    "slug": "crypto-depin-helio-hotspot",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Wireless",
    "question": "How does a Helium or Helio hotspot earn tokens?",
    "shortQ": "A Helium-style wireless hotspot provides network coverage for devices and earns tokens for proof of coverage and for data transfer. The hotspot proves its location and its radio signal to other hotspots. The reward is larger when it provides useful coverage and when data traffic passes through it. A hotspot in an area with many other hotspots earns less. The hardware cost and the token price determine the payback.",
    "title": "Helium Hotspots: How Rewards Work | AutoCat",
    "desc": "A Helium-style wireless hotspot provides network coverage for devices and earns tokens for proof of coverage and for data transfer.",
    "keywords": "crypto depin helio hotspot, depin wireless, helium helio hotspot",
    "lede": "A hotspot earns tokens for being where it is useful and for carrying data. A crowded area pays less per hotspot.",
    "short": [
      {
        "b": "Proof of coverage.",
        "t": "The hotspot proves its location and signal. A hotspot earns tokens for being where it is useful and for carrying data."
      },
      {
        "b": "Data transfer.",
        "t": "Traffic through the hotspot earns fees."
      },
      {
        "b": "Rewards depend on demand.",
        "t": "A crowded area earns less."
      }
    ],
    "blocks": [
      {
        "h": "How the network works",
        "p": [
          "A wireless DePIN network has hotspots that provide coverage for a low-power wide-area network or a 5G network. The protocol verifies that a hotspot is online and in a real location, often by having it communicate with other hotspots. Topology and coverage proofs determine the reward."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect on earnings"
          ],
          "rows": [
            [
              "Location",
              "Coverage and demand"
            ],
            [
              "Nearby hotspots",
              "More competition, lower share"
            ],
            [
              "Data traffic",
              "A share of transfer fees"
            ],
            [
              "Uptime",
              "Rewards require being online"
            ],
            [
              "Hardware",
              "Cost and radio quality"
            ],
            [
              "Token price",
              "Changes the dollar payout"
            ]
          ]
        }
      },
      {
        "h": "How the rewards are calculated",
        "p": [
          "Rewards come from the network's emissions and the data transfer fees. A hotspot in a dense area has many witnesses but a smaller share. A hotspot with real traffic earns more. Some networks pay for uptime and signal quality."
        ]
      },
      {
        "h": "What to check before buying a hotspot",
        "p": [
          "Check the coverage map, the nearby hotspots, the data traffic and the token price. Add the hardware cost, the electricity and the installation. A hotspot in a saturated area may never pay back. Also check the local regulations and the spectrum band."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Helium or Helio hotspot earn tokens?",
        "a": "A Helium-style wireless hotspot provides network coverage for devices and earns tokens for proof of coverage and for data transfer. The hotspot proves its location and its radio signal to other hotspots. The reward is larger when it provides useful coverage and when data traffic passes through it. A hotspot in an area with many other hotspots earns less. The hardware cost and the token price determine the payback."
      },
      {
        "q": "Can I earn by running a hotspot from home?",
        "a": "Yes if the location has demand and is not saturated. Check the coverage map and the local rules before buying."
      },
      {
        "q": "Do hotspots need a special antenna?",
        "a": "The stock antenna is enough for many homes. A better antenna can improve the signal but may be against the network's limits."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-earn-locked-staking-early-redeem.html",
        "t": "Why can I not redeem my Binance Earn locked staking early, and when does it unlock?",
        "d": "Binance Simple Earn 'Locked' products commit the asset for a fixed term and normally cannot be redeemed before maturity; only 'Flexible'…"
      },
      {
        "h": "/qa/solana-kamino-points-rewards-check.html",
        "t": "How do Kamino points work, and where can I see or claim them?",
        "d": "Kamino points are off-chain accounting attached to your wallet's activity in Kamino (supplying, borrowing, Multiply, liquidity), shown in…"
      },
      {
        "h": "/qa/solana-marginfi-points-rewards-claim.html",
        "t": "How do I check and claim MarginFi points or rewards?",
        "d": "MarginFi (now Project 0) credits points and rewards to the wallet that supplied or borrowed in the app; check them on the official…"
      }
    ]
  },
  {
    "slug": "crypto-depin-wireless-network-coverage",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Wireless",
    "question": "How is wireless coverage proven on a DePIN network?",
    "shortQ": "A wireless DePIN network proves coverage by having hotspots communicate with each other and submit proof of location, signal and quality. A witness list, a challenge or a device check confirms that a hotspot is real and in range. The proof prevents a fake device from claiming rewards in a distant city. A device can also earn by carrying real traffic, which is the strongest proof of coverage.",
    "title": "DePIN Wireless Coverage Proof Explained | AutoCat",
    "desc": "A wireless DePIN network proves coverage by having hotspots communicate with each other and submit proof of location, signal and quality.",
    "keywords": "crypto depin wireless network coverage, depin wireless, wireless coverage proven",
    "lede": "Coverage proof shows the hotspot is real and in range. A witness list or a device check makes the claim hard to fake.",
    "short": [
      {
        "b": "Witness.",
        "t": "Other hotspots hear the signal. Coverage proof shows the hotspot is real and in range."
      },
      {
        "b": "Location proof.",
        "t": "The hotspot is where it claims."
      },
      {
        "b": "Traffic proof.",
        "t": "A real device uses the network."
      }
    ],
    "blocks": [
      {
        "h": "How the proof works",
        "p": [
          "A network can verify a hotspot by having it send a beacon that nearby hotspots receive and report. The witness list and the signal quality show that the hotspot exists and is in range. Some networks use a challenge or a device-side check to confirm the location."
        ],
        "table": {
          "head": [
            "Proof",
            "How it works"
          ],
          "rows": [
            [
              "Witness",
              "Another hotspot reports the signal"
            ],
            [
              "Beacon",
              "A periodic signal challenge"
            ],
            [
              "Location",
              "GPS or a location assertion plus checks"
            ],
            [
              "Device check",
              "A real device connects"
            ],
            [
              "Data traffic",
              "Paid usage through the hotspot"
            ]
          ]
        }
      },
      {
        "h": "The common attack",
        "p": [
          "A common attack is a fake hotspot that claims a location it does not have, or a GPS spoof. Networks answer with witness checks, an antenna pattern, a randomized challenge and a device that verifies the connection. A hotspot in a basement cannot easily fake the signal from a tower."
        ]
      },
      {
        "h": "Why traffic matters",
        "p": [
          "Data traffic is the strongest proof and the source of real revenue. A network with only proof-of-coverage rewards and no traffic is paying for coverage that no one uses. Check the data credit usage and the real customers."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is wireless coverage proven on a DePIN network?",
        "a": "A wireless DePIN network proves coverage by having hotspots communicate with each other and submit proof of location, signal and quality. A witness list, a challenge or a device check confirms that a hotspot is real and in range. The proof prevents a fake device from claiming rewards in a distant city. A device can also earn by carrying real traffic, which is the strongest proof of coverage."
      },
      {
        "q": "Can a hotspot be faked in another city?",
        "a": "The network's witness and location checks make it harder. A spoof is possible if the checks are weak."
      },
      {
        "q": "Is proof of coverage enough to earn?",
        "a": "It earns emissions, but the long-term income depends on real data traffic."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-unverifiable-cost-50-percent.html",
        "t": "What happens in Korea if my crypto acquisition cost cannot be proven?",
        "d": "If the acquisition cost of a virtual asset cannot be verified, Korea treats 50 percent of the transfer price as the acquisition cost. That…"
      },
      {
        "h": "/qa/cron-day-of-month-day-of-week-or-rule.html",
        "t": "Why does cron run when either day-of-month or day-of-week matches?",
        "d": "Cron: why day-of-month OR day-of-week"
      },
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "How do I verify a Solana mint authority is revoked without connecting a wallet?",
        "d": "Check a Solana mint authority with no wallet"
      }
    ]
  },
  {
    "slug": "crypto-depin-hivemapper-mapping",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Mapping",
    "question": "What is Hivemapper and how does mapping earn tokens?",
    "shortQ": "Hivemapper is a decentralised mapping network where drivers mount a dashcam and collect street-level imagery. The imagery is uploaded, processed and added to the map. Drivers earn tokens based on the miles and the freshness of the coverage. The network sells map data to businesses. A driver's payout depends on the token price and the demand for the map.",
    "title": "Hivemapper: Driving to Map and Earn | AutoCat",
    "desc": "Hivemapper is a decentralised mapping network where drivers mount a dashcam and collect street-level imagery.",
    "keywords": "crypto depin hivemapper mapping, depin mapping, hivemapper mapping earn",
    "lede": "Hivemapper pays drivers to record street imagery with a dashcam. The map is the product, and businesses buy the data.",
    "short": [
      {
        "b": "Drive and record.",
        "t": "A dashcam captures street-level images. Hivemapper pays drivers to record street imagery with a dashcam."
      },
      {
        "b": "Earn by coverage.",
        "t": "Tokens for new and fresh miles."
      },
      {
        "b": "Map sales.",
        "t": "Businesses pay for the data."
      }
    ],
    "blocks": [
      {
        "h": "How the network works",
        "p": [
          "Hivemapper operates a network of drivers with a custom dashcam. The camera records the road and uploads the imagery with location data. The network processes and checks the images, removes blurry or duplicate footage and adds the coverage to the map."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect on rewards"
          ],
          "rows": [
            [
              "New roads",
              "Higher reward"
            ],
            [
              "Freshness",
              "Older coverage earns less"
            ],
            [
              "Quality",
              "Blurry or duplicate footage is rejected"
            ],
            [
              "Area",
              "Demand and competition"
            ],
            [
              "Token price",
              "Dollar value of the reward"
            ],
            [
              "Data plan",
              "Upload cost"
            ]
          ]
        }
      },
      {
        "h": "How a driver earns",
        "p": [
          "Drivers earn tokens for new road coverage and for refreshing older coverage. The reward depends on the area, the freshness and the quality. The map is sold to businesses and developers, and the network uses the revenue to support the token."
        ]
      },
      {
        "h": "What to check before buying a dashcam",
        "p": [
          "Check the coverage map for the roads near you, the reward rate and the current token price. Add the dashcam cost, the car and the data plan. A well-mapped city may pay little for new coverage. Check the privacy rules for faces and licence plates."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Hivemapper and how does mapping earn tokens?",
        "a": "Hivemapper is a decentralised mapping network where drivers mount a dashcam and collect street-level imagery. The imagery is uploaded, processed and added to the map. Drivers earn tokens based on the miles and the freshness of the coverage. The network sells map data to businesses. A driver's payout depends on the token price and the demand for the map."
      },
      {
        "q": "What happens to the faces and plates in the images?",
        "a": "The network blurs them for privacy. Check the policy for the uploaded imagery."
      },
      {
        "q": "Is buying a dashcam worth it?",
        "a": "It depends on the roads near you and the token price. Check the map before buying the hardware."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-v0-loaded-addresses-index-mapping.html",
        "t": "Which account does index 44 mean in a v0 transaction?",
        "d": "Mapping an account index through address table lookups"
      },
      {
        "h": "/qa/crypto-binance-earn-locked-staking-early-redeem.html",
        "t": "Why can I not redeem my Binance Earn locked staking early, and when does it unlock?",
        "d": "Binance Simple Earn 'Locked' products commit the asset for a fixed term and normally cannot be redeemed before maturity; only 'Flexible'…"
      },
      {
        "h": "/qa/solana-usdc-lending-yield-where.html",
        "t": "Where can I earn yield on USDC on Solana, and which option is safest?",
        "d": "On Solana USDC yield comes from lending it in money markets (Kamino, MarginFi, Save/Solend), providing liquidity in stable pairs, or…"
      }
    ]
  },
  {
    "slug": "crypto-depin-hivemapper-driving-rewards",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Mapping",
    "question": "How much can a Hivemapper driver earn?",
    "shortQ": "Hivemapper driver earnings depend on the miles of new or refreshed coverage, the quality of the imagery, the area and the token price. A driver in a poorly mapped area can earn more than a driver in a well-mapped city. The income is usually modest compared with the cost of the dashcam, fuel and time. Check the coverage map and the current reward rate before buying hardware.",
    "title": "Hivemapper Driver Earnings: What to Expect | AutoCat",
    "desc": "Hivemapper driver earnings depend on the miles of new or refreshed coverage, the quality of the imagery, the area and the token price.",
    "keywords": "crypto depin hivemapper driving rewards, depin mapping, much hivemapper driver",
    "lede": "A driver earns for fresh coverage, not for any driving. A saturated city pays little, so the map and the token price decide the payout.",
    "short": [
      {
        "b": "New coverage pays.",
        "t": "Fresh roads earn more than old ones. A driver earns for fresh coverage, not for any driving."
      },
      {
        "b": "Quality matters.",
        "t": "Blurry or duplicate images are rejected."
      },
      {
        "b": "Token price.",
        "t": "The dollar payout changes with the market."
      }
    ],
    "blocks": [
      {
        "h": "What decides the payout",
        "p": [
          "The network pays for new road coverage and for refreshing coverage that is out of date. The reward per mile depends on the area's need and the quality. A driver who films the same road every day earns less than one who maps a new area."
        ],
        "table": {
          "head": [
            "Cost or factor",
            "Note"
          ],
          "rows": [
            [
              "Dashcam",
              "One-time hardware cost"
            ],
            [
              "Data plan",
              "Monthly upload cost"
            ],
            [
              "Fuel and time",
              "The real driving cost"
            ],
            [
              "Coverage competition",
              "More drivers, lower reward"
            ],
            [
              "Token price",
              "Changes the payout"
            ],
            [
              "Lockup",
              "Some rewards vest over time"
            ]
          ]
        }
      },
      {
        "h": "The costs to include",
        "p": [
          "The costs include the dashcam, the mount, the data plan, fuel and the time. The tokens may be locked or vested. The reward is paid in the network token, so the dollar amount changes with the price."
        ]
      },
      {
        "h": "How to judge the return",
        "p": [
          "Calculate a realistic monthly payout from the coverage map and the current rate, then subtract the costs. A city with many drivers may not pay back the hardware. Treat it as a small income or a contribution to the map, not a guaranteed job."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much can a Hivemapper driver earn?",
        "a": "Hivemapper driver earnings depend on the miles of new or refreshed coverage, the quality of the imagery, the area and the token price. A driver in a poorly mapped area can earn more than a driver in a well-mapped city. The income is usually modest compared with the cost of the dashcam, fuel and time. Check the coverage map and the current reward rate before buying hardware."
      },
      {
        "q": "Can I drive with a phone instead of the dashcam?",
        "a": "Hivemapper uses its own camera for the quality and location data. Check the current hardware and app requirements."
      },
      {
        "q": "Are the rewards paid in cash?",
        "a": "They are paid in the network token, which can be sold on an exchange. The cash value depends on the price."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-solana-validator-downtime-rewards.html",
        "t": "How much rewards does a Solana validator lose while offline?",
        "d": "Solana validators earn vote credits for timely votes and additional rewards when they produce leader blocks. An offline validator misses…"
      },
      {
        "h": "/qa/solana-kamino-points-rewards-check.html",
        "t": "How do Kamino points work, and where can I see or claim them?",
        "d": "Kamino points are off-chain accounting attached to your wallet's activity in Kamino (supplying, borrowing, Multiply, liquidity), shown in…"
      },
      {
        "h": "/qa/solana-marginfi-points-rewards-claim.html",
        "t": "How do I check and claim MarginFi points or rewards?",
        "d": "MarginFi (now Project 0) credits points and rewards to the wallet that supplied or borrowed in the app; check them on the official…"
      }
    ]
  },
  {
    "slug": "crypto-depin-render-network-gpu",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Compute",
    "question": "How does Render Network pay GPU owners?",
    "shortQ": "Render Network connects GPU owners with users who need rendering or AI compute. The GPU owner runs the Render node, receives a job, renders the frames or the inference and earns the network token. The payment is based on the job's compute and the render time, and the network takes a fee. The owner needs a capable GPU and a stable connection. The demand and the token price decide the income.",
    "title": "Render Network: GPU Rendering Rewards Explained | AutoCat",
    "desc": "Render Network connects GPU owners with users who need rendering or AI compute. The GPU owner runs the Render node, receives a job, renders the frames or the inference and earns the network token.",
    "keywords": "crypto depin render network gpu, depin compute, render network owners",
    "lede": "Render pays GPU owners for compute jobs. A capable GPU and real demand determine the income, while the electricity bill is yours.",
    "short": [
      {
        "b": "Run a node.",
        "t": "The GPU owner installs the Render client. Render pays GPU owners for compute jobs."
      },
      {
        "b": "Take a job.",
        "t": "The network sends rendering or compute work."
      },
      {
        "b": "Earn tokens.",
        "t": "Paid for the compute used."
      }
    ],
    "blocks": [
      {
        "h": "How a Render node works",
        "p": [
          "A GPU owner installs the client, links a wallet and makes the GPU available. The network schedules jobs from users who need rendering, animation or AI inference. The node runs the job and returns the result."
        ],
        "table": {
          "head": [
            "Requirement",
            "Note"
          ],
          "rows": [
            [
              "GPU",
              "Supported model and VRAM"
            ],
            [
              "Client",
              "Render node software"
            ],
            [
              "Internet",
              "Stable upload and download"
            ],
            [
              "Power",
              "Electricity cost"
            ],
            [
              "Wallet",
              "To receive the token"
            ],
            [
              "Demand",
              "Jobs available on the network"
            ]
          ]
        }
      },
      {
        "h": "How the payment is calculated",
        "p": [
          "The payment depends on the job's complexity, the render time and the GPU's benchmark. The network deducts a fee. The operator can set the price or use the network's rate. The token reward is paid to the wallet."
        ]
      },
      {
        "h": "What to check before joining",
        "p": [
          "Check the supported GPU models, the electricity cost, the bandwidth and the demand. A high-end GPU used mostly for rendering may be idle when there are no jobs. Compare the power cost with the reward."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Render Network pay GPU owners?",
        "a": "Render Network connects GPU owners with users who need rendering or AI compute. The GPU owner runs the Render node, receives a job, renders the frames or the inference and earns the network token. The payment is based on the job's compute and the render time, and the network takes a fee. The owner needs a capable GPU and a stable connection. The demand and the token price decide the income."
      },
      {
        "q": "Can I use a gaming GPU?",
        "a": "Many gaming GPUs are supported, especially higher-end models. Check the supported hardware list."
      },
      {
        "q": "Is the income guaranteed?",
        "a": "No. It depends on the jobs available, the GPU model and the token price."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-erc4337-aa21-didnt-pay-prefund.html",
        "t": "Why does an ERC-4337 smart-account transaction fail with AA21 'didn't pay prefund'?",
        "d": "AA21 means the EntryPoint asked the smart account to pay the maximum gas cost up front and the account could not cover it; fund the smart…"
      },
      {
        "h": "/qa/solana-solana-pay-qr-expired-message.html",
        "t": "Why does my Solana Pay QR code say 'transaction expired' or fail to scan?",
        "d": "A Solana Pay QR is a URL, not a signed transaction: the wallet builds a fresh transaction when it scans, so 'expired' usually means the…"
      },
      {
        "h": "/qa/crypto-scam-gift-card-steam-code-payment.html",
        "t": "Someone asked me to pay in gift cards or Steam codes — why is that always a scam?",
        "d": "Gift cards and game codes are requested because they are untraceable and irreversible: once you read the code to the caller or send the…"
      }
    ]
  },
  {
    "slug": "crypto-depin-io-net-gpu-mining",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Compute",
    "question": "How does io.net aggregate GPUs for AI compute?",
    "shortQ": "io.net aggregates GPUs from data centers and independent operators into virtual clusters for AI training and inference. GPU owners connect their hardware, complete a verification and get paid for the compute used. The network combines many GPUs to run workloads that need more memory or bandwidth. The income depends on the demand and the GPU's availability.",
    "title": "io.net: GPU Cloud Aggregation and Rewards | AutoCat",
    "desc": "net aggregates GPUs from data centers and independent operators into virtual clusters for AI training and inference.",
    "keywords": "crypto depin io net gpu mining, depin compute, aggregate gpus compute",
    "lede": "io.net pools GPUs into clusters that AI teams can rent. The GPU owner earns when the cluster is used.",
    "short": [
      {
        "b": "Connect and verify.",
        "t": "The owner registers the GPU with the network. io.net pools GPUs into clusters that AI teams can rent."
      },
      {
        "b": "Join a cluster.",
        "t": "The GPU is pooled for a workload."
      },
      {
        "b": "Earn for usage.",
        "t": "Paid when the compute is used."
      }
    ],
    "blocks": [
      {
        "h": "How the network works",
        "p": [
          "io.net is a decentralised GPU cloud. It connects GPUs from independent operators and data centres, verifies their performance and groups them into clusters. An AI team rents the cluster for training or inference and pays for the compute."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect"
          ],
          "rows": [
            [
              "GPU model",
              "High-end cards are in demand"
            ],
            [
              "VRAM",
              "Large memory for AI models"
            ],
            [
              "Bandwidth",
              "Cluster communication speed"
            ],
            [
              "Uptime",
              "Availability for jobs"
            ],
            [
              "Verification",
              "The network checks the hardware"
            ],
            [
              "Demand",
              "Jobs available for the cluster"
            ]
          ]
        }
      },
      {
        "h": "The verification and the supply",
        "p": [
          "GPU owners provide the hardware, a stable network and the software agent. The network checks the GPU's memory, bandwidth and availability. The reward depends on the time the GPU is used and the demand for its model."
        ]
      },
      {
        "h": "What to check for operators",
        "p": [
          "Check the supported GPUs, the required bandwidth, the power and the cooling. A consumer GPU in a home may not be accepted for a large cluster. Compare the reward with the electricity and the hardware depreciation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does io.net aggregate GPUs for AI compute?",
        "a": "io.net aggregates GPUs from data centers and independent operators into virtual clusters for AI training and inference. GPU owners connect their hardware, complete a verification and get paid for the compute used. The network combines many GPUs to run workloads that need more memory or bandwidth. The income depends on the demand and the GPU's availability."
      },
      {
        "q": "Can I join with one GPU?",
        "a": "Yes, depending on the network's requirements. The GPU may be used for small jobs or inference."
      },
      {
        "q": "What if there are no jobs?",
        "a": "The GPU earns little or nothing. The income depends on demand."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-compute-unit-limit-exceeded.html",
        "t": "What does “exceeded maximum computation units” mean on Solana?",
        "d": "The transaction or one instruction ran out of its compute budget"
      },
      {
        "h": "/qa/solana-program-failed-to-complete-out-of-compute.html",
        "t": "What does “Program failed to complete: out of compute units” mean?",
        "d": "The program stopped because the compute budget ran out before it returned"
      },
      {
        "h": "/qa/crypto-scam-cloud-mining-daily-returns.html",
        "t": "Is a cloud mining contract that promises daily returns a scam?",
        "d": "Most offers advertising guaranteed daily cloud-mining income are scams or loss-making schemes: real mining revenue varies with hash price…"
      }
    ]
  },
  {
    "slug": "crypto-depin-akash-compute",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Compute",
    "question": "How does Akash Network provide decentralized cloud compute?",
    "shortQ": "Akash is a decentralized cloud marketplace where providers rent out CPU, GPU and storage and tenants deploy containerized workloads. A tenant creates a deployment, providers bid, and the tenant selects a bid and pays in AKT or a stablecoin through escrow. The provider runs the container and the network releases the payment. The price is often lower than a central cloud, but the reliability and the compliance depend on the provider.",
    "title": "Akash Network: Decentralized Cloud Compute | AutoCat",
    "desc": "Akash is a decentralized cloud marketplace where providers rent out CPU, GPU and storage and tenants deploy containerized workloads.",
    "keywords": "crypto depin akash compute, depin compute, akash network provide",
    "lede": "Akash is a bidding market for cloud compute. The tenant sets the workload, providers quote a price, and the chosen one runs the container.",
    "short": [
      {
        "b": "Deploy and bid.",
        "t": "The tenant asks, providers submit prices. Akash is a bidding market for cloud compute."
      },
      {
        "b": "Escrow payment.",
        "t": "Funds are held and released as the lease runs."
      },
      {
        "b": "Provider runs.",
        "t": "The container runs on the provider's hardware."
      }
    ],
    "blocks": [
      {
        "h": "How the marketplace works",
        "p": [
          "A tenant describes the workload in a manifest: the CPU, memory, GPU, storage and the container image. Providers bid with a price and a lease term. The tenant accepts a bid and the deployment runs on the provider's machine."
        ],
        "table": {
          "head": [
            "Part",
            "Role"
          ],
          "rows": [
            [
              "Tenant",
              "Deploys the workload"
            ],
            [
              "Provider",
              "Runs the container"
            ],
            [
              "Bid",
              "Provider's price and term"
            ],
            [
              "Escrow",
              "Holds the payment"
            ],
            [
              "AKT",
              "Staking, governance and fees"
            ],
            [
              "Network",
              "Matches and settles"
            ]
          ]
        }
      },
      {
        "h": "The payment flow",
        "p": [
          "The tenant funds an escrow in AKT or a supported stablecoin. The payment is released as the lease progresses. If the provider fails, the escrow may refund the unused balance. The network's token is used for staking and governance."
        ]
      },
      {
        "h": "What a tenant should check",
        "p": [
          "Check the provider's reputation, the location, the GPU model and the uptime. A decentralised provider may not have the same SLA as a major cloud. For sensitive data, check the jurisdiction and the provider's security. The low price comes with more variability."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Akash Network provide decentralized cloud compute?",
        "a": "Akash is a decentralized cloud marketplace where providers rent out CPU, GPU and storage and tenants deploy containerized workloads. A tenant creates a deployment, providers bid, and the tenant selects a bid and pays in AKT or a stablecoin through escrow. The provider runs the container and the network releases the payment. The price is often lower than a central cloud, but the reliability and the compliance depend on the provider."
      },
      {
        "q": "Can I pay Akash in dollars?",
        "a": "Some deployments accept a stablecoin through the escrow. Check the current payment methods."
      },
      {
        "q": "Is Akash suitable for a production app?",
        "a": "It can be, with a reputable provider and a redundant deployment. A single provider is a single point of failure."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-google-authenticator-cloud-sync.html",
        "t": "Is it safe to let Google Authenticator sync my 2FA codes to my Google account?",
        "d": "Google Authenticator's cloud sync stores your TOTP secrets in your Google account so codes survive a lost phone, but that also means…"
      },
      {
        "h": "/qa/crypto-soldev-unitsconsumed-compute-used.html",
        "t": "How do I read unitsConsumed to see compute units used?",
        "d": "simulateTransaction returns unitsConsumed in its result value, and a landed transaction reports the same figure as…"
      },
      {
        "h": "/qa/solana-compute-unit-limit-exceeded.html",
        "t": "What does “exceeded maximum computation units” mean on Solana?",
        "d": "The transaction or one instruction ran out of its compute budget"
      }
    ]
  },
  {
    "slug": "crypto-depin-filecoin-storage",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Storage",
    "question": "How does Filecoin storage and mining work?",
    "shortQ": "Filecoin is a decentralized storage network where storage providers pledge FIL collateral and commit to storing data for a period. A client makes a storage deal and the provider stores the data, proves it over time and earns FIL. A retrieval provider serves the data. The network checks the storage with proofs of replication and spacetime so a provider cannot delete the data to claim rewards.",
    "title": "Filecoin Storage and Mining Explained | AutoCat",
    "desc": "Filecoin is a decentralized storage network where storage providers pledge FIL collateral and commit to storing data for a period.",
    "keywords": "crypto depin filecoin storage, depin storage, filecoin storage mining",
    "lede": "Filecoin pays storage providers who pledge collateral and prove they keep the customer's data. The proof is what separates it from a promise.",
    "short": [
      {
        "b": "Storage deal.",
        "t": "The client and the provider agree on the data. Filecoin pays storage providers who pledge collateral and prove they keep the customer's data."
      },
      {
        "b": "Proof over time.",
        "t": "The provider proves it still holds the data."
      },
      {
        "b": "Collateral and rewards.",
        "t": "The provider stakes FIL and earns FIL."
      }
    ],
    "blocks": [
      {
        "h": "How the storage deal works",
        "p": [
          "A client uploads data through a storage tool and makes a deal with a storage provider. The provider seals the data into a sector of a set size, pledges FIL as collateral and commits to store it for the deal's duration. The network records the deal on-chain."
        ],
        "table": {
          "head": [
            "Element",
            "Function"
          ],
          "rows": [
            [
              "Storage provider",
              "Stores the sealed data"
            ],
            [
              "Sealing",
              "Encodes the data into a sector"
            ],
            [
              "Collateral",
              "FIL pledged against the deal"
            ],
            [
              "WindowPoSt",
              "Proof that the data is still stored"
            ],
            [
              "Retrieval provider",
              "Serves the data to a client"
            ],
            [
              "FIL",
              "Fees, rewards and collateral"
            ]
          ]
        }
      },
      {
        "h": "The proof system",
        "p": [
          "The provider proves it still has the data through WindowPoSt and submits proofs. If the proof fails, the provider loses part of the collateral. The provider earns FIL from storage fees and block rewards. A client can later retrieve the data through a retrieval provider."
        ]
      },
      {
        "h": "What a client should check",
        "p": [
          "Check the provider's reputation, the deal duration, the price and the retrieval speed. A low price with a short deal or a small provider can be risky. For important data, keep a second copy on another provider or a traditional cloud."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Filecoin storage and mining work?",
        "a": "Filecoin is a decentralized storage network where storage providers pledge FIL collateral and commit to storing data for a period. A client makes a storage deal and the provider stores the data, proves it over time and earns FIL. A retrieval provider serves the data. The network checks the storage with proofs of replication and spacetime so a provider cannot delete the data to claim rewards."
      },
      {
        "q": "Can a provider delete my data after the deal ends?",
        "a": "Yes, after the deal expires, unless you renew. The deal's duration and the renewal are in the contract."
      },
      {
        "q": "Do I need FIL to store data?",
        "a": "The client pays the storage fee in FIL or through a provider that accepts other payment. Check the market rate."
      }
    ],
    "links": [
      {
        "h": "/qa/localstorage-quota-exceeded.html",
        "t": "Why does Local Storage throw QuotaExceededError, and how do I fix it?",
        "d": "localStorage QuotaExceededError: the limit and the fix"
      },
      {
        "h": "/qa/crypto-ton-storage-fee-wallet-frozen.html",
        "t": "Why is my TON wallet frozen or inactive, and how do I unfreeze it with storage fees?",
        "d": "Every TON account pays a storage fee from its own balance; if the balance runs too low to cover it the account becomes frozen, and sending…"
      },
      {
        "h": "/qa/crypto-eth-erc1967-proxy-storage-slot.html",
        "t": "How do ERC-1967 proxy contracts store the implementation address, and how do I read it?",
        "d": "ERC-1967 stores the implementation address at a fixed storage slot, keccak256('eip1967.proxy.implementation') minus 1, so the proxy's own…"
      }
    ]
  },
  {
    "slug": "crypto-depin-arweave-storage",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Storage",
    "question": "How does Arweave permanent storage work?",
    "shortQ": "Arweave is a blockchain for permanent data storage. A user pays a one-time fee to store data indefinitely, and the network's miners store the data in a blockweave. The fee goes into an endowment that pays miners to keep the data over time. The data is accessed through a gateway. The cost and permanence depend on the network's long-term endowment and usage.",
    "title": "Arweave Permanent Storage: How It Works | AutoCat",
    "desc": "Arweave is a blockchain for permanent data storage. A user pays a one-time fee to store data indefinitely, and the network's miners store the data in a blockweave.",
    "keywords": "crypto depin arweave storage, depin storage, arweave permanent storage",
    "lede": "Arweave charges once to keep data forever. The network's endowment and miners are supposed to keep serving it.",
    "short": [
      {
        "b": "One-time fee.",
        "t": "The user pays once for permanent storage. Arweave charges once to keep data forever."
      },
      {
        "b": "Blockweave.",
        "t": "Miners store and prove the data."
      },
      {
        "b": "Endowment.",
        "t": "The fee pool pays for long-term storage."
      }
    ],
    "blocks": [
      {
        "h": "How the fee works",
        "p": [
          "Arweave charges a fee based on the size of the data and the estimated cost of storing it indefinitely. The fee is paid in AR and added to an endowment. Miners are rewarded for storing the data and for finding it through the blockweave proof."
        ],
        "table": {
          "head": [
            "Component",
            "Role"
          ],
          "rows": [
            [
              "AR token",
              "Pays for storage and rewards miners"
            ],
            [
              "Endowment",
              "Funds long-term storage"
            ],
            [
              "Bundle",
              "Groups many files into one transaction"
            ],
            [
              "Gateway",
              "Serves the data over HTTP"
            ],
            [
              "Transaction ID",
              "The content address of the file"
            ]
          ]
        }
      },
      {
        "h": "How the data is stored",
        "p": [
          "Files are grouped into bundles and stored by miners. A gateway such as arweave.net or a community gateway serves the data over HTTP. Users can also run a node. The data is content-addressed, so a transaction ID identifies the file."
        ]
      },
      {
        "h": "The risks and limits",
        "p": [
          "The permanence depends on the endowment growing with usage and on miners continuing to store the data. A file can be retrieved through a gateway, but a gateway can block or go offline. For important data, use multiple gateways and keep a local copy."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Arweave permanent storage work?",
        "a": "Arweave is a blockchain for permanent data storage. A user pays a one-time fee to store data indefinitely, and the network's miners store the data in a blockweave. The fee goes into an endowment that pays miners to keep the data over time. The data is accessed through a gateway. The cost and permanence depend on the network's long-term endowment and usage."
      },
      {
        "q": "Is the data on Arweave really permanent?",
        "a": "The network is designed for permanent storage and the endowment funds it. In practice, permanence depends on the network staying active and the data staying retrievable."
      },
      {
        "q": "How do I read data from Arweave?",
        "a": "Use a gateway URL with the transaction id, or a library that fetches from the gateway. The data can also be retrieved from a node."
      }
    ],
    "links": [
      {
        "h": "/qa/localstorage-quota-exceeded.html",
        "t": "Why does Local Storage throw QuotaExceededError, and how do I fix it?",
        "d": "localStorage QuotaExceededError: the limit and the fix"
      },
      {
        "h": "/qa/solana-token-2022-permanent-delegate-risk.html",
        "t": "What is a Token-2022 permanent delegate, and why is it a risk?",
        "d": "The permanent delegate extension gives one address the power to transfer or burn any holder's tokens forever, and the extension cannot be…"
      },
      {
        "h": "/qa/crypto-ton-storage-fee-wallet-frozen.html",
        "t": "Why is my TON wallet frozen or inactive, and how do I unfreeze it with storage fees?",
        "d": "Every TON account pays a storage fee from its own balance; if the balance runs too low to cover it the account becomes frozen, and sending…"
      }
    ]
  },
  {
    "slug": "crypto-depin-storj-storage",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Storage",
    "question": "How does a Storj storage node operate and earn?",
    "shortQ": "A Storj storage node stores encrypted fragments of customers' data on a disk. Node operators earn STORJ or a USD payment for the stored data and the egress bandwidth. The software runs on a dedicated device, needs an open port, a stable connection and at least a minimum disk size. Customer data is encrypted client-side, so the operator stores only ciphertext. Nodes are scored on uptime and audit success.",
    "title": "Storj Node Operators: Requirements and Payouts | AutoCat",
    "desc": "A Storj storage node stores encrypted fragments of customers' data on a disk. Node operators earn STORJ or a USD payment for the stored data and the egress bandwidth.",
    "keywords": "crypto depin storj storage, depin storage, storj storage node",
    "lede": "A Storj node rents out spare disk space. The customer encrypts the data, and the operator earns for storage and downloads.",
    "short": [
      {
        "b": "Run the node.",
        "t": "A dedicated device with a disk and a port. A Storj node rents out spare disk space."
      },
      {
        "b": "Earn per stored and egress.",
        "t": "Paid for storage and bandwidth."
      },
      {
        "b": "Data is encrypted.",
        "t": "The operator stores only ciphertext."
      }
    ],
    "blocks": [
      {
        "h": "How the node software works",
        "p": [
          "The Storj node operator installs the software on a machine with a disk, forwards the required port and connects to the network. The node stores erasure-coded fragments of customer data. The customer encrypts the data before upload, so the operator cannot read it."
        ],
        "table": {
          "head": [
            "Requirement",
            "Note"
          ],
          "rows": [
            [
              "Disk",
              "A dedicated disk of a minimum size"
            ],
            [
              "Port",
              "A forwarded port or a public IP"
            ],
            [
              "Connection",
              "Stable and enough bandwidth"
            ],
            [
              "Power",
              "A low-power device is best"
            ],
            [
              "Uptime",
              "High; audits check it"
            ],
            [
              "Payout",
              "STORJ or USD, with a held amount"
            ]
          ]
        }
      },
      {
        "h": "How the payout is calculated",
        "p": [
          "The payout depends on the amount stored and the egress bandwidth. A held amount may be reserved for a period to cover repairs. Some operators receive a flat USD payment or STORJ. The payout schedule and the minimum threshold are in the operator terms."
        ]
      },
      {
        "h": "What to check before joining",
        "p": [
          "Check the minimum disk size, the port, the bandwidth cap and the power cost. A node on a residential connection may hit a data cap. The node needs to stay online and pass audits; a failing node loses data and reputation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Storj storage node operate and earn?",
        "a": "A Storj storage node stores encrypted fragments of customers' data on a disk. Node operators earn STORJ or a USD payment for the stored data and the egress bandwidth. The software runs on a dedicated device, needs an open port, a stable connection and at least a minimum disk size. Customer data is encrypted client-side, so the operator stores only ciphertext. Nodes are scored on uptime and audit success."
      },
      {
        "q": "Can I run a Storj node on a laptop?",
        "a": "It can run, but a dedicated low-power device is more reliable. A laptop that sleeps will fail audits."
      },
      {
        "q": "What is a held amount?",
        "a": "A share of the early earnings reserved for a period to cover the cost of repair when a node fails. It is released after the hold period."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-bitcoin-full-node-requirements.html",
        "t": "What hardware and bandwidth do I need for a Bitcoin full node?",
        "d": "For an unpruned Bitcoin Core full node, plan on an SSD with at least 1 TB now and room to grow, since the blockchain is several hundred…"
      },
      {
        "h": "/qa/node-readfile-vs-createreadstream.html",
        "t": "Why does fs.readFileSync run out of memory on a large file?",
        "d": "readFile takes the whole file, a stream does not"
      },
      {
        "h": "/qa/node-fetch-timeout-abortsignal.html",
        "t": "Why does fetch never time out?",
        "d": "fetch has no timeout until you give it one"
      }
    ]
  },
  {
    "slug": "crypto-depin-deploy-physical-node",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Hardware",
    "question": "What hardware and connection do I need to run a DePIN node?",
    "shortQ": "A DePIN node needs the hardware the network specifies: a GPU for compute, a disk for storage, a hotspot for wireless or a sensor for data. It also needs a stable internet connection, enough bandwidth, a reliable power supply and, for some networks, a public IP or a port forward. Check the power cost, the noise and the uptime requirement before buying the hardware.",
    "title": "DePIN Node Hardware and Connection Requirements | AutoCat",
    "desc": "A DePIN node needs the hardware the network specifies: a GPU for compute, a disk for storage, a hotspot for wireless or a sensor for data.",
    "keywords": "crypto depin deploy physical node, depin hardware, hardware connection need",
    "lede": "Each DePIN network has a hardware spec and an uptime requirement. The reward is only as good as the connection and the power behind it.",
    "short": [
      {
        "b": "Hardware spec.",
        "t": "GPU, disk, hotspot or sensor as required. Each DePIN network has a hardware spec and an uptime requirement."
      },
      {
        "b": "Connection.",
        "t": "Stable internet, bandwidth and ports."
      },
      {
        "b": "Uptime and power.",
        "t": "The node must stay online and be powered."
      }
    ],
    "blocks": [
      {
        "h": "The hardware categories",
        "p": [
          "A compute network needs a supported GPU with enough VRAM. A storage node needs a dedicated disk. A wireless network needs a compliant hotspot and antenna. A sensor network needs the approved device and a good location. The network publishes a list of supported hardware."
        ],
        "table": {
          "head": [
            "Network type",
            "Typical hardware"
          ],
          "rows": [
            [
              "Compute",
              "Supported GPU, CPU, RAM and bandwidth"
            ],
            [
              "Storage",
              "Dedicated disk and a stable port"
            ],
            [
              "Wireless",
              "Hotspot and antenna"
            ],
            [
              "Sensor",
              "Approved sensor and location"
            ],
            [
              "Bandwidth",
              "A dedicated device or router"
            ],
            [
              "RPC or validator",
              "Server-grade CPU, RAM, NVMe and bandwidth"
            ]
          ]
        }
      },
      {
        "h": "The connection and environment",
        "p": [
          "The connection should be stable with enough upload and download and a data cap that fits. Some networks need a public IP or a port forward; others use a relay. The device should be in a place with power and ventilation, away from a shared work machine."
        ]
      },
      {
        "h": "The cost check",
        "p": [
          "Add the hardware, power, bandwidth and time. Check the uptime requirement and the penalties. A node that misses audits or goes offline may earn less or lose its stake. Start small before buying several units."
        ]
      }
    ],
    "faq": [
      {
        "q": "What hardware and connection do I need to run a DePIN node?",
        "a": "A DePIN node needs the hardware the network specifies: a GPU for compute, a disk for storage, a hotspot for wireless or a sensor for data. It also needs a stable internet connection, enough bandwidth, a reliable power supply and, for some networks, a public IP or a port forward. Check the power cost, the noise and the uptime requirement before buying the hardware."
      },
      {
        "q": "Can I run several nodes on one connection?",
        "a": "Some networks allow it, others limit it. Check the terms and the bandwidth."
      },
      {
        "q": "Do I need a static IP?",
        "a": "Not always. Some networks require a public IP or a port; others use a relay. Check the network guide."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-bitcoin-full-node-requirements.html",
        "t": "What hardware and bandwidth do I need for a Bitcoin full node?",
        "d": "For an unpruned Bitcoin Core full node, plan on an SSD with at least 1 TB now and room to grow, since the blockchain is several hundred…"
      },
      {
        "h": "/qa/node-readfile-vs-createreadstream.html",
        "t": "Why does fs.readFileSync run out of memory on a large file?",
        "d": "readFile takes the whole file, a stream does not"
      },
      {
        "h": "/qa/run-solana-mcp-deno-zero-install.html",
        "t": "How do I run a Solana MCP server with one Deno URL and no install?",
        "d": "Run a Solana MCP server with one Deno URL"
      }
    ]
  },
  {
    "slug": "crypto-depin-node-uptime-rewards",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Operations",
    "question": "How do uptime and reliability affect DePIN rewards?",
    "shortQ": "Most DePIN networks pay only for the time a node is online, passing proofs or serving traffic. A node with poor uptime earns less, may lose a stake or be removed. The network checks uptime through heartbeats, audits, proofs or the traffic it serves. A reliable power supply, a stable connection and monitoring are part of the business case.",
    "title": "DePIN Uptime and Reliability: Effect on Rewards | AutoCat",
    "desc": "Most DePIN networks pay only for the time a node is online, passing proofs or serving traffic.",
    "keywords": "crypto depin node uptime rewards, depin operations, uptime reliability affect",
    "lede": "A node earns while it is online and useful. Downtime cuts the rewards, and a failed audit can cost part of the stake.",
    "short": [
      {
        "b": "Paid for uptime.",
        "t": "Only online time and valid proofs count. A node earns while it is online and useful."
      },
      {
        "b": "Audits and heartbeats.",
        "t": "The network checks the node regularly."
      },
      {
        "b": "Penalties.",
        "t": "A failed check can reduce the reward or slash."
      }
    ],
    "blocks": [
      {
        "h": "How the network measures uptime",
        "p": [
          "The network sends a periodic heartbeat or challenge. A storage node has to pass audits to show it still stores the data. A wireless hotspot has to answer a beacon. A compute node has to be available for a job. The reward is calculated from the successful periods."
        ],
        "table": {
          "head": [
            "Failure",
            "Effect"
          ],
          "rows": [
            [
              "Short outage",
              "Less reward"
            ],
            [
              "Missed audit",
              "Reward cut or data repair"
            ],
            [
              "Long outage",
              "Probation or removal"
            ],
            [
              "Bad data",
              "Repair cost or slashing"
            ],
            [
              "Port or congestion",
              "Failed proofs and lower score"
            ]
          ]
        }
      },
      {
        "h": "What causes downtime",
        "p": [
          "Downtime comes from a power cut, an internet outage, a reboot, a disk failure, a firmware update or a misconfigured port. A node that fails an audit can lose data or a stake. A network may put a node in a probation or remove it."
        ]
      },
      {
        "h": "How to stay online",
        "p": [
          "Use a UPS or a small battery, a wired connection, remote monitoring and alerts, and a stable device. Keep a backup of the configuration and the wallet. Do not run the node on a machine you shut down every night. Check the network's penalty rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do uptime and reliability affect DePIN rewards?",
        "a": "Most DePIN networks pay only for the time a node is online, passing proofs or serving traffic. A node with poor uptime earns less, may lose a stake or be removed. The network checks uptime through heartbeats, audits, proofs or the traffic it serves. A reliable power supply, a stable connection and monitoring are part of the business case."
      },
      {
        "q": "Is a higher stake worth it?",
        "a": "It can raise the reward share, but it also raises the loss if the node fails. Start with the minimum and measure."
      },
      {
        "q": "Do I need a UPS?",
        "a": "For a node that must stay online, a small UPS protects against short power cuts and reboots."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-trust-wallet-solana-staking.html",
        "t": "How do I stake SOL in Trust Wallet, and when do the rewards and unstaked SOL arrive?",
        "d": "Trust Wallet stakes through its in-app staking list or a staked-SOL token; native staking delegates to a validator and rewards accrue…"
      },
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "How can you tell 40 bundled wallets from real buyers on Solana?",
        "d": "40 bundled wallets vs real buyers"
      },
      {
        "h": "/qa/solana-setauthority-drainer-signature-check.html",
        "t": "How does one SetAuthority signature empty a Solana wallet?",
        "d": "How a SetAuthority signature drains a wallet"
      }
    ]
  },
  {
    "slug": "crypto-depin-energy-consumption",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Energy",
    "question": "What is the energy cost of running a DePIN node?",
    "shortQ": "The energy cost depends on the hardware: a small wireless hotspot uses a few watts, a storage device tens of watts and a GPU server hundreds to over a thousand watts. Multiply the power by the hours and the electricity price to get the monthly cost. Include cooling, a UPS and the hardware depreciation. The reward must exceed the total cost, not only the upfront hardware.",
    "title": "DePIN Node Energy Cost: What to Calculate | AutoCat",
    "desc": "The energy cost depends on the hardware: a small wireless hotspot uses a few watts, a storage device tens of watts and a GPU server hundreds to over a thousand watts.",
    "keywords": "crypto depin energy consumption, depin energy, energy cost running",
    "lede": "A node earns in tokens but pays its electricity bill in cash. The watts matter as much as the hardware price.",
    "short": [
      {
        "b": "Watts times hours.",
        "t": "The monthly energy in kilowatt-hours. A node earns in tokens but pays its electricity bill in cash."
      },
      {
        "b": "Electricity price.",
        "t": "The local rate per kWh."
      },
      {
        "b": "Extra costs.",
        "t": "Cooling, a UPS and depreciation."
      }
    ],
    "blocks": [
      {
        "h": "How to calculate the cost",
        "p": [
          "Electricity cost is the power in kilowatts times the hours run times the price per kilowatt-hour. A device that draws 100 watts runs 720 hours a month, which is 72 kilowatt-hours. At a typical residential rate, multiply to get the monthly cost."
        ],
        "table": {
          "head": [
            "Device",
            "Typical power draw"
          ],
          "rows": [
            [
              "Wireless hotspot",
              "5-15 watts"
            ],
            [
              "Storage device",
              "20-50 watts"
            ],
            [
              "Mini PC or sensor",
              "5-20 watts"
            ],
            [
              "Gaming GPU node",
              "200-450 watts"
            ],
            [
              "Server GPU node",
              "500-1,000+ watts"
            ],
            [
              "Cooling",
              "Adds to the total"
            ]
          ]
        }
      },
      {
        "h": "Typical power ranges",
        "p": [
          "A hotspot may draw 5 to 15 watts. A storage device with a disk may draw 20 to 50 watts. A GPU server can draw 300 to 1,000 watts or more. Cooling and a UPS add a share. Add the hardware depreciation over its useful life."
        ]
      },
      {
        "h": "When the cost exceeds the reward",
        "p": [
          "If the token reward, converted to cash, is below the electricity plus depreciation, the node loses money. A high token price can make the node profitable for a while, but the price can fall. Check the break-even power price before buying."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the energy cost of running a DePIN node?",
        "a": "The energy cost depends on the hardware: a small wireless hotspot uses a few watts, a storage device tens of watts and a GPU server hundreds to over a thousand watts. Multiply the power by the hours and the electricity price to get the monthly cost. Include cooling, a UPS and the hardware depreciation. The reward must exceed the total cost, not only the upfront hardware."
      },
      {
        "q": "Does a node need to run 24 hours?",
        "a": "Most networks reward uptime and audit the node regularly. A node that is offline earns less or fails."
      },
      {
        "q": "Is the electricity cost tax-deductible?",
        "a": "If the node is a business, the power and the hardware may be deductible. Ask an accountant."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-chain-tron-energy-staking-rent.html",
        "t": "How does staking TRX for energy and bandwidth work on TRON?",
        "d": "TRON transaction costs are paid in bandwidth for bytes and energy for smart-contract computation; staking TRX through Stake 2.0 grants…"
      },
      {
        "h": "/qa/node-event-loop-microtask-timer-order.html",
        "t": "Why does my 0 ms timer fire after 25 ms?",
        "d": "Microtasks run before the timer, all of them"
      },
      {
        "h": "/qa/node-readfile-eisdir-no-path.html",
        "t": "Why does fs.readFile on a directory say EISDIR with no path?",
        "d": "readFile on a directory: EISDIR, and no path in the error"
      }
    ]
  },
  {
    "slug": "crypto-depin-solana-rpc-node",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Infrastructure",
    "question": "What does it take to run a Solana RPC node?",
    "shortQ": "A Solana RPC node serves account and transaction queries to wallets and apps. It needs a high-performance server: a fast multi-core CPU, a large amount of RAM, fast NVMe storage and a high-bandwidth connection. It follows the ledger and stores account data. Most public RPC providers run clustered and monitored nodes. A validator is a different role that also votes and needs a stake.",
    "title": "Running a Solana RPC Node: Hardware and Costs | AutoCat",
    "desc": "A Solana RPC node serves account and transaction queries to wallets and apps. It needs a high-performance server: a fast multi-core CPU, a large amount of RAM, fast NVMe storage and a high-bandwidth…",
    "keywords": "crypto depin solana rpc node, depin infrastructure, take solana node",
    "lede": "An RPC node is a fast server that answers Solana queries. It needs serious hardware, and it is not the same as a validator.",
    "short": [
      {
        "b": "Server hardware.",
        "t": "Fast CPU, large RAM, NVMe and bandwidth. An RPC node is a fast server that answers Solana queries."
      },
      {
        "b": "Ledger and accounts.",
        "t": "It follows the chain and serves data."
      },
      {
        "b": "Not a validator.",
        "t": "RPC does not vote or earn block rewards."
      }
    ],
    "blocks": [
      {
        "h": "What an RPC node does",
        "p": [
          "A Solana RPC node connects to the cluster and follows the ledger. Applications query it for account data, balances and transaction simulation. A standard RPC node holds the account state and can serve requests over HTTP, WebSocket and JSON-RPC."
        ],
        "table": {
          "head": [
            "Role",
            "What it does"
          ],
          "rows": [
            [
              "RPC node",
              "Serves queries and simulation"
            ],
            [
              "Validator",
              "Votes on blocks and needs a stake"
            ],
            [
              "Archive node",
              "Keeps full history"
            ],
            [
              "Indexer",
              "Builds a searchable database"
            ],
            [
              "Public RPC",
              "A hosted service"
            ]
          ]
        }
      },
      {
        "h": "The hardware",
        "p": [
          "The requirements are high: a fast multi-core CPU, 256 GB or more of RAM for a full account index, fast NVMe drives and a high-bandwidth connection with a generous data cap. A node also needs monitoring and maintenance for upgrades."
        ]
      },
      {
        "h": "The business case",
        "p": [
          "A public RPC is usually a free or paid service. Running your own is for a high-volume app or a service that resells RPC access. A validator is separate and needs a stake and a vote account. Check the up-to-date hardware and the cost before committing."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does it take to run a Solana RPC node?",
        "a": "A Solana RPC node serves account and transaction queries to wallets and apps. It needs a high-performance server: a fast multi-core CPU, a large amount of RAM, fast NVMe storage and a high-bandwidth connection. It follows the ledger and stores account data. Most public RPC providers run clustered and monitored nodes. A validator is a different role that also votes and needs a stake."
      },
      {
        "q": "Can I earn tokens by running an RPC node?",
        "a": "Solana itself does not pay an RPC node for queries. A business can charge users for a paid RPC service or a DePIN network can reward nodes for serving data."
      },
      {
        "q": "Is an RPC node the same as a validator?",
        "a": "No. A validator votes on the chain and needs stake. An RPC node only serves the data."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-ethereum-rpc-node-vs-validator.html",
        "t": "Should I run a separate RPC node instead of exposing my validator?",
        "d": "Yes. Run your validator's execution and consensus clients on a dedicated host with RPC and API ports bound to localhost or a private…"
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "What does “Node is behind” or a stale slot from a Solana RPC mean?",
        "d": "The RPC endpoint you reached is lagging behind the cluster and its answers describe an older chain state"
      },
      {
        "h": "/qa/crypto-soldev-gethealth-getversion-node-check.html",
        "t": "What does a healthy Solana RPC answer to getHealth and getVersion?",
        "d": "getHealth returns the string \"ok\" when the node considers itself healthy, and a JSON-RPC error when it is behind or cannot serve…"
      }
    ]
  },
  {
    "slug": "crypto-depin-grass-bandwidth-mining",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Bandwidth",
    "question": "How does Grass bandwidth sharing work?",
    "shortQ": "Grass is a DePIN network that uses a browser extension or a node to route web scraping traffic through participants' unused residential bandwidth. Participants earn points or tokens for the data they relay. The traffic comes from data partners, not from the user. The risks include the ISP's terms, the IP address reputation and the security of the device that runs the client. Read the terms and use a separate device or network if concerned.",
    "title": "Grass: Sharing Unused Bandwidth for Rewards | AutoCat",
    "desc": "Grass is a DePIN network that uses a browser extension or a node to route web scraping traffic through participants' unused residential bandwidth.",
    "keywords": "crypto depin grass bandwidth mining, depin bandwidth, grass bandwidth sharing",
    "lede": "Grass routes web requests through your connection and rewards you. The traffic is not yours, but it uses your IP address.",
    "short": [
      {
        "b": "Install the client.",
        "t": "A browser extension or a node. Grass routes web requests through your connection and rewards you."
      },
      {
        "b": "Relay web requests.",
        "t": "Data partners use your bandwidth."
      },
      {
        "b": "Earn points or tokens.",
        "t": "Paid for the data relayed."
      }
    ],
    "blocks": [
      {
        "h": "How the network works",
        "p": [
          "A participant installs the Grass extension or node and connects a wallet. The network uses the participant's connection to fetch public web pages for data partners. The participant earns points that convert to tokens. The client may run on a desktop or a dedicated device."
        ],
        "table": {
          "head": [
            "Risk",
            "Consideration"
          ],
          "rows": [
            [
              "ISP terms",
              "Reselling bandwidth may be prohibited"
            ],
            [
              "IP reputation",
              "Your IP could be blocked"
            ],
            [
              "Privacy",
              "Use a separate device and profile"
            ],
            [
              "Client security",
              "Only install the official client"
            ],
            [
              "Reward value",
              "Points may convert at a variable rate"
            ]
          ]
        }
      },
      {
        "h": "What the risks are",
        "p": [
          "The traffic uses your IP address. If a partner scrapes a site aggressively, your IP could be blocked or flagged. Your ISP's terms may prohibit reselling bandwidth or running a server. The extension can see the pages that pass through it, so use a trusted device and a separate browser profile."
        ]
      },
      {
        "h": "How to participate more safely",
        "p": [
          "Read the terms, the data policy and the privacy policy. Use a dedicated device or a separate network, avoid running it on a work machine and check your ISP's rules. A VPN may not be allowed. Treat the earnings as small and the risk as your connection's reputation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Grass bandwidth sharing work?",
        "a": "Grass is a DePIN network that uses a browser extension or a node to route web scraping traffic through participants' unused residential bandwidth. Participants earn points or tokens for the data they relay. The traffic comes from data partners, not from the user. The risks include the ISP's terms, the IP address reputation and the security of the device that runs the client. Read the terms and use a separate device or network if concerned."
      },
      {
        "q": "Can Grass see my browsing?",
        "a": "The extension is designed to route partner traffic, not to read your personal browsing. A browser extension has broad permissions, so use a separate profile and read the policy."
      },
      {
        "q": "Is it legal to share my bandwidth?",
        "a": "It depends on your ISP contract and the local law. Check the terms before participating."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tron-trc20-bandwidth-insufficient.html",
        "t": "Why does my TRC-20 transfer fail with insufficient bandwidth?",
        "d": "Tron gives every account 600 free bandwidth a day; a TRC-20 transfer needs about 345 bytes and burns TRX when the free allowance is gone"
      },
      {
        "h": "/qa/crypto-scam-cloud-mining-daily-returns.html",
        "t": "Is a cloud mining contract that promises daily returns a scam?",
        "d": "Most offers advertising guaranteed daily cloud-mining income are scams or loss-making schemes: real mining revenue varies with hash price…"
      },
      {
        "h": "/qa/crypto-mining-bitcoin-difficulty-adjustment-2016.html",
        "t": "How does Bitcoin's difficulty adjustment every 2016 blocks work?",
        "d": "Bitcoin targets a 10-minute average block time. Every 2016 blocks, called a difficulty epoch, nodes compute the actual time that took and…"
      }
    ]
  },
  {
    "slug": "crypto-depin-bandwidth-sharing-safe",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Bandwidth",
    "question": "Is it safe to share my internet bandwidth for tokens?",
    "shortQ": "Sharing bandwidth can be safe if the traffic belongs to a reputable network and you understand the risks. Your IP address is used by other people's requests, which can affect your reputation or breach your ISP's terms. Use a dedicated device and a separate network, avoid a work connection, read the privacy policy and start small. A network with unclear traffic sources is a risk.",
    "title": "Is Bandwidth Sharing Safe? Risks and Rules | AutoCat",
    "desc": "Sharing bandwidth can be safe if the traffic belongs to a reputable network and you understand the risks.",
    "keywords": "crypto depin bandwidth sharing safe, depin bandwidth, safe share internet",
    "lede": "You are lending your IP address to traffic you did not make. The network's reputation and your ISP's rules decide the risk.",
    "short": [
      {
        "b": "IP reputation.",
        "t": "Other people's requests use your address. You are lending your IP address to traffic you did not make."
      },
      {
        "b": "ISP terms.",
        "t": "Reselling or server use may be banned."
      },
      {
        "b": "Client access.",
        "t": "The app can see network traffic."
      }
    ],
    "blocks": [
      {
        "h": "What the traffic can do",
        "p": [
          "A bandwidth network routes web requests through your connection. The requests could be legitimate scraping, but they could also hit a site that blocks the IP or trigger an abuse complaint. Your ISP may see a pattern of traffic that looks like a server."
        ],
        "table": {
          "head": [
            "Concern",
            "Mitigation"
          ],
          "rows": [
            [
              "Abuse complaint",
              "Read the policy; limit the bandwidth"
            ],
            [
              "ISP ban",
              "Check the terms; use a separate line"
            ],
            [
              "Privacy",
              "A separate device and profile"
            ],
            [
              "Malware",
              "Official client only"
            ],
            [
              "Blocked IP",
              "Monitor and stop if it happens"
            ]
          ]
        }
      },
      {
        "h": "The practical protections",
        "p": [
          "Use a dedicated device or a separate network, not the machine where you work or bank. Use the official client, read the privacy policy and limit the bandwidth. Check the ISP's terms on resale and servers. Monitor the connection for complaints."
        ]
      },
      {
        "h": "What to avoid",
        "p": [
          "Avoid a network that does not explain where the traffic comes from, an unknown client from a DM and a device with access to your main accounts. Treat the reward as small and the risk as the reputation of your connection."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is it safe to share my internet bandwidth for tokens?",
        "a": "Sharing bandwidth can be safe if the traffic belongs to a reputable network and you understand the risks. Your IP address is used by other people's requests, which can affect your reputation or breach your ISP's terms. Use a dedicated device and a separate network, avoid a work connection, read the privacy policy and start small. A network with unclear traffic sources is a risk."
      },
      {
        "q": "Can I get banned by my ISP for sharing bandwidth?",
        "a": "If the contract prohibits resale or server use, yes. Read the contract before installing."
      },
      {
        "q": "Will it slow my internet?",
        "a": "It uses your upload and download. A cap in the client limits the impact on your own use."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-safe-multisig-threshold-not-met.html",
        "t": "Why can't a Safe multisig transaction execute — what does “threshold not met” mean?",
        "d": "A Safe executes only with at least the threshold number of valid owner signatures over the exact transaction; fewer, duplicate or…"
      },
      {
        "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html",
        "t": "Why is my Safe (Gnosis Safe) transaction stuck because of a nonce out of order?",
        "d": "A Safe executes its transactions strictly in nonce order; a transaction with nonce N waits until every lower nonce has executed, and a…"
      },
      {
        "h": "/qa/crypto-erc4626-vault-share-price-donation-attack.html",
        "t": "Why does an ERC-4626 vault share price jump after a donation, and how does the inflation attack work?",
        "d": "ERC-4626 vaults price shares as assets divided by supply, so if the vault values its assets by its token balance, an attacker can deposit…"
      }
    ]
  },
  {
    "slug": "crypto-depin-weather-sensor",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Sensors",
    "question": "How do weather sensor DePIN networks pay station owners?",
    "shortQ": "A weather DePIN network pays station owners for accurate, real-time weather data from a certified sensor. The station measures temperature, humidity, wind, rain and pressure, uploads the data and is rewarded based on the quality and the coverage of its location. A poorly placed station with bad data earns less. The network sells the data to forecasters or other customers.",
    "title": "Weather Sensor DePIN: How Stations Earn | AutoCat",
    "desc": "A weather DePIN network pays station owners for accurate, real-time weather data from a certified sensor.",
    "keywords": "crypto depin weather sensor, depin sensors, weather sensor depin",
    "lede": "A weather station earns for accurate data from a real location. Placement and sensor quality decide the reward.",
    "short": [
      {
        "b": "Certified sensor.",
        "t": "The hardware measures weather data. A weather station earns for accurate data from a real location."
      },
      {
        "b": "Quality and location.",
        "t": "Accurate data in a needed area pays more."
      },
      {
        "b": "Data customers.",
        "t": "The network sells the data."
      }
    ],
    "blocks": [
      {
        "h": "How the data is collected",
        "p": [
          "A weather station measures conditions and sends the data to the network through an app or a gateway. The network checks the readings for plausibility and compares them with nearby stations. The station's location and data quality determine its reward."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect"
          ],
          "rows": [
            [
              "Data accuracy",
              "Higher reward"
            ],
            [
              "Location",
              "Data gaps pay more"
            ],
            [
              "Siting",
              "Avoid heat and obstacles"
            ],
            [
              "Uptime",
              "Missing data lowers the score"
            ],
            [
              "Network demand",
              "Paying customers support the token"
            ]
          ]
        }
      },
      {
        "h": "How the reward is set",
        "p": [
          "The reward is based on the network's emission and the quality of the data. A station in a data gap with a good siting and a working sensor earns more. The network may use a token or a points system."
        ]
      },
      {
        "h": "What an owner should check",
        "p": [
          "Check the approved hardware, the installation rules, the coverage map and the reward schedule. Place the sensor away from heat and walls. Add the station cost and the maintenance. The income is small and depends on the token price."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do weather sensor DePIN networks pay station owners?",
        "a": "A weather DePIN network pays station owners for accurate, real-time weather data from a certified sensor. The station measures temperature, humidity, wind, rain and pressure, uploads the data and is rewarded based on the quality and the coverage of its location. A poorly placed station with bad data earns less. The network sells the data to forecasters or other customers."
      },
      {
        "q": "Can I use a cheap weather sensor?",
        "a": "The network usually requires an approved model with calibrated sensors. A cheap sensor may not be accepted or may earn less."
      },
      {
        "q": "Do I need to maintain the station?",
        "a": "Yes. Clean the rain gauge, check the battery and the calibration. A dead station earns nothing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      },
      {
        "h": "/qa/crypto-erc4337-aa21-didnt-pay-prefund.html",
        "t": "Why does an ERC-4337 smart-account transaction fail with AA21 'didn't pay prefund'?",
        "d": "AA21 means the EntryPoint asked the smart account to pay the maximum gas cost up front and the account could not cover it; fund the smart…"
      },
      {
        "h": "/qa/solana-solana-pay-qr-expired-message.html",
        "t": "Why does my Solana Pay QR code say 'transaction expired' or fail to scan?",
        "d": "A Solana Pay QR is a URL, not a signed transaction: the wallet builds a fresh transaction when it scans, so 'expired' usually means the…"
      }
    ]
  },
  {
    "slug": "crypto-depin-air-quality-sensor",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Sensors",
    "question": "How do air-quality sensor DePIN networks work?",
    "shortQ": "An air-quality DePIN network uses low-cost sensors to measure particulates and gases at many locations and rewards the owners for valid readings. The data is aggregated into a map for users, researchers or cities. The quality of a low-cost sensor depends on calibration and placement. A sensor near a kitchen or an exhaust pipe produces misleading data and can be filtered out.",
    "title": "Air Quality Sensor DePIN Networks Explained | AutoCat",
    "desc": "An air-quality DePIN network uses low-cost sensors to measure particulates and gases at many locations and rewards the owners for valid readings.",
    "keywords": "crypto depin air quality sensor, depin sensors, quality sensor depin",
    "lede": "Air-quality networks pay for many local readings. A well-placed, calibrated sensor earns more than one in a bad spot.",
    "short": [
      {
        "b": "Low-cost sensors.",
        "t": "Many units measure particulates and gases. Air-quality networks pay for many local readings."
      },
      {
        "b": "Data aggregation.",
        "t": "A map or an API for users."
      },
      {
        "b": "Quality checks.",
        "t": "Calibration and placement matter."
      }
    ],
    "blocks": [
      {
        "h": "How the network collects data",
        "p": [
          "The sensor measures particulates, temperature, humidity and sometimes gases. It sends the readings to the network, which plots them on a map and may sell the data to researchers or city programs. The owner earns tokens for the valid data."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect"
          ],
          "rows": [
            [
              "Calibration",
              "Accurate data is accepted"
            ],
            [
              "Placement",
              "Breathing height and away from sources"
            ],
            [
              "Coverage",
              "Data gaps pay more"
            ],
            [
              "Uptime",
              "Continuous data is required"
            ],
            [
              "Maintenance",
              "Filter and sensor replacement"
            ]
          ]
        }
      },
      {
        "h": "How quality is judged",
        "p": [
          "The network compares a sensor with nearby sensors and reference stations. A sensor that is wildly different or placed in a bad location is filtered. Calibration and a stable power connection are important."
        ]
      },
      {
        "h": "What an owner should know",
        "p": [
          "Check the approved hardware, the calibration service, the coverage map and the reward. Place the sensor at breathing height, away from direct smoke. The income is small; the value is the data."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do air-quality sensor DePIN networks work?",
        "a": "An air-quality DePIN network uses low-cost sensors to measure particulates and gases at many locations and rewards the owners for valid readings. The data is aggregated into a map for users, researchers or cities. The quality of a low-cost sensor depends on calibration and placement. A sensor near a kitchen or an exhaust pipe produces misleading data and can be filtered out."
      },
      {
        "q": "Is a low-cost air sensor accurate?",
        "a": "It needs calibration and a good placement. It is not a reference-grade monitor, but a network of many sensors can still be useful."
      },
      {
        "q": "Who buys the data?",
        "a": "Researchers, cities, apps and individuals. The revenue supports the network's token."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-keystone-airgapped-qr-signing.html",
        "t": "How does a Keystone air-gapped wallet sign transactions with QR codes?",
        "d": "A Keystone hardware wallet has no USB, Wi-Fi or Bluetooth: the companion app on your phone builds a transaction and shows it as an…"
      },
      {
        "h": "/qa/crypto-hw-coldcard-airgapped-psbt-microsd.html",
        "t": "How does a Coldcard sign Bitcoin transactions air-gapped with a microSD card?",
        "d": "A Coldcard is a Bitcoin-only hardware wallet that works fully offline: a watch-only wallet on your computer (Sparrow, Electrum and others)…"
      },
      {
        "h": "/qa/crypto-sec-cold-storage-offline-wallet.html",
        "t": "What is cold storage, and how do I set up an offline crypto wallet?",
        "d": "Cold storage means keys that are generated and kept offline: a hardware wallet or an air-gapped device holds the private keys, you write…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-hardware-warranty",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Hardware",
    "question": "Does a DePIN device come with a warranty?",
    "shortQ": "A DePIN device's warranty depends on the manufacturer and the seller, not on the network. The network may set hardware requirements but it usually does not guarantee the device. Before buying, check the warranty period, the return policy and the seller's reputation. A third-party device that claims to be compatible may not be supported or may earn less. A purchase from an unknown seller in a chat is often a scam.",
    "title": "DePIN Hardware Warranty and Buyer Protection | AutoCat",
    "desc": "A DePIN device's warranty depends on the manufacturer and the seller, not on the network. The network may set hardware requirements but it usually does not guarantee the device.",
    "keywords": "crypto depin depin hardware warranty, depin hardware, depin device come",
    "lede": "The network does not warrant your hardware. The manufacturer and the seller do, so buy from a known source.",
    "short": [
      {
        "b": "Check the manufacturer.",
        "t": "Warranty period and support. The network does not warrant your hardware."
      },
      {
        "b": "Check the seller.",
        "t": "Authorised or known retailer."
      },
      {
        "b": "Check the return policy.",
        "t": "A refund path before you buy."
      }
    ],
    "blocks": [
      {
        "h": "Why the network is not the warrantor",
        "p": [
          "A DePIN network publishes the hardware requirements and may certify a model, but the sale and the warranty are between the buyer and the manufacturer or the seller. The network can change the requirements or the reward rules."
        ],
        "table": {
          "head": [
            "Item",
            "Responsible party"
          ],
          "rows": [
            [
              "Device warranty",
              "Manufacturer or seller"
            ],
            [
              "Compatibility",
              "The network's hardware list"
            ],
            [
              "Reward rules",
              "The network's governance"
            ],
            [
              "Return and refund",
              "The seller's policy"
            ],
            [
              "Support",
              "Manufacturer or community"
            ]
          ]
        }
      },
      {
        "h": "The risks of third-party devices",
        "p": [
          "A third-party device may claim compatibility, use a different radio or sensor or have a cloned identity. The network may reject it or reduce its reward. A used device may have a registered identity that the seller still controls."
        ]
      },
      {
        "h": "What to check before buying",
        "p": [
          "Buy from an authorised seller, check the warranty and the return window, keep the invoice, and check that the device is not already registered. Do not send crypto to an unknown seller in a DM. Test the device during the return period."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does a DePIN device come with a warranty?",
        "a": "A DePIN device's warranty depends on the manufacturer and the seller, not on the network. The network may set hardware requirements but it usually does not guarantee the device. Before buying, check the warranty period, the return policy and the seller's reputation. A third-party device that claims to be compatible may not be supported or may earn less. A purchase from an unknown seller in a chat is often a scam."
      },
      {
        "q": "Can a network stop supporting my device?",
        "a": "Yes. A network can change its requirements or retire a generation. Check the governance and the roadmap."
      },
      {
        "q": "What if a used device is still registered?",
        "a": "The previous owner may control the identity. Check the reset and the transfer process with the network."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html",
        "t": "How do I spot a fake or tampered hardware wallet seed before the first withdrawal?",
        "d": "A genuine hardware wallet generates its seed on the device and never ships with a pre-written recovery phrase; a box with a scratch-off…"
      },
      {
        "h": "/qa/crypto-sec-malicious-usb-device-crypto.html",
        "t": "Someone gave me a USB drive or a hardware wallet — could it steal my crypto?",
        "d": "Yes: a USB device can act as a keyboard and type commands into your computer (BadUSB), install malware or pretend to be a wallet — 'free'…"
      },
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "How do I check that a Ledger hardware wallet is genuine before using it?",
        "d": "Buy it from Ledger's official store or an authorised reseller, install Ledger Live from ledger.com, connect the device and run the genuine…"
      }
    ]
  },
  {
    "slug": "crypto-depin-hotspot-earnings-tax",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Tax",
    "question": "How are DePIN node rewards taxed?",
    "shortQ": "Tax on DePIN rewards depends on the country. In many places the tokens are income at the value on the date received, with the electricity and hardware costs potentially deductible if it is a business. A later sale is a capital gain or loss. Keep the date, the amount and the value of every reward and the receipts for the hardware and power. Ask a local accountant.",
    "title": "Tax on DePIN Node Rewards: What to Record | AutoCat",
    "desc": "Tax on DePIN rewards depends on the country. In many places the tokens are income at the value on the date received, with the electricity and hardware costs potentially deductible if it is a business.",
    "keywords": "crypto depin hotspot earnings tax, depin tax, depin node rewards",
    "lede": "Rewards are usually income when you get them. Selling them later can be a capital gain or loss, so keep the value at receipt.",
    "short": [
      {
        "b": "Income at receipt.",
        "t": "Value the tokens when received. Rewards are usually income when you get them."
      },
      {
        "b": "Deductible costs.",
        "t": "Hardware, power and fees if a business."
      },
      {
        "b": "Capital gain.",
        "t": "The difference between the cost and the sale."
      }
    ],
    "blocks": [
      {
        "h": "How the tax works",
        "p": [
          "If the tokens are a reward for a service, many tax authorities treat them as ordinary income at the fair market value when received. That value becomes the cost basis for a later sale. If the token price rises and you sell, the difference is a capital gain; if it falls, a loss."
        ],
        "table": {
          "head": [
            "Event",
            "Tax treatment (typical)"
          ],
          "rows": [
            [
              "Reward received",
              "Ordinary income at the value"
            ],
            [
              "Hardware purchase",
              "Cost or depreciable asset"
            ],
            [
              "Electricity",
              "Deductible if a business"
            ],
            [
              "Token sale",
              "Capital gain or loss"
            ],
            [
              "Staking or lockup",
              "May affect when the income is counted"
            ]
          ]
        }
      },
      {
        "h": "What records to keep",
        "p": [
          "Keep a record of the date, the number of tokens, the value in your local currency and the transaction hash. Keep the receipts for the hardware, the electricity, the internet and the fees. Some countries allow depreciation of the hardware."
        ]
      },
      {
        "h": "A hobby or a business?",
        "p": [
          "A small hobby may have different rules from a business. If you run multiple nodes and intend to profit, the activity may be a business and the costs may be deductible. Ask a local accountant, because the rules vary."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are DePIN node rewards taxed?",
        "a": "Tax on DePIN rewards depends on the country. In many places the tokens are income at the value on the date received, with the electricity and hardware costs potentially deductible if it is a business. A later sale is a capital gain or loss. Keep the date, the amount and the value of every reward and the receipts for the hardware and power. Ask a local accountant."
      },
      {
        "q": "Is the reward taxed when I claim it or when I receive it?",
        "a": "Usually when it is received or earned, depending on the network and the country. Check the timing rule."
      },
      {
        "q": "What if the token price crashes after I get it?",
        "a": "The income may be based on the value at receipt, with a capital loss on the later sale. Keep the records."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-lp-rewards-tax.html",
        "t": "How are LP trading fees taxed?",
        "d": "Trading fees earned by liquidity providers are generally ordinary income when earned, accrued or claimed, valued at fair market value at…"
      },
      {
        "h": "/qa/crypto-tax-uk-staking-rewards-income.html",
        "t": "Are UK staking rewards taxed as income or capital gains?",
        "d": "HMRC treats staking rewards as income, usually miscellaneous income, when the rewards are received and become available, valued at market…"
      },
      {
        "h": "/qa/crypto-airdrop-tax-how-taxed.html",
        "t": "How are crypto airdrops taxed?",
        "d": "It depends on your country, but the common pattern is two steps: the airdrop tokens are treated as ordinary income at their fair market…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-token-inflation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Tokenomics",
    "question": "How does token inflation affect DePIN node operators?",
    "shortQ": "A DePIN network pays operators with new tokens, so its supply grows each year. If demand for the service grows faster than the emissions, the token price can hold; if not, the price falls and the operators earn less in dollar terms. Operators should look at the emission schedule, the real revenue and the token's buyback or burn. A high yield paid in new tokens is a subsidy.",
    "title": "DePIN Token Inflation and Node Operator Returns | AutoCat",
    "desc": "A DePIN network pays operators with new tokens, so its supply grows each year. If demand for the service grows faster than the emissions, the token price can hold; if not, the price falls and the…",
    "keywords": "crypto depin depin token inflation, depin tokenomics, token inflation affect",
    "lede": "DePIN rewards are often new tokens. If the network issues more than users buy, the price falls and the reward is worth less.",
    "short": [
      {
        "b": "Emissions pay operators.",
        "t": "New tokens are issued each period. DePIN rewards are often new tokens."
      },
      {
        "b": "Demand must keep up.",
        "t": "Service revenue buys the token."
      },
      {
        "b": "A high yield can dilute.",
        "t": "The price may fall."
      }
    ],
    "blocks": [
      {
        "h": "How the emissions work",
        "p": [
          "A DePIN network issues tokens to reward operators for coverage, data or compute. The emission schedule sets the amount per period and may decay over time. The token's supply grows while the demand comes from customers who buy the token to pay for the service."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect on the token"
          ],
          "rows": [
            [
              "Emissions",
              "Inflation and selling pressure"
            ],
            [
              "Service revenue",
              "Real demand for the token"
            ],
            [
              "Burn or buyback",
              "Reduces the supply"
            ],
            [
              "Staking lockup",
              "Locks tokens and reduces float"
            ],
            [
              "Unlock of team tokens",
              "Adds selling pressure"
            ]
          ]
        }
      },
      {
        "h": "What supports the token",
        "p": [
          "A token can be supported by real service fees, a burn of the payment token, a staking requirement or a buyback. A network with few paying customers relies on new buyers, which is not sustainable."
        ]
      },
      {
        "h": "What an operator should check",
        "p": [
          "Check the emission schedule, the annual inflation, the service revenue and the token utility. Calculate the reward in dollar terms at a lower token price. A high APR in tokens can be a trap if the emission dilutes the price."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does token inflation affect DePIN node operators?",
        "a": "A DePIN network pays operators with new tokens, so its supply grows each year. If demand for the service grows faster than the emissions, the token price can hold; if not, the price falls and the operators earn less in dollar terms. Operators should look at the emission schedule, the real revenue and the token's buyback or burn. A high yield paid in new tokens is a subsidy."
      },
      {
        "q": "Is a high node yield always good?",
        "a": "No. It may be paid in an inflationary token. Check the dollar value and the emission schedule."
      },
      {
        "q": "What happens when the emissions end?",
        "a": "The operators rely on the service fees. A network without enough revenue may see nodes leave."
      }
    ],
    "links": [
      {
        "h": "/qa/node-json-parse-prototype-pollution-proto.html",
        "t": "Does JSON.parse() keep a __proto__ key, or does it pollute the prototype?",
        "d": "A __proto__ key: data in JSON.parse, pollution in the copy"
      },
      {
        "h": "/qa/node-buffer-alloc-vs-allocunsafe.html",
        "t": "What is the difference between Buffer.alloc and Buffer.allocUnsafe?",
        "d": "alloc zero-fills; allocUnsafe slices a shared 8 KB pool"
      },
      {
        "h": "/qa/node-path-join-vs-resolve.html",
        "t": "Why does path.join('/a', '/b') give '/a/b' when path.resolve gives '/b'?",
        "d": "join appends every segment; resolve restarts at the last absolute one"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-equipment-payback",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Economics",
    "question": "How do I calculate the payback for DePIN hardware?",
    "shortQ": "The payback period is the hardware and setup cost divided by the monthly net income. The net income is the token reward converted to cash minus the electricity, internet and maintenance costs. Use a conservative token price and include the uptime and the competition. A payback period longer than the useful life of the hardware is a loss. A simple spreadsheet with a low and a high token price case is the best way to decide.",
    "title": "DePIN Hardware Payback Period Calculation | AutoCat",
    "desc": "The payback period is the hardware and setup cost divided by the monthly net income. The net income is the token reward converted to cash minus the electricity, internet and maintenance costs.",
    "keywords": "crypto depin depin equipment payback, depin economics, calculate payback depin",
    "lede": "Payback is hardware cost divided by monthly net income. Use a low token price, not today's high, and count every cost.",
    "short": [
      {
        "b": "Upfront cost.",
        "t": "Hardware, shipping and setup. Payback is hardware cost divided by monthly net income."
      },
      {
        "b": "Monthly net.",
        "t": "Reward minus power and internet."
      },
      {
        "b": "Conservative price.",
        "t": "Use a lower token price."
      }
    ],
    "blocks": [
      {
        "h": "The formula",
        "p": [
          "The payback period in months equals the upfront cost divided by the monthly net income. If a device costs 500 dollars and nets 25 dollars a month, the payback is 20 months. The net income is the reward in tokens times the token price minus the electricity and internet costs."
        ],
        "table": {
          "head": [
            "Example item",
            "Amount"
          ],
          "rows": [
            [
              "Hardware and shipping",
              "Upfront cost"
            ],
            [
              "Power",
              "Monthly kWh times the rate"
            ],
            [
              "Internet",
              "Monthly data plan"
            ],
            [
              "Reward",
              "Tokens per month"
            ],
            [
              "Token price",
              "Conservative case"
            ],
            [
              "Payback",
              "Upfront divided by net monthly"
            ]
          ]
        }
      },
      {
        "h": "The costs people forget",
        "p": [
          "People forget the power, the data plan, the shipping, the import tax, the maintenance and the time. Add a share for the hardware replacement. A node that is offline part of the time earns less. The reward per device can fall as more operators join."
        ]
      },
      {
        "h": "How to stress test it",
        "p": [
          "Stress test with a token price 50 or 70 percent lower and a reward rate lower than today's. If the payback is still within the hardware's useful life, the risk is lower. If not, the project depends on the token price rising."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate the payback for DePIN hardware?",
        "a": "The payback period is the hardware and setup cost divided by the monthly net income. The net income is the token reward converted to cash minus the electricity, internet and maintenance costs. Use a conservative token price and include the uptime and the competition. A payback period longer than the useful life of the hardware is a loss. A simple spreadsheet with a low and a high token price case is the best way to decide."
      },
      {
        "q": "What is a good payback period?",
        "a": "It depends on the hardware life. A shorter payback than the device's useful life with a conservative price is safer."
      },
      {
        "q": "Should I count the token price today?",
        "a": "Use a range. Today's price can collapse when the emissions grow. Run a low case."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hardware-wallet-contract-data-disabled.html",
        "t": "Why does my hardware wallet say contract data or blind signing is disabled?",
        "d": "The Ethereum app keeps clear-signing and blind-signing switches off until you enable them on the device"
      },
      {
        "h": "/qa/solana-phantom-hardware-ledger-usb-hid.html",
        "t": "Why won't Phantom detect my Ledger over USB (HID) on Chrome or Firefox?",
        "d": "Phantom talks to a Ledger through the browser's WebHID API, so it needs a Chromium browser, the Solana app open on the device and…"
      },
      {
        "h": "/qa/crypto-hw-lost-hardware-wallet-seed-recovery.html",
        "t": "I lost my hardware wallet — how do I get my crypto back?",
        "d": "The device is not the wallet; the recovery seed phrase is: buy a genuine new hardware wallet from the official vendor, choose restore from…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-roi",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Economics",
    "question": "What should I include in a DePIN ROI calculation?",
    "shortQ": "A DePIN ROI should include the upfront hardware, the electricity and internet, the maintenance, the depreciation, the taxes and the time. On the return side, use the token reward at a conservative price, the vesting or lockup and the liquidity of the token. A high advertised APR in a new token is not the same as a cash return. Compare the result with a simple alternative such as holding the money.",
    "title": "DePIN ROI: Costs, Risks and Realistic Returns | AutoCat",
    "desc": "A DePIN ROI should include the upfront hardware, the electricity and internet, the maintenance, the depreciation, the taxes and the time.",
    "keywords": "crypto depin depin roi, depin economics, include depin calculation",
    "lede": "A real ROI adds the costs people ignore and discounts the token price. An APR in a volatile token is not a cash yield.",
    "short": [
      {
        "b": "All costs.",
        "t": "Hardware, power, internet, tax and time. A real ROI adds the costs people ignore and discounts the token price."
      },
      {
        "b": "Conservative price.",
        "t": "A lower token price case."
      },
      {
        "b": "Lockup and liquidity.",
        "t": "When you can actually sell."
      }
    ],
    "blocks": [
      {
        "h": "The cost side",
        "p": [
          "The cost includes the hardware, the shipping, the import duty, the electricity, the internet, the maintenance, the hardware replacement and the tax. Add a value for your time if the node needs attention. Depreciate the hardware over its useful life."
        ],
        "table": {
          "head": [
            "Category",
            "Items"
          ],
          "rows": [
            [
              "Upfront",
              "Hardware, shipping, duty, setup"
            ],
            [
              "Recurring",
              "Power, internet, maintenance"
            ],
            [
              "One-off",
              "Repairs and replacement"
            ],
            [
              "Return",
              "Token rewards at a conservative price"
            ],
            [
              "Liquidity",
              "Lockup, vesting and market depth"
            ],
            [
              "Tax",
              "Income and capital gains"
            ]
          ]
        }
      },
      {
        "h": "The return side",
        "p": [
          "The return is the token reward, converted to cash at a realistic price. Check the emission schedule, the vesting, the lockup and the exchange liquidity. Some tokens have a high price but a thin market, so a large sale moves the price down."
        ]
      },
      {
        "h": "The comparison",
        "p": [
          "Compare the ROI with a simple alternative, such as a savings account or holding a major asset. A DePIN node can be a useful income, but a return that depends on the token price doubling is a speculation, not a yield."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should I include in a DePIN ROI calculation?",
        "a": "A DePIN ROI should include the upfront hardware, the electricity and internet, the maintenance, the depreciation, the taxes and the time. On the return side, use the token reward at a conservative price, the vesting or lockup and the liquidity of the token. A high advertised APR in a new token is not the same as a cash return. Compare the result with a simple alternative such as holding the money."
      },
      {
        "q": "Why is the advertised APR so high?",
        "a": "It is often paid in a new token with an uncertain price. The dollar return can be much lower."
      },
      {
        "q": "Should I borrow to buy DePIN hardware?",
        "a": "Borrowing adds a fixed cost against a variable reward. It increases the risk of a loss if the token price falls."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-pool-apr-fees-calculation.html",
        "t": "How is a Raydium pool's APR calculated, and why is my LP earning much less?",
        "d": "Pool APR is the 24-hour trading fees times the fee rate, annualised and divided by the pool's TVL (plus any reward token emissions) — it…"
      },
      {
        "h": "/qa/solana-wallet-pnl-cost-basis-calculation.html",
        "t": "How do I calculate my Solana wallet's real profit and loss, and where do trackers get it wrong?",
        "d": "Real PnL is what you put in minus what you took out, valued in a stable unit: track every SOL deposit and withdrawal, convert each trade…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-fee-apr-calculation.html",
        "t": "How is an Orca Whirlpool's APR calculated, and why does it drop out of range?",
        "d": "An Orca Whirlpool APR is the fees your share of the active liquidity would earn over a year at the pool's recent volume and fee tier — it…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-proof-of-physical-work",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Verification",
    "question": "What is proof of physical work in DePIN?",
    "shortQ": "Proof of physical work is a way for a DePIN network to verify that a real device did real work at a real location. It can be a coverage witness, a sensor reading checked against neighbors, a GPS track, a hardware signature or a cryptographic attestation. The proof prevents a fake device from claiming rewards. The quality of the proof decides whether the network pays for real infrastructure or for a simulation.",
    "title": "Proof of Physical Work: Verifying Real-World DePIN | AutoCat",
    "desc": "Proof of physical work is a way for a DePIN network to verify that a real device did real work at a real location.",
    "keywords": "crypto depin depin proof of physical work, depin verification, proof physical work",
    "lede": "Proof of physical work is evidence that a real device did something physical. It is how the network tells a real node from a fake one.",
    "short": [
      {
        "b": "Real device.",
        "t": "A hardware root key or a secure element. Proof of physical work is evidence that a real device did something physical."
      },
      {
        "b": "Real location.",
        "t": "GPS, witness or a location proof."
      },
      {
        "b": "Real work.",
        "t": "Data, coverage or compute that can be checked."
      }
    ],
    "blocks": [
      {
        "h": "The proof types",
        "p": [
          "A network can verify a device through a hardware secure element that signs its data, a witness from nearby devices, a random challenge or an independent check. A sensor network compares the readings with neighbors; a wireless network uses beacons; a mapping network checks the imagery against the road."
        ],
        "table": {
          "head": [
            "Proof type",
            "Example"
          ],
          "rows": [
            [
              "Hardware attestation",
              "A secure element signs the reading"
            ],
            [
              "Witness",
              "A nearby device hears the signal"
            ],
            [
              "Challenge",
              "A random test of the device"
            ],
            [
              "Location",
              "GPS plus a cross-check"
            ],
            [
              "Traffic",
              "A real user consumes the service"
            ],
            [
              "Stake",
              "Collateral that can be slashed"
            ]
          ]
        }
      },
      {
        "h": "Why it is hard",
        "p": [
          "A physical proof is hard because the data can be spoofed, the device can be moved and the hardware can be virtualized. A determined attacker can fake a GPS or run a virtual machine. The network answers with a cost to the attack, a stake, a random challenge and a reputation."
        ]
      },
      {
        "h": "How networks handle it",
        "p": [
          "No proof is perfect. The network should combine several signals: hardware attestation, a location check, an economic stake and a human review for a suspicious cluster. A network with weak proofs pays for fake supply."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is proof of physical work in DePIN?",
        "a": "Proof of physical work is a way for a DePIN network to verify that a real device did real work at a real location. It can be a coverage witness, a sensor reading checked against neighbors, a GPS track, a hardware signature or a cryptographic attestation. The proof prevents a fake device from claiming rewards. The quality of the proof decides whether the network pays for real infrastructure or for a simulation."
      },
      {
        "q": "Can a GPS spoof be detected?",
        "a": "A single GPS signal can be spoofed. A network can combine it with witnesses, signal patterns and a random challenge to reduce the risk."
      },
      {
        "q": "Why does a stake help?",
        "a": "It makes faking costly. A node that cheats loses its collateral."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "What counts as proof of address for crypto exchange verification, and why is mine rejected?",
        "d": "Proof of address is a recent document — usually a bank statement, utility bill or government letter dated within the last three months —…"
      },
      {
        "h": "/qa/crypto-airdrop-merkle-tree-proof-mechanism.html",
        "t": "How does a Merkle-tree airdrop let me claim without a list on-chain?",
        "d": "The project builds a Merkle tree from leaves — usually index + wallet address + amount — and stores only the 32-byte Merkle root in the…"
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-proof-retrieve.html",
        "t": "How do I get a cNFT proof from DAS and transfer it?",
        "d": "Call the DAS RPC method getAssetProof with the compressed asset ID. It returns the Merkle proof, root, leaf, nodeIndex and treeId. Pass…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-oracle",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Data",
    "question": "How do DePIN networks feed real-world data to an oracle?",
    "shortQ": "A DePIN network can act as a data source for an oracle: many devices report readings, the network filters and aggregates them and an oracle contract puts the result on-chain. An app can use the data for insurance, a prediction market or a dynamic NFT. The quality depends on the number and placement of the sensors, the filtering and the incentive to report honestly. A single sensor is a single point of failure.",
    "title": "DePIN Data Oracles: From Sensors to Smart Contracts | AutoCat",
    "desc": "A DePIN network can act as a data source for an oracle: many devices report readings, the network filters and aggregates them and an oracle contract puts the result on-chain.",
    "keywords": "crypto depin depin oracle, depin data, depin networks feed",
    "lede": "A DePIN can feed an oracle with many real-world readings. The data is only as good as the sensors and the filtering.",
    "short": [
      {
        "b": "Devices report.",
        "t": "Many sensors send readings. A DePIN can feed an oracle with many real-world readings."
      },
      {
        "b": "Filter and aggregate.",
        "t": "The network removes bad data."
      },
      {
        "b": "Oracle on-chain.",
        "t": "A contract publishes the result."
      }
    ],
    "blocks": [
      {
        "h": "How the data flows",
        "p": [
          "A device reports a sensor reading with a location and a timestamp. The network checks the reading against nearby devices and a model, then aggregates it into a value. An oracle contract writes the value on-chain for a smart contract."
        ],
        "table": {
          "head": [
            "Step",
            "Risk"
          ],
          "rows": [
            [
              "Device report",
              "Bad or fake data"
            ],
            [
              "Network filter",
              "Outliers not removed"
            ],
            [
              "Aggregation",
              "A few devices dominate"
            ],
            [
              "Oracle",
              "Stale or manipulated feed"
            ],
            [
              "Smart contract",
              "Wrong payout"
            ]
          ]
        }
      },
      {
        "h": "What the quality depends on",
        "p": [
          "The quality depends on the sensor calibration, the number and placement of the devices, the filtering of outliers and the incentive for honest reporting. A small network with a few sensors can be manipulated."
        ]
      },
      {
        "h": "Where it is used",
        "p": [
          "Uses include parametric insurance (for example, weather-based payouts), prediction markets, dynamic NFTs and supply-chain tracking. The smart contract should use a robust aggregation and a dispute or challenge period."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do DePIN networks feed real-world data to an oracle?",
        "a": "A DePIN network can act as a data source for an oracle: many devices report readings, the network filters and aggregates them and an oracle contract puts the result on-chain. An app can use the data for insurance, a prediction market or a dynamic NFT. The quality depends on the number and placement of the sensors, the filtering and the incentive to report honestly. A single sensor is a single point of failure."
      },
      {
        "q": "Can one sensor control the oracle?",
        "a": "If the aggregation uses a single source or a few devices, yes. A larger network with a median or a trimmed mean is safer."
      },
      {
        "q": "Do DePIN oracles need a token?",
        "a": "They need an incentive and a penalty for reporting. A token or a stake can provide that, or a reputation system."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-oracle-hardcoded-1-dollar-risk.html",
        "t": "Why can a stablecoin depeg cause liquidations and bad debt in DeFi protocols?",
        "d": "Many DeFi protocols hardcode stablecoins at $1 or rely on lagging price feeds. When a stablecoin trades below $1, borrowers can use the…"
      },
      {
        "h": "/qa/solana-pyth-oracle-price-stale-error.html",
        "t": "What does a stale price from a Pyth oracle mean on Solana?",
        "d": "Pyth flags a price as stale when its publish time is older than the staleness threshold or its confidence is too wide, so a program…"
      },
      {
        "h": "/qa/solana-copy-trade-follow-wallet-realtime.html",
        "t": "How do I follow or copy-trade a Solana wallet in real time?",
        "d": "Add the wallet address to a copy-trading feature in a bot or tracker, or watch its transactions with an explorer, a tracker or a…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-geolocation-proof",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Verification",
    "question": "How do DePIN networks prove a device's location?",
    "shortQ": "A DePIN network can prove a device's location with GPS, a witness from other devices, a radio signal pattern, a secure hardware attestation or a challenge. GPS alone is easy to spoof. A network combines several signals, such as a nearby hotspot, a cell tower or a secure element, to make a fake location costly. The proof also has a privacy trade-off because the location is public on-chain.",
    "title": "DePIN Geolocation Proof: GPS, Witness and TEE | AutoCat",
    "desc": "A DePIN network can prove a device's location with GPS, a witness from other devices, a radio signal pattern, a secure hardware attestation or a challenge.",
    "keywords": "crypto depin depin geolocation proof, depin verification, depin networks prove",
    "lede": "Location proof shows a device is where it claims. GPS alone is weak, so networks add witnesses and hardware.",
    "short": [
      {
        "b": "GPS.",
        "t": "Easy to spoof on its own. Location proof shows a device is where it claims."
      },
      {
        "b": "Witness.",
        "t": "Nearby devices confirm the signal."
      },
      {
        "b": "Hardware.",
        "t": "A secure element signs the location."
      }
    ],
    "blocks": [
      {
        "h": "The proof methods",
        "p": [
          "A network can use GPS, a witness list from nearby devices, the signal strength or the timing, a cellular tower or a secure element that signs the data. A random challenge can test the device. The network may check the location against a map or a coverage grid."
        ],
        "table": {
          "head": [
            "Method",
            "Strength"
          ],
          "rows": [
            [
              "GPS",
              "Low; spoofable"
            ],
            [
              "Witness",
              "Medium; collusion risk"
            ],
            [
              "Signal pattern",
              "Medium"
            ],
            [
              "Secure element",
              "High; hardware cost"
            ],
            [
              "Challenge",
              "Raises the cost of spoofing"
            ],
            [
              "Stake",
              "Economic penalty"
            ]
          ]
        }
      },
      {
        "h": "Why location is hard to prove",
        "p": [
          "GPS can be spoofed with a software tool. A witness adds a social check but can be gamed by a group of colluding devices. A secure element raises the cost. The network should combine the methods and use a stake for dishonest reports."
        ]
      },
      {
        "h": "The privacy question",
        "p": [
          "Publishing a device's location can reveal a home address. A network may use a geohash or a zero-knowledge proof to prove the area without the exact spot. Check the privacy policy before running a device at home."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do DePIN networks prove a device's location?",
        "a": "A DePIN network can prove a device's location with GPS, a witness from other devices, a radio signal pattern, a secure hardware attestation or a challenge. GPS alone is easy to spoof. A network combines several signals, such as a nearby hotspot, a cell tower or a secure element, to make a fake location costly. The proof also has a privacy trade-off because the location is public on-chain."
      },
      {
        "q": "Can I hide my exact location?",
        "a": "Some networks allow a coarse area or a proof without the exact coordinates. Check the privacy settings."
      },
      {
        "q": "Is a witness always reliable?",
        "a": "A group of fake devices can witness each other. A random challenge and a stake reduce the risk."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-ledger-transport-error-device-not-found.html",
        "t": "How do I fix TransportError or “device not found” with Ledger on Solana?",
        "d": "Close Ledger Live, use Chrome, unlock the right app, and decode the status word"
      },
      {
        "h": "/qa/crypto-trezor-bridge-device-not-recognized.html",
        "t": "Why does Trezor Suite say 'Device not recognized' or fail to connect on Windows or Linux?",
        "d": "Trezor Suite reaches the device through Trezor Bridge or WebUSB; a missing Bridge service, udev rules that deny USB access on Linux, a…"
      },
      {
        "h": "/qa/crypto-base-bridge-withdrawal-prove-7-days.html",
        "t": "How do I withdraw ETH or USDC from Base to Ethereum, and why does it take 7 days?",
        "d": "Base is an OP Stack rollup: the official bridge sends a withdrawal message to Ethereum, a state root covering it is proposed, and after…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-sybil",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Security",
    "question": "How do DePIN networks prevent sybil devices?",
    "shortQ": "A sybil attack in DePIN is one person running many fake devices to collect rewards. Networks defend with one device per hardware identity, a secure element or a registered serial number, a stake, a proof of location or coverage, a cap per IP or per person and a review of suspicious clusters. A device that cannot prove unique real-world work earns less or is slashed.",
    "title": "DePIN Sybil Resistance: Fake Devices and Rewards | AutoCat",
    "desc": "A sybil attack in DePIN is one person running many fake devices to collect rewards. Networks defend with one device per hardware identity, a secure element or a registered serial number, a stake, a…",
    "keywords": "crypto depin depin sybil, depin security, depin networks prevent",
    "lede": "A sybil device is a clone. The network has to make each real device expensive to fake, or the rewards go to farms.",
    "short": [
      {
        "b": "Unique hardware.",
        "t": "One registered device per identity. A sybil device is a clone."
      },
      {
        "b": "Stake or cost.",
        "t": "Cheating loses money."
      },
      {
        "b": "Proof of work or location.",
        "t": "A real service at a real place."
      }
    ],
    "blocks": [
      {
        "h": "How a sybil attack works",
        "p": [
          "A sybil operator runs many virtual devices or cheap clones from one machine or one IP and claims the rewards for all of them. A network that pays per device without a uniqueness check is easy to farm."
        ],
        "table": {
          "head": [
            "Defense",
            "Effect"
          ],
          "rows": [
            [
              "Hardware identity",
              "Stops a copied device"
            ],
            [
              "One per account or KYC",
              "Limits the number per person"
            ],
            [
              "Stake and slash",
              "A cost to cheating"
            ],
            [
              "Coverage or location proof",
              "A fake device fails"
            ],
            [
              "Per-IP or region cap",
              "Stops a farm"
            ],
            [
              "Cluster review",
              "Catches a coordinated attack"
            ]
          ]
        }
      },
      {
        "h": "The defenses",
        "p": [
          "The defenses include a hardware secure element and a serial number, a one-device-per-account rule, a stake that is slashed for a false proof, a location or coverage check, a per-IP or per-region cap and a review of a cluster of new devices. KYC can be used for a high-value program."
        ]
      },
      {
        "h": "What the network should monitor",
        "p": [
          "Monitor the device concentration, the IP ranges, the timing and the reward distribution. A cluster of devices with identical behaviour or a sudden spike of new devices is a warning sign. The network can pause the reward for a suspicious cluster and review it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do DePIN networks prevent sybil devices?",
        "a": "A sybil attack in DePIN is one person running many fake devices to collect rewards. Networks defend with one device per hardware identity, a secure element or a registered serial number, a stake, a proof of location or coverage, a cap per IP or per person and a review of suspicious clusters. A device that cannot prove unique real-world work earns less or is slashed."
      },
      {
        "q": "Can a VPN hide a sybil farm?",
        "a": "A VPN can change the IP, but the hardware identity and the location proof still apply. A network can flag a datacenter IP."
      },
      {
        "q": "Is a sybil attack illegal?",
        "a": "It violates the network's terms and may be fraud. It also takes rewards from honest operators."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-sybil-cluster-fake-holder-count.html",
        "t": "What is a sybil cluster on Solana, and how can it fake a token's holder count?",
        "d": "A sybil cluster is many wallets controlled by one operator — created free, funded in one batch from one source, and used to buy a token so…"
      },
      {
        "h": "/qa/crypto-airdrop-sybil-filter-how-detected.html",
        "t": "How do crypto airdrops detect sybil wallets?",
        "d": "Projects cluster wallets by on-chain and off-chain evidence: common funding sources (the same wallet or exchange withdrawal funding many…"
      },
      {
        "h": "/qa/solana-linked-wallets-identical-priority-fee.html",
        "t": "Can identical priority fees or compute settings reveal linked Solana wallets?",
        "d": "Often, yes: wallets run by one operator share the same tool defaults — the same compute unit limit, compute unit price, priority fee, Jito…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-ip-address-privacy",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Privacy",
    "question": "What privacy risks come with a DePIN node at home?",
    "shortQ": "A DePIN node at home can expose your IP address, your location and your household network. A wireless hotspot publishes a location; a bandwidth or storage node may route other people's traffic through your IP; a wallet is linked to the device. Use a separate network or a dedicated device, check what the network publishes, and avoid a node that reveals your home. A privacy coin or a zero-knowledge proof may help, but the trade-off is real.",
    "title": "DePIN Node Privacy: IP Address and Location Exposure | AutoCat",
    "desc": "A DePIN node at home can expose your IP address, your location and your household network.",
    "keywords": "crypto depin depin ip address privacy, depin privacy, privacy risks come",
    "lede": "A node at home is a device on your network. The network may publish where it is and route traffic through your IP.",
    "short": [
      {
        "b": "IP address.",
        "t": "Other users' requests use your connection. A node at home is a device on your network."
      },
      {
        "b": "Location.",
        "t": "A wireless or mapping node publishes it."
      },
      {
        "b": "Wallet link.",
        "t": "Rewards tie the device to your address."
      }
    ],
    "blocks": [
      {
        "h": "What can be exposed",
        "p": [
          "A bandwidth network routes other people's web requests through your IP. A storage node may accept connections from customers. A wireless hotspot shows its location on a coverage map. The reward wallet links the device to an address, and a large cluster can reveal that one person runs many nodes."
        ],
        "table": {
          "head": [
            "Data",
            "Who can see it"
          ],
          "rows": [
            [
              "IP address",
              "Websites the traffic reaches, the ISP"
            ],
            [
              "Location",
              "Coverage maps or the network"
            ],
            [
              "Wallet",
              "Public on-chain"
            ],
            [
              "Device identity",
              "The network and the reward system"
            ],
            [
              "Traffic content",
              "The network's policy and encryption"
            ]
          ]
        }
      },
      {
        "h": "How to reduce the exposure",
        "p": [
          "Use a dedicated device or a separate internet line, a VPN only if the network allows it, a separate wallet and a coarse location if the network supports it. Read the network's data policy and check what appears on the public map."
        ]
      },
      {
        "h": "The trade-off",
        "p": [
          "Some networks need the exact location or a public IP to work. The privacy cost is part of the deal. A node in a home office should not share the network with banking or personal devices."
        ]
      }
    ],
    "faq": [
      {
        "q": "What privacy risks come with a DePIN node at home?",
        "a": "A DePIN node at home can expose your IP address, your location and your household network. A wireless hotspot publishes a location; a bandwidth or storage node may route other people's traffic through your IP; a wallet is linked to the device. Use a separate network or a dedicated device, check what the network publishes, and avoid a node that reveals your home. A privacy coin or a zero-knowledge proof may help, but the trade-off is real."
      },
      {
        "q": "Will a DePIN node expose my home address?",
        "a": "Some networks publish a location on a map. Use a coarse location or a separate site if that matters."
      },
      {
        "q": "Does a VPN protect my privacy?",
        "a": "It changes the IP, but the network may not allow a VPN or may flag a datacenter IP. Check the terms."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-seed-phrase-restores-different-address.html",
        "t": "Why does my seed phrase restore a different address in another wallet?",
        "d": "The same phrase on another derivation path produces another valid address"
      },
      {
        "h": "/qa/crypto-multisig-address-poisoning-zero-transfer.html",
        "t": "How does address poisoning target a multisig wallet, and how do signers spot a zero-value transfer?",
        "d": "An attacker generates a vanity address that shares the first and last characters of a multisig or treasury address and sends a zero-value…"
      },
      {
        "h": "/qa/solana-watch-only-wallet-address.html",
        "t": "How do I watch a Solana wallet or track an address without holding its private key?",
        "d": "A Solana address is public, so you can add it read-only to a wallet, a portfolio tracker or an explorer — watching never gives signing…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-node-operator-security",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Security",
    "question": "How do I secure a DePIN node I run?",
    "shortQ": "A DePIN node is an internet-connected device that may hold a wallet key or route traffic. Secure it with a dedicated device and network, a strong password and key-based SSH, a firewall with only the required ports, automatic updates and a separate wallet for the rewards. Never reuse a personal password, expose an admin panel to the internet or store the main wallet's seed on the node.",
    "title": "Securing a DePIN Node: Operator Checklist | AutoCat",
    "desc": "A DePIN node is an internet-connected device that may hold a wallet key or route traffic. Secure it with a dedicated device and network, a strong password and key-based SSH, a firewall with only the…",
    "keywords": "crypto depin depin node operator security, depin security, secure depin node",
    "lede": "A node is an internet-facing computer. Keep it on its own network, open only the ports it needs and keep the wallet separate.",
    "short": [
      {
        "b": "Dedicated device.",
        "t": "Do not mix the node with personal accounts. A node is an internet-facing computer."
      },
      {
        "b": "Firewall and ports.",
        "t": "Open only the required port."
      },
      {
        "b": "Separate wallet.",
        "t": "A reward wallet with a small balance."
      }
    ],
    "blocks": [
      {
        "h": "The attack surface",
        "p": [
          "A node listens on a port for peers or customers, runs an operating system and a client, and may hold a wallet key. Each is a way in. A public admin panel, a default password or an unpatched client is an easy target."
        ],
        "table": {
          "head": [
            "Layer",
            "Hardening step"
          ],
          "rows": [
            [
              "Network",
              "Dedicated VLAN or guest network"
            ],
            [
              "Ports",
              "Only the required port, firewall the rest"
            ],
            [
              "SSH",
              "Keys only, no password login"
            ],
            [
              "Updates",
              "Automatic security updates"
            ],
            [
              "Wallet",
              "Small reward wallet, seed offline"
            ],
            [
              "Logs",
              "Monitor and alert on changes"
            ]
          ]
        }
      },
      {
        "h": "The basic hardening",
        "p": [
          "Install only what the node needs, use SSH keys instead of a password, disable password login, set a firewall and forward only the required port. Keep the OS and the client updated, watch the logs and use a separate VLAN or guest network. Back up the configuration and the wallet."
        ]
      },
      {
        "h": "The wallet on the node",
        "p": [
          "Use a small reward wallet on the device, not the main wallet. Keep the seed phrase offline. A node that holds a large balance is a bigger prize. Check the vendor's official download page for the client."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I secure a DePIN node I run?",
        "a": "A DePIN node is an internet-connected device that may hold a wallet key or route traffic. Secure it with a dedicated device and network, a strong password and key-based SSH, a firewall with only the required ports, automatic updates and a separate wallet for the rewards. Never reuse a personal password, expose an admin panel to the internet or store the main wallet's seed on the node."
      },
      {
        "q": "Can I run a node on my main PC?",
        "a": "It is better to use a dedicated device. A compromise on the node could reach your personal accounts if they share the machine."
      },
      {
        "q": "Should I expose the admin port to the internet?",
        "a": "No. Keep it on the local network or behind a VPN so only you can reach the admin panel."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-ethereum-rpc-node-vs-validator.html",
        "t": "Should I run a separate RPC node instead of exposing my validator?",
        "d": "Yes. Run your validator's execution and consensus clients on a dedicated host with RPC and API ports bound to localhost or a private…"
      },
      {
        "h": "/qa/node-readfile-vs-createreadstream.html",
        "t": "Why does fs.readFileSync run out of memory on a large file?",
        "d": "readFile takes the whole file, a stream does not"
      },
      {
        "h": "/qa/node-json-parse-prototype-pollution-proto.html",
        "t": "Does JSON.parse() keep a __proto__ key, or does it pollute the prototype?",
        "d": "A __proto__ key: data in JSON.parse, pollution in the copy"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-validator-vs-miner",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Infrastructure",
    "question": "What is the difference between a validator and a miner or node operator?",
    "shortQ": "A validator participates in consensus, votes on blocks and usually needs a staked token; a miner does proof-of-work and earns block rewards; a DePIN node operator provides a real-world service such as storage, compute or coverage and is paid by the protocol for the service. A validator secures a chain's consensus, while a DePIN operator supplies a physical resource. Some DePIN chains also have validators for their own network.",
    "title": "Validator vs Miner vs DePIN Node Operator | AutoCat",
    "desc": "A validator participates in consensus, votes on blocks and usually needs a staked token; a miner does proof-of-work and earns block rewards; a DePIN node operator provides a real-world service such…",
    "keywords": "crypto depin depin validator vs miner, depin infrastructure, difference validator miner",
    "lede": "A validator secures the chain and is paid for consensus. A miner does proof-of-work. A DePIN operator provides a physical service.",
    "short": [
      {
        "b": "Validator.",
        "t": "Votes on blocks, often with a stake. A validator secures the chain and is paid for consensus."
      },
      {
        "b": "Miner.",
        "t": "Runs proof-of-work hardware."
      },
      {
        "b": "DePIN operator.",
        "t": "Provides storage, compute or coverage."
      }
    ],
    "blocks": [
      {
        "h": "What each role does",
        "p": [
          "A validator runs a node that proposes and votes on blocks. In a proof-of-stake chain it locks a stake and can be slashed for bad behaviour. It is paid in block rewards and fees. A miner runs hash-power hardware and is paid in block rewards."
        ],
        "table": {
          "head": [
            "Role",
            "Provides",
            "Payment"
          ],
          "rows": [
            [
              "Validator",
              "Consensus and block production",
              "Block rewards and fees, needs stake"
            ],
            [
              "Miner",
              "Hash power",
              "Block reward and fees"
            ],
            [
              "DePIN operator",
              "Wireless, storage, compute or sensors",
              "Service reward from the protocol"
            ],
            [
              "RPC node",
              "Data queries",
              "A fee, not consensus"
            ]
          ]
        }
      },
      {
        "h": "How each is paid",
        "p": [
          "A DePIN operator provides a real-world resource: a wireless hotspot, a storage disk, a GPU or a sensor. The protocol measures the service and pays the operator in the network token. It may also have a stake for a quality guarantee."
        ]
      },
      {
        "h": "Which role fits a hardware owner",
        "p": [
          "A hardware owner who wants to earn from a blockchain can choose a stake-based validator, a proof-of-work miner or a DePIN service. The validator needs a large stake and uptime; the DePIN operator needs the specific hardware and demand. Compare the cost and the risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between a validator and a miner or node operator?",
        "a": "A validator participates in consensus, votes on blocks and usually needs a staked token; a miner does proof-of-work and earns block rewards; a DePIN node operator provides a real-world service such as storage, compute or coverage and is paid by the protocol for the service. A validator secures a chain's consensus, while a DePIN operator supplies a physical resource. Some DePIN chains also have validators for their own network."
      },
      {
        "q": "Can a validator also be a DePIN operator?",
        "a": "Yes, if the DePIN network runs its own chain. They are separate roles on separate networks."
      },
      {
        "q": "Which is more profitable?",
        "a": "It depends on the network, the hardware, the token price and the costs. There is no single answer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-nodeops-ethereum-rpc-node-vs-validator.html",
        "t": "Should I run a separate RPC node instead of exposing my validator?",
        "d": "Yes. Run your validator's execution and consensus clients on a dedicated host with RPC and API ports bound to localhost or a private…"
      },
      {
        "h": "/qa/node-buffer-alloc-vs-allocunsafe.html",
        "t": "What is the difference between Buffer.alloc and Buffer.allocUnsafe?",
        "d": "alloc zero-fills; allocUnsafe slices a shared 8 KB pool"
      },
      {
        "h": "/qa/crypto-staking-pool-vs-solo-validator.html",
        "t": "What is the difference between a staking pool and running a solo Ethereum validator?",
        "d": "A solo validator deposits 32 ETH, runs its own validator software and keeps all rewards but carries uptime, slashing and key-management…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-5g",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Wireless",
    "question": "How do 5G DePIN networks build mobile coverage?",
    "shortQ": "A 5G DePIN network lets small operators run 5G radios and connect them to a core network in exchange for tokens. The network can sell data plans to users or wholesale access to carriers. The radio and spectrum rules differ by country: some use shared or unlicensed spectrum, others partner with a licensed carrier. The cost of the radio, the backhaul and the spectrum use decides the economics.",
    "title": "5G DePIN: How Decentralized Mobile Networks Work | AutoCat",
    "desc": "A 5G DePIN network lets small operators run 5G radios and connect them to a core network in exchange for tokens.",
    "keywords": "crypto depin depin 5g, depin wireless, depin networks build",
    "lede": "A 5G DePIN turns small radio operators into a network. The spectrum licence and the backhaul are the hard parts.",
    "short": [
      {
        "b": "Radio operators.",
        "t": "People run small 5G radios and earn tokens. A 5G DePIN turns small radio operators into a network."
      },
      {
        "b": "Core network.",
        "t": "The protocol connects the radios."
      },
      {
        "b": "Spectrum rules.",
        "t": "A licence or a shared band per country."
      }
    ],
    "blocks": [
      {
        "h": "How the network is built",
        "p": [
          "A 5G DePIN network combines small cell radios owned by operators with a core network and a billing system. Users connect to a radio, the traffic goes through the core and the network pays the radio operator for the coverage and the data carried."
        ],
        "table": {
          "head": [
            "Component",
            "Role"
          ],
          "rows": [
            [
              "Radio operator",
              "Runs the small cell"
            ],
            [
              "Core network",
              "Routes traffic and billing"
            ],
            [
              "Spectrum",
              "Shared band or a carrier licence"
            ],
            [
              "Backhaul",
              "Internet connection for the radio"
            ],
            [
              "Users",
              "Pay for data plans"
            ],
            [
              "Token",
              "Rewards the operator"
            ]
          ]
        }
      },
      {
        "h": "The regulatory side",
        "p": [
          "Radio spectrum is regulated. A network can use an unlicensed or a shared band such as CBRS in the US, or partner with a carrier that holds the licence. The operator must comply with the power limits and the equipment certification."
        ]
      },
      {
        "h": "The business model",
        "p": [
          "The revenue comes from data plans, wholesale deals and roaming. The cost includes the radio, the backhaul, the power and the spectrum. A dense city may not need the coverage, while a rural area may have few users. Check the demand and the regulatory path."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do 5G DePIN networks build mobile coverage?",
        "a": "A 5G DePIN network lets small operators run 5G radios and connect them to a core network in exchange for tokens. The network can sell data plans to users or wholesale access to carriers. The radio and spectrum rules differ by country: some use shared or unlicensed spectrum, others partner with a licensed carrier. The cost of the radio, the backhaul and the spectrum use decides the economics."
      },
      {
        "q": "Do I need a spectrum licence to run a radio?",
        "a": "It depends on the country and the band. Some networks use a shared or an unlicensed band; others require a carrier partner."
      },
      {
        "q": "How much does a 5G radio cost?",
        "a": "A small cell can cost thousands of dollars plus the installation and the backhaul. Check the payback before buying."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mobile-saga-seeker-seed-vault.html",
        "t": "How does the Seed Vault on a Solana Seeker (or Saga) store my seed phrase, and why will my wallet not import it?",
        "d": "Seeker's Seed Vault keeps the seed phrase in a hardware-isolated security module, not in ordinary Android storage, and a wallet app is…"
      },
      {
        "h": "/qa/solana-phantom-mobile-inapp-browser-connect.html",
        "t": "Why won't a dApp connect to my Phantom mobile wallet in the in-app browser?",
        "d": "A dApp opened in Safari or Chrome cannot see Phantom until it is opened inside Phantom's own in-app browser or handed over by a deep link…"
      },
      {
        "h": "/qa/solana-mobile-wallet-adapter-not-found.html",
        "t": "Why does an Android app say 'No wallet found' or fail to connect over Solana Mobile Wallet Adapter?",
        "d": "Solana Mobile Wallet Adapter hands a signing request to a wallet app through an Android intent; if no installed wallet handles that…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-ev-charging",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Energy",
    "question": "How do DePIN EV charging networks work?",
    "shortQ": "A DePIN EV charging network lets people or businesses host a charger and be paid when drivers use it. The network handles discovery, payment and settlement, often with a token reward for the host and the charger. The host needs a charger, an electrical supply and a parking space. The economics depend on utilization, the local electricity price and the charging fee.",
    "title": "DePIN EV Charging Networks Explained | AutoCat",
    "desc": "A DePIN EV charging network lets people or businesses host a charger and be paid when drivers use it.",
    "keywords": "crypto depin depin ev charging, depin energy, depin charging networks",
    "lede": "A charging DePIN pays the host when a driver plugs in. The income is the charging fee minus the power cost, times how busy it is.",
    "short": [
      {
        "b": "Host a charger.",
        "t": "The host provides the unit and the power. A charging DePIN pays the host when a driver plugs in."
      },
      {
        "b": "Drivers pay.",
        "t": "A fee through the network app."
      },
      {
        "b": "Host earns.",
        "t": "A share of the fee or a token reward."
      }
    ],
    "blocks": [
      {
        "h": "How the network works",
        "p": [
          "The host installs a compatible charger and lists it on the network. A driver finds it in the app, plugs in and pays. The network handles the session, the payment and the settlement to the host. Some networks add a token reward for the host or a demand-response event."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect"
          ],
          "rows": [
            [
              "Utilization",
              "More sessions, more income"
            ],
            [
              "Charger speed",
              "Fast units cost more but serve more"
            ],
            [
              "Electricity price",
              "The main cost"
            ],
            [
              "Network fee",
              "A share of the session"
            ],
            [
              "Parking",
              "Access and availability"
            ],
            [
              "Token reward",
              "An extra incentive"
            ]
          ]
        }
      },
      {
        "h": "The host economics",
        "p": [
          "The host earns the charging fee minus the electricity cost and the network's fee. The income depends on the utilization and the local power price. A fast charger costs more but can serve more cars. A slow charger in a parking spot may earn less."
        ]
      },
      {
        "h": "What to check before installing",
        "p": [
          "Check the hardware compatibility, the electrical capacity, the permit and the insurance. A host with a low-cost off-peak rate can earn more by charging at night. The grid and the local fire code apply."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do DePIN EV charging networks work?",
        "a": "A DePIN EV charging network lets people or businesses host a charger and be paid when drivers use it. The network handles discovery, payment and settlement, often with a token reward for the host and the charger. The host needs a charger, an electrical supply and a parking space. The economics depend on utilization, the local electricity price and the charging fee."
      },
      {
        "q": "Do I need a commercial electrical connection?",
        "a": "A fast charger may need a higher-capacity supply and a permit. A slow home charger uses a normal circuit."
      },
      {
        "q": "Can I use a home charger for this?",
        "a": "Some networks allow a home charger if it is accessible to the public and the parking is available. Check the host terms."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-nano-wont-turn-on-charge.html",
        "t": "My Ledger Nano won't turn on or charge — what can I do?",
        "d": "Try the original cable in a direct powered USB port and leave it charging for about 30 minutes, hold the button and check whether the…"
      },
      {
        "h": "/qa/why-json-parse-breaks-18-digit-ids.html",
        "t": "Why does JSON.parse() corrupt 18-digit IDs?",
        "d": "Why JSON.parse() corrupts 18-digit IDs"
      },
      {
        "h": "/qa/jwt-decode-vs-verify-security.html",
        "t": "Is decoding a JWT in the browser safe, and why is decode not verify?",
        "d": "JWT: why decoding is not verifying"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-solar",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Energy",
    "question": "How do solar energy DePIN networks work?",
    "shortQ": "A solar DePIN network connects rooftop solar panels and batteries to a market for energy data or grid services. The owner can earn tokens for sharing production data, for exporting power to the grid or for agreeing to reduce demand. The equipment, the utility rules and the electricity tariff decide the value. The token reward is often a bonus on top of the power bill.",
    "title": "Solar Energy DePIN: How Sun Networks Earn | AutoCat",
    "desc": "A solar DePIN network connects rooftop solar panels and batteries to a market for energy data or grid services.",
    "keywords": "crypto depin depin solar, depin energy, solar energy depin",
    "lede": "A solar DePIN pays for solar data or grid services. The real income is still the power bill and the utility rules.",
    "short": [
      {
        "b": "Share solar data.",
        "t": "The network reads production from the inverter. A solar DePIN pays for solar data or grid services."
      },
      {
        "b": "Grid services.",
        "t": "Export or reduce demand when asked."
      },
      {
        "b": "Token reward.",
        "t": "A bonus for the data or the service."
      }
    ],
    "blocks": [
      {
        "h": "How the network connects",
        "p": [
          "A solar DePIN connects an inverter or a smart meter to the network. The device sends the production and the consumption data. The network may pay for the data, for exporting power or for a demand response event when the grid needs less load."
        ],
        "table": {
          "head": [
            "Source",
            "Who pays"
          ],
          "rows": [
            [
              "Power savings",
              "The utility bill"
            ],
            [
              "Export tariff",
              "The utility or the grid operator"
            ],
            [
              "Demand response",
              "A grid program"
            ],
            [
              "Data reward",
              "The DePIN network"
            ],
            [
              "Token price",
              "The market"
            ]
          ]
        }
      },
      {
        "h": "The revenue sources",
        "p": [
          "The owner's main income is the utility savings or the feed-in tariff. The token reward is a bonus. The network can sell the aggregated data or the grid service to a utility or a market."
        ]
      },
      {
        "h": "What a homeowner should check",
        "p": [
          "Check the utility's rules for exporting and for connecting a third-party device, the inverter compatibility and the data privacy. A network that promises a large token reward may be using a new token with an uncertain price."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do solar energy DePIN networks work?",
        "a": "A solar DePIN network connects rooftop solar panels and batteries to a market for energy data or grid services. The owner can earn tokens for sharing production data, for exporting power to the grid or for agreeing to reduce demand. The equipment, the utility rules and the electricity tariff decide the value. The token reward is often a bonus on top of the power bill."
      },
      {
        "q": "Do I need a battery to join?",
        "a": "Not always. A network may accept production data from the inverter. A battery helps with demand response and export."
      },
      {
        "q": "Is the data from my home private?",
        "a": "It can show when you are home. Check the network's privacy policy and use a device that only reports the energy data."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-trc20-usdt-transfer-out-of-energy.html",
        "t": "Why did my TRC-20 USDT transfer fail with OUT_OF_ENERGY?",
        "d": "A Tron contract call needs energy; when it runs short, TRX is burned or it fails"
      },
      {
        "h": "/qa/crypto-chain-tron-energy-staking-rent.html",
        "t": "How does staking TRX for energy and bandwidth work on TRON?",
        "d": "TRON transaction costs are paid in bandwidth for bytes and energy for smart-contract computation; staking TRX through Stake 2.0 grants…"
      },
      {
        "h": "/qa/crypto-tron-trc20-bandwidth-insufficient.html",
        "t": "Why does my TRC-20 transfer fail with insufficient bandwidth?",
        "d": "Tron gives every account 600 free bandwidth a day; a TRC-20 transfer needs about 345 bytes and burns TRX when the free allowance is gone"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-iot",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · IoT",
    "question": "How do IoT sensor DePIN networks reward data?",
    "shortQ": "An IoT sensor DePIN network pays owners for data from devices such as weather, air quality, energy or agricultural sensors. The sensor sends readings to the network, which checks the quality and the coverage and pays the owner. The value depends on the accuracy, the location, the uptime and the customers who buy the data. The hardware and the maintenance are the owner's cost.",
    "title": "IoT Sensor DePIN: How Data Rewards Work | AutoCat",
    "desc": "An IoT sensor DePIN network pays owners for data from devices such as weather, air quality, energy or agricultural sensors.",
    "keywords": "crypto depin depin iot, depin iot, sensor depin networks",
    "lede": "An IoT DePIN pays for sensor data. A good sensor in a data gap earns more; a bad reading is filtered out.",
    "short": [
      {
        "b": "Sensor sends data.",
        "t": "Readings go to the network. An IoT DePIN pays for sensor data."
      },
      {
        "b": "Quality and coverage.",
        "t": "The network checks and scores the data."
      },
      {
        "b": "Paid per valid reading.",
        "t": "The reward depends on the demand."
      }
    ],
    "blocks": [
      {
        "h": "How the data is verified",
        "p": [
          "A device sends its readings to a gateway or a mobile app. The network compares them with neighbors and a model, checks the location and the uptime and scores the data. The valid readings earn a reward."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect"
          ],
          "rows": [
            [
              "Accuracy",
              "A higher score"
            ],
            [
              "Location",
              "Data gaps pay more"
            ],
            [
              "Uptime",
              "Missing data lowers the reward"
            ],
            [
              "Device",
              "Approved hardware"
            ],
            [
              "Demand",
              "Customers buy the data"
            ]
          ]
        }
      },
      {
        "h": "What the reward depends on",
        "p": [
          "The reward depends on the quality, the location, the data type and the network's emission. A sensor in a data gap is worth more. The network's customers, such as researchers or cities, create the demand for the data."
        ]
      },
      {
        "h": "What the owner needs",
        "p": [
          "The owner needs the approved device, a power source, a connection and a good location. Maintenance and calibration are part of the cost. Read the network's data and privacy policy."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do IoT sensor DePIN networks reward data?",
        "a": "An IoT sensor DePIN network pays owners for data from devices such as weather, air quality, energy or agricultural sensors. The sensor sends readings to the network, which checks the quality and the coverage and pays the owner. The value depends on the accuracy, the location, the uptime and the customers who buy the data. The hardware and the maintenance are the owner's cost."
      },
      {
        "q": "Can I use a hobby sensor?",
        "a": "It may not be accepted if the network requires an approved device. Check the hardware list."
      },
      {
        "q": "Who owns the data?",
        "a": "The terms may grant the network a licence to use and sell the data. Read the policy."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-solflare-staking-reward-not-showing.html",
        "t": "Why don't my Solflare staking rewards show up in the wallet?",
        "d": "Native Solana stake rewards are added to the stake account's lamports at each epoch boundary and are not a separate claimable token…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-harvest-rewards-fail.html",
        "t": "Why does Orca Whirlpool show no rewards to harvest, or fail when I collect fees?",
        "d": "Whirlpool fees accrue only while your position is in range, and rewards are paid in a separate token account; an out-of-range position…"
      },
      {
        "h": "/qa/solana-staking-apy-rewards-payout.html",
        "t": "How is Solana staking APY calculated, and when are rewards paid out?",
        "d": "Staking rewards come from Solana's inflation plus a share of transaction priority fees, earned once per epoch (about two days) and…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-mobility",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Mobility",
    "question": "How do mobility DePIN networks work?",
    "shortQ": "A mobility DePIN network rewards people for data from vehicles: street-level imagery, road conditions, parking availability or traffic. A driver uses a dashcam or an app and sends the data to the network, which processes and sells it to map makers, cities or insurers. The reward depends on the coverage, the freshness and the quality. The driver bears the cost of the device and the driving.",
    "title": "Mobility DePIN: Mapping, Driving and Vehicle Data | AutoCat",
    "desc": "A mobility DePIN network rewards people for data from vehicles: street-level imagery, road conditions, parking availability or traffic.",
    "keywords": "crypto depin depin mobility, depin mobility, mobility depin networks",
    "lede": "A mobility DePIN pays drivers for what their vehicles see. The map or the data is the product, and the coverage decides the reward.",
    "short": [
      {
        "b": "Vehicles collect data.",
        "t": "A dashcam or an app records the road. A mobility DePIN pays drivers for what their vehicles see."
      },
      {
        "b": "The network maps.",
        "t": "The data is processed and sold."
      },
      {
        "b": "Drivers earn.",
        "t": "Paid for coverage and quality."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Mobility DePIN data includes street imagery, road roughness, traffic, parking and vehicle telemetry. A dashcam or a phone app captures the data and uploads it. The network removes duplicates, blurs faces and plates and builds a map or a dataset."
        ],
        "table": {
          "head": [
            "Data type",
            "Buyers"
          ],
          "rows": [
            [
              "Street imagery",
              "Map makers and navigation apps"
            ],
            [
              "Road condition",
              "Cities and insurers"
            ],
            [
              "Parking",
              "Drivers and parking apps"
            ],
            [
              "Traffic",
              "Navigation and logistics"
            ],
            [
              "Vehicle telemetry",
              "Fleets and insurers"
            ]
          ]
        }
      },
      {
        "h": "How the reward works",
        "p": [
          "The reward depends on the new coverage, the freshness, the quality and the demand for the area. A city with many drivers may pay little. Some networks reward a specific data type, such as parking or road damage."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Check the privacy policy for the imagery and the location, the device requirement and the data plan. The driver should not operate the device while driving. Read the local rules on dashcams and on data collection."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do mobility DePIN networks work?",
        "a": "A mobility DePIN network rewards people for data from vehicles: street-level imagery, road conditions, parking availability or traffic. A driver uses a dashcam or an app and sends the data to the network, which processes and sells it to map makers, cities or insurers. The reward depends on the coverage, the freshness and the quality. The driver bears the cost of the device and the driving."
      },
      {
        "q": "Is recording the street legal?",
        "a": "It depends on the country and the privacy rules. A dashcam network usually blurs faces and plates. Check the local law."
      },
      {
        "q": "Can I use a phone app instead of a dashcam?",
        "a": "Some networks support a phone app, but the image quality and the location accuracy may be lower."
      }
    ],
    "links": [
      {
        "h": "/qa/cron-day-of-month-day-of-week-or-rule.html",
        "t": "Why does cron run when either day-of-month or day-of-week matches?",
        "d": "Cron: why day-of-month OR day-of-week"
      },
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "How do I verify a Solana mint authority is revoked without connecting a wallet?",
        "d": "Check a Solana mint authority with no wallet"
      },
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "How can you tell 40 bundled wallets from real buyers on Solana?",
        "d": "40 bundled wallets vs real buyers"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-vpn",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Network",
    "question": "How do DePIN VPN and proxy networks work?",
    "shortQ": "A DePIN VPN or proxy network pays people who share their bandwidth to route other users' traffic. Users pay for a private connection and the network routes it through a node. The node operator earns a share of the fee. The risks are the ISP's terms, the IP reputation, the traffic content and the network's security. A node should be on a dedicated device and a separate network.",
    "title": "DePIN VPN Networks: Bandwidth for Privacy | AutoCat",
    "desc": "A DePIN VPN or proxy network pays people who share their bandwidth to route other users' traffic.",
    "keywords": "crypto depin depin vpn, depin network, depin proxy networks",
    "lede": "A DePIN VPN routes user traffic through volunteer nodes. The operator shares an IP and earns a share of the fee.",
    "short": [
      {
        "b": "Nodes share bandwidth.",
        "t": "Traffic passes through the operator's IP. A DePIN VPN routes user traffic through volunteer nodes."
      },
      {
        "b": "Users pay.",
        "t": "For a private or a residential IP."
      },
      {
        "b": "Operators earn.",
        "t": "A share of the fee."
      }
    ],
    "blocks": [
      {
        "h": "How the network routes traffic",
        "p": [
          "A user connects to the network and the client routes the traffic through one or more nodes. The node sees the destination and the timing of the traffic but not the content if it is encrypted. The operator earns a share of the user's fee."
        ],
        "table": {
          "head": [
            "Risk",
            "Consideration"
          ],
          "rows": [
            [
              "ISP terms",
              "Resale or proxy may be prohibited"
            ],
            [
              "IP reputation",
              "Blocked or flagged"
            ],
            [
              "Traffic visibility",
              "Encrypted content, but metadata visible"
            ],
            [
              "Legal",
              "Local VPN and telecom rules"
            ],
            [
              "Reward",
              "Share of the user fee"
            ]
          ]
        }
      },
      {
        "h": "What the operator gives up",
        "p": [
          "The operator gives up some IP privacy and bandwidth. A site can see the operator's IP and may block it. The ISP's terms may prohibit reselling or running a proxy. The local law on VPN and traffic applies."
        ]
      },
      {
        "h": "The safety rules",
        "p": [
          "Use a dedicated device and a separate connection, read the traffic and logging policy and make sure the network does not sell the traffic. Avoid a node on a work or home network with sensitive accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do DePIN VPN and proxy networks work?",
        "a": "A DePIN VPN or proxy network pays people who share their bandwidth to route other users' traffic. Users pay for a private connection and the network routes it through a node. The node operator earns a share of the fee. The risks are the ISP's terms, the IP reputation, the traffic content and the network's security. A node should be on a dedicated device and a separate network."
      },
      {
        "q": "Can the network see my traffic?",
        "a": "The node sees the destination and the metadata. The content is encrypted if the VPN is well designed. Read the policy."
      },
      {
        "q": "Is a residential IP worth more?",
        "a": "Yes, many sites block datacenter IPs, so residential IPs earn more. That is also why the privacy risk is real."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-vpn-region-restricted-exchange.html",
        "t": "Why does an exchange say 'Service unavailable in your region' when I use a VPN?",
        "d": "Exchanges screen by IP address, residency and KYC details, and many block known VPN, proxy and datacenter IPs; a VPN can move you from one…"
      },
      {
        "h": "/qa/crypto-eth-erc1967-proxy-storage-slot.html",
        "t": "How do ERC-1967 proxy contracts store the implementation address, and how do I read it?",
        "d": "ERC-1967 stores the implementation address at a fixed storage slot, keccak256('eip1967.proxy.implementation') minus 1, so the proxy's own…"
      },
      {
        "h": "/qa/crypto-evmdev-transparent-proxy-admin-fallback.html",
        "t": "Why does TransparentUpgradeableProxy say the admin cannot fall back?",
        "d": "In a transparent proxy, the admin address can only call proxy admin functions such as upgradeTo or changeAdmin. If the admin sends a call…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-cdn",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Network",
    "question": "How do DePIN CDN and edge networks work?",
    "shortQ": "A DePIN CDN uses nodes in many locations to cache and serve web content near the user. A website pays for the traffic and the node operators earn for bandwidth and storage. The network measures the delivery quality and the latency. The operator needs a stable connection, a device and enough upload. The content is public web data, which reduces the privacy risk compared with a VPN.",
    "title": "DePIN CDN and Edge Networks Explained | AutoCat",
    "desc": "A DePIN CDN uses nodes in many locations to cache and serve web content near the user. A website pays for the traffic and the node operators earn for bandwidth and storage.",
    "keywords": "crypto depin depin cdn, depin network, depin edge networks",
    "lede": "A DePIN CDN pays nodes to serve cached web content near users. The product is speed; the operator supplies the location.",
    "short": [
      {
        "b": "Cache the content.",
        "t": "Nodes hold copies of the site's files. A DePIN CDN pays nodes to serve cached web content near users."
      },
      {
        "b": "Serve nearby.",
        "t": "Users get the content from a local node."
      },
      {
        "b": "Earn per traffic.",
        "t": "Paid for the bandwidth and storage."
      }
    ],
    "blocks": [
      {
        "h": "How the network works",
        "p": [
          "A website configures the DePIN CDN as a content delivery provider. The network places copies of the content on nodes that are close to the users. When a user requests the page, the nearest node serves it. The origin is protected and the latency is lower."
        ],
        "table": {
          "head": [
            "Part",
            "Role"
          ],
          "rows": [
            [
              "Website",
              "Pays for the delivery"
            ],
            [
              "Network",
              "Routes the user to a node"
            ],
            [
              "Node",
              "Caches and serves content"
            ],
            [
              "Operator",
              "Earns for the traffic"
            ]
          ]
        }
      },
      {
        "h": "How the operator is paid",
        "p": [
          "The operator installs a node or runs a client and earns for the traffic served and the storage used. The network measures the uptime and the quality. The payout depends on the traffic and the token price."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Check the bandwidth usage, the data cap and the device. A node that serves a lot of traffic can hit a residential data cap. Read the terms on the content and the logs."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do DePIN CDN and edge networks work?",
        "a": "A DePIN CDN uses nodes in many locations to cache and serve web content near the user. A website pays for the traffic and the node operators earn for bandwidth and storage. The network measures the delivery quality and the latency. The operator needs a stable connection, a device and enough upload. The content is public web data, which reduces the privacy risk compared with a VPN."
      },
      {
        "q": "Does a CDN node see my personal data?",
        "a": "It serves public content. It sees the requests and the IP addresses. Read the privacy policy."
      },
      {
        "q": "How much can a CDN node earn?",
        "a": "It depends on the traffic and the token price. A node in a busy region earns more."
      }
    ],
    "links": [
      {
        "h": "/qa/chrome-err-connection-timed-out.html",
        "t": "How do I fix ERR_CONNECTION_TIMED_OUT in Chrome or Edge?",
        "d": "What ERR_CONNECTION_TIMED_OUT means and how to fix it"
      },
      {
        "h": "/qa/chrome-status-access-violation.html",
        "t": "How do I fix STATUS_ACCESS_VIOLATION in Chrome or Edge?",
        "d": "What STATUS_ACCESS_VIOLATION (0xC0000005) means in a browser"
      },
      {
        "h": "/qa/chrome-download-failed-network-error.html",
        "t": "How do I fix Download failed - Network error in Chrome?",
        "d": "Download failed - Network error: causes and fixes"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-ai-inference",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · AI Compute",
    "question": "How do DePIN networks provide AI inference?",
    "shortQ": "A DePIN AI inference network rents GPU capacity from many operators to run AI models. A user sends a prompt or a batch to the network, it routes the job to a GPU, runs the model and returns the output. The GPU owner earns for the compute. The risks are the model quality, the latency, the data privacy and the verification that the output came from the right model.",
    "title": "DePIN AI Inference: GPU Networks for Models | AutoCat",
    "desc": "A DePIN AI inference network rents GPU capacity from many operators to run AI models. A user sends a prompt or a batch to the network, it routes the job to a GPU, runs the model and returns the…",
    "keywords": "crypto depin depin ai inference, depin ai compute, depin networks provide",
    "lede": "An inference DePIN connects AI users with idle GPUs. The owner earns for the compute, and the user gets an answer.",
    "short": [
      {
        "b": "User sends a job.",
        "t": "A prompt or a batch to the network. An inference DePIN connects AI users with idle GPUs."
      },
      {
        "b": "Network routes to a GPU.",
        "t": "A provider runs the model."
      },
      {
        "b": "Owner earns.",
        "t": "Paid for the compute."
      }
    ],
    "blocks": [
      {
        "h": "How the network works",
        "p": [
          "The network lists available GPUs and models. A user sends a request. The router picks a provider with the right GPU and the model, and the provider runs the inference. The user receives the output and the network settles the payment."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect"
          ],
          "rows": [
            [
              "GPU model",
              "Larger models need more VRAM"
            ],
            [
              "Model",
              "Supported models and formats"
            ],
            [
              "Latency",
              "Real-time users need a fast node"
            ],
            [
              "Verification",
              "Proof or attestation of the output"
            ],
            [
              "Demand",
              "Jobs and the token price"
            ]
          ]
        }
      },
      {
        "h": "The verification problem",
        "p": [
          "Verifying that the output came from the claimed model is hard. A provider could run a smaller or a cheaper model. Some networks use a proof, a replay check or a trusted execution environment. A user should check the reputation and the verification."
        ]
      },
      {
        "h": "What an operator should check",
        "p": [
          "The operator needs a supported GPU, the model files and a stable connection. The income depends on the demand and the token price. A consumer GPU can run a small model but may not be accepted in a large network."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do DePIN networks provide AI inference?",
        "a": "A DePIN AI inference network rents GPU capacity from many operators to run AI models. A user sends a prompt or a batch to the network, it routes the job to a GPU, runs the model and returns the output. The GPU owner earns for the compute. The risks are the model quality, the latency, the data privacy and the verification that the output came from the right model."
      },
      {
        "q": "Can a provider cheat by running a smaller model?",
        "a": "Without verification, yes. Some networks use a proof or a reputation to reduce that risk."
      },
      {
        "q": "Is my prompt private?",
        "a": "The provider sees the prompt. Use a network with a privacy policy or a trusted execution environment for sensitive data."
      }
    ],
    "links": [
      {
        "h": "/qa/chrome-err-ssl-protocol-error.html",
        "t": "How do I fix ERR_SSL_PROTOCOL_ERROR in Chrome?",
        "d": "Why ERR_SSL_PROTOCOL_ERROR happens and how to fix it"
      },
      {
        "h": "/qa/chrome-your-connection-is-not-private.html",
        "t": "How do I fix Your connection is not private in Chrome?",
        "d": "Your connection is not private: which certificate error you have"
      },
      {
        "h": "/qa/base64-vs-base64url-jwt-padding.html",
        "t": "Why do JWTs use Base64URL without padding instead of standard Base64?",
        "d": "Why a JWT is Base64URL, never Base64"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-data-labeling",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · AI Data",
    "question": "How do DePIN data-labeling networks pay contributors?",
    "shortQ": "A data-labeling DePIN lets people around the world label images, text or audio for AI training and earn tokens for accepted work. The network checks the quality with consensus, a review or a gold standard. A contributor needs a phone or a computer and an account. The pay per task is low, and the quality rules and the sybil checks decide how much is accepted.",
    "title": "DePIN Data Labeling: Paying for AI Training Data | AutoCat",
    "desc": "A data-labeling DePIN lets people around the world label images, text or audio for AI training and earn tokens for accepted work.",
    "keywords": "crypto depin depin data labeling, depin ai data, depin data labeling",
    "lede": "A labeling DePIN pays people to label data for AI. The network checks the quality before it pays, and the pay per task is small.",
    "short": [
      {
        "b": "Pick a task.",
        "t": "Label an image or a text sample. A labeling DePIN pays people to label data for AI."
      },
      {
        "b": "Quality check.",
        "t": "Consensus or a reviewer approves."
      },
      {
        "b": "Earn.",
        "t": "Paid for the accepted labels."
      }
    ],
    "blocks": [
      {
        "h": "How the work is checked",
        "p": [
          "A contributor completes micro-tasks such as tagging an image, transcribing audio or comparing two answers. The network may send the same task to several people and use the majority, or a reviewer checks a sample. A gold-standard task tests the contributor's accuracy."
        ],
        "table": {
          "head": [
            "Task type",
            "Quality check"
          ],
          "rows": [
            [
              "Image tagging",
              "Consensus across several labelers"
            ],
            [
              "Transcription",
              "Reviewer sample"
            ],
            [
              "Answer comparison",
              "Gold-standard tasks"
            ],
            [
              "Data collection",
              "Device and location check"
            ]
          ]
        }
      },
      {
        "h": "How the pay works",
        "p": [
          "The reward is a small amount per accepted task. The token may have a vesting or a threshold. A high accuracy raises the share of the accepted work; a low accuracy is filtered out."
        ]
      },
      {
        "h": "The risks and the limits",
        "p": [
          "The income is usually modest. Watch for scams that ask for a deposit or a fee to join, and check the privacy of the data you see. A sybil check may limit multiple accounts. Do not label sensitive personal data without the terms."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do DePIN data-labeling networks pay contributors?",
        "a": "A data-labeling DePIN lets people around the world label images, text or audio for AI training and earn tokens for accepted work. The network checks the quality with consensus, a review or a gold standard. A contributor needs a phone or a computer and an account. The pay per task is low, and the quality rules and the sybil checks decide how much is accepted."
      },
      {
        "q": "How much can I earn per hour?",
        "a": "It is often low, a few dollars or less per task. It is better as a side task than a full income."
      },
      {
        "q": "Is the work available in my language?",
        "a": "It depends on the project. Some need local language, audio or image data from specific regions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-erc4337-aa21-didnt-pay-prefund.html",
        "t": "Why does an ERC-4337 smart-account transaction fail with AA21 'didn't pay prefund'?",
        "d": "AA21 means the EntryPoint asked the smart account to pay the maximum gas cost up front and the account could not cover it; fund the smart…"
      },
      {
        "h": "/qa/solana-solana-pay-qr-expired-message.html",
        "t": "Why does my Solana Pay QR code say 'transaction expired' or fail to scan?",
        "d": "A Solana Pay QR is a URL, not a signed transaction: the wallet builds a fresh transaction when it scans, so 'expired' usually means the…"
      },
      {
        "h": "/qa/crypto-scam-gift-card-steam-code-payment.html",
        "t": "Someone asked me to pay in gift cards or Steam codes — why is that always a scam?",
        "d": "Gift cards and game codes are requested because they are untraceable and irreversible: once you read the code to the caller or send the…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-robotics",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Robotics",
    "question": "Can DePIN networks coordinate robots?",
    "shortQ": "A robotics DePIN could let independent robot owners earn tokens for tasks such as delivery, cleaning, inspection or data collection. The network coordinates the jobs, verifies that a robot did the work and settles the payment. The challenges are the safety, the liability, the insurance and proving the job was really done. Most robotics DePINs are early.",
    "title": "DePIN Robotics: Coordinating Machines On-Chain | AutoCat",
    "desc": "A robotics DePIN could let independent robot owners earn tokens for tasks such as delivery, cleaning, inspection or data collection.",
    "keywords": "crypto depin depin robotics, depin robotics, depin networks coordinate",
    "lede": "A robotics DePIN rents out machines to do physical work. The hard parts are the proof of the job and the liability if something goes wrong.",
    "short": [
      {
        "b": "Robot owner.",
        "t": "Provides the machine and the operator. A robotics DePIN rents out machines to do physical work."
      },
      {
        "b": "Task and payment.",
        "t": "The network matches a job with a robot."
      },
      {
        "b": "Proof of work.",
        "t": "The job is verified before payment."
      }
    ],
    "blocks": [
      {
        "h": "How the model could work",
        "p": [
          "A task poster requests a service, for example an inspection or a delivery. The network matches an available robot. The robot does the job, sends a proof and the payment is released. The owner earns a fee for the machine and the operator."
        ],
        "table": {
          "head": [
            "Layer",
            "Question"
          ],
          "rows": [
            [
              "Hardware",
              "A real robot with a track record"
            ],
            [
              "Demand",
              "Who pays for the service"
            ],
            [
              "Proof",
              "How the job is verified"
            ],
            [
              "Safety",
              "Insurance and operating rules"
            ],
            [
              "Liability",
              "Who is responsible for a harm"
            ]
          ]
        }
      },
      {
        "h": "The proof and safety problems",
        "p": [
          "Proving the job is hard because the work is physical. A proof can be a sensor record, a photo, a GPS trace or a signed attestation. Safety and liability are more serious: a robot can injure a person or damage property, and the insurance and the responsible party must be clear."
        ]
      },
      {
        "h": "What to check in a project",
        "p": [
          "Check whether the project has a real fleet, paying customers, insurance and a legal structure. Many projects are early pilots. Do not buy hardware for a network that has no demand yet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can DePIN networks coordinate robots?",
        "a": "A robotics DePIN could let independent robot owners earn tokens for tasks such as delivery, cleaning, inspection or data collection. The network coordinates the jobs, verifies that a robot did the work and settles the payment. The challenges are the safety, the liability, the insurance and proving the job was really done. Most robotics DePINs are early."
      },
      {
        "q": "Do I need to buy a robot to earn?",
        "a": "It depends on the network. Most robotics DePINs are limited to pilots or certified operators."
      },
      {
        "q": "Who is liable if the robot causes damage?",
        "a": "The operator and the owner usually carry the liability, but the network's terms matter. Insurance is essential."
      }
    ],
    "links": [
      {
        "h": "/qa/unix-timestamp-seconds-vs-milliseconds-bug.html",
        "t": "Why does Date.now() break an API that expects a 10-digit Unix timestamp?",
        "d": "Seconds vs milliseconds: the 13-digit bug"
      },
      {
        "h": "/qa/uuid-v4-collision-and-crypto-randomuuid.html",
        "t": "Is Math.random() safe for generating UUIDs, and what does crypto.randomUUID() do differently?",
        "d": "Math.random() UUIDs vs crypto.randomUUID()"
      },
      {
        "h": "/qa/solana-freeze-authority-honeypot-risk.html",
        "t": "What happens when a Solana token keeps its freeze authority enabled?",
        "d": "A live freeze authority, and what it can do"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-space",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Space",
    "question": "What are DePIN space and satellite networks?",
    "shortQ": "A space DePIN uses satellites or ground stations to provide connectivity, Earth observation or navigation data, with tokens rewarding the operators. A ground station operator can host an antenna that communicates with satellites and earn for the data. The sector is capital-intensive and regulated, so most networks are early or partner with existing operators.",
    "title": "Space DePINs: Satellites, Ground Stations and Tokens | AutoCat",
    "desc": "A space DePIN uses satellites or ground stations to provide connectivity, Earth observation or navigation data, with tokens rewarding the operators.",
    "keywords": "crypto depin depin space, depin space, depin space satellite",
    "lede": "A space DePIN links satellites and ground stations with token rewards. The hardware and the spectrum licences are large barriers.",
    "short": [
      {
        "b": "Ground stations.",
        "t": "Antennas that talk to satellites. A space DePIN links satellites and ground stations with token rewards."
      },
      {
        "b": "Satellite data.",
        "t": "Imagery, connectivity or navigation."
      },
      {
        "b": "Token rewards.",
        "t": "Operators are paid for the service."
      }
    ],
    "blocks": [
      {
        "h": "How the model works",
        "p": [
          "A satellite sends data to a ground station, which forwards it to the network. The network pays the station operator for the contact time or the data. A satellite operator can earn for the imagery or the connectivity it provides."
        ],
        "table": {
          "head": [
            "Role",
            "Asset"
          ],
          "rows": [
            [
              "Satellite operator",
              "The satellite"
            ],
            [
              "Ground station",
              "The antenna and the site"
            ],
            [
              "Network",
              "The marketplace and the payments"
            ],
            [
              "Customer",
              "Buys the data or the connectivity"
            ]
          ]
        }
      },
      {
        "h": "The regulation",
        "p": [
          "Space communications need spectrum licences, ground station permissions and export controls. A ground station needs a site with a clear sky and a connection. The capital cost is high."
        ]
      },
      {
        "h": "The realistic view",
        "p": [
          "The sector is early. Check whether the network has actual satellites, customers and revenue or only a plan. Do not buy a ground station for a project without a contract and a licence."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are DePIN space and satellite networks?",
        "a": "A space DePIN uses satellites or ground stations to provide connectivity, Earth observation or navigation data, with tokens rewarding the operators. A ground station operator can host an antenna that communicates with satellites and earn for the data. The sector is capital-intensive and regulated, so most networks are early or partner with existing operators."
      },
      {
        "q": "Can I host a ground station?",
        "a": "It needs a licensed site, equipment and a clear sky. Check the network's requirements and the local permits."
      },
      {
        "q": "Is a space DePIN a good investment?",
        "a": "It is high risk and capital intensive, and most projects are early. Check the real satellites and revenue first."
      }
    ],
    "links": [
      {
        "h": "/qa/url-encode-percent20-vs-plus-query.html",
        "t": "Why does a signature break when %20 becomes +?",
        "d": "Why %20 and + break a signed URL"
      },
      {
        "h": "/qa/windows-fullwidth-halfwidth-hangul-wake.html",
        "t": "Why is my Korean keyboard typing full-width letters like ｗａｋｅ?",
        "d": "Full-width letters like ｗａｋｅ: the IME width switch"
      },
      {
        "h": "/qa/windows-0x800f0922-update-error.html",
        "t": "How do I fix Windows Update or .NET error 0x800f0922?",
        "d": "0x800f0922: the update error that is usually disk space"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-drone",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Robotics",
    "question": "How could drone DePIN networks work?",
    "shortQ": "A drone DePIN would let drone owners earn tokens for services such as aerial mapping, inspection or delivery. A customer posts a job, a drone operator accepts it, flies the mission and sends the data or completes the delivery. The operator is paid for the job. The obstacles are the airspace rules, the liability, the insurance and the proof that the work was done.",
    "title": "Drone DePIN Networks: Delivery, Mapping and Inspection | AutoCat",
    "desc": "A drone DePIN would let drone owners earn tokens for services such as aerial mapping, inspection or delivery.",
    "keywords": "crypto depin depin drone, depin robotics, drone depin networks",
    "lede": "A drone DePIN connects a customer with a drone operator. The flight rules and the insurance are the gate.",
    "short": [
      {
        "b": "Job posted.",
        "t": "A customer needs a flight or data. A drone DePIN connects a customer with a drone operator."
      },
      {
        "b": "Drone flies.",
        "t": "The operator completes the mission."
      },
      {
        "b": "Proof and pay.",
        "t": "The data or the delivery is verified."
      }
    ],
    "blocks": [
      {
        "h": "The use cases",
        "p": [
          "A drone can map a field, inspect a roof or a power line, or deliver a small package. The operator uses the drone, captures the data and uploads it to the network. The customer pays for the job."
        ],
        "table": {
          "head": [
            "Use case",
            "Requirement"
          ],
          "rows": [
            [
              "Aerial mapping",
              "A camera drone and a flight plan"
            ],
            [
              "Inspection",
              "A skilled pilot and a licence"
            ],
            [
              "Delivery",
              "A certified operator and insurance"
            ],
            [
              "Data sale",
              "A customer and a licence for the data"
            ]
          ]
        }
      },
      {
        "h": "The regulatory hurdle",
        "p": [
          "Drone flights are regulated by the civil aviation authority. A commercial flight needs a licence, a registered drone, an operator certificate and often a flight plan. Flying over people or in controlled airspace has stricter rules."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Check the network's customer demand, the pilot requirements, the insurance and the payment terms. A drone DePIN without real jobs is a hardware sale, not an income."
        ]
      }
    ],
    "faq": [
      {
        "q": "How could drone DePIN networks work?",
        "a": "A drone DePIN would let drone owners earn tokens for services such as aerial mapping, inspection or delivery. A customer posts a job, a drone operator accepts it, flies the mission and sends the data or completes the delivery. The operator is paid for the job. The obstacles are the airspace rules, the liability, the insurance and the proof that the work was done."
      },
      {
        "q": "Can I fly a drone for money without a licence?",
        "a": "Most countries require a commercial drone licence and insurance. Check the local rules."
      },
      {
        "q": "Who owns the aerial data?",
        "a": "The terms decide. The customer usually owns the data it paid for."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "How does a Token-2022 transfer fee take a cut out of every swap?",
        "d": "The Token-2022 transfer fee, priced"
      },
      {
        "h": "/qa/jwt-exp-nbf-timezone-utc-bug.html",
        "t": "Why does a JWT expire the instant it is issued?",
        "d": "Why a JWT expires the moment it is issued"
      },
      {
        "h": "/qa/json-bigint-precision-loss-javascript.html",
        "t": "Why do token amounts and cents drift in JavaScript?",
        "d": "Why token amounts drift in JavaScript"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-mesh-network",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Network",
    "question": "How do DePIN mesh networks route traffic?",
    "shortQ": "A mesh network connects devices directly, so each node relays traffic for its neighbors instead of going through a central tower. In a DePIN mesh, node owners are rewarded for the coverage and the traffic they relay. The routing decides the path based on the signal, the latency and the cost. The challenges are the capacity, the reliability and the incentives for the relay nodes.",
    "title": "DePIN Mesh Networks: Peer-to-Peer Routing | AutoCat",
    "desc": "A mesh network connects devices directly, so each node relays traffic for its neighbors instead of going through a central tower.",
    "keywords": "crypto depin depin mesh network, depin network, depin mesh networks",
    "lede": "A mesh network lets devices pass traffic to each other. A DePIN pays the nodes that relay and cover.",
    "short": [
      {
        "b": "Direct links.",
        "t": "Devices connect to nearby nodes. A mesh network lets devices pass traffic to each other."
      },
      {
        "b": "Relay.",
        "t": "Each node forwards traffic."
      },
      {
        "b": "Rewards.",
        "t": "Paid for the coverage and the relayed data."
      }
    ],
    "blocks": [
      {
        "h": "How a mesh routes",
        "p": [
          "A mesh network uses the devices as routers. A packet hops from one node to another until it reaches the internet gateway. The routing protocol chooses a path by the link quality, the hop count and the latency."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect"
          ],
          "rows": [
            [
              "Hops",
              "More latency"
            ],
            [
              "Signal",
              "A weak link lowers the speed"
            ],
            [
              "Node density",
              "More capacity"
            ],
            [
              "Reward",
              "Keeps the relay nodes online"
            ],
            [
              "Gateway",
              "The exit to the internet"
            ]
          ]
        }
      },
      {
        "h": "Why incentives matter",
        "p": [
          "In a DePIN, each relay node is owned by a person who needs a reason to keep it online. The network pays for the coverage and the traffic. Without a reward, a node may not relay a neighbor's traffic."
        ]
      },
      {
        "h": "The limits",
        "p": [
          "The capacity of a mesh is lower than a fiber or a cellular network, and the latency grows with the number of hops. It fits a low-bandwidth IoT or a community network more than a dense city."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do DePIN mesh networks route traffic?",
        "a": "A mesh network connects devices directly, so each node relays traffic for its neighbors instead of going through a central tower. In a DePIN mesh, node owners are rewarded for the coverage and the traffic they relay. The routing decides the path based on the signal, the latency and the cost. The challenges are the capacity, the reliability and the incentives for the relay nodes."
      },
      {
        "q": "Is a mesh network as fast as Wi-Fi?",
        "a": "No. It is usually slower and has more latency because the traffic hops. It is good for low-bandwidth devices."
      },
      {
        "q": "Can a node see my traffic?",
        "a": "The relay node can see the packets it forwards. Use encryption and a trusted network."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-jumper-lifi-bridge-route-failed.html",
        "t": "Why did my Jumper (LI.FI) bridge route fail, and what happens to my funds?",
        "d": "Jumper is a front end for LI.FI, which aggregates bridges and DEXes; a route fails when the quote expires, slippage is exceeded, an…"
      },
      {
        "h": "/qa/crypto-uniswap-insufficient-liquidity-route.html",
        "t": "Why does Uniswap say 'Insufficient liquidity for this trade'?",
        "d": "Uniswap routes only through pools that exist for the token pair and fee tier; a thin pool, a single-sided range or a swap too large for…"
      },
      {
        "h": "/qa/crypto-bridge-ibc-channel-transfer-route.html",
        "t": "How does a Cosmos IBC transfer pick a channel, and what is an IBC denom?",
        "d": "An IBC transfer sends tokens over a channel between two chains: you specify the destination chain and the source channel, or the wallet…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-routing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Network",
    "question": "How does a DePIN network route a request to the best node?",
    "shortQ": "A DePIN network routes a request by looking at the node's location, latency, price, reputation, capacity and uptime. The router picks the best match for the job or the user. A routing algorithm that only uses price can send traffic to a slow node; one that ignores reputation can trust a bad actor. The network publishes the routing rules and the metrics.",
    "title": "DePIN Routing: Choosing the Best Node | AutoCat",
    "desc": "A DePIN network routes a request by looking at the node's location, latency, price, reputation, capacity and uptime.",
    "keywords": "crypto depin depin routing, depin network, depin network route",
    "lede": "Routing picks which node serves a request. Latency, price and reputation decide who gets the work, so the metrics have to be honest.",
    "short": [
      {
        "b": "Metrics.",
        "t": "Location, latency, price and uptime. Routing picks which node serves a request."
      },
      {
        "b": "Scoring.",
        "t": "A reputation or a quality score."
      },
      {
        "b": "Selection.",
        "t": "The best match for the job."
      }
    ],
    "blocks": [
      {
        "h": "What the router considers",
        "p": [
          "The router collects metrics from each node: the latency to the user, the capacity, the price, the uptime and the past performance. It scores the nodes and picks the best for the request. A job with a large GPU may need a node with the right hardware."
        ],
        "table": {
          "head": [
            "Metric",
            "Why it matters"
          ],
          "rows": [
            [
              "Latency",
              "Speed for the user"
            ],
            [
              "Price",
              "Cost of the service"
            ],
            [
              "Capacity",
              "Can it handle the job"
            ],
            [
              "Reputation",
              "Past quality"
            ],
            [
              "Uptime",
              "Reliability"
            ],
            [
              "Location",
              "Closeness and jurisdiction"
            ]
          ]
        }
      },
      {
        "h": "Why routing is hard",
        "p": [
          "The metrics can be gamed. A node can fake a low latency or a high uptime. A reputation system and a random sample help. A router that always picks the cheapest node may send traffic to an unreliable one."
        ]
      },
      {
        "h": "What to check in a network",
        "p": [
          "Check whether the routing is transparent and whether the network audits the metrics. A diversified node set is more resilient than a single dominant provider."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a DePIN network route a request to the best node?",
        "a": "A DePIN network routes a request by looking at the node's location, latency, price, reputation, capacity and uptime. The router picks the best match for the job or the user. A routing algorithm that only uses price can send traffic to a slow node; one that ignores reputation can trust a bad actor. The network publishes the routing rules and the metrics."
      },
      {
        "q": "Can a node cheat on its metrics?",
        "a": "Yes, if the metrics are self-reported. A challenge and a random check reduce the risk."
      },
      {
        "q": "Does the router always choose the cheapest node?",
        "a": "A good router balances price with quality. A purely price-based router can deliver a poor service."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-split-route-multiple-pools.html",
        "t": "Why does Jupiter split my swap across several pools instead of using one?",
        "d": "Jupiter splits a swap across several pools because no single pool can fill a large order at the best price: it compares routes across…"
      },
      {
        "h": "/qa/http-304-no-body-conditional-request.html",
        "t": "Why does a 304 response have no body?",
        "d": "Why a 304 carries no body"
      },
      {
        "h": "/qa/node-fetch-timeout-abortsignal.html",
        "t": "Why does fetch never time out?",
        "d": "fetch has no timeout until you give it one"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-storage-sharding",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Storage",
    "question": "What is erasure coding and sharding in DePIN storage?",
    "shortQ": "DePIN storage splits a file into many encrypted fragments and stores them across many nodes. Erasure coding adds redundancy so the file can be rebuilt from a subset of the fragments even if some nodes fail. Sharding divides the data so no single node has the whole file. The client encrypts the file before upload, so the nodes store only ciphertext.",
    "title": "DePIN Storage: Erasure Coding and Sharding | AutoCat",
    "desc": "DePIN storage splits a file into many encrypted fragments and stores them across many nodes.",
    "keywords": "crypto depin depin storage sharding, depin storage, erasure coding sharding",
    "lede": "DePIN storage does not put a whole file on one disk. It splits it into pieces and spreads them across many nodes with redundancy.",
    "short": [
      {
        "b": "Split the file.",
        "t": "The data is divided into fragments. DePIN storage does not put a whole file on one disk."
      },
      {
        "b": "Erasure coding.",
        "t": "Extra fragments allow recovery."
      },
      {
        "b": "Client-side encryption.",
        "t": "Nodes store only ciphertext."
      }
    ],
    "blocks": [
      {
        "h": "How the split works",
        "p": [
          "The client takes a file, encrypts it and splits it into fragments. An erasure code adds parity fragments. The network distributes the fragments to different nodes. No single node has enough to read the file."
        ],
        "table": {
          "head": [
            "Component",
            "Purpose"
          ],
          "rows": [
            [
              "Encryption",
              "Privacy from the nodes"
            ],
            [
              "Shards",
              "Distribute the data"
            ],
            [
              "Parity fragments",
              "Recovery after a node failure"
            ],
            [
              "Repair",
              "Recreate a lost fragment"
            ],
            [
              "Client key",
              "Needed to read the file"
            ]
          ]
        }
      },
      {
        "h": "Why erasure coding helps",
        "p": [
          "Erasure coding lets the client rebuild the file from any enough fragments, so a few failed nodes do not lose the data. The trade-off is more storage overhead. The redundancy is set by the plan: more parity means more resilience."
        ]
      },
      {
        "h": "What the client should check",
        "p": [
          "Check how many nodes hold the fragments, the redundancy level and the repair process. The client holds the key; if the key is lost, the data is lost. Read the terms for the storage duration and the renewal."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is erasure coding and sharding in DePIN storage?",
        "a": "DePIN storage splits a file into many encrypted fragments and stores them across many nodes. Erasure coding adds redundancy so the file can be rebuilt from a subset of the fragments even if some nodes fail. Sharding divides the data so no single node has the whole file. The client encrypts the file before upload, so the nodes store only ciphertext."
      },
      {
        "q": "Can a node read my file?",
        "a": "No, if the client encrypts it before upload. The node sees only encrypted fragments."
      },
      {
        "q": "What happens if I lose my encryption key?",
        "a": "The data cannot be decrypted. The network cannot recover the key."
      }
    ],
    "links": [
      {
        "h": "/qa/localstorage-quota-exceeded.html",
        "t": "Why does Local Storage throw QuotaExceededError, and how do I fix it?",
        "d": "localStorage QuotaExceededError: the limit and the fix"
      },
      {
        "h": "/qa/crypto-ton-storage-fee-wallet-frozen.html",
        "t": "Why is my TON wallet frozen or inactive, and how do I unfreeze it with storage fees?",
        "d": "Every TON account pays a storage fee from its own balance; if the balance runs too low to cover it the account becomes frozen, and sending…"
      },
      {
        "h": "/qa/crypto-eth-eip-1153-transient-storage.html",
        "t": "What is EIP-1153 transient storage (TSTORE and TLOAD), and why does it cost 100 gas?",
        "d": "EIP-1153 adds TSTORE (opcode 0x5d) and TLOAD (0x5c), storage that is readable and writable during one transaction at 100 gas each and is…"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-qos",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Quality",
    "question": "How is quality of service measured on a DePIN network?",
    "shortQ": "A DePIN network measures quality of service with latency, bandwidth, uptime, success rate, proof validity and user ratings. The metrics are collected by the network or a verifier and used to score the node and adjust the reward. A node with a poor score earns less or is excluded. The metrics need to be tamper-resistant, because a node can report a better result than it delivers.",
    "title": "DePIN Quality of Service: How It Is Measured | AutoCat",
    "desc": "A DePIN network measures quality of service with latency, bandwidth, uptime, success rate, proof validity and user ratings.",
    "keywords": "crypto depin depin qos, depin quality, quality service measured",
    "lede": "Quality of service is the network's report card for a node. Latency, uptime and valid proofs decide the reward.",
    "short": [
      {
        "b": "Latency and speed.",
        "t": "How fast the node serves. Quality of service is the network's report card for a node."
      },
      {
        "b": "Uptime and success.",
        "t": "How often it works."
      },
      {
        "b": "Proof quality.",
        "t": "Valid data or audit results."
      }
    ],
    "blocks": [
      {
        "h": "The metrics",
        "p": [
          "The network measures the response time, the bandwidth, the uptime, the success rate of the jobs and the validity of the proofs. A user rating or a random check adds a quality signal. The metrics are rolled into a score that affects the reward and the selection."
        ],
        "table": {
          "head": [
            "Metric",
            "How measured"
          ],
          "rows": [
            [
              "Latency",
              "A probe from several locations"
            ],
            [
              "Uptime",
              "Heartbeat and audit logs"
            ],
            [
              "Success rate",
              "Job outcomes"
            ],
            [
              "Proof validity",
              "Challenge or audit"
            ],
            [
              "User rating",
              "Feedback after a job"
            ],
            [
              "Bandwidth",
              "Measured traffic"
            ]
          ]
        }
      },
      {
        "h": "How they are collected",
        "p": [
          "Some metrics are self-reported by the node; others are measured by the user or a verifier. A challenge and a sample can compare the claims with the observed performance. The scoring rules should be published."
        ]
      },
      {
        "h": "How to avoid gaming",
        "p": [
          "The network should not rely only on self-reported metrics. A random verifier, a stake and a reputation reduce the chance of gaming. A node should monitor its own metrics and fix a bottleneck before the score drops."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is quality of service measured on a DePIN network?",
        "a": "A DePIN network measures quality of service with latency, bandwidth, uptime, success rate, proof validity and user ratings. The metrics are collected by the network or a verifier and used to score the node and adjust the reward. A node with a poor score earns less or is excluded. The metrics need to be tamper-resistant, because a node can report a better result than it delivers."
      },
      {
        "q": "Can a node fake a good score?",
        "a": "A self-reported score can be faked. A random challenge and a user rating make it harder."
      },
      {
        "q": "How often is the score updated?",
        "a": "It depends on the network, often daily or per epoch. Check the reward period."
      }
    ],
    "links": [
      {
        "h": "/qa/cors-preflight-options-403-404-fix.html",
        "t": "Why does a CORS preflight come back 404 or 403?",
        "d": "Why the OPTIONS preflight returns 404 or 403"
      },
      {
        "h": "/qa/solana-priority-fee-cu-limit-explained.html",
        "t": "How is a Solana priority fee calculated, and why does a high CU limit overpay?",
        "d": "How a Solana priority fee is calculated"
      },
      {
        "h": "/qa/http-429-retry-after-header-handling.html",
        "t": "How should a client read a 429 Retry-After header?",
        "d": "Reading Retry-After: seconds or a date"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-sla",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Legal",
    "question": "What is an SLA on a DePIN network?",
    "shortQ": "A service level agreement (SLA) defines the quality a DePIN provider promises, such as uptime, latency or capacity, and the remedy if it is not met. On a decentralized network the operator may be anonymous or a small business, so the SLA may be enforced by a code-based recourse, a stake or an insurance pool rather than a contract. Read the terms to see who is responsible if the service fails.",
    "title": "SLA for DePIN Services: What It Covers | AutoCat",
    "desc": "A service level agreement (SLA) defines the quality a DePIN provider promises, such as uptime, latency or capacity, and the remedy if it is not met.",
    "keywords": "crypto depin depin sla, depin legal, depin network",
    "lede": "An SLA is the promise about uptime and quality and the remedy if it is broken. On a DePIN, the remedy is often a staked penalty.",
    "short": [
      {
        "b": "The promise.",
        "t": "Uptime, latency or capacity. An SLA is the promise about uptime and quality and the remedy if it is broken."
      },
      {
        "b": "The remedy.",
        "t": "A refund, a credit or a slashed stake."
      },
      {
        "b": "The responsible party.",
        "t": "The operator, the network or an insurer."
      }
    ],
    "blocks": [
      {
        "h": "What an SLA should define",
        "p": [
          "An SLA states the service level, how it is measured, the reporting and the remedy if the level is missed. It may exclude scheduled maintenance and force majeure. The remedy can be a service credit, a refund or a penalty."
        ],
        "table": {
          "head": [
            "SLA element",
            "What to define"
          ],
          "rows": [
            [
              "Service level",
              "Uptime, latency or capacity"
            ],
            [
              "Measurement",
              "How and where it is measured"
            ],
            [
              "Remedy",
              "Credit, refund or slashed stake"
            ],
            [
              "Exclusions",
              "Maintenance and force majeure"
            ],
            [
              "Responsible party",
              "Operator, network or insurer"
            ],
            [
              "Dispute",
              "How a claim is handled"
            ]
          ]
        }
      },
      {
        "h": "How it is enforced on-chain",
        "p": [
          "On a DePIN, the SLA can be enforced by a stake that is slashed if the proof fails, a service credit from the escrow or an insurance pool. The network's code defines the measurement and the penalty."
        ]
      },
      {
        "h": "What a business buyer should check",
        "p": [
          "A business buyer should check who is liable if the service fails, the dispute process, the data location and the regulatory status. A decentralized network with many small operators may not offer the same legal recourse as a central cloud."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an SLA on a DePIN network?",
        "a": "A service level agreement (SLA) defines the quality a DePIN provider promises, such as uptime, latency or capacity, and the remedy if it is not met. On a decentralized network the operator may be anonymous or a small business, so the SLA may be enforced by a code-based recourse, a stake or an insurance pool rather than a contract. Read the terms to see who is responsible if the service fails."
      },
      {
        "q": "Is a staked SLA as good as a contract?",
        "a": "It is a code-based remedy. It can be fast and objective, but it depends on the measurement and the stake size."
      },
      {
        "q": "What if the operator disappears?",
        "a": "The stake or the insurance pool may cover the loss. Check the recourse before relying on the service."
      }
    ],
    "links": [
      {
        "h": "/qa/http-502-bad-gateway-vs-504-timeout.html",
        "t": "When a gateway returns 502 or 504, what actually failed?",
        "d": "502 vs 504: which side failed"
      },
      {
        "h": "/qa/utf8-bom-excel-garbled-korean-csv.html",
        "t": "Why does Excel garble a UTF-8 CSV that has no BOM?",
        "d": "Why Excel garbles a UTF-8 CSV"
      },
      {
        "h": "/qa/semver-caret-vs-tilde-0x-versions.html",
        "t": "Why do ^ and ~ give the same range on 0.2.3 but not on 0.0.3?",
        "d": "Why ^ and ~ split only at 0.0.z"
      }
    ]
  },
  {
    "slug": "crypto-depin-depin-asset-tokenization",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "DePIN · Tokenization",
    "question": "How are DePIN hardware and network assets tokenized?",
    "shortQ": "A DePIN project can tokenize a piece of hardware, such as a hotspot, a GPU or a charger, so that investors own the machine and receive its rewards. The token can represent a share of the device's income or the ownership of a fleet. The risks are the operator's performance, the hardware's useful life and the legality of the token as a security. Read whether the token is a share of the asset or only a reward point.",
    "title": "Tokenizing DePIN Hardware: Ownership and Rewards | AutoCat",
    "desc": "A DePIN project can tokenize a piece of hardware, such as a hotspot, a GPU or a charger, so that investors own the machine and receive its rewards.",
    "keywords": "crypto depin depin asset tokenization, depin tokenization, depin hardware network",
    "lede": "A tokenized device turns a machine's rewards into a tradeable token. The investor's return depends on the operator's performance.",
    "short": [
      {
        "b": "The device.",
        "t": "A hotspot, a GPU or a charger. A tokenized device turns a machine's rewards into a tradeable token."
      },
      {
        "b": "Token.",
        "t": "A share of the income or the asset."
      },
      {
        "b": "Operator.",
        "t": "The person or company that runs it."
      }
    ],
    "blocks": [
      {
        "h": "How the tokenization works",
        "p": [
          "The project buys or finances a fleet of devices and issues a token that represents a share of the rewards or the ownership. The operators run the devices and send the rewards to the project, which distributes them to the token holders. The token can trade on a secondary market."
        ],
        "table": {
          "head": [
            "Token type",
            "What it represents"
          ],
          "rows": [
            [
              "Revenue share token",
              "A share of the device's rewards"
            ],
            [
              "Asset ownership token",
              "A share of the hardware"
            ],
            [
              "Utility or points",
              "A right to use or a reward"
            ],
            [
              "NFT device",
              "A unique machine and its data"
            ],
            [
              "Fund share",
              "A share in a fleet or a fund"
            ]
          ]
        }
      },
      {
        "h": "The operator and the investor",
        "p": [
          "The investor's return depends on the operator's uptime, the demand and the token price. The hardware wears out and may become obsolete. The operator's incentive should be aligned with the investor's, and the reports should be verifiable."
        ]
      },
      {
        "h": "The legal question",
        "p": [
          "If the token promises a financial return from the team's efforts, it may be a security in many jurisdictions. Check the legal advice, the custodian of the hardware, the reporting and the exit. Do not confuse a reward point with an ownership share."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are DePIN hardware and network assets tokenized?",
        "a": "A DePIN project can tokenize a piece of hardware, such as a hotspot, a GPU or a charger, so that investors own the machine and receive its rewards. The token can represent a share of the device's income or the ownership of a fleet. The risks are the operator's performance, the hardware's useful life and the legality of the token as a security. Read whether the token is a share of the asset or only a reward point."
      },
      {
        "q": "Can I own the hardware and earn directly?",
        "a": "Yes, many DePIN networks let you run your own device. A tokenized fleet lets investors fund the hardware without operating it."
      },
      {
        "q": "Is a revenue-share token a security?",
        "a": "It may be, depending on the promises and the jurisdiction. Get legal advice before offering one."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hardware-wallet-contract-data-disabled.html",
        "t": "Why does my hardware wallet say contract data or blind signing is disabled?",
        "d": "The Ethereum app keeps clear-signing and blind-signing switches off until you enable them on the device"
      },
      {
        "h": "/qa/solana-phantom-hardware-ledger-usb-hid.html",
        "t": "Why won't Phantom detect my Ledger over USB (HID) on Chrome or Firefox?",
        "d": "Phantom talks to a Ledger through the browser's WebHID API, so it needs a Chromium browser, the Solana app open on the device and…"
      },
      {
        "h": "/qa/crypto-hw-lost-hardware-wallet-seed-recovery.html",
        "t": "I lost my hardware wallet — how do I get my crypto back?",
        "d": "The device is not the wallet; the recovery seed phrase is: buy a genuine new hardware wallet from the official vendor, choose restore from…"
      }
    ]
  }
];
