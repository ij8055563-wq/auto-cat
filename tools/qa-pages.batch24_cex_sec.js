#!/usr/bin/env node
/* =====================================================================
   Batch 24 (2026-12-21): one hundred crypto answers — exchange
   deposit/withdrawal/KYC/API questions, account and wallet security,
   hardware wallets, and scams. Wired into qa-pages.data.js (700 -> 800).

   Slugs use the four prefixes crypto-cex-*, crypto-sec-*, crypto-hw-*
   and crypto-scam-*, disjoint from the batch on chain/bridge slugs
   (crypto-btc-*, crypto-eth-*, crypto-l2-*, crypto-bridge-*) and the
   solana-* batch. Object schema matches tools/qa-pages.batch21_crypto_2.js.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-cex-binance-api-key-inactive-deleted",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · API Keys",
    "question": "Why did my Binance API key stop working or disappear?",
    "shortQ": "Binance.com no longer strips trading permission just for a 90-day pause — that 2021 rule ended on 24 October 2023 — so a key that stops working is usually blocked by its IP whitelist (error -2015), by a permission that is not ticked, by an account security change, or because it was deleted; Binance.US still resets inactive non-whitelisted keys to read-only after 90 days",
    "title": "Binance API Key Stopped Working or Deleted: Why | AutoCat",
    "desc": "A Binance API key that suddenly fails is usually an IP whitelist mismatch or a missing permission, not a 90-day expiry; Binance.com ended that rule in 2023.",
    "keywords": "binance api key expired, binance api key deleted, binance api -2015, binance api key permission, binance api 90 days, binance api key inactive, binance api key ip whitelist",
    "lede": "Anyone who has run a bot against Binance has read that the API key disappears after 90 quiet days. That comes from a 2021 Binance.com rule that removed trading permission after 90 days on keys without a whitelisted IP — and Binance marked it no longer applicable as of 24 October 2023. Binance.com's current API help lists no inactivity deletion. When a key fails today, the cause is almost always in the key's own settings: the IP whitelist, the permission tick boxes, a security change on the account, or a key that was simply deleted.",
    "short": [
      {
        "b": "The old 90-day rule is gone.",
        "t": "Binance.com's 2021 rule that took trading permission off keys without whitelisted IPs was withdrawn on 24 October 2023, so a Binance.com key is not removed for sitting idle."
      },
      {
        "b": "An IP whitelist mismatch returns -2015.",
        "t": "A key bound to one server address fails every signed call with error -2015 the moment the server's outbound IPv4 changes, while public market-data endpoints may keep answering."
      },
      {
        "b": "Permissions and security edits look like expiry.",
        "t": "An unticked Spot & Margin Trading or Withdrawals box, a key deleted in API Management, or a reset after an account security change all produce the same 'invalid key' response."
      }
    ],
    "blocks": [
      {
        "h": "Where the 'expired API key' idea comes from",
        "p": [
          "A Binance.com announcement in July 2021 said keys created without IP restrictions would lose trading permission after 90 days of inactivity. Binance's API update later listed that rule as no longer applicable from 24 October 2023, and the API FAQ now mentions only purges of long-inactive pre-2018 accounts and deletion when an account is disabled. Binance.US is different: its help centre still says API key permissions are reset to read-only for inactive keys that are unused for 90 days and not secured by IP whitelisting.",
          "Because so many blog posts and bot manuals repeat the old 90-day figure, people recreate keys that are actually fine. Check the response code first. Binance answers a signed request with a specific error, and the error tells you whether it is the key, the IP, or the permission."
        ],
        "table": {
          "head": [
            "What you see",
            "Likely cause",
            "What to do"
          ],
          "rows": [
            [
              "Error -2015: Invalid API-key, IP, or permissions for action",
              "The request's source IP is not on the key's whitelist, or the key was disabled",
              "Check the server's outbound IPv4 and add it to the key in API Management"
            ],
            [
              "Public market data loads, signed orders fail",
              "Public endpoints need no key; private endpoints check it",
              "Treat it as a key, IP or permission problem, not a Binance outage"
            ],
            [
              "The bot worked until the VPS was rebuilt",
              "The new machine sends from a different outbound IP",
              "Whitelist the new IPv4 before starting the bot again"
            ],
            [
              "The key is missing from API Management",
              "Deleted by you, a teammate, or during an account security change",
              "Create a new key; an old key and its secret cannot be recovered"
            ],
            [
              "A Binance.US key turned read-only",
              "Inactive non-whitelisted keys are reset after 90 days there",
              "Re-enable the permission or create a key with an IP whitelist"
            ]
          ]
        }
      },
      {
        "h": "Checking the key before you recreate it",
        "p": [
          "Open API Management in the Binance account and look at one key: its IP restriction, its permission check boxes, and whether it still exists. On the server side, print the outbound IPv4 address Binance will see — a host can have one address for curl and another for the bot if an IPv6 route or proxy is involved. Withdrawals require an IP whitelist on Binance, so a trading key should never carry withdrawal permission anyway.",
          "If the key is gone, create a new one, copy the secret once (it is shown only at creation), and turn off everything the bot does not use. A failed key is a good moment to check recent orders and withdrawals for anything you did not send."
        ],
        "code": {
          "lines": [
            "# 1) which IPv4 does the server show Binance?",
            "curl -4 -s https://ifconfig.me ; echo",
            "",
            "# 2) compare with the IP whitelist shown in Binance API Management",
            "",
            "# 3) typical signed-response errors:",
            "#    -2015 Invalid API-key, IP, or permissions for action",
            "#    -2014 API-key format invalid",
            "#    -1022 Signature for this request is not valid",
            "",
            "# 4) recreate when the key is gone:",
            "#    API Management -> Create API -> tick only what the bot needs",
            "#    -> keep Enable Withdrawals off -> restrict to the server IPv4",
            "#    -> copy the secret once and store it in a secret manager"
          ]
        }
      },
      {
        "h": "Keeping a key alive and limited",
        "p": [
          "A key that is restricted to one IPv4 and one permission cannot be used from a random host even if it leaks. Use a separate key per server or bot so one compromised host can be cut off without breaking the others, and rotate keys whenever a machine is retired or a secret might have been pasted into a chat. Alert on -2015 and -2014 in the bot's log so an IP change is noticed the hour it happens rather than at the next rebalance.",
          "If the old key and secret were ever shared in a forum, a screenshot or a public repository, stop reading the error as an outage: delete the key first, check the account's API activity, and enable a withdrawal address whitelist for any funds still on the exchange."
        ],
        "ul": [
          "<b>Whitelist the server IP.</b> Fix the outbound IPv4 or move the bot to a host with a stable address, then add it to the key.",
          "<b>Leave withdrawals off.</b> A trading bot need only Spot & Margin Trading; withdrawal permission turns a leaked key into a theft.",
          "<b>One key per host.</b> Separate keys let you revoke a single machine and show which service made each call.",
          "<b>Alert on -2015.</b> Log the error code so an IP change is caught before the bot silently stops trading."
        ],
        "warn": "If the key may have leaked, delete it in API Management before investigating why it stopped working. Anyone who holds the key and secret can trade on the account, and Binance cannot restore a deleted key or show its secret again."
      }
    ],
    "faq": [
      {
        "q": "Why does Binance say my API key expired?",
        "a": "On Binance.com the old 90-day rule was withdrawn on 24 October 2023 and the API help lists no inactivity expiry. A key that stopped working is normally blocked by its IP whitelist (error -2015), has a permission unticked, or was deleted after a security change."
      },
      {
        "q": "What does Binance error -2015 mean?",
        "a": "-2015 means Invalid API-key, IP, or permissions for action. The request came from an IP that is not on the key's whitelist, the key is disabled, or the required permission such as Spot & Margin Trading is not enabled for it."
      },
      {
        "q": "Does Binance delete API keys after 30 or 90 days of inactivity?",
        "a": "Binance.com's API FAQ lists no inactivity deletion; the widely quoted 90-day figure refers to the 2021 rule that ended in 2023. Binance.US is the venue that still resets inactive non-whitelisted keys to read-only after 90 days. Check API Management directly."
      },
      {
        "q": "I lost the API secret — can I see it again?",
        "a": "No. Binance shows the secret only once, when the key is created. Delete the old key in API Management and create a new one; if the old key had a leaked secret, deleting it also cuts off anyone who copied it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchange-api-key-ip-whitelist-error.html",
        "t": "Exchange API key IP whitelist error",
        "d": "Why an IP-restricted key fails as soon as the server's address changes."
      },
      {
        "h": "/qa/crypto-cex-binance-api-2015-invalid-apikey-ip.html",
        "t": "Binance -2015 invalid API-key error",
        "d": "The IP, key and permission causes behind Binance's -2015 response."
      },
      {
        "h": "/qa/crypto-sec-leaked-api-key-response.html",
        "t": "Leaked API key: what to do first",
        "d": "How to revoke a key, check activity and lock the account down."
      }
    ]
  },
  {
    "slug": "crypto-cex-binance-deposit-address-changed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Deposits",
    "question": "Why does Binance give me a new deposit address for the same coin?",
    "shortQ": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses after a window or a wallet change, so an address saved last month can be marked expired, while a deposit sent to an old address may need manual recovery — always copy the current address from the Deposit page and check the network and memo",
    "title": "Binance Deposit Address Changed or Expired: Why | AutoCat",
    "desc": "Binance can rotate or expire a deposit address for a coin and network, so a saved address may stop working. Copy the current address and check the network and memo.",
    "keywords": "binance deposit address changed, binance deposit address expired, binance new deposit address, binance deposit address invalid, binance generate new address, binance deposit network memo",
    "lede": "A deposit address on an exchange is not like a bank account number that stays the same for life. On Binance the address is tied to a coin, a network and the wallet the exchange uses for that network, and for some assets the exchange rotates addresses or expires them after a period. A screenshot, a saved address in a wallet, or an old withdrawal record from last month may therefore no longer be the address Binance wants you to use.",
    "short": [
      {
        "b": "Coin plus network decides the address.",
        "t": "Binance issues a different deposit address for the same coin on different networks, and on the wrong network a deposit may be lost or require a manual credit request."
      },
      {
        "b": "Addresses can expire or rotate.",
        "t": "Some networks show 'address expired, generate a new one' after a window, and wallet maintenance can change the deposit address attached to your account."
      },
      {
        "b": "The Deposit page is the source of truth.",
        "t": "Copy the address and memo shown on the Deposit page right before sending; never reuse an address from an old withdrawal or a chat screenshot."
      }
    ],
    "blocks": [
      {
        "h": "Why an exchange address is not yours forever",
        "p": [
          "An exchange holds customer funds in large pooled wallets and derives a deposit address per user for each network. When the venue migrates a wallet, changes its node provider or runs a wallet maintenance, the address generated for a coin can change. For a few chains the exchange also puts a time limit on an address and asks you to generate a new one, a policy that shows up on the Deposit page as an expired address warning.",
          "That is different from a self-custody wallet where the same seed always restores the same addresses. If you keep a book of exchange deposit addresses, treat every entry as valid only for the network and the venue it came from, and re-copy it whenever the venue says the address is new."
        ],
        "table": {
          "head": [
            "What you see",
            "Why it happens",
            "What to do"
          ],
          "rows": [
            [
              "Deposit page shows a different address than last time",
              "The wallet or network was rotated or the address window expired",
              "Use the address currently shown and ignore the saved one"
            ],
            [
              "The withdrawal form says the address is invalid",
              "Old or wrong-network address",
              "Go back to the Deposit page and copy the address for the exact network"
            ],
            [
              "Deposit is missing and the tx is confirmed",
              "Sent to an old address, wrong network, or without the memo/tag",
              "Open a deposit credit request with the tx hash right away"
            ],
            [
              "A coin has an address plus a memo or tag",
              "Some networks share one address and identify users by the memo",
              "Copy both the address and the memo exactly"
            ]
          ]
        }
      },
      {
        "h": "Before you send: the 30-second check",
        "p": [
          "Open Binance, choose Deposit, pick the coin and then the exact network — not just the coin name. Copy the address with the copy button rather than photographing the screen, and if a memo, tag or comment is shown, copy that too. Send a small test amount first on an address or network you have not used before, confirm it arrives, then send the rest.",
          "If you are moving funds from another exchange, the sender's withdrawal page must offer the same network name that Binance lists. When two networks share a coin symbol, a mismatch such as USDT-TRC20 against USDT-ERC20 is a wrong-network send, not a delayed deposit."
        ],
        "code": {
          "lines": [
            "# before every exchange deposit:",
            "#   1) coin:      e.g. USDT",
            "#   2) network:   the exact name Binance shows for this address",
            "#   3) address:   copy with the copy button, not from a photo",
            "#   4) memo/tag:  copy too if the form shows one",
            "#   5) send a small test first on a new address or network",
            "#   6) confirm it is credited before sending the rest",
            "",
            "# on Binance's Deposit page an expired address shows",
            "# a notice to generate a new one - always generate it"
          ]
        }
      },
      {
        "h": "If you already sent to an old address",
        "p": [
          "Save the transaction hash and the exact address you sent to, and open a deposit credit request through Binance support as soon as possible. A deposit to an address that belonged to your own account often can be recovered manually for a fee, and the support agent will ask for the tx hash and screenshots. A deposit sent to a completely wrong address or to a smart contract that does not support the coin is usually not recoverable, so the check before sending matters far more than the support ticket after.",
          "Beware of anyone who contacts you first offering to fix a missing Binance deposit for a fee; Binance support never asks you to send crypto to unlock a deposit, and such messages are scams."
        ],
        "ul": [
          "<b>Copy from the app.</b> The Deposit page is the only current source of the address, network and memo.",
          "<b>Re-read the network.</b> The same coin on another network is a different asset to the exchange.",
          "<b>Test small.</b> A tiny test transfer shows whether the address and memo are right before the large one.",
          "<b>Act fast if wrong.</b> Open a deposit credit request with the tx hash; keep every screenshot."
        ],
        "warn": "A deposit address found in an old withdrawal email, a Telegram message or a screenshot is not proof of anything. Only the address shown in your own logged-in Deposit page right now should be used."
      }
    ],
    "faq": [
      {
        "q": "Why does Binance show a different deposit address than before?",
        "a": "Binance ties the address to the coin, the network and its current wallet. When the network wallet is changed or an address expires, the Deposit page shows a new address and the old one should no longer be used."
      },
      {
        "q": "I sent USDT to an expired Binance deposit address — what happens?",
        "a": "Open a deposit credit request in Binance support with the transaction hash, the address and the network. Deposits to an old address of your own account can often be credited manually for a fee, but not every case is recoverable."
      },
      {
        "q": "Can I reuse the same Binance deposit address every time?",
        "a": "Only while the Deposit page still shows that address for the coin and network. Never reuse an address from an old email or withdrawal record because it may belong to a rotated wallet or a different network."
      },
      {
        "q": "Why does the exchange ask for a memo or tag as well as the address?",
        "a": "On shared-address networks the memo identifies which customer the deposit belongs to. An address without its memo can be credited late or need manual recovery even though the address itself was right."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchange-deposit-memo-tag-missing.html",
        "t": "Exchange deposit memo or tag missing",
        "d": "What happens when a shared-address deposit arrives without its memo."
      },
      {
        "h": "/qa/crypto-usdt-sent-wrong-network-recovery.html",
        "t": "USDT sent on the wrong network",
        "d": "Why a wrong-network deposit is different from a delayed one."
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Deposit still confirming",
        "d": "How many confirmations an exchange waits for and when to worry."
      }
    ]
  },
  {
    "slug": "crypto-cex-binance-kyc-reverification-required",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · KYC",
    "question": "Why is Binance asking me to verify my identity again?",
    "shortQ": "Exchanges re-run identity checks when a document expires, when the account's name or details do not match the ID, after a risk review triggered by unusual logins or transactions, or before raising limits — the account stays limited until the check passes, and the new photo, liveness video and address document must match the name already on the account",
    "title": "Binance Asking for Identity Verification Again: Why | AutoCat",
    "desc": "Binance re-verifies identity when an ID expires, details mismatch, a risk review is triggered or limits rise. The account stays limited until the new check passes.",
    "keywords": "binance verify identity again, binance kyc expired, binance re verification, binance identity verification required, binance kyc renewal, binance account verified but asked again",
    "lede": "An account that was verified years ago is not verified forever. Identity documents expire, names change, and exchanges periodically re-check customers under anti-money-laundering rules. Binance can also open a review on its own when it sees something unusual — a login from a new country, a large withdrawal, a bank transfer that does not match the account name — and limit withdrawals or trading until the same customer proves they are still the account holder.",
    "short": [
      {
        "b": "Expired or unreadable documents.",
        "t": "A passport or ID card with a past expiry date, or one whose photo has degraded, has to be replaced; the exchange cannot rely on an expired document."
      },
      {
        "b": "Risk reviews are triggered by behaviour.",
        "t": "New-country logins, large deposits or withdrawals, bank details that do not match the registered name, or a complaint can put an account into review and re-verification."
      },
      {
        "b": "The new check must match the account name.",
        "t": "The face, ID and address document must belong to the same person whose name is registered; a nickname, romanisation difference or new surname blocks the check."
      }
    ],
    "blocks": [
      {
        "h": "What triggers a re-verification request",
        "p": [
          "Binance runs identity verification in tiers, and a request to verify again usually arrives as a notification that the account is limited until the check is complete. The common triggers are an expiring ID document, a liveness check that failed the first time, a change of residency or tax country, or an account that has grown past a limit tier. A security event — a password reset, a new device, a SIM change — can also prompt a fresh check before withdrawals are allowed.",
          "Because Binance operates in many countries, the document list and the wording of the request differ by region and by account status. The request screen in the app or on the website is the authoritative list: it names the document type, the selfie or video step, and any proof of address it wants."
        ],
        "table": {
          "head": [
            "Reason for the new request",
            "What Binance shows",
            "What to prepare"
          ],
          "rows": [
            [
              "ID document expired",
              "Document verification",
              "A currently valid passport or national ID in the same name"
            ],
            [
              "Liveness / selfie failed",
              "Face verification retry",
              "Good light, no hat or glasses, camera following the prompts"
            ],
            [
              "New country or address",
              "Proof of address",
              "Utility bill or bank statement dated within the last few months"
            ],
            [
              "Large withdrawal or deposit",
              "Source of funds / review",
              "Bank statement or payslip showing where the funds came from"
            ],
            [
              "Name mismatch with bank",
              "Identity mismatch notice",
              "Fix the name in the bank or use an account in the registered name"
            ]
          ]
        }
      },
      {
        "h": "Passing the check the first time",
        "p": [
          "Use the same device and the same network you normally use for the account, and complete the steps in one sitting if you can. Photograph the original document on a plain dark background with all four corners in frame, avoid glare on the security foil, and do not cover any part of the text. When the app asks for a selfie or a short video, stay in good light and follow the on-screen prompt.",
          "If the account name is written in Latin letters and your ID is in another script, make sure the romanisation matches what you entered at sign-up. A small mismatch such as an extra middle name is the most common reason a resubmission fails twice in a row."
        ],
        "code": {
          "lines": [
            "# checklist before submitting a re-verification:",
            "#   - ID is not expired and all corners are visible, no glare",
            "#   - name on ID matches the account name letter for letter",
            "#   - romanisation matches the name given at sign-up",
            "#   - address document is dated within the period requested",
            "#   - selfie in good light, face fills the frame, no hat/glasses",
            "#   - one device, one stable connection, submit in one session",
            "",
            "# if rejected, read the exact rejection line before retrying;",
            "# the reason is shown in the verification screen or email"
          ]
        }
      },
      {
        "h": "While the account is limited",
        "p": [
          "Treat the limit as temporary and do not move funds through a second account, a friend's account or a VPN to work around it. A second account under the same identity usually fails matching and can cause both accounts to be restricted. If the request is about source of funds, answer it with the actual documents that show the origin of the deposits rather than a written explanation alone.",
          "Support requests to re-verify never ask for your password, your 2FA code or your wallet seed. Messages that do are phishing, even when they look like they come from Binance."
        ],
        "ul": [
          "<b>Use the official app or site.</b> Start the check from the notification or the Verification page inside the account.",
          "<b>Match the name exactly.</b> A legal name change means updating the account name first, with evidence.",
          "<b>One attempt at a time.</b> Wait for the rejection reason before resubmitting so attempts are not wasted.",
          "<b>Never share codes.</b> Binance staff never ask for your password, 2FA code or seed phrase."
        ],
        "warn": "Any message saying you must pay a fee or send crypto to 'unlock' a limited Binance account is a scam. Binance re-verification is free and is always finished inside the official app or website."
      }
    ],
    "faq": [
      {
        "q": "Why does Binance ask me to verify my identity again after I was already verified?",
        "a": "Binance re-checks identity when a document expires, when a risk review is triggered by unusual logins, large transfers or a name mismatch, or before higher limits. The account stays limited until the new check passes."
      },
      {
        "q": "How long does Binance re-verification take?",
        "a": "Simple document and selfie checks are often reviewed within minutes to hours, while source-of-funds reviews can take several business days. Submitting clear, matching documents avoids repeat rejections."
      },
      {
        "q": "What if my document name does not match the account name?",
        "a": "The account name has to be updated to the legal name with evidence (marriage certificate, name change document, or a corrected ID). A mismatch is usually what makes a resubmission fail."
      },
      {
        "q": "Can I withdraw while Binance is asking me to verify again?",
        "a": "Some verification requests leave withdrawals enabled and others freeze them until review ends. Check the limit notice in the Verification page and do not try to move funds through another account."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-coinbase-id-verification-failed-retry.html",
        "t": "Coinbase ID verification failed",
        "d": "Why the same document is rejected more than once and how to fix it."
      },
      {
        "h": "/qa/crypto-cex-kyc-liveness-video-fail.html",
        "t": "KYC liveness video failed",
        "d": "Lighting, framing and device mistakes that fail the face check."
      },
      {
        "h": "/qa/crypto-cex-kyc-name-mismatch.html",
        "t": "KYC name mismatch",
        "d": "When the ID name differs from the account or bank account name."
      }
    ]
  },
  {
    "slug": "crypto-cex-binance-withdrawal-fee-vs-network-fee",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Fees",
    "question": "Why is Binance's withdrawal fee different from the network fee?",
    "shortQ": "An exchange withdrawal fee is a flat amount the venue sets per coin and network, not the live on-chain gas fee: it covers the network fee Binance pays in the batch withdrawal and a margin on top, is shown before you confirm, and does not change with your VIP level — so a withdrawal can cost far more than the network charge, especially for small amounts",
    "title": "Binance Withdrawal Fee vs Network Fee: Why the Gap | AutoCat",
    "desc": "Binance charges a flat withdrawal fee per coin and network, not the live on-chain gas cost. The fee is shown before confirming and does not follow network swings.",
    "keywords": "binance withdrawal fee, binance network fee, binance withdrawal fee higher than network fee, binance fee vs gas fee, binance withdraw fee, binance withdrawal fee explained",
    "lede": "The number Binance shows next to a withdrawal is not the block explorer's gas estimate. It is a fixed fee the exchange sets per coin and network, which it uses to cover the network fees of its batched withdrawals plus its own margin. The on-chain fee moves with demand; the exchange withdrawal fee usually stays the same until Binance updates its fee page.",
    "short": [
      {
        "b": "Exchange fee is fixed per coin and network.",
        "t": "Binance lists a flat withdrawal fee for each asset on each network; it does not rise and fall with the current gas price the way a wallet's network fee does."
      },
      {
        "b": "It pays Binance's batched on-chain cost.",
        "t": "The exchange sends many customers' withdrawals in one transaction, pays that transaction's network fee, and keeps the difference between it and the flat fee it charges."
      },
      {
        "b": "Compare the percentage, not just the coin amount.",
        "t": "A flat fee of a few dollars is trivial on a $5,000 withdrawal and huge on a $30 one; check the minimum and the fee conversion before confirming."
      }
    ],
    "blocks": [
      {
        "h": "Two different fees people mix up",
        "p": [
          "On a blockchain, the network fee is paid to validators and depends on gas price and transaction size. At an exchange, the withdrawal fee is a price the venue publishes in its fee schedule. When you withdraw, Binance pays the network fee from its own wallet after batching many withdrawals together and charges you the flat fee shown on the withdrawal form. Deposits are usually free to the customer even though the sending side paid gas.",
          "That is why the explorer can show a network fee of a few cents while the exchange charged a few dollars, and why the gap can be the other way round during a gas spike if you moved funds from a personal wallet instead."
        ],
        "table": {
          "head": [
            "Fee",
            "Who charges it",
            "Where you see it"
          ],
          "rows": [
            [
              "Withdrawal fee",
              "The exchange, flat per coin and network",
              "Withdrawal form before you confirm"
            ],
            [
              "Network (gas) fee",
              "The blockchain validators",
              "Block explorer for the transaction"
            ],
            [
              "Trading fee",
              "The exchange, maker/taker, often with a BNB discount",
              "Trade history and fee schedule"
            ],
            [
              "Deposit fee",
              "Usually none for the customer",
              "Deposit form; the sender pays the network fee"
            ],
            [
              "Funding rate",
              "Perpetual futures traders pay each other",
              "Futures position history, every few hours"
            ]
          ]
        }
      },
      {
        "h": "Working out what a withdrawal really costs",
        "p": [
          "Before confirming, note the fee amount, the coin it is charged in and the network. If the fee is charged in the asset being withdrawn, the amount that arrives is the withdrawal amount minus that fee; if it is charged in another coin it is shown separately. Compare the fee against the value of the withdrawal: a constant fee that is one percent of a small transfer is a bad deal, and consolidating small balances before sending can be much cheaper.",
          "Choosing the destination network is separate from the fee. A cheaper network is only usable if the receiving wallet or exchange supports it on the same chain; picking a low-fee chain the receiver does not list turns a withdrawal into a wrong-network deposit."
        ],
        "code": {
          "lines": [
            "# example: 300 USDT withdrawal, flat fee 1 USDT",
            "#   amount you receive = 300 - 1 = 299 USDT",
            "#   fee as a share      = 1 / 300 = 0.33%",
            "",
            "# same fee on a 20 USDT withdrawal:",
            "#   amount you receive = 20 - 1 = 19 USDT",
            "#   fee as a share      = 1 / 20 = 5%",
            "",
            "# check before confirming:",
            "#   - fee coin and amount",
            "#   - network name matches the receiving wallet",
            "#   - minimum withdrawal for that network"
          ]
        }
      },
      {
        "h": "Ways to pay less without cutting corners",
        "p": [
          "Where Binance runs promotions with zero-fee withdrawals on a network, the withdrawal form shows the fee as 0; those networks can change, so read the form each time. For larger transfers, comparing the fee and the value received across two or three networks the receiver supports is usually enough. Trading-fee discounts from holding BNB do not apply to withdrawal fees — BNB only discounts spot trading fees when enabled.",
          "If the fee looks wrong compared with an explorer, remember that the exchange transaction covers many users, so per-user cost cannot be seen from one tx. Binance publishes a fee page per asset and updates it when network conditions change."
        ],
        "ul": [
          "<b>Read the form, not a blog.</b> The withdrawal fee shown on the confirmation screen is the one that applies.",
          "<b>Do the percentage test.</b> Fixed fees hurt small withdrawals; batch or consolidate before sending.",
          "<b>Match the network to the receiver.</b> The cheapest network is only an option if the destination supports it.",
          "<b>BNB discounts trading fees only.</b> It does not reduce the network withdrawal fee."
        ],
        "warn": "Never pick the destination network from the fee alone. Sending a coin to an address on a network the receiving exchange does not support is a wrong-network deposit that may be unrecoverable."
      }
    ],
    "faq": [
      {
        "q": "Why is Binance's withdrawal fee higher than the blockchain network fee?",
        "a": "Binance charges a flat fee per coin and network, set by the exchange, while the network fee is the live cost paid to validators. The flat fee covers its batched on-chain cost and a margin, so the two numbers do not match."
      },
      {
        "q": "Does Binance's withdrawal fee change with network congestion?",
        "a": "The published withdrawal fee is fixed per asset and network and is updated by Binance when it changes the fee schedule; it does not follow gas in real time. During congestion Binance may also pause withdrawals on a network."
      },
      {
        "q": "Does the VIP level or holding BNB reduce withdrawal fees?",
        "a": "Trading fee tiers and the BNB discount apply to trading fees. Withdrawal fees are set per coin and network and are not reduced by VIP level; zero-fee promotions on a network appear on the withdrawal form while they last."
      },
      {
        "q": "How is the fee charged — in the coin I withdraw or in BNB?",
        "a": "The withdrawal form shows the fee amount and the coin it is charged in, which is normally the asset being withdrawn. The amount that arrives is the withdrawal amount minus that fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-withdrawal-network-congestion.html",
        "t": "Binance network congestion pause",
        "d": "Why Binance pauses withdrawals when a chain is congested."
      },
      {
        "h": "/qa/crypto-exchange-minimum-deposit-not-credited.html",
        "t": "Deposit below the exchange minimum",
        "d": "What happens when a transfer is smaller than the venue accepts."
      },
      {
        "h": "/qa/crypto-cex-deposit-fee-less-arrived.html",
        "t": "Deposit arrived short",
        "d": "Why the credited amount can be less than what was sent."
      }
    ]
  },
  {
    "slug": "crypto-cex-binance-convert-small-balance-dust",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Dust",
    "question": "How do I convert small leftover balances to BNB on Binance?",
    "shortQ": "Binance's Convert Small Balance to BNB feature (dust conversion) sweeps leftover holdings below an exchange-set threshold into BNB in one step: open Wallet or Convert, find Small Balance Conversion, tick the eligible coins, and confirm — coins above the threshold, delisted tokens and some regions are excluded, and the conversion is free but not reversible",
    "title": "Binance Small Balance Convert to BNB (Dust): How | AutoCat",
    "desc": "Binance's small balance conversion turns leftover dust below a threshold into BNB in one step from the Wallet or Convert page. Not every coin qualifies and it cannot be undone.",
    "keywords": "binance small balance conversion, binance dust to bnb, binance convert small balance, binance leftover coins, binance dust conversion, binance small balance to bnb",
    "lede": "After a few months of trading, an account fills with tiny remainders: a fraction of a token left after a sell, a few cents of a delisted coin, dust from a Convert order. Binance's Small Balance Conversion (also called dust conversion) collects the leftovers that fall below its threshold and swaps them into BNB, so they can be used for trading fees or withdrawn with the rest of the balance.",
    "short": [
      {
        "b": "Only small balances qualify.",
        "t": "Binance sets a value threshold; coins worth more than that are left alone and must be sold or converted one by one."
      },
      {
        "b": "Everything is converted to BNB.",
        "t": "The feature does not let you pick the destination coin: the dust is sold and the proceeds end up in BNB."
      },
      {
        "b": "It is one-way and region-dependent.",
        "t": "The conversion cannot be reversed after confirmation, some tokens are excluded, and the menu may be missing in regions where the feature is not offered."
      }
    ],
    "blocks": [
      {
        "h": "Where the feature lives and what it takes",
        "p": [
          "In the Binance app the conversion is offered from the Wallet view, and on the website it appears under Convert or the Spot balance page as Small Balance Conversion. Binance lists the coins that qualify, shows the total value in USDT or BNB terms, and asks you to confirm once. It is free to run and the proceeds are credited as BNB in the spot wallet.",
          "A coin that is worth more than the threshold, a token in delisting or a token with deposits and withdrawals suspended may not appear in the list. Newer or very obscure tokens can also be excluded. If a leftover balance is above the threshold and you still want to clear it, sell it on the spot market or use Convert for that single pair, watching the minimum order size."
        ],
        "table": {
          "head": [
            "Situation",
            "Does dust conversion handle it?",
            "What else to do"
          ],
          "rows": [
            [
              "Tiny remainder after a spot sell",
              "Usually yes, if below the value threshold",
              "Run Small Balance Conversion and confirm the BNB total"
            ],
            [
              "Leftover worth more than the threshold",
              "No",
              "Sell it on Spot or use Convert on that pair"
            ],
            [
              "Delisted or suspended token",
              "Often excluded",
              "Check the delisting notice for the withdrawal deadline"
            ],
            [
              "Token on a network with withdrawals paused",
              "It may appear but check first",
              "Wait for the network or move it when it resumes"
            ],
            [
              "Feature missing from the menu",
              "Not offered in that region or app version",
              "Update the app or use Convert on spot balances"
            ]
          ]
        }
      },
      {
        "h": "Step by step in the app",
        "p": [
          "Open the app, go to Wallets, choose the spot wallet and tap the small-balance or dust-conversion entry. Tick or select all eligible coins, check the total value and the BNB amount that will be credited, and confirm. The BNB usually appears within seconds in the spot wallet. If you hold that BNB, it also counts toward the BNB balance used for trading-fee discounts when the discount setting is on.",
          "Run the conversion when you are not about to trade the leftover token again. Because the converted amount is tiny, the main benefit is a clean balance and no stray dust keeping a position open in your records."
        ],
        "code": {
          "lines": [
            "# Binance app (English labels vary by version):",
            "#   Wallets -> Spot -> the small-balance / dust entry",
            "#   (or Trade -> Convert -> Small Balance Conversion)",
            "#   select eligible coins -> review total value in BNB",
            "#   -> Confirm",
            "",
            "# what happens after confirm:",
            "#   eligible dust is sold at market and credited as BNB",
            "#   ineligible coins stay untouched in the spot wallet",
            "",
            "# before confirming:",
            "#   check the list for a token you still want to hold"
          ]
        }
      },
      {
        "h": "Dust that does not qualify",
        "p": [
          "If a coin is stuck because its value is above the dust threshold but below the minimum trade size, look at Convert for that pair — Convert often accepts smaller amounts than the spot order book. For a delisted token, the exchange's announcement gives a withdrawal deadline and sometimes a swap path; after the deadline the token may not be redeemable at all.",
          "Leaving dust on the exchange is harmless, but it makes tax and bookkeeping exports messy and can keep a token visible in the wallet long after you sold the position."
        ],
        "ul": [
          "<b>Select before confirming.</b> Check that no token you want to keep is inside the eligible list.",
          "<b>Use Convert for stubborn leftovers.</b> Convert can handle amounts below the spot minimum order size.",
          "<b>Watch delisting deadlines.</b> A delisted coin excluded from dust conversion has a withdrawal cut-off.",
          "<b>Export history.</b> Dust conversions appear in transaction history for tax records."
        ],
        "warn": "Small Balance Conversion is free but cannot be undone. Once the dust is sold for BNB there is no way to get the original coins back, so review the list of coins before you press confirm."
      }
    ],
    "faq": [
      {
        "q": "What is Binance's small balance conversion?",
        "a": "It is a free feature that collects spot balances below a Binance-set value threshold, sells them and credits the proceeds in BNB. You find it from the Wallet or Convert screen and confirm the list of eligible coins."
      },
      {
        "q": "Why can I not find Small Balance Conversion in my Binance app?",
        "a": "The feature depends on region, app version and account mode. Update the app, look under Wallet or Convert, and if it is still missing, use Convert on individual spot balances instead."
      },
      {
        "q": "Can I choose which coin the dust becomes?",
        "a": "No. The cleaned dust is always credited as BNB. If you want a different coin, sell the balance through Convert or the spot market while it is still above the minimum size."
      },
      {
        "q": "Can I reverse a small balance conversion?",
        "a": "No. The confirmation converts the selected coins immediately and the original tokens cannot be recovered. Review the eligible list before confirming."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-filter-failure-min-notional.html",
        "t": "Binance MIN_NOTIONAL filter error",
        "d": "Why a spot order can be rejected for being too small."
      },
      {
        "h": "/qa/crypto-cex-binance-withdrawal-fee-vs-network-fee.html",
        "t": "Binance withdrawal fee vs network fee",
        "d": "Why the flat fee on small withdrawals is worth consolidating for."
      },
      {
        "h": "/qa/crypto-exchange-minimum-deposit-not-credited.html",
        "t": "Exchange minimum deposit not credited",
        "d": "What happens when a transfer is under the venue's minimum."
      }
    ]
  },
  {
    "slug": "crypto-cex-binance-api-2015-invalid-apikey-ip",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · API Errors",
    "question": "What does Binance error -2015 'Invalid API-key, IP, or permissions for action' mean?",
    "shortQ": "Binance returns -2015 on a signed endpoint when the request comes from an IP that is not on the API key's whitelist, when the key has been disabled or deleted, or when the permission the endpoint needs is not ticked; public market-data endpoints keep working because they do not check the key, so the fix is in API Management, not in the bot's code",
    "title": "Binance -2015 Invalid API-key, IP, or Permissions | AutoCat",
    "desc": "Binance error -2015 means the key, the IP or the permission is wrong: the request came from an unlisted IP, the key is disabled, or the endpoint's permission is off.",
    "keywords": "binance -2015, invalid api-key ip or permissions for action, binance api error -2015, binance ip whitelist error, binance api key permission, binance 2015 error fix",
    "lede": "Error -2015 is Binance's catch-all refusal for a signed request. The key exists in the request, but the exchange will not accept its use from that place, in that state, for that action. It appears most often after a server's outbound IP changes, after a new key is created with a permission left off, or on a key that was disabled or deleted after a security event.",
    "short": [
      {
        "b": "The three causes are in the message.",
        "t": "-2015 covers an API key that is IP-restricted to another address, a key disabled or deleted, and a permission such as Spot & Margin Trading that is not enabled."
      },
      {
        "b": "Public endpoints still answer.",
        "t": "Price and order-book endpoints are unsigned and keep working during -2015, which is why the bot can look half-alive while every order or balance call fails."
      },
      {
        "b": "Fix it in API Management.",
        "t": "Add the server's current IPv4, tick the endpoint's permission, or create a new key if the old one is gone, then wait a minute for the change to apply."
      }
    ],
    "blocks": [
      {
        "h": "Reading -2015 against the other key errors",
        "p": [
          "Binance returns a different code for each step of key verification, and comparing them avoids changing the wrong thing. -2014 says the key format itself is wrong (a copy-paste error or a missing character). -1022 says the signature does not match the secret — usually a signing bug or the wrong secret. -2015 says the signature was fine but the key may not do this from here, which points at the IP whitelist, the key's status or its permissions.",
          "For a withdrawal endpoint there is a further rule: Binance only lets a key enable withdrawals if it is restricted to IP addresses. A system-generated key without an IP restriction is read-only, so a bot that only reads balances but calls a private endpoint may hit -2015 until the IP is set."
        ],
        "table": {
          "head": [
            "Code",
            "What it usually means",
            "First check"
          ],
          "rows": [
            [
              "-2015",
              "IP not whitelisted, key disabled, or permission not ticked",
              "Outbound IPv4 vs key whitelist; permissions in API Management"
            ],
            [
              "-2014",
              "API-key format invalid",
              "Extra spaces, wrong key, key deleted"
            ],
            [
              "-1022",
              "Signature for this request is not valid",
              "Secret, HMAC/SHA256 signing, query string order"
            ],
            [
              "-1021",
              "Timestamp outside recvWindow",
              "Server clock and recvWindow value"
            ],
            [
              "-2010",
              "Insufficient balance",
              "Not a key problem; check the spot balance"
            ]
          ]
        }
      },
      {
        "h": "Finding the IP Binance sees and fixing it",
        "p": [
          "Run the check from the same host and the same user as the bot, because a proxy or IPv6 route can make curl and the process show different addresses. Add that IPv4 to the key's restriction list in Binance API Management, save, and wait a little before the next call. If the server's IP is not fixed, move the bot to a host with a static address rather than editing the whitelist every day.",
          "Then confirm the permission the failing endpoint needs: Spot & Margin Trading for spot orders, Futures for futures, and withdrawals left off for anything that only trades. A key restricted to one permission cannot run a strategy that needs another."
        ],
        "code": {
          "lines": [
            "# see the outbound IPv4 from the bot's own host",
            "curl -4 -s https://ifconfig.me ; echo",
            "",
            "# a signed spot call that returns -2015:",
            "#   GET /api/v3/account  (needs an API key with read + any trading perm)",
            "#   response: {\"code\":-2015,\"msg\":\"Invalid API-key, IP, or permissions for action.\"}",
            "",
            "# API Management checks:",
            "#   1) IP restriction: contains the address above",
            "#   2) Spot & Margin Trading: ticked if the bot trades spot",
            "#   3) Enable Withdrawals: off unless the bot must withdraw",
            "#   4) the key still exists in the list (not deleted)"
          ]
        }
      },
      {
        "h": "When the whitelist is right but -2015 stays",
        "p": [
          "If the IP is listed and the permission is on, consider what changed on the account: a password reset, 2FA change or security review can disable API keys. Check the recent API activity and delete any key you do not recognise. A key that was recreated in the UI has a new secret, so the bot has to be updated even if the key name looks the same.",
          "Some hosting providers route outbound traffic through more than one IPv4 address; in that case listing one address gives an intermittent -2015. List the stable address of the NAT gateway, or pin the outbound route."
        ],
        "ul": [
          "<b>Check IPv4 from the bot host.</b> Proxies and IPv6 can hide the real address from a quick curl.",
          "<b>Match permission to endpoint.</b> Enable only what the call needs; withdrawals stay off for trading keys.",
          "<b>Watch security events.</b> A password or 2FA change can disable keys and produce -2015.",
          "<b>Static IP.</b> If the host changes address, move the bot instead of editing the whitelist daily."
        ],
        "warn": "Do not disable IP restrictions on a trading key to make -2015 go away. A key without a whitelist works from anywhere if it leaks, and Binance will not permit withdrawal permission on such a key anyway."
      }
    ],
    "faq": [
      {
        "q": "What causes Binance error -2015?",
        "a": "It means Invalid API-key, IP, or permissions for action: the request came from an IP that is not in the key's whitelist, the key is disabled or deleted, or the permission the endpoint needs such as Spot & Margin Trading is not enabled."
      },
      {
        "q": "Why do public price calls work while the account call returns -2015?",
        "a": "Public market-data endpoints do not check an API key, so they answer even when the key itself is blocked. Private endpoints such as account and order calls verify the key, IP and permission, which is where -2015 appears."
      },
      {
        "q": "How long after adding an IP does -2015 stop?",
        "a": "Edits in API Management normally apply within a short time, often seconds to a minute. If it persists, confirm the bot's actual outbound IPv4 and that the response is not coming from a stale key in the bot's configuration."
      },
      {
        "q": "Can a key have withdrawal permission without an IP whitelist?",
        "a": "No. Binance requires the key to be restricted to IP addresses before withdrawal permission can be enabled; a key without an IP restriction stays limited to read and trading permissions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchange-api-key-ip-whitelist-error.html",
        "t": "Exchange API key IP whitelist error",
        "d": "The same IP-whitelist failure on exchanges beyond Binance."
      },
      {
        "h": "/qa/crypto-cex-binance-api-key-inactive-deleted.html",
        "t": "Binance API key stopped or deleted",
        "d": "Where the 90-day expiry story came from and what really broke the key."
      },
      {
        "h": "/qa/crypto-cex-api-signature-timestamp-recvwindow.html",
        "t": "API signature and recvWindow errors",
        "d": "Fixing -1022 and -1021 when the key and IP are correct."
      }
    ]
  },
  {
    "slug": "crypto-cex-okx-kucoin-api-passphrase-invalid",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · API Keys",
    "question": "Why does OKX or KuCoin say my API passphrase is invalid or missing?",
    "shortQ": "OKX and KuCoin API keys carry a passphrase that you choose when the key is created, separate from your login password: OKX sends it in the OK-ACCESS-PASSPHRASE header, KuCoin in KC-API-PASSPHRASE — and on KuCoin API v2 that header must be the HMAC-SHA256 signature of the passphrase, not the plain text, so a missing header, a typo or the old v1 format all fail",
    "title": "OKX / KuCoin API Passphrase Invalid or Missing: Why | AutoCat",
    "desc": "OKX and KuCoin API keys have a passphrase you set at creation. A missing header, wrong passphrase or KuCoin v1 plain-text format fails with an invalid passphrase error.",
    "keywords": "okx api passphrase, kucoin api passphrase invalid, kucoin invalid kc-api-passphrase, okx invalid passphrase, okx api key passphrase, kucoin api passphrase v2 signature",
    "lede": "Unlike Binance, OKX and KuCoin add a third credential to the API key pair: a passphrase you set yourself when creating the key. It is not the account password and not the Google Authenticator code. The request has to send it in its own header exactly as created, and KuCoin's API v2 changed how that header is calculated, which is why a bot written against old examples suddenly fails.",
    "short": [
      {
        "b": "The passphrase is set at key creation.",
        "t": "OKX and KuCoin ask for it when you create the API key; it is stored by the venue and cannot be read back, only matched or reset by recreating the key."
      },
      {
        "b": "It travels in its own header.",
        "t": "OKX expects OK-ACCESS-KEY, OK-ACCESS-SIGN, OK-ACCESS-TIMESTAMP and OK-ACCESS-PASSPHRASE; KuCoin expects KC-API-KEY, KC-API-SIGN, KC-API-TIMESTAMP and KC-API-PASSPHRASE."
      },
      {
        "b": "KuCoin v2 signs the passphrase.",
        "t": "For KC-API-KEY-VERSION 2 the KC-API-PASSPHRASE header is Base64(HMAC-SHA256(secret, passphrase)) — sending the plain passphrase fails with Invalid KC-API-PASSPHRASE."
      }
    ],
    "blocks": [
      {
        "h": "OKX and KuCoin side by side",
        "p": [
          "OKX has used the same passphrase header since API v5: the value is sent as it was typed when the key was made. KuCoin issued v2 keys that require the signed passphrase header and keep v1 keys (plain text) only for older integrations. If a client library still sends the plain passphrase to a v2 key, the venue rejects every signed call even when the key and secret are right.",
          "Both exchanges return the passphrase error before other business errors, so a wrong passphrase looks like a broken API key. Check the header name and value formatting first, then the key."
        ],
        "table": {
          "head": [
            "Venue",
            "Header",
            "How the value is formed"
          ],
          "rows": [
            [
              "OKX",
              "OK-ACCESS-PASSPHRASE",
              "The exact passphrase chosen when the key was created"
            ],
            [
              "KuCoin API v1",
              "KC-API-PASSPHRASE",
              "The plain passphrase (legacy key version 1)"
            ],
            [
              "KuCoin API v2",
              "KC-API-PASSPHRASE",
              "Base64( HMAC-SHA256( secret, passphrase ) )"
            ],
            [
              "KuCoin v2 extra",
              "KC-API-KEY-VERSION",
              "Header set to 2 with the v2 key"
            ],
            [
              "Both",
              "timestamp header",
              "Millisecond epoch; check server clock"
            ]
          ]
        }
      },
      {
        "h": "Fixing the request in code",
        "p": [
          "Confirm the key version in the KuCoin console and make sure the client sends KC-API-KEY-VERSION: 2 with the signed passphrase. Print the header names (not the secret values) on a failing request and compare them character by character with the exchange documentation — a common bug is a trailing newline in the passphrase copied from a password manager.",
          "If the passphrase was typed with a typo when the key was created, nothing client-side will fix it. Delete the key in the console and create a new one, copying the passphrase once into the bot's secret store."
        ],
        "code": {
          "lines": [
            "# KuCoin API v2 header construction (pseudo-code):",
            "ts   = now_ms()",
            "s    = ts + method + path + body",
            "sign = base64( hmac_sha256( secret, s ) )",
            "pp   = base64( hmac_sha256( secret, passphrase ) )",
            "",
            "headers = {",
            "  'KC-API-KEY': key,",
            "  'KC-API-KEY-VERSION': '2',",
            "  'KC-API-TIMESTAMP': ts,",
            "  'KC-API-SIGN': sign,",
            "  'KC-API-PASSPHRASE': pp      # signed, not the plain passphrase",
            "}",
            "",
            "# OKX v5:",
            "#   'OK-ACCESS-PASSPHRASE': passphrase   (exactly as created)"
          ]
        }
      },
      {
        "h": "When the error is not the passphrase",
        "p": [
          "After proving the passphrase header, the same APIs return different errors for a wrong timestamp, a bad signature or a missing permission. OKX reports Invalid Sign or Timestamp expired separately from passphrase failures, and KuCoin separates an invalid key from an invalid passphrase. Read the exact message rather than treating every rejection as 'passphrase wrong'.",
          "Passphrases and secrets never need to be shared with anyone — no support agent, no Telegram admin and no library maintainer will ask for them. If one was posted in a public issue thread, delete the key and recreate it."
        ],
        "ul": [
          "<b>Check the header spelling.</b> OK-ACCESS-PASSPHRASE on OKX; KC-API-PASSPHRASE on KuCoin.",
          "<b>Use KuCoin v2 signing.</b> Send Base64(HMAC-SHA256(secret, passphrase)) and the version 2 header.",
          "<b>Look for copy artefacts.</b> A trailing newline or space from a password manager breaks an exact match.",
          "<b>Recreate if lost.</b> Passphrases are not shown again; delete the key and make a new one."
        ],
        "warn": "Never paste an API key, secret or passphrase into a support chat or a random GitHub thread to get it debugged. If it has been exposed, delete the key in the exchange console before anything else."
      }
    ],
    "faq": [
      {
        "q": "What is the difference between an OKX API passphrase and the account password?",
        "a": "The API passphrase is a value you choose when you create an API key; it is used only to authenticate API requests in the OK-ACCESS-PASSPHRASE header. The account password and 2FA protect the website and app logins."
      },
      {
        "q": "Why does KuCoin say Invalid KC-API-PASSPHRASE when my passphrase is correct?",
        "a": "For KuCoin API v2 the KC-API-PASSPHRASE header must be Base64(HMAC-SHA256(secret, passphrase)), not the plain text, and the request must include KC-API-KEY-VERSION: 2. A client still using the v1 plain format fails."
      },
      {
        "q": "Can I reset an API passphrase without deleting the key?",
        "a": "Some venues let you edit a key's passphrase in the API management screen after 2FA; others only show it at creation. If editing is not offered, delete the key and create a new one."
      },
      {
        "q": "I copied the passphrase with a typo — can support recover it?",
        "a": "No. Exchanges do not display the passphrase again, and support will not read it to you. Create a new API key and store the new passphrase in a secret manager."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-kucoin-trading-password-reset.html",
        "t": "KuCoin trading password reset",
        "d": "How the trading password differs from the API passphrase and how to reset it."
      },
      {
        "h": "/qa/crypto-kraken-pro-api-invalid-nonce.html",
        "t": "Kraken API invalid nonce",
        "d": "Another exchange API error that looks like a key problem but is a header issue."
      },
      {
        "h": "/qa/crypto-cex-api-signature-timestamp-recvwindow.html",
        "t": "API signature and timestamp errors",
        "d": "Fixing HMAC signature, timestamp and recvWindow failures."
      }
    ]
  },
  {
    "slug": "crypto-cex-okx-funding-vs-trading-account-transfer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · OKX Accounts",
    "question": "Why can't I trade or withdraw my balance on OKX — funding vs trading account?",
    "shortQ": "OKX splits a balance between a Funding account and a Trading account: deposits arrive in Funding, spot and futures orders use the Trading account, and withdrawal is taken from the Funding account — so a balance that cannot trade is usually sitting in Funding, and one that cannot withdraw is usually still in Trading; an internal transfer between them is free and instant",
    "title": "OKX Funding vs Trading Account: Why Funds Won't Trade | AutoCat",
    "desc": "On OKX deposits land in the Funding account but trading uses the Trading account, and withdrawals come out of Funding. A free internal transfer moves funds between them.",
    "keywords": "okx funding account vs trading account, okx transfer to trading account, okx cannot withdraw, okx funding account transfer, okx trading account balance, okx deposit not tradable",
    "lede": "Many new OKX users deposit USDT, see the balance in the wallet, and then find that spot orders fail or the withdrawal page shows nothing. OKX keeps two separate sub-balances inside one account: the Funding account that receives deposits and pays out withdrawals, and the Trading account where spot, margin and futures orders operate. Moving between them is an internal transfer, not an on-chain withdrawal.",
    "short": [
      {
        "b": "Deposits go to Funding.",
        "t": "A deposit confirmed on-chain is credited to the Funding account first; a spot order cannot use that balance until it is transferred to Trading."
      },
      {
        "b": "Trading uses Trading.",
        "t": "Spot and derivatives orders draw from the Trading account, so 'insufficient balance' with money visible in the wallet usually means the money is still in Funding."
      },
      {
        "b": "Withdrawals come from Funding.",
        "t": "The withdrawal form only spends Funding balance; transfer profit or unused margin back from Trading to Funding before withdrawing."
      }
    ],
    "blocks": [
      {
        "h": "Which balance is where",
        "p": [
          "In the OKX app and web account the Assets view lists both balances under the same account. On the API they are separate account types, and a balance query filtered to one type returns zero when the funds are in the other. On-chain deposits always land in Funding; internal transfers between Funding and Trading are instant and free.",
          "Derivatives use the Trading account too: spot, margin, futures and perpetual swaps all draw from it (with different sub-modes inside Trading depending on account mode). A balance in Funding never counts as margin and never backs an open order."
        ],
        "table": {
          "head": [
            "Action",
            "Account used",
            "What happens if you use the wrong one"
          ],
          "rows": [
            [
              "On-chain deposit",
              "Funding",
              "Funds arrive in Funding no matter what you trade later"
            ],
            [
              "Spot / futures order",
              "Trading",
              "Insufficient balance while the wallet shows funds in Funding"
            ],
            [
              "Withdraw crypto",
              "Funding",
              "Withdraw page shows zero balance while funds sit in Trading"
            ],
            [
              "Internal transfer",
              "Funding <-> Trading",
              "Instant and free; no network fee"
            ],
            [
              "Earn / savings subscriptions",
              "Usually from Funding",
              "Check the product page's source account"
            ]
          ]
        }
      },
      {
        "h": "Moving funds in the app and over the API",
        "p": [
          "In the app: Assets, then Transfer, choose from Funding to Trading (or the reverse), pick the coin, enter the amount and confirm. On the API, a transfer call carries the currency, amount, from-account and to-account values. A transfer returns an id; it is not a blockchain transaction and there is no tx hash to wait for.",
          "If a spot buy is rejected in Trading while the balance sits in Funding, transfer the exact amount first. When you are finished trading, transfer profit back to Funding before trying to withdraw; otherwise the withdrawal page will look empty."
        ],
        "code": {
          "lines": [
            "# OKX web/app:",
            "#   Assets -> Transfer -> From: Funding / To: Trading",
            "#   coin: USDT, amount, confirm  (instant, no fee)",
            "",
            "# OKX API transfer (body fields):",
            "#   instId not used; ccy = 'USDT'",
            "#   amt = '100'",
            "#   from = '6'   # Funding account",
            "#   to   = '18'  # Trading account",
            "",
            "# balances are separate on the API:",
            "#   GET /api/v5/account/balance?ccy=USDT   <- trading account",
            "#   GET /api/v5/asset/balances?ccy=USDT    <- funding account"
          ]
        }
      },
      {
        "h": "Other reasons an OKX order is blocked",
        "p": [
          "If funds are in Trading and an order still fails, the cause is usually the account mode or the order itself: insufficient margin because another mode holds the balance, a minimum size, a suspended instrument, or a restricted account after a security change. OKX's message names the reason; check it before moving money around.",
          "Withdrawal blocks have their own causes: a 24-hour suspension after changing security settings, an address not yet whitelisted, or scheduled maintenance on the network."
        ],
        "ul": [
          "<b>Deposit in Funding.</b> Transfer to Trading before the first order after any deposit.",
          "<b>Withdraw from Funding.</b> Transfer back from Trading before opening the withdrawal form.",
          "<b>Check account mode.</b> A balance locked by another mode can still return insufficient margin.",
          "<b>Read the message.</b> OKX distinguishes a transfer balance problem from margin and withdrawal blocks."
        ],
        "warn": "An internal transfer between Funding and Trading is free and refundable; a withdrawal to an external address is final. Make sure you are on the Transfer screen, not the Withdraw screen, when moving funds between the two OKX accounts."
      }
    ],
    "faq": [
      {
        "q": "Why is my OKX deposit not available for trading?",
        "a": "OKX credits on-chain deposits to the Funding account, and spot and futures orders use the Trading account. Transfer the coin from Funding to Trading on the Transfer screen first."
      },
      {
        "q": "How do I withdraw from OKX if my balance is in the Trading account?",
        "a": "Use Transfer to move the amount from the Trading account to the Funding account, then open Withdraw. The transfer is instant and free."
      },
      {
        "q": "Does transferring between OKX Funding and Trading cost a fee?",
        "a": "No, internal transfers between your own OKX accounts are free and do not use a blockchain network. Only a withdrawal to an external address incurs a network fee."
      },
      {
        "q": "Why does the OKX API show zero balance when the app shows funds?",
        "a": "The API exposes different endpoints for the trading balance and the funding balance. Query the funding balance endpoint (/api/v5/asset/balances) when the funds arrived by deposit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-okx-insufficient-margin-mode.html",
        "t": "OKX insufficient margin in another mode",
        "d": "Why OKX rejects an order when the balance sits in a different account mode."
      },
      {
        "h": "/qa/crypto-okx-withdrawal-suspended-maintenance.html",
        "t": "OKX withdrawal suspended",
        "d": "Network maintenance and security-hold withdrawals on OKX."
      },
      {
        "h": "/qa/crypto-cex-internal-transfer-vs-onchain.html",
        "t": "Internal transfer vs on-chain send",
        "d": "Why an exchange internal transfer has no tx hash and is free."
      }
    ]
  },
  {
    "slug": "crypto-cex-upbit-one-account-per-bank-realname",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Upbit KRW",
    "question": "Why does Upbit ask for a bank account in my own name, and can I use one account at two exchanges?",
    "shortQ": "Korean exchange law requires a real-name verified KRW account (실명확인 입출금계좌) in the customer's own name at the exchange's partner bank: KRW deposits and withdrawals only work between the exchange and that one account, the bank account name must match the exchange account name exactly, and a single bank account can be tied to only one exchange",
    "title": "Upbit Real-Name Bank Account: Why Name Must Match | AutoCat",
    "desc": "Upbit KRW banking uses a real-name verified account at its partner bank. The name must match, and one bank account can be linked to only one exchange.",
    "keywords": "upbit bank account name, upbit real name account, upbit krw deposit account, 실명확인 입출금계좌, upbit k bank account, upbit one account per exchange, upbit account name mismatch",
    "lede": "Upbit cannot accept a KRW transfer from any bank account the way a broker might. Under Korea's real-name financial rules, the KRW rail runs between the exchange and a verified account held in the customer's own name at the exchange's partner bank. That is why a deposit from a family member's account, a corporate account, or a second exchange's linked account is returned.",
    "short": [
      {
        "b": "Real-name match is mandatory.",
        "t": "The bank account holder's name, the exchange account name and the identity document must be the same person; a mismatch blocks KRW deposits and withdrawals."
      },
      {
        "b": "One bank account, one exchange.",
        "t": "A KRW bank account that has been registered for real-name verification at one exchange cannot be registered at another; each exchange needs its own verified account."
      },
      {
        "b": "KRW only moves with the linked account.",
        "t": "You can deposit KRW only from the registered account and withdraw only to it; transfers from other accounts are rejected or returned."
      }
    ],
    "blocks": [
      {
        "h": "What the Korean real-name rule requires",
        "p": [
          "Every KRW deposit and withdrawal at an upbit (and other Korean VASP) is tied to a 실명확인 입출금계좌 — a bank account issued or verified in your own name through the exchange's partner bank after real-name verification. When the account is set up, the exchange and bank exchange your identity data and the account is marked as belonging to that exchange.",
          "The practical consequences are strict: the account holder name must match the exchange account name, the account can be used with only one exchange, and deposits sent from any other account (including a spouse's or a company's) are not credited to your trading balance."
        ],
        "table": {
          "head": [
            "What you tried",
            "What happens",
            "Why"
          ],
          "rows": [
            [
              "Deposit KRW from a family member's account",
              "Rejected or returned",
              "The name does not match the verified account holder"
            ],
            [
              "Use the same bank account at two exchanges",
              "Second exchange refuses verification",
              "One verified KRW account is tied to one exchange"
            ],
            [
              "Open an account with a different name spelling",
              "Verification fails",
              "Bank name, exchange name and ID must be identical"
            ],
            [
              "Withdraw KRW to a different bank account",
              "Blocked",
              "Withdrawal goes only to the registered real-name account"
            ],
            [
              "Receive a KRW deposit above your limit",
              "Held or returned",
              "Per-account and per-day KRW limits apply"
            ]
          ]
        }
      },
      {
        "h": "Checking the name before you deposit",
        "p": [
          "Open Upbit's KRW deposit screen and compare the account holder name it displays with the name printed on your bank account and your ID. If you changed your legal name (marriage, Romanisation) one of the three is stale. Update the exchange account's verified name or the bank record first; do not send a test deposit from an account you know does not match.",
          "When the account is right, deposits still arrive under the exchange's deposit limits and hours, and the first deposit after opening may carry a 24-hour withdrawal restriction for anti-fraud reasons."
        ],
        "code": {
          "lines": [
            "# the three names that must match exactly:",
            "#   1) bank account holder name (on the bank record)",
            "#   2) exchange account name (after real-name verification)",
            "#   3) identity document name",
            "",
            "# KRW deposit rules:",
            "#   - only from the listed real-name account",
            "#   - the account is registered to this exchange only",
            "#   - withdrawal goes only back to the same account",
            "",
            "# if a transfer was sent from a wrong account:",
            "#   contact the exchange support and your bank; a return",
            "#   takes days and may carry a fee"
          ]
        }
      },
      {
        "h": "Changing banks or accounts",
        "p": [
          "Changing the bank account linked to an exchange is not a simple edit. You generally have to close the old link (withdraw all KRW first) and complete fresh real-name verification with the new account on the exchange, and the new account must be at the exchange's current partner bank. A new account also starts its own deposit limits and first-deposit holding period.",
          "If verification keeps failing and the names look the same, check for a middle name, a hyphen, or full-width versus half-width characters that the bank record formats differently; the exchange will tell you which field failed."
        ],
        "ul": [
          "<b>Use only your own account.</b> Third-party KRW transfers do not credit and can trigger a hold.",
          "<b>One exchange per account.</b> Registering a bank account at a second exchange requires a different account.",
          "<b>Match the display name.</b> Compare the exchange's deposit screen with your bank record before sending.",
          "<b>Finish a bank change properly.</b> Empty the old link, close it, then verify the new account from scratch."
        ],
        "warn": "Do not borrow another person's bank account or lend yours to someone else's exchange account. In Korea that crosses the real-name rules and can freeze both accounts and be reported as a suspicious transaction."
      }
    ],
    "faq": [
      {
        "q": "Why can't I deposit KRW into Upbit from my other bank account?",
        "a": "KRW deposits are accepted only from the real-name verified account registered with Upbit at its partner bank. Transfers from any other account, even one in your own name at another bank, are rejected or returned."
      },
      {
        "q": "Can I link the same bank account to Upbit and Bithumb?",
        "a": "No. A bank account registered for real-name verification at one exchange cannot be registered at another; each exchange needs its own verified real-name account at its partner bank."
      },
      {
        "q": "Why does Upbit say my bank account name does not match?",
        "a": "The bank record, the exchange account and your ID must agree exactly, including spelling and Romanisation. A middle name, hyphen or width difference can make verification fail."
      },
      {
        "q": "How do I change the bank account linked to Upbit?",
        "a": "Withdraw the KRW balance, close the old account link, then complete real-name verification with a new account at Upbit's partner bank. The new account starts its own limits and first-deposit hold."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-upbit-krw-deposit-account-name-mismatch.html",
        "t": "Upbit KRW account name mismatch",
        "d": "Why a deposit or withdrawal fails when the bank name and account name differ."
      },
      {
        "h": "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html",
        "t": "Upbit 24-hour first-deposit limit",
        "d": "Why KRW cannot be withdrawn right after the first deposit."
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Upbit Travel Rule deposit block",
        "d": "When a crypto deposit is blocked because the sender venue is not verified."
      }
    ]
  },
  {
    "slug": "crypto-cex-upbit-foreigner-nonresident-account",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Upbit Sign-Up",
    "question": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
    "shortQ": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card in their own name, a Korean mobile number and a real-name account at the exchange's partner bank, and non-residents without an ARC cannot open a KRW account — crypto-only accounts and foreigner rules differ by exchange and region",
    "title": "Can a Foreigner or Non-Resident Open an Upbit Account? | AutoCat",
    "desc": "Upbit KRW accounts need Korean real-name verification: an Alien Registration Card, a Korean phone in your name and a partner-bank account. Non-residents without an ARC cannot.",
    "keywords": "upbit foreigner account, upbit non resident, upbit alien registration card, upbit foreigner krw deposit, upbit foreigner verification, upbit account for foreigners",
    "lede": "A visitor or overseas resident often tries to open a Korean exchange account because a token is listed there. On Upbit the KRW side is tied to the same real-name banking rules that apply to Korean customers. Foreign nationals resident in Korea can verify if they hold the right identity document and a domestic bank account; non-residents who are not registered in Korea generally cannot use the KRW rail.",
    "short": [
      {
        "b": "Residency document is the gate.",
        "t": "Foreign nationals resident in Korea use their Alien Registration Card (외국인등록증) for real-name verification; a passport alone does not satisfy the Korean real-name check."
      },
      {
        "b": "A Korean phone and bank account are needed.",
        "t": "The mobile number must be registered in your own name in Korea and the KRW account must be a real-name account at the exchange's partner bank."
      },
      {
        "b": "Non-residents are usually limited.",
        "t": "Without a residence card and domestic bank account the KRW account cannot be verified; rules for crypto-only use and for restricted jurisdictions vary by exchange and can block sign-up entirely."
      }
    ],
    "blocks": [
      {
        "h": "What a foreign national needs at a Korean exchange",
        "p": [
          "Korean exchanges perform real-name verification against domestic identity records. For a foreign national this means an Alien Registration Card with a valid stay, a mobile phone subscribed in the same name, and a bank account in the same name at the exchange's partner bank. The names on the ARC, the phone contract and the bank account must line up, which is why a spelling difference on the card can stall verification.",
          "Some exchanges and some nationalities face extra restrictions: countries on international sanctions or FATF grey lists may be excluded, and accounts opened before a residence status change may need re-verification. The exchange's own help page lists the accepted documents and restrictions for your case."
        ],
        "table": {
          "head": [
            "Your status",
            "Korean KRW account",
            "What is needed"
          ],
          "rows": [
            [
              "Foreign national with a valid ARC",
              "Usually possible",
              "ARC, Korean phone in your name, partner-bank account in your name"
            ],
            [
              "Short-term visitor / non-resident",
              "Generally not available",
              "No ARC means no domestic real-name account"
            ],
            [
              "Korean national",
              "Yes",
              "Korean ID and partner-bank real-name account"
            ],
            [
              "Nationality from a restricted jurisdiction",
              "Blocked",
              "Exchange policy or sanctions screening rejects the sign-up"
            ],
            [
              "ARC expired or address changed",
              "Account may be limited",
              "Re-verify with the renewed ARC"
            ]
          ]
        }
      },
      {
        "h": "The steps that actually block people",
        "p": [
          "The sequence matters: get the ARC first, then a Korean mobile contract in your name, then the bank account, then the exchange sign-up. Opening the account in the wrong order produces a verification failure that looks like an exchange bug. When the bank account exists, the exchange links it as your real-name KRW account and lifts the sign-up block.",
          "A common mistake is using a phone number registered to a friend or employer, or a bank account opened on a different spelling of the name. Both fail the matching step and cannot be fixed from the exchange side."
        ],
        "code": {
          "lines": [
            "# order of steps for a foreign national in Korea:",
            "#   1) Alien Registration Card (valid stay, name exactly as in passport)",
            "#   2) Korean mobile contract in the same name",
            "#   3) bank account in the same name at the exchange's partner bank",
            "#   4) exchange sign-up with ARC and phone verification",
            "#   5) link the real-name KRW account",
            "",
            "# check before step 4:",
            "#   - all three names spelled identically",
            "#   - phone contract is in your own name, not a company plan",
            "#   - visa type allows the account (check the exchange's list)"
          ]
        }
      },
      {
        "h": "If you cannot open a KRW account",
        "p": [
          "Without a Korean real-name account, looking for a way around the rule is a bad trade: using someone else's account is illegal under the real-name rules and will freeze the funds. Legitimate alternatives are an exchange licensed in your own country of residence or a self-custody wallet, with the usual care about which tokens are listed where.",
          "Never buy a verified exchange account from a third party. Such accounts are usually stolen identities, get frozen on the first withdrawal, and leave the buyer with no legal claim to the funds."
        ],
        "ul": [
          "<b>ARC first.</b> Real-name verification starts with a valid Alien Registration Card in the same spelling as your bank and phone records.",
          "<b>Own-name phone and bank.</b> Accounts registered to someone else fail the match.",
          "<b>Check nationality restrictions.</b> Sanctions and exchange policy can block sign-up regardless of documents.",
          "<b>No account purchase.</b> Buying a verified account is identity fraud and the money is routinely frozen."
        ],
        "warn": "Do not use a friend's or employer's Korean bank account or phone number to verify an exchange account. The real-name rule makes the account owner responsible, deposits get frozen, and the account holder can face a criminal report."
      }
    ],
    "faq": [
      {
        "q": "Can a foreigner open an Upbit account?",
        "a": "A foreign national legally resident in Korea can usually verify with an Alien Registration Card, a Korean phone in their own name and a real-name bank account at Upbit's partner bank. Non-residents without an ARC generally cannot open the KRW account."
      },
      {
        "q": "Does Upbit accept a passport for verification?",
        "a": "For Korean real-name verification the usual document for foreign nationals is the Alien Registration Card, not a passport alone, because the check runs against domestic records."
      },
      {
        "q": "Why did my Upbit verification fail with the right documents?",
        "a": "The most common causes are a name spelling mismatch between ARC, phone contract and bank account, a phone registered to someone else, or an ARC that has expired or does not match the current address."
      },
      {
        "q": "Can I use someone else's Korean bank account for Upbit?",
        "a": "No. KRW deposits must come from your own verified real-name account; a third-party account fails the name check, is returned or frozen, and violates the real-name rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-one-account-per-bank-realname.html",
        "t": "Upbit real-name bank account rules",
        "d": "Why the bank account name must match and one account serves one exchange."
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Upbit Travel Rule deposit block",
        "d": "When a crypto deposit needs sender and beneficiary information."
      },
      {
        "h": "/qa/crypto-vpn-region-restricted-exchange.html",
        "t": "Exchange region restriction and VPN",
        "d": "Why a VPN does not fix a region-restricted exchange account."
      }
    ]
  },
  {
    "slug": "crypto-cex-coinbase-exchange-vs-wallet-transfer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Coinbase",
    "question": "Why can't I see my Coinbase Wallet funds in my Coinbase exchange account?",
    "shortQ": "Coinbase and Coinbase Wallet are two separate products: the exchange account is custodial and shows only what is held on Coinbase, while Coinbase Wallet is a self-custody app whose keys stay on your device — a transfer between them is an on-chain withdrawal and deposit, with a network fee and the right network, not an internal account move",
    "title": "Coinbase Exchange vs Coinbase Wallet: Why Funds Differ | AutoCat",
    "desc": "Coinbase and Coinbase Wallet are separate products: one is custodial, one keeps keys on your device. Moving funds between them is an on-chain transfer, not an account transfer.",
    "keywords": "coinbase wallet vs coinbase, coinbase wallet funds not in coinbase, transfer coinbase to coinbase wallet, coinbase wallet not showing, coinbase exchange wallet difference",
    "lede": "The name is the same, so it is easy to assume the Coinbase app and Coinbase Wallet share a balance. They do not. Coinbase, the exchange, holds your crypto for you in custody and you sign in with an email and 2FA. Coinbase Wallet is a separate self-custody app that generates a wallet on your phone, with a recovery phrase that only you hold. Moving coins between them is a normal blockchain transaction.",
    "short": [
      {
        "b": "Two logins, two balances.",
        "t": "An exchange account shows only assets Coinbase holds for you; Coinbase Wallet shows only the addresses created inside that app on your device."
      },
      {
        "b": "Moving between them is on-chain.",
        "t": "From Coinbase you send to the Wallet's receive address as a withdrawal with a network fee; from Wallet you send to the exchange deposit address for the matching network."
      },
      {
        "b": "Recovery is different.",
        "t": "Coinbase exchange support can help with a locked account; a Coinbase Wallet can only be restored from its 12-word recovery phrase, which Coinbase does not have."
      }
    ],
    "blocks": [
      {
        "h": "What each product actually is",
        "p": [
          "Coinbase (the exchange) is a custodial account: the company holds the private keys, the account is tied to your verified identity, and you can buy with a bank account, trade and withdraw to an address you control. Coinbase Wallet (the app and browser extension) is a self-custody wallet: the private keys are generated and stored on your device and protected by a password or biometrics, and Coinbase cannot move the funds or reset the wallet.",
          "Because the two are separate, someone who bought ETH on Coinbase and then installed Coinbase Wallet will see an empty wallet until they send the ETH across. A bank withdrawal, an ACH hold or a Coinbase balance does not appear in the Wallet's portfolio."
        ],
        "table": {
          "head": [
            "Feature",
            "Coinbase exchange",
            "Coinbase Wallet"
          ],
          "rows": [
            [
              "Who holds the keys",
              "Coinbase, in custody",
              "You, on your device"
            ],
            [
              "Login",
              "Email, password, 2FA",
              "Wallet password or biometrics, plus recovery phrase backup"
            ],
            [
              "Account recovery",
              "Support can help",
              "Only the 12-word recovery phrase restores it"
            ],
            [
              "Moving funds across",
              "Withdraw to the Wallet address",
              "Send to the exchange deposit address"
            ],
            [
              "Fees",
              "Trade spread and withdrawal network fee",
              "Network fee for the on-chain transfer"
            ]
          ]
        }
      },
      {
        "h": "Moving funds in either direction",
        "p": [
          "From the exchange to the Wallet: open Coinbase, choose Send, enter the coin and the network, and paste the address shown on the Wallet's Receive screen. Check that both screens name the same network; a USDC or ETH send on Base is not the same transfer as on Ethereum. Send a small test first if the amount is large or the network is new for you.",
          "From the Wallet to the exchange: in the exchange open Deposit for that coin, pick the network and copy the address (and memo if one is shown), then in Coinbase Wallet choose Send, paste it and select the same network. When the transaction confirms and reaches the exchange's confirmation threshold, the balance appears in the exchange account."
        ],
        "code": {
          "lines": [
            "# exchange -> Coinbase Wallet",
            "#   Coinbase app -> Send -> coin + network",
            "#   Coinbase Wallet -> Receive -> copy the address",
            "#   check the network matches on both screens",
            "",
            "# Coinbase Wallet -> exchange",
            "#   Coinbase app -> Deposit -> coin + network -> copy address (+ memo)",
            "#   Coinbase Wallet -> Send -> paste address -> same network",
            "",
            "# never send one network's asset to an address for another;",
            "# check a small test transfer before a large one"
          ]
        }
      },
      {
        "h": "If the funds still do not show up",
        "p": [
          "First find the transaction hash in the sending side's history and look it up on the block explorer for that network. If the hash does not exist, the send never broadcast. If it is confirmed but the receiving side shows nothing, either the receiving side needs more confirmations, the wrong network or token contract was used, or a deposit memo was omitted.",
          "Support cannot recover a Coinbase Wallet without its recovery phrase, and Coinbase staff never ask for a phrase. Anyone in a chat asking for the 12 words to 'sync' or 'verify' the Wallet is trying to take the funds."
        ],
        "ul": [
          "<b>Check the network.</b> Base, Ethereum, Polygon and Solana are different rails for the same USDC symbol.",
          "<b>Use the tx hash.</b> The explorer proves whether the transfer landed on-chain.",
          "<b>Wait for confirmations.</b> An exchange credits after its threshold, not on the first block.",
          "<b>Guard the recovery phrase.</b> Coinbase Wallet has no password reset without the 12 words."
        ],
        "warn": "Coinbase support cannot see, freeze or recover assets in a Coinbase Wallet, and will never ask for the wallet's recovery phrase. Any message offering to restore a Wallet for a fee or a phrase is a scam."
      }
    ],
    "faq": [
      {
        "q": "Are Coinbase and Coinbase Wallet the same account?",
        "a": "No. Coinbase is a custodial exchange account; Coinbase Wallet is a self-custody app or extension with keys on your device. They have separate balances and are linked only by an on-chain transfer."
      },
      {
        "q": "How do I transfer from Coinbase to Coinbase Wallet?",
        "a": "Copy the receive address for the coin and network shown in Coinbase Wallet, then use Send in the Coinbase exchange app with the same network. It is a withdrawal and carries a network fee."
      },
      {
        "q": "Why does Coinbase Wallet show zero after I bought crypto on Coinbase?",
        "a": "The purchase sits in the custodial exchange account, not in the Wallet. You have to send it from the exchange to the Wallet address to see it there."
      },
      {
        "q": "Can Coinbase support recover my Coinbase Wallet?",
        "a": "No. The Wallet is self-custody and only its 12-word recovery phrase can restore it. Coinbase staff cannot reset it and never ask for the phrase."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "Coinbase Wallet smart wallet passkey",
        "d": "How a Coinbase Wallet passkey sign-in works and why it fails."
      },
      {
        "h": "/qa/crypto-coinbase-withdrawal-pending.html",
        "t": "Coinbase withdrawal pending",
        "d": "Why a withdrawal from Coinbase can stay pending and when to worry."
      },
      {
        "h": "/qa/crypto-usdt-sent-wrong-network-recovery.html",
        "t": "USDT sent on the wrong network",
        "d": "What a wrong-network send between wallets and exchanges looks like."
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-confirmations-pending",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Deposits",
    "question": "Why is my crypto deposit still pending after the transaction is confirmed?",
    "shortQ": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the transaction as confirmed at one block while the venue waits for several more, the balance can stay in 'confirming' for minutes to hours depending on the coin, network congestion and the venue's policy, and a pending deposit should never be resent",
    "title": "Deposit Still Pending After On-Chain Confirmation: Why | AutoCat",
    "desc": "Exchanges wait for their own number of confirmations and risk checks before crediting a deposit. A confirmed transaction can stay pending for minutes or hours; do not resend it.",
    "keywords": "crypto deposit pending, exchange deposit confirming, deposit not credited after confirmation, binance deposit confirming, coinbase deposit pending, how many confirmations exchange",
    "lede": "A block explorer and an exchange disagree about the word 'confirmed'. The explorer marks a transaction confirmed once it is in a block; the exchange waits for its own confirmation count, then runs its deposit checks. During that gap the deposit shows as pending or confirming, and the first reaction — sending again — is the one thing that can turn a delayed deposit into a doubled loss.",
    "short": [
      {
        "b": "The exchange's threshold is not one block.",
        "t": "Each venue publishes how many confirmations it wants per coin and network; many want a handful, some want dozens, and a reorg or congestion pauses the count."
      },
      {
        "b": "Risk checks come after the chain.",
        "t": "Even at the threshold, a deposit can pass through anti-money-laundering screening — large amounts, new accounts, tainted coins — before it is credited."
      },
      {
        "b": "The tx hash is the judge.",
        "t": "Look up the transaction on the explorer: if it is confirmed there and the address and network match the exchange's deposit page, wait; if not found, the sender never broadcast it."
      }
    ],
    "blocks": [
      {
        "h": "Where a pending deposit is stuck",
        "p": [
          "A deposit has four stages: broadcast, inclusion in a block, the exchange's confirmation threshold, and the credit (after its own checks). A transaction that is confirmed on the explorer is past stage two. If the exchange still says confirming, it is in stage three — usually just waiting for more blocks, sometimes for the network's nodes to recover from a stall. If it says 'credited' but the balance is not visible, check whether the account has a separate spot/funding balance or a subaccount.",
          "Different assets need very different confirmation counts. Bitcoin, Ethereum and TRON are the usual suspects for a wait; L2 and some newer chains credit quickly. The exchange's deposit page lists the count next to the coin and network — that page is the rule for this deposit."
        ],
        "table": {
          "head": [
            "What the explorer shows",
            "What it means",
            "What to do"
          ],
          "rows": [
            [
              "Tx not found",
              "The sender never broadcast it or sent on another network",
              "Ask the sender for the hash and network; do not resend"
            ],
            [
              "1 confirmation, exchange says confirming",
              "The venue's threshold is higher",
              "Wait; the count rises with each block"
            ],
            [
              "Confirmed long ago, exchange still pending",
              "Risk review or venue maintenance",
              "Contact support with the tx hash; keep the record"
            ],
            [
              "Credited in the exchange's history, balance looks wrong",
              "Funds in another wallet view (spot vs funding) or a subaccount",
              "Check the sub-balances before assuming a loss"
            ],
            [
              "Deposit memo or tag was omitted",
              "Venue cannot match the deposit to the user",
              "Open a deposit credit request with the tx hash"
            ]
          ]
        }
      },
      {
        "h": "What to check before opening a ticket",
        "p": [
          "Copy the transaction hash from the sender's history and look it up on the explorer for the coin's network. Confirm that the destination address matches the exchange's deposit address for that coin and network, that any memo or tag matches, and that the amount equals what was sent. Then look at the exchange's deposit history: a pending line often names the confirmation count it has reached and the threshold.",
          "If the deposit went through another exchange or a smart contract, the sender's withdrawal page shows a hash the chain can verify. If the sender has only a screenshot and no hash, the deposit may not exist."
        ],
        "code": {
          "lines": [
            "# before contacting support, collect:",
            "#   - tx hash",
            "#   - network / chain",
            "#   - from address (sender)",
            "#   - to address (exchange deposit address)",
            "#   - amount, and the date/time in UTC",
            "#   - memo or tag if the coin uses one",
            "",
            "# check on the block explorer:",
            "#   - status: confirmed or pending?",
            "#   - confirmations: how many now?",
            "#   - is the to address the one on the exchange deposit page?",
            "",
            "# the exchange deposit history shows:",
            "#   - pending/confirming, credited, or failed"
          ]
        }
      },
      {
        "h": "Do not resend and do not pay a fixer",
        "p": [
          "If the transaction is confirmed on-chain, the money already moved to the address the exchange controls; sending a second transfer adds a second problem. If the sender's wallet shows the transaction as failed or dropped, then the funds never left and a reset or re-broadcast may be appropriate depending on the wallet.",
          "Anyone who contacts you saying the deposit is stuck and can release it for a fee is running a scam. Exchange deposit support is free and is initiated from inside your account."
        ],
        "ul": [
          "<b>Check the explorer first.</b> The tx hash settles whether the transfer happened.",
          "<b>Match address, network and memo.</b> Most stuck deposits are a wrong network or missing tag.",
          "<b>Look at the venue's history.</b> It shows the confirmation count and whether the credit is done.",
          "<b>Never resend a confirmed deposit.</b> Wait for the venue's threshold or open a ticket with the hash."
        ],
        "warn": "A deposit that is confirmed on-chain is already with the exchange. Sending the amount again to speed it up doubles the exposure and does not help the original deposit credit any faster."
      }
    ],
    "faq": [
      {
        "q": "How long does an exchange deposit take to be credited after on-chain confirmation?",
        "a": "It depends on the coin, network and venue: the exchange waits for its own confirmation count and then runs its checks, which can take minutes to hours, or days during a network stall or risk review. Check the deposit page's stated confirmation count."
      },
      {
        "q": "Why does the explorer show confirmed but the exchange says pending?",
        "a": "Because the exchange requires more confirmations than the one block the explorer counted, and then applies its own deposit checks. As long as the to address and network match, the deposit normally credits once the threshold is met."
      },
      {
        "q": "Should I send another transaction if my deposit is still pending?",
        "a": "No. If the tx hash is confirmed on-chain, sending again does not speed anything up and adds a second transfer. Wait for the venue's threshold or open a support ticket with the hash."
      },
      {
        "q": "The deposit shows credited in the history but my balance is not there — where is it?",
        "a": "Check the other balance views in the account (spot versus funding, main versus subaccount). Some venues credit a funding view or a separate wallet and do not show it on the trading balance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchange-minimum-deposit-not-credited.html",
        "t": "Exchange minimum deposit not credited",
        "d": "When a deposit is below the venue's smallest accepted amount."
      },
      {
        "h": "/qa/crypto-exchange-deposit-memo-tag-missing.html",
        "t": "Deposit memo or tag missing",
        "d": "Why a shared-address deposit needs its memo to be credited."
      },
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "Deposits suspended for wallet maintenance",
        "d": "Where a deposit goes while a network is paused for maintenance."
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-suspended-wallet-maintenance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Maintenance",
    "question": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
    "shortQ": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or migrates wallets; a transaction broadcast during the pause shows as confirming but is normally credited once the maintenance ends, so wait for the announcement and never resend — if it is still missing after the network reopens, open a ticket with the tx hash",
    "title": "Exchange Wallet Maintenance: Where Is My Deposit? | AutoCat",
    "desc": "During wallet maintenance an exchange pauses deposits and withdrawals on a network. A transfer sent meanwhile is usually credited after the pause, so wait instead of resending.",
    "keywords": "exchange wallet maintenance deposit, binance wallet maintenance, deposit suspended maintenance, crypto deposit during maintenance, wallet maintenance pending deposit, exchange maintenance deposit lost",
    "lede": "A notice saying a coin's deposits and withdrawals are suspended for wallet maintenance, node upgrade or network upgrade is routine. The exchange pauses the chain so it can move to a new node or wallet without losing track of deposits. A transfer sent while the pause is in effect is not lost: it sits on the chain at the exchange's address and is credited once the venue turns deposits back on and processes the backlog.",
    "short": [
      {
        "b": "Deposits and withdrawals pause together.",
        "t": "The exchange suspends the whole chain on its side — deposits will not show as credited and withdrawals are rejected — while it works on the nodes or wallets."
      },
      {
        "b": "Coins sent meanwhile are usually safe.",
        "t": "The blockchain is unaffected by the exchange's pause; the transaction is confirmed on-chain and the exchange credits it when maintenance ends and its confirmations resume."
      },
      {
        "b": "Never resend.",
        "t": "Sending the same amount again during the pause doubles the transfer and cannot make the first one appear faster; keep the tx hash and wait for the announcement."
      }
    ],
    "blocks": [
      {
        "h": "Why a network is put into maintenance",
        "p": [
          "Exchanges run their own nodes and wallets for every chain they support. A scheduled upgrade, a chain hard fork, a node version change, or an internal wallet migration means the venue must take the network offline for a while: deposits are not credited and withdrawals are refused with a message such as 'network maintenance' or 'wallet upgrade'. The announcement usually gives a start time and an estimated reopening.",
          "Unscheduled maintenance happens too — after a chain halt, a congestion spike or a security advisory. In both cases the exchange's own status page and announcement channel are the source of truth; a deposit during the pause should not be treated as lost just because the history says pending."
        ],
        "table": {
          "head": [
            "Situation",
            "Deposit status",
            "What to do"
          ],
          "rows": [
            [
              "Scheduled wallet upgrade announced in advance",
              "Deposits paused during the window",
              "Wait for the reopening notice; transfer after it"
            ],
            [
              "Sent while paused, tx confirmed on-chain",
              "Not credited yet",
              "Keep the tx hash; it credits after reopening"
            ],
            [
              "Sent while paused, tx still unconfirmed",
              "Waiting for network confirmations",
              "Watch the explorer; no action needed"
            ],
            [
              "Maintenance ends, deposit still missing after hours",
              "Backlog or manual check",
              "Open a ticket with the hash and screenshots"
            ],
            [
              "Deposit sent on the wrong network during the pause",
              "Different chain, not the paused wallet",
              "Contact support; wrong-network recovery rules apply"
            ]
          ]
        }
      },
      {
        "h": "How to verify your deposit during the pause",
        "p": [
          "Find the transaction hash on the sending side, then look it up on the explorer for that network. A confirmed transaction to the exchange's own deposit address is safe even when the exchange shows the coin as suspended. Check the amount, the address and any memo/tag against the exchange's deposit page for that coin.",
          "On the exchange's Announcements page, look for a 'Deposits & Withdrawals suspended' notice and its estimated reopening time; after the reopening notice there is usually a short window while the backlog is credited."
        ],
        "code": {
          "lines": [
            "# during a wallet maintenance suspense:",
            "#   1) copy the tx hash from the sender's history",
            "#   2) open the explorer for that network",
            "#   3) confirm: status, to address, amount, memo/tag",
            "#   4) save a screenshot of the deposit page showing the coin",
            "",
            "# after maintenance ends:",
            "#   5) check the exchange's deposit history again",
            "#   6) wait for the backlog to clear (often within hours)",
            "#   7) if still missing, ticket: hash, network, amount, time UTC"
          ]
        }
      },
      {
        "h": "After the network reopens",
        "p": [
          "Most deposits credit shortly after the venue resumes. If a deposit is still missing a day after the reopening notice, contact support inside the account with the tx hash, the network, the amount and the time in UTC. The support team can see whether the deposit landed at the exchange's wallet and queue a manual credit.",
          "Do not pay any third party who claims they can expedite the credit. Exchange support does not charge for a maintenance-related credit and never asks for a withdrawal to an outside wallet to release funds."
        ],
        "ul": [
          "<b>Wait for the reopening notice.</b> Deposits restore when the exchange re-enables the network, not before.",
          "<b>Keep the tx hash.</b> It is the only proof the transfer exists on-chain.",
          "<b>Do not resend.</b> A second transfer during maintenance doubles the amount in flight.",
          "<b>Ticket after a day.</b> If the network reopened and the deposit is missing, support can investigate with the hash."
        ],
        "warn": "A message saying you must 'pay a maintenance fee to release the pending deposit' is a scam. Wallet maintenance is free to the customer and the exchange credits the deposit automatically when the network comes back."
      }
    ],
    "faq": [
      {
        "q": "Is my deposit lost if I sent it during wallet maintenance?",
        "a": "Usually not. The exchange pauses only its own accounting and node access; the transfer is on-chain at its deposit address and is credited after maintenance ends and confirmations resume. Keep the tx hash and wait for the reopening notice."
      },
      {
        "q": "Should I send the deposit again while the network is under maintenance?",
        "a": "No. Sending again cannot speed up the first deposit and creates a second transfer. Wait for the exchange to re-enable the network, then check the deposit history."
      },
      {
        "q": "How long can wallet maintenance last?",
        "a": "Scheduled upgrades are often a few hours, but node problems or a hard fork can stretch the window. The exchange's announcement gives the estimated reopening and posts updates if it changes."
      },
      {
        "q": "The network is back and my deposit is still not credited — what now?",
        "a": "Open a support ticket inside the exchange with the transaction hash, the network, the amount, the time in UTC and screenshots of the deposit page. The venue can check whether the deposit reached its wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-withdrawal-network-congestion.html",
        "t": "Binance network congestion pause",
        "d": "Why withdrawals pause when a chain is congested or congested after an upgrade."
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Deposit pending after confirmation",
        "d": "How confirmation thresholds and checks delay an exchange credit."
      },
      {
        "h": "/qa/crypto-cex-hard-fork-withdrawal-suspension.html",
        "t": "Hard fork withdrawal suspension",
        "d": "Why exchanges pause a coin around a scheduled chain hard fork."
      }
    ]
  },
  {
    "slug": "crypto-cex-withdrawal-address-invalid-contract",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Withdrawals",
    "question": "Why does the exchange say my withdrawal address is invalid for this token?",
    "shortQ": "An exchange rejects a withdrawal address when it is the token's contract address instead of a wallet address, when the address belongs to a different network than the one selected, when the format fails that chain's checksum or prefix, or when the venue refuses contract and exchange-owned addresses for a coin — so pick the token, the network and a personal wallet address in that order",
    "title": "Exchange Says Withdrawal Address Is Invalid: Why | AutoCat",
    "desc": "An exchange rejects a withdrawal address when it is a token contract, belongs to another network, fails the chain's format or is a contract the venue will not send to.",
    "keywords": "withdrawal address invalid exchange, binance invalid address, contract address vs wallet address, exchange withdrawal wrong network address, erc20 token contract address, exchange withdrawal address rejected",
    "lede": "The invalid-address error is usually one of four mixes: the token's contract address pasted where a wallet address belongs, an address from a different chain than the selected network, a format failure such as a missing check digit or wrong prefix, or a smart-contract or exchange address the venue will not send to. The token, the network and the address must all belong to the same rail.",
    "short": [
      {
        "b": "A token contract is not a wallet.",
        "t": "The 0x address shown on an explorer as the token's contract holds the token's code, not your balance; sending there can burn the funds or trap them."
      },
      {
        "b": "Address format belongs to a network.",
        "t": "A TRON address starting with T, a Bitcoin bc1 address and an Ethereum 0x address are not interchangeable; picking the wrong network rejects or misroutes the send."
      },
      {
        "b": "Some destinations are refused on purpose.",
        "t": "Exchanges often block withdrawals to contract addresses, to other exchange addresses without a memo, or to addresses whose checksum does not validate."
      }
    ],
    "blocks": [
      {
        "h": "The four causes behind 'invalid address'",
        "p": [
          "When the withdrawal form validates an address it checks the chain's format, compares the address with the selected network and applies its own internal rules. A token contract address looks like a valid Ethereum address and passes the checksum, so only the venue's warning or a later loss reveals the mistake. Cross-network mistakes are cheaper to catch because the formats differ, though some chains share the 0x format and only the network selection tells them apart.",
          "A wallet address you generated in a hardware wallet or a self-custody app is what the form expects. An address copied from a pool, a token page or a contract's 'Read contract' tab is not."
        ],
        "table": {
          "head": [
            "What you pasted",
            "Why it is rejected",
            "What to paste instead"
          ],
          "rows": [
            [
              "Token contract address (USDC, USDT, etc.)",
              "It is the token's code, not your wallet",
              "Your own wallet address on that network"
            ],
            [
              "Address of another network (TRON T... for ERC-20)",
              "Network mismatch",
              "The address for the exact network selected"
            ],
            [
              "Ethereum address with a bad checksum or typo",
              "Format validation fails",
              "Re-copy from the wallet; do not edit by hand"
            ],
            [
              "A smart-contract wallet or exchange address",
              "Venue policy or memo missing",
              "A personal wallet address, or the venue's memo/address pair"
            ],
            [
              "An address with spaces or line breaks from a chat",
              "Characters outside the alphabet",
              "Copy from the wallet's own Receive screen"
            ]
          ]
        }
      },
      {
        "h": "Checking before you confirm",
        "p": [
          "Pick the coin first, then the network, then paste the address — the reverse order is how people select a network that does not match the address already copied. When both sides are in your hands, compare the first and last four characters of the address against the wallet's Receive screen, and for large amounts send a tiny test first.",
          "If the destination is another exchange or a smart-contract wallet, the receiving side may require a memo, tag or a specific deposit network; an exchange address without that memo is usually rejected or becomes a support case."
        ],
        "code": {
          "lines": [
            "# the order that avoids most invalid-address errors:",
            "#   1) choose the coin",
            "#   2) choose the network (same name on sender and receiver)",
            "#   3) paste the address copied from the wallet's Receive screen",
            "#   4) if the receiver shows a memo/tag, enter it too",
            "#   5) send a small test before the full amount",
            "",
            "# a token contract address looks like a wallet address:",
            "#   never copy the 'Contract' field from an explorer",
            "#   copy the address from your own wallet's Receive screen",
            "",
            "# formats:  ETH/L2 0x...  TRON T...  BTC bc1...  SOL base58"
          ]
        }
      },
      {
        "h": "If you already sent to the wrong address",
        "p": [
          "A send to a contract address can sometimes be rescued only by the contract's owner, and usually cannot. A send to a wallet address on the wrong network is recoverable if you control that address on the other chain and the token exists there, but it needs a wallet with that chain imported. Contact the receiving exchange if the address belongs to it, with the tx hash and the address; if the address is not the venue's, it is not their deposit and they cannot credit it.",
          "Before sending anything else, confirm the destination address directly in the receiving wallet app rather than from a chat, an email or a browser extension popup."
        ],
        "ul": [
          "<b>Contract is not wallet.</b> Never send to the token's contract address from an explorer.",
          "<b>Network names must match.</b> The same ticker can use different address formats on different chains.",
          "<b>Copy, do not type.</b> A single wrong character fails the checksum, or worse passes and loses the funds.",
          "<b>Test first.</b> A small test shows the address and network are right before the large transfer."
        ],
        "warn": "A 'withdrawal address saved from a previous chat or email' is the most common way funds go to a scammer's wallet. Always read the receive address from the wallet app itself and compare its first and last characters before confirming."
      }
    ],
    "faq": [
      {
        "q": "Why does the exchange say my USDT address is invalid?",
        "a": "The most common reasons are pasting the USDT contract address instead of your wallet address, selecting a network that does not match the address (ERC-20 versus TRC-20), or a typo or checksum failure in the address."
      },
      {
        "q": "What is the difference between a contract address and a wallet address?",
        "a": "A contract address is where the token's code lives on the blockchain; a wallet address is your own account that can hold the token. Sending tokens to the contract address usually loses them or makes them unrecoverable."
      },
      {
        "q": "Can I withdraw to an address of a different network by mistake?",
        "a": "The exchange form normally rejects an address whose format does not match the selected network. Chains that share a 0x format can slip through, which is why you must confirm the network on the receiving wallet."
      },
      {
        "q": "The address is my own and the format is right — why is it still rejected?",
        "a": "The venue may refuse contract (smart-wallet) addresses or exchange-owned addresses for that coin, or require a memo/tag. Try a personal wallet address or check the venue's withdrawal rules for that asset."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-usdt-sent-wrong-network-recovery.html",
        "t": "USDT sent on the wrong network",
        "d": "What happens when the network and the address do not match and when recovery is possible."
      },
      {
        "h": "/qa/crypto-ethereum-address-bad-checksum-invalid.html",
        "t": "Ethereum bad checksum address",
        "d": "Why a hand-edited 0x address fails the EIP-55 checksum."
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Binance deposit address changed",
        "d": "Why an old saved address can also be rejected as invalid."
      }
    ]
  },
  {
    "slug": "crypto-cex-anti-phishing-code-email",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Anti-Phishing Code",
    "question": "What is an exchange anti-phishing code, and should I set one?",
    "shortQ": "An anti-phishing code is a word or phrase you choose in the exchange's security settings: every genuine email from the venue then includes it, so an email that asks you to reset a password or approve a withdrawal without your code — or with a wrong one — is phishing; it costs nothing and is one of the simplest account protections to switch on",
    "title": "Exchange Anti-Phishing Code: What It Is and Why Set It | AutoCat",
    "desc": "An anti-phishing code is a phrase you set in an exchange account that appears in every genuine email. A message without it is likely phishing and should not be clicked.",
    "keywords": "anti-phishing code exchange, binance anti-phishing code, okx anti phishing code, bybit anti phishing code, exchange phishing email, anti phishing phrase, crypto email verification code",
    "lede": "Phishing emails imitate an exchange's password reset or withdrawal confirmation, and a good fake can be hard to tell from the real thing by design. An anti-phishing code gives the exchange a secret word to put in its mail. If a message that claims to be from the exchange does not carry the code you set, you know before you click that it was not sent by the exchange.",
    "short": [
      {
        "b": "You choose a short code in settings.",
        "t": "The anti-phishing code (or anti-phishing phrase) is set under the exchange account's security settings and is shown back to you in every official email."
      },
      {
        "b": "Mail without the code is phishing.",
        "t": "If an email asks for a password reset, a withdrawal approval or a deposit address and does not show your exact code, do not click any link or open any attachment."
      },
      {
        "b": "It does not protect a leaked login.",
        "t": "The code only proves the direction of the email — it does not stop someone who already has your password and 2FA from logging in; use it with 2FA and withdrawal whitelists."
      }
    ],
    "blocks": [
      {
        "h": "How the code works in practice",
        "p": [
          "Binance, OKX, Bybit, KuCoin, Kraken and most large venues offer an anti-phishing code. You type a phrase — often limited to letters and numbers and no spaces — and confirm it with 2FA. From then on the official mail templates include that phrase near the top. Changing the code requires logging in and confirming again, so an attacker who only has your email cannot change it.",
          "The code is a direction check: real mail from the exchange to you carries it. It cannot verify a website you opened from a search ad, a Telegram link or a bookmark, and it does not show on SMS messages on every venue. Treat a missing code as a reason to close the message and open the exchange app yourself."
        ],
        "table": {
          "head": [
            "What the email says",
            "Does it show your code?",
            "What to do"
          ],
          "rows": [
            [
              "Password reset request",
              "Yes, your exact code",
              "Still open the app to confirm; do not click from the mail if unsure"
            ],
            [
              "New withdrawal address added",
              "No code or wrong code",
              "Treat as phishing; check the app's security history instead"
            ],
            [
              "Login from a new device",
              "Yes, your code",
              "Confirm the login in the app; change password if not you"
            ],
            [
              "KYC review or account limited",
              "No code",
              "Open the exchange app or site directly, never the mail link"
            ],
            [
              "A deposit address change",
              "No code",
              "Do not send to an address sent by email; use the Deposit page"
            ]
          ]
        }
      },
      {
        "h": "Setting it up and checking a suspect email",
        "p": [
          "Log in to the exchange through its own app or typed address, open Security, find Anti-Phishing Code (or Anti-Phishing Phrase), enter a phrase you will recognise and confirm with 2FA. Do not use a word that is public on your social profiles. Give it a day and verify it appears in a genuine email from the exchange — for example by requesting a small action that sends mail — before relying on it.",
          "When a suspicious email arrives, do not hover or click its links. Compare the code in the message with the one in your settings. Then check the same claim inside the account: the app's login history, address whitelist or notification centre will show whether anything actually happened."
        ],
        "code": {
          "lines": [
            "# setting the anti-phishing code",
            "#   exchange app/site -> Security -> Anti-Phishing Code",
            "#   choose a short unique phrase -> confirm with 2FA",
            "#   test: request a genuine email and check the phrase appears",
            "",
            "# checking a suspicious message",
            "#   1) read the anti-phishing line; no code / wrong code = phishing",
            "#   2) do not click links or download attachments",
            "#   3) open the exchange app yourself and check login/withdrawal history",
            "#   4) report the email to the exchange's phishing report address",
            "",
            "# remember: the code proves the email is from the exchange,",
            "# not that a website you clicked is the exchange"
          ]
        }
      },
      {
        "h": "What the code does not cover",
        "p": [
          "Smishing and voice calls do not include the code on most venues, and a fake website does not either. If an 'exchange agent' on the phone asks you to read a verification code, move funds to a safe account, or install remote software, hang up and call the exchange using the number from its official website.",
          "Also remember that the code cannot recover a password reset that already went through. If your email account is compromised, the attacker can request resets; an anti-phishing code is one layer among 2FA, an authenticator app instead of SMS, and a withdrawal address whitelist."
        ],
        "ul": [
          "<b>Set a unique phrase.</b> Pick something recognisable that is not public on social media.",
          "<b>Verify a genuine email.</b> Confirm the code appears before treating a missing code as proof of phishing.",
          "<b>Do not click; check the app.</b> A password reset or withdrawal claim can be checked from inside the account.",
          "<b>Layer with 2FA and whitelist.</b> The code complements authenticator 2FA and a withdrawal address allowlist."
        ],
        "warn": "The anti-phishing code is not a login secret and no legitimate exchange will ask you to tell it the code over the phone or in chat. Anyone asking for it is trying to forge an email that will pass your check."
      }
    ],
    "faq": [
      {
        "q": "What does an exchange anti-phishing code do?",
        "a": "It is a phrase you set in the account's security settings that the exchange puts into every official email it sends you. If an email claiming to be from the exchange lacks the phrase, it is not from the exchange."
      },
      {
        "q": "Does the anti-phishing code stop account takeover?",
        "a": "No. It only helps you recognise phishing emails. Account protection still needs a strong unique password, an authenticator app rather than SMS, 2FA on withdrawals and an address whitelist."
      },
      {
        "q": "Can an attacker change my anti-phishing code?",
        "a": "Changing it requires logging in to the account and usually confirming with 2FA, so someone who only controls your email cannot alter it. If you receive mail without your code, do not click the links and check the account security history in the app."
      },
      {
        "q": "Do SMS messages from the exchange include the anti-phishing code?",
        "a": "Usually not. The code covers official email; texts and phone calls do not show it. Hang up on or ignore any caller who asks for a code, a transfer or remote access to your device."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-exchange-support-telegram-dm.html",
        "t": "Fake exchange support on Telegram",
        "d": "Why an exchange never opens support over a DM and how to report it."
      },
      {
        "h": "/qa/crypto-sec-phishing-email-display-name-spoof.html",
        "t": "Phishing email display-name spoofing",
        "d": "Why the sender name can look right while the domain is not."
      },
      {
        "h": "/qa/crypto-sec-2fa-code-share-phishing.html",
        "t": "2FA code sharing phishing",
        "d": "Why reading a 2FA code to a caller hands over the account."
      }
    ]
  },
  {
    "slug": "crypto-cex-email-change-withdrawal-frozen",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Account Security",
    "question": "I changed my email or password and now withdrawals are frozen — why?",
    "shortQ": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device — so that someone who hijacked the account cannot immediately empty it; the hold is usually 24 to 72 hours depending on the venue and clears on its own, and it cannot be lifted early by support",
    "title": "Withdrawals Frozen After Email or Password Change: Why | AutoCat",
    "desc": "After changing an email, password or 2FA, exchanges freeze withdrawals for 24-72 hours to block an account hijacker. The hold clears on its own, not by support.",
    "keywords": "exchange withdrawal frozen after password change, binance withdrawal disabled email change, withdrawal suspended 24 hours, okx 24 hour withdrawal hold, change email withdrawal lock, exchange security change hold",
    "lede": "A withdrawal freeze right after you changed your email or password is not a punishment or a bug. Exchanges deliberately cool down the withdrawal rail for a day or more after any change to how the account is accessed, because the typical account takeover starts with an email reset and ends with an immediate withdrawal. The wait gives the real owner time to notice and intervene.",
    "short": [
      {
        "b": "Any login-factor change starts the clock.",
        "t": "A new password, new email, changed 2FA, a new trusted device or turned-off anti-phishing settings can trigger a 24–72 hour withdrawal hold."
      },
      {
        "b": "The hold cannot be waived.",
        "t": "Support and VIP managers normally cannot shorten it; the timer is enforced by the platform to protect the account, not a manual review."
      },
      {
        "b": "If you did not make the change, act now.",
        "t": "A freeze you did not trigger means someone else changed the credentials; reset the password and 2FA from a clean device, revoke sessions and contact support."
      }
    ],
    "blocks": [
      {
        "h": "What triggers a withdrawal hold",
        "p": [
          "Exchanges differ in the detail, but the rule is the same: changes to the credentials that guard money cause a temporary restriction on moving that money. Changing the login email usually takes a confirmation from the old and new address and then freezes withdrawals for a period; resetting a password, resetting 2FA (when the venue allows it) or disabling the anti-phishing code triggers the same cooling-down. A withdrawal to a freshly added address may have its own separate delay.",
          "The notices are often worded as 'withdrawals will be suspended for 24 hours after a security change', and some venues add an email notice at the moment the change happens — which the real owner should read carefully, because the attacker may have made the change."
        ],
        "table": {
          "head": [
            "Change you made",
            "Typical restriction",
            "How long"
          ],
          "rows": [
            [
              "Changed login email",
              "Withdrawals paused; deposits may still work",
              "24–72 hours on most venues"
            ],
            [
              "Reset password",
              "Withdrawals paused; device sessions signed out",
              "24–48 hours"
            ],
            [
              "Reset or disabled 2FA",
              "Withdrawals and P2P paused",
              "24 hours to several days depending on the venue"
            ],
            [
              "New withdrawal address",
              "That address is not usable yet",
              "Often 24 hours after whitelisting"
            ],
            [
              "New device login",
              "Email or SMS confirmation required",
              "Until confirmed"
            ]
          ]
        }
      },
      {
        "h": "What to do during the hold",
        "p": [
          "If you made the change yourself, leave the account alone and note when the notice says withdrawals will resume. Do not use the downtime to add a new withdrawal address and send everything at once when it lifts — a wrong address or a malware-swapped address cannot be undone. Take the moment to check the login history, API key list and withdrawal address whitelist for anything unfamiliar.",
          "If the email said a change happened that you did not make, treat it as an active compromise. From a device you trust, reset the password and change the email back if possible, remove unused API keys, revoke sessions, and contact the exchange through its official support page. Support can freeze the account further and help you recover it once identity is confirmed."
        ],
        "code": {
          "lines": [
            "# security step after any credential change:",
            "#   1) check the login history and device list",
            "#   2) review API keys (permissions, IP whitelists) and delete unknown ones",
            "#   3) review withdrawal address whitelist / address book",
            "#   4) check the anti-phishing code and 2FA are still yours",
            "",
            "# if the change was NOT you:",
            "#   5) reset password from a trusted device, sign out other sessions",
            "#   6) contact the exchange via the official site support form",
            "#   7) do not use links in the email itself",
            "",
            "# the withdrawal hold is a timer, not a support decision;",
            "# it lifts without any action from you"
          ]
        }
      },
      {
        "h": "Avoiding the freeze in the future",
        "p": [
          "Make changes at a time when you do not need to move funds for a few days, and make them in one sitting rather than one per day — each new security change can restart the cooling period. Keep a backup of your authenticator seeds outside the phone so a lost phone does not force a 2FA reset that locks withdrawals for days.",
          "Use an email address that only you use and protect it with strong 2FA. A takeover usually starts with the email account; if the email is safe and the exchange has an authenticator app, the withdrawal hold is a backstop rather than the only defense."
        ],
        "ul": [
          "<b>Wait it out.</b> The timer lifts automatically; opening tickets does not shorten it.",
          "<b>Check the audit trail.</b> Login history, API keys and address whitelist tell you if the change was not yours.",
          "<b>Back up 2FA seeds.</b> A lost authenticator forces a reset and a multi-day withdrawal hold.",
          "<b>Protect the email too.</b> The exchange account is only as safe as the mailbox that can reset it."
        ],
        "warn": "If a message claims the exchange will lift the withdrawal freeze for a payment or if someone in chat offers to 'unlock' it, it is a scam. Security holds are enforced by the platform and are never released early by support."
      }
    ],
    "faq": [
      {
        "q": "How long are withdrawals frozen after changing my email or password?",
        "a": "Most exchanges hold withdrawals for 24 to 72 hours after a credential change, with variations by venue and by what was changed. The exact period is shown in the confirmation notice and cannot be shortened by support."
      },
      {
        "q": "Can exchange support lift the withdrawal freeze early?",
        "a": "No. The cooling period is imposed by the platform for account security and support agents cannot bypass it. The hold expires on its own."
      },
      {
        "q": "I did not change my password or email — why is my withdrawal frozen?",
        "a": "That can mean someone who took over the account changed them. Reset the password and 2FA from a trusted device, revoke sessions, check API keys and the address whitelist, and contact official support."
      },
      {
        "q": "Do deposits still work while withdrawals are frozen?",
        "a": "On most exchanges yes — deposits and sometimes spot trading continue while withdrawals are paused. It is another reason to keep proof of what you sent in case the account needs identity review."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-okx-2fa-reset-withdrawal-24h.html",
        "t": "OKX 24-hour hold after 2FA reset",
        "d": "Why OKX suspends withdrawals for a day after a security settings change."
      },
      {
        "h": "/qa/crypto-crypto-com-withdrawal-whitelist-24h.html",
        "t": "Crypto.com 24-hour whitelist delay",
        "d": "The separate delay on a newly added withdrawal address."
      },
      {
        "h": "/qa/crypto-sec-email-hacked-exchange-account-lockdown.html",
        "t": "Email hacked: exchange lockdown steps",
        "d": "What to do when the mailbox that resets your exchange was compromised."
      }
    ]
  },
  {
    "slug": "crypto-cex-authenticator-code-invalid-time",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · 2FA",
    "question": "Why does my authenticator 2FA code say invalid or expired?",
    "shortQ": "Authenticator codes are time-based (TOTP): a 6-digit code is valid for 30 seconds, computed from the shared secret and the phone's clock, so a phone whose time is off by more than a step, an old code typed at the edge of the window, a duplicated entry for the same exchange or a wrong account all produce 'invalid code' — sync the phone clock and enter a fresh code",
    "title": "Authenticator 2FA Code Invalid or Expired: How to Fix | AutoCat",
    "desc": "Authenticator codes last 30 seconds and depend on the phone's clock. A drifted clock, an old code or the wrong entry gives invalid; sync the time and enter a fresh code.",
    "keywords": "authenticator code invalid, 2fa code expired, google authenticator invalid code, totp time sync, authenticator code not working, exchange 2fa invalid code",
    "lede": "An authenticator app does not phone home to check a code. It computes a six-digit number from a secret key and the current time, and the exchange computes the same number from its copy of the secret. If the phone's clock disagrees with the exchange's by more than about half a minute, the two numbers differ and the login or withdrawal is rejected.",
    "short": [
      {
        "b": "Codes are tied to the clock.",
        "t": "TOTP divides time into 30-second steps; most exchanges accept the current step and one on either side, so a clock drift of more than a minute fails."
      },
      {
        "b": "The code expires while you type.",
        "t": "A code copied at the end of a 30-second window, or delayed by slow mobile data, arrives expired; wait for the next code and type it at once."
      },
      {
        "b": "Duplicate entries and wrong accounts fail.",
        "t": "Several entries labelled the same exchange — one from an old account or a test — or a code for a different login produce a valid-looking number the venue does not accept."
      }
    ],
    "blocks": [
      {
        "h": "Why the number comes out wrong",
        "p": [
          "The authenticator's secret is shared once, when 2FA was set up (the QR code). After that, both sides run HMAC on that secret and the current 30-second counter. A clock that is a few minutes off — common after a phone restart, a travel time-zone change, or a missing automatic-time setting — shifts the counter and the numbers never match. The exchange sees a code for 12:00 when its clock is at 12:03 and rejects it as invalid or expired.",
          "The other failures are mundane: typing a code from a previous attempt because the app has not refreshed, having two entries for the same exchange and reading the wrong one, or entering the code into a field that expects the SMS code instead. On a slow connection, request the code after the page has loaded so the 30 seconds are not eaten by the network."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely cause",
            "Fix"
          ],
          "rows": [
            [
              "Invalid code every time, every day",
              "Phone clock is off by more than a minute",
              "Turn on automatic time; sync the app's time correction"
            ],
            [
              "Works on one phone, not another",
              "Second phone has drifted or an old entry",
              "Sync the second phone or remove the duplicate entry"
            ],
            [
              "Code rejected only on slow Wi-Fi",
              "Code expired while the request was in transit",
              "Get a fresh code and type it immediately"
            ],
            [
              "Code accepted on login but not on withdrawal",
              "Withdrawal needs a different 2FA or SMS code",
              "Check which field is asking; use the correct code type"
            ],
            [
              "The entry was deleted or phone lost",
              "Secret is gone",
              "Use a saved backup code or contact support for 2FA reset"
            ]
          ]
        }
      },
      {
        "h": "Syncing the clock and entering a fresh code",
        "p": [
          "On Android and iPhone, open Settings and make sure the time is set automatically (Date & Time -> Set Automatically). In Google Authenticator, use the time-correction entry (Settings -> Time correction for codes -> Sync now) to nudge the app to the correct time. Other authenticator apps have an equivalent sync option or read the system clock, so fixing the system time is enough.",
          "Then refresh the code on the entry labelled with the exchange account you are signing in to. Copy all six digits at once and submit within the current half minute; if the app shows a countdown ring and it is nearly empty, wait for the next code."
        ],
        "code": {
          "lines": [
            "# what a TOTP code actually is:",
            "#   step = floor( unix_time_seconds / 30 )",
            "#   code = HMAC( secret, step ) reduced to 6 digits",
            "",
            "# fixes for 'invalid code':",
            "#   1) system time: automatic on (date & time)",
            "#   2) Google Authenticator: Settings -> Time correction -> Sync now",
            "#   3) check the entry name matches the exchange account",
            "#   4) wait for a fresh code and submit immediately",
            "#   5) check the field is asking TOTP, not SMS or email code",
            "",
            "# if the secret is lost: use one of the saved backup codes"
          ]
        }
      },
      {
        "h": "When the secret is lost for good",
        "p": [
          "If the authenticator entry is gone and there are no backup codes, the exchange's 2FA reset process applies: identity verification, a waiting period and often a temporary withdrawal freeze. That is why backup codes should be printed or stored offline when 2FA is set up, and why the authenticator's own backup (for example an encrypted cloud sync or an export) matters.",
          "Never let a 'helper' from a chat set up 2FA for you or ask you to send them the QR code or secret. Anyone who scans that secret can generate your codes and take the account."
        ],
        "ul": [
          "<b>Set time to automatic.</b> Both the phone's clock and the authenticator's sync matter.",
          "<b>Read the right entry.</b> Remove duplicates so the code always comes from the correct account's secret.",
          "<b>Use a fresh code.</b> Wait for the next 30-second window when the current one is almost over.",
          "<b>Save backup codes offline.</b> Without them a lost authenticator means a long 2FA reset and a withdrawal freeze."
        ],
        "warn": "No exchange and no support agent will ask you to read out a 2FA code, send a screenshot of the QR code, or add a new authenticator entry for them. Sharing the secret or a live code lets someone log in as you immediately."
      }
    ],
    "faq": [
      {
        "q": "Why does Google Authenticator say my code is invalid on the exchange?",
        "a": "The most common cause is the phone's clock being off: codes depend on the 30-second time step. Turn on automatic time, use the app's time-correction sync, then enter a fresh code."
      },
      {
        "q": "How long does a 2FA code last?",
        "a": "One 30-second step. Most exchanges accept the current step and roughly one step before or after to absorb small delays, but a code copied near the end of a window may expire in transit."
      },
      {
        "q": "The code works for login but not for withdrawals — why?",
        "a": "Some exchanges use a different code for withdrawals (SMS, email, or a separate withdrawal 2FA). Read the field label and supply the type it asks for."
      },
      {
        "q": "Can I reset 2FA if I lost my authenticator?",
        "a": "Yes, through the exchange's 2FA reset process, which requires identity verification and imposes a waiting period, often with a withdrawal hold. Keeping the backup codes you saved at setup avoids this."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bybit-2fa-lost-reset.html",
        "t": "Bybit 2FA lost reset",
        "d": "How one exchange handles a lost authenticator and the wait that follows."
      },
      {
        "h": "/qa/crypto-sec-2fa-code-share-phishing.html",
        "t": "2FA code sharing phishing",
        "d": "Why reading a live code to someone else hands over the account."
      },
      {
        "h": "/qa/crypto-cex-2fa-backup-codes-lost.html",
        "t": "2FA backup codes lost",
        "d": "What remains when both the authenticator and the backup codes are gone."
      }
    ]
  },
  {
    "slug": "crypto-cex-api-signature-timestamp-recvwindow",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · API Errors",
    "question": "Why does my exchange API fail with timestamp outside recvWindow or invalid signature?",
    "shortQ": "Signed exchange requests fail on time or signature before permissions are checked: the timestamp must be in milliseconds within the venue's recvWindow — Binance returns -1021 outside it — and the HMAC must be computed over the exact query string or body the server receives, so clock drift, seconds-vs-milliseconds and reordered parameters break it",
    "title": "Exchange API Timestamp Outside recvWindow / Invalid Sign | AutoCat",
    "desc": "Signed exchange API calls need a millisecond timestamp inside recvWindow and an HMAC over the exact request string. Clock drift and query-order bugs break both.",
    "keywords": "binance -1021 timestamp outside recvwindow, api invalid signature, exchange api timestamp expired, okx 50102 timestamp expired, hmac signature invalid, recvwindow binance",
    "lede": "Exchange APIs sign each private request with your secret and a timestamp so that a captured request cannot be replayed later. Two things go wrong more often than anything else: the machine's clock drifts away from the exchange's clock (error -1021 on Binance, 50102 or timestamp expired on OKX), or the signature is computed from a different string than the server sees (error -1022 invalid signature).",
    "short": [
      {
        "b": "Timestamp is milliseconds, close to server time.",
        "t": "The timestamp field is epoch milliseconds — not seconds — and it must sit within the recvWindow (Binance default 5,000 ms, maximum 60,000) of the exchange's server time."
      },
      {
        "b": "Signature covers the exact request.",
        "t": "The HMAC is computed over the query string or body exactly as sent, including parameter order and URL encoding; rebuilding the string in a different order produces -1022."
      },
      {
        "b": "Sync the clock from the server.",
        "t": "Read the exchange's server time endpoint once, measure the offset from the local clock, and add that offset to every timestamp the bot sends."
      }
    ],
    "blocks": [
      {
        "h": "What the two errors mean",
        "p": [
          "On Binance -1021 says the timestamp is outside the recvWindow: the request arrived when server time was further from the timestamp than the allowance. Even a small clock skew on a VPS can exceed 5 seconds after a while. The recvWindow can be raised up to 60,000 ms, but that also widens the replay window, so the real fix is adjusting the clock. On OKX the matching error is a timestamp expiry code in the 50102 range.",
          "-1022 says the signature is not valid for this request: the server re-computed the HMAC with your secret over what it received and got a different value. Causes include signing a parameter list before adding the timestamp, sorting params after signing, different URL encoding on the wire, or simply signing the wrong string for a POST body."
        ],
        "table": {
          "head": [
            "Error",
            "Meaning",
            "Usual cause",
            "Fix"
          ],
          "rows": [
            [
              "Binance -1021",
              "Timestamp outside recvWindow",
              "Local clock off, or seconds instead of milliseconds",
              "Sync from server time; send ms; recvWindow 5000-60000"
            ],
            [
              "Binance -1022",
              "Invalid signature",
              "Signed string differs from the request",
              "Sign exactly the sent query/body"
            ],
            [
              "OKX timestamp expired",
              "okx time out of window",
              "Clock drift",
              "Use server time offset in OK-ACCESS-TIMESTAMP"
            ],
            [
              "OKX invalid sign",
              "Signature mismatch",
              "Wrong pre-sign string or method/path",
              "Build ts + method + path + body"
            ],
            [
              "Any venue: works once then fails",
              "Re-used timestamp or nonce",
              "Counter not increasing",
              "Fresh timestamp per request"
            ]
          ]
        }
      },
      {
        "h": "Syncing time and signing what you send",
        "p": [
          "Fetch the exchange's server time endpoint, compare it to your system clock, and keep that offset in memory; refresh it occasionally. Send a timestamp of local time plus the offset in milliseconds. Make sure the signed string is the one actually transmitted — build the parameter string once, sign it, and send that same string as the query or body rather than serialising the dictionary a second time.",
          "For GET requests, the query string order must be the exact order signed. For POST, the JSON body or form body must match byte for byte. A common bug is adding the signature parameter to the URL after signing the query that did not include it; Binance expects the signature appended last and not part of the signed text."
        ],
        "code": {
          "lines": [
            "# Binance signed request (HMAC-SHA256), sketch:",
            "#   serverTime = GET /api/v3/time   -> { serverTime }",
            "#   offset     = serverTime - local_ms()",
            "#   ts         = local_ms() + offset",
            "#   query      = 'symbol=BTCUSDT&timestamp=' + ts + '&recvWindow=5000'",
            "#   sig        = hex( hmac_sha256( secret, query ) )",
            "#   url        = '/api/v3/account?' + query + '&signature=' + sig",
            "#   headers    = { 'X-MBX-APIKEY': key }",
            "",
            "# do not:",
            "#   - use seconds instead of milliseconds",
            "#   - re-sort or re-encode params after signing",
            "#   - reuse a timestamp across retries (generate a new one)",
            "",
            "# OKX: pre-sign string = timestamp + method + path + body"
          ]
        }
      },
      {
        "h": "Debugging a signature mismatch",
        "p": [
          "Log the exact string the client signs and the exact URL or body that leaves the process, and compare them. Check that the parameter is sent as text not as a number with a different format, that boolean flags are lowercase, and that URL encoding for symbols such as slashes is consistent. Time in milliseconds is the other easy mistake: a seconds value looks like a valid timestamp but is decades away from server time.",
          "If a retry is needed after a network timeout, generate a fresh timestamp and signature rather than replaying the old signed URL. A request that fails -1021 will fail again with the same signed URL."
        ],
        "ul": [
          "<b>Use server time offset.</b> Compute an offset from the venue's time endpoint and refresh it periodically.",
          "<b>Milliseconds.</b> Verify the timestamp is 13 digits, not 10.",
          "<b>Sign the sent string.</b> Build once, sign, send that exact text; do not re-serialise.",
          "<b>Fresh timestamp per retry.</b> Old signed URLs expire and will fail again."
        ],
        "warn": "Raising recvWindow to its maximum to paper over an unsynchronised clock widens the replay window and still fails on a drifting server. Fix the clock offset instead, and keep API secrets out of logs and error reports."
      }
    ],
    "faq": [
      {
        "q": "What does Binance -1021 mean?",
        "a": "Timestamp for this request is outside of the recvWindow: the request's timestamp differs from Binance server time by more than the allowed recvWindow. Sync the local clock, send milliseconds, and use recvWindow between 5,000 and 60,000 ms."
      },
      {
        "q": "Why is my API signature invalid even though the secret is right?",
        "a": "The signature must be computed over the exact query string or body the server receives. Reordering parameters, re-serialising the body, wrong URL encoding or including the signature field in the signed text all produce -1022."
      },
      {
        "q": "Should I send the timestamp in seconds or milliseconds?",
        "a": "Milliseconds. Exchange APIs including Binance and OKX expect a 13-digit epoch millisecond value; a 10-digit seconds timestamp is far outside recvWindow and fails."
      },
      {
        "q": "Can I reuse the same signed request when I retry?",
        "a": "No. The timestamp ages and will fall outside recvWindow. Generate a new timestamp and signature for each attempt, including automatic retries."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchange-api-key-ip-whitelist-error.html",
        "t": "Exchange API key IP whitelist error",
        "d": "The other signed-request failure: request from an unlisted IP."
      },
      {
        "h": "/qa/crypto-cex-binance-api-2015-invalid-apikey-ip.html",
        "t": "Binance -2015 invalid API key",
        "d": "When the key, IP or permission is the cause rather than the signature."
      },
      {
        "h": "/qa/crypto-kraken-pro-api-invalid-nonce.html",
        "t": "Kraken API invalid nonce",
        "d": "The same anti-replay idea as a monotonically increasing nonce."
      }
    ]
  },
  {
    "slug": "crypto-cex-api-key-permission-trading-disabled",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · API Keys",
    "question": "Why does my exchange API key read balances but fail to place an order?",
    "shortQ": "New exchange API keys are read-only until trading permission is switched on: the key has to be given the separate Spot/Margin or Futures permission, and withdrawals need an IP whitelist on top — so a key that lists balances fine but returns 'permission denied' or 'not authorized' on orders simply lacks the trading permission, or the account is in the wrong mode for that endpoint",
    "title": "Exchange API Key Read-Only, Order Permission Denied | AutoCat",
    "desc": "An API key that reads balances but cannot place orders is missing the trading permission. Spot and Futures are separate switches and withdrawals need IP whitelisting.",
    "keywords": "binance api key trading permission, api key readonly place order failed, permission denied api order, okx api trade permission, kucoin api permission trading, exchange api key place order not authorized",
    "lede": "Reading an account balance is the least dangerous thing an API key can do, so exchanges create keys with read access and make you opt into everything else. Placing an order needs the trading permission; futures may need a separate one; withdrawing needs an IP whitelist and often a separate setting. A bot that says 'permission denied' on order placement is almost always holding a read-only key.",
    "short": [
      {
        "b": "Read and trade are different switches.",
        "t": "In API Management the key has separate permissions for reading, spot trading, futures trading and withdrawals; a fresh key usually has only read access until you tick the trading box."
      },
      {
        "b": "Futures is often a separate permission.",
        "t": "Spot & Margin Trading does not automatically allow futures orders on venues that split them; enable the futures permission for the key and make sure the futures account is open."
      },
      {
        "b": "Withdrawals need an IP whitelist.",
        "t": "Even when the withdrawal box is visible, most exchanges only let a key withdraw if it is restricted to whitelisted IP addresses — and a trading bot should not have withdrawal permission at all."
      }
    ],
    "blocks": [
      {
        "h": "How permissions are split across the large exchanges",
        "p": [
          "The names differ but the model is similar. Binance has Read, Spot & Margin Trading, Futures, and Withdrawals, and a system-generated key without an IP restriction may be limited to read. OKX has Read and Trade permissions and the passphrase; KuCoin has General and Trade; Bybit has Read, Spot Trade, Contract Trade and Withdraw. Editing these permissions usually asks for 2FA and can briefly disable the key while it is saved.",
          "Account-level causes sit beside key permissions: futures not enabled on the account, the wrong account mode, a restricted subaccount, or a jurisdiction that disallows the product. The venue usually returns a more specific message than 'permission denied' for those."
        ],
        "table": {
          "head": [
            "What the bot needs to do",
            "Permission to enable",
            "Notes"
          ],
          "rows": [
            [
              "Read balances and orders",
              "Read / General",
              "Default on most new keys"
            ],
            [
              "Place spot orders",
              "Spot & Margin Trading / Trade",
              "Tick the box in API Management; 2FA to save"
            ],
            [
              "Place futures orders",
              "Futures / Contract Trade",
              "Futures must also be enabled on the account"
            ],
            [
              "Withdraw",
              "Withdrawals plus IP whitelist",
              "Leave off for trading bots"
            ],
            [
              "Use subaccount funds",
              "Subaccount transfer / permission",
              "Check the subaccount setting on the venue"
            ]
          ]
        }
      },
      {
        "h": "Checking and changing the key",
        "p": [
          "Open API Management in the exchange account, click the key your bot uses (match the first and last characters of the API key printed by the bot), and read the permission row. Tick the trading permission your strategy needs, confirm with 2FA, and wait a moment for the change to propagate. If the exchange allows editing only some permissions, create a new key with the right set and swap the bot's credentials.",
          "Then test with a small order or a dry-run endpoint that checks permissions. If the error persists, log the exact exchange code: a market-not-found or insufficient-balance error is not a permission problem, even if the client library labels it as one."
        ],
        "code": {
          "lines": [
            "# steps to fix 'permission denied' on orders:",
            "#   1) in API Management, select the key the bot is using",
            "#   2) enable Spot & Margin Trading (and Futures if needed)",
            "#   3) confirm with 2FA; wait a minute for the change to apply",
            "#   4) leave Withdrawals OFF for a trading bot",
            "#   5) confirm the account has the product enabled (e.g. futures)",
            "#   6) run a small test order and read the exact error code",
            "",
            "# keep the secret out of logs; print only the key's",
            "# first 6 characters so you can match the right key"
          ]
        }
      },
      {
        "h": "When permission is on but the order still fails",
        "p": [
          "If the permission is enabled and the venue still rejects the order, read the full response: 'insufficient balance' means the quote/trading account is empty, 'invalid symbol' or 'market not supported' means the pair is not listed on that endpoint, 'account mode' means the venue expects a different margin mode, and a restriction notice can mean the subaccount or jurisdiction is blocked from the product.",
          "A read-only key that placed orders before and stopped can also mean the permission was reset by an account security change, or that the key was recreated and the bot still uses the old secret."
        ],
        "ul": [
          "<b>Match the key.</b> Confirm the bot's key prefix matches the key whose permissions you edited.",
          "<b>Tick trading explicitly.</b> Read access does not place orders on any large venue.",
          "<b>Separate futures.</b> Enable the futures permission and the futures account when the strategy needs it.",
          "<b>Read the real error.</b> Balance, symbol and account-mode errors are not permission problems."
        ],
        "warn": "Never enable Withdrawal permission on an API key that a bot or third-party service holds, and never disable the IP whitelist to 'make it work'. A leaked trading key can lose money; a leaked withdrawal key can empty the account."
      }
    ],
    "faq": [
      {
        "q": "Why can my API key read balances but not place orders?",
        "a": "Exchange API keys are read-only by default. Placing orders requires enabling the Spot & Margin Trading (or Futures) permission on the key in API Management, usually confirmed with 2FA."
      },
      {
        "q": "Is spot trading permission enough for futures?",
        "a": "Usually not. Binance, Bybit and KuCoin treat futures or contract trading as a separate permission, and the futures account also has to be enabled on the exchange account."
      },
      {
        "q": "Why does my withdrawal fail even with the Withdrawals permission ticked?",
        "a": "Most venues require the API key to be restricted to IP addresses before withdrawals are allowed, and some require a withdrawal address whitelist. For a trading bot, withdrawal permission should stay off."
      },
      {
        "q": "My key placed orders yesterday and today says permission denied — why?",
        "a": "A security change (password reset, 2FA change) or a key recreation can reset or replace permissions. Check the key's current permission row and whether the bot is still using the same key and secret."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchange-api-key-ip-whitelist-error.html",
        "t": "Exchange API key IP whitelist error",
        "d": "Why an IP-restricted key fails once the server address changes."
      },
      {
        "h": "/qa/crypto-cex-okx-kucoin-api-passphrase-invalid.html",
        "t": "OKX / KuCoin API passphrase invalid",
        "d": "The third credential those two exchanges add to the API key."
      },
      {
        "h": "/qa/crypto-cex-binance-api-2015-invalid-apikey-ip.html",
        "t": "Binance -2015 invalid API key",
        "d": "How Binance reports a key, IP or permission refusal in one error."
      }
    ]
  },
  {
    "slug": "crypto-cex-fee-tier-vip-maker-taker",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Trading Fees",
    "question": "What are maker and taker fees, and how does an exchange's VIP fee tier work?",
    "shortQ": "A maker adds a limit order that rests in the book and pays a lower fee (sometimes a rebate); a taker fills against existing orders and pays more. The rate comes from the exchange's VIP tier based on 30-day volume and sometimes token holdings, and is charged per fill in the asset you receive, recalculated on a schedule.",
    "title": "Maker vs Taker Fees and Exchange VIP Tiers Explained | AutoCat",
    "desc": "Makers post resting limit orders and pay less; takers fill against the book and pay more. The VIP tier sets the rate from 30-day volume and resets on a schedule.",
    "keywords": "maker vs taker fee, exchange vip fee tier, binance vip level, spot trading fee explained, maker taker fee difference, exchange fee schedule",
    "lede": "Every trade on a centralised exchange is booked as either a maker fill or a taker fill. The maker is the order that was already sitting in the order book and gave the market liquidity; the taker is the order that crossed the spread and took it. Exchanges reward the first with a lower fee and charge the second more, and the exact numbers come from your VIP level.",
    "short": [
      {
        "b": "Maker rests, taker crosses.",
        "t": "A limit order placed below the ask (or above the bid) waits in the book and is a maker when filled; a market order or a limit order that crosses the spread is a taker."
      },
      {
        "b": "VIP tier comes from 30-day volume.",
        "t": "Exchanges publish a table where a higher 30-day trading volume (sometimes plus a token holding) lowers maker and taker rates; the level is recalculated on a daily or monthly cycle."
      },
      {
        "b": "Fees are taken per fill in the asset received.",
        "t": "When you buy, the fee is deducted from the coin bought; when you sell, from the currency received — so the fee changes the amount you actually get, not just the order notional."
      }
    ],
    "blocks": [
      {
        "h": "How a fill gets its maker or taker label",
        "p": [
          "The exchange classifies each fill by whether the order added liquidity to the book. If you place a limit buy at 100 while the best ask is 101, your order waits; when a seller later hits it, you are the maker and pay the maker rate. If you place a buy at 101 or use a market order, you match the resting sell immediately, take liquidity, and pay the taker rate.",
          "This is why the same trade can have different fees depending on how it was entered: a market order is always taker, a limit order may be maker if it rests or taker if it crosses. Some VIP tiers also show separate fees for spot, margin and futures on the same table."
        ],
        "table": {
          "head": [
            "Order type",
            "Adds or takes liquidity",
            "Fee role"
          ],
          "rows": [
            [
              "Market buy or sell",
              "Takes",
              "Taker"
            ],
            [
              "Limit order resting in the book",
              "Adds",
              "Maker (often lower, sometimes a rebate)"
            ],
            [
              "Limit order that crosses the spread",
              "Takes",
              "Taker"
            ],
            [
              "Stop-market triggered",
              "Takes",
              "Taker"
            ],
            [
              "VIP tier",
              "30-day volume (and some venues, token holdings)",
              "Sets the exact maker/taker rates"
            ]
          ]
        }
      },
      {
        "h": "Reading the fee table and the actual charge",
        "p": [
          "The exchange's fee page has a table by VIP level with maker and taker columns, usually quoted as a percentage or basis points (0.10% = 10 bps). Your current level and 30-day volume appear on the same page. Levels are refreshed on a schedule (often daily or monthly), so a big trading day may only change the level on the next recalculation — and volume drops off after 30 days, lowering the tier again if you stop trading.",
          "To check what you really paid, open the trade history and look at the fee field on the individual fills: it names the fee asset and amount. On a sell, the fee is often taken in the quote currency; on a buy, in the base coin. Comparing the fee with the order value gives the effective rate."
        ],
        "code": {
          "lines": [
            "# effective fee on a buy:",
            "#   filled  = 100 USDT at 1.00 -> 100 COIN",
            "#   fee      = 0.10% taken in COIN = 0.1 COIN",
            "#   you get  = 99.9 COIN  (effective 0.10% on the trade)",
            "",
            "# on a sell:",
            "#   sold 100 COIN at 1.00 -> 100 USDT",
            "#   fee 0.10% taken in USDT = 0.10 USDT",
            "#   you get 99.90 USDT",
            "",
            "# where to look:",
            "#   Fee schedule page -> VIP tier table (maker / taker)",
            "#   Order history -> each fill -> fee asset and amount"
          ]
        }
      },
      {
        "h": "Keeping fees low without fooling yourself",
        "p": [
          "The BNB (or venue token) discount, where offered, applies to trading fees when you enable it and hold the token; it does not apply to withdrawal fees. Futures fees are usually lower in rate than spot but the leverage makes the notional bigger, so the absolute cost can be higher. A maker rebate only helps if the limit order actually fills as a maker.",
          "Using limit orders to save the maker-taker spread can cost more if the price moves away before the fill. Compare the fee difference with the price risk before assuming the lower fee is the cheaper trade."
        ],
        "ul": [
          "<b>Check your tier.</b> The fee page shows your level and 30-day volume, with the recalculation schedule.",
          "<b>Read the fill fee.</b> The trade history's fee field is the real charge and which asset it was taken in.",
          "<b>Token discounts are for trading fees.</b> BNB or venue-token discounts do not lower withdrawal fees.",
          "<b>Maker is not free money.</b> An unfilled limit order can cost more in price movement than it saves in fees."
        ],
        "warn": "A high VIP level does not protect against a bad fill. Fee schedules change and promotional zero-fee periods end; verify the rate on the exchange's fee page and the fill's fee field instead of trusting a screenshot or a referral page."
      }
    ],
    "faq": [
      {
        "q": "What is the difference between a maker fee and a taker fee?",
        "a": "A maker order rests in the order book and adds liquidity, so it pays the lower maker fee (sometimes a rebate). A taker order fills against existing orders, removes liquidity and pays the higher taker fee."
      },
      {
        "q": "How does the crypto exchange VIP fee tier work?",
        "a": "The venue publishes a table that maps 30-day trading volume (sometimes plus token holdings) to VIP levels with lower maker and taker rates. The level is recalculated on a daily or monthly schedule and drops when volume falls out of the 30-day window."
      },
      {
        "q": "In which currency is the trading fee charged?",
        "a": "Per fill, the fee is usually taken in the asset you receive: the base coin on a buy and the quote currency on a sell. The trade history shows the fee asset and amount."
      },
      {
        "q": "Does holding BNB reduce withdrawal fees too?",
        "a": "No. Token-holding discounts apply to trading fees when enabled. Withdrawal fees are set per coin and network by the exchange and are not reduced by the discount."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-filter-failure-min-notional.html",
        "t": "Binance MIN_NOTIONAL and LOT_SIZE filters",
        "d": "The order-size filters that reject an order before any fee is charged."
      },
      {
        "h": "/qa/crypto-cex-binance-withdrawal-fee-vs-network-fee.html",
        "t": "Withdrawal fee vs network fee",
        "d": "The other exchange fee that is not part of the maker/taker schedule."
      },
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Perpetual futures funding rate",
        "d": "The periodic payment between long and short positions on perps."
      }
    ]
  },
  {
    "slug": "crypto-cex-funding-rate-payment-perp",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Futures",
    "question": "Why was I charged a funding fee on my perpetual futures position?",
    "shortQ": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the spot price: when the rate is positive longs pay shorts, when it is negative shorts pay longs, and only positions open at the funding timestamp are charged — a fee you see is that periodic payment, not a trading commission",
    "title": "Perpetual Futures Funding Fee: Why You Were Charged | AutoCat",
    "desc": "Funding on perpetual futures is a periodic payment between longs and shorts, every 8 hours on most venues. Positive rate means longs pay; only open positions at the timestamp pay.",
    "keywords": "funding fee futures, funding rate perpetual, why was I charged funding, binance funding fee, bybit funding rate, perpetual futures funding explained",
    "lede": "A perpetual futures contract never expires, so nothing forces its price back toward the spot market the way a delivery date does. Exchanges solve that with a funding payment exchanged directly between longs and shorts every few hours. It is not a fee kept by the exchange — it moves from one side of the market to the other — and it is the line you see in your position history labelled funding.",
    "short": [
      {
        "b": "Positive rate: longs pay shorts.",
        "t": "When the perpetual trades above spot, the funding rate turns positive and holders of long positions pay holders of short positions at the next funding timestamp."
      },
      {
        "b": "Negative rate: shorts pay longs.",
        "t": "When the perpetual trades below spot, the rate is negative and the payment goes the other way, to the longs from the shorts."
      },
      {
        "b": "Only open positions at the timestamp pay.",
        "t": "Funding is charged on the position's notional value at the funding time; opening after it or closing before it avoids that cycle, but holding through it pays or receives the whole amount."
      }
    ],
    "blocks": [
      {
        "h": "How the funding rate is set",
        "p": [
          "Each exchange publishes a formula built around the premium: the difference between the perpetual price and an underlying index price assembled from spot markets. When the premium is positive the rate is positive (up to a cap) and longs pay; when the premium is negative shorts pay. A small interest-rate component is usually added so the rate is not zero even in a flat market. The exchange shows the current rate and a countdown to the next funding time on the contract page.",
          "Most venues settle every 8 hours (00:00, 08:00, 16:00 UTC on Binance), some every hour, and the rate can be adjusted dynamically on volatile pairs. The rate you see now is a prediction for the next timestamp, not a fixed contract term."
        ],
        "table": {
          "head": [
            "What you see",
            "Meaning",
            "Effect on your position"
          ],
          "rows": [
            [
              "Positive funding rate, you are long",
              "Perp trades at a premium to spot",
              "You pay funding to shorts at the next timestamp"
            ],
            [
              "Positive funding rate, you are short",
              "Perp trades at a premium",
              "You receive funding from longs"
            ],
            [
              "Negative funding rate, you are long",
              "Perp trades at a discount",
              "You receive funding from shorts"
            ],
            [
              "Small negative PnL line labelled funding",
              "The periodic payment, not a trade fee",
              "Counted in position PnL; appears in funding history"
            ],
            [
              "Closed the position before the timestamp",
              "No position at settlement",
              "No funding charge for that cycle"
            ]
          ]
        }
      },
      {
        "h": "Calculating the payment before you hold through it",
        "p": [
          "The payment is roughly the position notional multiplied by the funding rate: a 10,000 USDT long at 0.01% pays about 1 USDT per cycle to the short side. Leverage does not change the notional; it only changes how much margin the position needs. Over a long hold, several positive cycles can add up to a meaningful drag on a leveraged long and are worth checking before a multi-day trade.",
          "The exact amount for a past cycle is in the position's funding history line, with the rate and timestamp. Compare the rate history chart with your entry and exit times to see whether your fee was a single cycle or several."
        ],
        "code": {
          "lines": [
            "# funding payment estimate:",
            "#   notional = quantity * mark_price",
            "#   payment  = notional * funding_rate",
            "#   long pays if rate > 0 ; short pays if rate < 0",
            "",
            "# example:",
            "#   0.5 BTC long at mark 60,000 USDT = 30,000 USDT notional",
            "#   rate = 0.01% = 0.0001",
            "#   payment = 30,000 * 0.0001 = 3 USDT per cycle",
            "",
            "# to check a past charge:",
            "#   Futures -> transaction history -> funding fee",
            "#   compare timestamps with the funding countdown on the pair"
          ]
        }
      },
      {
        "h": "Ways to manage funding cost",
        "p": [
          "Traders who plan to hold a leveraged position for days look at the funding rate history and prefer pairs whose rate is near zero or on their side. A hedge — spot long plus a short perpetual — can collect positive funding, but it ties up capital and carries liquidation risk on the short. Avoid adjusting a position right around the timestamp just to dodge one cycle; execution costs and spread usually exceed a single small funding payment.",
          "Funding is separate from the exchange's trading fee. Both can appear on the same PnL statement, so check the label before assuming the venue overcharged you."
        ],
        "ul": [
          "<b>Know the timestamp.</b> Funding settles at fixed times on the exchange's schedule, not continuously.",
          "<b>Read the sign.</b> Positive means longs pay shorts; negative means the reverse.",
          "<b>Size matters, leverage does not.</b> The payment is driven by notional value, not your margin.",
          "<b>Check history.</b> The funding fee line in the transaction history shows the exact rate and amount."
        ],
        "warn": "Very high funding rates often appear on small or volatile pairs. Chasing a high negative rate to get paid as a long also means accepting the price risk and the liquidation risk of a leveraged position that may move sharply against you."
      }
    ],
    "faq": [
      {
        "q": "Why was I charged a funding fee on a perpetual futures position?",
        "a": "Perpetual contracts use periodic funding payments between longs and shorts to track the spot price. If the funding rate is positive, long positions pay at the funding timestamp; if negative, shorts pay."
      },
      {
        "q": "How often is funding paid on perpetual futures?",
        "a": "On most exchanges every 8 hours, with some venues using 1-hour or 4-hour schedules and dynamic rates on volatile contracts. The contract page shows the current rate and countdown to the next settlement."
      },
      {
        "q": "Is the funding fee kept by the exchange?",
        "a": "No. Funding is transferred between traders: longs and shorts exchange the payment according to the rate's sign. The venue may charge its own separate trading fee on opening and closing the position."
      },
      {
        "q": "Can I avoid funding by closing before the funding time?",
        "a": "Yes, funding applies only to positions open at the timestamp. But closing and reopening costs spread and trading fees, which can be larger than one funding cycle; compare before acting."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bybit-unified-trading-margin-liq.html",
        "t": "Bybit unified account liquidation",
        "d": "How margin ratio and liquidation work on a unified trading account."
      },
      {
        "h": "/qa/crypto-okx-unified-account-margin-ratio.html",
        "t": "OKX unified account margin ratio",
        "d": "How OKX computes margin ratio across a unified account."
      },
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Liquidation and mark price",
        "d": "Why liquidation uses mark price instead of the last traded price."
      }
    ]
  },
  {
    "slug": "crypto-cex-liquidation-mark-price-insurance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Futures",
    "question": "Why was my futures position liquidated when the price never touched my liquidation price?",
    "shortQ": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single wick on the perp cannot cause unfair liquidations; a position closes when margin falls below maintenance at the mark price, and the insurance fund covers any shortfall.",
    "title": "Futures Liquidation vs Mark Price: Why It Triggered | AutoCat",
    "desc": "Liquidation uses mark price, an index-based price, not the last trade. A futures position closes when margin falls below maintenance at the mark price, not the chart candle.",
    "keywords": "liquidation mark price, why liquidated when price not reached, mark price vs last price futures, liquidation insurance fund, futures liquidation price, binance mark price liquidation",
    "lede": "Traders often compare their liquidation price with the last traded price on a chart and conclude the exchange made a mistake. Futures platforms do not liquidate on the last trade. They use a mark price built from an index of spot venues with a premium that is smoothed over time, so a one-second wick on the perpetual itself does not close positions across the market.",
    "short": [
      {
        "b": "Mark price is the trigger.",
        "t": "The mark price blends the spot index price and the perp's basis premium; liquidation is evaluated against it, not against the last price printed on the chart."
      },
      {
        "b": "Margin ratio against maintenance margin.",
        "t": "A position is liquidated when equity falls below the maintenance margin requirement for its notional size at mark price, which happens before the displayed entry price moves all the way down."
      },
      {
        "b": "Liquidation engine and insurance fund.",
        "t": "The engine closes the position in the market; if the remaining margin cannot cover the shortfall, the insurance fund absorbs it and auto-deleveraging may reduce opposing positions."
      }
    ],
    "blocks": [
      {
        "h": "Three prices on every contract",
        "p": [
          "A perpetual contract has a last price, an index price and a mark price. The last price is the most recent trade on that exchange's contract. The index price is a weighted average of spot prices from several venues. The mark price is derived from the index plus a moving premium that keeps it close to the perp while filtering spikes. PnL, liquidation and funding are usually calculated with the mark price.",
          "Because the index includes other venues, the mark price can be above or below the last on the perp during fast moves. On a thin pair, an isolated wick on the perp price may not move the mark price at all, while a broad market move in the spot venues moves the mark and triggers liquidations."
        ],
        "table": {
          "head": [
            "Price",
            "Built from",
            "Used for"
          ],
          "rows": [
            [
              "Last price",
              "The latest trade on this contract",
              "Chart candles, limit order triggers on some venues"
            ],
            [
              "Index price",
              "Weighted spot prices across exchanges",
              "Input to mark price"
            ],
            [
              "Mark price",
              "Index plus smoothed premium",
              "Liquidation, unrealised PnL, funding"
            ],
            [
              "Liquidation price",
              "Derived from mark price and margin",
              "Where the engine starts closing the position"
            ],
            [
              "Insurance fund",
              "Venue-funded buffer",
              "Covers shortfall from liquidated positions"
            ]
          ]
        }
      },
      {
        "h": "Working out whether a liquidation was expected",
        "p": [
          "On the exchange's position history, read the liquidation record: it names the mark price at liquidation and the time. Compare that with the chart's last-price candle and with an index price chart — on most venues the liquidation price shown in the position panel is the mark-based price. Cross margin uses the whole account equity as buffer; isolated margin uses only the margin assigned to that position, so isolated liquidations happen sooner.",
          "Raising margin, lowering leverage or setting a stop before the liquidation line are the ways to move the trigger. A liquidation is executed by the exchange as a market order, so worse fills during volatility are normal and an insurance-fund note does not mean the trader keeps anything."
        ],
        "code": {
          "lines": [
            "# position history shows what really happened:",
            "#   - liquidation type: mark price liquidation",
            "#   - mark price at liquidation",
            "#   - timestamp",
            "#   - fee and any insurance fund note",
            "",
            "# compare with:",
            "#   - last price candle at the same time",
            "#   - index price chart for the pair",
            "",
            "# levers that move the liquidation price away:",
            "#   - lower leverage = more margin per notional",
            "#   - isolated margin capped to the position",
            "#   - add margin or set a stop above the mark liq line",
            "#   - cross margin uses whole-account equity as buffer"
          ]
        }
      },
      {
        "h": "What happens after the liquidation",
        "p": [
          "When the margin ratio reaches the maintenance level, the liquidation engine takes the position and closes it in whole or in part. The fee is charged and the remaining margin is returned to the account, or the position is transferred to the insurance fund if the market moves too fast to close it profitably. Auto-deleveraging may then trim opposing trader positions to keep the venue whole.",
          "If the market gaps far past the liquidation price, a cross-margin account can lose more than one position's margin. That is the main reason isolated margin is popular for a single speculative position."
        ],
        "ul": [
          "<b>Watch mark, not last.</b> The liquidation line on the panel is derived from mark price; compare it with an index chart.",
          "<b>Check total margin.</b> Maintenance margin grows with position size, so the equity buffer is smaller than it looks.",
          "<b>Choose isolated for a single bet.</b> Cross margin can let one liquidation take account equity with it.",
          "<b>Appeal with the record.</b> If you believe the trigger was wrong, support needs the position history entry with the mark price and timestamp."
        ],
        "warn": "Leverage magnifies losses as well as gains; a position can be liquidated in seconds during a fast market and the exchange's engine will not wait for a recovery. Never assume the last traded price protects you — the mark price is the one that decides."
      }
    ],
    "faq": [
      {
        "q": "Why was I liquidated when the price on my chart did not reach my liquidation price?",
        "a": "Liquidation uses the mark price, which is derived from a spot index and a smoothed premium, not the last price on the perp chart. Check the position history record for the mark price and timestamp at liquidation."
      },
      {
        "q": "What is the mark price on a futures exchange?",
        "a": "Mark price is a calculation combining an index of spot prices from several venues with a smoothed premium for the perpetual contract. It is used for liquidation, unrealised PnL and funding so that single-venue wicks do not cause unfair liquidations."
      },
      {
        "q": "What is the liquidation insurance fund?",
        "a": "The insurance fund is a buffer held by the exchange to cover losses when a liquidated position cannot be closed above bankruptcy price. It does not refund the trader; it keeps the venue solvent."
      },
      {
        "q": "Can I avoid liquidation by lowering leverage?",
        "a": "Lower leverage gives the position more margin per unit of notional and moves the liquidation price further away, but it does not remove the risk of loss. Isolated margin and a stop-loss are other ways to limit how far a single position can hurt."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bybit-unified-trading-margin-liq.html",
        "t": "Bybit unified trading liquidation",
        "d": "How a unified trading account computes the liquidation trigger."
      },
      {
        "h": "/qa/crypto-okx-unified-account-margin-ratio.html",
        "t": "OKX unified account margin ratio",
        "d": "How OKX measures margin ratio before liquidating a position."
      },
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Perpetual futures funding fee",
        "d": "The other periodic deduction on a perpetual position."
      }
    ]
  },
  {
    "slug": "crypto-cex-p2p-bank-account-frozen",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · P2P",
    "question": "My bank account was frozen after a P2P crypto trade — why, and what now?",
    "shortQ": "In a P2P trade you accept a bank transfer from a stranger and release crypto from escrow: if that person's money came from a fraud victim or a voice-phishing account, the victim reports it and the bank freezes your account as a transit account — keep your trade records, respond to the bank and police, and use verified merchants, same-name payment and a dedicated account to lower the risk",
    "title": "Bank Account Frozen After P2P Crypto Trade: Why | AutoCat",
    "desc": "A P2P buyer's bank transfer can turn out to be fraud money. When the victim reports it, the receiving account is frozen as a transit account. Keep the trade records.",
    "keywords": "p2p crypto bank account frozen, bank account blocked after upbit p2p, p2p trade fraud freeze, korea p2p bank account suspension, account frozen after receiving crypto payment, p2p merchant bank account freeze",
    "lede": "Peer-to-peer trading moves money directly between two people: a bank transfer one way, crypto escrow the other. Criminals abuse that to run fraud money through other people's accounts. When the original victim reports the transfer, the bank freezes the account that received it — which can be yours, even though you did nothing wrong and only sold crypto through the exchange.",
    "short": [
      {
        "b": "Your account received reported fraud money.",
        "t": "If the buyer paid you from an account holding the proceeds of fraud, the bank flags your account as a transit account and freezes it while the case is checked."
      },
      {
        "b": "The exchange order is your proof.",
        "t": "The P2P order record, chat, the buyer's verified name, the bank transfer detail and the released crypto tx together show you were a trader, not a participant."
      },
      {
        "b": "Report and respond — quickly.",
        "t": "Contact the bank's fraud desk and the police investigator named in the notice with the records; an unexplained frozen account can stay frozen for a long period."
      }
    ],
    "blocks": [
      {
        "h": "How a clean P2P trade ends up frozen",
        "p": [
          "A fraudster who has tricked a victim into transferring money needs to turn it into crypto. One route is to place a P2P buy order on an exchange using the victim's money for payment: the victim's transfer goes to the seller (you), you release the crypto to the fraudster, and the fraudster disappears. When the victim reports it, the bank traces the transfer to your account and freezes it as an account involved in a fraud flow.",
          "Exchanges know this pattern and require P2P traders to pay and be paid only from an account in the same name as the exchange account. When the names differ, or the payment comes from a third party, the risk of a freeze rises sharply; some venues cancel the order and restrict the account when they see it."
        ],
        "table": {
          "head": [
            "Warning sign in a P2P trade",
            "Risk",
            "Safer choice"
          ],
          "rows": [
            [
              "Buyer asks to pay from a friend's or company account",
              "Third-party money can be fraud proceeds",
              "Cancel; accept only same-name payment"
            ],
            [
              "Buyer is a brand-new account demanding speed",
              "Account may be set up for one fraud flow",
              "Trade with verified merchants, let orders wait"
            ],
            [
              "Payment memo unrelated to the trade",
              "Hides the purpose from the bank",
              "Insist on a memo naming the trade or no memo as the venue says"
            ],
            [
              "Buyer wants to move the conversation off-platform",
              "No record and no escrow protection",
              "Keep chat and payment inside the exchange P2P flow"
            ],
            [
              "Selling to 'quick profit' offers using your account",
              "You become the mule",
              "Refuse; this is a criminal pattern"
            ]
          ]
        }
      },
      {
        "h": "What to do when the freeze notice arrives",
        "p": [
          "A frozen account notice usually comes from the bank with a reference and sometimes the name of the police station handling the report. Do not ignore it. Ask the bank for the exact legal basis and the case reference, and prepare the P2P order export: order ID, counterparty's verified name, the amount, time, the payment reference, and the on-chain transaction hash of the crypto released. Those documents show the funds came from a legitimate sale.",
          "Then contact the investigating officer or the bank's compliance desk, explain the trade and submit the record. In many cases the bank lifts the freeze or limits it to the disputed sum once the explanation and proof are accepted; an unfreeze answer is not immediate, so keep following up with the case number."
        ],
        "code": {
          "lines": [
            "# collect for the bank and the police:",
            "#   - P2P order ID and status (completed)",
            "#   - counterparty name shown by the exchange after verification",
            "#   - date, time and amount of the bank transfer received",
            "#   - the bank statement line showing that transfer",
            "#   - crypto release record and tx hash from the exchange",
            "#   - chat history within the exchange P2P screen",
            "",
            "# do not:",
            "#   - send money back to a 'fixer' or 'recovery' contact",
            "#   - delete the exchange app or the order history",
            "#   - use another person's account while yours is frozen"
          ]
        }
      },
      {
        "h": "Lowering the risk in future P2P trades",
        "p": [
          "Use the exchange's own P2P escrow and verified merchants; never trade a payment that arrives from a name that does not match the buyer's account on the exchange. Keep the bank account that receives P2P proceeds separate from the account where you keep savings, and never transfer the proceeds out the same minute in a way that looks like layering. Record the trade details every time.",
          "If the exchange offers a KRW or local currency P2P screen with its own payment verification and escrow, prefer it over direct bank transfers arranged in chat. When a buyer refuses a same-name payment, cancelling the order costs nothing compared with a frozen account."
        ],
        "ul": [
          "<b>Same name only.</b> The P2P payment name must match the buyer's verified exchange name.",
          "<b>Keep records.</b> Order ID, names, amounts, bank line and crypto tx hash.",
          "<b>Separate account.</b> Do not mix P2P receipts with your savings or salary account.",
          "<b>Respond to the freeze.</b> Bank compliance and the police are who lift it; ignoring the notice lengthens it."
        ],
        "warn": "Do not accept an offer to 'resolve' the frozen account by paying a fee or sending funds. Anyone who approaches you claiming they can unfreeze it is exploiting the situation. Only the bank and the investigating authority can release the hold."
      }
    ],
    "faq": [
      {
        "q": "Why did my bank freeze my account after a P2P crypto sale?",
        "a": "The buyer's payment was traced to a fraud case, so your account became a transit account in that flow. The bank freezes it while the investigation checks whether the trade was legitimate."
      },
      {
        "q": "How do I get my bank account unfrozen after a P2P trade?",
        "a": "Contact the bank's compliance desk and the police officer on the case with the P2P order, the counterparty's verified name, the bank statement line and the crypto release record. They release the account once the trade is shown to be genuine."
      },
      {
        "q": "How can I avoid a frozen account when selling crypto P2P?",
        "a": "Trade only with verified merchants through the exchange's escrow, accept payment only from an account in the buyer's own name, keep the trade within the platform's chat, and use an account separate from your savings."
      },
      {
        "q": "Is it safe if a P2P buyer offers to pay from a family member's account?",
        "a": "No. Third-party payments are the most common path to a fraud-linked freeze and most exchanges' rules require same-name payment. Cancel the order rather than accept it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-p2p-appeal-frozen-order.html",
        "t": "Binance P2P frozen order appeal",
        "d": "How the exchange-side P2P dispute and appeal works when an order is frozen."
      },
      {
        "h": "/qa/crypto-job-offer-scam-receive-transfer-crypto.html",
        "t": "Job offer receive-and-transfer scam",
        "d": "The money-mule pattern that uses other people's bank accounts."
      },
      {
        "h": "/qa/crypto-sim-swap-sms-2fa-recovery-lock.html",
        "t": "SIM swap and exchange account recovery",
        "d": "Another account-freeze scenario and how recovery works."
      }
    ]
  },
  {
    "slug": "crypto-cex-fiat-bank-transfer-delayed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Fiat",
    "question": "Why hasn't my bank transfer to or from the exchange arrived yet?",
    "shortQ": "Bank rails run on their own hours: a fiat deposit is matched by the sender name and a reference or memo, clears on banking days, and can be held for review, while a withdrawal leaves the exchange quickly but takes the banking network time to post — check the reference, the sender name and the status pages before assuming the money is lost.",
    "title": "Bank Transfer to Exchange Not Arrived Yet: Why | AutoCat",
    "desc": "Fiat deposits depend on the sender name, a payment reference and banking hours. A missing transfer is usually a mismatch, a weekend delay or a review hold, not lost money.",
    "keywords": "bank transfer to exchange not arrived, fiat deposit pending exchange, binance bank deposit delayed, coinbase transfer pending, krw deposit not arrived, exchange withdrawal to bank delayed",
    "lede": "Crypto settles around the clock; the bank transfer behind a fiat deposit does not. A deposit can be sitting in a bank's clearing window, rejected for a name or reference mismatch, or on a review hold at the exchange, and a withdrawal can be sent by the exchange yet still take the banking network a day or two to show in your account. None of those means the money vanished.",
    "short": [
      {
        "b": "Name and reference must match.",
        "t": "Exchanges match incoming fiat to your account by the sender's name, the payment reference/memo and sometimes a virtual account number; a third-party sender or a missing reference leaves the transfer unmatched."
      },
      {
        "b": "Banking hours decide the speed.",
        "t": "Domestic faster payments may clear in minutes or hours, while ACH, SEPA and international wires settle on business days and can pause over weekends and holidays."
      },
      {
        "b": "Holds happen on both sides.",
        "t": "The sending bank can hold a transfer for fraud checks and the exchange can hold a deposit for review after it lands; the exchange shows the deposit status in its fiat history."
      }
    ],
    "blocks": [
      {
        "h": "Deposits: where a bank transfer can stall",
        "p": [
          "On the way in, the exchange needs to recognise the transfer as yours. That means the money must come from an account in the same name as the exchange account, include the exact reference or memo the exchange assigned, and go to the account or virtual IBAN the exchange shows for your deposit. A transfer from a friend's account, a business account, or without the reference generally cannot be credited automatically and is returned, often after days.",
          "After the money reaches the exchange's bank, a deposit can still sit in review — new accounts, large amounts and fiat deposits from a country outside the usual pattern are common triggers. The exchange's fiat or deposit history shows pending versus credited and is more useful than the bank's 'transfer complete' status."
        ],
        "table": {
          "head": [
            "Situation",
            "Likely cause",
            "What to do"
          ],
          "rows": [
            [
              "Transfer sent from a third-party account",
              "Sender name does not match",
              "Ask the bank for a recall; expect a fee and delay; next time send from your own account"
            ],
            [
              "Reference or memo omitted",
              "Exchange cannot match the receipt",
              "Contact support with the bank transfer receipt and reference"
            ],
            [
              "Weekend or holiday",
              "Bank rail is not settling",
              "Wait for the next business day"
            ],
            [
              "Bank says sent, exchange shows nothing",
              "Transfer in review at the exchange or the two banks' clearing",
              "Check fiat history; open a ticket with the bank trace number"
            ],
            [
              "Exchange says withdrawn, bank shows nothing",
              "Sending bank held the payment or it is in transit",
              "Get the wire reference/trace number from the exchange and give it to the bank"
            ]
          ]
        }
      },
      {
        "h": "Withdrawals: where an outgoing transfer stalls",
        "p": [
          "Withdrawing fiat starts with the exchange's own review and security holds: a new bank account, a recent password change or a large amount can delay the request before the venue even sends it. Once sent, the exchange gives the bank a wire or payment reference; the receiving bank can still take a business day or more to post the money, especially for international wires and SWIFT transfers.",
          "If the exchange shows the withdrawal as completed, that means the venue sent it, not that it arrived. Use the trace or reference number on the exchange's withdrawal detail to ask the bank to trace the payment; the bank can see an incoming wire that has not yet been posted to the account."
        ],
        "code": {
          "lines": [
            "# collect before opening a ticket:",
            "#   - bank transfer receipt or bank statement line",
            "#   - sender account name (must match the exchange account)",
            "#   - payment reference / memo / virtual account number",
            "#   - amount, currency and the exact date and time in UTC",
            "#   - exchange fiat history status screenshot",
            "",
            "# for a withdrawal:",
            "#   - exchange withdrawal ID and the wire reference / trace number",
            "#   - receiving bank account in the same name as the exchange account",
            "",
            "# first places to check:",
            "#   - exchange fiat deposit/withdrawal history",
            "#   - exchange status page for fiat rail maintenance",
            "#   - your bank's statement and pending transactions"
          ]
        }
      },
      {
        "h": "What never helps",
        "p": [
          "Sending a second transfer because the first has not appeared creates two claims and often a double deposit, and it makes the reconciliation harder. Sending from someone else's account to 'fix' a name problem is the opposite of the fix. And a message saying a fiat deposit is stuck and can be released by paying a fee is a scam — the exchange never charges to release a deposit.",
          "Keep the fiat rail on an account with a name identical to the exchange's verified account name. If the account name and the bank name differ by a character — a middle name, a Romanisation, a marriage name — fix that first; otherwise every deposit risks sitting unmatched again."
        ],
        "ul": [
          "<b>Check the name.</b> Fiat deposits must come from an account in the exchange account's own name.",
          "<b>Check the reference.</b> The memo or virtual account number is how the exchange matches your transfer.",
          "<b>Check business hours.</b> ACH, SEPA and SWIFT settle only on banking days.",
          "<b>Use the trace number.</b> A bank can find a sent wire that has not posted using the exchange's reference."
        ],
        "warn": "Do not send a second deposit to speed up the first, and do not pay any 'unlock' fee demanded by chat or email. A fiat transfer is matched by the bank records; support can see it with the reference number and cannot credit it faster with a payment."
      }
    ],
    "faq": [
      {
        "q": "Why hasn't my bank transfer to the exchange shown up yet?",
        "a": "Common causes are a sender name that does not match the exchange account, a missing payment reference, a weekend or holiday on the bank rail, or a review hold at the exchange. Check the exchange's fiat history and open a ticket with the transfer receipt."
      },
      {
        "q": "How long does a fiat withdrawal from an exchange take to reach my bank?",
        "a": "The exchange may hold the request for its own security checks, then the bank network takes over: domestic faster transfers can land within hours, while ACH, SEPA and international wires often take one to several business days."
      },
      {
        "q": "Can I deposit fiat from my friend's or company's bank account?",
        "a": "Most exchanges only accept fiat deposits from an account in the same legal name as the exchange account. Third-party transfers are returned or held, and returning them can take days and a fee."
      },
      {
        "q": "The exchange says the withdrawal is complete but my bank shows nothing — what now?",
        "a": "Completed on the exchange means the wire was sent. Take the exchange's withdrawal reference or wire trace number to your bank; an incoming wire can be in transit or awaiting posting and the bank can trace it by that number."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-kraken-ach-withdrawal-7-day-hold.html",
        "t": "Kraken ACH 7-day hold",
        "d": "Why an ACH-funded withdrawal can be held for a week on one venue."
      },
      {
        "h": "/qa/crypto-coinbase-ach-insufficient-funds-reversal.html",
        "t": "Coinbase ACH reversal",
        "d": "What happens when the bank pulls back an ACH purchase."
      },
      {
        "h": "/qa/crypto-coinbase-withdrawal-pending.html",
        "t": "Coinbase withdrawal pending",
        "d": "Why an exchange can leave a withdrawal pending before it sends."
      }
    ]
  },
  {
    "slug": "crypto-cex-delist-withdrawal-deadline",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Delisting",
    "question": "An exchange is delisting my token — do I lose my coins if I don't withdraw by the deadline?",
    "shortQ": "A delisting announcement normally stops trading first, then stops deposits, and gives a withdrawal deadline after which the exchange closes the market and may no longer hold or redeem the token — so move the coins to a wallet that supports the chain before the deadline, and check the notice for a swap or migration path, a fee and the exact time in the exchange's time zone",
    "title": "Exchange Delisting: Withdrawal Deadline and What to Do | AutoCat",
    "desc": "When an exchange delists a token, trading stops, deposits close and a withdrawal deadline follows. After that deadline the venue may no longer return the coins.",
    "keywords": "exchange delisting withdrawal deadline, binance delisting, token delisted what happens, delisting announcement withdraw, crypto delisting deadline, exchange delist my coins",
    "lede": "A delisting is a process with dates, not a single moment. The exchange publishes a notice with the trading halt time, the deposit stop time, the withdrawal deadline and sometimes a margin or earn settlement date. As long as you withdraw to a compatible wallet before the withdrawal deadline, the tokens are yours as usual; after the deadline the exchange may no longer be able to return them.",
    "short": [
      {
        "b": "Trading stops before withdrawal does.",
        "t": "The order book usually closes first, then deposits, and a withdrawal window remains — often a few weeks — after which the venue closes the market entirely."
      },
      {
        "b": "Withdraw before the deadline, not 'on' it.",
        "t": "The deadline is in the exchange's announcement time zone and the network may be congested on the last day; move the tokens a day or more early to a wallet that supports the chain."
      },
      {
        "b": "Check for a swap or migration.",
        "t": "Some delistings include a token swap, redenomination or migration airdrop for holders at a snapshot, and the notice tells you whether to withdraw or leave the token in place."
      }
    ],
    "blocks": [
      {
        "h": "Reading a delisting announcement",
        "p": [
          "A typical notice lists the pairs being removed, the trading suspension date and time (with the time zone), the deposit suspension, the withdrawal deadline, and any settlement for perpetual contracts or Earn products. A snapshot date may entitle holders to a swap of the old token for a new one — in that case the notice says whether to hold in the account or withdraw first.",
          "The venue may also add a withdrawal fee and a minimum amount. Small balances that are below the minimum may be impossible to withdraw; a dust conversion or a manual process in the notice may be the only path. Read the entire announcement and any follow-up correction rather than acting on a rumour."
        ],
        "table": {
          "head": [
            "Date on the notice",
            "What stops",
            "What you should do"
          ],
          "rows": [
            [
              "Trading halt",
              "The order book closes; you can no longer sell",
              "Decide before this whether to sell or to withdraw"
            ],
            [
              "Deposit stop",
              "No more tokens can be sent in",
              "Do not buy more from DEX or another venue to deposit"
            ],
            [
              "Withdrawal deadline",
              "Withdrawals close; the balance may be unsupported after",
              "Withdraw with a buffer of at least a day"
            ],
            [
              "Swap snapshot (if any)",
              "Nothing stops; the swap is calculated here",
              "Follow the notice: hold or withdraw as it says"
            ],
            [
              "After the deadline",
              "The venue may close the market and cannot promise redemption",
              "Contact support immediately if you missed it"
            ]
          ]
        }
      },
      {
        "h": "Withdrawing safely before the deadline",
        "p": [
          "First confirm the token's network still matches the wallet you plan to send to. A delisted token is often on a chain with a few or no exchange listings, so receiving it usually means a self-custody wallet that supports the chain or a DEX you can sell on. If the token has a swap or migration, read the notice to see whether the new token is distributed automatically to the exchange balance at the snapshot.",
          "Send a small test first if the token's contract address matters, and check the receiving wallet sees the exact contract. Do not let the withdrawal wait until the deadline day; the network can be congested and support queues long when a popular token is being delisted."
        ],
        "code": {
          "lines": [
            "# checklist for a delisting notice:",
            "#   - exact trading halt time (convert the notice's time zone to yours)",
            "#   - deposit stop time",
            "#   - withdrawal deadline",
            "#   - is there a swap / migration snapshot? hold or withdraw?",
            "#   - withdrawal fee and minimum amount; is your balance enough?",
            "",
            "# before withdrawing:",
            "#   - receiving wallet supports the token's contract address",
            "#   - network matches the exchange's listed network",
            "#   - send a small test, then the rest",
            "#   - finish at least one day before the deadline"
          ]
        }
      },
      {
        "h": "Missed the deadline or holding a dead token",
        "p": [
          "If the deadline has passed, contact the exchange's support immediately through the official channel; some venues run a short grace period or a manual redemption for balances above a minimum. Messages from people who claim they can 'recover' a delisted token for a fee are scams, and a delisted token often has no liquidity anywhere.",
          "For the future, keep an eye on exchange announcement feeds for tokens you hold: delistings usually come with warning signs such as a monitoring or assessment tag months earlier, and an early exit on a liquid exchange still gets you a better price than a forced withdrawal into a thin market."
        ],
        "ul": [
          "<b>Act early.</b> Sell or withdraw before the trading halt; the withdrawal deadline is the last resort.",
          "<b>Match the contract.</b> A delisted token on a self-custody wallet must be the exact contract address the notice names.",
          "<b>Watch for swaps.</b> A snapshot may entitle you to a new token automatically — follow the notice.",
          "<b>Ignore 'recovery' offers.</b> After a deadline, only the exchange's own support can do anything, and it is free."
        ],
        "warn": "A token excluded from a swap or a dust balance below the withdrawal minimum can become unwithdrawable after the deadline. Do not wait for the last day and do not buy a delisting 'rescue' offer from a third party."
      }
    ],
    "faq": [
      {
        "q": "What happens if I don't withdraw a delisted token before the deadline?",
        "a": "After the withdrawal deadline the exchange closes the market and generally cannot promise redemption or support for the token. The tokens may become unreachable, so withdraw or sell before the deadline."
      },
      {
        "q": "Can I still sell a token after an exchange announces delisting?",
        "a": "Trading continues until the trading halt date in the notice. After that the order book is closed, so the last chance to sell at a market price is before that time."
      },
      {
        "q": "What is a delisting swap snapshot?",
        "a": "Some delistings come with a token migration: holders recorded at a snapshot date receive the new token, either in the exchange account or after withdrawing as the notice instructs. Read whether to hold or withdraw."
      },
      {
        "q": "The deadline passed — can I still get my tokens back?",
        "a": "Contact the exchange's official support immediately; a few venues offer a grace window or manual redemption for balances above a minimum. Anyone outside the exchange offering paid 'recovery' is a scam."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mexc-assessment-zone-delist.html",
        "t": "MEXC assessment zone delisting",
        "d": "How one exchange flags tokens that may be delisted."
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Binance deposit address changed",
        "d": "Another case where an old exchange address stops being valid."
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "Sent to the wrong address",
        "d": "What recovery looks like when a transfer has gone to the wrong place."
      }
    ]
  },
  {
    "slug": "crypto-cex-available-vs-frozen-balance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Balances",
    "question": "Why can't I withdraw my full balance when the exchange shows it — available vs frozen?",
    "shortQ": "Exchanges split a balance into total, available and frozen (in order) amounts: open orders reserve their notional and fee, pending withdrawals, margin or futures collateral, P2P escrow and Earn products each lock part of it, so a 'total' balance that looks large can have very little available — cancel open orders and settle open positions before withdrawing",
    "title": "Exchange Balance Available vs Frozen: Why Can't I Withdraw? | AutoCat",
    "desc": "An exchange shows total, available and frozen balances. Open orders, pending withdrawals, margin collateral, P2P escrow and Earn lock funds so the available amount is lower.",
    "keywords": "exchange available balance vs total, binance frozen balance, why can't I withdraw my balance, insufficient balance open orders, available balance zero exchange, frozen balance crypto",
    "lede": "The balance at the top of an exchange screen is the total value of everything in the account, not the amount you can move right now. Behind it, each balance is divided into an available part and a frozen part, and the frozen part is held by whatever is using it — an open limit order, a withdrawal in progress, collateral on a margin position, a P2P trade in escrow or a subscribed Earn product.",
    "short": [
      {
        "b": "Open orders freeze their amount.",
        "t": "A limit buy reserves the quote currency it would spend plus the fee; a limit sell reserves the base coin. Cancel the order and the reserved balance becomes available again."
      },
      {
        "b": "Withdrawals and margin freeze funds too.",
        "t": "A withdrawal that is pending or under review holds the amount and fee; cross-margin and futures positions hold collateral that is released when the position is closed."
      },
      {
        "b": "Other wallets may be separate.",
        "t": "Funding versus trading accounts, spot versus futures, and Earn or staking subscriptions each show their own balance; the withdrawal page only counts the wallet it draws from."
      }
    ],
    "blocks": [
      {
        "h": "What is holding your balance",
        "p": [
          "An exchange account is a ledger with several buckets per asset: available, in order, pending withdrawal, margin collateral and product balances. The total is the sum. When a withdrawal says 'insufficient balance' while the total is large, the available bucket is smaller than the withdrawal amount. The wallet's detail view usually has an explanation line or an order list that shows what is reserved.",
          "On a unified or multi-mode exchange account the buckets differ: funding account versus trading account (OKX), spot versus futures wallets (Binance), or a unified trading account (Bybit) where collateral is shared. Check which wallet the withdrawal form draws from before moving between them."
        ],
        "table": {
          "head": [
            "Balance line",
            "What can lock it",
            "How to free it"
          ],
          "rows": [
            [
              "Available",
              "Nothing — this is the withdrawable part",
              "Already usable"
            ],
            [
              "In order / frozen",
              "Open limit buys or sells, stop orders",
              "Cancel the open orders"
            ],
            [
              "Pending withdrawal",
              "Withdrawal awaiting review or confirmation",
              "Wait or cancel if the venue allows it"
            ],
            [
              "Margin collateral",
              "Open spot-margin or futures position",
              "Close the position; repay borrowed funds first"
            ],
            [
              "P2P escrow",
              "Crypto locked in an active P2P order",
              "Complete or appeal the order"
            ],
            [
              "Earn / staking",
              "Subscription in a fixed or flexible product",
              "Redeem; fixed products may have a lock-up"
            ]
          ]
        }
      },
      {
        "h": "Working out the gap before calling support",
        "p": [
          "Add up the frozen items: the total value of open orders at their limit price plus fees, any pending withdrawal, the initial margin of open positions, the value in active P2P orders, and the balance in Earn products. Subtract that sum from the total; the result should match the available figure. If a large amount is unexplained, look for open orders on pairs you forgot about, a second order book (margin or futures) and old conditional orders.",
          "On many venues the API shows the same buckets directly, and the exact field names make it obvious which one to clear. Withdrawing requires closing positions first because the venue will not release collateral while a position exists."
        ],
        "code": {
          "lines": [
            "# rough reconciliation:",
            "#   total = available",
            "#         + sum(open order amounts at limit + fees)",
            "#         + pending withdrawals",
            "#         + position collateral / initial margin",
            "#         + P2P escrow + Earn balance",
            "",
            "# to make funds available:",
            "#   - cancel lingering limit and stop orders",
            "#   - close positions and repay any margin loan",
            "#   - redeem Earn / staking (watch for lock-up periods)",
            "#   - complete any P2P order in escrow",
            "#   - check spot vs funding vs futures wallets",
            "",
            "# a withdrawal also needs a network fee on top of the amount"
          ]
        }
      },
      {
        "h": "When the balance is available and the withdrawal still fails",
        "p": [
          "If the available amount covers the withdrawal plus the fee and the order is still rejected, the cause is outside the balance: the network may be suspended for maintenance, the withdrawal address may be invalid or new (a 24-hour delay), or the account may be under a security hold after a credential change. Each of those produces a different message from 'insufficient balance'.",
          "A withdrawal fee is charged on top of the amount requested. Asking to withdraw the whole available balance 'max' usually subtracts the fee automatically; typing the full amount manually leaves the fee uncovered and fails."
        ],
        "ul": [
          "<b>Use the Max button.</b> It subtracts the network fee so the request is covered.",
          "<b>Cancel open orders.</b> Limit orders freeze the coin or currency they would spend.",
          "<b>Close positions first.</b> Collateral is locked while a margin or futures position is open.",
          "<b>Check the wallet.</b> Funding, trading, spot, futures and Earn are separate balances on many venues."
        ],
        "warn": "Do not borrow money or use another account to cover a withdrawal that fails for 'insufficient balance'. Reconcile the frozen buckets first; if the numbers genuinely do not add up, contact the exchange through its official support."
      }
    ],
    "faq": [
      {
        "q": "Why does my exchange show a balance I can't withdraw?",
        "a": "The displayed balance is the total of all buckets, while withdrawals use only the available bucket. Open orders, pending withdrawals, margin collateral, P2P escrow and Earn subscriptions freeze part of the balance."
      },
      {
        "q": "What is a frozen balance on an exchange?",
        "a": "Frozen (in-order) balance is the part reserved by open orders or other pending operations. It becomes available again when the order is cancelled, filled or the operation completes."
      },
      {
        "q": "Why does withdrawing my full balance fail?",
        "a": "The network fee is charged on top of the amount, so typing the full available figure leaves nothing to pay it. Use the Max button or subtract the fee from the amount."
      },
      {
        "q": "How do I free a margin position's collateral?",
        "a": "Close the position and repay any borrowed amount. The venue releases the collateral back to the available balance once no debt or open position remains."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-okx-funding-vs-trading-account-transfer.html",
        "t": "OKX funding vs trading account",
        "d": "Why OKX keeps separate balances for deposits and trading."
      },
      {
        "h": "/qa/crypto-exchange-minimum-deposit-not-credited.html",
        "t": "Exchange minimum deposit not credited",
        "d": "Another balance question: when a deposit is too small to count."
      },
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "Withdrawals frozen after a security change",
        "d": "When the whole withdrawal rail is held for a security cooling period."
      }
    ]
  },
  {
    "slug": "crypto-cex-source-of-funds-request",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Compliance",
    "question": "Why is the exchange asking for proof of my source of funds, and how do I answer it?",
    "shortQ": "Exchanges must know where large or unusual deposits came from under anti-money-laundering rules, so a compliance review asks for source-of-funds documents — a bank statement, payslip, sale contract, tax return or on-chain history showing how you earned the crypto — and answering with clear, matching documents inside the official app is the fastest route to lifting a withdrawal hold",
    "title": "Exchange Source of Funds Request: How to Answer | AutoCat",
    "desc": "A source-of-funds review asks how you earned the money or crypto you deposited. Matching documents such as bank statements, payslips or sale contracts clear the hold.",
    "keywords": "source of funds exchange request, proof of source of funds crypto, binance source of funds, exchange aml review, source of wealth crypto, exchange asking where money came from",
    "lede": "A source-of-funds (SoF) request is a normal compliance step, not an accusation. When a deposit is large relative to your account history, arrives from an unusual place or coincides with a risk flag, the exchange's anti-money-laundering team has to see where the value came from before it lets the funds leave. Ignoring it usually keeps the withdrawal hold in place; answering with the right documents clears it.",
    "short": [
      {
        "b": "It is a regulated check.",
        "t": "Virtual-asset service providers must understand the origin of customer funds; a large deposit, a new account with big flows or a high-risk country triggers a review."
      },
      {
        "b": "Documents must match the story.",
        "t": "A bank statement, payslip, tax return, property or vehicle sale contract, business invoice or mining payout should show your name, the amount and the date that explains the deposit."
      },
      {
        "b": "Answer inside the app only.",
        "t": "The request appears in the account's verification or notice centre; upload there. No email or chat message asking for documents or a 'release fee' is a real request."
      }
    ],
    "blocks": [
      {
        "h": "What triggers a source-of-funds review",
        "p": [
          "Each exchange sets its own thresholds and risk indicators, but the pattern is similar: a deposit much larger than earlier activity, several deposits that add up quickly, incoming crypto from a mixer, gambling site or high-risk exchange, a mismatch between the stated occupation and the flows, or a country the venue scores as higher risk. A review can also arrive after a bank or police request linked to a counterparty.",
          "During the review the account often still allows deposits and sometimes trading, while withdrawals are held. The notice usually says what is requested and gives a deadline; failing to respond can turn a temporary hold into an account restriction."
        ],
        "table": {
          "head": [
            "Deposit came from",
            "Useful documents",
            "What they should show"
          ],
          "rows": [
            [
              "Salary or savings",
              "Bank statements, payslips, tax return",
              "Your name, the amount, clear dates"
            ],
            [
              "Sale of property or a car",
              "Sale contract, payment receipt, bank statement",
              "Asset, price, date, buyer/seller names"
            ],
            [
              "Business income",
              "Invoices, company bank statement, tax filing",
              "Company name matching you and the amount"
            ],
            [
              "Crypto trading profits",
              "Exchange statements, on-chain history",
              "How the initial funds were bought and the trades"
            ],
            [
              "Mining or staking rewards",
              "Pool statements, payout addresses, wallet history",
              "The address and the rewards matching the deposit"
            ],
            [
              "Inheritance or gift",
              "Will, gift agreement, bank transfer record, tax document",
              "The relationship and the amount transferred"
            ]
          ]
        }
      },
      {
        "h": "Building a response the reviewer can accept",
        "p": [
          "Pick the documents that directly explain the deposit the reviewer is asking about, not a folder of everything. Statements should be the original PDF from the bank with your name and the relevant transactions visible, not a phone photo of a screen. If the source is crypto profits, show the purchase of the starting crypto and the trades that produced the balance; a screenshot of a wallet balance alone proves little.",
          "Write a short cover note: what the deposit was, which document proves it, and the page or line number. Make sure names, dates and amounts line up — one mismatched name or an obviously edited PDF turns a routine review into a longer investigation."
        ],
        "code": {
          "lines": [
            "# effective source-of-funds response:",
            "#   1) read the exact request: which deposit, which period,",
            "#      which document types are accepted",
            "#   2) download original PDFs with your name and dates",
            "#   3) add a short cover note:",
            "#        deposit date + amount -> source -> document page",
            "#   4) if crypto source: purchase record + trade history +",
            "#      on-chain tx hashes that connect to the deposit",
            "#   5) upload in the app's secure form; never by email",
            "",
            "# avoid:",
            "#   - edited or cropped statements",
            "#   - screenshots instead of the original document",
            "#   - documents that show a different name without explanation"
          ]
        }
      },
      {
        "h": "If you cannot produce a document",
        "p": [
          "Say so honestly and offer what exists. A reviewer may accept a dated letter from an employer, a tax record, or a chain analysis of the wallet showing a long history consistent with your explanation. Hiding a gap with a fabricated document is far worse than a late answer: falsified documents lead to a permanent ban and a report to the authorities.",
          "You can also reduce future reviews by keeping deposits in line with your verified profile and occupation, and by holding documents for any large purchase or sale you might later need to explain. A review is not a fine and does not take your funds; the money stays in the account while the check runs."
        ],
        "ul": [
          "<b>Read the exact request.</b> It names the deposit and the document types the reviewer accepts.",
          "<b>Use original documents.</b> Bank PDFs with your name and dates beat screenshots.",
          "<b>Connect the chain.</b> For crypto sources, show purchase history and transaction hashes.",
          "<b>Respond inside the app.</b> Upload where the notice says; never email documents or pay a fee."
        ],
        "warn": "A source-of-funds request never asks for a payment, a seed phrase or your exchange password, and it never arrives only as an email link. Anyone who says they can clear the review for a fee is scamming you."
      }
    ],
    "faq": [
      {
        "q": "Why is the exchange asking for my source of funds?",
        "a": "Anti-money-laundering rules require exchanges to know where large or unusual deposits came from. A review is triggered by a large deposit, unusual counterparties, risk country or activity that differs from the account profile."
      },
      {
        "q": "What documents does a source-of-funds check accept?",
        "a": "Documents that show the origin of the money or crypto: bank statements, payslips, tax returns, sale contracts, invoices, mining payout records or exchange and on-chain history. They should carry your name, amounts and dates that match the deposit."
      },
      {
        "q": "How long does an exchange source-of-funds review take?",
        "a": "From a few business days with clear documents to several weeks if the reviewer asks follow-up questions. A complete first response with a short cover note and original PDFs is the main factor in speed."
      },
      {
        "q": "Can I withdraw while a source-of-funds review is open?",
        "a": "Most venues hold withdrawals while the review runs, though deposits and sometimes trading continue. Check the notice for what is restricted and respond before its deadline."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tainted-usdt-exchange-freeze.html",
        "t": "Tainted USDT exchange freeze",
        "d": "When a deposit is frozen because of where the coins came from on-chain."
      },
      {
        "h": "/qa/crypto-coinbase-account-under-review-hold.html",
        "t": "Coinbase account under review",
        "d": "What an account review hold looks like on one exchange."
      },
      {
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "Proof of address verification",
        "d": "The related address document check and why photos get rejected."
      }
    ]
  },
  {
    "slug": "crypto-cex-proof-of-address-verification",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · KYC",
    "question": "What counts as proof of address for crypto exchange verification, and why is mine rejected?",
    "shortQ": "Proof of address is a recent document — usually a bank statement, utility bill or government letter dated within the last three months — that shows your full name and residential address exactly as on the exchange account; phone bills, screenshots, edited PDFs, older documents and a different spelling or address are the usual rejection reasons",
    "title": "Proof of Address for Exchange KYC: What Works | AutoCat",
    "desc": "Exchanges accept a recent bank statement, utility bill or government letter showing your name and address. Screenshots, phone bills, old dates and mismatched names are rejected.",
    "keywords": "proof of address exchange, crypto kyc proof of address rejected, bank statement proof of address, utility bill verification exchange, proof of address document requirements",
    "lede": "When an exchange asks for proof of address (PoA) — at sign-up in some regions, on re-verification or during a compliance review — it wants independent evidence that you live where your account says. The document is checked for your name, your address, the issuer and a date; the reviewer is comparing it to the address stored in your profile.",
    "short": [
      {
        "b": "Accepted document types are specific.",
        "t": "Most exchanges list a bank statement, utility bill (electricity, gas, water), tax notice or government letter; some accept a lease or insurance letter, while mobile phone bills are often excluded."
      },
      {
        "b": "Recent and original.",
        "t": "The document is usually required to be dated within the last three months, as an original PDF or a clear scan or photo of the paper bill — not a screenshot or an edited file."
      },
      {
        "b": "Name and address must match.",
        "t": "The full name and address must match the account; a different apartment number, a missing middle name or a Romanisation difference is a common rejection."
      }
    ],
    "blocks": [
      {
        "h": "What the reviewer checks on the document",
        "p": [
          "A proof-of-address document passes when all four corners are visible, the issuer's logo and header are readable, your full name is printed with your residential address, and the issue date is recent. The address has to match what is stored on the account — the same street, number, postcode and floor. Photos need even light and no glare over the name or date; the whole page should be in one image.",
          "Online statements downloaded as PDF from your bank are usually the cleanest choice. A mobile screenshot of a banking app or a cropped image of a utility account page does not show the issuer and address in the form reviewers accept."
        ],
        "table": {
          "head": [
            "Document",
            "Usually accepted?",
            "Watch out for"
          ],
          "rows": [
            [
              "Bank statement (PDF)",
              "Yes, most exchanges",
              "Must show name, address and a recent date; not a screenshot"
            ],
            [
              "Electricity, gas or water bill",
              "Yes",
              "Recent period; full name and address readable"
            ],
            [
              "Government or tax letter",
              "Yes",
              "Dated within the requested window"
            ],
            [
              "Mobile phone bill",
              "Often excluded",
              "Check the exchange's accepted list"
            ],
            [
              "Lease contract",
              "Sometimes",
              "Often needs a bank statement or utility bill alongside it"
            ],
            [
              "Online shopping invoice or screenshot",
              "No",
              "Does not count as an independent address document"
            ]
          ]
        }
      },
      {
        "h": "Getting a clean document in one try",
        "p": [
          "Pick the document whose address already matches your exchange profile exactly. If your bank statement shows your old address, update the address at the bank first or choose another document. Take a flat, well-lit photo of the paper bill, or download the original PDF statement from online banking. Check that no part of the name, address or date is cut off or covered by a crease.",
          "If the exchange rejects the file, read the rejection reason: it usually names the problem (blurry, old date, wrong type, address mismatch). Fix that one thing and resubmit rather than sending a different document of the same kind."
        ],
        "code": {
          "lines": [
            "# proof-of-address checklist:",
            "#   [ ] document type is on the exchange's accepted list",
            "#   [ ] issue date within the last 3 months (or stated period)",
            "#   [ ] full name matches the account exactly",
            "#   [ ] address matches the profile incl. unit/floor/postcode",
            "#   [ ] all four corners visible; issuer header readable",
            "#   [ ] original PDF or sharp photo; no screenshot, no crop",
            "#   [ ] no edits, no glare over name/date/address",
            "",
            "# addresses that differ:",
            "#   update the exchange profile address or choose a document",
            "#   that shows the current address before resubmitting"
          ]
        }
      },
      {
        "h": "Why the same document fails twice",
        "p": [
          "The commonest repeat failure is an address mismatch: the account profile says one apartment and the bill says another, or the postcode is formatted differently. Update the profile address first, then upload. The second is living in a shared house with bills in a landlord's or flatmate's name — the exchange cannot use a document that does not carry your name, and a bank statement with your own name and address is the usual alternative.",
          "A foreign address document may need an English translation for an exchange whose site is in another language; a translator's letter or a bilingual bank statement usually suffices. Ask the reviewer what they accepted rather than guessing."
        ],
        "ul": [
          "<b>Match the address first.</b> Update the profile to the address on the document you can obtain.",
          "<b>Bank statement is safest.</b> An original PDF with name, address and a recent date covers most lists.",
          "<b>No screenshots or edits.</b> The file must look like the issuer's document, uncropped.",
          "<b>Fix the stated reason.</b> The rejection notice names the failed check; address that one item."
        ],
        "warn": "Never edit a utility bill or bank statement to fix a name or address. An altered document is document fraud, turns a routine check into a permanent ban and can be reported to the authorities."
      }
    ],
    "faq": [
      {
        "q": "What documents count as proof of address for crypto exchange KYC?",
        "a": "Usually a bank statement, utility bill (electricity, gas or water), tax notice or government letter dated within the last three months showing your full name and residential address. Phone bills and shopping invoices are often excluded."
      },
      {
        "q": "Why is my proof of address document being rejected?",
        "a": "The usual reasons are a date older than the allowed window, a screenshot instead of a scan or photo, a name or address that does not match the account, a phone bill or wrong document type, or part of the document being cut off or blurry."
      },
      {
        "q": "Can I use a bank statement as proof of address?",
        "a": "Yes, an original PDF bank statement showing your name, address and a recent date is accepted by most exchanges and is usually the easiest document to get in the right format."
      },
      {
        "q": "What if my utility bills are in someone else's name?",
        "a": "A document must carry your name. Use a bank statement, tax letter or government letter in your own name, and update the exchange profile address to match it before uploading."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-kyc-reverification-required.html",
        "t": "Exchange re-verification request",
        "d": "Why identity checks come back and what documents they ask for."
      },
      {
        "h": "/qa/crypto-cex-kyc-name-mismatch.html",
        "t": "KYC name mismatch",
        "d": "How a spelling difference on an ID blocks verification."
      },
      {
        "h": "/qa/crypto-coinbase-id-verification-failed-retry.html",
        "t": "Coinbase ID verification failed",
        "d": "The ID document side of the same review process."
      }
    ]
  },
  {
    "slug": "crypto-cex-kyc-liveness-video-fail",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · KYC",
    "question": "Why does my KYC liveness selfie or video keep failing?",
    "shortQ": "A liveness check compares a short selfie video with the face on your ID while asking you to turn or blink: it fails for simple reasons — backlight, glasses or a hat, face too small, a reflection or second screen, a camera that will not focus — so use the official app in daylight, clean the lens and follow the prompt slowly.",
    "title": "KYC Liveness Video or Selfie Check Fails: How to Fix | AutoCat",
    "desc": "Liveness checks fail from backlight, glasses, poor framing, glare or a slow prompt. Use the official app, daylight, a clean lens and follow the on-screen motion slowly.",
    "keywords": "kyc liveness check failed, selfie verification failed exchange, face verification not working, liveness video rejected, identity verification selfie fail, exchange kyc face check",
    "lede": "Liveness detection exists to stop a stolen photo or a mask from passing as the account holder. The app records a few seconds of your face and compares the shape and motion with the photo on your ID. It is tuned to reject anything that looks like a printed picture or a screen, and it is strict, which is why ordinary lighting and framing mistakes fail it repeatedly.",
    "short": [
      {
        "b": "Light on your face, not behind you.",
        "t": "A bright window or lamp behind you turns your face into a silhouette; face the light source so your features and the ID's are both evenly lit."
      },
      {
        "b": "Remove glasses, hat and filters.",
        "t": "Glasses glare, hats, heavy makeup, face masks and beauty filters all reduce the match; use the phone's normal front camera without overlays."
      },
      {
        "b": "Follow the prompt slowly in frame.",
        "t": "Hold the phone steady at eye level, keep the whole face inside the oval, and do the requested blink or turn when the on-screen guide asks, not before."
      }
    ],
    "blocks": [
      {
        "h": "Why a liveness check fails when the light looks fine",
        "p": [
          "The check is not only comparing your face, it is also testing that the input is a live person and not a photo of a photo. A glare on glasses, a reflection of a second phone or a monitor can look like a presentation attack, so the check rejects it. A face that is too small in the frame, a backlit room, or a front camera that focuses on the background instead of the face all lower the similarity score below the threshold.",
          "Camera permission is the other common cause: the browser or app is not allowed to use the camera, so the check times out or captures black frames. Trying the web flow in a desktop browser with an external webcam is often worse than using the exchange's mobile app, which is tuned for the check."
        ],
        "table": {
          "head": [
            "What happens",
            "Likely cause",
            "Fix"
          ],
          "rows": [
            [
              "Check times out or black screen",
              "Camera permission denied or camera in use",
              "Allow camera permission; close other camera apps"
            ],
            [
              "'Face not detected' repeatedly",
              "Backlight, too far, or mask",
              "Face a window or lamp, bring the phone closer, remove mask"
            ],
            [
              "'Liveness failed' with good light",
              "Glasses glare, reflection, second screen",
              "Remove glasses, avoid another device behind the phone"
            ],
            [
              "'Does not match ID'",
              "ID photo is old or worn, face changed",
              "Use a current ID; retry in even light"
            ],
            [
              "Retry button gone",
              "Attempt limit reached",
              "Wait for the review or contact support to reset the check"
            ]
          ]
        }
      },
      {
        "h": "The setup that passes most often",
        "p": [
          "Use the exchange's official mobile app on the phone that has the clearest front camera, logged in to the account being verified. Stand in a room with a large soft light in front of you and no window behind you. Clean the lens, take off glasses and hats, and hold the phone at eye level about an arm's length away so your whole head fits in the on-screen oval. Keep your expression neutral and follow the guide's moves in real time.",
          "If the check asks you to hold your ID next to your face, make sure the text is readable and not mirrored; some apps use the front camera mirror, and the reviewer may need the ID text unflipped. If the app crashes, close background apps and restart the phone before retrying."
        ],
        "code": {
          "lines": [
            "# clean liveness attempt:",
            "#   1) exchange mobile app, logged in, phone held at eye level",
            "#   2) light source IN FRONT of you (window/lamp), none behind",
            "#   3) clean front lens; remove glasses, hat, mask; no filter",
            "#   4) face inside the oval, arm's length, whole head visible",
            "#   5) follow blink / turn prompts as they appear, slowly",
            "#   6) ID if asked: readable text, not cropped, not mirrored",
            "",
            "# if it fails:",
            "#   - note the exact error message",
            "#   - retry once after changing the lighting",
            "#   - do not keep hammering the retry limit",
            "#   - if the limit is reached, ask support to reset the check"
          ]
        }
      },
      {
        "h": "After several failures",
        "p": [
          "Most exchanges allow a few attempts before the verification locks and goes to manual review. Once the limit is reached, leaving it open usually routes to a human reviewer who may ask for another photo or a short video. Contacting support with a note that the camera works and the lighting was fine helps them reset the attempt counter.",
          "If the face on your ID has changed a lot since the document was issued — a much older photo, a significant weight change — the automated match may never pass; in that case the exchange's manual review route, with an explanation and a current secondary ID, is the path."
        ],
        "ul": [
          "<b>Light in front.</b> Never sit with a bright window behind your head.",
          "<b>Remove obstructions.</b> Glasses, hats, masks and filters reduce the match.",
          "<b>Use the official app.</b> Mobile liveness checks are more reliable than a desktop webcam.",
          "<b>Stop when the limit is reached.</b> Repeated failures can lock the check; ask support to reset it."
        ],
        "warn": "Never use a virtual camera, a photo of a friend or an AI-generated face to pass liveness. It is identity fraud, the exchange will detect it and ban the account, and the verification attempt stays on record."
      }
    ],
    "faq": [
      {
        "q": "Why does my KYC liveness check keep failing?",
        "a": "The usual reasons are backlight behind your head, glasses or a hat, the face too small or partly outside the frame, glare or a screen reflection, a dirty lens or denied camera permission. Use the official app in front-lit conditions and follow the prompt slowly."
      },
      {
        "q": "What is a liveness check trying to verify?",
        "a": "It checks that a real person is present during the verification and that the face matches the ID photo, so a stolen photo, a printed picture or a screen replay cannot pass."
      },
      {
        "q": "Does the liveness check work on a desktop browser?",
        "a": "It can, but a mobile app on a good front camera gives the most reliable capture. Desktop webcams often fail on focus, lighting or frame size."
      },
      {
        "q": "I ran out of attempts — what do I do?",
        "a": "Wait for the manual review or contact exchange support through the official app/site and ask them to reset the liveness check. Do not create another account to try again."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-kyc-reverification-required.html",
        "t": "Exchange re-verification request",
        "d": "Why the venue asks for a fresh check and what steps it includes."
      },
      {
        "h": "/qa/crypto-cex-kyc-name-mismatch.html",
        "t": "KYC name mismatch",
        "d": "When the name on the ID does not match the account name."
      },
      {
        "h": "/qa/crypto-coinbase-id-verification-failed-retry.html",
        "t": "Coinbase ID verification failed",
        "d": "ID document mistakes that cause repeat rejections."
      }
    ]
  },
  {
    "slug": "crypto-cex-kyc-name-mismatch",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · KYC",
    "question": "Why does my exchange KYC fail with a name mismatch, and how do I fix it?",
    "shortQ": "Exchanges compare the legal name on your ID with the name you entered on the account and with your bank account: a middle name left out, surname and given name swapped, a different Romanisation (Kim Jumin vs Kim Ju-min), a hyphen or a legal name change causes the mismatch — fix the exchange account name with official support and documents first, then make the bank record match",
    "title": "KYC Name Mismatch on Exchange: Causes and Fix | AutoCat",
    "desc": "A KYC name mismatch comes from a missing middle name, swapped surname and given name, a different Romanisation or a legal name change. Fix the account name with documents.",
    "keywords": "kyc name mismatch exchange, exchange name doesn't match id, kyc verification name mismatch, romanization name mismatch, crypto exchange legal name change, name change verification exchange",
    "lede": "Name verification compares three records: the identity document, the name saved on the exchange account and, in Korea and many other places, the bank account. The comparison is literal. A missing middle name, a surname written first, a hyphen in the Romanisation or a name changed by marriage is enough for the system to say the name does not match — even though it is the same person.",
    "short": [
      {
        "b": "Compare all three records.",
        "t": "ID document, exchange account name and bank account name must agree; a mismatch can be on any pair, not just ID versus account."
      },
      {
        "b": "Spelling and order matter.",
        "t": "Surname/given-name order swapped, hyphens, middle names and Romanisation variants (Park Ji-min versus Park Jimin) cause automated failures."
      },
      {
        "b": "Fix the account name through support.",
        "t": "Most venues do not let you edit the name freely after verification; you open a name-change request and upload proof such as a passport showing the full name or a marriage certificate."
      }
    ],
    "blocks": [
      {
        "h": "Where the mismatch comes from",
        "p": [
          "A passport might show surname KIM, given names JUMIN, with no middle name; the exchange may have stored the name as JUMIN KIM or Kim Ju-min because the sign-up form asked for first and last name separately. A driving licence might include a middle name the passport does not. A Korean name romanised in the old style differs from the current passport Romanisation. Any of these makes the automated match fail.",
          "After a marriage, a court-ordered name change or a corrected ID, the account still holds the old name. The exchange will not silently accept the new one; a name-change review has to be completed so the account legally belongs to the person verified."
        ],
        "table": {
          "head": [
            "Mismatch",
            "Example",
            "How to fix"
          ],
          "rows": [
            [
              "Surname and given name reversed",
              "GILDONG HONG vs HONG GILDONG",
              "Ask the exchange to correct the stored name to match the ID exactly"
            ],
            [
              "Middle name missing",
              "ID: Kim Jumin David; account: Kim Jumin",
              "Update the account name to the full ID name"
            ],
            [
              "Romanisation differs",
              "Kim Ju-min vs Kim Jumin",
              "Match the spelling on the passport/ID exactly"
            ],
            [
              "Bank name differs from exchange name",
              "Bank: Kim Jumin; exchange: Kim Ju-min",
              "Fix one side; in Korea the bank real-name record is strict"
            ],
            [
              "Legal name change",
              "Marriage or court change",
              "Submit the certificate and new ID in a name-change request"
            ]
          ]
        }
      },
      {
        "h": "How to request a name change or correction",
        "p": [
          "Open a ticket from inside the exchange account, explain the mismatch, and attach a current government ID showing the correct name and, for a name change, the supporting document (marriage certificate, court order, deed poll, updated resident card). Ask specifically for the account name to be corrected to the exact spelling on the ID. Support may ask for a live selfie holding the document to confirm the change.",
          "While the request is pending, do not try to create a second account in the other name — duplicate accounts under the same person normally get merged or banned. For a Korean exchange, the bank's real-name account record also has to match the corrected name; the exchange can guide you on whether the bank side needs a separate update."
        ],
        "code": {
          "lines": [
            "# what to send in a name-change request:",
            "#   - current government ID (passport, national ID, driving licence)",
            "#   - supporting document for the change:",
            "#       marriage certificate / court order / updated ID",
            "#   - account email and user ID",
            "#   - the exact name as it should appear (copy from the ID)",
            "#   - a clear note: 'please correct my account name to match my ID'",
            "",
            "# before submitting:",
            "#   - compare surname/given name order with the ID MRZ line",
            "#   - check hyphens and spaces against the passport",
            "#   - update the bank's record separately if it differs"
          ]
        }
      },
      {
        "h": "After the mismatch is fixed",
        "p": [
          "When the account name is corrected, KYC should pass with the same ID and liveness check as before. If the account had a withdrawal restriction tied to the mismatch, it lifts after the review completes. Keep a copy of the support ticket and the approval email for your records, especially if a bank or another exchange later asks about the name.",
          "The same rule applies to bank accounts: a fiat withdrawal or KRW deposit goes only to an account whose holder name equals the exchange account name. Change the bank record or the exchange record so both match before the next deposit."
        ],
        "ul": [
          "<b>Match the ID letter for letter.</b> Copy the name from the ID's MRZ or printed line, including middle names.",
          "<b>Use support, not a new account.</b> A name-change request through official support is the only clean path.",
          "<b>Include proof of change.</b> For marriage or court changes, upload the certificate with the new ID.",
          "<b>Make the bank match.</b> KRW and fiat transfers need the same name on the bank account."
        ],
        "warn": "Do not create a second exchange account with a different spelling of your name to get around a mismatch. Duplicate identity accounts are routinely frozen, and the funds in the new account can be lost in the review."
      }
    ],
    "faq": [
      {
        "q": "Why does my exchange say my name does not match my ID?",
        "a": "The automated match compares the ID's printed name with the name stored on the account, letter for letter. Differences in surname order, middle names, Romanisation, hyphens or spacing cause a mismatch even for the same person."
      },
      {
        "q": "How do I change the name on my exchange account?",
        "a": "Open a ticket with the exchange's official support and attach a current government ID showing the correct name, plus a marriage certificate or court order if the name changed legally. Support reviews and corrects the account name."
      },
      {
        "q": "Will a name mismatch freeze my funds?",
        "a": "It can limit withdrawals or block KYC until resolved. The funds normally remain in the account; the restriction lifts once the name-change request and identity check are completed."
      },
      {
        "q": "Why does my Korean bank account name have to match the exchange account?",
        "a": "Korean real-name rules require the exchange account holder and the bank account holder to be the same person with matching names. A mismatch blocks KRW deposits and withdrawals."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-one-account-per-bank-realname.html",
        "t": "Korean real-name bank account rule",
        "d": "Why the exchange account and bank account names must be identical."
      },
      {
        "h": "/qa/crypto-cex-binance-kyc-reverification-required.html",
        "t": "Exchange re-verification request",
        "d": "Why the exchange asks for the identity check again."
      },
      {
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "Proof of address verification",
        "d": "The matching address document check that follows the name check."
      }
    ]
  },
  {
    "slug": "crypto-cex-travel-rule-destination-exchange-name",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Travel Rule",
    "question": "Why does my exchange ask for the name of the exchange I'm sending to?",
    "shortQ": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer: when you withdraw to another exchange the form asks which venue and whose wallet the crypto is going to, and in Korea transfers to unlisted or uncooperative venues can be blocked — the receiving venue must also be one that shares Travel Rule data",
    "title": "Why Exchanges Ask for the Destination Exchange (Travel Rule) | AutoCat",
    "desc": "Under the Travel Rule, exchanges must pass sender and recipient information with crypto transfers. Withdrawals ask for the destination venue, and some destinations are blocked.",
    "keywords": "travel rule crypto exchange, why does exchange ask destination exchange, upbit travel rule, binance travel rule, crypto transfer beneficiary name, travel rule unhosted wallet",
    "lede": "A crypto withdrawal is no longer just an address in recent regulation. FATF Recommendation 16 — the Travel Rule — asks virtual-asset service providers to send the originator's and beneficiary's identity with qualifying transfers, the way a bank wire carries a sender and receiver. In practice, your exchange asks who is receiving the coins, their venue, and their name, and checks that the destination is a provider it can exchange that data with.",
    "short": [
      {
        "b": "The form asks who receives the coins.",
        "t": "For transfers to another exchange the withdrawal page asks for the venue name, the beneficiary's name and sometimes the destination account ID; an unhosted wallet needs an ownership claim or proof."
      },
      {
        "b": "Not every destination is allowed.",
        "t": "Regulators such as Korea's FIU require the destination to be a verified provider that can exchange Travel Rule data; venues that cannot or do not cooperate appear on a blocked list."
      },
      {
        "b": "The information must be true and match.",
        "t": "Beneficiary details that do not match the receiving account, or a misrepresented destination, can cause the deposit to be held or returned at the receiving end."
      }
    ],
    "blocks": [
      {
        "h": "What the Travel Rule changes on the withdrawal form",
        "p": [
          "A traditional crypto withdrawal was one field: the address. A Travel Rule form adds the destination's category (another exchange, a personal wallet), the venue name from a list, the recipient's name, and sometimes the recipient's exchange account identifier or a memo. The exchange itself attaches your own verified name as the originator. For some chains a special memo or tag carries the information and the receiving venue uses it to match.",
          "The rule applies above a threshold in most implementations (for instance Korea's roughly KRW 1 million per transfer) and can apply to all transfers for some venues. Below the threshold the form is simpler, but a large transfer is where the questions appear."
        ],
        "table": {
          "head": [
            "Destination",
            "What the form asks",
            "What can go wrong"
          ],
          "rows": [
            [
              "Another exchange in the same jurisdiction",
              "Venue name, recipient name, account ID",
              "Name or ID does not match the receiver"
            ],
            [
              "Overseas exchange not on the verified list",
              "Usually blocked",
              "The venue cannot exchange Travel Rule data with it"
            ],
            [
              "Personal (unhosted) wallet",
              "Ownership info or proof",
              "No proof provided; transfer may be refused"
            ],
            [
              "Same exchange, another user",
              "Recipient UID/email",
              "Internal transfer, no chain transaction"
            ],
            [
              "Below-the-threshold small transfer",
              "Address only in some venues",
              "Receiving venue may still hold for info"
            ]
          ]
        }
      },
      {
        "h": "Sending to another exchange without a hold",
        "p": [
          "Check the receiving exchange's deposit page first: it may state whether it accepts deposits from another VASP, which information it needs in the memo, and whether the sender venue is on its accepted list. On the sending side, choose 'exchange' as the destination type, pick the exact venue name, and type the beneficiary name exactly as it appears on the receiving exchange account.",
          "If the receiving exchange is not on the sending venue's list, the withdrawal will be blocked with a Travel Rule message. Alternatives are an on-chain wallet you control or another supported venue; there is no form field or support message that bypasses the list."
        ],
        "code": {
          "lines": [
            "# before withdrawing to another exchange:",
            "#   1) check the receiving exchange's deposit notice:",
            "#        - does it accept VASP deposits? which networks?",
            "#        - does it require a travel-rule memo/tag?",
            "#   2) on the sender: destination type = exchange",
            "#   3) choose the exact venue name from the list",
            "#   4) enter the beneficiary name = receiver's verified name",
            "#   5) copy address (+ memo if the receiver shows one)",
            "#   6) send a small test first if the route is new",
            "",
            "# to a personal wallet:",
            "#   destination type = personal / unhosted wallet",
            "#   may need ownership proof or a signed message"
          ]
        }
      },
      {
        "h": "If a Travel Rule deposit is held or returned",
        "p": [
          "A deposit held for Travel Rule reasons is usually waiting for the receiving venue to match the beneficiary information; a mismatch of names or missing memo is the usual cause. Contact the receiving exchange's support with the tx hash and the details entered on the sender side. A returned transfer goes back to the sending exchange, sometimes after days and with a fee, and it may land in a different deposit flow than a normal refund.",
          "For personal wallets, keep evidence that you control the address — a signed message from the wallet, a screenshot of the address in the wallet app — in case a venue asks for it. Do not pretend a personal wallet is an exchange or vice versa; the receiving venue checks the address against known clusters."
        ],
        "ul": [
          "<b>Check the receiver's rules first.</b> Its deposit notice says whether VASP deposits and memos are accepted.",
          "<b>Use the exact verified name.</b> The beneficiary name must match the receiving account holder.",
          "<b>Respect the list.</b> Venues not on the sender's verified list cannot be used for a Travel Rule transfer.",
          "<b>Keep wallet proof.</b> A signed message or wallet screenshot answers an unhosted-wallet ownership request."
        ],
        "warn": "A message offering to 'verify your wallet for the Travel Rule' through a website or a Telegram bot is a scam. The Travel Rule check happens inside the exchange's own withdrawal form; no external site needs your seed phrase or a connection to your wallet."
      }
    ],
    "faq": [
      {
        "q": "Why does my exchange ask which exchange I am sending to?",
        "a": "The Travel Rule requires virtual-asset providers to exchange originator and beneficiary information with qualifying transfers. The withdrawal form collects the destination venue and recipient name so the receiving provider can match the deposit."
      },
      {
        "q": "Why is my withdrawal to an overseas exchange blocked by the Travel Rule?",
        "a": "Many jurisdictions only allow transfers to providers that can exchange Travel Rule data and are on the regulator's or exchange's verified list. Venues that cannot share that information are blocked for qualifying transfers."
      },
      {
        "q": "What information do I need for a personal wallet withdrawal?",
        "a": "The form may ask you to declare that you own the wallet and sometimes to prove control, for example with a signed message or a screenshot of the address in your wallet app."
      },
      {
        "q": "What happens if the beneficiary name does not match the receiving account?",
        "a": "The receiving exchange may hold the deposit as unmatched until the sender provides the Travel Rule details, or return it to the sending venue after a review that can take days and carry a fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Upbit Travel Rule deposit blocked",
        "d": "When Upbit refuses a deposit because the sender venue is not verified."
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Korbit Travel Rule wallet whitelist",
        "d": "Why another Korean exchange requires the external wallet to be registered first."
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Bithumb Travel Rule MetaMask verify",
        "d": "How an unhosted wallet ownership check works at one venue."
      }
    ]
  },
  {
    "slug": "crypto-cex-hard-fork-withdrawal-suspension",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Network Upgrades",
    "question": "Why does the exchange suspend deposits and withdrawals around a hard fork?",
    "shortQ": "Around a scheduled chain upgrade or hard fork, exchanges pause deposits and withdrawals on that network: a fork can create a new chain, change the transaction format or replay old transactions, so the venue snapshots balances, stops transfers before the fork block and resumes once the network is stable; new forked tokens follow its announcement.",
    "title": "Exchange Pauses Withdrawals for a Hard Fork: Why | AutoCat",
    "desc": "Exchanges pause a coin's deposits and withdrawals around a hard fork or network upgrade to avoid replay and chain-split losses. Transfers resume once the chain is stable.",
    "keywords": "hard fork exchange suspension, network upgrade deposit suspended, crypto fork withdrawal paused, exchange fork snapshot, hard fork coins, upcoming network upgrade exchange",
    "lede": "A hard fork is a change to a blockchain's rules that every node must adopt by a certain block height. If some nodes keep the old rules, the chain can split and the same private keys can hold coins on both chains; transactions from one side can even be replayed on the other. Exchanges handle this by stopping deposits and withdrawals around the upgrade block and reopening after the network is stable.",
    "short": [
      {
        "b": "The pause protects against split and replay.",
        "t": "During a fork or upgrade the chain's rules can change at a block height; pausing transfers avoids crediting or sending coins on the wrong chain or a replayed transaction."
      },
      {
        "b": "A snapshot decides forked tokens.",
        "t": "If the fork creates a new token, exchanges record balances at a snapshot block and announce whether the new asset is credited, tradable or ignored."
      },
      {
        "b": "Transfers resume after stability.",
        "t": "The venue reopens deposits and withdrawals only after the upgraded chain has produced stable blocks and its nodes are synced; the exact times are in the announcement."
      }
    ],
    "blocks": [
      {
        "h": "What happens at the fork block",
        "p": [
          "An upgrade notice usually gives the block height and an estimated time. Exchanges suspend deposits and withdrawals for the coin a little before that block, keep trading (sometimes in a reduce-only mode for futures), and take a balance snapshot. If the fork produces a new chain with a new token, the exchange decides after the fork how to support it — some credit the forked token pro-rata at the snapshot, some ignore it, and some convert it.",
          "During the suspension, coins sent to the exchange are on the chain but not credited until the venue reopens. Coins you hold in a self-custody wallet are unaffected by the exchange pause; the fork happens regardless of any single venue."
        ],
        "table": {
          "head": [
            "Stage",
            "Exchange behaviour",
            "What you should do"
          ],
          "rows": [
            [
              "Before the fork",
              "Announcement: suspension time, block height, snapshot plan",
              "Read the notice; move coins only if you plan to"
            ],
            [
              "Suspension window",
              "Deposits and withdrawals paused for the coin",
              "Do not send to the exchange during this window"
            ],
            [
              "Fork block / snapshot",
              "Balances recorded as the fork occurs",
              "No action; the snapshot is automatic"
            ],
            [
              "After the fork",
              "Venue resumes after stability; announces forked token support",
              "Check the announcement for claim or credit details"
            ],
            [
              "Replayed or wrong-chain transfer",
              "Not credited until the venue identifies the chain",
              "Support ticket with the tx hash and chain id"
            ]
          ]
        }
      },
      {
        "h": "Deciding what to do with your coins",
        "p": [
          "If you keep the coin on the exchange, the venue handles the fork mechanics and any forked token according to its announcement — convenient, but the forked token is not guaranteed. If you want to hold the forked asset directly, withdraw to a self-custody wallet before the suspension time and make sure you control the private key at the snapshot block. Leave enough time for the withdrawal to confirm; the stop happens before the fork.",
          "If you are trading, note that futures on the coin can be moved to reduce-only or have margin parameters changed around the fork, and the funding rate can spike. Close or reduce leveraged positions if you do not want the upgrade's volatility."
        ],
        "code": {
          "lines": [
            "# timelines in a fork announcement (example fields):",
            "#   - network upgrade / hard fork block height",
            "#   - deposit & withdrawal suspension start",
            "#   - snapshot time (if a forked token is planned)",
            "#   - reopening time (after network stability)",
            "#   - forked token policy: credit / ignore / convert",
            "",
            "# if you want the forked token:",
            "#   - withdraw to a wallet you control before suspension",
            "#   - ensure the wallet supports both chains",
            "#   - do not transact across the fork window",
            "",
            "# if you keep coins on the exchange:",
            "#   - nothing to do; follow the post-fork announcement"
          ]
        }
      },
      {
        "h": "After the network reopens",
        "p": [
          "Watch the exchange's announcement channel for the reopening notice; deposits and withdrawals come back for the coin, sometimes with a note about which chain is supported. Coins sent during the pause are credited after the backlog is processed, as with wallet maintenance. If a forked token is credited, it appears in the account or a claim page depending on the venue.",
          "A transaction from before the fork that was not confirmed at the snapshot may or may not be valid on the new chain; that is why the suspension starts early. Do not try to send 'one last' transfer just before the block height."
        ],
        "ul": [
          "<b>Read the suspension time.</b> It is before the fork block, not at it.",
          "<b>Withdraw early if you want the fork.</b> Self-custody is the only way to guarantee control of a forked asset.",
          "<b>Do not send during the pause.</b> The transfer is not credited until the venue reopens.",
          "<b>Check the forked-token policy.</b> Credit, ignore or convert is announced by the exchange after the fork."
        ],
        "warn": "Fork announcements attract scams. A message offering to 'claim your forked tokens' by connecting your wallet to a site or entering a seed phrase is a drainer; the exchange credits or lets you claim only from inside your logged-in account."
      }
    ],
    "faq": [
      {
        "q": "Why does the exchange suspend deposits and withdrawals for a hard fork?",
        "a": "A hard fork or network upgrade can change the chain's rules at a block height and may create a split or replay risk. Pausing transfers protects customer balances while the venue snapshots and upgrades its nodes."
      },
      {
        "q": "Will I get the new forked token if my coins are on the exchange?",
        "a": "That depends on the exchange's post-fork announcement. Some venues credit the forked token pro-rata at the snapshot, some ignore it and some convert it. If you want direct control, withdraw to a self-custody wallet before the suspension."
      },
      {
        "q": "Can I still trade during a hard fork suspension?",
        "a": "Spot trading usually continues but deposits and withdrawals are paused; futures may move to reduce-only or change margin parameters. Check the announcement for the specific coin."
      },
      {
        "q": "I sent coins during the fork pause — are they lost?",
        "a": "Not normally. The transfer is on-chain at the exchange's deposit address and is credited after the venue reopens and processes the backlog. Open a ticket with the tx hash if it is still missing a day after reopening."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "Deposits suspended for wallet maintenance",
        "d": "What happens to transfers sent while a network is paused on the exchange side."
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Deposit pending after confirmation",
        "d": "Why a deposit can wait for higher confirmation thresholds or checks."
      },
      {
        "h": "/qa/crypto-cex-delist-withdrawal-deadline.html",
        "t": "Delisting withdrawal deadline",
        "d": "The other dated exchange event where withdrawals stop."
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-fee-less-arrived",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Deposits",
    "question": "Why did my crypto deposit arrive short of the amount I sent?",
    "shortQ": "A deposit credits less than the sender typed when the sender's withdrawal fee came out of the amount, when the token charges a transfer fee on-chain (Token-2022 transfer fee or fee-on-transfer contracts), or when the exchange deducts a deposit fee — compare the sender's withdrawal detail, the explorer transfer amount and the token's fee rules.",
    "title": "Crypto Deposit Arrived Short: Why Less Than Sent? | AutoCat",
    "desc": "A deposit arrives short when the sender's withdrawal fee is deducted, a token charges an on-chain transfer fee, or the exchange has a deposit fee. Compare sender detail and explorer amount.",
    "keywords": "deposit arrived less than sent, crypto deposit short, exchange deposit fee deducted, token transfer fee deposit, why did my deposit arrive less, solana token-2022 transfer fee, fee on transfer token",
    "lede": "When an exchange credits 99 instead of 100, nothing necessarily went wrong. The amount that leaves a sender is often larger than the amount that arrives: an exchange withdrawal deducts its flat fee from the amount, some tokens take a fee on every transfer by design, and a few venues charge a deposit fee. Comparing three numbers — what the sender requested, what the blockchain shows moved, and what the recipient credited — tells you where the difference went.",
    "short": [
      {
        "b": "The sender's withdrawal fee is deducted first.",
        "t": "On many exchanges the withdrawal amount you type includes the fee, so the on-chain transfer is the amount minus the fee; the sender's history shows both."
      },
      {
        "b": "Some tokens charge a transfer fee.",
        "t": "Token-2022 transfer fee, fee-on-transfer ERC-20 tokens and reflection tokens deduct a percentage on every transfer, so the recipient receives less than the explorer's transfer figure."
      },
      {
        "b": "The venue may charge a deposit fee.",
        "t": "Most deposits are free, but some exchanges deduct a fee for certain coins or networks — it is listed on the deposit page next to the coin."
      }
    ],
    "blocks": [
      {
        "h": "Three amounts to compare",
        "p": [
          "Look at the sender's withdrawal record: it shows the amount requested, the withdrawal fee and the amount that was actually sent on-chain. Then look at the explorer: the transfer amount for the transaction is what the sender's wallet sent. Finally, the recipient's deposit history shows the amount credited. If sender requested 100 and the explorer shows 99.5, the sender took a 0.5 fee; if the explorer shows 100 but the recipient credited 98, the token's transfer fee or the recipient's deposit fee explains the gap.",
          "Token-2022 on Solana can carry a transfer fee extension that withholds a percentage of each transfer and withholds it for withdrawal by the mint authority; fee-on-transfer ERC-20 tokens work the same way on Ethereum-style chains. Those fees are set by the token's creator, not by the exchange, and can change if the authority updates them."
        ],
        "table": {
          "head": [
            "Where the gap happens",
            "What the explorer shows",
            "What to check"
          ],
          "rows": [
            [
              "Sender withdrawal fee",
              "Transfer equals amount minus fee",
              "Sender's withdrawal detail: amount, fee, network"
            ],
            [
              "Token-2022 transfer fee",
              "Transfer full, recipient credited less",
              "Token mint's transfer fee setting on an explorer"
            ],
            [
              "Fee-on-transfer ERC-20",
              "Transfer shows full or reduced balance",
              "Token's contract fee rule and balance received"
            ],
            [
              "Exchange deposit fee",
              "Transfer full, deposit history shows fee line",
              "Deposit page or history: deposit fee line"
            ],
            [
              "Wrong decimals or contract",
              "A different asset credited",
              "Token contract address and decimals of the credited asset"
            ]
          ]
        }
      },
      {
        "h": "Finding the exact cause on one transaction",
        "p": [
          "Open the transaction on the block explorer and read the token transfer entries rather than just the transaction value. On Solana for a Token-2022 mint, look at the transfer fee configuration on the mint account; on EVM chains, decode the Transfer event amounts from the token contract for sender and recipient addresses. Then read the exchange deposit history: its credited figure and any fee line.",
          "If the sender was another exchange, its withdrawal history is the first place to check — most 'short' deposits are that exchange deducting its withdrawal fee before sending. If you typed a full amount and did not leave room for the fee, some venues subtract the fee from the amount sent."
        ],
        "code": {
          "lines": [
            "# check these three numbers for one deposit:",
            "#   1) sender withdrawal history:",
            "#        amount requested / withdrawal fee / sent on-chain",
            "#   2) block explorer for the tx:",
            "#        token transfer amount from sender to exchange address",
            "#        (for Token-2022, check the mint's transfer fee config)",
            "#   3) exchange deposit history:",
            "#        credited amount / deposit fee line / asset & network",
            "",
            "# arithmetic:",
            "#   credited = sent_onchain",
            "#            - token_transfer_fee (if the token has one)",
            "#            - exchange_deposit_fee (if any)"
          ]
        }
      },
      {
        "h": "When the gap looks wrong",
        "p": [
          "A gap that matches the sender's fee, a known token fee or a listed deposit fee is normal and nothing needs to be fixed. A gap with no explanation — full transfer on the explorer, no fee line, same token contract — is a reason to open a ticket with the tx hash, the token contract and a screenshot of the deposit history.",
          "Before buying a fee-on-transfer token or depositing a Token-2022 asset, check its fee setting: a 5% transfer fee means every deposit into an exchange arrives 5% lighter, and some exchanges reject such tokens or credit only the net amount."
        ],
        "ul": [
          "<b>Start with the sender's history.</b> Most short deposits are the sender's withdrawal fee.",
          "<b>Read the token's fee rule.</b> Token-2022 and fee-on-transfer tokens deduct a percentage by design.",
          "<b>Read the deposit history.</b> A listed deposit fee line explains the rest.",
          "<b>Ticket only an unexplained gap.</b> Include tx hash, contract address and deposit screenshot."
        ],
        "warn": "A token whose transfer fee can be changed by its creator can take a much larger cut later. If a deposit arrives far shorter than the token's published fee, do not send more before checking whether the fee configuration changed."
      }
    ],
    "faq": [
      {
        "q": "Why is my crypto deposit less than what I sent?",
        "a": "Usually the sender's withdrawal fee was deducted from the amount, the token charges an on-chain transfer fee such as Token-2022's transfer fee extension, or the exchange has a deposit fee for that coin. Compare the sender record, explorer transfer and exchange credit."
      },
      {
        "q": "Do exchanges charge a fee on deposits?",
        "a": "Most deposits are free to the customer, but some venues list a deposit fee for certain coins or networks. It appears on the deposit page and in the deposit history as a separate line."
      },
      {
        "q": "What is a Token-2022 transfer fee?",
        "a": "An optional extension on a Solana Token-2022 mint that deducts a percentage from each transfer and holds it for the mint authority to collect. A deposit of such a token arrives net of that fee."
      },
      {
        "q": "The deposit history shows no fee and the explorer shows the full amount — what now?",
        "a": "Open a support ticket with the tx hash, the token contract address and a screenshot of the deposit history. The venue can check the internal credit against the on-chain transfer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-withdrawal-fee-vs-network-fee.html",
        "t": "Withdrawal fee vs network fee",
        "d": "How the exchange's flat withdrawal fee reduces the on-chain amount."
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "Token-2022 transfer fee on Solana",
        "d": "How the Solana token extension takes a cut on every transfer."
      },
      {
        "h": "/qa/crypto-exchange-minimum-deposit-not-credited.html",
        "t": "Exchange minimum deposit not credited",
        "d": "When a deposit is below the venue's smallest accepted amount."
      }
    ]
  },
  {
    "slug": "crypto-cex-internal-transfer-vs-onchain",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Transfers",
    "question": "What is an exchange internal transfer, and why is there no transaction hash?",
    "shortQ": "An internal transfer moves funds between two accounts inside the same exchange — your own sub-accounts or another user on the same venue — by editing the exchange's ledger: it is instant, free, has no blockchain transaction or tx hash, and cannot be reversed if sent to the wrong recipient, so only a withdrawal to an external address produces an on-chain transaction",
    "title": "Exchange Internal Transfer vs On-Chain Withdrawal: Why | AutoCat",
    "desc": "An internal transfer between accounts on the same exchange is an instant, free ledger move with no tx hash. Only a withdrawal to an external address goes on-chain.",
    "keywords": "exchange internal transfer, why no tx hash exchange, internal transfer vs withdrawal, binance internal transfer, exchange transfer to another user, internal transfer crypto meaning",
    "lede": "If you send funds to another user of the same exchange, or move them between your own sub-accounts, the exchange does not touch the blockchain. It debits one ledger entry and credits another, with a reference number instead of a transaction hash. That is why an internal transfer is free and instant — and why its 'not on the explorer' can look alarming if you are expecting a tx hash.",
    "short": [
      {
        "b": "No chain, no hash.",
        "t": "An internal transfer is recorded only in the exchange's database with an internal transfer ID; there is no on-chain transaction, so an explorer search will never find it."
      },
      {
        "b": "Instant and free, but final.",
        "t": "Internal transfers do not pay a network fee and complete immediately; they are not reversible by the sender and rely on the recipient ID being correct."
      },
      {
        "b": "External withdrawal is different.",
        "t": "Sending to a wallet outside the exchange is a withdrawal: it has a network fee, a tx hash and confirmations, and the receiving address must match the chosen network."
      }
    ],
    "blocks": [
      {
        "h": "Where an internal transfer applies",
        "p": [
          "Large exchanges offer internal transfers in several forms: a transfer to another user by email, phone number, UID or account ID; a transfer between your own spot, funding, futures or sub-accounts; and transfers within a sub-account group. The recipient must already have an account on the same venue and the same network asset. On the API, the internal transfer endpoints are separate from the withdrawal endpoints and return an internal transfer ID.",
          "If the other person is on a different exchange, an internal transfer cannot reach them; that is an on-chain withdrawal to their deposit address. When someone tells you 'send it internally to my account on your exchange', check that the venue really has that person as a user before you type their ID."
        ],
        "table": {
          "head": [
            "Transfer type",
            "Fees",
            "Recorded where",
            "Reversible?"
          ],
          "rows": [
            [
              "Internal transfer to another user",
              "Free",
              "Exchange ledger, internal ID",
              "No; recipient controls funds"
            ],
            [
              "Between own wallets (spot/funding/futures)",
              "Free",
              "Exchange ledger",
              "Depends on venue, usually instant"
            ],
            [
              "On-chain withdrawal to a wallet",
              "Network/withdrawal fee",
              "Blockchain with tx hash",
              "No"
            ],
            [
              "On-chain withdrawal to another exchange",
              "Network/withdrawal fee",
              "Blockchain + Travel Rule info",
              "No"
            ],
            [
              "Deposit to the exchange",
              "Usually free",
              "Blockchain + exchange credit",
              "No"
            ]
          ]
        }
      },
      {
        "h": "Sending an internal transfer safely",
        "p": [
          "Open the Transfer or Send screen and select the internal transfer option, then enter the recipient's exact UID, email or phone number shown on their exchange account. Some venues show the recipient's masked name so you can confirm before sending; check it. The transfer is immediate: once confirmed the funds are in the other account and the exchange will not reverse them for you.",
          "For a transaction with a stranger — buying or selling crypto privately, for example — the irreversible nature of an internal transfer is exactly what a scammer wants. Use the exchange's P2P escrow or an on-chain escrow service instead of sending directly to an ID or email someone gave you in chat."
        ],
        "code": {
          "lines": [
            "# before an internal transfer:",
            "#   1) confirm the recipient is on the same exchange",
            "#   2) get their UID / email / phone from the account itself,",
            "#      not from a chat screenshot",
            "#   3) on the confirmation screen check the masked recipient name",
            "#   4) confirm the asset and amount",
            "",
            "# what you will get back:",
            "#   - an internal transfer ID (not a blockchain tx hash)",
            "#   - an instant status in the transfer history",
            "",
            "# an external withdrawal is different:",
            "#   - choose the network, pay the withdrawal fee",
            "#   - track it by the on-chain tx hash"
          ]
        }
      },
      {
        "h": "Why 'it's not on the explorer' is normal",
        "p": [
          "If a friend or counterparty says they sent an internal transfer and you are looking for a tx hash, there is none to find; the proof is the transfer history line inside the exchange, with the internal transfer ID and the sender/recipient identifiers. If the funds are not in your account, the exchange's transfer history can show whether the ID was wrong or whether the transfer went to another user who shares a similar identifier.",
          "Internal transfers are also why some deposits between accounts never show on a ledger you can browse: the coins never left the venue's custody and no blockchain transaction occurred."
        ],
        "ul": [
          "<b>Check the venue first.</b> Internal transfer only works between accounts on the same exchange.",
          "<b>Confirm the recipient.</b> Read the masked name on the confirmation screen; a UID typo sends funds to a stranger.",
          "<b>No hash is normal.</b> The internal transfer ID in the exchange history is the record.",
          "<b>Do not send to strangers directly.</b> Use P2P escrow; an internal transfer cannot be reversed."
        ],
        "warn": "If someone you met in a chat gives you an exchange UID and asks for an internal transfer of crypto or money, do not send it. There is no escrow and no reversal; internal transfers to a stranger are a common way the money disappears."
      }
    ],
    "faq": [
      {
        "q": "Why does my exchange transfer have no transaction hash?",
        "a": "An internal transfer only moves value between accounts inside the same exchange's ledger, so no blockchain transaction occurs and there is no tx hash. The transfer history shows an internal transfer ID instead."
      },
      {
        "q": "Are exchange internal transfers free?",
        "a": "Yes. Because the funds never leave the venue's custody there is no network fee. Only an on-chain withdrawal to an external address charges a network or withdrawal fee."
      },
      {
        "q": "Can I cancel an internal transfer to another user?",
        "a": "Normally no. The recipient's account is credited immediately and the exchange does not reverse internal transfers; contact the exchange's support only if the identifier was technically wrong."
      },
      {
        "q": "How do I send crypto to someone on a different exchange?",
        "a": "Use the recipient's deposit address on their exchange for the matching network; this is an on-chain withdrawal with a withdrawal fee, a tx hash and the destination exchange's confirmation requirements."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-okx-funding-vs-trading-account-transfer.html",
        "t": "OKX funding vs trading transfer",
        "d": "The free internal transfer between two wallets inside one exchange account."
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Deposit pending after on-chain confirmation",
        "d": "What to expect instead when a transfer does go on-chain."
      },
      {
        "h": "/qa/crypto-binance-p2p-appeal-frozen-order.html",
        "t": "Binance P2P order appeal",
        "d": "The escrow route to use instead of sending funds directly to a stranger."
      }
    ]
  },
  {
    "slug": "crypto-cex-tax-form-w8ben-crs",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Tax Forms",
    "question": "Why is the exchange asking me to fill in a W-8BEN or CRS tax form?",
    "shortQ": "Exchanges collect tax self-certifications by law: a W-8BEN (W-9 for US persons) tells a US-facing venue you are a foreign person and claims any treaty rate, and a CRS self-certification tells it which country should receive your account data — ignoring the form can restrict the account or trigger backup withholding.",
    "title": "Exchange W-8BEN or CRS Tax Form Request: Why | AutoCat",
    "desc": "A W-8BEN certifies non-US status to a US exchange; a CRS form tells the venue which country receives account data. Ignoring the form can restrict the account.",
    "keywords": "exchange w-8ben form, crs tax form crypto exchange, w-8ben crypto, w-9 exchange tax form, exchange asking tax information, common reporting standard crypto exchange",
    "lede": "A tax form request from an exchange is not a scam and not a way to siphon your identity: it comes from laws the exchange has to follow. A US-facing venue needs a W-8BEN from foreign customers (or a W-9 from US persons) so it knows how to report and withhold. Venues in Europe, Asia and elsewhere collect a CRS self-certification so they know which tax authority to report an account to. The forms live inside the account's tax or compliance section.",
    "short": [
      {
        "b": "W-8BEN is for non-US persons at US venues.",
        "t": "It certifies foreign status, reduces backup withholding and claims treaty benefits where available; a US person signs a W-9 instead."
      },
      {
        "b": "CRS tells the venue where you are tax resident.",
        "t": "Under the Common Reporting Standard, exchanges in participating countries collect your tax residence and TIN so they can report account information to that jurisdiction."
      },
      {
        "b": "Ignoring it has consequences.",
        "t": "An incomplete certification can lead to withdrawal or account restrictions and, on US-source income, backup withholding at the statutory rate; the form is not a tax payment."
      }
    ],
    "blocks": [
      {
        "h": "Which form an exchange is asking for and why",
        "p": [
          "W-8BEN, W-8BEN-E and W-9 are US Internal Revenue Service forms. A non-US individual gives a W-8BEN to a US withholding agent — for example a US-registered exchange or a US issuer of a token or security — to certify that they are not a US person and claim any treaty benefit. A US person gives a W-9. The form is valid for a few calendar years and is then requested again; a change of country or treaty claim triggers a new one.",
          "CRS is the Common Reporting Standard, the rest of the world's answer to FATCA. Venues in CRS-participating jurisdictions collect a self-certification with your tax residences and taxpayer identification numbers and report the account data annually to their local tax authority, which passes it to the partner country. Korea's exchanges also report customer data to the National Tax Service under domestic rules."
        ],
        "table": {
          "head": [
            "Form",
            "Who signs it",
            "Why the venue asks"
          ],
          "rows": [
            [
              "W-8BEN",
              "Non-US individual at a US-facing venue",
              "Certify foreign status; treaty rate; limit backup withholding"
            ],
            [
              "W-9",
              "US person",
              "Provide a US TIN for reporting"
            ],
            [
              "CRS self-certification",
              "Account holder in a CRS country",
              "Identify tax residence(s) and TIN for automatic exchange of information"
            ],
            [
              "Korea NTS reporting consent",
              "Customers of Korean exchanges",
              "Domestic tax reporting of account data"
            ],
            [
              "Re-certification",
              "Any account holder after a set period or a change",
              "Forms expire or the details changed"
            ]
          ]
        }
      },
      {
        "h": "Filling the form without a mistake",
        "p": [
          "Use your legal name and your tax residence as it actually is — the place you live and pay tax, not a mailing address. Give the TIN for that country (in Korea, the resident registration number or tax ID). Do not claim a treaty country you are not resident in: an incorrect treaty claim can be corrected later but invites a review and penalties. Sign electronically inside the exchange's form; a W-8BEN requires a real signature, not a typed name only.",
          "If the exchange is asking for the form before a withdrawal or a specific product, the notice says which part of the account is limited. The form itself is a declaration, not a payment: nothing is deducted just for completing it."
        ],
        "code": {
          "lines": [
            "# what the form is asking:",
            "#   W-8BEN (non-US individual):",
            "#     - legal name, country of citizenship, permanent residence",
            "#     - mailing address and foreign tax ID",
            "#     - treaty claim only if you are actually resident there",
            "#     - signature (electronic signature inside the form)",
            "",
            "#   CRS self-certification:",
            "#     - country(ies) of tax residence",
            "#     - TIN for each country",
            "#     - date of birth, place of birth where asked",
            "",
            "# where to find it:",
            "#   Account -> Tax / Compliance / Documents (inside the app)",
            "#   never from an email link or a chat message"
          ]
        }
      },
      {
        "h": "If your tax situation changes",
        "p": [
          "Moved to another country, changed citizenship or started paying tax somewhere new? The form has to follow. Most venues let you update the tax residence in the same account section and ask for a new self-certification; a stale country can mean the wrong authority gets your data. A US person who previously signed a W-8BEN should complete a W-9 once they become a US taxpayer.",
          "Keep a copy of what you submitted. Your accountant will want the tax residency date and TIN you declared, and the exchange's annual statements are the other half of the return."
        ],
        "ul": [
          "<b>Use your legal, current details.</b> Tax residence is where you pay tax, not a PO box.",
          "<b>Do not fake a treaty claim.</b> A wrong country on a W-8BEN leads to review and penalties.",
          "<b>Update after a move.</b> A change of tax residence needs a new self-certification.",
          "<b>Only inside the account.</b> The form never asks for your seed phrase or a fee."
        ],
        "warn": "A tax form request by email with an attachment or link is a phishing attempt unless the same form is also in the account's compliance section. Open the exchange app or type the site address yourself and check there."
      }
    ],
    "faq": [
      {
        "q": "Why is my crypto exchange asking for a W-8BEN?",
        "a": "A US-facing venue is a withholding agent and needs non-US customers to certify foreign status on a W-8BEN, which also limits backup withholding and claims any treaty benefit. US persons sign a W-9 instead."
      },
      {
        "q": "What is the CRS tax form from an exchange?",
        "a": "CRS is the Common Reporting Standard: participating countries exchange account information automatically. The self-certification tells the venue your tax residence and TIN so it knows which tax authority to report to."
      },
      {
        "q": "What happens if I do not complete the tax form?",
        "a": "The exchange may restrict withdrawals or certain products, and US-source income can be subject to backup withholding at the statutory rate. Completing the form is free and is a declaration, not a tax payment."
      },
      {
        "q": "My tax residence changed — do I need to update the exchange?",
        "a": "Yes. A change of tax residence or citizenship means a new self-certification so the correct country receives the account reporting. Update it in the account's tax or compliance section."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-crypto-tax-fifo-cost-basis-error.html",
        "t": "Crypto tax FIFO cost basis",
        "d": "How exchange statements feed the gains calculation at year end."
      },
      {
        "h": "/qa/crypto-koinly-api-sync-missing-tx.html",
        "t": "Tax tool API sync missing trades",
        "d": "Why a tax tool can miss transactions when it syncs an exchange."
      },
      {
        "h": "/qa/crypto-cex-source-of-funds-request.html",
        "t": "Source of funds request",
        "d": "The compliance review that often accompanies a tax form request."
      }
    ]
  },
  {
    "slug": "crypto-cex-proof-of-reserves-merkle",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Transparency",
    "question": "How do I read an exchange's proof of reserves and Merkle tree report?",
    "shortQ": "A proof-of-reserves report shows two things: the on-chain addresses the exchange controls and a snapshot of customer liabilities; many venues also publish a Merkle tree of hashed customer balances so you can check that your own balance is included in the root — the reserve ratio compares the two, but it is a point-in-time snapshot that proves assets exist, not that the exchange has no other debts",
    "title": "Exchange Proof of Reserves and Merkle Tree Explained | AutoCat",
    "desc": "A proof-of-reserves report shows an exchange's on-chain addresses and a liability snapshot, often with a Merkle tree you can verify. It is one moment in time, not full solvency.",
    "keywords": "proof of reserves exchange, merkle tree proof of reserves, exchange reserve ratio, crypto proof of liabilities, binance proof of reserves, how to read proof of reserves",
    "lede": "After several exchange failures, large venues began publishing proof-of-reserves pages: wallet addresses with balances read from the blockchain, a figure for customer liabilities, and a Merkle tree that lets a customer check their own balance is inside the published total. It is a useful transparency tool, but reading it correctly means knowing what it proves and what it leaves out.",
    "short": [
      {
        "b": "Assets come from the chain.",
        "t": "The 'reserves' half is the sum of on-chain balances at the published addresses at a snapshot time; anyone can check those addresses on a block explorer."
      },
      {
        "b": "Liabilities come from the venue's snapshot.",
        "t": "The liability half is a figure the exchange reports for customer balances at the same time, sometimes backed by a Merkle tree leaf for each user — that half is only as good as the exchange's data."
      },
      {
        "b": "A ratio is not an audit.",
        "t": "Reserves over liabilities above 100% shows assets covered the reported customer balances at that moment; it does not show off-chain debt, future liabilities or whether the snapshot was complete."
      }
    ],
    "blocks": [
      {
        "h": "What is in a proof-of-reserves page",
        "p": [
          "Most reports have three parts: a list of wallet addresses with on-chain balances per asset, a total customer balance for each asset at a snapshot timestamp, and a Merkle tree whose root is published so users can verify inclusion. Some venues add a third-party attestation letter or a live dashboard that updates the address balances in real time. The Merkle tree leaf is usually a hash of a user identifier, a balance and a random salt, so the exchange does not reveal every customer's balance.",
          "To verify your own leaf, the page gives instructions and a small tool: you enter your user ID and balance or download your leaf data and path, then the tool recomputes the hash up the tree and compares it with the published root. A match shows your balance is in the tree the venue published."
        ],
        "table": {
          "head": [
            "Part",
            "Where it comes from",
            "What it proves"
          ],
          "rows": [
            [
              "Address list and balances",
              "Public blockchain",
              "The exchange controls those assets at the snapshot"
            ],
            [
              "Customer liability total",
              "Exchange's internal snapshot",
              "What the exchange says customers hold"
            ],
            [
              "Merkle tree root",
              "Hashed customer leaves",
              "A published total users can check inclusion against"
            ],
            [
              "Reserve ratio",
              "Assets / liabilities",
              "Coverage at one moment, based on the venue's numbers"
            ],
            [
              "Audit or attestation",
              "Third party (if present)",
              "Reviewed the procedure, not a guarantee of no debts"
            ]
          ]
        }
      },
      {
        "h": "Checking your own inclusion and reading the ratio",
        "p": [
          "Find the snapshot date and time on the report — a stale snapshot from months ago says little about today. Download the user data or enter your user ID and balance where the page allows, and run the Merkle verification tool; if the computed root equals the published root, your leaf is included. Compare the asset balances on an explorer at the snapshot block where the report names one.",
          "For the ratio, look at whether the liabilities include all account types — spot, futures margin, Earn, staking, lending — and whether the assets include funds lent out or held in third-party custodians. A high ratio on BTC and USDT only can hide a shortfall in a small token, and a venue that does not publish a Merkle tree or a liability figure is only showing its wallet addresses."
        ],
        "code": {
          "lines": [
            "# reading a proof-of-reserves report:",
            "#   1) snapshot timestamp -> is it recent?",
            "#   2) asset addresses -> check on a block explorer",
            "#   3) liabilities total -> which account types are included?",
            "#   4) Merkle root -> verify your leaf with the venue's tool:",
            "#        leaf = hash(user_id, balance, salt)",
            "#        hash up the path -> compare with published root",
            "#   5) attestation letter -> what did the third party check?",
            "#   6) is there a live, updated page or only a one-time PDF?",
            "",
            "# a match proves inclusion in the published snapshot,",
            "# not that the venue has no other liabilities"
          ]
        }
      },
      {
        "h": "What it cannot tell you",
        "p": [
          "Proof of reserves is a photograph. It can be taken when wallets are full and omit a loan that comes due the next day, an off-chain liability, a gap in recorded customer balances or funds that were borrowed temporarily to inflate addresses. That is why regulators and auditors describe it as one input rather than proof of solvency: proof of liabilities is the harder half and is rarely complete.",
          "The practical use is comparative: a venue that publishes a recent Merkle proof, uses attested addresses and updates the page is showing more than one that only posts a screenshot. Treat it as one signal next to withdrawal reliability, regulatory standing and how long customer withdrawals actually take."
        ],
        "ul": [
          "<b>Check the date.</b> A snapshot is only evidence for the moment it was taken.",
          "<b>Check the addresses.</b> The asset side is verifiable on-chain; the liabilities side is self-reported.",
          "<b>Verify your leaf.</b> A Merkle proof confirms your balance is inside the published tree.",
          "<b>Do not treat it as an audit.</b> Off-chain debt and temporary borrowing are outside the picture."
        ],
        "warn": "A proof-of-reserves page can be copied or faked on a lookalike domain. Verify the address list on a block explorer you type yourself and check that the page is on the exchange's official site before relying on any figure."
      }
    ],
    "faq": [
      {
        "q": "What does an exchange's proof of reserves show?",
        "a": "It shows the on-chain addresses the exchange controls and their balances at a snapshot, the customer liabilities it reports, and often a Merkle tree of hashed customer balances that users can verify inclusion against."
      },
      {
        "q": "How do I verify my balance in a Merkle tree proof of reserves?",
        "a": "The exchange gives you leaf data or a user ID and balance and publishes a verification tool. The tool hashes your leaf and walks up the path to the published root; a match confirms your balance is in the published snapshot."
      },
      {
        "q": "Does a reserve ratio above 100% mean the exchange is safe?",
        "a": "No. It means the published assets covered the reported customer liabilities at that moment. It does not prove there are no off-chain debts, unreported liabilities or temporary borrowing, and it is not a full audit."
      },
      {
        "q": "What is the difference between proof of reserves and proof of liabilities?",
        "a": "Proof of reserves shows assets exist on-chain. Proof of liabilities shows the total the exchange owes customers, which depends on the venue's own records and is harder to verify without an audit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-exchange-halted-withdrawals.html",
        "t": "Exchange halted withdrawals",
        "d": "What to do if a venue stops withdrawals and reserves are in question."
      },
      {
        "h": "/qa/crypto-tainted-usdt-exchange-freeze.html",
        "t": "Tainted USDT exchange freeze",
        "d": "The other side of exchange risk: a deposit flagged by on-chain analysis."
      },
      {
        "h": "/qa/crypto-cex-source-of-funds-request.html",
        "t": "Exchange source of funds request",
        "d": "Why regulated venues ask about the origin of deposits."
      }
    ]
  },
  {
    "slug": "crypto-cex-exchange-halted-withdrawals",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Risk",
    "question": "An exchange has halted withdrawals — what should I do right now?",
    "shortQ": "When an exchange stops withdrawals, confirm it on the official status page and read the scope — one network paused is routine maintenance, a platform-wide halt across all assets is a serious sign; do not deposit more or buy discounted balances, keep records, and if any rail still works move funds to self-custody in small tested amounts.",
    "title": "Exchange Halted Withdrawals: What to Do Step by Step | AutoCat",
    "desc": "If an exchange halts withdrawals, confirm the notice officially, check whether it is one network or the whole platform, avoid depositing or buying discounted balances, and secure records.",
    "keywords": "exchange halted withdrawals, exchange withdrawal suspended all coins, exchange can't withdraw, exchange liquidity crisis, what to do exchange paused withdrawals, exchange withdrawal freeze",
    "lede": "A withdrawal halt can be as routine as a wallet upgrade on one network or as serious as a liquidity crisis. The first minutes are about telling those apart and not making the problem bigger: deposits sent into a venue that has stopped paying out are usually gone, and 'discounted' balances sold on P2P or OTC are a warning sign that someone else is trying to get out at any price.",
    "short": [
      {
        "b": "Confirm it officially and read the scope.",
        "t": "Check the exchange's status page and announcement channel. One coin or network paused is maintenance; all coins and all networks paused is a red flag."
      },
      {
        "b": "Do not add money.",
        "t": "Any deposit during a platform-wide halt goes into the same stuck pool; buying cheap USDT or BTC from other users on P2P makes you the holder of a claim that may not pay."
      },
      {
        "b": "Withdraw what still works, in small tests.",
        "t": "If some assets or networks remain open, send a small test first and move one chunk at a time; keep screenshots, balances and request IDs."
      }
    ],
    "blocks": [
      {
        "h": "Reading the halt: maintenance or something worse",
        "p": [
          "Exchanges halt withdrawals regularly for network maintenance, wallet upgrades or chain congestion — those notices name a coin and network and give an estimated reopening. A platform-wide suspension of all assets, repeated delays without a date, or a notice blaming 'liquidity' or 'regulatory' issues is different: it means the venue may not be able to pay everyone at once. Withdrawal fee hikes, sudden deposit-only mode and suspension of new users point the same way.",
          "Official sources are the exchange's own site, status page, and verified social accounts you locate yourself — not a screenshot forwarded in a group. Quickly check whether the exchange is still allowing withdrawals of stablecoins and small amounts, which reveals whether the halt is technical or financial."
        ],
        "table": {
          "head": [
            "Signal",
            "What it often means",
            "What to do"
          ],
          "rows": [
            [
              "One coin/network suspended with a reopening time",
              "Routine wallet maintenance",
              "Wait; avoid sending during the pause"
            ],
            [
              "All withdrawals halted 'for maintenance' with no date",
              "Serious liquidity or operational problem",
              "Do not deposit; withdraw anything still open"
            ],
            [
              "P2P discounts on the exchange's USDT",
              "Sellers want out; a claim may not pay",
              "Do not buy; consider it a red flag"
            ],
            [
              "Withdrawal requests cancelled without notice",
              "Outflow limit reached or insolvency risk",
              "Save evidence; try small withdrawals if allowed"
            ],
            [
              "New deposit-only mode",
              "Outflows are being blocked",
              "Stop depositing; prepare a claim record"
            ]
          ]
        }
      },
      {
        "h": "Your checklist while the halt is in force",
        "p": [
          "Write down everything that matters: balances per asset with screenshots, open orders, withdrawal request IDs and timestamps, transaction hashes of recent deposits, and the official announcement text with its time. If any withdrawal rail works, test with a small amount and then move larger balances in steps — a successful small withdrawal proves the route works; a large one can get stuck in review. Never send funds to a third party who claims they can 'rescue' the account for a fee.",
          "If you use the exchange's API, keep API logs and export trade and transaction history now while the account screens still respond. Those exports are what regulators, liquidators and tax authorities will ask for if a formal bankruptcy or asset freeze follows."
        ],
        "code": {
          "lines": [
            "# evidence to capture immediately:",
            "#   - screenshot: balances per asset, total value, account ID",
            "#   - open orders and pending withdrawal requests with IDs",
            "#   - tx hashes of recent deposits and withdrawals",
            "#   - the official notice text, URL and timestamp",
            "#   - exported trade/transaction history (CSV)",
            "",
            "# if a withdrawal rail still works:",
            "#   1) send a small test amount to a wallet you control",
            "#   2) confirm arrival on-chain",
            "#   3) move remaining balance in chunks, monitoring each",
            "",
            "# do not:",
            "#   - deposit anything new",
            "#   - buy discounted balances from other users",
            "#   - pay a 'rescue' or 'priority withdrawal' fee"
          ]
        }
      },
      {
        "h": "If the halt becomes a failure",
        "p": [
          "If withdrawals stay closed and the venue files for insolvency or a regulator freezes it, the official process takes over: liquidator or regulator announcements, a claims portal, deadlines and document requirements. Register your claim only through the channels the regulator or court names. Beware fake 'claims portals' and Telegram groups charging fees to register a claim; they collect your data and payments and do not pay anyone.",
          "The lessons that apply before the next halt: keep only what you trade with on any exchange, move long-term holdings to self-custody, spread holdings across venues, and check a venue's proof-of-reserves page and withdrawal record before trusting it with a large balance."
        ],
        "ul": [
          "<b>Confirm the scope.</b> One network is maintenance; everything at once is a warning.",
          "<b>Stop depositing.</b> New money joins the stuck pool.",
          "<b>Export evidence now.</b> Screenshots, request IDs, transaction hashes and statements.",
          "<b>Use official claim channels only.</b> If liquidation starts, only the regulator or liquidator portal is real."
        ],
        "warn": "During a withdrawal halt, fake 'recovery' and 'priority withdrawal' offers multiply. Nobody outside the exchange can reopen withdrawals, and paying a fee to a person who claims they can is sending good money after bad."
      }
    ],
    "faq": [
      {
        "q": "What should I do first if an exchange halts withdrawals?",
        "a": "Confirm the halt on the exchange's official status page or announcement, read whether it is one network or the whole platform, stop depositing, and capture screenshots and records of your balances and requests."
      },
      {
        "q": "Is a withdrawal halt always a sign the exchange is failing?",
        "a": "No. Network maintenance, wallet upgrades and hard forks cause routine temporary halts on one coin. A platform-wide shutdown of all assets with no reopening date, or suspicious P2P discounts, is far more serious."
      },
      {
        "q": "Should I buy discounted USDT or BTC from someone on the exchange during a halt?",
        "a": "No. A discount means the seller wants out of a claim that may not pay in full. Buying the balance makes you the holder of the same stuck claim and usually loses money."
      },
      {
        "q": "How do I claim my funds if the exchange goes bankrupt?",
        "a": "Wait for the liquidator or regulator's official announcement and register a claim only through the portal it names. Never pay a third-party 'claims agent' — only the official process can distribute funds."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-proof-of-reserves-merkle.html",
        "t": "Exchange proof of reserves explained",
        "d": "How to read a venue's reserve report during a confidence crisis."
      },
      {
        "h": "/qa/crypto-okx-withdrawal-suspended-maintenance.html",
        "t": "OKX withdrawal suspended for maintenance",
        "d": "What a routine single-network suspension looks like."
      },
      {
        "h": "/qa/crypto-bitget-withdrawal-risk-control.html",
        "t": "Bitget withdrawal frozen by risk control",
        "d": "When a single account is frozen for review rather than the whole platform."
      }
    ]
  },
  {
    "slug": "crypto-cex-market-order-slippage",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Order Fills",
    "question": "Why did my market order fill at a much worse price than the chart showed?",
    "shortQ": "A market order fills against the best available resting orders in the order book, not against the last traded price on the chart: on a thin book or with a large order it walks down multiple price levels and the average fill is far from the top price — check the order book depth and the estimated price impact, split the order, or use a limit order with an acceptable price",
    "title": "Market Order Filled at a Worse Price: Slippage | AutoCat",
    "desc": "A market order walks the order book and fills at whatever prices are resting there. On a thin book or a large order the average price is far from the chart, so check depth first.",
    "keywords": "market order bad fill price, market order slippage crypto, why did my market buy fill higher, order book depth price impact, exchange market order worse price, split order slippage",
    "lede": "The chart shows the last trade; the order book shows what your order will actually pay. A market order says 'fill me now at any price', so the exchange matches it against the best resting orders one level after another until the amount is complete. If the book is thin or the order is large relative to it, the fill average can be several percent away from the number on the chart.",
    "short": [
      {
        "b": "Market means 'whatever is in the book'.",
        "t": "The order takes the best bid or ask first, then the next level, then the next, so the average fill is worse than the top of the book if the size exceeds the top level."
      },
      {
        "b": "Thin books amplify it.",
        "t": "On a new token, a small pair or during a volatile minute the gaps between levels are large and the price impact of a normal-sized order is much bigger."
      },
      {
        "b": "Limit orders cap the worst price.",
        "t": "A limit order sets the highest price you will pay (or lowest you will accept); if the book cannot fill it there, it rests instead of filling at a bad price."
      }
    ],
    "blocks": [
      {
        "h": "How a market order walks the book",
        "p": [
          "An order book lists resting bids and asks by price level with the quantity at each. A market buy of 10,000 USDT might take 3,000 from the best ask, 4,000 from the next level and 3,000 from a level 2% higher. The exchange reports one average fill price, which is the volume-weighted average across those levels. The chart's last price only reflects the most recent trade, which may have been a tiny one at the top level.",
          "On centralised exchanges the order preview usually shows the estimated price and quantity before you confirm; on DEX aggregators the UI shows price impact and slippage tolerance separately. Reading that figure — and the depth chart — is the difference between a fill near the mid price and one far from it."
        ],
        "table": {
          "head": [
            "What you see",
            "Why",
            "Fix"
          ],
          "rows": [
            [
              "Market fill several percent above the last price",
              "Order larger than the top order-book levels",
              "Split the order; check depth before pressing buy"
            ],
            [
              "Huge gap on a new or small token",
              "Thin liquidity, wide spreads",
              "Use a limit order or wait; check pool liquidity on a DEX"
            ],
            [
              "Fill price changes every few seconds",
              "Someone else is taking the same levels or the market is moving",
              "Use limit order or a small test first"
            ],
            [
              "Sell filled below the displayed bid",
              "Bid levels were eaten between quote and execution",
              "Read depth; place a limit at your floor"
            ],
            [
              "DEX swap 'price impact' warning",
              "Your trade moves the pool price",
              "Smaller trade, split, or choose a deeper pool"
            ]
          ]
        }
      },
      {
        "h": "Measuring the impact before you trade",
        "p": [
          "Look at the order book view for the pair: the ask side shows the quantity available at each price above the mid. Sum the value near the top and compare it with your order size. If your order is larger than the top few levels combined, expect the average fill to move. The exchange's buy/sell preview shows a 'estimated price' or 'average price' — compare it with the last price and the best bid/ask.",
          "On a DEX, price impact grows with the square of the trade size relative to the pool's liquidity; a small pool and a large trade move the price a lot. Splitting the trade into several smaller transactions or using a limit order on a centralised exchange reduces the impact, at the cost of time and more fees."
        ],
        "code": {
          "lines": [
            "# before a market order:",
            "#   1) open the order book for the pair",
            "#   2) sum the ask (or bid) size across the top 3-5 levels",
            "#      -> is your order larger than that value?",
            "#   3) read the preview: estimated average price vs last price",
            "#      -> gap is your expected slippage",
            "#   4) if the gap is too big: split the order or use a limit order",
            "",
            "# example:",
            "#   asks:  100 @ 1.000 | 150 @ 1.005 | 400 @ 1.020",
            "#   market buy of 600 units:",
            "#     100*1.000 + 150*1.005 + 350*1.020 = 645.75 / 600 = 1.076 avg",
            "#     -> average fill 7.6% above the 1.000 top of book"
          ]
        }
      },
      {
        "h": "Using limits and stops without adding risk",
        "p": [
          "A limit buy at your maximum acceptable price fills only at or below that price; if the market never comes back to it, the order sits (and you cancel it). When entering quickly, set the limit slightly above the current ask — just enough to cross and fill immediately at the top levels — so you still cap the worst price you accept. A stop-market is a market order once triggered, so it has the same slippage in a fast move; a stop-limit protects the price but can miss the exit.",
          "For large positions, spreading the order across minutes with small limits or using a TWAP feature reduces the visible impact. Splitting does not eliminate risk — the price can move away while you wait — but it avoids paying for the whole size out of a thin book at once."
        ],
        "ul": [
          "<b>Read the book and preview.</b> Compare expected average fill with the last price before confirming.",
          "<b>Limit orders cap the damage.</b> A limit slightly above the ask fills fast without accepting any price.",
          "<b>Split large orders.</b> Several small orders move the book less than one large one.",
          "<b>Stop-market is still a market order.</b> Expect slippage when the stop triggers in a fast market."
        ],
        "warn": "A wide spread on a new token is not only a cost — it can mean thin or manipulated liquidity. A market order on such a pair can fill far from the price you saw and the token may be impossible to sell back at that price."
      }
    ],
    "faq": [
      {
        "q": "Why did my market order fill at a worse price than I saw?",
        "a": "A market order fills against the order book from the best price outward. If your order is larger than the quantity at the top levels, it takes worse levels as well and the average price moves away from the last traded price."
      },
      {
        "q": "How do I calculate the price impact of my order?",
        "a": "Look at the order book depth for the top levels and compare it with your order size; the exchange's order preview also shows the estimated average price. On a DEX the UI shows the price impact and slippage tolerance directly."
      },
      {
        "q": "Does a limit order avoid slippage?",
        "a": "A limit order caps the price: it fills only at your limit or better. It can also fail to fill if the market does not reach your price, so the trade-off is certainty of price against certainty of execution."
      },
      {
        "q": "Why did splitting my order give me a better average fill?",
        "a": "Smaller orders do not exhaust the top order-book levels at once, and the market has time to refresh between fills. Splitting reduces price impact, though it adds fees and the risk of price movement while you wait."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-filter-failure-min-notional.html",
        "t": "Binance MIN_NOTIONAL filter",
        "d": "Order size limits that can block a small split order."
      },
      {
        "h": "/qa/crypto-cex-fee-tier-vip-maker-taker.html",
        "t": "Maker vs taker fees",
        "d": "Why a limit order that rests can also cost less in fees."
      },
      {
        "h": "/qa/crypto-ethereum-mev-sandwich-slippage.html",
        "t": "MEV sandwich slippage",
        "d": "How a sandwich attack adds slippage to a DEX swap."
      }
    ]
  },
  {
    "slug": "crypto-cex-negative-balance-margin",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · Margin",
    "question": "Why does my exchange account show a negative balance, and how do I clear it?",
    "shortQ": "A negative balance is a debt: margin or futures trading borrowed funds or lost more than the collateral, interest accrued, or a cross-margin account used one asset to cover another — borrow interest runs until the debt is repaid, and the fix is to deposit or buy the owed asset to bring the balance back to zero.",
    "title": "Exchange Account Negative Balance: Why and How to Fix | AutoCat",
    "desc": "A negative balance is money owed to the exchange from margin borrowing, interest or losses beyond collateral. Deposit or buy the owed asset to clear it before interest grows.",
    "keywords": "exchange negative balance, why is my balance negative binance, margin debt interest, negative usdt balance exchange, futures negative balance, cross margin borrow debt",
    "lede": "Cash accounts cannot go negative: you can only spend what is there. Margin, leveraged tokens and futures can, because the exchange lends you funds and keeps a ledger of the debt. A negative USDT balance means you borrowed USDT and have not repaid it; interest on that borrow accrues while the position or debt is open, so the number tends to grow if left alone.",
    "short": [
      {
        "b": "Negative means borrowed or lost beyond collateral.",
        "t": "Spot-margin borrowing, futures losses larger than the margin posted, or a cross-margin shortfall can push the available balance of an asset below zero."
      },
      {
        "b": "Interest accrues on margin debt.",
        "t": "Borrowed funds carry an hourly interest rate; a small negative balance can grow steadily until repaid. The venue shows interest in the borrowing history."
      },
      {
        "b": "Repay in the owed asset.",
        "t": "Deposit or buy the asset that is negative (for example USDT) or use the exchange's repay function; moving another asset does not clear the debt unless it is converted."
      }
    ],
    "blocks": [
      {
        "h": "How a balance goes negative",
        "p": [
          "In spot-margin and cross-margin accounts, borrowing USDT to buy another coin creates a USDT liability. If the coin falls, the value of the collateral falls faster than the debt and the account can show negative equity. In futures, losses come out of the margin posted for the position; in cross mode losses can exceed one position's margin and spill over to the account balance. In isolated mode the loss is capped at that position's isolated margin, though fees and funding can still leave a small shortfall.",
          "Delisted or illiquid collateral, a liquidation that fills at a bad price in a fast market, or a fee charged in a currency you do not hold can also produce a negative available balance. The exchange may automatically convert other assets in a cross account to cover it, at its conversion rate."
        ],
        "table": {
          "head": [
            "Situation",
            "What went negative",
            "What clears it"
          ],
          "rows": [
            [
              "Spot-margin borrow of USDT",
              "USDT liability + interest",
              "Sell the collateral and repay USDT, or deposit USDT"
            ],
            [
              "Cross-margin losses exceed equity",
              "Account equity below zero",
              "Deposit USDT or collateral; the venue may convert other assets"
            ],
            [
              "Isolated futures position bankrupt",
              "Small shortfall after liquidation",
              "Cover the shortfall; isolated limits the rest"
            ],
            [
              "Trading fee in an asset you lack",
              "That asset's available balance",
              "Buy or deposit a little of that asset"
            ],
            [
              "Pending withdrawal fee",
              "Available balance",
              "Cancel or complete the withdrawal"
            ]
          ]
        }
      },
      {
        "h": "Clearing the debt before it grows",
        "p": [
          "Open the borrowing or loan view in the margin or futures account: it lists each borrowed asset, the amount, the interest rate and how long it has been borrowed. Close or reduce the leveraged position, then use the repay function for the borrowed asset, or buy the exact amount owed on the spot market and repay. If the venue lets you deposit to repay, sending USDT from another wallet directly covers the negative USDT balance.",
          "Do not ignore a small negative balance: interest compounds hourly and, in cross margin, a negative balance can trigger margin calls or automatic liquidation of other assets. If the cause is a liquidation whose result looks wrong, check the position history and open a support ticket with the liquidation record before repaying — sometimes an insurance-fund adjustment corrects it."
        ],
        "code": {
          "lines": [
            "# find and clear a negative balance:",
            "#   1) Margin / Loans view -> list of borrowed assets",
            "#        (asset, amount, hourly interest rate, duration)",
            "#   2) close or reduce the leveraged position",
            "#   3) repay the borrowed asset:",
            "#        deposit the owed asset, or buy it on spot and Repay",
            "#   4) check all account modes:",
            "#        spot, cross margin, isolated margin, futures, funding",
            "#   5) after repayment, confirm the interest line is zero",
            "",
            "# if the negative came from a liquidation:",
            "#   read the liquidation record and open a ticket if it looks wrong"
          ]
        }
      },
      {
        "h": "Avoiding it next time",
        "p": [
          "Use isolated margin for a single leveraged position so the loss is capped to that position's collateral. Keep a buffer asset in the account so fees and funding have something to draw from. Watch the hourly borrow rate on the asset you borrow — borrowing a low-liquidity token can be far more expensive than borrowing USDT. Set alerts on the margin ratio so repayment happens before a liquidation does it for you.",
          "If you only trade spot, a negative balance should be impossible; if one appears, check for a fee charged in a different asset or an old margin order, and contact support rather than sending more money."
        ],
        "ul": [
          "<b>Identify the debt asset.</b> The negative line is what you owe; repay in that asset.",
          "<b>Close the position first.</b> Repaying while a leveraged position is still open leaves the debt at risk again.",
          "<b>Use isolated for single bets.</b> Cross-margin losses can spill over to the whole account.",
          "<b>Do not wait.</b> Borrow interest accrues hourly and automatic liquidation can take other assets."
        ],
        "warn": "A negative balance cannot be fixed by transferring the account to another person or opening a new account. It remains a debt to the venue and can lead to account restrictions or collection attempts; contact official support if you cannot repay."
      }
    ],
    "faq": [
      {
        "q": "Why does my exchange account show a negative balance?",
        "a": "Usually because of margin borrowing, borrow interest, futures losses beyond the posted margin, or a fee charged in an asset you do not hold. The negative balance is a debt to the exchange."
      },
      {
        "q": "How do I fix a negative USDT balance on an exchange?",
        "a": "Close or reduce the leveraged position and repay the borrowed USDT: deposit USDT or buy it on the spot market and use the repay function. Interest accrues until the debt is cleared."
      },
      {
        "q": "Does isolated margin prevent a negative balance?",
        "a": "Isolated margin caps the loss to the collateral assigned to that position, so a bankruptcy does not touch the rest of the account. Small shortfalls from fees or funding can still appear."
      },
      {
        "q": "Can the exchange take my other coins to cover a negative balance?",
        "a": "In cross-margin and unified accounts, the venue may convert other assets automatically to cover the debt. In isolated margin, only that position's margin is at risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Liquidation and mark price",
        "d": "How a position is closed before it would leave a larger debt."
      },
      {
        "h": "/qa/crypto-bybit-unified-trading-margin-liq.html",
        "t": "Bybit unified trading liquidation",
        "d": "How one venue measures margin ratio on a unified account."
      },
      {
        "h": "/qa/crypto-aave-health-factor-liquidation-threshold.html",
        "t": "Aave health factor and liquidation",
        "d": "The same borrow-and-collateral mechanic on a decentralised lender."
      }
    ]
  },
  {
    "slug": "crypto-cex-2fa-backup-codes-lost",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Exchange · 2FA Recovery",
    "question": "I lost my authenticator and the 2FA backup codes — can I recover my exchange account?",
    "shortQ": "Yes, but only through the exchange's official 2FA reset process: you open a recovery request from inside the login page, verify identity with a government ID and a selfie or video, and wait out a security hold — usually 24 hours to several days — during which withdrawals are paused; the venue will not bypass it for a chat request, and nobody else can reset it for you",
    "title": "Lost Authenticator and 2FA Backup Codes: Recovery | AutoCat",
    "desc": "Without an authenticator or backup codes, an exchange account is recovered through the official 2FA reset: identity verification and a security hold before withdrawals resume.",
    "keywords": "lost 2fa backup codes exchange, authenticator lost exchange account, reset 2fa binance, exchange 2fa reset without backup code, lost google authenticator crypto, account recovery 2fa",
    "lede": "Two-factor codes are the last lock between a thief and your funds, so exchanges do not make the reset easy. When both the authenticator app entry and the backup codes are gone, the account holder has to prove who they are through the official recovery flow, and the venue imposes a waiting period before withdrawals resume so an attacker cannot use a hastily reset 2FA.",
    "short": [
      {
        "b": "The reset lives in the login flow.",
        "t": "On the login or 2FA screen there is a link such as 'lost your 2FA device' or 'can't verify'; that is the official entry point and it starts the identity check."
      },
      {
        "b": "Identity verification is required.",
        "t": "You upload a government ID, complete a liveness selfie or video, and sometimes answer questions about the account; the venue matches you to the verified account holder."
      },
      {
        "b": "A security hold follows the reset.",
        "t": "After the 2FA is reset, withdrawals are usually paused for 24 hours to several days. This hold cannot be lifted by support or by paying anyone."
      }
    ],
    "blocks": [
      {
        "h": "Before you start: what might still work",
        "p": [
          "Check whether the authenticator entry still exists on another device that had it — a tablet, an old phone, or a cloud backup of the authenticator app. Some authenticator apps support encrypted cloud backup or export; if you set that up, the entries can be restored on a new phone. Check any printed backup codes saved when 2FA was enabled, and any platform-specific recovery method such as a trusted device approval or a security key.",
          "If none of those exist, you must use the official reset. Do not create a new account to test — duplicate accounts under the same identity are flagged and frozen."
        ],
        "table": {
          "head": [
            "What you have",
            "What works",
            "What to expect"
          ],
          "rows": [
            [
              "Authenticator on another device / backup",
              "Restore entries or sync the app",
              "Normal login, no reset needed"
            ],
            [
              "One backup code",
              "Use it once to log in and reconfigure 2FA",
              "Generate new backup codes immediately"
            ],
            [
              "Security key or trusted device",
              "Use it in place of the code if supported",
              "Re-add authenticator from security settings"
            ],
            [
              "Only ID documents",
              "Official 2FA reset flow",
              "ID + liveness check + security hold"
            ],
            [
              "A 'helper' in chat",
              "Nothing — it is a scam",
              "They take the account or the fee"
            ]
          ]
        }
      },
      {
        "h": "The official reset, step by step",
        "p": [
          "On the exchange login page choose the 2FA recovery option and follow it in the official app or site. You will typically verify your email or phone, upload a government-issued photo ID, and complete a face verification that matches the ID. Some exchanges ask for a short video, a photo of you holding the ID and a written code. A review then confirms the identity and removes the old authenticator binding so you can set up a new one.",
          "As soon as the reset is approved, set up the new authenticator and save the new backup codes offline — printed paper in a safe place or an encrypted backup — and do not forget the recovery email or phone still has to be secure. Then check the account's login history, API keys and withdrawal address list for anything the attacker may have added."
        ],
        "code": {
          "lines": [
            "# official 2FA reset checklist:",
            "#   1) open the exchange app/site yourself (not a link from email/chat)",
            "#   2) choose 'lost your 2FA device' on the login screen",
            "#   3) verify email and phone if asked",
            "#   4) upload a valid government photo ID with all corners visible",
            "#   5) complete liveness / selfie video in good light",
            "#   6) wait for the review and the security hold",
            "#   7) new authenticator + save new backup codes offline",
            "#   8) review login history, API keys, withdrawal whitelist",
            "",
            "# never:",
            "#   - send your password or codes to anyone offering help",
            "#   - pay a 'priority reset' fee"
          ]
        }
      },
      {
        "h": "What to do if the account was also accessed",
        "p": [
          "If someone else may have your password as well as the missing 2FA, reset the password from a trusted device and sign out other sessions after the 2FA reset completes. Check for unauthorized API keys (delete any with trading or withdrawal permission), unfamiliar withdrawal addresses, and pending withdrawals you did not request; contact official support immediately if anything is unfamiliar.",
          "The waiting period after a reset is also the window in which a real attacker who requested the reset would be discovered. Watch your email for any notices about the reset request and cancel it from inside the account if it was not you."
        ],
        "ul": [
          "<b>Use only the official flow.</b> The reset is started from the exchange login screen or app.",
          "<b>Expect a hold.</b> Withdrawals stay paused for a period after the reset; support cannot shorten it.",
          "<b>Save the new codes.</b> Print or store the new backup codes offline the moment 2FA is restored.",
          "<b>Re-audit the account.</b> Check API keys, withdrawal addresses and login history after any compromise."
        ],
        "warn": "Anyone who offers to 'recover your exchange account' or reset 2FA for a fee is scamming you. Exchange support never asks for your password or a 2FA code, and the official reset never requires a payment."
      }
    ],
    "faq": [
      {
        "q": "Can I reset 2FA without backup codes?",
        "a": "Yes, through the exchange's official 2FA reset flow: identity verification with a government ID and a liveness check, followed by a security hold on withdrawals. The account must belong to you."
      },
      {
        "q": "How long does an exchange 2FA reset take?",
        "a": "The identity review can take hours to days, and after approval there is a withdrawal security hold of roughly 24 hours to several days depending on the exchange. That wait cannot be shortened by support."
      },
      {
        "q": "What happens if someone else requested the 2FA reset?",
        "a": "You should receive notices by email or in the app. Log in with your current password and cancel the request; change the password and revoke sessions if you do not recognise the activity."
      },
      {
        "q": "How should I store backup codes so I do not lose them again?",
        "a": "Save them offline — printed paper in a safe place or an encrypted backup separate from the phone. Treat them like the 2FA secret: anyone holding a backup code can sign in."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-authenticator-code-invalid-time.html",
        "t": "Authenticator code invalid or expired",
        "d": "Before resetting, check whether a clock drift is all that is wrong."
      },
      {
        "h": "/qa/crypto-bybit-2fa-lost-reset.html",
        "t": "Bybit 2FA lost reset",
        "d": "How one exchange handles a lost authenticator and its waiting period."
      },
      {
        "h": "/qa/crypto-sim-swap-sms-2fa-recovery-lock.html",
        "t": "SIM swap and exchange recovery",
        "d": "What recovery looks like when the phone number itself is taken over."
      }
    ]
  },
  {
    "slug": "crypto-sec-seed-phrase-storage-offline",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Seed Phrase",
    "question": "How should I store my crypto seed phrase offline safely?",
    "shortQ": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device, and never photograph, email, type into a website or save them in cloud notes — anyone who reads the phrase owns every address derived from it and can empty the wallet",
    "title": "How to Store a Crypto Seed Phrase Offline Safely | AutoCat",
    "desc": "Write the seed phrase by hand or on metal, keep two copies in separate secure places and never photograph it or type it into a site. Whoever holds the phrase owns the wallet.",
    "keywords": "how to store seed phrase, seed phrase backup offline, crypto recovery phrase safe storage, mnemonic storage paper metal, seed phrase in password manager, seed phrase backup rules",
    "lede": "A seed phrase is not a password you can reset; it is the master key to every address in the wallet. Whoever has the 12 or 24 words can restore the wallet on their own device and move everything, with no exchange, no support line and no way back. That is why the phrase has to live outside every device and every online account, in a place that survives both a fire and a thief.",
    "short": [
      {
        "b": "Paper or metal, offline.",
        "t": "Write the words by hand on paper or stamp them into a steel plate; the backup must exist in a medium that has no internet connection and no copy on any phone or computer."
      },
      {
        "b": "Two copies, two locations.",
        "t": "Keep one at home in a safe and one at a trusted second location or safety deposit box; if both are in the same house or the same drawer a fire or a burglar takes them together."
      },
      {
        "b": "Never photograph or type it.",
        "t": "A photo goes to cloud backup and a gallery; typing into a note, email, password manager or website leaves a copy outside your control — and websites asking for it are almost always phishing."
      }
    ],
    "blocks": [
      {
        "h": "What the backup must survive",
        "p": [
          "A good backup survives three threats: disaster (fire, flood), theft (a burglar or a houseguest who finds a labelled envelope) and digital spying (malware, cloud sync, screenshots). Paper handles digital spying well and fire badly; metal plates handle fire and water, cost more, and need a safe place against theft. Never store the phrase in a safe that holds the hardware wallet or phone too — a thief who gets both gets everything.",
          "Use the exact word order and the exact spelling from the wallet. Write the words numbered so a lost line or a smudged word can be placed, and check the backup by restoring it to a new wallet (offline) before you put funds in the first one. If the wallet offers a passphrase (25th word), store it separately from the 24 words: then neither half alone opens the wallet."
        ],
        "table": {
          "head": [
            "Storage method",
            "Survives fire/water",
            "Risk",
            "Verdict"
          ],
          "rows": [
            [
              "Handwritten paper in a safe",
              "No",
              "Fire, flood, finding it in a drawer",
              "Acceptable as one of two copies"
            ],
            [
              "Engraved metal plate",
              "Yes",
              "Cost, theft if not hidden",
              "Good durable copy"
            ],
            [
              "Photo on phone",
              "Yes",
              "Cloud backup, malware, theft",
              "Do not"
            ],
            [
              "Password manager / cloud note",
              "Yes",
              "One account breach exposes all keys",
              "Do not for a seed phrase"
            ],
            [
              "Split across two places (e.g. 2-of-3)",
              "Yes if planned",
              "Complexity; lost share",
              "Advanced; only if you can manage it"
            ]
          ]
        }
      },
      {
        "h": "Setting up the backup in a safe order",
        "p": [
          "Generate the wallet on the official app or hardware device, write the words as they appear, then verify by restoring the same phrase on a spare wallet before sending any money to the new address. During that verification the phrase stays on paper in front of you and is typed only into the offline spare device, never into a website or a chat. Afterwards wipe the spare device if you do not need it.",
          "Store the two copies in separate places and do not tell anyone which words are missing or where the copies are — a need-to-know list is part of the secret. For a family emergency plan, leave instructions on how to access the backup in a will or sealed envelope with a lawyer, not the phrase itself by email."
        ],
        "code": {
          "lines": [
            "# seed phrase backup checklist:",
            "#   [ ] written by hand, numbered, exact spelling and order",
            "#   [ ] metal copy or a second paper copy in another location",
            "#   [ ] NOT photographed, NOT saved in notes/cloud/email",
            "#   [ ] NOT typed into any website, chat, or support form",
            "#   [ ] separate from the hardware wallet and phone",
            "#   [ ] passphrase (25th word), if used, stored separately",
            "#   [ ] verified by restoring to a new wallet before funding",
            "#   [ ] inheritance / emergency access plan, kept in a will",
            "",
            "# if you ever typed it online:",
            "#   move funds to a brand new wallet immediately;",
            "#   the old phrase must be considered compromised"
          ]
        }
      },
      {
        "h": "If the phrase may have been exposed",
        "p": [
          "Any digital exposure is a compromise, even a screenshot deleted a minute later: cloud sync, phone backups and deleted-photo stores can keep copies. Create a brand new wallet with a new seed phrase and move all funds there; do not just change the wallet password. If you have a passphrase wallet, the same rule applies to the passphrase.",
          "Support teams and legitimate websites never ask for a seed phrase to 'verify', 'unlock' or 'migrate' a wallet. If a site or a caller asked for it, treat the wallet as lost, move funds, and report the site to the wallet vendor's phishing address."
        ],
        "ul": [
          "<b>No digital copies.</b> Photos, notes, email and cloud sync are storage for malware, not for a seed.",
          "<b>Two places.</b> Separate the copies geographically and from the device.",
          "<b>Verify the backup.</b> Restore to a spare wallet before trusting it with funds.",
          "<b>Move on exposure.</b> A new seed phrase, not a password change, is the fix."
        ],
        "warn": "No legitimate wallet, exchange or support agent will ever ask you to type or share a seed phrase. Any page that asks for it is stealing the wallet; close the page and treat the phrase as compromised."
      }
    ],
    "faq": [
      {
        "q": "Is it safe to store a seed phrase in a password manager or cloud notes?",
        "a": "No. A seed phrase is the key to the funds, and a password manager or cloud note can be reached by one account breach or malware on a synced device. Keep it offline on paper or metal."
      },
      {
        "q": "How many copies of a seed phrase should I make?",
        "a": "Two copies in two separate secure places is the common practice: enough that one disaster does not lose the wallet, few enough that the secret is not spread around. Avoid keeping both in the same house."
      },
      {
        "q": "Should I use a 25th-word passphrase?",
        "a": "A passphrase adds protection if the written seed is found, but it must be stored separately and remembered exactly. Losing the passphrase loses access to that wallet, so only use one if you can back it up reliably."
      },
      {
        "q": "I took a screenshot of my seed phrase and deleted it — am I safe?",
        "a": "Treat it as exposed. Deleted photos can remain in cloud backups and recovery folders. Create a new wallet with a new seed phrase and move the funds."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "Seed phrase screenshot in iCloud",
        "d": "Why a deleted screenshot can still be in cloud backup."
      },
      {
        "h": "/qa/crypto-sec-password-manager-seed-storage.html",
        "t": "Seed phrase in a password manager",
        "d": "Why a password manager is not a safe place for a recovery phrase."
      },
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "Seed phrase typed on a phishing site",
        "d": "What to do immediately after typing a seed phrase online."
      }
    ]
  },
  {
    "slug": "crypto-sec-private-key-seed-keystore-difference",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Keys",
    "question": "What is the difference between a private key, a seed phrase and a keystore JSON file?",
    "shortQ": "A private key is a single secret number that controls one address; a seed phrase is the 12 or 24 English words that encode the random seed a wallet uses to derive many private keys; a keystore JSON is an encrypted private key (common for Ethereum) unlocked by a password — any one of them is enough to take the funds, so each is a backup of a different thing and none should be shared",
    "title": "Private Key vs Seed Phrase vs Keystore JSON: Explained | AutoCat",
    "desc": "A private key controls one address, a seed phrase derives many keys for a whole wallet, and a keystore JSON is one private key encrypted with a password. Any of them can spend your funds.",
    "keywords": "private key vs seed phrase, keystore json vs private key, what is keystore json, seed phrase private key difference, ethereum keystore file, crypto wallet key types",
    "lede": "People use 'key' loosely for three different things. A private key signs for one address. A seed phrase is the human-readable backup of the random number from which an HD wallet derives a whole sequence of private keys and addresses. A keystore file is a single private key stored encrypted under a password. Knowing which one you hold decides what can be restored and what its loss costs.",
    "short": [
      {
        "b": "Private key = one address.",
        "t": "A 256-bit secret, written as 64 hex characters (with or without 0x). Importing it gives you one address and nothing else in the wallet."
      },
      {
        "b": "Seed phrase = the whole wallet.",
        "t": "12 or 24 BIP-39 words encode the seed entropy; the wallet derives keys along derivation paths (BIP-44/49/84/86) to make many addresses from that one phrase."
      },
      {
        "b": "Keystore JSON = one encrypted key.",
        "t": "A JSON file holding a single private key encrypted with a password (scrypt or pbkdf2). It is not a seed phrase; losing the password or the file loses that address."
      }
    ],
    "blocks": [
      {
        "h": "How the three fit together",
        "p": [
          "A hardware or software wallet generates random entropy, turns it into a seed phrase for backup, and from the phrase derives a master key and then child private keys for each account and address. The private keys never need to be shown to the user; the phrase is enough to recreate all of them. A paper wallet or an imported single key bypasses this: it is one private key controlling one address, with no phrase behind it.",
          "Ethereum tooling often exports a keystore file when you create a wallet with geth or MyEtherWallet. That file is a private key encrypted with your chosen password in a standard JSON format. Importing the keystore restores that one address when the password is entered. It is a different format and a different backup from the mnemonic."
        ],
        "table": {
          "head": [
            "Item",
            "What it controls",
            "How to back it up",
            "If lost"
          ],
          "rows": [
            [
              "Seed phrase",
              "Every address derived from it (whole HD wallet)",
              "Write offline on paper or metal",
              "All funds in that wallet gone"
            ],
            [
              "Private key",
              "One address",
              "Offline copy, password manager only with care",
              "That address's funds gone"
            ],
            [
              "Keystore JSON + password",
              "One address (encrypted)",
              "File plus password in separate places",
              "No restore without both file and password"
            ],
            [
              "Passphrase (25th word)",
              "A hidden wallet under the seed",
              "Separate backup from the seed",
              "Hidden wallet unreachable"
            ],
            [
              "Public address",
              "Nothing secret",
              "Copy freely to receive",
              "N/A"
            ]
          ]
        }
      },
      {
        "h": "Which backup restores what",
        "p": [
          "Restoring a wallet from a seed phrase on any compatible app or hardware device brings back all accounts derived under the same derivation path. If the new wallet uses a different path, the addresses may look empty until the correct account index or path is selected — the funds are still there. A single imported private key or keystore only restores the single address it belongs to.",
          "If you have an old wallet that gave you only a private key (some paper wallets or exchange exports), keep in mind there is no seed phrase to recover; the key itself is the backup. Conversely, a keystore file is not a replacement for the seed phrase: it cannot restore the other addresses in the wallet."
        ],
        "code": {
          "lines": [
            "# what you are holding:",
            "#   \"word word word ...\" 12-24 words  -> seed phrase (HD wallet)",
            "#   0x + 64 hex chars               -> single private key",
            "#   {\"crypto\":{\"cipher\":...},\"version\":3} -> keystore JSON",
            "#   a passphrase you typed extra     -> 25th word (BIP-39 passphrase)",
            "",
            "# restore rules:",
            "#   seed phrase -> all addresses under the same derivation path",
            "#   private key -> one address only",
            "#   keystore    -> one address, needs BOTH file and password",
            "",
            "# any one of these can spend the funds:",
            "#   never send them in chat, email, screenshots or support tickets"
          ]
        }
      },
      {
        "h": "Keeping them safe together",
        "p": [
          "Back up the seed phrase offline, and if you also keep an exported private key or keystore, protect it as strictly — a private key is just as dangerous as a seed phrase for its address. For a keystore, store the file and its password in separate places so a stolen file alone is not enough. Never store a key or keystore in a public repository, a cloud drive, or a chat with yourself.",
          "When moving a wallet to a new device, restore from the seed phrase rather than the private key so all accounts come back, and verify the first address matches. Delete old keystore files from download folders after importing; those folders sync to cloud drives more often than people think."
        ],
        "ul": [
          "<b>One phrase, many keys.</b> The seed phrase recovers the whole wallet; a private key recovers one address.",
          "<b>Keystore needs two parts.</b> The file alone is encrypted; the password alone is useless; keep them apart.",
          "<b>Any secret spends funds.</b> A private key or keystore is as dangerous as the seed phrase.",
          "<b>Use the phrase to migrate.</b> Restoring by phrase avoids leaving accounts behind."
        ],
        "warn": "A wallet asking for your seed phrase to 'import' an address you just received crypto to is a phishing flow. Legitimate imports happen only in the wallet app you chose yourself; clear the clipboard afterwards because malware watches it."
      }
    ],
    "faq": [
      {
        "q": "Is a private key the same as a seed phrase?",
        "a": "No. A private key is one 256-bit secret controlling one address; a seed phrase is 12 or 24 words that a wallet uses to derive a whole set of private keys and addresses."
      },
      {
        "q": "What is a keystore JSON file?",
        "a": "It is a single private key stored encrypted in JSON, used by Ethereum wallets such as geth and MyEtherWallet. Restoring it requires both the file and the password, and it only returns that one address."
      },
      {
        "q": "Can I restore a whole wallet from a private key?",
        "a": "No. A private key brings back one address only. To restore all accounts and addresses of an HD wallet, use the seed phrase with the same derivation path."
      },
      {
        "q": "Is it safe to keep a keystore file in cloud storage?",
        "a": "Not on its own: the file is encrypted but cloud accounts and downloads get compromised. If you must, store the file and its password separately and offline, and prefer keeping the seed phrase backup instead."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-keystore-json-password-forgotten.html",
        "t": "Geth keystore password forgotten",
        "d": "What is possible and impossible when only the keystore file remains."
      },
      {
        "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html",
        "t": "BIP-39 checksum invalid word",
        "d": "Why a mistyped seed phrase is rejected before any address is derived."
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "Store a seed phrase offline",
        "d": "How to keep the master backup away from devices and the internet."
      }
    ]
  },
  {
    "slug": "crypto-sec-permit2-signature-phishing",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Signatures",
    "question": "What is a malicious Permit2 signature, and how do I recognise one?",
    "shortQ": "Permit2 is Uniswap's token-approval contract that lets an approval be granted by an off-chain signature instead of a gas transaction: a drainer can ask you to sign a Permit2 message for an unknown spender, unlimited amount and far-off expiry, then pull your tokens with no further prompt — check the wallet popup for domain, spender, amount and expiry.",
    "title": "Malicious Permit2 Signature: How to Spot and Stop It | AutoCat",
    "desc": "A Permit2 signature grants a token allowance off-chain, without gas. A drainer uses it with an unknown spender and unlimited amount to move tokens later; check the popup details.",
    "keywords": "permit2 signature phishing, malicious permit2, permit2 unlimited approval drainer, uniswap permit2 scam, crypto signature request drainer, eip-712 permit phishing",
    "lede": "Permit2 is a real Uniswap contract used by many apps to streamline token approvals: instead of sending an on-chain approve transaction for every swap, the app asks the wallet to sign a typed message that authorises a spender to use a certain amount of a token until a deadline. The signature costs no gas, which is exactly what makes it a favourite of drainers: it looks cheaper and easier for the victim, and it can empty an account in one click.",
    "short": [
      {
        "b": "The signature is the approval.",
        "t": "Once signed, the Permit2 contract accepts the spender's transfer request up to the amount and expiration in the message; no further wallet confirmation is shown when the drainer pulls the tokens."
      },
      {
        "b": "Read the popup, not the website.",
        "t": "The wallet shows the signing domain (Permit2), the spender address, the token, the amount and the expiration; a site can say 'free mint' while the popup authorises an unlimited allowance."
      },
      {
        "b": "Refuse unknown spenders.",
        "t": "Legitimate apps use a known router or spender address; an address you cannot match to the app, an 'unlimited' amount or a year-long expiry is a reason to reject and close the tab."
      }
    ],
    "blocks": [
      {
        "h": "How a Permit2 drain works",
        "p": [
          "A drainer page — a fake airdrop, a phishing NFT mint or a hijacked dApp front-end — asks the wallet for a connection and then a signature. The signature is an EIP-712 typed message for the Permit2 contract, authorising a spender address controlled by the attacker to transfer a token from your account up to a maximum amount, often the maximum uint and a deadline far in the future. The page may also ask for a second signature for another token.",
          "The attacker then calls Permit2's transferFrom with your signed permit and moves the tokens to their own address. Because the approval already exists on-chain inside Permit2's allowance table, your wallet does not prompt you again; the tokens simply leave. The same pattern exists with a plain on-chain approve to an unknown contract and with the older approve-permit contracts."
        ],
        "table": {
          "head": [
            "What the popup shows",
            "Safe sign of",
            "Red flag"
          ],
          "rows": [
            [
              "Domain",
              "A known app or Permit2",
              "A domain that does not match the site you are on"
            ],
            [
              "Spender",
              "The app's router address",
              "An unknown address or a fresh contract"
            ],
            [
              "Amount",
              "The amount you intend to swap",
              "Unlimited / max uint / far more than you hold"
            ],
            [
              "Expiration",
              "Minutes or a few hours ahead",
              "Months or years ahead"
            ],
            [
              "Token",
              "The token you meant to trade",
              "A token you never mentioned or all tokens at once"
            ],
            [
              "Requested by",
              "A swap or mint you initiated",
              "A 'free claim' or 'verification' page you reached from a DM"
            ]
          ]
        }
      },
      {
        "h": "Checking before you sign",
        "p": [
          "Read the wallet popup rather than the web page. The wallet shows the request type ('Signature request' versus 'Send transaction'), the domain and the contract. If the site says it is a swap but the popup is a typed-data signature for an unlimited Permit2 allowance, reject it. For legitimate apps, the spender should match the protocol router you know — check the address against the app's documentation on a different device if you are unsure.",
          "If you already signed a suspicious message, do not sign another 'approval to revoke' from the same site. Use a revoke tool to remove any allowances from the token contract, and for Permit2 use its own allowance viewer or a revoke service that supports Permit2. Move remaining funds to a fresh address and stop using the compromised one."
        ],
        "code": {
          "lines": [
            "# wallet popup checklist before signing:",
            "#   1) is it a TRANSACTION (you pay gas, you approve) or",
            "#      a SIGNATURE (no gas, permission granted)?",
            "#   2) domain: matches the site? is it a known contract?",
            "#   3) spender / operator: the app's router you expect?",
            "#   4) amount: exact amount you intend, not 'unlimited'",
            "#   5) expiration: minutes/hours ahead, not years",
            "#   6) token(s): only the one you meant to use",
            "",
            "# after a suspicious signature:",
            "#   - revoke the approval on the token contract / Permit2",
            "#   - move remaining funds to a new, clean wallet",
            "#   - do not use the same site to 'fix' it"
          ]
        }
      },
      {
        "h": "Permit2 is not the villain",
        "p": [
          "Permit2 is widely used by legitimate Uniswap and other apps because it makes approvals cheaper; the risk comes from what a signature authorises, not from the contract's existence alone. What matters is the spender and the amount in the message. A legitimate Permit2 prompt for a swap shows the exact router, the token you selected, a modest amount and a near deadline.",
          "The restore path after a drain is limited: transfers already made are final, so prevention is the only real protection. Some tokens can be frozen by the issuer, but most cannot, and recovery services that ask for a fee are scams. Revoke allowances promptly, use a hardware wallet so the popup details are shown on a separate screen and cannot be rewritten by malware on the computer, and bookmark the apps you use instead of clicking links."
        ],
        "ul": [
          "<b>Signature = permission.</b> A no-gas signature can move tokens if it is a permit or Permit2 typed message.",
          "<b>Read spender, amount, expiry.</b> Reject unknown spenders and unlimited, years-long allowances.",
          "<b>Revoke after a scare.</b> Remove the allowance on the token contract or in Permit2, then move funds to a new wallet.",
          "<b>Do not 'revoke' via the scam site.</b> Use a known revoke tool or the token contract itself."
        ],
        "warn": "A website asking you to sign a 'verification' or 'mint' message that turns out to be a Permit2 approval can empty a wallet in seconds with no gas or second popup. If the wallet's signature popup does not match what the site promises, reject it and close the tab."
      }
    ],
    "faq": [
      {
        "q": "What is a Permit2 signature?",
        "a": "Permit2 is a Uniswap token-approval contract. A Permit2 signature is an off-chain typed message that authorises a spender to use a token up to an amount and deadline without an on-chain approval transaction. A drainer abuses it to move tokens later without another prompt."
      },
      {
        "q": "How can I tell a malicious Permit2 request from a legitimate one?",
        "a": "Read the wallet popup: domain, spender address, token, amount and expiration. Legitimate apps show their known router, the intended amount and a short expiry; unlimited amounts, years-long expiries or unknown spenders are red flags."
      },
      {
        "q": "I signed a suspicious Permit2 signature — what now?",
        "a": "Do not sign another message on that site. Revoke allowances for the token contract and Permit2 through a known revoke tool, move remaining funds to a new wallet, and treat the old address as compromised."
      },
      {
        "q": "Can a plain message signature steal funds directly?",
        "a": "A plain sign-in message (personal_sign) only proves you control the address and cannot move funds by itself. Typed-data signatures authorising a permit or Permit2 allowance can, so check the request type in the wallet popup."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-uniswap-permit2-signature-error.html",
        "t": "Uniswap Permit2 signature error",
        "d": "When a legitimate Permit2 signature fails with an expired or invalid error."
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Revoke unlimited token approvals",
        "d": "How to remove a token allowance that is already on-chain."
      },
      {
        "h": "/qa/crypto-sec-sign-typed-data-message-phishing.html",
        "t": "Signing typed data message phishing",
        "d": "Why typed-data signatures like Permit2 can move funds while sign-in messages cannot."
      }
    ]
  },
  {
    "slug": "crypto-sec-sign-typed-data-message-phishing",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Signatures",
    "question": "Is signing a message with my wallet dangerous? What is the difference between sign-in and typed data?",
    "shortQ": "A plain message signature used for sign-in proves you own an address and cannot move funds by itself, so 'Sign in with Ethereum' is usually safe; a typed-data signature (EIP-712) can contain an authorization such as a permit or an order to a contract, so reading the wallet popup — request type, domain, spender, amount, expiry — decides whether it is a harmless login or a blank cheque",
    "title": "Signing a Message vs Typed Data: Is It Safe? | AutoCat",
    "desc": "A plain sign-in message only proves address ownership. A typed-data signature (EIP-712) can authorise a permit or order that moves funds, so read the wallet popup before signing.",
    "keywords": "sign message wallet dangerous, sign in with ethereum safe, eip-712 typed data phishing, personal_sign vs signTypedData, wallet signature request scam, eth_sign blind signature",
    "lede": "Wallets can sign two very different kinds of request. A personal-message signature is just a cryptographic autograph of some text: a site can verify that the address really belongs to you, which is how sign-in flows work. A typed-data signature follows a structure defined by a contract — a domain, fields and values — and some structures are instructions the contract will act on, such as a permit granting a spender access to tokens.",
    "short": [
      {
        "b": "Plain sign-in is proof of ownership.",
        "t": "Sign In with Ethereum signs a statement with your address; it cannot move funds or approve tokens by itself. Still check the message text for a hidden claim you would not want to make."
      },
      {
        "b": "Typed data can be an authorization.",
        "t": "EIP-712 messages can be a token permit, a Permit2 allowance or an off-chain order that the contract settles later — signing one is equivalent to granting what the fields describe."
      },
      {
        "b": "Blind signing hides the content.",
        "t": "eth_sign (or a hardware wallet blind-sign mode) signs a hash with no readable detail; never use it on a site you do not fully trust, because it could be any transaction."
      }
    ],
    "blocks": [
      {
        "h": "The signature requests you will meet",
        "p": [
          "The common requests are: a login message (personal_sign or Sign In with Ethereum) containing a nonce and domain; a typed-data payload (eth_signTypedData_v4) for a DEX order, a permit, a multisig proposal or a gasless relay; and a plain hash signature requested by old tools. The login message is safe for its purpose — nobody can drain an account just from it — although a phisher can still use it to log into a fake profile or to trick you.",
          "Typed data is the one to read. The wallet displays the decoded domain and fields; a permit shows the spender and amount, an order shows the token, amount, price and expiration. If you do not recognise the contract or the spender, reject it. The wallet may compress long addresses; open the expanded view."
        ],
        "table": {
          "head": [
            "Wallet request",
            "What it does",
            "Risk"
          ],
          "rows": [
            [
              "Sign message (personal_sign)",
              "Signs plain text; proves address ownership",
              "Low for funds; check wording/domain/nonce"
            ],
            [
              "Sign In with Ethereum (SIWE)",
              "Structured login statement with nonce",
              "Low; an old nonce could be replayed by a bad login flow"
            ],
            [
              "Sign typed data (EIP-712)",
              "Structured message a contract can act on (permit, order)",
              "Can authorise token transfers or trades"
            ],
            [
              "Sign transaction",
              "On-chain transaction, pays gas",
              "Normal, but read what it calls"
            ],
            [
              "blid-sign hash (eth_sign)",
              "Signs a raw hash with no decoding",
              "Very high — can be any transaction"
            ]
          ]
        }
      },
      {
        "h": "Checking a signature before you press confirm",
        "p": [
          "Read the screen in the wallet or hardware device: the site domain in the request should match the page you intended to use, and the request type should match the action you came for. If a 'swap' produces a typed-data signature for an unlimited allowance or a transfer order far above the amount you typed, stop. Never let a site ask for a signature to 'verify your wallet' or to 'receive an airdrop' — no legitimate airdrop needs a signature.",
          "For hardware wallets, the screen shows the decoded details; enable the setting that shows contract data or typed data on the device rather than approving blind. If the device says it cannot decode the message, do not approve; update the app or use the vendor's own front-end."
        ],
        "code": {
          "lines": [
            "# before signing anything, answer:",
            "#   1) what type of request is it? (message / typed data / transaction)",
            "#   2) what site domain is the request for?",
            "#   3) does the action match why I came here?",
            "#   4) typed data: domain, contract, spender, amount, expiry",
            "#   5) plain message: does the text say something I did not agree to?",
            "#   6) hardware: is the details screen showing what the PC shows?",
            "",
            "# hard no:",
            "#   - 'verify your wallet' / 'claim airdrop' signature requests",
            "#   - blind signing a hash you cannot decode",
            "#   - a signature after a DM link you did not expect"
          ]
        }
      },
      {
        "h": "If you signed something you regret",
        "p": [
          "What you do depends on the message. A plain sign-in message cannot move funds, so the exposure is limited to that site; change the password if you used one there. If the signature was a permit, Permit2 approval or an off-chain order, the contract now considers you to have authorised the action, so revoke the approval and move funds to a new wallet before the attacker uses it — off-chain orders can be filled at any time until they expire.",
          "Do not sign a second message on the same site to 'cancel' the first, and do not connect the compromised wallet to a revoke site if you cannot trust the revoke site either. Use a known revoke tool from its own official address and then create a fresh wallet for new funds."
        ],
        "ul": [
          "<b>Login messages are not payments.</b> A plain signature proves ownership and cannot drain funds by itself.",
          "<b>Typed data is an instruction.</b> Permit2, permits and off-chain orders move value when settled — read the fields.",
          "<b>No blind signing.</b> If the device cannot show what it is signing, do not approve.",
          "<b>Act after a bad signature.</b> Revoke the allowance or order and move funds to a new wallet."
        ],
        "warn": "A DM or pop-up that asks you to 'prove wallet ownership' by signing a message is a scam pattern. Signing is normal only on a site you opened yourself and for an action you initiated, and a typed-data request should show exactly the amounts and addresses you expect."
      }
    ],
    "faq": [
      {
        "q": "Is it safe to sign a message with my crypto wallet to log in?",
        "a": "A plain sign-in message (personal_sign or Sign In with Ethereum) only proves you control the address and cannot move funds by itself. Check the domain and the nonce, and make sure it is not disguised as a typed-data permit."
      },
      {
        "q": "What is the difference between personal_sign and signTypedData?",
        "a": "personal_sign signs plain text for authentication. signTypedData (EIP-712) signs a structured message that a contract can act on, such as a token permit or an exchange order, so it can authorise transfers."
      },
      {
        "q": "What is eth_sign and why is it dangerous?",
        "a": "eth_sign signs a raw hash without showing the user what it represents, so it could be any transaction. Never use it on arbitrary sites and do not enable blind signing on a hardware wallet."
      },
      {
        "q": "I signed a permit or typed-data message by mistake — what should I do?",
        "a": "Revoke the allowance with a known revoke tool, cancel open off-chain orders if the app allows it, and move remaining funds to a brand new wallet. Do not sign more messages on the same site."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-permit2-signature-phishing.html",
        "t": "Malicious Permit2 signature",
        "d": "How a typed-data signature grants a token allowance that drainers use later."
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "setApprovalForAll NFT drainer",
        "d": "The NFT version of an approval that a drainer can use later."
      },
      {
        "h": "/qa/crypto-eip-712-typed-data-domain-mismatch.html",
        "t": "EIP-712 domain mismatch",
        "d": "Why a typed-data signature can fail validation on a different contract."
      }
    ]
  },
  {
    "slug": "crypto-sec-punycode-homoglyph-domain-lookalike",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Phishing Domains",
    "question": "How can I spot a fake crypto site with a lookalike or punycode domain?",
    "shortQ": "Lookalike phishing sites copy a wallet or exchange brand with a domain that reads the same at a glance: swapped letters (rn for m, 0 for O, I for l), extra hyphens or a brand used as a subdomain (metamask.com.something.xyz), another ending like .co or .xyz, or a punycode xn-- name — read the exact domain in the address bar and use your own bookmarks, not search ads.",
    "title": "Fake Crypto Site: How to Spot Punycode and Lookalike Domains | AutoCat",
    "desc": "Lookalike domains swap letters, add subdomains or endings, or use punycode xn-- names to imitate a wallet or exchange. Check the exact address bar domain and use bookmarks.",
    "keywords": "punycode phishing domain, lookalike crypto website, fake metamask website, homoglyph domain scam, xn-- domain phishing, spot fake exchange site, wallet phishing domain",
    "lede": "A copy of a wallet or exchange website can be pixel-perfect; the only difference is the address at the top of the browser. Attackers register domains that read the same to the eye — a Cyrillic letter that looks like a Latin one, rn for m, or the real brand used as a subdomain of a domain they own — and then buy search ads or send links to drive people there. Once a wallet is connected to that site, it asks for a signature or a seed phrase.",
    "short": [
      {
        "b": "Read the domain right to left.",
        "t": "The part before the last dot and the ending is the site: metamask.com.something.xyz is something.xyz, not metamask.com; metamask-wallet.co is a different domain from metamask.io."
      },
      {
        "b": "Punycode is a warning sign.",
        "t": "A domain that mixes scripts is displayed by browsers as xn--…; if the address bar shows xn-- in front of a familiar brand, it is the Unicode imitation, not the brand."
      },
      {
        "b": "Bookmark, do not click.",
        "t": "Type the site or open your own bookmark; never log in to a wallet or exchange that was reached from a search ad, a DM, an email or a banner."
      }
    ],
    "blocks": [
      {
        "h": "The tricks lookalike domains use",
        "p": [
          "The oldest is a character swap: 'meta.mask' rendered with a Cyrillic 'а' (U+0430) looks like the Latin 'a' but is a different codepoint and needs a different domain. Other variants are shape swaps — rn looks like m, 0 like O, 1 like l — extra or missing letters (metamask-wallet.io, metamaks.io), different endings (metamask.co, metamask.xyz), and compounding the brand with a big site as a subdomain: metamask.com.login-verify.xyz, where the real domain is login-verify.xyz.",
          "Search-ad phishing adds a paid result above the real site's result with a URL that reads close to the brand. A similar trick is a 'verified' badge on a fake social account that posts a link. In every case the click goes to a domain the attacker controls and the page is a copy that asks for a connect, a signature or a 12-word phrase."
        ],
        "table": {
          "head": [
            "URL you see",
            "What it really is",
            "Why it fools people"
          ],
          "rows": [
            [
              "metamask.com.something.xyz",
              "something.xyz",
              "Brand appears only in the subdomain"
            ],
            [
              "metamask-login.io",
              "Attacker's domain",
              "Extra word in the brand domain"
            ],
            [
              "xn--metamsk-… .com (displayed with Unicode)",
              "Punycode imitation",
              "Letters look identical in the address bar"
            ],
            [
              "rnetamask.io / metamask.co",
              "Lookalike or different ending",
              "One confusing character or TLD"
            ],
            [
              "search ad with a green 'ad' label",
              "Paid fake result",
              "People trust the top result"
            ]
          ]
        }
      },
      {
        "h": "A quick check that stops most of them",
        "p": [
          "Before typing a password or connecting a wallet, look at the address bar: double-click to select the domain and read it carefully from the last dot back. If it is an unfamiliar domain, stop. On a phone, the address bar can be shortened; tap it to see the full URL. If you typed a brand name into a search engine, ignore the ad results and go for the result whose displayed URL is the exact domain you know.",
          "The surest method is a bookmark created once from the official site. For queries you cannot avoid, type the domain manually. When an email or a DM claims to be from a wallet or exchange, do not open the link: open the app or your bookmark."
        ],
        "code": {
          "lines": [
            "# domain check before connecting a wallet:",
            "#   1) tap / double-click the address bar to see the FULL URL",
            "#   2) find the last two labels: e.g. name.com",
            "#        - the brand must be the label just before the ending",
            "#        - anything before the dot is a subdomain, not the site",
            "#   3) does it start with xn--? -> Unicode lookalike, close it",
            "#   4) check for swaps: rn/m, 0/O, 1/l, extra '-' or words",
            "#   5) compare the ending exactly: .com vs .co, .io vs .xyz",
            "",
            "# safest: open the site from your own bookmark,",
            "# or type the known domain by hand"
          ]
        }
      },
      {
        "h": "If you already connected or typed something",
        "p": [
          "If you only connected the wallet but did not sign or enter a seed, disconnect the session in the wallet's connected-sites list and close the tab; a connection alone cannot move funds. If you signed a typed-data request, treat it as a permit — revoke the allowance and move funds to a new wallet. If you typed a seed phrase or private key, the wallet is gone: immediately create a new wallet and move every asset, then stop using the old phrase.",
          "Report the fake domain to the real brand's phishing address and to your browser's report tool. Changing your exchange password also helps if you typed it into what looked like an exchange login page; enable 2FA if it was not already on."
        ],
        "ul": [
          "<b>Read the last two labels.</b> The brand must be the domain itself, not a subdomain of another site.",
          "<b>Punycode means close.</b> xn-- in front of a familiar name is a homoglyph imitation.",
          "<b>Bookmark the official site.</b> Avoid search ads and links in email or DMs.",
          "<b>Act on what you entered.</b> Connection alone is low risk; a signed permit or a typed seed needs a new wallet."
        ],
        "warn": "A padlock and 'https' do not prove a site is genuine — anyone can get a certificate for a lookalike domain. The address itself is the evidence; the connection icon is not."
      }
    ],
    "faq": [
      {
        "q": "What is a punycode phishing domain?",
        "a": "It is a domain using Unicode letters that look like Latin ones (for example a Cyrillic 'a'). Browsers show such names with an xn-- prefix in the address bar, so a familiar-looking brand preceded by xn-- is an imitation."
      },
      {
        "q": "How can I tell a fake wallet website from the real one?",
        "a": "Look at the exact domain in the address bar: the brand must be the name right before the ending, not a subdomain of another site. Check for swapped letters, extra words, different endings and xn-- prefixes, and use your own bookmark rather than a search ad."
      },
      {
        "q": "Is it dangerous just to connect my wallet to a lookalike site?",
        "a": "Connecting alone does not allow funds to move. The risk comes when the site asks for a signature (Permit2 or permit) or a seed phrase. Disconnect the session in your wallet and close the tab if you only connected."
      },
      {
        "q": "I entered my seed phrase on a fake site — what do I do first?",
        "a": "Create a new wallet immediately and move all funds to it; the old phrase must be considered stolen. Do not wait for a withdrawal to fail before moving, and never reuse the phrase."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-google-search-ad-fake-wallet-site.html",
        "t": "Search ad fake wallet site",
        "d": "How a paid search result can point at a lookalike wallet or exchange."
      },
      {
        "h": "/qa/crypto-sec-dns-hijack-defi-frontend.html",
        "t": "DNS hijack of a DeFi front-end",
        "d": "When the real domain itself loads a malicious page."
      },
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "Seed phrase typed on a site",
        "d": "The immediate steps after a seed phrase was entered online."
      }
    ]
  },
  {
    "slug": "crypto-sec-dns-hijack-defi-frontend",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · DNS Hijack",
    "question": "Can a DNS hijack make a real DeFi website load a drainer?",
    "shortQ": "Yes: if an attacker takes control of a domain's DNS records — via the registrar, DNS provider or the owner's email — visitors typing the correct domain get a malicious front-end that connects wallets and requests a drainer signature; the address bar looks right, so verify spender and contract addresses against the protocol's docs and read the wallet popup.",
    "title": "DNS Hijack: When a Real DeFi Site Loads a Drainer | AutoCat",
    "desc": "A hijacked DNS record sends visitors of the genuine domain to an attacker's page hosting a wallet drainer. The URL looks right, so check contract addresses and wallet prompts.",
    "keywords": "defi dns hijack, website front end compromised drainer, dns attack crypto dapp, domain hijack wallet drainer, defi protocol website hacked, dns hijacking crypto",
    "lede": "A phishing domain is defeated by looking at the address bar; a DNS hijack defeats that check. The attacker leaves the real domain in place and edits its DNS records or registrar settings so that the name resolves to a server serving a copy of the dApp with a wallet drainer inside. The address bar shows the genuine protocol; the page is no longer the protocol's.",
    "short": [
      {
        "b": "The real name points to a fake server.",
        "t": "DNS records tell browsers which server a domain uses. If an attacker changes them — via the registrar account, the DNS provider, or the owner's email — the genuine domain loads the attacker's page."
      },
      {
        "b": "The drainer is in the front-end.",
        "t": "The copied site looks normal but its swap button asks for a Permit2 or approval to an attacker's address, or pops a seed-phrase prompt; the on-chain contracts are still real, the page's requests are not."
      },
      {
        "b": "Defence is on the wallet, not the URL.",
        "t": "Read the wallet popup for spender, amount and expiry, compare important contract addresses with an independent source such as an explorer or a second device, and use a hardware wallet."
      }
    ],
    "blocks": [
      {
        "h": "How a protocol's domain is taken over",
        "p": [
          "The usual route is not breaking cryptography but taking the domain's control panel. A registrar login with a reused password, a DNS provider account without 2FA, or an email account that can reset the registrar password is enough for an attacker to change A records or nameservers. The dApp's site code can also be altered another way: a compromised hosting account, a malicious contributor token or a supply-chain dependency injected into the front-end build.",
          "Once the fake page is live, the front-end still talks to the real protocol, so a careful user notices little at first. The attack appears when the wallet popup asks for something different from what the page said — an unlimited approval to an unknown address, a typed-data signature for the drainer, or a new contract address for a token.",
          "Funds sent in the first minutes can be significant; attackers usually revert the DNS quickly, which makes some users think the incident was brief."
        ],
        "table": {
          "head": [
            "What you see",
            "Likely sign of a hijack or compromise",
            "What to do"
          ],
          "rows": [
            [
              "Address bar domain is the real one",
              "Domain check cannot help here",
              "Check the wallet popup details"
            ],
            [
              "Spender or contract differs from before",
              "Front-end swapped a contract address",
              "Cancel the transaction; verify the contract from an explorer"
            ],
            [
              "Site asks for a seed phrase or 'wallet verification'",
              "Never a real dApp function",
              "Close the tab, treat connection as safe, do not sign"
            ],
            [
              "Twitter/Discord warning of anomaly",
              "Protocol itself is flagging the incident",
              "Stop using the site until official all-clear"
            ],
            [
              "HTTPS padlock is present",
              "Certificates do not prove content",
              "Trust the wallet popup, not the lock"
            ]
          ]
        }
      },
      {
        "h": "Reducing the damage of a compromised front-end",
        "p": [
          "Use a hardware wallet so the contract address and amounts are shown on the device screen, not only in the browser. Sign typed data only after reading the spender and amount; when an app's prompt differs from the site's text, trust neither until you check the contract address in an explorer or the protocol's official documentation from a separate device. Bookmarking the site does not protect against DNS hijack — the bookmark points to the same domain — but it protects against lookalikes.",
          "Before signing a large transaction, compare the contract address against one recorded earlier from the protocol's own docs, a known audited deployment, or a block explorer. If the page suddenly offers a new 'router' or asks to approve a token you never used, stop and check the protocol's social channels for a warning. Phishing alerts appear quickly when a protocol is hit."
        ],
        "code": {
          "lines": [
            "# when a dApp asks for a signature or approval:",
            "#   1) wallet popup: spender / contract address, amount, expiry",
            "#   2) does the contract address match the one you used before?",
            "#   3) check it on the protocol docs or a block explorer",
            "#   4) any new router/pool address -> verify from a second source",
            "#   5) hardware wallet: read the details on the device screen",
            "",
            "# never:",
            "#   - type your seed phrase into a dApp, ever",
            "#   - approve 'unlimited' to an address you cannot verify",
            "#   - trust an HTTPS padlock alone"
          ]
        }
      },
      {
        "h": "After a suspicious connection or signature",
        "p": [
          "If you only connected the wallet and rejected the signature, disconnect the session in the wallet's connected-sites list and close the tab. If a transaction or a permit was signed, the allowance or contract action may already be available to the attacker; revoke the approval through a known revoke tool and move remaining funds to a new wallet. Because the drain happens from the attacker's address, the block explorer shows it as a transfer from your wallet to theirs; no support line can reverse it.",
          "Report the incident to the protocol (their incident channel) and to the wallet's phishing report address. If a protocol's official account warns about a front-end attack, do not use the site until they confirm they have recovered the domain."
        ],
        "ul": [
          "<b>A right URL is not proof.</b> DNS hijack shows the genuine domain on the attacker's page.",
          "<b>Verify the contract.</b> Compare spender and router addresses with the protocol's documentation.",
          "<b>Hardware wallet helps.</b> The device screen shows the real contract and amount.",
          "<b>Revoke and move after a bad signature.</b> Remove the approval and create a fresh wallet."
        ],
        "warn": "A protocol never asks for your seed phrase to 'verify' or 'restore' wallets, even when its site is under an attack. Any page that requests the 12 or 24 words is not the protocol — close it and move funds if you already entered them."
      }
    ],
    "faq": [
      {
        "q": "What is a DNS hijack on a crypto site?",
        "a": "An attacker changes a domain's DNS records so the genuine domain name resolves to a server hosting a malicious copy of the site, often a wallet drainer. The address bar still shows the correct domain."
      },
      {
        "q": "How can I tell if a DeFi protocol's front-end was compromised?",
        "a": "Watch the wallet popup: a spender or contract address that differs from the protocol's known contracts, an unlimited approval, a seed-phrase prompt or a sudden 'new router' are warnings. Official protocol channels usually post an alert quickly."
      },
      {
        "q": "Does a bookmark protect me from a DNS hijack?",
        "a": "No. A bookmark points to the same hijacked domain, so it opens the malicious page too. Bookmarks protect against lookalike domains, not against compromised DNS."
      },
      {
        "q": "I signed a transaction on a hijacked site — can I get the funds back?",
        "a": "On-chain transfers are irreversible. Revoke any allowance through a known revoke tool, move remaining funds to a new wallet, and report the incident to the protocol and wallet vendor."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-punycode-homoglyph-domain-lookalike.html",
        "t": "Lookalike and punycode fake sites",
        "d": "The domain-based phishing that a DNS hijack bypasses."
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Revoke unlimited token approvals",
        "d": "Removing an allowance a drainer obtained from a compromised front-end."
      },
      {
        "h": "/qa/crypto-sec-walletconnect-unknown-dapp-request.html",
        "t": "WalletConnect unknown dApp request",
        "d": "Another way an attacker gets a wallet connection prompt in front of you."
      }
    ]
  },
  {
    "slug": "crypto-sec-walletconnect-unknown-dapp-request",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · WalletConnect",
    "question": "Is a WalletConnect request from an unknown dApp safe to approve?",
    "shortQ": "WalletConnect pairs a wallet with a dApp by QR code or deep link, and the wallet shows the dApp name, domain and icon before connecting: if you did not start the connection yourself — or the name and domain do not match the site you meant to use — reject it, because a scam page or a sent QR link can connect your wallet to an attacker's dApp that will then ask for a drainer signature",
    "title": "WalletConnect Request From Unknown dApp: Safe or Scam? | AutoCat",
    "desc": "WalletConnect asks the wallet to connect to a dApp by QR or deep link. If you did not initiate it or the domain does not match, reject: a connected dApp can request drainer signatures.",
    "keywords": "walletconnect scam, unknown dapp walletconnect, walletconnect qr phishing, walletconnect session revoke, malicious walletconnect dapp, walletconnect safe",
    "lede": "WalletConnect is a bridge that lets a wallet app talk to a website or another app without a browser extension: the dApp displays a QR code, the wallet scans it and a session is paired. Because pairing is just a QR code, an attacker can send one in a DM, put it on a fake page or replace a legitimate one. The wallet shows what is asking to connect — the dApp name, its domain and icon — before you approve.",
    "short": [
      {
        "b": "Pairing gives a session, not the keys.",
        "t": "A WalletConnect session lets the dApp send signature and transaction requests to your wallet; the wallet still asks for each one, so pairing alone cannot move funds."
      },
      {
        "b": "Check the dApp identity in the wallet.",
        "t": "The wallet's confirmation screen shows the dApp's name and domain; if it does not match the site you opened or you did not scan anything, reject the session."
      },
      {
        "b": "Sessions can be listed and revoked.",
        "t": "In the wallet's WalletConnect or connected-apps list, disconnect any session you do not recognise; a rogue session can keep sending requests until removed."
      }
    ],
    "blocks": [
      {
        "h": "How the pairing flow can be abused",
        "p": [
          "Normally you open a dApp in a desktop browser, click Connect Wallet, choose WalletConnect, and scan the QR code with your phone wallet. The wallet shows the dApp's identity from the pairing data, and both sides derive an encrypted session. An attacker can instead send you a WalletConnect QR in chat, embed one in a fake 'claim' page, or put up a page that mimics a real protocol but pairs to their own dApp.",
          "Once paired, the attacker's dApp can send any request a real dApp could: a permit or Permit2 signature, an approval to an unknown contract, or a login message. The wallet's popup will name the dApp the attacker chose — often the name of a well-known protocol — but the domain behind the session is what the attacker registered. Checking both the name and the domain on the wallet screen is what catches it."
        ],
        "table": {
          "head": [
            "Situation",
            "What the wallet shows",
            "What to do"
          ],
          "rows": [
            [
              "You scanned a QR on the dApp's own site",
              "The site's name and domain",
              "Approve; proceed to the transaction you wanted"
            ],
            [
              "QR or deep link received in a DM",
              "Unknown name or a weird domain",
              "Reject; nobody needs your wallet to 'verify' anything"
            ],
            [
              "Name says a known protocol, domain does not match",
              "Mismatch between name and domain",
              "Reject; it is an impersonation"
            ],
            [
              "You paired but did nothing",
              "Session active in the list",
              "Disconnect in the wallet's connected apps"
            ],
            [
              "Site asks to 'reconnect' after a change",
              "New session request",
              "Check the domain again before approving"
            ]
          ]
        }
      },
      {
        "h": "What to check before approving a session",
        "p": [
          "Read the dApp's domain on the wallet screen and compare it with the site you are actually using. Approve the session only for a connection you started from a page you trust. After connection, each request still needs approval: read the type (message or transaction), the contract, the amount and the expiry, as with any wallet signature request. A 'connect' is harmless on its own; the danger is in what you sign next.",
          "If you use a hardware wallet with WalletConnect, the device adds a confirmation of the transaction details, which is another screen an attacker's front-end cannot rewrite. For mobile-only wallets, rely on the wallet's decoding of the request."
        ],
        "code": {
          "lines": [
            "# WalletConnect session checklist:",
            "#   1) did I start this connection from the site I meant to use?",
            "#   2) wallet screen: dApp NAME and DOMAIN match the site?",
            "#   3) icon/name can be copied; the domain is the identifier",
            "#   4) after pairing, every request still needs your approval:",
            "#        - type: message vs transaction",
            "#        - spender/contract, amount, expiry",
            "#   5) unrecognised session? -> connected apps -> disconnect",
            "",
            "# reject any QR/link that arrived in a DM, email or airdrop page"
          ]
        }
      },
      {
        "h": "Cleaning up sessions after a mistake",
        "p": [
          "If you paired with something suspicious but did not sign or send anything, disconnect the session in the wallet's WalletConnect list and you are done. If you signed a typed-data request during the session, treat it as a permit: revoke the allowance and move funds to a new address. If a transaction was sent, the chain is final; revoke anything still open and stop using the compromised address.",
          "Also check the wallet's browser history or recently connected dApps for sites you do not remember. A session can stay active for weeks if not closed; the list view is the simplest audit and takes seconds."
        ],
        "ul": [
          "<b>Pairing is not a transfer.</b> It only lets the dApp request approvals.",
          "<b>Check the domain on the wallet.</b> Names and icons are easy to copy; the domain is not.",
          "<b>Never scan QR codes from DMs.</b> A pairing code from a stranger connects you to their dApp.",
          "<b>Revoke old sessions.</b> Disconnect anything you do not remember in connected apps."
        ],
        "warn": "Any message with a WalletConnect QR or 'verify wallet' link is a scam. A legitimate dApp shows its QR on its own site after you click Connect; nobody needs you to connect in order to receive a payment or an airdrop."
      }
    ],
    "faq": [
      {
        "q": "Is WalletConnect safe to use?",
        "a": "Yes when you pair from a dApp you opened yourself and check the dApp name and domain on the wallet screen. Each transaction or signature still requires your approval in the wallet."
      },
      {
        "q": "What can a malicious WalletConnect dApp do after I approve the session?",
        "a": "It can send signature and transaction requests to your wallet, but it cannot move funds without your approval. The risk is that you sign a drainer request the attacker sends after pairing."
      },
      {
        "q": "How do I disconnect a WalletConnect session?",
        "a": "Open the wallet's WalletConnect or connected-apps list and remove the session. That stops further requests from the dApp, though any signature already given stays valid on-chain."
      },
      {
        "q": "Someone sent me a WalletConnect QR code in a chat — should I scan it?",
        "a": "No. A QR from a stranger pairs your wallet to their dApp. Legitimate payments only need a wallet address, never a WalletConnect pairing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-qr-code-phishing-wallet.html",
        "t": "QR code phishing for wallets",
        "d": "How a QR code that opens a wallet prompt or a site can be used to phish."
      },
      {
        "h": "/qa/solana-walletconnect-session-expired-qr.html",
        "t": "WalletConnect session expired",
        "d": "Why a stale WalletConnect QR or session stops working."
      },
      {
        "h": "/qa/crypto-sec-sign-typed-data-message-phishing.html",
        "t": "Signing typed data message",
        "d": "What a connected dApp can ask you to sign and how to read it."
      }
    ]
  },
  {
    "slug": "crypto-sec-qr-code-phishing-wallet",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · QR Phishing",
    "question": "Can a QR code in an email or a sticker steal crypto? How do I check before scanning?",
    "shortQ": "A QR code is only text — an address, a WalletConnect pair or a web link — so an attacker can put a fake one on a payment counter, paste it over a real one, or send it in an email or DM: scan only codes you can see are the merchant's own, read the wallet's preview of the decoded address or link before confirming, and never scan a QR that promises an airdrop or 'verification'",
    "title": "QR Code Phishing Wallets: How Scammers Use QR Codes | AutoCat",
    "desc": "A QR code is just text and can be swapped or sent by DM. The wallet preview shows the decoded address or link, so check it before sending or connecting anything.",
    "keywords": "qr code phishing crypto, fake qr code payment, qr code scam wallet, malicious qr code airdrop, wallet qr scanner scam, qr code sticker scam",
    "lede": "Crypto payments love QR codes because an address is long and easy to mistype. The weakness is that a QR is a picture of text anyone can copy: a sticker over a shop's code, a code in a phishing email, or a 'claim airdrop' code in a DM all decode to whatever the attacker chose. The defence is to see the decoded result in the wallet before it is used.",
    "short": [
      {
        "b": "A QR is just encoded text.",
        "t": "It can hold a wallet address, a WalletConnect pairing request or a web link — the wallet decodes it and shows a preview; what that preview says is the truth, not what the page claims."
      },
      {
        "b": "Physical codes are easy to swap.",
        "t": "A sticker over the merchant's printed code or a laminated sign on the counter changes the recipient; check the name shown and confirm the address with the person taking payment."
      },
      {
        "b": "Unsolicited QRs are bait.",
        "t": "A 'free airdrop', 'verify your wallet' or 'restore your account' QR in an email or DM leads to a phishing site or a WalletConnect pairing, not a payment."
      }
    ],
    "blocks": [
      {
        "h": "Where QR scams appear",
        "p": [
          "In person: a scammer places their own QR over a shop, café or parking meter code. If you scan it and send crypto, the money goes to them. Online: phishing emails and social posts show a QR 'to verify your wallet' or 'claim the airdrop', which opens a drainer page or initiates a WalletConnect session. The rise in phone-only wallets, which scan QRs instead of pasting addresses, also means a QR from a DM or tweet can open a transaction prompt directly.",
          "The delivery mechanisms differ but the defence is the same: the wallet decodes the QR and presents either an address with a name, a dApp connection prompt or a web link. Stop at that preview and read it."
        ],
        "table": {
          "head": [
            "QR came from",
            "What it may decode to",
            "Safe approach"
          ],
          "rows": [
            [
              "Shop counter sticker",
              "An address for payment",
              "Check the wallet's address preview; compare with the merchant's screen"
            ],
            [
              "Email 'verify wallet'",
              "A phishing site link",
              "Do not scan; open the exchange or wallet app directly"
            ],
            [
              "DM 'claim airdrop'",
              "WalletConnect pairing or drainer site",
              "Do not scan; a real airdrop never needs a QR from a stranger"
            ],
            [
              "Friend's message",
              "A different address than expected",
              "Confirm the address with the friend by voice"
            ],
            [
              "Exchange deposit QR",
              "Address with memo embedded",
              "Compare with the exchange Deposit page before sending"
            ]
          ]
        }
      },
      {
        "h": "How to check a QR before money leaves",
        "p": [
          "Scan the QR with the wallet's built-in scanner and look at the decoded result: for a payment, the wallet shows the address (and often a checksum/colored preview) before you confirm. Compare the first and last characters with the address you expected — or better, with the code the merchant displays. For a link, check that the domain in the preview is the official one and not lookalike; a QR that opens a browser should not be used for connecting a wallet unless it is a site you checked.",
          "For large payments, prefer pasting the address from a verified source or asking the merchant for a fresh code. If the merchant's QR changes just after you scan, that is a red flag. Never confirm a payment from a QR code you received without an explanation of who and why."
        ],
        "code": {
          "lines": [
            "# QR check before confirming:",
            "#   1) what did the wallet decode?",
            "#        - an address? compare first/last characters",
            "#        - a website? check exact domain (last two labels)",
            "#        - a WalletConnect pairing? -> only if you started it",
            "#   2) in person: is the printed code covered by a sticker?",
            "#   3) large amount: confirm the address with the payee aloud",
            "#   4) never scan a 'verify' or 'airdrop' QR from email/DM",
            "",
            "# if the decoded address differs from what the page shows,",
            "# cancel: the QR is the attacker's, the page is only text"
          ]
        }
      },
      {
        "h": "If you already scanned",
        "p": [
          "Scanning a QR alone does nothing until you confirm something in the wallet. If it opened a phishing site, close the tab; do not connect or type a seed. If it started a WalletConnect session, disconnect it in the connected-apps list. If you sent a payment to the decoded address and it was wrong, the transfer is final; report it to the platform and the police, and keep the address and tx hash.",
          "For a shop payment gone to a swapped QR, tell the merchant immediately so they can warn other customers and file a report; keep the photo of the QR sticker as evidence. Prevention stays the priority: wallets show the decoded address for that reason, so read it rather than pressing confirm by reflex."
        ],
        "ul": [
          "<b>Read the decoded preview.</b> The wallet shows the address or link the QR really contains.",
          "<b>Look for stickers.</b> A code pasted over another is the classic in-person swap.",
          "<b>Unsolicited means no.</b> A QR in an email or DM for airdrops or verification is bait.",
          "<b>Confirm big amounts aloud.</b> Compare the address with the payee's own screen."
        ],
        "warn": "No legitimate wallet or exchange ever asks you to scan a QR code from an email to 'verify' or 'unlock' your account. Scanning such a code can open a drainer page or a WalletConnect session controlled by the attacker."
      }
    ],
    "faq": [
      {
        "q": "Can scanning a QR code steal my crypto?",
        "a": "Scanning alone only decodes the QR. It becomes risky if you approve the transaction, signature or WalletConnect session it produces. The wallet shows a preview before that, so read the decoded address or link."
      },
      {
        "q": "How do scammers use QR codes at shops?",
        "a": "They place their own QR code over the merchant's real one. A customer who scans and pays without checking the decoded address sends the funds to the scammer instead of the shop."
      },
      {
        "q": "Are QR codes in emails safe to scan?",
        "a": "Treat a QR from an unsolicited email as a link in disguise. It usually opens a phishing page or a wallet connection prompt. Open the official app instead and ignore the code."
      },
      {
        "q": "What should I do if I sent crypto to a QR code that was a scam?",
        "a": "The on-chain transfer is final. Keep the scammer's address, the QR photo and the transaction hash, report to the police and the platform involved, and warn the merchant if the code was at a shop."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-walletconnect-unknown-dapp-request.html",
        "t": "WalletConnect unknown dApp request",
        "d": "A QR code often pairs a wallet with a dApp — check the domain it belongs to."
      },
      {
        "h": "/qa/crypto-sec-punycode-homoglyph-domain-lookalike.html",
        "t": "Lookalike domains",
        "d": "Checking the exact domain a QR opens before connecting a wallet."
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "Sent to the wrong address",
        "d": "Why a crypto payment to a wrong address is usually unrecoverable."
      }
    ]
  },
  {
    "slug": "crypto-sec-clickfix-fake-captcha-command",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Malware",
    "question": "A site told me to paste a command to prove I'm human — is that a crypto malware trick?",
    "shortQ": "Yes: the ClickFix fake CAPTCHA shows a human-verification page that tells you to paste a copied command into the Windows Run dialog or a terminal; the command downloads an infostealer that grabs wallet extension data, seed phrases and browser passwords — close the page, because no real captcha ever asks you to run a command.",
    "title": "Fake CAPTCHA Asking to Run a Command (ClickFix) | AutoCat",
    "desc": "ClickFix is a fake human-verification page that tells you to paste a copied command into the Run dialog or terminal. The command installs an infostealer targeting wallets.",
    "keywords": "clickfix fake captcha, paste command verify human, win+r ctrl+v scam, fake captcha malware crypto, paste command terminal steal wallet, infostealer fake captcha",
    "lede": "The page tells you 'verify you are human', then says to press Win+R (or open Terminal on a Mac), paste what was already copied to your clipboard and press Enter. The command it places on the clipboard downloads a script from the internet and runs it. That script is usually an infostealer built to collect browser passwords, session cookies, wallet extension data and files that can contain seed phrases.",
    "short": [
      {
        "b": "No real verification runs local commands.",
        "t": "A captcha or Cloudflare check happens in the browser. Any page asking for Windows Run, PowerShell, Terminal or 'paste to verify' is malware."
      },
      {
        "b": "The clipboard is the delivery.",
        "t": "The page copies a command to your clipboard while you click the button; pressing Win+R and Ctrl+V then runs it with your user rights."
      },
      {
        "b": "The payload targets crypto wallets.",
        "t": "Infostealers search browser extension data, password stores, wallet folders, clipboard and text files for seed phrases and private keys, then send them to the attacker."
      }
    ],
    "blocks": [
      {
        "h": "What the page looks like and what it actually does",
        "p": [
          "Variants show a Cloudflare-style checkbox that never completes and then a pop-up with a button 'I'm not a robot' — click it and the text says to press Win+R, type Ctrl+V and hit Enter. Some versions walk you through a fake 'verification code' or show a terminal animation. On macOS the instruction is to open Terminal and paste. The command often starts with a PowerShell one-liner that downloads a file from a domain and runs it, or a shell curl pipe.",
          "Once run, the script may remove the fake page and remain quiet. Infostealers exfiltrate browser data: saved logins, cookies for exchange sessions, wallet extensions such as MetaMask or Phantom, local wallet files (wallet.dat, keystores), the clipboard, and notes or text files that may hold recovery phrases. Because the attacker gets the session cookies too, they can sign in to accounts even with 2FA."
        ],
        "table": {
          "head": [
            "What the fake page asks",
            "Real captcha ever does this?",
            "What it actually does"
          ],
          "rows": [
            [
              "Press Win+R, Ctrl+V, Enter",
              "No",
              "Runs a downloaded PowerShell script"
            ],
            [
              "Open Terminal and run a command",
              "No",
              "macOS/Linux version of the same stealer"
            ],
            [
              "Disable antivirus before verifying",
              "No",
              "Stops the machine from catching the payload"
            ],
            [
              "Paste a code into a 'verification box'",
              "No",
              "Decodes a hidden command for you to run"
            ],
            [
              "Check the box and wait",
              "Yes, that is a normal captcha",
              "Nothing else is needed; never run a command"
            ]
          ]
        }
      },
      {
        "h": "What to do if you already ran it",
        "p": [
          "Disconnect the machine from the internet first so the stealer cannot finish uploading or fetch more payloads. From a different, clean device, move all funds out of any wallets that were on the machine to brand-new wallets with new seed phrases; do not reuse the old seed. Change passwords for email, exchanges and anything saved in the browser from the clean device, and revoke active sessions and API keys on the exchanges. On the infected machine, assume it is compromised: reinstall the operating system rather than trusting an antivirus clean-up.",
          "If you only saw the page and closed it without pasting or running the command, nothing happened; the clipboard content is harmless unless you run it. Clear the clipboard if you want, but the important action is to not press Win+R and paste."
        ],
        "code": {
          "lines": [
            "# if the command was RUN:",
            "#   1) disconnect from the network immediately",
            "#   2) from a CLEAN device, move wallet funds to NEW wallets",
            "#        (new seed phrase - never reuse the old one)",
            "#   3) change email / exchange passwords and revoke sessions",
            "#   4) revoke exchange API keys and check withdrawal history",
            "#   5) reinstall the operating system on the infected PC",
            "",
            "# if you only CLOSED the page (did not paste/run):",
            "#   nothing happened; do not run the clipboard command",
            "",
            "# rule: real captchas never ask you to run a command"
          ]
        }
      },
      {
        "h": "Why faking a captcha works so well",
        "p": [
          "People have been trained to expect a 'checking your browser' pause and to click whatever it says to get to a download or a video. The instruction looks technical enough to seem normal, and the clipboard is already filled, making it a single click plus Enter. Sites hosting pirated software, free downloads, streaming pages and fake PDF or video links commonly use the trick.",
          "The defence is a simple rule: a browser check never needs the operating system. If a page asks you to open Run or Terminal, close the tab. Keep browser extensions to a minimum, use a password manager rather than the browser's saved passwords, and keep the seed phrase off the computer entirely so an infostealer cannot find it."
        ],
        "ul": [
          "<b>No commands for captchas.</b> If a page wants Win+R or Terminal, it is malware.",
          "<b>Close and do not test.</b> Curious pasting is the whole attack.",
          "<b>After a run: new wallets and a clean device.</b> Assume everything on the PC is stolen.",
          "<b>Keep seeds off computers.</b> A seed that was never typed into the machine cannot be stolen by a stealer."
        ],
        "warn": "Some versions make the fake captcha part of a fake download page for a video, a game or a PDF. Anything that tells you to disable antivirus or run a command before continuing is malicious; close the page and get the file from the official source."
      }
    ],
    "faq": [
      {
        "q": "Is it real when a site says 'press Win+R, paste and press Enter to verify'?",
        "a": "No. That is the ClickFix attack. No legitimate captcha or browser check asks you to open the Run dialog or a terminal; the pasted command downloads and installs an infostealer."
      },
      {
        "q": "What happens if I ran the fake captcha command?",
        "a": "The script usually installs an infostealer that takes browser passwords, session cookies and wallet data. Disconnect the PC, move funds to new wallets from a clean device, change passwords, revoke exchange sessions and API keys, and reinstall the operating system."
      },
      {
        "q": "I closed the page without the command — am I safe?",
        "a": "Yes. Nothing happened until you pasted and ran the command. The clipboard text is harmless unless executed; just close the tab."
      },
      {
        "q": "How can I tell a real Cloudflare check from a fake one?",
        "a": "A real check is an interactive verification inside the page that completes by itself; it never asks you to leave the browser, open a terminal, disable antivirus or paste a command."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-malicious-usb-device-crypto.html",
        "t": "Malicious USB device and wallets",
        "d": "Another delivery route for malware aimed at crypto wallets."
      },
      {
        "h": "/qa/crypto-clipboard-hijacker-malware-address.html",
        "t": "Clipboard hijacker address swap",
        "d": "How clipboard-aware malware can change the address you copy."
      },
      {
        "h": "/qa/crypto-sec-browser-cpu-cryptojacking.html",
        "t": "Browser CPU cryptojacking",
        "d": "The less destructive end of browser-based crypto malware."
      }
    ]
  },
  {
    "slug": "crypto-sec-google-authenticator-cloud-sync",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · 2FA Apps",
    "question": "Is it safe to let Google Authenticator sync my 2FA codes to my Google account?",
    "shortQ": "Google Authenticator's cloud sync stores your TOTP secrets in your Google account so codes survive a lost phone, but that also means whoever compromises that Google account can generate your exchange 2FA codes — for high-value accounts use a passkey or hardware security key on the Google account, or an authenticator that is not tied to your main email, and keep the backup codes offline",
    "title": "Google Authenticator Cloud Sync: Safe for Exchange 2FA? | AutoCat",
    "desc": "Google Authenticator cloud sync backs up TOTP secrets to your Google account. It protects against a lost phone but exposes codes if the Google account is taken over.",
    "keywords": "google authenticator cloud sync safe, authenticator backup google account, 2fa cloud sync risk, exchange 2fa backup, authenticator lost phone, totp sync security",
    "lede": "Since 2023 Google Authenticator can sync its entries to your Google account, so a new phone restores the codes instead of leaving you locked out of every account. For most people that is a gain. For an account holding crypto, the trade-off is direct: the code generator and the email that can reset passwords move under the same login, so one compromised Google account unlocks both.",
    "short": [
      {
        "b": "Sync backs up the secrets, not just the codes.",
        "t": "It uploads the TOTP seeds encrypted under the Google account so the app can regenerate codes on another phone; in the wrong hands, those seeds are every 2FA code you have."
      },
      {
        "b": "It stops a phone loss from locking you out.",
        "t": "Without sync or backup codes, a lost or wiped phone means a 2FA reset at each exchange, which takes days and freezes withdrawals."
      },
      {
        "b": "Separate high-value 2FA from your email.",
        "t": "For exchange and wallet accounts, use a security key or passkey where supported, or an authenticator not tied to the main email, and keep the backup codes offline."
      }
    ],
    "blocks": [
      {
        "h": "What cloud sync actually stores",
        "p": [
          "An authenticator entry is a shared secret (the QR code's content) plus an issuer and account label. Cloud sync encrypts those entries and stores them in your Google account so a new Android or iOS device signed into the same account can restore them. The sync is optional; in the app's settings you can turn it on or off and see which accounts are being synced. If you never signed in, the entries stay only on the device and disappear with it.",
          "The risk is the same as any backup tied to a login: if an attacker gets into the Google account — through a stolen session cookie, a phishing page or a password reused elsewhere — they can read or restore the authenticator entries and generate your codes. Email takeover is already the first step of many account takeovers; syncing 2FA to that same email removes the second lock."
        ],
        "table": {
          "head": [
            "Setup",
            "Survives lost phone",
            "Exposure if main email is hacked",
            "Verdict"
          ],
          "rows": [
            [
              "Google Authenticator with cloud sync on",
              "Yes",
              "Codes for every synced account exposed",
              "Convenient, weak for high-value exchange"
            ],
            [
              "Google Authenticator without sync, backup codes saved offline",
              "No, but backup codes restore",
              "No code exposure",
              "Good balance if codes are printed"
            ],
            [
              "Separate authenticator app with encrypted backup",
              "Yes if backup kept",
              "Depends on the app's backup passphrase",
              "Stronger separation"
            ],
            [
              "Hardware security key / passkey (FIDO2)",
              "Yes, a spare key",
              "Phishing-resistant",
              "Best when the exchange supports it"
            ],
            [
              "SMS 2FA",
              "Yes (SIM)",
              "SIM swap, phishing",
              "Weakest; avoid for exchanges"
            ]
          ]
        }
      },
      {
        "h": "Configuring it for a crypto account",
        "p": [
          "Protect the Google account itself with a passkey or hardware security key and strong 2FA, so possession of the email needs something physical. Turn on Advanced Protection if you can live without third-party app access. Then decide per risk: if you want authenticator sync for convenience, keep the highest-value exchange accounts in a separate authenticator with its own encrypted backup, or on a security key if the exchange offers FIDO2/passkey login.",
          "Also use the exchange's own recovery options — a security key registered to the exchange, the exchange's backup codes printed offline, and a trusted device. Google Authenticator's cloud sync is one backup; it should not be the only one for an account holding meaningful funds."
        ],
        "code": {
          "lines": [
            "# checking what your authenticator is doing:",
            "#   Google Authenticator -> Settings -> see account signed in",
            "#   cloud sync toggle on/off; list of synced entries",
            "",
            "# stronger layout for exchange 2FA:",
            "#   1) hardware security key / passkey on email + exchange",
            "#   2) TOTP authenticator separate from the main email",
            "#      with its own encrypted backup passphrase",
            "#   3) exchange backup codes printed and stored offline",
            "#   4) spare security key kept in a safe place",
            "",
            "# never:",
            "#   - store the backup codes in the same Google account",
            "#   - sync the exchange TOTP to the email you use for resets"
          ]
        }
      },
      {
        "h": "If the Google account is compromised",
        "p": [
          "Change the Google password and revoke sessions from a trusted device; check the Authenticator sync list and remove devices you do not recognise. Then secure the exchanges: reset their passwords, regenerate 2FA secrets (because the old seeds were in the synced app), revoke API keys, check withdrawal address lists and ensure the anti-phishing code is still yours. Because the attacker may have seen codes in real time, also cancel any pending withdrawal and check recent login history.",
          "If your codes were never synced and the phone is simply lost, the backup codes are the fastest way back in; without them you face each exchange's 2FA reset and its waiting period. That is why printing the backup codes at setup is worth the small inconvenience."
        ],
        "ul": [
          "<b>Sync is a trade-off.</b> It survives a lost phone but puts the TOTP seeds in the Google account.",
          "<b>Harden the email first.</b> A passkey or hardware security key on the Google account protects every synced entry.",
          "<b>Separate the high-value accounts.</b> Use a different authenticator, key or passkey for exchange logins.",
          "<b>Print backup codes.</b> Offline codes recover access without depending on any cloud."
        ],
        "warn": "If your Google account is taken over, assume every exchange 2FA you synced to it is exposed. Reset the exchange passwords and regenerate their 2FA secrets, not just the Google password."
      }
    ],
    "faq": [
      {
        "q": "Is Google Authenticator cloud sync safe for crypto exchanges?",
        "a": "It is convenient and encrypted, but it ties your 2FA secrets to your Google account. If that account is compromised, the codes can be generated. For high-value exchanges use a security key or passkey, or a separate authenticator not tied to your main email."
      },
      {
        "q": "Can I turn cloud sync off in Google Authenticator?",
        "a": "Yes. In the app's settings you can disable sync; entries then stay on that device only. Save the exchange backup codes offline before relying on device-only storage."
      },
      {
        "q": "What happens to my exchange 2FA if I lose my phone?",
        "a": "If the entries were synced, sign in to the same account on a new phone and restore them. If not, use your backup codes; without either, each exchange's 2FA reset process with identity verification and a waiting period applies."
      },
      {
        "q": "What is stronger than an authenticator app for exchange login?",
        "a": "A hardware security key or passkey (FIDO2) is phishing-resistant and does not rely on a 6-digit code. Use one for both the email account and the exchange where the venue supports it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-2fa-backup-codes-lost.html",
        "t": "Lost 2FA and backup codes",
        "d": "What recovery looks like when the authenticator is gone with no backup."
      },
      {
        "h": "/qa/crypto-cex-authenticator-code-invalid-time.html",
        "t": "Authenticator code invalid or expired",
        "d": "Why an authenticator code can fail even when the secret is right."
      },
      {
        "h": "/qa/crypto-sec-passkey-security-key-exchange.html",
        "t": "Passkeys and security keys for exchanges",
        "d": "The phishing-resistant alternative to an authenticator app."
      }
    ]
  },
  {
    "slug": "crypto-sec-sms-2fa-exchange-risk",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · 2FA",
    "question": "Is SMS 2FA safe for a crypto exchange account?",
    "shortQ": "SMS codes are better than a password alone but the weakest second factor: a SIM swap, a message intercepted or a phishing page that relays the code live can beat them — use an authenticator app or a hardware security key/passkey for the exchange, turn on your carrier's SIM-swap protection, and keep SMS only if the venue forces it for withdrawals",
    "title": "Is SMS 2FA Safe for Crypto Exchanges? SIM Swap Risk | AutoCat",
    "desc": "SMS 2FA is the weakest second factor: a SIM swap or live phishing page can intercept the code. Use an authenticator app or security key for exchanges instead.",
    "keywords": "sms 2fa exchange safe, sim swap crypto exchange, sms two factor authentication risk, exchange sms code hacked, authenticator vs sms, sim swap protection crypto",
    "lede": "Text-message codes feel like strong security, but the mobile network is not built to keep a code secret from someone who can convince a carrier that they are you. A SIM swap moves your number to an attacker's phone in minutes; a phishing site can ask for the code and use it while it is valid. SMS is a useful last line for some venues, but it should not be the main lock on an exchange account.",
    "short": [
      {
        "b": "A SIM swap takes the number.",
        "t": "With enough personal data a fraudster persuades the carrier to issue a replacement SIM or eSIM, and from then on the login and withdrawal codes go to their phone."
      },
      {
        "b": "Codes can be relayed live.",
        "t": "A fake exchange login page asks for your password, then asks for the SMS code and uses it within its 30-second validity while keeping you on the page with an error."
      },
      {
        "b": "Authenticator and keys are stronger.",
        "t": "TOTP codes generated on your device and FIDO2 security keys or passkeys are not tied to the mobile number; the key is bound to the exchange's origin and resists phishing."
      }
    ],
    "blocks": [
      {
        "h": "Why SMS codes fail to a determined attacker",
        "p": [
          "SMS is delivered over a network the carrier controls and can be reissued to another subscriber with enough identity information. Fraudsters collect a victim's name, birth date, address and last digits of the phone from data breaches and social media, then walk into a carrier store or call support to 'replace a lost SIM'. The exchange sends a code to the number; the attacker receives it. A different route is intercepting the message through a compromised number or a phone clone.",
          "Phishing does not even need the carrier: the fake exchange page asks for your password and the SMS code in real time and tries them instantly. The page shows an error so you try again, or says your account is locked. Any second factor that can be copied by someone receiving it can be beaten by a page asking for it."
        ],
        "table": {
          "head": [
            "Second factor",
            "Resists SIM swap",
            "Resists phishing page",
            "Notes"
          ],
          "rows": [
            [
              "SMS code",
              "No",
              "No (relayable)",
              "Use only when the venue forces it"
            ],
            [
              "Email code",
              "Yes",
              "No (mail can be read)",
              "Not much better than SMS"
            ],
            [
              "Authenticator app (TOTP)",
              "Yes",
              "Partly (code can be relayed)",
              "Much stronger than SMS"
            ],
            [
              "Hardware security key / passkey (FIDO2)",
              "Yes",
              "Yes (origin-bound)",
              "Best; register two keys"
            ],
            [
              "Backup codes (offline)",
              "Yes",
              "Yes",
              "Use when other factors are lost"
            ]
          ]
        }
      },
      {
        "h": "Moving an exchange account off SMS",
        "p": [
          "In the exchange's security settings enable an authenticator app or a security key as the primary 2FA and check whether SMS can be disabled for logins or withdrawals. Some venues still require a phone number on file for recovery or for a withdrawal confirmation, and that is fine — the aim is that the code does not decide whether the login succeeds. Register a second security key and print the backup codes before you disable SMS, so losing one device does not lock you out.",
          "Protect the number itself: ask the carrier to add a port-out PIN or SIM-swap protection and a note that no number changes can be made without visiting a store with ID. Use a unique email address and a strong password so the reset path is not the weak link either."
        ],
        "code": {
          "lines": [
            "# checklist to leave SMS as primary 2FA:",
            "#   1) buy two hardware security keys (or set up a passkey),",
            "#      one stored in a safe place as a backup",
            "#   2) register both on the exchange and confirm both work",
            "#   3) enable the authenticator app as backup TOTP",
            "#   4) print backup codes offline",
            "#   5) disable SMS for login/withdrawals if the exchange allows",
            "#   6) ask your carrier for a port-out PIN / SIM-swap lock",
            "#   7) update the phone number only while logged in and confirmed",
            "",
            "# if the venue forces SMS for some action,",
            "#   keep the number protected and the account otherwise locked down"
          ]
        }
      },
      {
        "h": "If your number has been swapped",
        "p": [
          "Act in this order: contact the carrier to get the number back and ask for a port-out lock; from a clean device log in to the exchange through a passkey, password and authenticator (the attacker may have changed the password), or use the official account recovery; check the exchange for unauthorized withdrawals, new address whitelist entries and new API keys; report to the police because SIM swap is a crime. Bank and email accounts tied to the number need the same treatment.",
          "If the exchange does not allow you in, call its official support number from the website and explain the SIM swap with the carrier's record; ask for a security freeze on the account until identity is re-verified. In Korea the carrier, police (112) and exchange fraud teams handle the number and account reports respectively."
        ],
        "ul": [
          "<b>Do not rely on SMS alone.</b> Add an authenticator or security key as the primary 2FA.",
          "<b>Register two keys.</b> A lost key with no backup means the venue's long reset process.",
          "<b>Lock the number.</b> Ask the carrier for a port-out PIN or SIM-swap protection.",
          "<b>Act fast after a swap.</b> Recover the number, secure the exchange and bank, report to the police."
        ],
        "warn": "No exchange employee will ask you to read an SMS or authenticator code to them. Anyone who asks for a code — even with your name, account number and a realistic reason — is attempting a takeover."
      }
    ],
    "faq": [
      {
        "q": "Is SMS 2FA safe enough for a crypto exchange?",
        "a": "It is better than nothing but the weakest second factor. A SIM swap or a live phishing page can intercept the code, so use an authenticator app or a hardware security key or passkey as the primary factor."
      },
      {
        "q": "What is a SIM swap and how does it beat SMS 2FA?",
        "a": "A fraudster convinces the carrier to move your phone number to a SIM or eSIM they control. All SMS codes then go to their phone, including exchange login and withdrawal codes."
      },
      {
        "q": "Can I disable SMS 2FA on my exchange?",
        "a": "Many exchanges let you make an authenticator app or security key the primary factor and disable SMS for logins, though some still require a phone number for withdrawal confirmations. Accept that if the venue requires it and keep the number protected."
      },
      {
        "q": "What is stronger than SMS for crypto security?",
        "a": "A hardware security key or passkey using FIDO2 is the strongest: it is bound to the exchange's domain, so phishing pages cannot use it, and it is not tied to your phone number."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sim-swap-sms-2fa-recovery-lock.html",
        "t": "SIM swap and exchange account lock",
        "d": "How one Korean-scale exchange recovery looks after a SIM swap."
      },
      {
        "h": "/qa/crypto-sec-passkey-security-key-exchange.html",
        "t": "Passkeys and security keys for exchanges",
        "d": "Setting up phishing-resistant login on a crypto venue."
      },
      {
        "h": "/qa/crypto-sec-2fa-code-share-phishing.html",
        "t": "2FA code sharing phishing",
        "d": "Why reading a code to a caller hands over your account."
      }
    ]
  },
  {
    "slug": "crypto-sec-passkey-security-key-exchange",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Passkeys",
    "question": "Should I use a passkey or security key to log in to my crypto exchange?",
    "shortQ": "Yes, where the exchange supports FIDO2/WebAuthn: a security key or passkey signs a challenge bound to the exchange's exact domain, so a phishing site cannot reuse it and SIM swaps do not touch it — register two keys (one spare in a safe), keep backup codes offline, and note a passkey synced via iCloud or Google is weaker than a separate hardware key.",
    "title": "Passkeys and Security Keys for Crypto Exchanges | AutoCat",
    "desc": "A passkey or hardware security key signs a challenge bound to the exchange's domain, resisting phishing and SIM swaps. Register two keys and keep backup codes.",
    "keywords": "passkey crypto exchange, hardware security key yubikey exchange, fido2 exchange login, security key vs authenticator app, passkey phishing resistant, exchange passkey recovery",
    "lede": "A password can be typed into the wrong site and a code can be read to a caller; a FIDO2 security key or passkey does neither. It completes a challenge using the exact website address the browser is showing, so the credential simply does not work on a lookalike domain. Exchanges that support it add a factor that resists both phishing and SIM swaps, and most let you register several keys for backup.",
    "short": [
      {
        "b": "Bound to the domain.",
        "t": "The key creates a credential for the exchange's origin; a phishing site at another address gets no response because the browser will not use the credential there."
      },
      {
        "b": "Not tied to a phone number.",
        "t": "A hardware key in your pocket or a passkey on your device does not depend on SMS, so a SIM swap does not touch it."
      },
      {
        "b": "Register two and keep backup codes.",
        "t": "A security key, a spare kept in a safe place and printed backup codes mean losing one item does not lock you out of the account."
      }
    ],
    "blocks": [
      {
        "h": "How a security key differs from an authenticator code",
        "p": [
          "An authenticator app and SMS both produce a short code that a user types anywhere — including into a phishing site that relays it. A FIDO2 security key (a USB/NFC token such as a YubiKey) or a passkey (stored on a phone, computer or password manager) performs a challenge-response tied to the exchange's domain and the browser checks the origin. There is no code to type or read out; the user confirms with a tap or a biometric.",
          "Exchanges such as Coinbase, Kraken, Binance and others offer security keys or passkeys for login and sometimes for withdrawals. The support varies; a venue that offers a security key for login may still ask for a code or email confirmation for withdrawals, so combine it with the exchange's other settings rather than assuming it covers everything."
        ],
        "table": {
          "head": [
            "Method",
            "Phishing resistant",
            "SIM swap proof",
            "Recovery if lost"
          ],
          "rows": [
            [
              "Hardware security key (USB/NFC)",
              "Yes",
              "Yes",
              "Register a second key; backup codes"
            ],
            [
              "Device passkey (platform synced)",
              "Yes for origin, sync adds cloud risk",
              "Yes",
              "Sign in on another signed-in device; backup key"
            ],
            [
              "Authenticator app TOTP",
              "Partly",
              "Yes",
              "Backup codes or reset process"
            ],
            [
              "Email code",
              "No",
              "Yes",
              "Email account takeover risk"
            ],
            [
              "SMS code",
              "No",
              "No",
              "Carrier support, SIM-swap lock"
            ]
          ]
        }
      },
      {
        "h": "Setting up two keys and a backup path",
        "p": [
          "Buy two compatible security keys (USB-A/USB-C/NFC depending on your devices) and register both in the exchange's security settings while logged in, testing each one to confirm it works. Print the exchange's backup codes and store them offline with your other paper backups. If you use a passkey instead, know where it lives: a device-bound passkey on your phone and a hardware key in a safe place are two independent factors; two passkeys both synced to the same iCloud or Google account are not.",
          "Register the keys one at a time and name them clearly in the exchange's list ('MacBook YubiKey', 'spare in safe') so a future audit shows which is which. When a device is lost, remove only that device's key and keep the spare active."
        ],
        "code": {
          "lines": [
            "# setup order:",
            "#   1) buy two compatible hardware security keys",
            "#        (USB-C + NFC for phone, or USB-A for a laptop)",
            "#   2) in exchange Security -> register key #1, test login",
            "#   3) register key #2, keep it in a safe place",
            "#   4) print the exchange backup codes and store offline",
            "#   5) disable weaker factors (SMS) if the venue allows",
            "#   6) name each key in the list",
            "",
            "# recovery plan:",
            "#   lost key #1 -> remove it, use key #2 or backup codes",
            "#   both keys lost -> exchange identity recovery process",
            "",
            "# if the passkey is synced to iCloud/Google,",
            "#   treat that cloud account as part of the security"
          ]
        }
      },
      {
        "h": "What the key does and does not protect",
        "p": [
          "A security key makes a phishing login page useless and removes the SIM-swap route, but it does not stop a transaction you approve in your own wallet, a malicious browser extension draining your wallet, or an exchange account already logged in on a compromised device. Keep the device clean, use the exchange's withdrawal whitelist and anti-phishing code, and keep wallet keys on the hardware wallet rather than in a browser.",
          "Also remember that a security key is not used with every app: if you install a new browser or move to a new computer, register it at the exchange from an existing login. A spare key in a safe place is what lets you log in if the usual one is lost or damaged."
        ],
        "ul": [
          "<b>Bound to the domain.</b> The key works only for the exchange's real address, not a lookalike.",
          "<b>Two keys, one in a safe.</b> Losing the only key leads to a long identity recovery.",
          "<b>Backup codes offline.</b> Keep the printed codes beside the spare key or in another safe place.",
          "<b>Check where a passkey lives.</b> A synced passkey inherits the security of the cloud account."
        ],
        "warn": "A security key only helps when the login page is on the genuine exchange domain you typed yourself. If a site asks you to use a key on an address you did not expect, the browser's domain check is the last defense — read the URL before tapping."
      }
    ],
    "faq": [
      {
        "q": "What is a passkey or security key on a crypto exchange?",
        "a": "It is a FIDO2/WebAuthn credential stored on a hardware token or a device. When you log in, the browser asks the key to sign a challenge for the exchange's exact domain, which a phishing site on another domain cannot use."
      },
      {
        "q": "Is a security key safer than an authenticator app?",
        "a": "Yes for phishing: TOTP codes can be typed into a fake site and relayed, while a security key refuses to answer for the wrong domain. An authenticator is still far better than SMS for venues that do not support keys."
      },
      {
        "q": "What if I lose my security key?",
        "a": "Use the second key you registered or the printed backup codes. If both are lost, you have to go through the exchange's identity recovery process. Always register two keys and keep one in a safe place."
      },
      {
        "q": "Are passkeys synced to iCloud or Google safe?",
        "a": "They resist phishing, but if the synced cloud account is compromised or the devices sharing it are, the passkey can be used. For large balances keep at least one hardware key outside any cloud sync."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-sms-2fa-exchange-risk.html",
        "t": "SMS 2FA and SIM swap risk",
        "d": "Why a phone-number-based code is the factor to replace."
      },
      {
        "h": "/qa/crypto-sec-google-authenticator-cloud-sync.html",
        "t": "Authenticator cloud sync risk",
        "d": "How an authenticator's cloud backup ties 2FA to your email account."
      },
      {
        "h": "/qa/crypto-cex-2fa-backup-codes-lost.html",
        "t": "Lost 2FA and backup codes",
        "d": "The recovery path when every second factor is gone."
      }
    ]
  },
  {
    "slug": "crypto-sec-address-poisoning-invoice-history",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Address Poisoning",
    "question": "Why does a lookalike address appear in my transaction history, and could it redirect a payment?",
    "shortQ": "Address poisoning sends a zero-value or tiny transfer from an address sharing the first and last characters with one of yours, so the fake sits in your transaction history: when you later copy an address from history to pay an invoice, you may pick the attacker's — copy the payee address from the invoice itself and compare the whole string, not just the ends.",
    "title": "Address Poisoning: Lookalike Address in History | AutoCat",
    "desc": "Address poisoning sends a zero-value transaction from an address with matching first and last characters, hoping you copy it from history. Verify the full address from the invoice.",
    "keywords": "address poisoning, lookalike address transaction history, zero value transfer scam, address book poisoning crypto, crypto invoice address scam, wallet history scramble address",
    "lede": "A wallet address is too long to remember, so people check the first four and last four characters and trust the transaction history to fill in the rest. Address poisoning attacks exactly that habit: a bot sends a zero-value or dust transaction to your address from an address that starts and ends the same way as a payee you use, so the fake appears in your history. The next time you copy from history, you may copy the wrong row.",
    "short": [
      {
        "b": "The fake is made to look familiar.",
        "t": "An attacker generates an address matching the first and last characters of one you transact with, then sends you a tiny transaction so it sits right beside the real one in history."
      },
      {
        "b": "Copying from history is the trap.",
        "t": "The fake is not approved in your address book; it only appears in the list. Picking a row by its visible start and end sends the invoice payment to the attacker."
      },
      {
        "b": "Use the invoice address, not history.",
        "t": "Paste the address from the invoice or QR the payee supplied, compare the whole string (or middle characters) and send a small test first for a new payee."
      }
    ],
    "blocks": [
      {
        "h": "How the attack works step by step",
        "p": [
          "The attacker picks a target address, often from a well-known counterparty or an address that appears in your wallet's history. Using a vanity-address generator they create an address with the same first few and last few characters, then send a zero-value transfer (or a very small amount) from it to your wallet. Many wallets list that transaction in your history, and when you open the 'send to' list the fake address can appear above or beside the real one.",
          "When you later need to pay that counterparty, you glance at the history, find a row that starts 0xabc1 and ends f9e2, and copy it. The transfer goes to the attacker, who confirms it in seconds. The real address is still valid; only the copied one is wrong. Some variants also target smart-contract addresses, exchange hot wallets and multisig signers."
        ],
        "table": {
          "head": [
            "What you see",
            "What happened",
            "How to stay safe"
          ],
          "rows": [
            [
              "A new 'send' transaction from a lookalike of a known address",
              "Attacker's poisoning transaction",
              "Ignore it; do not interact or copy it"
            ],
            [
              "Address in history not in your address book",
              "It was never saved or approved",
              "Never use an address from history without the invoice"
            ],
            [
              "First/last characters match the invoice",
              "Could still be a different middle",
              "Compare the whole string or mid characters"
            ],
            [
              "Invoice QR decodes to a different address",
              "Invoice may be tampered too",
              "Confirm with the payee through another channel"
            ],
            [
              "Sent to the poisoned address",
              "Funds taken by attacker",
              "Report; on-chain transfer is final"
            ]
          ]
        }
      },
      {
        "h": "Checking a payee address the right way",
        "p": [
          "Paste the address from the invoice itself (or scan the invoice's QR) into your wallet; do not use the history list for a new payment. Compare the full address, or at least a middle segment, against what the payee sent. If the payee is a repeated counterparty, save the correct address in your wallet's address book with a name, and pay from the book rather than from history.",
          "Many exchanges and wallets allow an address whitelist with a delay; use that for large recurring payments. For an invoice whose address differs from the usual one, confirm with the payee by voice or another channel, because invoice emails and PDFs can be altered too."
        ],
        "code": {
          "lines": [
            "# paying an invoice safely:",
            "#   1) take the address from the invoice text or its QR",
            "#   2) compare the WHOLE address with the payee's earlier email,",
            "#      or compare the middle 8 characters aloud",
            "#   3) a lookalike in transaction history is never the source",
            "#   4) save verified addresses in the address book with a name",
            "#   5) for large amounts: test a small transfer first",
            "#   6) if the invoice address is unexpectedly new, call the payee",
            "",
            "# do not:",
            "#   - copy from the 'recent' or history list by eye",
            "#   - trust a zero-value incoming transaction as a 'verification'"
          ]
        }
      },
      {
        "h": "If you already sent to the poisoned address",
        "p": [
          "The transfer is on the blockchain and can overturn nothing; the attacker controls that address. Report the incident to your exchange or wallet provider, the payee and the police, with the attacker's address and the transaction hash. Some analytics firms track such addresses and exchanges can flag the destination, but recovery is rare.",
          "In the future, treat any zero-value incoming transaction from an unknown address as noise, not as a confirmation of anything. Wallets that hide zero-value transfers or scrub lookalike entries from the picker reduce the chance of a wrong click, and an address book with named entries is the simplest defence."
        ],
        "ul": [
          "<b>History is not a directory.</b> Copy the invoice, not the recent list.",
          "<b>Compare the middle.</b> The first and last characters are exactly what the attacker copies.",
          "<b>Name your payees.</b> Address book entries with labels prevent wrong rows.",
          "<b>Confirm changes.</b> A new address for a known payee is a reason to call them."
        ],
        "warn": "Some phishing emails show a 'zero-value verification' transaction from your own address to convince you a wallet is working. It is a poisoning attempt; do not copy the address it came from and do not reply to the message."
      }
    ],
    "faq": [
      {
        "q": "What is address poisoning?",
        "a": "An attack that sends a zero-value or tiny transfer from an address sharing the first and last characters of one you use, so the fake shows up in your transaction history and can be copied by mistake when you next send a payment."
      },
      {
        "q": "Did I lose money if a zero-value transaction appeared in my wallet?",
        "a": "No. A zero-value incoming transaction changes no balance. It is only bait to make the attacker's address appear in your history; ignore it."
      },
      {
        "q": "How do I verify a crypto address before sending?",
        "a": "Take the address from the invoice or QR, compare the whole string or its middle characters with a trusted source, pay from a saved address book entry rather than the history list, and send a small test first for large or new payments."
      },
      {
        "q": "What should I do if I sent funds to a poisoned address?",
        "a": "The transfer is final and controlled by the attacker. Keep the attacker's address and the transaction hash, report to your exchange or wallet provider and to the police, and warn the intended payee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-multisig-address-poisoning-zero-transfer.html",
        "t": "Address poisoning on a multisig",
        "d": "How the same trick targets signers of a multisig wallet."
      },
      {
        "h": "/qa/crypto-sec-qr-code-phishing-wallet.html",
        "t": "QR code phishing for wallets",
        "d": "The in-person and invoice version of a swapped payment address."
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "Sent to the wrong address",
        "d": "Why an on-chain transfer to the wrong address is final."
      }
    ]
  },
  {
    "slug": "crypto-sec-2fa-code-share-phishing",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · 2FA Phishing",
    "question": "Someone asked me to read out my 2FA code to verify a transaction — should I?",
    "shortQ": "No. A one-time code is the key to the transaction or login it was issued for, and support staff never need it: a caller claiming to be from the exchange or bank, a text saying 'someone is trying to withdraw, give us the code to block it', or a chat message asking for a code are all taking over the account in real time — hang up, don't enter it anywhere, and report",
    "title": "Should I Share My 2FA Code? No — How the Scam Works | AutoCat",
    "desc": "A 2FA code is valid for the exact action it was issued for. A caller or chat claiming to be exchange support and asking for the code is trying to complete a login or withdrawal.",
    "keywords": "should I share my 2fa code, exchange support asking for otp, read out verification code scam, 2fa code phishing call, otp code scam crypto, someone asked for my authenticator code",
    "lede": "A code is only useful for the login or withdrawal it was generated for, and it is useful right now — within seconds, while it is valid. That is why scammers call or text and invent an emergency: a withdrawal is in progress, an account is at risk, a verification is needed. If you read the code to them while the exchange's login or withdrawal page is open on their side, your second factor is theirs.",
    "short": [
      {
        "b": "Support never asks for codes.",
        "t": "Exchange, bank and wallet support staff cannot see your code and never need you to read it. They have their own tools to verify identity inside the account."
      },
      {
        "b": "The emergency is the script.",
        "t": "A 'suspicious withdrawal' or 'verify to cancel it' call puts you in a hurry to comply: the caller has your password from a breach and is just waiting for the code to finish the login or withdrawal."
      },
      {
        "b": "A code is used instantly.",
        "t": "The attacker enters your password and your code while you are still on the call; by the time you hang up, the transaction may be signed or the account settings changed."
      }
    ],
    "blocks": [
      {
        "h": "The three common scripts",
        "p": [
          "The inbound call: a number that looks like the exchange or bank, a recorded voice or a polite agent, a story about unauthorized activity, and a request for the code 'so they can block the transaction'. The text message: 'A withdrawal of X is in progress. If this was not you, reply with the code'. The chat message: a 'security team' that needs your authenticator code or screenshot to 'unlock your wallet'. Each one is a live relay of the second factor.",
          "A more technical version uses a fake login page: you type the password there, the page forwards it to the real exchange, and then asks for the 2FA code, forwarding it too and displaying an error so you try again. Both versions end with the attacker holding a valid session or a signed transaction."
        ],
        "table": {
          "head": [
            "Who contacts you",
            "What they ask",
            "What is really happening"
          ],
          "rows": [
            [
              "Phone call claiming exchange/bank",
              "Read the code to cancel a transaction",
              "They are logging in or withdrawing with your password"
            ],
            [
              "SMS 'withdrawal in progress, reply with code'",
              "Send or reply with the code",
              "Same relay; the exchange never asks this way"
            ],
            [
              "Chat/Telegram 'support'",
              "Screenshot of QR or 2FA code",
              "They add the secret to their authenticator"
            ],
            [
              "Email 'verify your login' link",
              "Your password then 2FA code",
              "Real-time phishing page relays both"
            ],
            [
              "Real exchange app notification",
              "Approve or deny a login",
              "Verify the device; deny if not you"
            ]
          ]
        }
      },
      {
        "h": "What a real exchange process looks like",
        "p": [
          "When an exchange needs to confirm something, the prompt appears inside your logged-in app or on the site you navigated to yourself; you approve or deny there, and the exchange does not need you to tell the code to a person. If you get a call, hang up and open the official app or website using your own bookmark or typed address. Check the login and withdrawal history; if something is wrong, change the password and the 2FA secret from a trusted device and contact official support through the site.",
          "If you did give a code, act immediately: change the password and disable/regenerate 2FA for the account, sign out all other sessions, revoke API keys and any withdrawal addresses added, and contact the exchange's fraud line. A code given minutes ago can already have logged the attacker in; speed is the only advantage."
        ],
        "code": {
          "lines": [
            "# if someone asks for a 2FA code:",
            "#   1) hang up / close the chat",
            "#   2) open the exchange app or type the official address yourself",
            "#   3) check login history and pending withdrawals",
            "#   4) if you already gave a code:",
            "#        - change the password",
            "#        - reset the 2FA secret",
            "#        - sign out all sessions",
            "#        - revoke API keys and new withdrawal addresses",
            "#        - call the exchange's official fraud line",
            "",
            "# genuine prompts are inside the app; no code goes to a person"
          ]
        }
      },
      {
        "h": "Why 'just to verify you' is never legitimate",
        "p": [
          "A one-time code is generated for an action; there is no such thing as a code to prove you are you to a support agent. Banks and brokerages sometimes verify identity by asking about transactions, not by reading a one-time code. For crypto exchanges, the code is an authentication factor and sharing it is equivalent to handing over the password.",
          "Family members and friends can be social-engineered too: a message from a 'relative' who needs a code to access your shared account is a compromise attempt. Treat any request for a code, a QR screenshot or a seed phrase as an attempt to take an account, whoever appears to be asking."
        ],
        "ul": [
          "<b>Hang up and verify.</b> Official support never asks for codes, passwords or seeds.",
          "<b>Open the app yourself.</b> Real prompts live inside your logged-in account.",
          "<b>After sharing: act in minutes.</b> Reset password and 2FA, revoke sessions and keys.",
          "<b>A code is a password.</b> Sharing it once is the same as giving away the password for that action."
        ],
        "warn": "A caller ID can be spoofed to show the exchange's real number, and a fake SMS can sit in the same thread as genuine messages. The only reliable check is the exchange's own app, opened by you."
      }
    ],
    "faq": [
      {
        "q": "Will an exchange ever ask me for a 2FA code?",
        "a": "No. Support staff do not need and will never ask for your code, password or seed phrase. Any request for a code by phone, SMS, email or chat is an account takeover attempt."
      },
      {
        "q": "What if someone says they need the code to block a withdrawal?",
        "a": "That is a classic script. The attacker has your password and is initiating the withdrawal; the code they want is what completes it. Hang up and check the account yourself in the official app."
      },
      {
        "q": "I already read out my 2FA code — what do I do now?",
        "a": "Immediately change the password, reset the 2FA secret, sign out all sessions, revoke API keys and remove unfamiliar withdrawal addresses, then contact the exchange's official fraud line."
      },
      {
        "q": "Is it safe to send a screenshot of my authenticator app?",
        "a": "No. A screenshot can show the QR or secret of an authenticator entry, which lets someone clone it and generate codes forever. Never share it with anyone."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-exchange-support-telegram-dm.html",
        "t": "Fake exchange support on Telegram",
        "d": "Why a real venue never opens support in a DM."
      },
      {
        "h": "/qa/crypto-sec-sms-2fa-exchange-risk.html",
        "t": "SMS 2FA and SIM swap risk",
        "d": "How an SMS code can be intercepted before you even share it."
      },
      {
        "h": "/qa/crypto-sec-email-hacked-exchange-account-lockdown.html",
        "t": "Email hacked: exchange lockdown",
        "d": "What to lock down when the reset path is compromised."
      }
    ]
  },
  {
    "slug": "crypto-sec-unique-email-exchange-account",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Account Setup",
    "question": "Should I use a separate email address for my crypto exchange accounts?",
    "shortQ": "Yes: your email is the reset path for every exchange login, so using a dedicated address — or a per-service alias for each exchange — keeps a breach at one site from unlocking the others and makes phishing easier to spot; protect it with a password manager and passkey/2FA, and make sure the exchange accepts the alias domain before relying on it",
    "title": "Separate Email Address for Crypto Exchanges: Why | AutoCat",
    "desc": "Use a dedicated or per-service alias email for exchanges so one breach cannot reset the others. Protect it with 2FA or a passkey and check the venue accepts the domain.",
    "keywords": "separate email for crypto exchange, unique email per exchange, email alias crypto accounts, gmail plus alias exchange, crypto account security email, exchange account email address",
    "lede": "Every exchange account is chained to an email address: forgotten passwords, login alerts, withdrawal confirmations and sometimes 2FA resets all go there. If you use the same mailbox for social media, shopping and five exchanges, one breach or one carefully written phishing email is a path to all of them. A dedicated address or a per-exchange alias cuts that path and makes it obvious which service leaked your address.",
    "short": [
      {
        "b": "The email is the master reset.",
        "t": "An attacker who reads your mailbox can request password resets on every exchange account you registered with that address and see the confirmation links."
      },
      {
        "b": "Aliases isolate the blast radius.",
        "t": "An address per exchange — a separate mailbox or a plus/subdomain alias — means a phishing site that knows one alias cannot target the others, and a leaked address tells you which service leaked it."
      },
      {
        "b": "The mailbox needs its own strong lock.",
        "t": "A dedicated email must be protected with a long unique password, 2FA or a passkey and a recovery code kept offline; otherwise it is just a weaker single point."
      }
    ],
    "blocks": [
      {
        "h": "Why a dedicated address changes the risk",
        "p": [
          "If you reuse one email everywhere, a breach at a shopping site or forum exposes the address and any password you reused. Attackers run credential-stuffing against exchanges with that pair. Even without password reuse, knowing the email lets a scammer send a convincing 'your exchange account was logged in' message and follow up by phone. The mailbox is the recovery path, so taking it slows down the reset flow.",
          "A dedicated address, or an alias per exchange, keeps each identity separate. Gmail and several providers support plus aliases (name+exchange@example.com); many allow real subaddressing or you can use an alias service with its own domain. Some exchanges validate the address and reject unusual characters or disposable domains, so confirm the venue accepts the alias when signing up."
        ],
        "table": {
          "head": [
            "Setup",
            "Breach isolation",
            "Phishing targeting",
            "Caveat"
          ],
          "rows": [
            [
              "Same email on every site",
              "None",
              "Easy — one list hits all",
              "Never do this"
            ],
            [
              "Dedicated email for all crypto",
              "Social/shopping isolated from crypto",
              "Still targets all exchanges with one address",
              "Better; protect it strongly"
            ],
            [
              "Per-exchange alias (subaddress/plus)",
              "One exchange compromised only",
              "Rare; a leaked alias reveals the source",
              "Check the exchange accepts the domain"
            ],
            [
              "Alias service with unique domain",
              "Strongest isolation",
              "Very hard to guess",
              "Keep the alias forwarding records backed up"
            ]
          ]
        }
      },
      {
        "h": "Setting it up properly",
        "p": [
          "Create a dedicated mailbox for crypto with a unique long password and no other use. Turn on its strongest 2FA — a passkey or hardware security key for the email account, not SMS. For each exchange, generate an alias (for example, gmail plus addressing or an alias-service address) and record which exchange uses which alias in your password manager. When an email arrives to an alias, you know immediately which service it concerns, and a message to the wrong alias is phishing.",
          "Check exchange registration first: some venues strip everything after '+' and treat name+alias@example.com as name@example.com, which can lead to duplicate-account errors. If the venue rejects the alias, use a second dedicated address instead. Make sure the recovery options of the mailbox — a recovery email and phone — are also secure and not the same mailbox."
        ],
        "code": {
          "lines": [
            "# dedicated crypto email setup:",
            "#   1) new mailbox used only for exchanges/wallets",
            "#   2) unique long password in a password manager",
            "#   3) passkey / hardware security key as its 2FA",
            "#   4) offline recovery code saved separately",
            "#   5) alias per exchange: name+exchange1@example.com",
            "#        record alias -> exchange in the password manager",
            "#   6) test: can the mailbox receive from the exchange?",
            "",
            "# if an email arrives to the wrong alias or an address",
            "#   that is not yours -> phishing, delete it"
          ]
        }
      },
      {
        "h": "Common mistakes with crypto email",
        "p": [
          "A dedicated mailbox that shares a password with the old one defeats the purpose. So does using the new email for social logins. Check the mailbox's own recovery settings: if the recovery email is the compromised old address, an attacker can get back in. And keep the address out of public posts, profanity-filtered lists and forums; a leaked email invites targeted phishing.",
          "Finally, remember that the email is only part of the account. The exchange account itself needs an authenticator or security key, an anti-phishing code, and a withdrawal address whitelist where available. The dedicated email removes one common path; the others remain the main locks."
        ],
        "ul": [
          "<b>Separate the mailbox.</b> Crypto-only email with its own strong password and passkey/2FA.",
          "<b>Alias per exchange.</b> A leak of one alias tells you the source and isolates the rest.",
          "<b>Check venue support.</b> Some exchanges reject plus-addressing or disposable domains.",
          "<b>Lock the reset path.</b> Secure the mailbox's recovery email and phone too."
        ],
        "warn": "A dedicated crypto email does not make you safe from a phishing email that lands in it. A message from an alias that is not the one registered to that exchange is a strong sign it is fake; check the exchange app rather than clicking anything."
      }
    ],
    "faq": [
      {
        "q": "Is it worth having a separate email for crypto exchanges?",
        "a": "Yes. Your email is the reset path for every exchange account, so isolating it from social and shopping accounts limits what one breach reaches and makes phishing messages easier to identify."
      },
      {
        "q": "Can I use Gmail plus aliases like name+exchange@gmail.com for exchanges?",
        "a": "Many exchanges accept plus addressing, but some strip everything after '+' or reject the alias. Test it at registration and use a second dedicated mailbox for venues that do not accept aliases."
      },
      {
        "q": "What should protect the dedicated crypto email account?",
        "a": "A unique long password stored in a password manager, a passkey or hardware security key as the strongest 2FA, an offline recovery code, and secure recovery email and phone that are not the same mailbox."
      },
      {
        "q": "Does a separate email stop phishing?",
        "a": "Not by itself. It isolates breaches and makes a phishing email to the wrong alias obvious, but you still need to avoid clicking links and verify claims inside the exchange's own app."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-phishing-email-display-name-spoof.html",
        "t": "Phishing email display-name spoofing",
        "d": "Why the sender name can look like the exchange while the domain is not."
      },
      {
        "h": "/qa/crypto-sec-email-hacked-exchange-account-lockdown.html",
        "t": "Email hacked: exchange lockdown",
        "d": "The cleanup to do if the mailbox itself was compromised."
      },
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "Exchange anti-phishing code",
        "d": "The extra phrase that makes a genuine exchange email recognisable."
      }
    ]
  },
  {
    "slug": "crypto-sec-public-wifi-exchange-login",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Network",
    "question": "Is it safe to log in to my crypto exchange on public Wi-Fi?",
    "shortQ": "Modern HTTPS makes passive eavesdropping on public Wi-Fi much harder than old warnings suggest, but a rogue hotspot, fake login portal, shared computer or rogue certificate can still intercept a session — use mobile data for exchange logins, never log in on a public PC, check the exact domain, and prefer a passkey or security key.",
    "title": "Public Wi-Fi and Crypto Exchange Login: Is It Safe? | AutoCat",
    "desc": "HTTPS protects ordinary public Wi-Fi traffic, but rogue hotspots, fake portals and shared computers can intercept sessions. Use mobile data, check the domain, use a passkey.",
    "keywords": "public wifi crypto exchange safe, log in exchange public wifi, wifi hotspot phishing, vpn for crypto exchange, https public wifi risk, airport wifi exchange login",
    "lede": "The textbook warning — someone on the same café Wi-Fi reads your password — is mostly defeated by HTTPS, which encrypts the connection to the genuine exchange domain. What still works on public networks is social and device-based: a hotspot with a login page that imitates the exchange, a Wi-Fi network run by an attacker that routes you to a phishing site, a shared or compromised computer, or a device whose clock/certificate settings let a man-in-the-middle pass. The practical rule is to use your phone's mobile data for exchange logins and never on a machine you do not control.",
    "short": [
      {
        "b": "HTTPS covers the ordinary case.",
        "t": "When the address bar shows the exchange's real domain over HTTPS, the traffic is encrypted between your device and the exchange; another guest cannot simply read the password."
      },
      {
        "b": "Rogue hotspots and portals are the real risk.",
        "t": "A fake Wi-Fi 'login' page or a network that redirects you to a lookalike domain harvests credentials and codes; DNS or proxy tricks on a hostile network can route you to the wrong site."
      },
      {
        "b": "Shared devices are worse than shared Wi-Fi.",
        "t": "Logging in on a hotel or library PC exposes the session and passwords to keyloggers and saved data; use your own phone or a trusted computer on mobile data instead."
      }
    ],
    "blocks": [
      {
        "h": "What can actually go wrong on a public network",
        "p": [
          "A passive attacker on the same network sees encrypted traffic; without a broken certificate they cannot decrypt your HTTPS session. What an attacker can do is run their own Wi-Fi with the café's name (evil twin) and serve a captive portal that asks you to 'sign in to the exchange' or redirects links to a lookalike site, or manipulate DNS on the network to send you to a phishing page. If your device is set to trust an attacker-installed certificate profile, a man-in-the-middle becomes possible — that is why you should never install a certificate from a Wi-Fi portal.",
          "Shared computers add keyloggers, a browser with saved credentials, and forgotten sessions. Public charging ports can hide data cables. None of those need the Wi-Fi to be hostile; they are why 'use my own device and my own connection' is the simplest safe policy."
        ],
        "table": {
          "head": [
            "Risk on public Wi-Fi",
            "Does it apply today?",
            "What reduces it"
          ],
          "rows": [
            [
              "Someone reads your HTTPS password",
              "Mostly no with valid TLS",
              "Check the padlock and exact domain"
            ],
            [
              "Fake hotspot / captive portal",
              "Yes",
              "Use mobile data; never log in through a portal"
            ],
            [
              "DNS redirect to a lookalike site",
              "Yes on a hostile network",
              "Read the domain; use a passkey/security key"
            ],
            [
              "Keylogger on a shared PC",
              "Yes",
              "Never log in on a public computer"
            ],
            [
              "Installed rogue certificate profile",
              "Yes if you accept it",
              "Do not install certificates from a network prompt"
            ]
          ]
        }
      },
      {
        "h": "A safe routine for logging in away from home",
        "p": [
          "Turn off Wi-Fi and use mobile data for exchange and bank logins; a hotspot from your phone is the same trusted connection. If you must use a Wi-Fi network, avoid captive portals that ask for exchange credentials, open the exchange from a bookmark you saved earlier, and check that the address bar shows the exact domain before entering anything. Do not click a link sent in a text or email while on a café network.",
          "Use a passkey or hardware security key as the 2FA: they are bound to the exchange's domain, so a lookalike page cannot get a valid response even on a hostile network. After the session, log out, especially if you used a shared device; on your own phone or laptop a forgotten session is still a risk if the device is lost."
        ],
        "code": {
          "lines": [
            "# logging in from outside home:",
            "#   1) prefer mobile data (Wi-Fi off) or your own hotspot",
            "#   2) never install a certificate or profile a network asks for",
            "#   3) open the exchange from your own bookmark or type the URL",
            "#   4) check the exact domain in the address bar",
            "#   5) use passkey / security key if offered (domain-bound)",
            "#   6) log out when done on shared or borrowed devices",
            "#   7) disable 'remember this device' on a public computer",
            "",
            "# never log in to an exchange from a hotel/Internet-café PC",
            "# or through a Wi-Fi portal's login form"
          ]
        }
      },
      {
        "h": "If you think a session was intercepted",
        "p": [
          "Change the exchange password and reset the 2FA secret from a trusted connection, then sign out all sessions and revoke API keys. Check login history for unfamiliar locations and withdrawal history for new addresses. If you typed a code into a fake portal, treat it as given to an attacker and reset 2FA immediately.",
          "A VPN on a trusted provider protects you from local network manipulation by encrypting all traffic before it leaves your device, but it does not protect against phishing pages or a shared computer. It is not a substitute for reading the domain and avoiding public PCs."
        ],
        "ul": [
          "<b>Mobile data for money.</b> Turn Wi-Fi off for exchange and bank logins away from home.",
          "<b>Portal credentials are bait.</b> A Wi-Fi sign-in page asking for exchange or bank details is phishing.",
          "<b>Passkeys ignore lookalikes.</b> A FIDO2 key refuses to authenticate to the wrong domain.",
          "<b>Never a shared PC.</b> Keyloggers and leftover sessions outweigh any HTTPS advantage."
        ],
        "warn": "A Wi-Fi portal that offers to install a profile or certificate 'to continue' is taking control of your device's trust settings. Close the portal and connect another way; never accept a certificate from a network."
      }
    ],
    "faq": [
      {
        "q": "Can someone steal my exchange password on public Wi-Fi?",
        "a": "With HTTPS and a valid certificate, another guest cannot read the password passively. The main dangers are rogue hotspots, fake captive portals, DNS manipulation and shared computers, which can direct you to a phishing page or capture keystrokes."
      },
      {
        "q": "Should I use a VPN to log in to my crypto exchange on public Wi-Fi?",
        "a": "A trusted VPN encrypts your traffic and reduces local manipulation, but it does not stop a phishing page or a keylogger on a shared PC. Mobile data and reading the domain are simpler protections."
      },
      {
        "q": "Is it safe to log in on a hotel computer?",
        "a": "No. Keyloggers, saved sessions and browser credentials make a shared computer a bad place for any exchange or bank login, whatever network it uses."
      },
      {
        "q": "What if I typed my exchange login into a public Wi-Fi portal?",
        "a": "Change your exchange password and reset 2FA from a trusted device, sign out all sessions, revoke API keys, and check recent logins and withdrawals. Never enter exchange credentials into a Wi-Fi login page."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-passkey-security-key-exchange.html",
        "t": "Passkeys and security keys for exchanges",
        "d": "The domain-bound login that ignores lookalike phishing pages."
      },
      {
        "h": "/qa/crypto-vpn-region-restricted-exchange.html",
        "t": "Exchange region block and VPN",
        "d": "Why an exchange may block a VPN connection whether or not it is safe."
      },
      {
        "h": "/qa/crypto-sec-2fa-code-share-phishing.html",
        "t": "2FA code sharing phishing",
        "d": "What happens if a code from a fake login page is relayed."
      }
    ]
  },
  {
    "slug": "crypto-sec-phishing-email-display-name-spoof",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Phishing Email",
    "question": "The email says it's from my exchange — how can I tell it's fake if the sender name looks right?",
    "shortQ": "The sender name in an email is just text the sender types: a phishing message can display 'Binance Support' while the actual address is some random domain — check the full email address after the @, look for a lookalike domain, remember that a genuine exchange email carries your anti-phishing code, and never click a login or withdrawal link; open the exchange app yourself",
    "title": "Fake Exchange Email: Display Name Spoofing Explained | AutoCat",
    "desc": "An email's display name can say anything while the real address is another domain. Check the domain after the @, the anti-phishing code, and open the exchange app instead of links.",
    "keywords": "exchange phishing email display name, fake binance email, spoofed sender name crypto, crypto email domain spoofing, exchange support email scam, anti phishing code email",
    "lede": "Email was designed to let a sender choose any display name, and phishing kits exploit that: the message shows 'Coinbase' or 'Upbit Security' in the inbox while the actual address is something like support@coinbase-verify.top. The name means nothing; the domain after the @ and the links behind the text are the things to inspect. An exchange email that matters can also be verified inside the account.",
    "short": [
      {
        "b": "The display name is not an identity.",
        "t": "Your mail app shows the friendly name before the address; anyone can set it to the exchange's name. Expand the sender to see the full address and the domain after the @."
      },
      {
        "b": "Links go to the domain in the href, not the text.",
        "t": "A link that reads exchange.com/verify can point to an attacker's domain; on a desktop hover the link, on a phone long-press or check the address bar after opening — better, do not click at all."
      },
      {
        "b": "Look for your anti-phishing code.",
        "t": "If you set one at the exchange, every genuine email contains it. A missing or wrong code, or a message about a withdrawal sent from a lookalike domain, is phishing."
      }
    ],
    "blocks": [
      {
        "h": "What to check in a suspicious exchange email",
        "p": [
          "Expand the sender: look at the full email address, and especially the domain after the @. Common tricks are a hyphenated or extra-word domain (binance-support.com, binance.email), a lookalike character, a country-code ending, or a free mail address (gmail.com) claiming to be an exchange employee. The reply-to can differ from the from address — another sign. The subject and logo can be copied perfectly.",
          "Then look at the ask: a genuine exchange sends notices, but it does not ask you to 'verify your identity' by clicking a link and typing a password, or to send funds to 'unlock' a withdrawal. If the email is about a login or a withdrawal, close it and check the exchange app's login history and pending withdrawals directly."
        ],
        "table": {
          "head": [
            "What the email shows",
            "Red flag",
            "Safe action"
          ],
          "rows": [
            [
              "Display name 'Binance' but address at binance-help.top",
              "Wrong domain after @",
              "Delete; check the app if worried"
            ],
            [
              "Link text coinbase.com but href coinbase-verify.io",
              "Text does not match the link",
              "Do not click; type the site yourself"
            ],
            [
              "No anti-phishing code",
              "Real exchange email carries your code",
              "Treat as phishing unless verified in-app"
            ],
            [
              "'Your withdrawal is pending, confirm here'",
              "Urgency plus a link",
              "Open the app and check pending withdrawals"
            ],
            [
              "Attachment 'invoice.pdf' or 'statement.html'",
              "Malware or credential page",
              "Do not open; report and delete"
            ],
            [
              "From a Gmail address claiming support",
              "Exchange never mails from free mail",
              "Phishing"
            ]
          ]
        }
      },
      {
        "h": "Verifying through the exchange instead of the email",
        "p": [
          "Open the exchange app or type its address in your browser. Check notifications, login history and withdrawal status there; if the email's claim is real, the same message appears inside the account. Do not use the email's links, 'urgent reply', or phone numbers it lists. If the email says your account will be closed in 24 hours, that is pressure designed to make you click before checking.",
          "Set the exchange's anti-phishing code if it is offered. It is a phrase you choose that the exchange puts in every official email; a message without it is not from the exchange. Combine it with an authenticator or passkey so a fake login page cannot complete the login even if you enter the password."
        ],
        "code": {
          "lines": [
            "# inspect a suspicious exchange email:",
            "#   1) expand the sender -> read the domain AFTER the @",
            "#        - exact match to the exchange's real domain?",
            "#        - hyphen / extra word / odd ending / free mail = phishing",
            "#   2) check reply-to if visible",
            "#   3) hover / long-press links -> does the target domain match?",
            "#   4) does it show MY anti-phishing code?",
            "#   5) never type a password or 2FA into a page opened from email",
            "",
            "# verify instead:",
            "#   open the exchange app -> notifications / login history /",
            "#   withdrawal history; if the claim is real it is there too"
          ]
        }
      },
      {
        "h": "If you clicked or replied",
        "p": [
          "If you only opened the email and did not click, delete it. If you clicked a link but did not enter anything, close the tab; you may have visited a phishing page that attempts drive-by prompts, so do not accept any install or permission request. If you typed a password or a code, change the password and reset 2FA from a trusted device, sign out all sessions, revoke API keys and check the withdrawal addresses.",
          "If you replied to the message, expect more phishing and possibly phone calls. Report the email to the exchange's phishing address and mark it as spam. Exchanges never ask for a seed phrase, password or 2FA code by email, so any request for one is a clear signal."
        ],
        "ul": [
          "<b>Read the domain after @.</b> The display name is just text the sender chooses.",
          "<b>Check the link target.</b> Or skip the link and open the app yourself.",
          "<b>Anti-phishing code helps.</b> No code means the email is probably not from the exchange.",
          "<b>Report and delete.</b> Report to the exchange's phishing address; never reply."
        ],
        "warn": "A phishing email can arrive in the same thread as genuine exchange emails and copy the exact formatting. Treat any login, KYC or withdrawal request that arrives by email alone as unverified until you see the same notice inside the exchange app."
      }
    ],
    "faq": [
      {
        "q": "How can a phishing email show my exchange's name as the sender?",
        "a": "An email's display name is free text the sender sets. It can say 'Binance Support' while the real address is at an unrelated domain. Expand the sender to see the full email address and check the domain after the @."
      },
      {
        "q": "How do I check whether an exchange email is real?",
        "a": "Check the sender domain, avoid clicking links, look for your anti-phishing code in the message, and verify the claim inside the exchange app's notification, login and withdrawal history."
      },
      {
        "q": "What is an anti-phishing code in exchange emails?",
        "a": "It is a phrase you set in the exchange's security settings that the venue includes in every genuine email. A message without that code or with a different one is likely phishing."
      },
      {
        "q": "I entered my password on a link from an email — what now?",
        "a": "Change the exchange password and reset 2FA from a trusted device immediately, sign out all sessions, revoke API keys, and check for new withdrawal addresses or pending withdrawals."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "What is an anti-phishing code?",
        "d": "Why a phrase the exchange prints in every email gives away a fake message."
      },
      {
        "h": "/qa/crypto-sec-unique-email-exchange-account.html",
        "t": "A separate email for exchanges",
        "d": "Why a dedicated mailbox limits the damage of a phishing or breach."
      },
      {
        "h": "/qa/crypto-google-search-ad-fake-wallet-site.html",
        "t": "Search-ad fake wallet site",
        "d": "The other common route to a phishing page: a paid search result."
      }
    ]
  },
  {
    "slug": "crypto-sec-seed-phrase-screenshot-icloud",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Seed Phrase",
    "question": "I took a screenshot of my seed phrase — is it still safe after I delete it?",
    "shortQ": "No: a screenshot of a seed phrase is copied into the photo library, synced to iCloud or Google Photos, and a deleted photo stays in the Recently Deleted folder for about 30 days and can persist in device and cloud backups — the phrase must be treated as exposed, so make a brand-new wallet and move every asset to it rather than just deleting the picture",
    "title": "Seed Phrase Screenshot in iCloud: Is It Safe to Delete? | AutoCat",
    "desc": "A seed phrase screenshot syncs to iCloud or Google Photos and stays in Recently Deleted and backups after deletion. Treat the phrase as exposed and move funds to a new wallet.",
    "keywords": "seed phrase screenshot icloud, recovery phrase screenshot safe, deleted seed phrase photo, icloud keychain seed phrase, photo backup crypto wallet, seed phrase compromised what to do",
    "lede": "A phone screenshot is not an image stored only on the phone. Modern phones sync photos to iCloud or Google Photos by default, back up the camera roll, and keep deleted items in a recovery folder for a month. A seed phrase captured in a screenshot therefore travels to servers, backup sets and shared photo libraries, and malware on any connected device can pull it. Deleting the screenshot does not undo those copies.",
    "short": [
      {
        "b": "Photos sync automatically.",
        "t": "iCloud Photos or Google Photos uploads new screenshots when the phone is on Wi-Fi; the phrase lands on a cloud account that may be reachable from other devices or a web login."
      },
      {
        "b": "Deleted is not gone for 30 days.",
        "t": "The Recently Deleted album keeps a deleted picture for about 30 days, and device backups taken before deletion can hold a copy indefinitely."
      },
      {
        "b": "The fix is a new wallet.",
        "t": "Deleting the screenshot, changing the cloud password or wiping the gallery does not make the phrase safe again; move the funds to a new wallet with a new phrase."
      }
    ],
    "blocks": [
      {
        "h": "Where a screenshot of a seed phrase travels",
        "p": [
          "A screenshot goes into the camera roll. If photo sync is on, it uploads to iCloud or Google Photos; a shared album or family plan may expose it to others. The phone's full backup includes the photo library, so an old backup restored later brings it back. On Android, gallery backup and auto-sync apps do the same. The clipboard if the phrase was copied, and any notes app or chat window used to view it, add copies.",
          "Malicious apps with photo access, or an infostealer on a linked computer with the cloud account signed in, can read the picture. An attacker who gets a single screenshot has the entire wallet from any device, forever."
        ],
        "table": {
          "head": [
            "Place the phrase touched",
            "Copy still exists in",
            "Gone after deleting the file?"
          ],
          "rows": [
            [
              "Phone screenshot",
              "Camera roll, iCloud/Google Photos sync, device backup",
              "No — Recently Deleted + backups"
            ],
            [
              "Photo synced to a shared album",
              "Other members' devices",
              "No"
            ],
            [
              "Notes app with cloud sync",
              "Cloud notes, device backups",
              "Often for 30 days in trash"
            ],
            [
              "Password manager entry",
              "Vault backups, browser extension cache",
              "Depends on manager; treat as exposed"
            ],
            [
              "Typed into a website",
              "Server logs, clipboard, browser history",
              "No"
            ]
          ]
        }
      },
      {
        "h": "What to do first — move the funds",
        "p": [
          "Create a new wallet on a clean device with a newly generated seed phrase, write the new phrase on paper or metal offline and verify the backup. Send all assets from the old wallet to the new addresses, starting with the largest and the most liquid. If the old wallet is also a hardware device, you can reset the device to generate a new seed; keep the old device out of use until the funds have moved.",
          "Do not reuse the exposed phrase, the exposed address, or the exposed passphrase. After the move, remove the old wallet from any apps and import the new one. Then clean up: delete the screenshot, empty the Recently Deleted album, check photo-sharing and backup settings, and if the cloud account may have been accessed, change its password and revoke sessions."
        ],
        "code": {
          "lines": [
            "# after a seed phrase screenshot or other digital exposure:",
            "#   1) on a clean device, create a NEW wallet + NEW seed phrase",
            "#   2) write the new phrase on paper/metal offline, verify it",
            "#   3) move ALL assets from the old wallet to the new one",
            "#        (biggest/most liquid first; watch gas fees)",
            "#   4) delete the screenshot AND empty Recently Deleted",
            "#   5) check iCloud/Google Photos sync, shared albums, notes",
            "#   6) change the cloud account password; revoke sessions",
            "#   7) if old wallet was hardware: reset device to new seed",
            "",
            "# do NOT keep using the exposed phrase; deletion is not a fix"
          ]
        }
      },
      {
        "h": "Backing up the new phrase the right way",
        "p": [
          "Write the new seed phrase by hand on paper or stamp it on metal, make two copies in two places, and never photograph it or type it into a website. If you need to check it works, restore it to a spare wallet device offline. Keep the phone's gallery locked, but do not rely on the lock for something this sensitive — the rule is the phrase never enters a device.",
          "For day-to-day wallet use, keep only spending money in a hot wallet on the phone and the bulk of funds behind a hardware wallet whose seed phrase has never been on a phone. Then a screenshot or phone compromise costs the pocket money, not the savings."
        ],
        "ul": [
          "<b>Deletion is not enough.</b> Sync and backups keep copies after the picture is gone.",
          "<b>New wallet, not a password change.</b> The exposed phrase controls the old addresses forever.",
          "<b>Clean the cloud too.</b> Check shared albums, photo sync and notes after the move.",
          "<b>Never photograph again.</b> Paper or metal only, offline, two locations."
        ],
        "warn": "If the wallet's phrase appeared in a screenshot, a note or a chat, assume the wallet is open to an attacker even months later. An empty-looking wallet is still compromised; never reuse the old address for new deposits."
      }
    ],
    "faq": [
      {
        "q": "Is it safe to screenshot my seed phrase if I delete it immediately?",
        "a": "No. The screenshot syncs to iCloud or Google Photos, stays in Recently Deleted for about 30 days, and can remain in device backups. Treat the phrase as exposed and move funds to a new wallet."
      },
      {
        "q": "Does iCloud backup save deleted photos?",
        "a": "A device backup taken before the deletion can still include the photo. The Recently Deleted album also keeps it for roughly 30 days. Deletion does not reliably erase every copy."
      },
      {
        "q": "What should I do if my seed phrase screenshot leaked?",
        "a": "Create a new wallet with a new seed phrase on a clean device, back it up offline, and move all assets to it immediately. Then delete the screenshot, empty Recently Deleted and secure the cloud account."
      },
      {
        "q": "Is a password-locked notes app safe for a seed phrase?",
        "a": "No. Notes apps sync and back up to the cloud and can be synced across devices. A seed phrase belongs on paper or metal offline, not in any app."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How to store a seed phrase offline",
        "d": "The paper or metal backup routine that keeps the phrase off devices."
      },
      {
        "h": "/qa/crypto-sec-password-manager-seed-storage.html",
        "t": "Seed phrase in a password manager",
        "d": "Why a vault, however encrypted, is still a single point of failure for a seed."
      },
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "Seed phrase typed on a website",
        "d": "The immediate steps after a phrase was entered online."
      }
    ]
  },
  {
    "slug": "crypto-sec-password-manager-seed-storage",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Seed Phrase",
    "question": "Is it safe to keep my crypto seed phrase in a password manager?",
    "shortQ": "A password manager is built for passwords, not for the master key to a wallet: storing a seed phrase there makes the vault a single point of failure, since a compromised synced vault or browser extension exposes every address — keep the phrase on paper or metal offline and use the vault only for exchange passwords and 2FA backup codes.",
    "title": "Seed Phrase in a Password Manager: Safe or Not? | AutoCat",
    "desc": "A password manager encrypts a seed phrase but turns your whole wallet into one vault entry. A breach or synced device exposes every address, so keep the seed offline on paper or metal.",
    "keywords": "seed phrase password manager, store recovery phrase in 1password bitwarden, is password manager safe for seed phrase, crypto password manager, backup seed phrase digital, seed phrase cloud",
    "lede": "Password managers are excellent for the long tail of website logins: each password unique, autofilled only on the site's real domain, encrypted in a vault. A seed phrase is different in kind. It is not one login that can be rotated after a breach; it is the entire wallet, and there is no reset. Putting it in the vault concentrates every address behind one master password and one synced device.",
    "short": [
      {
        "b": "The vault becomes the wallet.",
        "t": "Whoever opens the password manager — by guessing the master password, stealing a logged-in session or compromising a synced device — gets the seed phrase and can empty every address derived from it."
      },
      {
        "b": "One vault, one blast radius.",
        "t": "With one vault you also risk the exchange passwords at the same time; a seed phrase does not follow the same backup and rotation rules as passwords and cannot be changed after exposure."
      },
      {
        "b": "Use the vault for passwords instead.",
        "t": "Unique exchange passwords, backup codes and recovery emails fit a password manager well; the seed phrase belongs on paper or metal, offline, in two separate places."
      }
    ],
    "blocks": [
      {
        "h": "Why a seed phrase does not fit the vault model",
        "p": [
          "A password can be rotated when a site leaks it; a seed phrase cannot. Its only remedy after exposure is to create a new wallet and move the funds. Cloud-synced password managers bring the phrase to every device the vault opens on, plus backups and emergency-access features; browser extensions read the vault from the browser you may also use for risky sites. An infostealer that steals the local vault, or a phishing page for the password manager itself, gets the master key list in one file.",
          "That is not a claim that password managers are insecure — they are among the best tools for passwords. The point is that a seed phrase raises the value of one vault entry to the whole wallet and adds a single point of failure that offline paper or metal does not have."
        ],
        "table": {
          "head": [
            "Where the phrase lives",
            "Reachable from the internet",
            "One password away from everything",
            "Survives a device loss"
          ],
          "rows": [
            [
              "Password manager (cloud sync)",
              "Yes, through the vault",
              "Yes",
              "Yes, if vault is accessible"
            ],
            [
              "Browser extension vault",
              "Yes, if browser compromised",
              "Yes",
              "Depends on sync"
            ],
            [
              "Cloud notes / email draft",
              "Yes",
              "Yes",
              "Yes"
            ],
            [
              "Paper in a safe",
              "No",
              "No (physical access only)",
              "Re-copy by hand"
            ],
            [
              "Metal plate",
              "No",
              "No",
              "Durable"
            ]
          ]
        }
      },
      {
        "h": "A safer split between vault and seed",
        "p": [
          "Use the password manager for exchange passwords, email passwords, API keys, recovery codes and the backup codes from 2FA setup. Protect it with a long unique master password and a hardware security key or passkey as 2FA, and turn on a trusted emergency-access plan if you need one. For the wallet seed, write the words by hand on paper or stamp them on metal and store two copies in two separate offline places.",
          "If you want a digital record for convenience during setup, keep it only until the phrase is verified on paper, then destroy it. Never keep the seed in the vault 'just in case' — a backup you can reach from the internet is one that an attacker can reach too."
        ],
        "code": {
          "lines": [
            "# what goes in the password manager:",
            "#   - exchange passwords (unique, long, generated)",
            "#   - email passwords and email recovery codes",
            "#   - API keys and secrets (or a separate secret manager)",
            "#   - 2FA backup codes for sites",
            "#   - account numbers and support PINs",
            "",
            "# what stays OUT of the password manager:",
            "#   - wallet seed phrase (12/24 words)",
            "#   - 25th-word passphrase",
            "#   - private keys / keystore passwords together with the file",
            "",
            "# protect the vault:",
            "#   long master password + hardware security key / passkey 2FA"
          ]
        }
      },
      {
        "h": "If the seed phrase was already put in the vault",
        "p": [
          "Treat the vault entry as a digital copy of the seed: the safest response is to create a new wallet with a new phrase, move the funds and delete the entry, then empty the password manager's trash. Whether you keep the old wallet depends on your risk tolerance, but a seed that has lived in a synced vault is a seed that has left your hands.",
          "After moving, check the vault's shared or emergency-access settings and which devices are signed in. If the manager shows a breach or a login you do not recognise, change the master password from a clean device and revoke sessions and shared invites."
        ],
        "ul": [
          "<b>Passwords in the vault, seed offline.</b> One is rotatable, the other is a master key.",
          "<b>Protect the vault itself.</b> Long master password plus a hardware security key or passkey.",
          "<b>No content in Trash.</b> Deleting a seed entry should empty the vault trash and backups on your terms.",
          "<b>If it was in there, move funds.</b> New seed phrase on a new wallet is the only clean fix."
        ],
        "warn": "A password manager's emergency access or family sharing can let another person open the vault. If the seed phrase is in it, that person can take the wallet — an offline paper or metal backup does not have this risk."
      }
    ],
    "faq": [
      {
        "q": "Can I store my crypto seed phrase in 1Password or Bitwarden?",
        "a": "You can, but it is not recommended. A synced password manager turns the seed phrase into one vault entry, so a compromise of the vault or a signed-in device exposes the whole wallet, and a seed phrase cannot be rotated like a password."
      },
      {
        "q": "What is a password manager good for in crypto?",
        "a": "Exchange and email passwords, API keys, 2FA backup codes and recovery PINs. Protect the vault with a long master password and a hardware security key or passkey."
      },
      {
        "q": "I already saved my seed phrase in a password manager — what should I do?",
        "a": "Create a new wallet with a new seed phrase, move the funds there from a clean device, then delete the entry and empty the vault trash. Treat the old phrase as exposed."
      },
      {
        "q": "Is a password-protected note on my phone safer than a password manager?",
        "a": "No. Notes apps sync to the cloud and are backed up, and the phone can be lost or infected. A seed phrase belongs on paper or metal, offline."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "Store a seed phrase offline",
        "d": "Paper and metal backups in two places."
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "Seed phrase screenshot in iCloud",
        "d": "Why deleting a digital copy is not enough after exposure."
      },
      {
        "h": "/qa/crypto-keystore-json-password-forgotten.html",
        "t": "Keystore JSON password forgotten",
        "d": "How a keystore file and its password differ from a seed phrase backup."
      }
    ]
  },
  {
    "slug": "crypto-sec-browser-cpu-cryptojacking",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Malware",
    "question": "Why is my browser using 100% CPU on some websites — is it mining crypto?",
    "shortQ": "In-browser cryptojacking runs a JavaScript miner in a page or an extension, usually to mine Monero with your CPU: the tab pegs one core, the fan spins, battery drains and the site feels sluggish, but it does not directly steal wallet keys — close the tab, check extensions, use a blocker, and if CPU stays high with no tab open, scan the machine for malware and a persistent miner",
    "title": "Browser at 100% CPU on a Website: Cryptojacking? | AutoCat",
    "desc": "In-browser cryptojacking mines Monero with your CPU through a page or an extension. It slows the PC and drains battery but does not take wallet keys directly.",
    "keywords": "browser 100 cpu cryptojacking, website mining crypto, browser miner monero, coin hive browser, extension mining cpu, why is my browser using cpu crypto",
    "lede": "Cryptojacking turns other people's computers into unpaid miners. In its browser form, a website or an installed extension embeds a small JavaScript miner that solves hash puzzles for Monero while the tab is open. The page looks ordinary, the CPU climbs, the laptop fans up and the battery empties faster. It is usually a nuisance rather than a wallet theft, but it is a sign of a hostile page or a bad extension and worth removing.",
    "short": [
      {
        "b": "Look for a hidden tab pegging one core.",
        "t": "The browser's task manager shows which tab or extension uses the CPU; a miner keeps 100% on a single core while a text-heavy page is open, and it stops when the tab closes."
      },
      {
        "b": "Extensions are the other source.",
        "t": "A malicious or hijacked extension can mine whenever the browser runs, not only on one site; review extensions, remove unknown ones and check permissions."
      },
      {
        "b": "On-chain keys are usually safe.",
        "t": "A browser miner spends your CPU, and does not read wallet seeds by itself; a high CPU process that persists with the browser closed is more likely a host miner and needs a full malware scan."
      }
    ],
    "blocks": [
      {
        "h": "How to tell cryptojacking from a heavy site",
        "p": [
          "A heavy but legitimate site (video, maps, a game) uses CPU on the visible tab and typically shows network and GPU activity too. A miner keeps a steady 100% of one core on a page that should be idle — an article, a file download page, a spam forum — and drops to zero when you close the tab. On a laptop, the fan noise and battery percentage make it obvious within minutes. Open the browser's built-in task manager (Chrome: Shift+Esc; Edge: Shift+Esc) to see per-tab CPU and the CPU of extensions.",
          "Some sites mine only while the tab is hidden or after a delay; some trigger it from a pop-up or a video ad. If the load appears only on one site, block that site or close the tab. If it continues with no browser window open, the CPU load is outside the browser and you should look at the process list and run an anti-malware scan."
        ],
        "table": {
          "head": [
            "What you see",
            "Likely cause",
            "What to do"
          ],
          "rows": [
            [
              "One tab at 100% CPU on an article page",
              "In-page miner script",
              "Close the tab; block the site"
            ],
            [
              "CPU high whenever browser runs, many sites",
              "Malicious or hijacked extension",
              "Review and remove extensions; reset the browser"
            ],
            [
              "Fan loud with browser closed",
              "Host-level miner malware",
              "Scan with anti-malware; consider OS reinstall if persistent"
            ],
            [
              "CPU spikes only on video/ads",
              "Ad script or miner in ad frame",
              "Use a content blocker; update browser"
            ],
            [
              "Router CPU at 100%",
              "Compromised router mining",
              "Update/reset router firmware"
            ]
          ]
        }
      },
      {
        "h": "Cleaning it up",
        "p": [
          "Close the suspicious tab and see whether the CPU drops. Open the browser task manager and sort by CPU: if an extension is near the top, disable it. In the extensions page, remove anything you do not recognise or no longer use, and review the permissions of the rest — a miner needs no special permission, so an unused extension is pure risk. Clear the site's data and block it if the same page does it again.",
          "If CPU stays high after closing the browser, open the system process list (Windows Task Manager, macOS Activity Monitor) and look for an unknown process using a full core, especially one with a random name or in a temp folder. Disconnect from the network, run a reputable anti-malware scan, and if it keeps coming back, reinstall the operating system and change the passwords for accounts used on that machine."
        ],
        "code": {
          "lines": [
            "# browser check:",
            "#   1) Chrome/Edge: Shift+Esc -> browser task manager",
            "#        sort by CPU -> which tab/extension is at the top?",
            "#   2) close that tab -> CPU drops to normal? -> miner script",
            "#   3) chrome://extensions -> remove unknown/unused extensions",
            "#   4) clear the site's data; block the domain",
            "",
            "# if CPU stays high with the browser CLOSED:",
            "#   5) open system process list, find the unknown high-CPU process",
            "#   6) disconnect network, run a malware scan",
            "#   7) persistent -> back up data and reinstall the OS",
            "",
            "# this is CPU theft: keys are not directly taken,",
            "# but a malicious extension can do much worse than mine"
          ]
        }
      },
      {
        "h": "Prevention that costs nothing",
        "p": [
          "Keep the browser updated, install a reputable content blocker, and keep the extension list short. Do not install extensions suggested by a pop-up or a video, and check the developer when adding one. On a laptop, the fan and battery are useful alarms: a page that makes the fan spin while reading text is a page to close.",
          "If a wallet extension lives in the same browser, a malicious extension is a far bigger risk than a miner: some steal seed phrases or replace addresses. Keep wallet extensions in a separate browser profile from casual browsing, and check the wallet's connected sites and approvals periodically."
        ],
        "ul": [
          "<b>Find the tab.</b> The browser task manager shows which tab or extension is using the CPU.",
          "<b>Trim extensions.</b> Fewer extensions means fewer chances for mining or theft.",
          "<b>Persistent CPU out of browser.</b> That is a host miner; scan and consider reinstalling.",
          "<b>Separate wallet browser.</b> Keep wallet extensions out of the browser you use for random sites."
        ],
        "warn": "A sudden request to install an extension or allow notifications from a site that is making your fan spin is not a fix for the problem. Close the tab instead; an extension granted broad permissions can steal more than CPU time."
      }
    ],
    "faq": [
      {
        "q": "What is browser cryptojacking?",
        "a": "A page or extension runs JavaScript that mines a cryptocurrency such as Monero with your CPU while the browser is open. It makes the computer slow and hot and drains the battery, but it does not directly take wallet keys."
      },
      {
        "q": "Can cryptojacking steal my crypto?",
        "a": "A simple in-page miner does not read wallets or seeds. However, a malicious extension that mines can also have broad permissions and steal data, so removing it and checking the browser is important."
      },
      {
        "q": "How do I find which website is mining?",
        "a": "Open the browser's task manager (Chrome/Edge: Shift+Esc) and sort by CPU. The tab or extension at the top is the culprit; closing that tab should drop CPU to normal."
      },
      {
        "q": "What if CPU stays at 100% after I close the browser?",
        "a": "That suggests a program running outside the browser. Check the system process list for an unknown high-CPU process, disconnect from the network, run an anti-malware scan, and reinstall the operating system if it returns."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-malicious-browser-extension-drain.html",
        "t": "Malicious browser extension wallet drain",
        "d": "The far more damaging thing an extension can do than mining."
      },
      {
        "h": "/qa/crypto-sec-clickfix-fake-captcha-command.html",
        "t": "Fake CAPTCHA paste-command malware",
        "d": "A different browser attack that installs an infostealer."
      },
      {
        "h": "/qa/crypto-sec-malicious-usb-device-crypto.html",
        "t": "Malicious USB device and wallets",
        "d": "Hardware-level malware risks for a crypto machine."
      }
    ]
  },
  {
    "slug": "crypto-sec-malicious-usb-device-crypto",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · USB Devices",
    "question": "Someone gave me a USB drive or a hardware wallet — could it steal my crypto?",
    "shortQ": "Yes: a USB device can act as a keyboard and type commands into your computer (BadUSB), install malware or pretend to be a wallet — 'free' USB drives, USB cables as gifts and unexpected hardware wallets should never be plugged in; buy hardware wallets only from the official vendor or authorised reseller and treat any found or gifted USB as hostile",
    "title": "Malicious USB Drive or Hardware Wallet Gift: Risk | AutoCat",
    "desc": "A USB device can emulate a keyboard, install malware or pose as a hardware wallet. Never plug in found or gifted USB devices; buy hardware wallets only from official vendors.",
    "keywords": "malicious usb drive crypto, badusb wallet stealer, found usb drive safe, fake hardware wallet mail, usb cable attack, juice jacking crypto, hardware wallet buy official",
    "lede": "A USB connector lets a device claim to be almost anything: a storage stick, a keyboard, a network adapter. The BadUSB class of attacks makes a drive or a charging cable behave like a keyboard, typing a script that opens a terminal and downloads malware the moment it is plugged in. A hardware wallet gift can be a tampered device or a device with a seed phrase the sender already knows.",
    "short": [
      {
        "b": "USB devices can pretend to be keyboards.",
        "t": "If the operating system sees a keyboard, the device can type commands and open a terminal before you react; this is how BadUSB and malicious cables work."
      },
      {
        "b": "Gifted hardware wallets are tampered by design.",
        "t": "A free or handed-over hardware wallet may contain a pre-generated seed phrase the sender knows, or be modified; only buy from the official vendor or an authorised reseller."
      },
      {
        "b": "Public charging ports carry data.",
        "t": "A public USB port or cable can be a computer in disguise; use a power-only cable or a data blocker for phone charging."
      }
    ],
    "blocks": [
      {
        "h": "The ways a USB device attacks a crypto user",
        "p": [
          "A BadUSB device or a compromised cable presents itself as a human-interface device and types a pre-programmed sequence — opening the Windows Run dialog or a terminal and fetching a script from the internet. It can happen within seconds of plugging in, so antivirus that scans files does not help. A storage drive can also carry a malicious file with a double extension or a fake folder, hoping you click it.",
          "A 'hardware wallet' that arrives by mail, as a gift from a 'giveaway' or on a secondhand listing can be tampered hardware or simply a genuine device whose seed phrase the seller already wrote down. If the device comes with a pre-filled seed card or asks you to enter a pre-supplied 24 words, the funds will never be yours alone."
        ],
        "table": {
          "head": [
            "Situation",
            "Risk",
            "What to do"
          ],
          "rows": [
            [
              "Found USB drive in a car park/lobby",
              "BadUSB or malware file",
              "Do not plug it in; hand it to security or dispose of it"
            ],
            [
              "USB charging cable as a gift",
              "Data cable with hidden chip",
              "Use a power-only cable or a data blocker"
            ],
            [
              "Free hardware wallet 'giveaway'",
              "Pre-seeded or tampered device",
              "Never use it; buy from the vendor"
            ],
            [
              "Secondhand hardware wallet",
              "Unknown seed/state",
              "Avoid; if it was reset by you, verify with vendor tool"
            ],
            [
              "Public charging USB port",
              "Data-capable host",
              "Use your own charger in the wall socket"
            ]
          ]
        }
      },
      {
        "h": "What to do if a suspicious USB was plugged in",
        "p": [
          "Unplug the device and disconnect the computer from the network. Treat the machine as compromised: from a different, clean device, move wallet funds to brand-new wallets with new seed phrases, change the passwords for email and exchanges, revoke exchange sessions and API keys, and check recent withdrawals. On the affected computer, run a full anti-malware scan; if anything unusual is found or you are unsure, reinstall the operating system rather than keep using it.",
          "For a hardware wallet that arrived unsolicited: do not plug it in, do not use any recovery phrase that came with it, and report the sender to the vendor. If you only connected a genuine device and it asked you to enter a seed phrase on a computer screen, stop — a hardware wallet's seed phrase should be shown by the device itself and never typed into a computer or phone."
        ],
        "code": {
          "lines": [
            "# if a suspicious USB was plugged in:",
            "#   1) unplug it, disconnect from the network",
            "#   2) from a CLEAN device: move wallet funds to NEW wallets",
            "#   3) change email + exchange passwords; revoke sessions",
            "#   4) revoke API keys; check withdrawal history",
            "#   5) run a full anti-malware scan on the PC",
            "#   6) if anything is found or unsure: reinstall the OS",
            "",
            "# buying a hardware wallet safely:",
            "#   - buy from the vendor's official store or authorised reseller",
            "#   - verify the device with the vendor's genuine-check tool",
            "#   - generate the seed phrase yourself on the device",
            "#   - never use a seed card that came with the device"
          ]
        }
      },
      {
        "h": "Using hardware wallets without the gift risk",
        "p": [
          "Buy the device directly from the manufacturer or a listed authorised reseller, not from a marketplace seller with a low price. When it arrives, run the vendor's integrity check, and on first use choose 'set up as new' so the device generates a fresh seed phrase and shows it on its own screen. Write that phrase on paper or metal offline, never into a phone or computer.",
          "A genuine hardware wallet never asks you to type its seed phrase on a computer and never asks for a 'wallet verification' signature on a website. If a device or a page does either, it is hostile or the site is phishing."
        ],
        "ul": [
          "<b>Found or gifted USB = hostile.</b> Do not plug it in; BadUSB needs seconds.",
          "<b>Buy hardware direct.</b> Official vendor or authorised reseller only.",
          "<b>Generate the seed yourself.</b> 'Set up as new'; never use a pre-supplied phrase.",
          "<b>Seed phrase on the device screen.</b> Never typed into a computer or website."
        ],
        "warn": "A 'free hardware wallet' won in a giveaway or offered by a stranger in chat is a common scam. The device usually comes with a seed phrase the sender already recorded, and the funds deposited to it are swept as soon as they arrive."
      }
    ],
    "faq": [
      {
        "q": "Is it safe to plug in a USB drive I found or was given?",
        "a": "No. A USB device can emulate a keyboard and run commands as soon as it is connected, or carry malware. Never plug in an unknown USB drive, cable or 'free' hardware wallet."
      },
      {
        "q": "Are cheap or secondhand hardware wallets safe to buy?",
        "a": "Buy only from the official vendor or an authorised reseller. Secondhand or gifted devices can be tampered or come with a seed phrase the seller knows; you should always generate the seed yourself on a verified device."
      },
      {
        "q": "What should I do if I plugged in a suspicious USB drive?",
        "a": "Unplug it and disconnect the network, then from a clean device move funds to new wallets, change passwords, revoke exchange sessions and API keys, and scan or reinstall the affected computer."
      },
      {
        "q": "Can a USB charging cable steal crypto?",
        "a": "A malicious cable can present as a keyboard or network adapter and install malware. Use a power-only cable or data blocker on public chargers, and do not use cables that came as unsolicited gifts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-clickfix-fake-captcha-command.html",
        "t": "Fake CAPTCHA paste-command malware",
        "d": "Another way malware gets installed and steals wallet data."
      },
      {
        "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html",
        "t": "Fake or tampered hardware wallet seed",
        "d": "How to spot a hardware wallet whose seed phrase was prepared by someone else."
      },
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "Check a Ledger is genuine",
        "d": "The vendor integrity check to run before first use."
      }
    ]
  },
  {
    "slug": "crypto-sec-exchange-new-device-login-alert",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Account Alerts",
    "question": "I got a 'new device login' alert from my exchange — is it me or an attacker?",
    "shortQ": "Open the exchange app and read the login history for the exact time, location and device: if it matches your own login or a VPN changing your apparent location, no action; if you do not recognise the device or location, assume the password is compromised — reset the password and 2FA from a clean device, sign out all sessions, revoke API keys and check withdrawal addresses and pending withdrawals",
    "title": "New Device Login Alert From Exchange: Real or Hack? | AutoCat",
    "desc": "A new device login alert can be your own login or a VPN location. Check the login history in the app; if the device is unknown, reset password and 2FA from a clean device now.",
    "keywords": "exchange new device login email, binance login alert not me, crypto exchange login from unknown device, exchange login notification, did someone hack my exchange account, exchange login history",
    "lede": "A login alert is supposed to be alarming: a new browser, a new IP address or a new country logged in to your exchange account. Sometimes it is simply you, a phone on mobile data or a VPN changing the country the exchange sees. The difference between a harmless alert and a break-in is visible in the login history details and in whether the alert itself is genuine — a phishing email can imitate the alert to make you click.",
    "short": [
      {
        "b": "Check the login history in the app.",
        "t": "The exchange's own login history lists time, IP location, device and whether the session is active; compare it with what you did. A VPN can make your own login look foreign."
      },
      {
        "b": "Do not use the email's links.",
        "t": "A phishing email copies the login alert and its 'secure my account' button. Open the exchange app or type the address yourself, and check the login history there."
      },
      {
        "b": "Unknown device = act immediately.",
        "t": "Change the password and reset the 2FA secret from a clean device, sign out all sessions, revoke API keys and remove unfamiliar withdrawal addresses, then check for pending withdrawals."
      }
    ],
    "blocks": [
      {
        "h": "Deciding whether the login was yours",
        "p": [
          "Look at the time, the operating system and browser, the city and the IP address. A login at the same time as your own attempt from a new browser is you. A location in another city can be your mobile carrier's gateway or a VPN; check whether you have one switched on. A device you do not own or a login time when you were asleep is not you. The exchange's active sessions list shows what is still logged in and lets you sign out other sessions.",
          "Make sure the alert itself is real: an email from a lookalike domain can show a fake 'login from Russia' and a link to 'secure account'. Open the app by typing the address and check the login history there; if the email's claim is not in the app's history, it was phishing."
        ],
        "table": {
          "head": [
            "What the history shows",
            "Likely explanation",
            "Action"
          ],
          "rows": [
            [
              "Login matches your time and device",
              "You",
              "No action; maybe confirm session list"
            ],
            [
              "Foreign city while VPN is on",
              "VPN exit node",
              "Turn off VPN or accept; check device still yours"
            ],
            [
              "Unknown browser on your PC after update",
              "New browser or profile",
              "Sign in yourself to verify; check permissions"
            ],
            [
              "Unknown device or a time you were asleep",
              "Account takeover",
              "Reset password + 2FA, revoke sessions, lock down"
            ],
            [
              "Alert email claim not in app history",
              "Phishing email",
              "Do not click; delete and report"
            ]
          ]
        }
      },
      {
        "h": "Locking down a compromised exchange account",
        "p": [
          "From a clean, trusted device, change the password to a new unique one and reset the 2FA secret — do not just add another factor on top of the attacker's existing entry. Sign out all sessions, delete every API key and recreate only what you use, and check the withdrawal address whitelist for addresses you did not add. Cancel any pending withdrawal and contact the exchange's fraud team if anything is already in progress.",
          "The attacker may also have changed your email or added a backdoor via the exchange's 'trusted devices' or subaccounts. Review the exchange's security page item by item: email, phone, 2FA, anti-phishing code, sessions and API keys. If the login alert mentioned a device you do not recognise, keep the evidence — IP, time, device string — for the exchange's fraud report and for the police."
        ],
        "code": {
          "lines": [
            "# if the login was NOT yours:",
            "#   1) from a clean device, change the exchange password",
            "#   2) reset the 2FA secret (not just add another factor)",
            "#   3) sign out all sessions / devices",
            "#   4) delete and rotate all API keys",
            "#   5) check withdrawal address whitelist, remove unknowns",
            "#   6) cancel pending withdrawals; check recent trades",
            "#   7) check the login email and phone are still yours",
            "#   8) contact exchange fraud support with details",
            "",
            "# evidence to keep:",
            "#   time, IP/location, device string, what changed"
          ]
        }
      },
      {
        "h": "Making the alert trustworthy in the future",
        "p": [
          "An alert is only useful if you believe it. Set the exchange's anti-phishing code so real emails carry your phrase, and use a passkey or hardware security key so a stolen password alone cannot log in. A withdrawal address whitelist and a short delay on new addresses gives you time to notice a takeover before funds leave.",
          "Do not click 'this was me' or 'secure my account' in an alert email; both buttons can belong to a phishing page. Use the app's active sessions page to confirm or sign out devices, and keep the email address on the account a dedicated crypto mailbox that an attacker cannot easily reset."
        ],
        "ul": [
          "<b>App first, email second.</b> The login history inside the account is the evidence; the email may be fake.",
          "<b>Unknown device changes everything.</b> Reset the password and 2FA secret, not just the password.",
          "<b>Audit the security page.</b> Sessions, API keys, address whitelist and contact details.",
          "<b>Keep the evidence.</b> Time, IP and device string help the exchange's fraud team."
        ],
        "warn": "A login alert with a 'secure my account' link can be a phishing email crafted to look like the alert. Never tap or click it; open the exchange app yourself and check the active sessions there."
      }
    ],
    "faq": [
      {
        "q": "Is a new device login alert always a hack?",
        "a": "No. Your own login from a new browser, a phone on mobile data or a VPN can trigger it. Check the login history in the exchange app: time, device and location match what you did means it was you."
      },
      {
        "q": "What do I do if an exchange login alert was not me?",
        "a": "From a clean device change the password and reset the 2FA secret, sign out all sessions, revoke API keys, remove unknown withdrawal addresses, cancel pending withdrawals and contact the exchange's fraud team."
      },
      {
        "q": "The alert email says login from another country — is it real?",
        "a": "Check it in the exchange app rather than the email. A VPN explains a foreign location for your own login, while a phishing email can invent one to make you click a fake 'secure account' link."
      },
      {
        "q": "Could a VPN cause a new location login alert?",
        "a": "Yes. The exchange sees the VPN's exit IP address, which can be in another city or country. If the device and time match your own login and the sessions list is clean, it is harmless."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-email-hacked-exchange-account-lockdown.html",
        "t": "Email hacked: exchange lockdown",
        "d": "The full cleanup when the reset path itself is compromised."
      },
      {
        "h": "/qa/crypto-sec-leaked-api-key-response.html",
        "t": "Leaked API key: what to do first",
        "d": "Revoking keys after a possible account breach."
      },
      {
        "h": "/qa/crypto-sec-phishing-email-display-name-spoof.html",
        "t": "Fake exchange email by display name",
        "d": "Why the alert email may not be from the exchange at all."
      }
    ]
  },
  {
    "slug": "crypto-sec-leaked-api-key-response",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · API Keys",
    "question": "My exchange API key leaked — what do I do first, and can funds be stolen?",
    "shortQ": "Delete the key in the exchange's API Management immediately — a leaked key is only the API key, so if withdrawals were never enabled and an IP whitelist was set, the exposure is limited to trading and data; if withdrawal permission was on, check withdrawal history and the address whitelist at once — then create a new key with minimal permissions, an IP whitelist and the secret stored in a manager",
    "title": "Leaked Exchange API Key: What to Do First | AutoCat",
    "desc": "Delete a leaked API key immediately, then check what it had permission to do. Withdrawals disabled plus an IP whitelist limits exposure to trading and data; rotate the rest.",
    "keywords": "leaked api key exchange, exchange api key compromised, revoke api key github, binance api key leaked what to do, api key withdrawal disabled, rotate exchange api key",
    "lede": "An exchange API key is a pair — a public key and a secret — and whoever holds both can send requests as your bot. If the key had only read or trading permission, the damage is limited: someone could trade on your account or see your balances, but not withdraw. If withdrawals were enabled, the situation is worse. The response is ordered: revoke the key, examine what it did, then tighten permissions before creating a replacement.",
    "short": [
      {
        "b": "Delete the key before anything else.",
        "t": "In API Management, delete the leaked key and its secret. A key cannot be paused safely; deleting it stops all use immediately, including the attacker's."
      },
      {
        "b": "Check what the key could do.",
        "t": "Read-only keys expose data; trading keys can place orders or close positions maliciously; withdrawal keys can send funds out if the venue allowed withdrawals without an IP whitelist."
      },
      {
        "b": "Replace with minimal scope.",
        "t": "New key: only the permissions the bot genuinely needs, an IP whitelist bound to the server, withdrawals off, and the secret stored in a secret manager rather than in code or a repository."
      }
    ],
    "blocks": [
      {
        "h": "Assessing what a leaked key can do",
        "p": [
          "Exchange keys come with permissions. A read-only key cannot trade or withdraw. A trading key can place and cancel orders — which could mean deliberately losing trades against the attacker if liquidity is thin — and can query your balances. Withdrawal permission, where the exchange permits it, is normally restricted to keys with an IP whitelist, so a key without one may never have been able to withdraw; a key with withdrawals enabled and a whitelist is the dangerous case if the attacker's IP is on it.",
          "Keys leak through public repositories (a .env file committed to GitHub), logs, screenshots, pasted error messages and compromised machines. GitHub's secret scanning may notify the exchange, which can disable the key automatically; do not wait for that notice."
        ],
        "table": {
          "head": [
            "Permission the leaked key had",
            "What an attacker can do",
            "Priority action"
          ],
          "rows": [
            [
              "Read only",
              "See balances, orders, history",
              "Delete key; check privacy"
            ],
            [
              "Spot/Futures trading",
              "Place/cancel orders, lose funds via bad trades",
              "Delete key; review order history for strange trades"
            ],
            [
              "Withdrawals (with IP whitelist)",
              "Withdraw to whitelisted addresses from that IP",
              "Delete key; check withdrawal history; contact support"
            ],
            [
              "Withdrawals without IP whitelist",
              "Usually not allowed by the venue",
              "Delete key; verify withdrawal history empty"
            ],
            [
              "Universal transfer / subaccount",
              "Move funds between accounts",
              "Delete key; audit subaccount transfers"
            ]
          ]
        }
      },
      {
        "h": "The response in order",
        "p": [
          "Log in to the exchange, go to API Management and delete the leaked key. Review the recent API activity, order history and withdrawals for anything you did not create — odd tiny orders, cancelled orders, transfers. If withdrawals were possible and anything is missing, contact the exchange's fraud team immediately with the timestamps and the key's prefix, and consider whether the account's other credentials were also on the compromised machine.",
          "Change the account password and reset 2FA from a clean device if the key leaked from a computer that may be compromised. Search your repositories and chat history for the key and remove it; a deleted commit is still in git history, so purge it. Then create a new key: only the needed permissions, IP whitelist for the server's current address, withdrawal permission off, and store the secret in a secret manager or environment variable that is not committed."
        ],
        "code": {
          "lines": [
            "# leaked API key response order:",
            "#   1) API Management -> DELETE the key now",
            "#   2) review API activity, orders, withdrawals, transfers",
            "#   3) if withdrawal permission was on: check withdrawals",
            "#        -> contact exchange fraud support immediately",
            "#   4) change account password + reset 2FA from clean device",
            "#   5) remove key from code, logs, screenshots, git history",
            "#   6) create a new key: minimal permissions + IP whitelist",
            "#   7) store the new secret in a secret manager, not in git",
            "",
            "# if the key was in a public repo:",
            "#   assume it is taken within seconds of push"
          ]
        }
      },
      {
        "h": "Preventing the next leak",
        "p": [
          "Keep keys out of source code. Use environment variables or a secret manager, add .env to .gitignore, and enable secret scanning on repositories. Never paste a key or secret into a support chat, an issue tracker, a screenshot or an AI prompt. Use a separate key per service so a single leak affects one bot and deleting it does not stop everything.",
          "Set an IP whitelist on every key even when the venue does not require it, and disable withdrawal permission unless a specific, supervised process needs it. Rotate keys when a server is decommissioned or a team member leaves, and review the API key list every so often for keys you do not recognise."
        ],
        "ul": [
          "<b>Delete first.</b> Revoking the key stops the leak at the source before investigating.",
          "<b>Read the permissions.</b> A leaked trading key can lose money even without withdrawal access.",
          "<b>Purge git history.</b> Removing the line is not enough if the commit is already public.",
          "<b>Scope the replacement.</b> Minimal permissions, IP whitelist, no withdrawals, secret manager."
        ],
        "warn": "Once an API secret has been pushed to a public repository or posted in a chat, assume it is compromised within seconds — bots scan for these keys continuously. Deleting the key is the only fix; changing the secret without deleting is not possible on most exchanges."
      }
    ],
    "faq": [
      {
        "q": "Can someone steal funds with a leaked exchange API key?",
        "a": "Only if the key had withdrawal permission enabled and the venue allowed it (usually requiring an IP whitelist). A read-only or trading key cannot withdraw, but it can see balances or place malicious trades."
      },
      {
        "q": "What is the first thing to do when an API key leaks?",
        "a": "Delete the key in the exchange's API Management immediately. Then check recent orders, withdrawals and transfers for unauthorized activity and contact the exchange's fraud team if anything is missing."
      },
      {
        "q": "I pushed my API key to GitHub — is deleting the commit enough?",
        "a": "No. The key stays in git history and in forks and caches, and scanners find it within seconds. Delete the key at the exchange first, then purge the history and rotate everything that was in the same file."
      },
      {
        "q": "How should I store the new API secret?",
        "a": "In a secret manager or environment variables outside the repository, with a key that has only the needed permissions, an IP whitelist for the server and withdrawal permission off."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchange-api-key-ip-whitelist-error.html",
        "t": "Exchange API key IP whitelist error",
        "d": "Why an IP-restricted key fails as soon as the server IP changes."
      },
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "API key permissions for trading",
        "d": "Which permission each bot action needs and how to keep withdrawals off."
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "Wallet passkey sign-in",
        "d": "Another account access factor that can be revoked after a compromise."
      }
    ]
  },
  {
    "slug": "crypto-sec-email-hacked-exchange-account-lockdown",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Account Takeover",
    "question": "My email account was hacked — how do I protect my crypto exchange accounts?",
    "shortQ": "Your email is the reset key for every exchange, so regain the mailbox first: change its password and 2FA from a clean device, revoke sessions and app passwords, check forwarding rules: then lock each exchange — reset its password and 2FA secret, sign out sessions, delete API keys, remove unknown withdrawal addresses, check pending withdrawals and contact support if the login email was changed",
    "title": "Email Hacked: Lock Down Your Crypto Exchange Accounts | AutoCat",
    "desc": "An email takeover can reset every exchange account. Regain the mailbox, revoke sessions, then reset each exchange password and 2FA and check for changed login emails or withdrawals.",
    "keywords": "email hacked exchange account, gmail hacked crypto, email takeover binance, recover exchange after email hacked, email forwarding rule hacker, secure crypto after email breach",
    "lede": "Every exchange account points back to an email address: forgotten passwords, login confirmations and sometimes KYC notices all go there. When an attacker gets into that mailbox, the exchanges are one 'forgot password' away. The attacker often leaves quietly — adding a forwarding rule, reading emails, waiting for a large deposit — so acting quickly and auditing what changed matters as much as changing the password.",
    "short": [
      {
        "b": "Regain the mailbox first.",
        "t": "Change the email password from a clean device, turn on the strongest 2FA, sign out all sessions and app passwords, and remove any forwarding rules or recovery addresses the attacker added."
      },
      {
        "b": "Then reset each exchange.",
        "t": "Change the exchange password and 2FA secret — not just the password — sign out sessions, revoke API keys and check the withdrawal address list for entries you did not add."
      },
      {
        "b": "Look for quiet changes.",
        "t": "An attacker who changed the exchange's login email, added a subaccount, a trusted device or a whitelisted address can keep access after your password reset; review those fields and contact official support."
      }
    ],
    "blocks": [
      {
        "h": "What the attacker can do from a mailbox",
        "p": [
          "With mailbox access, an attacker can request password resets on every exchange account registered there, read the confirmation links, approve new withdrawal addresses and see your KYC messages. They often set a forwarding rule or an app-specific password so they keep access after a password change, and delete the alert emails so you notice nothing. Some attackers search mail for exchange statements to estimate balances before acting.",
          "If the mailbox was tied to the exchange as the reset email, the exchanges treat any reset from it as legitimate — including changes to 2FA and withdrawal whitelist. That is why the mailbox password and its 2FA must be as strong as the exchange's, and why a dedicated crypto email is worth considering."
        ],
        "table": {
          "head": [
            "Check in the email account",
            "What to look for",
            "Fix"
          ],
          "rows": [
            [
              "Sessions and devices",
              "Unknown session or app password",
              "Sign out everywhere; remove app passwords"
            ],
            [
              "Forwarding and filters",
              "A rule forwarding mail to a stranger",
              "Delete it; check 'mark as read' rules too"
            ],
            [
              "Recovery email and phone",
              "Changed to an unknown value",
              "Set back to your own; enable passkey 2FA"
            ],
            [
              "Sent mail / trash",
              "Exchange emails deleted or reset links requested",
              "Note which exchanges were targeted"
            ],
            [
              "Exchange login email",
              "Changed by the attacker",
              "Contact exchange official support to restore"
            ]
          ]
        }
      },
      {
        "h": "Locking down each exchange account",
        "p": [
          "For every exchange that uses that email, log in from a clean device with the new password, reset the 2FA secret to a new authenticator entry or security key, sign out all sessions, and delete every API key. Check the withdrawal address book or whitelist for addresses added during the incident and remove them; check pending withdrawals and cancel anything unfamiliar. Review the account's login email and phone — if the attacker changed them, you may be locked out and must use the exchange's official identity recovery.",
          "Change the password and 2FA on any bank, payment or other account also tied to the mailbox. If the attacker transferred or withdrew funds, contact the exchange's fraud team and the police immediately with timestamps, IPs and transaction details; speed matters for any freeze."
        ],
        "code": {
          "lines": [
            "# order of operations after an email takeover:",
            "#   1) email: new password, passkey/2FA, sign out sessions,",
            "#      remove app passwords, forwarding rules, extra recovery",
            "#   2) each exchange: new password, RESET 2FA secret,",
            "#      sign out sessions, delete API keys",
            "#   3) withdrawal whitelist: remove unknown addresses",
            "#   4) check pending withdrawals and recent trades",
            "#   5) verify the exchange login email/phone are still yours",
            "#   6) any funds missing -> exchange fraud team + police",
            "",
            "# do the exchange resets from a clean device,",
            "# not from the possibly infected PC"
          ]
        }
      },
      {
        "h": "Making the next takeover harder",
        "p": [
          "Move crypto exchange accounts to a dedicated mailbox that is not used anywhere else, protect it with a passkey or hardware security key, and keep the mailbox recovery options current. Use unique passwords stored in a password manager, so a breach at one site does not give the attacker the mailbox password. Set each exchange's anti-phishing code and a withdrawal address whitelist with a delay.",
          "Remember that an exchange support team will never ask for your password or 2FA code to 'restore' access; if the mailbox was used to contact support as you, the attacker may try social engineering next. Follow up with the exchange through the official site and verify any change in the app."
        ],
        "ul": [
          "<b>Mailbox first.</b> Everything else is reset through it; regain it from a clean device.",
          "<b>Reset the 2FA secret.</b> A password change alone leaves the attacker's authenticator entry active until 2FA is reset.",
          "<b>Check quiet changes.</b> Forwarding rules, whitelist addresses, login email and API keys.",
          "<b>Dedicated email.</b> Separate the crypto mailbox from social and shopping accounts."
        ],
        "warn": "If the attacker changed the exchange account's email or 2FA, do not create a new account. Use the exchange's official account recovery and identity verification; duplicate accounts are frozen and the funds in the new one can be lost."
      }
    ],
    "faq": [
      {
        "q": "My email was hacked — are my exchange accounts at risk?",
        "a": "Yes, if the exchanges use that email for password resets and login alerts. Regain the mailbox first, then reset each exchange's password and 2FA secret and check for changes the attacker made."
      },
      {
        "q": "What should I reset on my exchange after an email hack?",
        "a": "Password, 2FA secret, active sessions, API keys and withdrawal address whitelist. Also check pending withdrawals, recent trades, the registered login email and phone."
      },
      {
        "q": "How do I know if the hacker changed my exchange account's email?",
        "a": "The exchange stops sending normal messages or the login says the email is not recognised. Contact the exchange's official support with identity documents to restore the account; do not open a duplicate account."
      },
      {
        "q": "How can I prevent an email hack from reaching my crypto?",
        "a": "Use a dedicated email account for exchanges with a passkey or hardware security key, unique passwords in a password manager, and anti-phishing codes and withdrawal whitelists on the exchanges."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-unique-email-exchange-account.html",
        "t": "Dedicated email for exchanges",
        "d": "Isolating crypto accounts from a compromised mailbox."
      },
      {
        "h": "/qa/crypto-sec-exchange-new-device-login-alert.html",
        "t": "New device login alert from exchange",
        "d": "Reading the login history and what to do if the login was not you."
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "Seed phrase screenshot in iCloud",
        "d": "Cleaning cloud copies of wallet secrets after a compromise."
      }
    ]
  },
  {
    "slug": "crypto-sec-cold-storage-offline-wallet",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Security · Cold Storage",
    "question": "What is cold storage, and how do I set up an offline crypto wallet?",
    "shortQ": "Cold storage means keys that are generated and kept offline: a hardware wallet or an air-gapped device holds the private keys, you write the seed phrase on paper or metal and keep it offline, and the device only connects briefly to sign a transaction — it removes remote theft as a route, while the seed backup becomes the single thing to protect from fire, loss and theft",
    "title": "What Is Cold Storage and How to Set It Up | AutoCat",
    "desc": "Cold storage keeps private keys offline on a hardware wallet or air-gapped device, backed by a paper or metal seed phrase. It protects against remote theft, not physical loss.",
    "keywords": "what is cold storage crypto, how to set up cold storage, offline wallet crypto, hardware wallet cold storage, air gapped wallet, cold wallet setup guide",
    "lede": "A hot wallet lives on a phone or computer that is online; its keys are one malware infection away from a thief. Cold storage moves the keys off every networked device: the hardware wallet generates them inside its secure chip, signs transactions without exposing them to the internet, and the backup exists only on paper or metal. It is the standard way to hold funds you do not trade day to day.",
    "short": [
      {
        "b": "Keys never touch the internet.",
        "t": "A hardware wallet or an air-gapped computer generates the seed and signs transactions offline; a computer can send the transaction data but cannot read the key."
      },
      {
        "b": "The seed backup is the real backup.",
        "t": "If the device is lost, the paper or metal seed phrase restores the wallet on a new device. Without that backup the funds are unreachable — so it is stored offline in two places."
      },
      {
        "b": "Cold storage is not insurance against you.",
        "t": "Phishing that tricks you into sending to a wrong address, a tampered device, a lost seed or a fake 'support' call still work; cold storage removes remote key theft, not every risk."
      }
    ],
    "blocks": [
      {
        "h": "Choosing the kind of cold storage",
        "p": [
          "A hardware wallet (Ledger, Trezor, Keystone, Coldcard and others) is a small device that generates the seed internally, shows addresses and transaction details on its own screen, and signs only after you confirm. An air-gapped setup adds a gap: the device has no USB or network connection and exchanges data by QR code or microSD. A plain offline computer with wallet software is possible but more error-prone for most users, and a paper wallet (printing a private key) risks losing the key to paper damage and is not recommended for large amounts.",
          "Whichever you pick, the seed phrase is the backup and the only way to recover if the device dies. Some devices also support a passphrase (25th word) that creates a hidden wallet; it must be stored separately or the hidden wallet is lost."
        ],
        "table": {
          "head": [
            "Option",
            "Keys held",
            "Best for",
            "Main risk"
          ],
          "rows": [
            [
              "Hardware wallet (USB/NFC)",
              "On device secure chip",
              "Most users, long-term holding",
              "Seed backup loss or phishing approvals"
            ],
            [
              "Air-gapped hardware wallet",
              "On device, QR/microSD data",
              "Large holdings, extra isolation",
              "Seed loss; wrong address via QR"
            ],
            [
              "Offline computer wallet",
              "On an offline PC",
              "Technical users",
              "Malware during setup, backup mistakes"
            ],
            [
              "Paper wallet",
              "Printed private key",
              "Small amounts / collector",
              "Paper damage, insecure generation"
            ],
            [
              "Exchange account",
              "Custodied by venue",
              "Active trading",
              "Exchange insolvency and hacks"
            ]
          ]
        }
      },
      {
        "h": "Setting up cold storage step by step",
        "p": [
          "Buy the device from the official vendor, verify its integrity in the vendor's tool, and choose 'set up as new' so the device generates a fresh seed. Write the 24 words by hand on paper or stamp on metal — never photograph them and never type them into a computer. Verify the backup by restoring it on the device (or a spare) before sending any funds. Then install the vendor's companion app, create accounts, and confirm the receive address on the device screen when you first send a small test amount.",
          "When you send a transaction, the online computer prepares it and the device shows the amount, destination and network fee for confirmation. Always read the address on the device's own screen and compare it with the one you intended; a compromised computer can substitute a different address in the transaction request. Confirm, broadcast, and check the explorer."
        ],
        "code": {
          "lines": [
            "# cold storage setup:",
            "#   1) buy the device from the vendor's official store/reseller",
            "#   2) run the vendor's genuine check (e.g. Ledger Live or",
            "#      Trezor Suite integrity check)",
            "#   3) 'set up as new' -> write 24 words on paper or metal",
            "#   4) verify the backup by restoring it offline",
            "#   5) store the seed offline in TWO places, away from the device",
            "#   6) install companion app; get receive address",
            "#   7) show/verify the receive address on the DEVICE screen",
            "#   8) send a small test, confirm on a block explorer, then the rest",
            "",
            "# every spend: read the address and amount on the DEVICE,",
            "# not only on the computer screen"
          ]
        }
      },
      {
        "h": "Living with cold storage",
        "p": [
          "Keep the hardware wallet in a safe place and its seed backup somewhere separate. If you use a passphrase, store it apart from the seed so one stolen item is not enough. Do not lend the device or type the seed phrase to 'recover' it on a website; recovery happens only through the device's own software or another hardware wallet. Update the device firmware only through the vendor's official app.",
          "For occasional spending, move a small amount from cold storage to a hot wallet rather than carrying the cold device around. For inheritance, leave instructions in a will or a sealed letter about where the backup is and how to use it, without putting the phrase itself in an email."
        ],
        "ul": [
          "<b>Generate on the device.</b> Use 'set up as new'; never accept a pre-made seed.",
          "<b>Write the seed offline.</b> Two copies on paper or metal, separate from the device.",
          "<b>Read the device screen.</b> The address and amount shown there are the truth.",
          "<b>Test first.</b> A small send confirms the address before a large one."
        ],
        "warn": "A message that offers to 'recover' or 'unlock' a cold wallet by having you enter its seed phrase on a website is phishing. Recovery happens only on the device or in the vendor's official software; the seed phrase has no legitimate online use."
      }
    ],
    "faq": [
      {
        "q": "What is cold storage in crypto?",
        "a": "Cold storage is keeping private keys offline on a hardware wallet or air-gapped device, with the seed phrase written on paper or metal. Transactions are signed offline, so remote malware cannot take the keys."
      },
      {
        "q": "How much should I keep on a hardware wallet?",
        "a": "Anything you do not intend to trade in the near term is a candidate for cold storage. Many people keep spending money in a hot wallet and the bulk of holdings on the hardware wallet."
      },
      {
        "q": "What happens if my hardware wallet breaks or is lost?",
        "a": "You restore the wallet from its seed phrase on a new compatible device. That is why the paper or metal backup, kept offline in two places, is the most important part of cold storage."
      },
      {
        "q": "Is a paper wallet the same as cold storage?",
        "a": "A paper wallet is a printed private key. It is offline, but it is fragile and easy to lose or mis-generate, so hardware wallets are recommended for meaningful amounts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How to store a seed phrase offline",
        "d": "The paper or metal backup routine that cold storage depends on."
      },
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "Check a Ledger is genuine",
        "d": "The vendor tool that verifies a hardware wallet before first use."
      },
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "Restore a wallet on a new device",
        "d": "How the seed phrase restores a hardware wallet after a loss."
      }
    ]
  },
  {
    "slug": "crypto-hw-ledger-genuine-device-check",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Ledger",
    "question": "How do I check that a Ledger hardware wallet is genuine before using it?",
    "shortQ": "Buy it from Ledger's official store or an authorised reseller, install Ledger Live from ledger.com, connect the device and run the genuine check in Ledger Live's device manager: it verifies the device's secure chip certificate with Ledger; then choose 'set up as new' so the device generates its own 24-word phrase — never use a pre-written seed card or a device that came already initialized",
    "title": "How to Verify a Ledger Hardware Wallet Is Genuine | AutoCat",
    "desc": "Run Ledger Live's genuine check on a Ledger bought from the official store, then set it up as new so the device generates its own seed phrase. Never use a pre-filled seed card.",
    "keywords": "ledger genuine check, is my ledger genuine, ledger live genuine check, fake ledger device, ledger setup new device, hardware wallet verify genuine",
    "lede": "Hardware wallets are targeted because a tiny change in the supply chain — a pre-initialized device, a fake box, a tampered seller — gives an attacker the seed phrase before the buyer ever uses it. Ledger's defense is a cryptographic genuine check built into Ledger Live: the device's secure element proves it holds a certificate issued to Ledger, and the app verifies it. Combined with setting up the device as new, it catches the common tampering cases.",
    "short": [
      {
        "b": "Buy from the official source.",
        "t": "Order from Ledger's own store or a listed authorised reseller. A cheap marketplace or secondhand device is the main tampering risk."
      },
      {
        "b": "Run the genuine check in Ledger Live.",
        "t": "Connect the device, open Ledger Live's device manager and start the genuine check; it verifies the device's secure-chip certificate with Ledger's servers."
      },
      {
        "b": "Set it up as new, not as a restore.",
        "t": "The device must generate its own 24-word phrase and show it on its screen; if the box includes a pre-filled recovery sheet, do not use the device."
      }
    ],
    "blocks": [
      {
        "h": "What the genuine check actually verifies",
        "p": [
          "A Ledger device has a secure element that holds a certificate signed by Ledger at manufacture. When you run the genuine check, Ledger Live asks the device to prove it holds that certificate and sends the proof to Ledger's servers for verification. A counterfeit or heavily modified device fails the check; a device bought new from the official store passes and lets you proceed to set up the PIN and seed.",
          "The check runs in Ledger Live's My Ledger or device manager section and needs the device unlocked with its PIN. It does not change the device or expose the seed phrase; the seed never leaves the device's secure element. A firmware update may run alongside it and should also come only from Ledger Live's official app."
        ],
        "table": {
          "head": [
            "Check",
            "Pass looks like",
            "What to do if it fails"
          ],
          "rows": [
            [
              "Device genuine check in Ledger Live",
              "Green confirmation from Ledger",
              "Do not use; contact Ledger support with the order"
            ],
            [
              "Packaging and box",
              "Sealed, official materials",
              "A tampered box or missing seal is a reason to stop"
            ],
            [
              "Seed card in the box",
              "None — the device shows the phrase",
              "Never use a pre-written sheet; the device makes its own seed"
            ],
            [
              "Device state on first boot",
              "'Set up as new device' prompt",
              "If already initialized, return it"
            ],
            [
              "Firmware source",
              "Updates offered in Ledger Live",
              "Never install firmware from a link in email or chat"
            ]
          ]
        }
      },
      {
        "h": "First-use sequence for a new Ledger",
        "p": [
          "Download Ledger Live only from ledger.com, verify the download, install it on a computer you trust, and open My Ledger with the device connected by the original cable. Run the genuine check and any offered firmware update from the app. Then choose 'Set up as new device', pick a PIN of 4 to 8 digits, and write down the 24 words shown on the device's screen in order — the screen, not the computer; Ledger Live never displays the phrase.",
          "Verify the backup by checking the words on the device when it asks or by restoring to a spare device later. Ledger Live then lets you install coin apps and add accounts. Test with a small amount first and confirm the receive address on the device screen."
        ],
        "code": {
          "lines": [
            "# first-use checklist for a Ledger:",
            "#   1) bought from Ledger official store or authorised reseller",
            "#   2) Ledger Live installed from ledger.com only",
            "#   3) connect device -> My Ledger -> genuine check",
            "#   4) accept firmware update from Ledger Live only",
            "#   5) choose 'Set up as new device'",
            "#   6) set a PIN, write the 24 words shown ON DEVICE",
            "#   7) confirm the seed backup (device verification)",
            "#   8) install coin apps, add account, verify address on device",
            "#   9) send a small test transaction first",
            "",
            "# red flags: device arrives pre-initialized, seed sheet in box,",
            "# genuine check fails, seller asks you to enter a seed"
          ]
        }
      },
      {
        "h": "What the genuine check does not cover",
        "p": [
          "The check proves the hardware is Ledger's; it does not stop you from being tricked into entering your seed phrase on a phishing website or typing it into a computer, nor does it stop a fake 'Ledger Live' site from showing a seed form. Ledger's own software never asks for the 24 words after setup; any screen that does is not Ledger. Bookmark ledger.com and use only the installed app.",
          "A genuine device bought secondhand can still be risky if the previous owner recorded the seed; the fix is to reset it and generate a new seed with you watching. If you already used a device with a seed that came from the box or someone else, create a new seed on a verified device and move funds."
        ],
        "ul": [
          "<b>Genuine check in Ledger Live.</b> Verifies the secured chip certificate with Ledger.",
          "<b>Set up as new.</b> The device must generate the 24 words itself.",
          "<b>Never a seed card in the box.</b> Ledger devices never ship with a pre-filled phrase.",
          "<b>No seed entry in software.</b> Ledger Live never asks for the recovery phrase."
        ],
        "warn": "A 'Ledger Live' update link sent by email or a pop-up that asks for your 24 words is phishing, not Ledger. Download the app only from ledger.com, and never type the seed phrase into a computer or website."
      }
    ],
    "faq": [
      {
        "q": "How can I tell if my Ledger is genuine?",
        "a": "Run the genuine check in Ledger Live's device manager. The device proves its secure-chip certificate to Ledger's servers; a counterfeit fails. Also buy only from Ledger or an authorised reseller and set the device up as new."
      },
      {
        "q": "What should I do if Ledger Live says the genuine check failed?",
        "a": "Do not use the device or deposit funds to it. Contact Ledger support through ledger.com with your order details and follow their return process."
      },
      {
        "q": "Can a Ledger come with a pre-written seed phrase?",
        "a": "No. A genuine new Ledger generates the recovery phrase on its own screen during setup. A pre-filled seed sheet in the box is a tampering attempt, and funds sent to it can be stolen."
      },
      {
        "q": "Does the genuine check protect my seed phrase?",
        "a": "It verifies the hardware. It does not stop phishing that asks you to type the seed phrase on a website. Ledger Live and the device never ask for the 24 words after setup."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html",
        "t": "Fake or tampered hardware wallet seed",
        "d": "How to spot a device whose seed was prepared by someone else."
      },
      {
        "h": "/qa/crypto-hw-ledger-firmware-update-interrupted.html",
        "t": "Ledger firmware update interrupted",
        "d": "What to do if the update stalls or the device reboots to recovery."
      },
      {
        "h": "/qa/crypto-hw-secure-element-chip-wallet.html",
        "t": "Secure element chip in a wallet",
        "d": "What the chip inside a hardware wallet does for key protection."
      }
    ]
  },
  {
    "slug": "crypto-hw-ledger-firmware-update-interrupted",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Ledger",
    "question": "My Ledger firmware update was interrupted or failed — is my crypto safe?",
    "shortQ": "Your funds are safe: the seed phrase lives in the device's secure element and is not erased by a failed update, so the device can usually be put back into update mode and retried; do not unplug it mid-update, use the original USB cable and a direct port, reopen Ledger Live and let it redo the update or repair the firmware — and never enter your seed phrase into a computer or website as a 'fix'",
    "title": "Ledger Firmware Update Interrupted or Failed: What Now | AutoCat",
    "desc": "An interrupted Ledger firmware update does not erase the seed phrase. Retry the update in Ledger Live with the original cable; never type the seed into a computer as a fix.",
    "keywords": "ledger firmware update failed, ledger update interrupted, ledger stuck in update mode, ledger repair firmware, ledger bootloader update, ledger live firmware error",
    "lede": "A firmware update writes new operating software to the device's secure element. If the computer sleeps, the cable slips or the app is closed mid-write, the device can appear stuck on a logo or a bootloader screen. The seed phrase is stored separately and survives an interrupted update, so the normal cure is simply to put the device back into update mode and let Ledger Live finish.",
    "short": [
      {
        "b": "The seed is not erased by a failed flash.",
        "t": "The recovery phrase stays in the secure element while firmware is rewritten; a failed or interrupted update leaves the keys intact on the device."
      },
      {
        "b": "Reconnect and let Ledger Live retry.",
        "t": "Keep the device plugged in, reopen Ledger Live on the same official app, and follow the firmware recovery/repair prompt; the app detects a device in bootloader mode."
      },
      {
        "b": "Better USB makes it less likely.",
        "t": "Use the cable in the box, a direct port rather than a hub, a charged laptop on mains and do not touch the device during the write."
      }
    ],
    "blocks": [
      {
        "h": "What an interrupted update does to the device",
        "p": [
          "The device starts in one of two states after an interruption: it stays on the update screen asking to be reconnected, or it shows a bootloader/recovery mode that Ledger Live can detect. Neither state means the seed phrase is gone. The secure element holds the seed separately from the firmware; if the update cannot finish, Ledger Live offers a repair or a reinstall that writes the firmware again.",
          "The one thing that does erase the device is a factory reset or wiping the PIN too many times — that clears the seed from the device, and you would restore it from your written backup. An update does not ask you to wipe; do not choose a reset as a shortcut."
        ],
        "table": {
          "head": [
            "What the device shows",
            "What it means",
            "What to do"
          ],
          "rows": [
            [
              "Frozen on the update logo",
              "The write did not complete",
              "Keep plugged in; reopen Ledger Live; retry the update"
            ],
            [
              "Bootloader / recovery screen",
              "Device waiting for firmware",
              "Ledger Live recognizes it; use the repair option"
            ],
            [
              "Device turns on normally with PIN",
              "Update did not start or rolled back",
              "Retry the update from My Ledger"
            ],
            [
              "'Wrong PIN' after too many tries",
              "Device may have reset the seed",
              "Restore from your written seed phrase backup"
            ],
            [
              "Device not detected at all",
              "Cable, port or battery problem",
              "Try the original cable, a direct port, charge first"
            ]
          ]
        }
      },
      {
        "h": "Finishing the update safely",
        "p": [
          "Use the same computer and the Ledger Live installed from ledger.com. Connect the device with the original cable to a direct USB port, keep the laptop on mains power with sleep disabled, and let Ledger Live detect the device. If the app offers 'repair' or a firmware reinstall for a bootloader device, accept it and do not unplug until it says it is done. The process can take several minutes; a progress bar that pauses is not a reason to pull the cable.",
          "After the update completes, the device asks for the PIN and then shows the firmware is current. Open My Ledger, confirm the device is genuine and up to date, and check that your accounts and addresses are unchanged. A small test transaction or an address check confirms everything is in place."
        ],
        "code": {
          "lines": [
            "# finishing an interrupted Ledger update:",
            "#   1) keep the Ledger plugged in (do not unplug mid-write)",
            "#   2) use the original cable, direct port, laptop on mains",
            "#   3) disable sleep; close other USB apps",
            "#   4) open Ledger Live (from ledger.com) and wait for detection",
            "#   5) accept the firmware repair/retry prompt; let it finish",
            "#   6) unlock with PIN; confirm firmware version",
            "#   7) check accounts/addresses unchanged; small test send",
            "",
            "# NEVER:",
            "#   - enter the 24 words into a website or chat as a 'fix'",
            "#   - choose a factory reset to 'solve' the update",
            "#   - install firmware from an email link or third-party tool"
          ]
        }
      },
      {
        "h": "When the device really will not recover",
        "p": [
          "If the device is not detected on two cables and two computers, or it fails the genuine check after the update, contact Ledger support through ledger.com with the model and what the screen shows. The funds are not lost with the device: a new compatible hardware wallet restored from your written 24-word backup will show the same accounts. Restoring on a new device is safer than buying a used replacement.",
          "While the device is unusable, do not enter the seed phrase anywhere online to 'verify' it works. The only legitimate use of the phrase is restoring it on a hardware wallet or an official wallet app during a restore flow."
        ],
        "ul": [
          "<b>Stay plugged in.</b> Reopen Ledger Live and let it finish or repair the firmware.",
          "<b>Original cable, direct port.</b> Hubs, weak cables and sleep are the usual interruptions.",
          "<b>Do not wipe.</b> A factory reset would erase the device's copy of the seed for no reason.",
          "<b>Restore on a new device.</b> If the hardware is dead, the written seed restores everything."
        ],
        "warn": "A website or a 'support agent' that says it can fix the update by having you type your 24-word phrase is stealing the wallet. Ledger support never asks for the seed phrase, and the official app cannot fix an update through a browser form."
      }
    ],
    "faq": [
      {
        "q": "Did an interrupted Ledger update erase my crypto?",
        "a": "No. The seed phrase is stored separately in the secure element and is not wiped by an interrupted firmware write. Reconnect the device and let Ledger Live retry or repair the update."
      },
      {
        "q": "Why is my Ledger stuck on the update screen?",
        "a": "The firmware write did not complete, often because the computer slept or the cable moved. Keep it plugged in, reopen Ledger Live, and follow the repair prompt for a device in bootloader mode."
      },
      {
        "q": "Will a firmware update ask me to re-enter my seed phrase on the computer?",
        "a": "No. Ledger Live never asks for the 24-word phrase after setup. If anything asks you to type the seed during an update, it is phishing."
      },
      {
        "q": "My Ledger will not be detected at all — now what?",
        "a": "Try the original cable and another computer with USB power, and charge the device first. If it still fails, contact Ledger support; a new device restored from your written seed phrase will show the same funds."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ledger-live-synchronization-error.html",
        "t": "Ledger Live sync error",
        "d": "Fixing Ledger Live connection and synchronization problems."
      },
      {
        "h": "/qa/crypto-hw-ledger-nano-wont-turn-on-charge.html",
        "t": "Ledger Nano won't turn on or charge",
        "d": "Battery and USB problems that also make the device undetectable."
      },
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "Restore a Ledger on a new device",
        "d": "How the written seed phrase recovers the wallet if the hardware fails."
      }
    ]
  },
  {
    "slug": "crypto-hw-ledger-nano-wont-turn-on-charge",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Ledger",
    "question": "My Ledger Nano won't turn on or charge — what can I do?",
    "shortQ": "Try the original cable in a direct powered USB port and leave it charging for about 30 minutes, hold the button and check whether the screen wakes; many 'dead' Nanos are a charge-only cable, a flat battery or a crashed display, not a dead wallet — if the hardware is truly broken, the written 24-word seed phrase restores the funds to a new device, so the device can be replaced",
    "title": "Ledger Nano Won't Turn On or Charge: Troubleshooting | AutoCat",
    "desc": "Most 'dead' Ledger Nanos are a charge-only cable, flat battery or frozen screen. Charge with the original cable and direct port; if the hardware is dead, restore from the seed on a new device.",
    "keywords": "ledger nano won't turn on, ledger not charging, ledger nano x battery dead, ledger screen not turning on, ledger frozen screen, ledger hardware wallet dead",
    "lede": "A Ledger Nano that stays dark is usually not a lost wallet. The device can go flat, freeze on a logo, or fail to charge through the wrong cable, so the troubleshooting order is: charge it with the right cable, try to wake it with the button, then contact support or restore the seed on a new device. The funds are tied to the 24-word phrase, not to the plastic.",
    "short": [
      {
        "b": "Not every cable charges and connects.",
        "t": "Cheap or charge-only cables can leave the device flat or unable to connect. Use the cable that came in the box and a direct port on a powered computer."
      },
      {
        "b": "A flat battery needs time.",
        "t": "Leave it connected for about 30 minutes, then press and hold the button to see whether the screen turns on; a completely drained battery shows nothing at first."
      },
      {
        "b": "The seed is the backup, not the device.",
        "t": "If the screen or battery is dead for good, restore the 24-word phrase on a new Ledger and the same accounts and funds return."
      }
    ],
    "blocks": [
      {
        "h": "Before assuming the hardware failed",
        "p": [
          "Many 'dead' devices are a cable or port problem: the Nano X charges over USB-C and needs a data-capable cable for Ledger Live. Try the original cable, a port directly on the computer (not a hub or keyboard), and another computer or USB power adapter. On a battery-powered Nano X, plug it in for at least half an hour before pressing the button again; on a model with a battery, a long-drained battery may take a while to show life.",
          "If the screen is frozen on a logo, press and hold the button for several seconds to power off, then press again to restart. A brief reset of the connection (unplug and replug) while Ledger Live is open may also wake the device; the PIN screen should appear."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely cause",
            "Try"
          ],
          "rows": [
            [
              "Screen stays black when unplugged",
              "Battery drained",
              "Charge 30 minutes with original cable and powered port"
            ],
            [
              "No light and not detected on USB",
              "Charge-only cable or bad port",
              "Original cable, direct port, another computer"
            ],
            [
              "Frozen on logo or blank screen",
              "Firmware/display crash",
              "Hold button to power off and restart; retry update"
            ],
            [
              "Detected but shows 'bootloader'",
              "Interrupted firmware update",
              "Repair via Ledger Live"
            ],
            [
              "Screen cracked or buttons stuck",
              "Physical damage",
              "Replace device; restore from written seed"
            ]
          ]
        }
      },
      {
        "h": "Checking the device is alive and backed up",
        "p": [
          "Once it powers on, enter the PIN and connect it to Ledger Live installed from ledger.com. Check that the device is detected, shows the current firmware version and passes the genuine check. If the screen is damaged but the device still connects, Ledger Live may still let you sign transactions with confirmation on the device screen — but a device you cannot read is easy to misuse; replace it if you cannot see the address and amount on screen.",
          "Confirm you have the written 24-word backup before sending anything further. If the backup is missing and the device is still working, make one now on paper or metal, offline. If the device is dead and there is no backup, the funds cannot be recovered by any repair service."
        ],
        "code": {
          "lines": [
            "# reviving a dark Ledger Nano:",
            "#   1) use the original USB cable on a powered computer port",
            "#   2) leave it plugged in for ~30 minutes",
            "#   3) press and hold the button to power on",
            "#   4) frozen logo -> hold button to power off, then restart",
            "#   5) connect to Ledger Live (from ledger.com)",
            "#   6) unlock with PIN; check firmware and genuine check",
            "",
            "# if it still will not start:",
            "#   7) contact Ledger support via ledger.com",
            "#   8) restore your 24 words on a NEW hardware wallet",
            "#   9) never buy a used replacement to restore the seed"
          ]
        }
      },
      {
        "h": "Recovering to a new device",
        "p": [
          "Buy a new Ledger from the official store, verify it with the genuine check and choose 'restore from backup' rather than set up as new. Enter the 24 words on the new device's screen using its buttons; if you used a passphrase (25th word), it has to be attached the same way after the restore. The accounts and addresses return exactly as before.",
          "A broken device should be kept or disposed of so that nobody else can use it. Without the PIN or the seed the device cannot be opened, but a destroyed device should still be wiped or physically disposed of rather than resold."
        ],
        "ul": [
          "<b>Original cable, direct port.</b> Charge-only cables are the most common 'dead device' cause.",
          "<b>Give the battery 30 minutes.</b> A long-drained Nano shows nothing at first.",
          "<b>Restore on a new device.</b> The 24 words bring back the same accounts and funds.",
          "<b>Never resell a used device.</b> Dispose of or keep the broken one; do not pass it on."
        ],
        "warn": "No repair shop, reseller or 'data recovery' service can recover funds from a dead hardware wallet without the seed phrase. Anyone who offers to do it for a fee is asking for your seed or your money."
      }
    ],
    "faq": [
      {
        "q": "Why won't my Ledger Nano turn on?",
        "a": "The most common causes are a drained battery, a charge-only cable or a frozen screen. Charge it with the original cable on a powered port for 30 minutes, then hold the button to wake it. If it still fails, contact Ledger support."
      },
      {
        "q": "Did I lose my crypto if my Ledger won't charge?",
        "a": "No. The funds are controlled by the seed phrase stored in your written backup. If the device is dead, restore the 24 words on a new Ledger and the same accounts and funds return."
      },
      {
        "q": "Can a dead Ledger be repaired?",
        "a": "A cable or battery problem can be fixed with the right charger or a replacement from the vendor's support. A damaged screen or board is not repaired by third parties; replacing the device and restoring the seed is the safe route."
      },
      {
        "q": "How do I restore funds from a broken Ledger?",
        "a": "Buy a new Ledger from the official store, verify it, choose 'restore from backup' and enter the 24 words on the device's screen. Attach the passphrase if you used one."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "Restore a Ledger on a new device",
        "d": "Entering the 24-word phrase on a new device and checking the accounts."
      },
      {
        "h": "/qa/crypto-hw-ledger-firmware-update-interrupted.html",
        "t": "Ledger firmware update interrupted",
        "d": "What to do if the device is stuck in bootloader mode."
      },
      {
        "h": "/qa/crypto-ledger-live-synchronization-error.html",
        "t": "Ledger Live sync error",
        "d": "Why Ledger Live may not see a working device over USB."
      }
    ]
  },
  {
    "slug": "crypto-hw-ledger-restore-new-device-24-words",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Ledger",
    "question": "How do I restore my Ledger wallet to a new device with the 24-word phrase?",
    "shortQ": "On a genuine new Ledger, open Ledger Live, choose 'Restore from backup' and enter the 24 words in order on the device's own screen with its buttons — never into a computer or website — then attach any passphrase you used and open the coin accounts at the same derivation paths; the same addresses and funds reappear, and a small test confirms it before you move anything larger",
    "title": "Restore a Ledger Wallet on a New Device With 24 Words | AutoCat",
    "desc": "Restore a Ledger on a new device by entering the 24-word phrase on the device screen during 'Restore from backup', then attach the passphrase and reopen accounts on the same paths.",
    "keywords": "restore ledger with 24 words, new ledger restore from backup, how to restore ledger wallet, ledger recovery phrase restore, ledger new device same accounts, ledger restore passphrase",
    "lede": "Buying a new Ledger after losing or breaking the old one is a restore, not a new wallet. The 24 words are the wallet: entering them on a genuine device recreates the same private keys and the same addresses. The only ways to get a different result are entering the words in the wrong order, restoring to a different standard or path, or leaving off a passphrase that was attached to the original wallet.",
    "short": [
      {
        "b": "Enter the words on the device itself.",
        "t": "The restore flow asks for the 24 words one by one on the device's screen using its buttons; Ledger Live on the computer never displays or receives them."
      },
      {
        "b": "Order and passphrase must match.",
        "t": "The words are numbered and must be entered in the original order; a passphrase (25th word) used before must be attached the same way or you get the empty base wallet."
      },
      {
        "b": "Check with a small test.",
        "t": "After restoring and adding the coin accounts, compare the first receive address with the old one and send a small test before trusting a large balance."
      }
    ],
    "blocks": [
      {
        "h": "Before you start",
        "p": [
          "Use a genuine device: buy from Ledger's official store or an authorised reseller, install Ledger Live from ledger.com, run the genuine check, and let it update the firmware. Be careful that 'restore from backup' is the option you choose on first boot — not 'set up as new', which would generate a different seed and a different wallet.",
          "Have your written 24 words in order in front of you, offline. If you used the 'passphrase attached to PIN' feature, note the passphrase separately. If the phrase was a 12-word recovery phrase from another wallet restored to Ledger in the past, restore the same word count that this Ledger supports."
        ],
        "table": {
          "head": [
            "Step",
            "Where it happens",
            "What you see"
          ],
          "rows": [
            [
              "New device first boot",
              "Device screen",
              "Choose 'Restore from backup'"
            ],
            [
              "Enter 24 words",
              "Device screen buttons",
              "Word list, choose each word in order"
            ],
            [
              "Passphrase (if used)",
              "Ledger Live / device",
              "Set temporary or attach to PIN prompt"
            ],
            [
              "Add accounts",
              "Ledger Live",
              "Install coin app, add account at path"
            ],
            [
              "Verify",
              "Device + Ledger Live",
              "Receive address matches old wallet; small test"
            ]
          ]
        }
      },
      {
        "h": "The restore sequence on the device",
        "p": [
          "On the new Ledger, choose 'Restore from backup' when it first powers on, select 24 words (or the phrase length of your backup) and your language, then enter each word with the device's two buttons, choosing from suggested letters. The device verifies the checksum when the last word is in. After the restore it asks you to set a PIN for the device — that PIN is new, it is not part of the seed phrase, so choose a fresh one.",
          "Connect the restored device to Ledger Live, run the genuine check, install the coin apps you use, and add accounts. Ledger Live should show the same addresses as the old device. If a passphrase was used originally, enable it at the prompt (temporary or attached to the PIN) and add the accounts again for the hidden wallet."
        ],
        "code": {
          "lines": [
            "# restore to a new Ledger:",
            "#   1) device first boot -> 'Restore from backup'",
            "#   2) choose word count -> enter each word ON DEVICE, in order",
            "#   3) checksum verified -> set a new PIN",
            "#   4) connect to Ledger Live (ledger.com) -> genuine check",
            "#   5) install coin apps -> add accounts",
            "#   6) if passphrase was used: enable it and add those accounts",
            "#   7) compare receive address with the old wallet",
            "#   8) small test transaction before moving anything larger",
            "",
            "# if the addresses do not match:",
            "#   - wrong word order or wrong word",
            "#   - a passphrase was missing or different",
            "#   - the original used a different derivation path/account index"
          ]
        }
      },
      {
        "h": "If the restored wallet looks empty or different",
        "p": [
          "The most common cause is a passphrase: a Ledger with a passphrase shows the base (no-passphrase) wallet by default, which is empty if the funds were in the hidden wallet. Enable the passphrase with the exact original phrase and the accounts appear. The second cause is a derivation path or account index: if the old wallet was a different app's wallet imported into Ledger, the add-account step may need to select the right path or account number.",
          "A wrong word order can still pass sometimes if the checksum happens to match another valid phrase — a different wallet with different addresses. That is the danger of typing words from memory; compare the first receive address to your old records before sending anything. If the phrase was damaged or incomplete, do not guess: a missing word can be found by trying the 2,048 possible BIP-39 words at that position against the checksum, offline, but never on a website."
        ],
        "ul": [
          "<b>'Restore from backup'.</b> Not 'set up as new', which makes a different wallet.",
          "<b>On the device, in order.</b> The 24 words are entered on the Ledger's own screen.",
          "<b>Attach the passphrase.</b> An empty base wallet often means the hidden passphrase wallet is missing.",
          "<b>Compare the address.</b> A small test before moving larger funds confirms the right wallet."
        ],
        "warn": "A website or 'support agent' offering to restore a Ledger by asking for the 24 words is stealing the phrase. Restoring happens only on the Ledger device itself; Ledger Live and Ledger support never ask for the recovery words."
      }
    ],
    "faq": [
      {
        "q": "How do I restore my Ledger with the 24-word recovery phrase?",
        "a": "On a genuine new Ledger choose 'Restore from backup' at first boot, enter the 24 words in order on the device's screen, set a new PIN, then connect to Ledger Live, run the genuine check and add your coin accounts."
      },
      {
        "q": "Why does my restored Ledger show no accounts or zero balance?",
        "a": "Usually the passphrase (25th word) was not attached, so you are viewing the empty base wallet. Enable the same passphrase and add the accounts again. A different derivation path or account index is the other cause."
      },
      {
        "q": "Can I restore a 12-word Ledger phrase on a new Ledger?",
        "a": "Ledger devices support 12-, 18- and 24-word BIP-39 recovery phrases. Choose the same word count as your original backup when the restore flow asks for it."
      },
      {
        "q": "Is it safe to enter my 24 words in Ledger Live on a computer?",
        "a": "You do not enter them in Ledger Live. The restore flow enters the words on the Ledger device itself. Any computer screen or website asking for the 24 words is phishing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "Verify a Ledger is genuine",
        "d": "The check to run on the new device before restoring anything."
      },
      {
        "h": "/qa/crypto-hw-ledger-passphrase-25th-word.html",
        "t": "Ledger passphrase (25th word)",
        "d": "What the hidden passphrase wallet is and how to attach it after a restore."
      },
      {
        "h": "/qa/crypto-hw-lost-hardware-wallet-seed-recovery.html",
        "t": "Lost hardware wallet: seed recovery",
        "d": "Recovering funds when the device is gone and only the phrase remains."
      }
    ]
  },
  {
    "slug": "crypto-hw-ledger-passphrase-25th-word",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Ledger",
    "question": "What is a Ledger passphrase (the 25th word), and how do I not lose it?",
    "shortQ": "A passphrase is an extra word or phrase you add to your 24-word seed: it creates a separate hidden wallet whose addresses exist only when that exact passphrase is entered, so a wrong or forgotten passphrase shows an empty wallet and there is no way to brute-force it back — write it down separately from the seed and test the backup before putting funds there",
    "title": "Ledger Passphrase (25th Word): What It Is and Risks | AutoCat",
    "desc": "The Ledger passphrase adds a secret to the 24-word seed and opens a separate hidden wallet. Forget it or mistype it and the funds are inaccessible, with no recovery.",
    "keywords": "ledger passphrase, 25th word ledger, ledger hidden wallet, bip39 passphrase, ledger passphrase lost, ledger temporary passphrase, ledger attach to pin",
    "lede": "BIP-39 includes an optional passphrase that is combined with the seed to derive a completely different set of keys. Ledger exposes this as the passphrase, sometimes called the 25th word. It is a powerful feature: someone who steals your paper seed still cannot open that wallet without the passphrase. It is also unforgiving: the passphrase is not stored in the device, has no recovery, and a forgotten passphrase means the wallet is gone.",
    "short": [
      {
        "b": "It opens a different wallet.",
        "t": "Each distinct passphrase derives a different hidden wallet from the same seed phrase; the wallet without any passphrase is the 'base' wallet and shows different addresses."
      },
      {
        "b": "The device does not store it.",
        "t": "You choose whether to enter the passphrase for every use (temporary) or attach it to a PIN; without the exact passphrase there is no way to recover the hidden wallet."
      },
      {
        "b": "Back it up separately and test it.",
        "t": "Write the passphrase down, store it in a different place from the 24 words, and restore or open the hidden wallet once to confirm the phrase is right before sending funds."
      }
    ],
    "blocks": [
      {
        "h": "Temporary or attached to a PIN",
        "p": [
          "Ledger offers two ways to use the passphrase. You can enter it each session after the PIN (temporary), which leaves nothing stored on the device, or attach it to a second PIN so that entering that PIN opens the hidden wallet directly. Attaching to a PIN is convenient but means the device will open the hidden wallet for anyone who knows that PIN, so the PIN has to be strong and not reused.",
          "The base wallet (seed only) and the passphrase wallet are separate sets of addresses. Sending funds to the base address while intending the hidden wallet puts them in the base wallet; the mistake is common right after setup because the receive address looks fine — it is just the wrong wallet."
        ],
        "table": {
          "head": [
            "Passphrase option",
            "What the device stores",
            "When it is open"
          ],
          "rows": [
            [
              "Temporary (enter each time)",
              "Nothing",
              "Only in that session, after you type the phrase"
            ],
            [
              "Attached to a PIN",
              "A link between PIN and passphrase in secure storage",
              "When you unlock with that PIN"
            ],
            [
              "No passphrase (base wallet)",
              "Nothing",
              "Always opens with the seed PIN"
            ],
            [
              "Wrong passphrase",
              "Nothing",
              "Opens a different empty wallet"
            ],
            [
              "Lost passphrase",
              "Nothing",
              "Hidden wallet unreachable forever"
            ]
          ]
        }
      },
      {
        "h": "Setting it up without losing access",
        "p": [
          "Before sending funds, decide on a passphrase and write it down exactly — case, spaces and symbols matter. Store it somewhere separate from the 24 words so one theft does not reveal both. Open the passphrase wallet, add an account, and read the first receive address; send a small test amount, then confirm it is visible only when the passphrase is attached and not in the base wallet.",
          "If you want to use the passphrase long-term, a middle option is a PIN-attached passphrase so you do not type it every time, plus a paper backup of the phrase in a different location. Test a restore path periodically: unlock the hidden wallet from the backup to be sure the written version is correct."
        ],
        "code": {
          "lines": [
            "# passphrase setup checklist:",
            "#   [ ] decide exact passphrase: case, spaces, symbols",
            "#   [ ] write it down; store SEPARATELY from the 24 words",
            "#   [ ] enter it on the device (temporary or attach to PIN)",
            "#   [ ] note the hidden wallet receive address",
            "#   [ ] send a small test amount; verify it appears ONLY",
            "#       in the passphrase wallet, not the base wallet",
            "#   [ ] do not store the passphrase in a password manager",
            "#       or a file on the computer",
            "#   [ ] check the written copy by reopening the wallet later",
            "",
            "# a passphrase is per-use: wrong phrase = empty wallet;",
            "# there is no reset or recovery"
          ]
        }
      },
      {
        "h": "What to do if the passphrase is forgotten",
        "p": [
          "If the hidden wallet has funds and the exact passphrase cannot be recalled, the funds are unreachable. There is no customer support reset and no way to prove ownership of the hidden wallet without it; only a careful attempt to remember the exact wording, or recalling where it was written, can help. Trying variants on a website that asks for the seed and passphrase is not a recovery service — it is a phrase harvester.",
          "If you only used the passphrase to test and are unsure where the funds are, check both the base wallet and any passphrase wallet you created. Opening the device with no passphrase shows the base wallet; if the balance is there, the funds went to the base address. If neither shows the funds, search your notes for the passphrase and verify the address from your transaction history."
        ],
        "ul": [
          "<b>Different phrase, different wallet.</b> The base wallet and passphrase wallet have different addresses.",
          "<b>Store it separately.</b> Passphrase on paper, apart from the 24-word seed.",
          "<b>Test before funding.</b> A small amount reveals which wallet the passphrase opens.",
          "<b>No recovery if lost.</b> Forget the passphrase and the hidden wallet is gone."
        ],
        "warn": "Never type the passphrase and seed phrase into a website, a chat or a support form to 'verify' a hidden wallet. Any such site steals the phrase; the passphrase is entered only on the hardware device itself."
      }
    ],
    "faq": [
      {
        "q": "What is a Ledger passphrase (25th word)?",
        "a": "An optional BIP-39 passphrase combined with the 24-word seed to derive a separate hidden wallet. Without the exact passphrase the hidden wallet's addresses cannot be recreated, and entering a wrong phrase opens a different empty wallet."
      },
      {
        "q": "Is a passphrase the same as the PIN?",
        "a": "No. The PIN unlocks the device; the passphrase is an extra secret that changes the wallet. The passphrase can be typed each time (temporary) or attached to a PIN on the device for convenience, while the PIN alone never reveals it."
      },
      {
        "q": "What happens if I forget my Ledger passphrase?",
        "a": "The hidden wallet becomes unreachable. There is no recovery, reset or support process that can restore it without the exact phrase. If the funds were actually in the base wallet, opening without the passphrase shows them."
      },
      {
        "q": "Should I attach the passphrase to a PIN?",
        "a": "It is convenient but anyone who knows that PIN can open the hidden wallet on the device. If you use it, choose a strong PIN, and keep a separate written backup of the passphrase in another location."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "Restore Ledger with 24 words",
        "d": "Why a restored wallet looks empty when the passphrase was not attached."
      },
      {
        "h": "/qa/crypto-trezor-passphrase-hidden-wallet.html",
        "t": "Trezor passphrase empty wallet",
        "d": "The same passphrase mechanic on Trezor devices."
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "Store a seed phrase offline",
        "d": "The offline backup rule the passphrase must be kept apart from."
      }
    ]
  },
  {
    "slug": "crypto-hw-ledger-recover-subscription-service",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Ledger Recover",
    "question": "What is Ledger Recover, and should I subscribe to the seed backup service?",
    "shortQ": "Ledger Recover is an optional paid subscription (provided by Coincover) that encrypts the entropy of your recovery phrase and splits it into three fragments held by Ledger, Coincover and EscrowTech; with a new Ledger and identity checks two fragments restore the wallet. It is not a hack, but it puts identity-linked backup fragments in three companies' hands.",
    "title": "What Is Ledger Recover? Seed Backup Subscription | AutoCat",
    "desc": "Ledger Recover is an optional paid service that splits an encrypted copy of your seed entropy across three companies and restores it after identity checks on a new Ledger.",
    "keywords": "ledger recover, what is ledger recover, ledger seed backup service, ledger recover subscription, ledger recover safe, coincover ledger recovery",
    "lede": "Ledger Recover is the optional subscription service that Ledger introduced for users who fear losing their written recovery phrase. It does not upload the phrase in readable form: the device encrypts the entropy behind the phrase and splits it into three fragments kept by Ledger itself, Coincover and EscrowTech in hardware security modules. A restore requires identity verification and two of the three fragments sent to your Ledger device.",
    "short": [
      {
        "b": "It backs up the seed, not the coins.",
        "t": "The device encrypts the entropy of the recovery phrase and splits it into three fragments held by three separate companies; private keys never leave the device during normal use."
      },
      {
        "b": "Restore needs identity checks.",
        "t": "To recover, you approve the backup on the device and pass identity verification with an ID document and selfie; two of the three fragments are sent to the device to rebuild the phrase."
      },
      {
        "b": "It is optional and has a trade-off.",
        "t": "Without the subscription nothing changes — you keep the offline paper or metal backup. Subscribing adds an identity-linked cloud backup, which some users prefer and others reject on principle."
      }
    ],
    "blocks": [
      {
        "h": "How Ledger Recover works",
        "p": [
          "When you subscribe, your Ledger device, after you approve on its screen, encrypts the pre-BIP-39 entropy and splits it into three encrypted fragments. Each fragment goes to a separate company — Ledger, Coincover and EscrowTech — and each is useless on its own. To restore, you get a new Ledger, go through identity verification with an identity document and a live selfie, and two of the three companies send their fragment to the device, which reassembles the entropy and recovers the wallet.",
          "Ledger describes it as not 'KYC' but identity verification: a valid government document and a selfie. Availability depends on the country of the ID document (for example US, Canada, EU, UK at the time of writing); a driver's licence is accepted in some countries, a passport or national ID elsewhere. It is a paid subscription handled through Ledger Live."
        ],
        "table": {
          "head": [
            "Feature",
            "Ledger Recover",
            "Offline paper / metal backup"
          ],
          "rows": [
            [
              "Where the backup lives",
              "Encrypted fragments at 3 companies",
              "Paper or metal in your own storage"
            ],
            [
              "Recovery if lost",
              "Identity verification + 2 of 3 fragments to a Ledger",
              "Read the phrase and restore on any device"
            ],
            [
              "Cost",
              "Paid subscription",
              "None"
            ],
            [
              "Exposure",
              "Three companies and an identity profile",
              "Only physical access to your storage"
            ],
            [
              "Requires internet",
              "Yes, for activation and restore",
              "No"
            ],
            [
              "If you stop paying",
              "Restore stops after a grace period",
              "Backup keeps working"
            ]
          ]
        }
      },
      {
        "h": "Deciding whether to subscribe",
        "p": [
          "If you are confident in your paper or metal backup, the offline option is simpler and avoids handing any fragment of the seed to a third party. If you worry about losing a single written phrase or a family member not finding it, the service gives a path back after identity checks, at the cost of a subscription and an identity record. The recovery requires a Ledger device and the verify-identity steps; it is not a way to get the seed displayed on a computer.",
          "Read the terms on the subscription page before paying: what happens if payment lapses, how cancellation works and who the three companies are. Keep the written phrase even while subscribed — Ledger says Ledger Recover can restore the keys to a device but does not give you your recovery phrase back, so the paper backup remains the only copy of the phrase itself."
        ],
        "code": {
          "lines": [
            "# if you consider Ledger Recover:",
            "#   1) read the subscription terms for your country of ID",
            "#   2) keep your written paper/metal seed anyway — the",
            "#      service restores the device, not your phrase sheet",
            "#   3) understand identity verification: ID + selfie",
            "#   4) know the three companies: Ledger, Coincover, EscrowTech",
            "#   5) check what happens on payment lapse / cancellation",
            "#   6) after subscribing, test understanding: normal signing",
            "#      still happens on the device with your PIN only",
            "#",
            "# if you do not need it:",
            "#   - do nothing; the device and offline backup work as before"
          ]
        }
      },
      {
        "h": "Myths and safety notes",
        "p": [
          "Ledger Recover does not mean the recovery phrase leaves the device as text or that Ledger staff can read it; the fragments are encrypted and held by separate companies. It also does not change the fact that a real Ledger never asks you to type the seed phrase into a website. Scammers used the original announcement to send fake 'migrate your wallet' emails — those are still phishing and have nothing to do with subscribing.",
          "If you lose your device and subscribe, start recovery only through the Ledger Live app installed from ledger.com. Never respond to an email, SMS or chat offering to 'recover your Ledger' or asking for the ID and selfie through a link — those collect identity documents for fraud."
        ],
        "ul": [
          "<b>Optional.</b> If you do not subscribe, nothing about your device changes.",
          "<b>Not a phrase viewer.</b> Restore brings the keys to a Ledger, not the words to your screen.",
          "<b>Keep the paper backup.</b> The service does not give you the recovery phrase back.",
          "<b>Beware fake recovery emails.</b> Only the Ledger Live app from ledger.com runs the process."
        ],
        "warn": "Fake 'Ledger Recover' emails and pop-ups asking for an ID photo and selfie are an identity-theft scam. The legitimate process happens only inside Ledger Live after you start it on your own device; no email link is involved."
      }
    ],
    "faq": [
      {
        "q": "What is Ledger Recover?",
        "a": "An optional paid subscription that encrypts the entropy behind your recovery phrase and splits it into three fragments held by Ledger, Coincover and EscrowTech. With a new Ledger and identity verification, two of the three fragments restore the wallet."
      },
      {
        "q": "Can Ledger employees see my seed phrase through Ledger Recover?",
        "a": "No. Your device encrypts the entropy and splits it; each company holds one encrypted fragment and needs the other fragment plus your identity verification to restore it to a Ledger device."
      },
      {
        "q": "Do I lose my backup if I stop paying for Ledger Recover?",
        "a": "The service stops restoring after a payment grace period and eventually suspends the subscription. Your own written seed phrase is unaffected and remains the primary backup."
      },
      {
        "q": "Does Ledger Recover give me my recovery phrase back?",
        "a": "No. It restores the private keys to a Ledger device, but it does not display your 24-word phrase. Keep your written paper or metal backup regardless."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "Verify a Ledger is genuine",
        "d": "The genuine check before using any Ledger feature."
      },
      {
        "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html",
        "t": "Fake hardware wallet seed",
        "d": "The tampered-seed scam that abuses the Ledger name."
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "Store a seed phrase offline",
        "d": "The paper or metal backup that Ledger Recover does not replace."
      }
    ]
  },
  {
    "slug": "crypto-hw-ledger-live-missing-account-derivation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Ledger Live",
    "question": "Why is my account or balance missing in Ledger Live after connecting my Ledger?",
    "shortQ": "An account missing in Ledger Live usually means you are looking at the wrong wallet: a passphrase wallet was not attached, the coin app was not installed, the account sits at a different derivation path or index (as MetaMask creates it), or it simply has not been added yet — check the address on the block explorer before assuming the funds are gone.",
    "title": "Account Missing in Ledger Live After Connecting Ledger | AutoCat",
    "desc": "Ledger Live shows no balance because the passphrase is not attached, the coin app is missing, or the account uses a different derivation path or index. Check the address on-chain.",
    "keywords": "ledger live account missing, ledger balance zero after connecting, ledger live derivation path, ledger metamask account missing, ledger live add account not showing, ledger hidden wallet empty",
    "lede": "Ledger Live only shows the accounts you have added to it, derived along the paths it chose. Your funds live on the blockchains at specific addresses. When Ledger Live shows nothing, the question is which address Ledger Live is deriving and whether that address is the one holding the coins — or whether it is a different account index, a different derivation path or a passphrase the device did not attach.",
    "short": [
      {
        "b": "Ledger Live shows added accounts, not the chain.",
        "t": "You add accounts in Ledger Live for a coin; funds at addresses not added (another account index, another path, a passphrase wallet) do not show until that account is added."
      },
      {
        "b": "Passphrase and coin app first.",
        "t": "If you used a passphrase, it has to be enabled on the device before opening accounts; and the coin's app must be installed on the Ledger through My Ledger."
      },
      {
        "b": "Compare the address on an explorer.",
        "t": "Open the receive address in Ledger Live, check that address on the block explorer — if the balance is there, the wallet is fine and it is a display/account issue in Ledger Live."
      }
    ],
    "blocks": [
      {
        "h": "The usual causes of an empty Ledger Live",
        "p": [
          "The first is the passphrase: a wallet with a 25th-word passphrase has addresses completely separate from the base wallet. If the passphrase is not attached when you unlock, Ledger Live opens the base wallet, which is empty if the funds were in the hidden wallet. The second is the derivation path or account index: MetaMask, MEW and other wallets import a Ledger with paths like m/44'/60'/0'/0/0 and may use a different account index, so an ETH account created in MetaMask might not appear in Ledger Live's default account until you add it with the matching path or index.",
          "The others are simpler: the coin app is not installed on the device, Ledger Live is out of date or has a stale cache, you connected a different Ledger than the one with the funds (same brand, different seed), or the account is on a testnet or a network Ledger Live does not support — in which case you use the original wallet app with the Ledger connected."
        ],
        "table": {
          "head": [
            "What you see",
            "Likely cause",
            "Fix"
          ],
          "rows": [
            [
              "Ledger Live shows 0 after passphrase use",
              "Passphrase not attached",
              "Enable the passphrase, open hidden-wallet accounts"
            ],
            [
              "ETH account missing that MetaMask had",
              "Different derivation path or index",
              "Add account in Ledger Live and pick the matching path/index"
            ],
            [
              "Coin app not installed",
              "App missing on device",
              "My Ledger -> install the coin app"
            ],
            [
              "Balance there on explorer, not in app",
              "Ledger Live cache or wrong account view",
              "Refresh, update Ledger Live, check the address"
            ],
            [
              "Whole wallet empty after restore",
              "Wrong seed or wrong device",
              "Confirm the 24 words and the device; compare a known address"
            ]
          ]
        }
      },
      {
        "h": "Finding the account by address",
        "p": [
          "In Ledger Live open Account -> Receive for the coin to see the address at the first index. Search that address on the block explorer for the chain. If the balance is there, Ledger Live just is not showing the account — add it, or update/reinstall Ledger Live. If the balance is zero, move to the next account index in Ledger Live's Add account flow (it scans the next addresses after you add the first) and check those addresses on the explorer.",
          "When the coins were deposited to an address that another wallet derived (MetaMask's Ledger account), the original app is usually easier: connect the Ledger there with the same path and index and the address reappears. Ledger Live can show the same address if you choose the right derivation path during Add account or use its 'Legacy' option where offered."
        ],
        "code": {
          "lines": [
            "# find a missing Ledger account:",
            "#   1) is the passphrase attached? (yes/no; try enabling it)",
            "#   2) is the coin app installed on the device? (My Ledger)",
            "#   3) Ledger Live: Accounts -> Add account -> scan next indices",
            "#   4) copy the receive address -> search it on a block explorer",
            "#        - balance present -> account/display issue; add it",
            "#        - balance absent -> try the original wallet app",
            "#   5) original wallet app (MetaMask etc.): connect Ledger,",
            "#      choose the same derivation path / account index",
            "#   6) update Ledger Live; restart; re-sync cache",
            "",
            "# common paths for reference:",
            "#   EVM (Ledger Live / MetaMask): m/44'/60'/0'/0/0",
            "#   some older wallets use a 'Legacy' path - check the old app"
          ]
        }
      },
      {
        "h": "When nothing matches",
        "p": [
          "If the address you know held the coins does not appear at any index and not in the original app, check that the device you restored really is the one with that seed phrase: enter the passphrase if any, verify the 24-word backup on restore. A restore with one wrong word (or words swapped) gives a valid-looking wallet with different addresses and zero balance — compare a known receive address from your records against the one the wallet produces.",
          "Do not connect the Ledger to a site that promises to 'recover missing Ledger accounts' or asks for the seed phrase. Ledger Live and the original wallet app are the only places to check; an explorer search on the known address tells you whether the funds are still on-chain."
        ],
        "ul": [
          "<b>Passphrase first.</b> The hidden wallet is invisible without it attached.",
          "<b>Add the account.</b> Ledger Live shows only accounts you added, at the index and path it derives.",
          "<b>Search the address.</b> The explorer shows whether the coins are at the address you expect.",
          "<b>Check the seed.</b> A wrong word gives a different wallet with zero balance."
        ],
        "warn": "A site or 'support agent' that offers to recover a missing Ledger account by having you enter the 24 words is a phishing scam. Check addresses on the explorer and use Ledger Live or the original wallet app only."
      }
    ],
    "faq": [
      {
        "q": "Why does Ledger Live show zero balance after connecting my Ledger?",
        "a": "The most common reasons are a passphrase that was not attached, a missing coin app, or an account that needs to be added at the right derivation path or index. Check the receive address on a block explorer to see whether the funds are there."
      },
      {
        "q": "Why doesn't Ledger Live show the ETH account I had in MetaMask?",
        "a": "MetaMask and Ledger Live can derive Ethereum accounts on different paths or account indices. Connect the Ledger in MetaMask with the same path you used before, or add the account in Ledger Live with the matching derivation path."
      },
      {
        "q": "Where are my funds if Ledger Live is empty but the blockchain shows the address has a balance?",
        "a": "The funds are at that address on-chain; Ledger Live is just not displaying it. Add the right account, update Ledger Live, or use the original wallet app with the Ledger to access the address."
      },
      {
        "q": "I restored my Ledger and the wallet is empty — did I lose my funds?",
        "a": "Check the passphrase and the exact 24-word order. A single wrong word produces a different wallet with zero balance. If the original address is known, search it on the explorer to see the funds."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-passphrase-25th-word.html",
        "t": "Ledger passphrase (25th word)",
        "d": "Why the hidden passphrase wallet stays invisible until attached."
      },
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "Restore a Ledger with 24 words",
        "d": "The restore flow and what to check if the accounts look different."
      },
      {
        "h": "/qa/crypto-ledger-live-synchronization-error.html",
        "t": "Ledger Live synchronization error",
        "d": "When Ledger Live itself cannot sync or connect to the device."
      }
    ]
  },
  {
    "slug": "crypto-hw-trezor-firmware-update-interrupted",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Trezor",
    "question": "My Trezor firmware update failed or froze — is my crypto safe and how do I fix it?",
    "shortQ": "The funds are safe: the recovery seed stays in the device while firmware is rewritten, so an interrupted Trezor update does not erase the wallet — keep the device connected with the original cable, reopen Trezor Suite from trezor.io, and follow its prompt to reinstall the firmware or retry; if the device is in bootloader mode the Suite detects it, and only a factory wipe would clear the seed",
    "title": "Trezor Firmware Update Failed or Interrupted: Fix | AutoCat",
    "desc": "An interrupted Trezor firmware update does not erase the seed phrase. Reconnect with the original cable, reopen Trezor Suite from trezor.io, and let it reinstall or retry.",
    "keywords": "trezor firmware update failed, trezor firmware interrupted, trezor stuck bootloader, trezor suite firmware reinstall, trezor update error, trezor frozen during update",
    "lede": "Trezor Suite installs firmware over a USB connection, and the process fails most often because the cable moved, the computer slept or the browser app disconnected. Trezor devices keep the seed in separate storage from the firmware, so a failed or frozen update leaves your funds intact; the device is usually recoverable from Trezor Suite by retrying or reinstalling the firmware.",
    "short": [
      {
        "b": "The seed survives a failed flash.",
        "t": "Trezor stores the seed separately from the firmware; an interrupted update or a bootloader screen does not wipe the wallet or the written backup."
      },
      {
        "b": "Retry from Trezor Suite only.",
        "t": "Keep the device connected with the original cable, reopen Trezor Suite (from trezor.io), and let it detect the device and reinstall or retry the firmware."
      },
      {
        "b": "Do not factory-reset to fix it.",
        "t": "A factory reset is the one step that erases the device's seed; it is not needed for a firmware issue and turns a retry into a full restore from your paper phrase."
      }
    ],
    "blocks": [
      {
        "h": "What the failed update leaves behind",
        "p": [
          "Trezor firmware updates can take two phases on older models: first a small bootloader update, then the main firmware; if the device is disconnected between them it can look stuck on a black screen or a 'bootloader' prompt. Trezor Suite recognises a device in bootloader mode and offers to finish installing the firmware. On newer models the Suite shows a retry or 'reinstall firmware' button when the connection drops mid-update.",
          "Because the recovery seed is stored in the device's protected memory independent of the firmware, no update failure removes it. The only actions that erase the seed are a factory reset (often confirming with the device buttons) or repeated wrong PIN entry according to the device's rule. A failed update is therefore a connection problem to solve, not a wallet loss."
        ],
        "table": {
          "head": [
            "What the device shows",
            "What it means",
            "What to do"
          ],
          "rows": [
            [
              "Frozen on logo / black screen",
              "Update interrupted",
              "Keep connected; reopen Trezor Suite; retry"
            ],
            [
              "'Bootloader' or 'Connect to suite' screen",
              "Waiting for firmware install",
              "Suite detects and offers to install firmware"
            ],
            [
              "Device asks for PIN after retry",
              "Update rolled back or finished partially",
              "Enter PIN; finish update from Suite"
            ],
            [
              "'Firmware is not genuine'/error",
              "Update or device verification issue",
              "Reinstall from trezor.io Suite only; contact support"
            ],
            [
              "Device unreachable on two cables",
              "Hardware or cable fault",
              "Contact Trezor support; restore seed on a new device"
            ]
          ]
        }
      },
      {
        "h": "Following the Trezor Suite repair flow",
        "p": [
          "Install Trezor Suite only from trezor.io, connect the device with the original cable to a direct powered USB port, and keep the computer awake. The Suite should detect the Trezor in bootloader mode and show 'Reinstall firmware' or a resume prompt. Approve the installation on the device screen when asked, and leave it connected until the Suite confirms the firmware version and the device restarts.",
          "After the update, unlock with the PIN and check the accounts and receive address in Trezor Suite. If the device is in a normal state with the same wallet, no restore is needed. If you had a passphrase hidden wallet, it is opened the same way after the firmware update (the passphrase is not stored in the device by default)."
        ],
        "code": {
          "lines": [
            "# finishing a failed Trezor firmware update:",
            "#   1) keep the Trezor connected; use the original cable",
            "#   2) direct USB port, laptop on mains, sleep disabled",
            "#   3) open Trezor Suite from trezor.io only",
            "#   4) let it detect the device (bootloader is fine)",
            "#   5) click Reinstall / Resume firmware; confirm on device",
            "#   6) wait for reboot and firmware version confirmation",
            "#   7) unlock with PIN; check accounts/addresses unchanged",
            "",
            "# NEVER:",
            "#   - factory reset the device to 'fix' the update",
            "#   - install firmware from a download link or third-party app",
            "#   - enter the recovery seed on a computer or website"
          ]
        }
      },
      {
        "h": "If the Trezor really will not come back",
        "p": [
          "If two cables and two computers cannot get Trezor Suite to see the device, or it fails verification after several attempts, contact Trezor support through trezor.io with the model, firmware version and what the screen shows. The funds remain recoverable on any new compatible hardware wallet or wallet app by restoring your written seed phrase; the device itself is replaceable.",
          "Never send the Trezor to a third-party repair service or buy a secondhand replacement to restore your seed on. A new device from the official store is the safe path, and the written phrase should be entered only into that device during its restore flow."
        ],
        "ul": [
          "<b>Keep it connected.</b> Reopen Trezor Suite and let it reinstall or resume the firmware.",
          "<b>Bootloader is recoverable.</b> The Suite detects a Trezor waiting for firmware.",
          "<b>No factory reset.</b> That is what actually erases the device's seed.",
          "<b>Restore on a new device.</b> If the hardware fails, the written seed restores the funds."
        ],
        "warn": "A website, email or chat offering a 'Trezor firmware fix' that asks for your recovery seed is phishing. Trezor Suite never asks for the seed phrase except during an intentional restore on the device; the official app is only from trezor.io."
      }
    ],
    "faq": [
      {
        "q": "Is my crypto safe if a Trezor firmware update fails?",
        "a": "Yes. The seed is stored separately from the firmware and survives an interrupted update. Retry or reinstall the firmware from Trezor Suite; only a factory reset or repeated wrong PIN entry would erase the device's seed."
      },
      {
        "q": "How do I fix a Trezor stuck on the bootloader screen?",
        "a": "Connect it with the original cable, open Trezor Suite from trezor.io, and let the Suite detect the device and reinstall the firmware. Confirm on the device and keep it connected until it reboots."
      },
      {
        "q": "Should I factory reset my Trezor if the update is stuck?",
        "a": "No. A factory reset erases the device's seed and forces a full restore. The update problem is usually fixed by retrying from Trezor Suite with a good cable and a powered port."
      },
      {
        "q": "What if Trezor Suite never detects the device again?",
        "a": "Try the original cable and another computer, then contact Trezor support through trezor.io. Your written recovery seed can restore the wallet on a new compatible device."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-trezor-bridge-device-not-recognized.html",
        "t": "Trezor device not recognized",
        "d": "USB, bridge and driver problems that block Trezor Suite from seeing the device."
      },
      {
        "h": "/qa/crypto-hw-trezor-restore-seed-word-order.html",
        "t": "Restore a Trezor with the seed phrase",
        "d": "How the written phrase restores the wallet if the device must be replaced."
      },
      {
        "h": "/qa/crypto-hw-ledger-firmware-update-interrupted.html",
        "t": "Ledger firmware update interrupted",
        "d": "The same interruption scenario on Ledger devices."
      }
    ]
  },
  {
    "slug": "crypto-hw-trezor-shamir-backup-shares",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Trezor",
    "question": "What is a Trezor Shamir backup, and how do the share words work?",
    "shortQ": "Trezor's Shamir Backup uses SLIP-39 to split the wallet seed into several share cards instead of one phrase: a single-share setup gives one 20-word phrase, and a multi-share setup gives 33-word shares grouped with a threshold — for example any 2 of 3 shares, or 2 of 3 groups — so you can lose some shares and still recover, but lose more than the threshold and the wallet is gone forever",
    "title": "Trezor Shamir Backup Shares (SLIP-39) Explained | AutoCat",
    "desc": "Trezor Shamir Backup splits the seed into SLIP-39 shares with a threshold: any 2 of 3 cards recover the wallet, lose more than the threshold and it is gone. Store shares separately.",
    "keywords": "trezor shamir backup, slip-39 shares, trezor 20 word backup, trezor 33 word shares, shamir backup threshold, trezor model t backup",
    "lede": "A standard BIP-39 backup is one list of 12 or 24 words: simple, but a single lost or stolen copy is the whole wallet. Trezor's Shamir Backup replaces the single list with several SLIP-39 shares. Each share is a list of words, and the wallet is reconstructed from a threshold number of them — so you can keep shares in different places and still recover if one is destroyed, while a thief who finds one share has nothing usable.",
    "short": [
      {
        "b": "Shares, not a phrase.",
        "t": "Shamir Backup turns the seed into multiple SLIP-39 shares; a single-share backup is one 20-word list, while a multi-share setup produces 33-word shares."
      },
      {
        "b": "Threshold decides recovery.",
        "t": "You choose how many shares (and groups) are needed — for example 2 of 3 — and any threshold set reconstructs the wallet; fewer than the threshold cannot."
      },
      {
        "b": "Store shares apart.",
        "t": "The point is separation: keep each share in a different secure place, record the threshold and group labels, and never store enough shares together to be a single theft target."
      }
    ],
    "blocks": [
      {
        "h": "How SLIP-39 shares differ from a seed phrase",
        "p": [
          "A BIP-39 phrase is the seed itself: anyone holding it owns the wallet. SLIP-39 divides the seed into shares, each with its own word list and metadata such as the share index, group index, threshold and group threshold. A single-share backup uses one 20-word list that alone restores the wallet. A multi-share backup produces 33-word shares; a set of shares from enough groups reconstructs the seed, while a share below the threshold reveals nothing about it.",
          "Trezor Model T, Safe 3 and Safe 5 support Shamir Backup in Trezor Suite. During setup you choose the share count and threshold (for example 2 of 3, 3 of 5, or groups with an inner threshold) and write each share on its card. Recovery on a new Trezor asks for the shares in order until the threshold is met."
        ],
        "table": {
          "head": [
            "Backup type",
            "Word count per card",
            "Recovery",
            "If one card is lost"
          ],
          "rows": [
            [
              "BIP-39 single seed phrase",
              "12 or 24 words",
              "Any single card",
              "Wallet lost if not copied elsewhere"
            ],
            [
              "SLIP-39 single share",
              "20 words",
              "That one share restores the wallet",
              "Wallet lost"
            ],
            [
              "SLIP-39 multi-share (e.g. 2 of 3)",
              "33 words per share",
              "Any 2 shares",
              "Still recoverable with remaining 2"
            ],
            [
              "SLIP-39 grouped (e.g. 2 of 3 groups)",
              "33 words per share",
              "Threshold across groups",
              "Lose a group but not the threshold = still ok"
            ],
            [
              "Passphrase (25th word)",
              "extra secret",
              "On top of backup",
              "Hidden wallet lost if forgotten"
            ]
          ]
        }
      },
      {
        "h": "Setting up and recovering with shares",
        "p": [
          "Create the Shamir Backup in Trezor Suite on the device itself, choose the number of shares and the threshold, and write each share on the provided cards. Label each card with its share number and group (the cards are usually designed for that). Never store two shares in the same place if the threshold is 2 — that defeats the point. Keep a note, separate from the shares, of the threshold and how many shares exist, so heirs know what to collect.",
          "To recover, connect a new Trezor, choose 'Recover wallet' and select the number of shares (SLIP-39) rather than a standard seed phrase. Enter the shares one at a time on the device screen; when the threshold is reached the device confirms the wallet and asks to set a PIN. Then verify the restored address matches the old one before moving funds."
        ],
        "code": {
          "lines": [
            "# Shamir backup setup (Trezor Suite):",
            "#   1) Settings -> Backup -> Shamir Backup (on device)",
            "#   2) choose shares and threshold (e.g. 3 shares, 2 needed)",
            "#   3) write each 33-word share on its card, label index/group",
            "#   4) store shares in DIFFERENT places",
            "#   5) record threshold + number of shares separately",
            "#   6) test recovery on a spare device or re-read cards",
            "",
            "# recovery on a new Trezor:",
            "#   Recover wallet -> number of shares -> enter shares",
            "#   on device until threshold -> set PIN -> verify address",
            "",
            "# a single-share backup is one 20-word list = full wallet"
          ]
        }
      },
      {
        "h": "Risks with Shamir Backup",
        "p": [
          "The flexibility comes with complexity: a holder who does not know the threshold, group structure or which cards exist cannot recover even with a drawer full of shares. Store a plain-language note with instructions (not the shares themselves) for family or heirs. Do not photograph or scan the cards; the words belong on paper or metal, offline.",
          "If shares are lost below the threshold, no one — not Trezor, not any recovery service — can reconstruct the wallet. A passphrase can be combined with Shamir Backup, adding another secret that must also be stored; treat them separately so a single loss does not cut both."
        ],
        "ul": [
          "<b>Separate places.</b> Never keep the threshold number of shares in one spot.",
          "<b>Record the structure.</b> Threshold, group and share count in a note apart from the cards.",
          "<b>Don't photograph shares.</b> Offline paper or metal only.",
          "<b>Test recovery.</b> Recover on a spare device before trusting the setup with funds."
        ],
        "warn": "Shamir Backup is not a cloud service and there is no recovery without the threshold. Anyone asking for a share, or offering to 'reconstruct' missing shares for a fee, is scamming you; a single share alone never contains the wallet."
      }
    ],
    "faq": [
      {
        "q": "What is Trezor Shamir Backup?",
        "a": "A backup format based on SLIP-39 that splits the wallet seed into several word-list shares with a recovery threshold. Any threshold set of shares reconstructs the wallet; fewer than the threshold cannot."
      },
      {
        "q": "How many words are in a Shamir share?",
        "a": "A single-share backup is a 20-word list that alone restores the wallet. Multi-share backups use 33 words per share. Both are entered on the Trezor during recovery."
      },
      {
        "q": "Can I recover with only one share of a 2-of-3 Shamir backup?",
        "a": "No. One share below the threshold reveals nothing usable. You need the threshold number of shares from the configured groups to reconstruct the seed."
      },
      {
        "q": "Where should I store Shamir shares?",
        "a": "In separate secure locations so no single place holds enough shares to recover the wallet. Keep a separate note with the threshold and share count so the structure is known to you or your heirs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-trezor-restore-seed-word-order.html",
        "t": "Restore a Trezor with the seed phrase",
        "d": "The BIP-39 restore flow and why word order matters."
      },
      {
        "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html",
        "t": "BIP-39 checksum invalid word",
        "d": "Why a mistyped BIP-39 phrase is rejected before any address appears."
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "Store a seed phrase offline",
        "d": "Offline paper or metal storage principles for any backup format."
      }
    ]
  },
  {
    "slug": "crypto-hw-trezor-restore-seed-word-order",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Trezor",
    "question": "How do I restore my Trezor from its recovery seed, and does word order matter?",
    "shortQ": "Yes, word order matters: a BIP-39 recovery phrase is numbered from word 1 to 12 or 24, and the same words in a different order are a different wallet (often with an invalid checksum, but sometimes another valid phrase) — run 'Recover wallet' in Trezor Suite and enter the words in order on the Trezor itself, then confirm the first receive address matches the old wallet before sending anything",
    "title": "Restore a Trezor Wallet With the Seed Phrase | AutoCat",
    "desc": "Restore a Trezor by entering the 12 or 24 seed words in their original order on the device in Trezor Suite's Recover wallet flow, then verify the first address matches the old wallet.",
    "keywords": "restore trezor with seed phrase, trezor recover wallet, trezor seed word order, trezor recovery seed entry, trezor new device restore, trezor 12 word restore",
    "lede": "A Trezor wallet is its recovery seed: the same words in the same order produce the same private keys and the same addresses on any compatible device. Restoring is done on the Trezor itself through Trezor Suite's 'Recover wallet' flow, where the words are entered one by one using the device's screen. Getting the order wrong, or the passphrase wrong, produces a different wallet.",
    "short": [
      {
        "b": "Order is part of the phrase.",
        "t": "BIP-39 words are numbered; swapping two words changes the derived seed. Usually the checksum rejects it, but sometimes the new sequence is valid and opens an empty wallet."
      },
      {
        "b": "Enter words on the device.",
        "t": "In Trezor Suite choose Recover wallet and enter the words on the Trezor's own screen; the computer app should never ask you to type the seed on the keyboard."
      },
      {
        "b": "Verify the address after restoring.",
        "t": "Compare the first receive address with a record from the old wallet or a block explorer, then send a small test before relying on the restored wallet."
      }
    ],
    "blocks": [
      {
        "h": "The restore flow on a new or wiped Trezor",
        "p": [
          "Connect the Trezor to Trezor Suite from trezor.io and choose 'Recover wallet'. Pick whether the backup is a standard seed (12, 18 or 24 words) or a Shamir Backup, then enter the words in order on the device screen, choosing suggested letters with the arrows and confirming each word. If you used a passphrase (25th word), enable it after the restore and enter it the same way as before.",
          "When the words are in, the device verifies the checksum and asks you to set a new PIN. The PIN is a device lock, not part of the seed, so choose a fresh one. Trezor Suite then shows the accounts for the restored wallet and the addresses can be compared with the old ones."
        ],
        "table": {
          "head": [
            "Step",
            "Where",
            "Note"
          ],
          "rows": [
            [
              "Choose Recover wallet",
              "Trezor Suite",
              "Not 'Create new wallet'"
            ],
            [
              "Backup type",
              "Suite/device",
              "Standard seed or Shamir shares"
            ],
            [
              "Word count",
              "Device",
              "12, 18 or 24 words matching your backup"
            ],
            [
              "Enter words in order",
              "Device screen",
              "Word 1 to the last; 1-2 words back if a mistake"
            ],
            [
              "Set new PIN",
              "Device",
              "Device PIN only — not the seed"
            ],
            [
              "Passphrase if used",
              "Suite/device",
              "Enable and enter the exact same phrase"
            ],
            [
              "Verify",
              "Trezor Suite",
              "First receive address must match old wallet"
            ]
          ]
        }
      },
      {
        "h": "Why wrong order or wrong words cause trouble",
        "p": [
          "BIP-39 has a checksum built into the last word's bits. Most wrong orderings fail the checksum and the device refuses to continue. But with 12 or 24 words, some permutations produce another sequence that passes the checksum; the resulting wallet is a completely different set of addresses with zero balance. That is why restoring from memory or from a damaged card is risky — the device accepting the words does not prove they are the right wallet.",
          "A missing or smudged word cannot be guessed by the device. With one missing word there are 2,048 candidates and only one (usually) satisfies the checksum; recovering it should be done offline with your own tools or by a trusted expert using only the written words, never by typing the phrase into a website."
        ],
        "code": {
          "lines": [
            "# restore a Trezor:",
            "#   1) install Trezor Suite from trezor.io",
            "#   2) choose Recover wallet -> standard seed (12/24) or Shamir",
            "#   3) enter words 1..N ON THE DEVICE SCREEN, in order",
            "#   4) checksum passes -> set a new PIN",
            "#   5) if you used a passphrase: enable and enter it",
            "#   6) compare the first receive address with your old wallet",
            "#   7) send a small test transaction before relying on it",
            "",
            "# if the address does not match:",
            "#   - word order or a word is wrong (valid-looking wallet, empty)",
            "#   - passphrase missing or mistyped",
            "#   - wrong backup type (standard vs Shamir)"
          ]
        }
      },
      {
        "h": "Restoring in other wallets and safety rules",
        "p": [
          "A Trezor seed phrase can also be restored in many other BIP-39 compatible wallets and hardware devices, but make sure any wallet you use is well known and never type the phrase into a website. The seed belongs in the hardware device's own restore screen or the offline device; a browser extension asking for words on the keyboard is a phishing risk.",
          "If the written backup is lost and the Trezor still works, make a new backup from Trezor Suite now (it may require wiping and revealing the phrase on the device), or move funds to a new wallet with a newly generated seed. Do not postpone a missing backup: a lost or broken device without the phrase means the funds are gone."
        ],
        "ul": [
          "<b>Order matters.</b> Numbered words are entered in sequence; a reordered valid phrase is a different wallet.",
          "<b>Device screen only.</b> Enter the phrase on the Trezor during Recover wallet; never on a computer or site.",
          "<b>Verify the address.</b> A matching first address plus a small test proves the restore.",
          "<b>Missing word = offline recovery.</b> Never type the phrase into a 'word recovery' website."
        ],
        "warn": "A 'seed phrase checker' or 'wallet recovery' website that asks for your 12 or 24 words is a phishing page. A wrong word order can still produce a valid-looking wallet with zero balance; compare a known address before assuming a restore succeeded."
      }
    ],
    "faq": [
      {
        "q": "Does the order of Trezor seed words matter?",
        "a": "Yes. BIP-39 phrases are numbered and the order changes the derived seed. Most wrong orders fail the checksum, but some produce a different valid wallet with zero balance, so always compare a known receive address."
      },
      {
        "q": "How do I restore my Trezor after losing it?",
        "a": "Use a genuine new Trezor with Trezor Suite from trezor.io, choose Recover wallet, select the standard seed backup type and word count, enter the words in order on the device, set a new PIN and verify the first address."
      },
      {
        "q": "Can I restore a Trezor seed into MetaMask or another wallet?",
        "a": "A standard BIP-39 phrase is compatible with many wallets, but for safety restore on a hardware device and avoid typing the phrase into any website or browser extension."
      },
      {
        "q": "What if one word of my Trezor backup is missing?",
        "a": "A single missing word can be recovered offline by testing the 2,048 BIP-39 words at that position against the checksum. Never use an online recovery site; keep the phrase offline and work with your own tools or a trusted expert."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-trezor-shamir-backup-shares.html",
        "t": "Trezor Shamir Backup shares",
        "d": "The SLIP-39 multi-share backup that restores differently from a standard seed."
      },
      {
        "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html",
        "t": "BIP-39 checksum invalid word",
        "d": "Why a mistyped 12 or 24-word phrase is rejected by the device."
      },
      {
        "h": "/qa/crypto-hw-lost-hardware-wallet-seed-recovery.html",
        "t": "Lost hardware wallet seed recovery",
        "d": "What to do if the device is gone and the written phrase is all you have."
      }
    ]
  },
  {
    "slug": "crypto-hw-keystone-airgapped-qr-signing",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Keystone",
    "question": "How does a Keystone air-gapped wallet sign transactions with QR codes?",
    "shortQ": "A Keystone hardware wallet has no USB, Wi-Fi or Bluetooth: the companion app on your phone builds a transaction and shows it as an animated QR code, the Keystone camera scans it, you verify the address and amount on the Keystone's screen, and the device then displays a signed QR code for the app to scan and broadcast — keys never touch an online device",
    "title": "Keystone Air-Gapped QR Signing: How It Works | AutoCat",
    "desc": "A Keystone wallet passes transactions between phone app and device as QR codes only. The device scans an unsigned QR, you verify on its screen, and it returns a signed QR to broadcast.",
    "keywords": "keystone wallet qr, keystone 3 pro air gapped, keystone hardware wallet how to use, qr code hardware wallet signing, airgapped wallet qr, keystone firmware update",
    "lede": "Keystone's design is to remove every cable and radio: the device has a camera, a screen, a battery and a secure chip. The wallet app on a phone or tablet keeps the watch-only view and the network connection; the Keystone keeps the keys. They talk by scanning each other's QR codes, so a compromised computer or cable has no path to the private keys.",
    "short": [
      {
        "b": "Two QR codes per transaction.",
        "t": "The app shows an animated QR for the unsigned transaction, the Keystone scans it, and after the device confirms, it shows a signed QR code that the app scans and broadcasts."
      },
      {
        "b": "Verify on the device screen.",
        "t": "The Keystone displays the destination address, amount and fee before you approve; confirm the address matches what you intended, because the phone app could be compromised."
      },
      {
        "b": "Firmware and seed stay offline.",
        "t": "Firmware updates go onto a microSD card from Keystone's official site, and the seed phrase is generated and shown only on the device, with a paper or metal backup."
      }
    ],
    "blocks": [
      {
        "h": "How QR signing flows from phone to device",
        "p": [
          "You pair the Keystone with a companion app such as Keystone's own app or a supported wallet (MetaMask, BlueWallet, Rabby and others support Keystone QR). The app holds only the public keys or watch-only addresses. When you create a send, the app encodes the unsigned transaction as an animated QR code; the Keystone's camera scans it over several frames. On the device screen you check the amount, address and fee, enter the PIN and confirm. The device then renders the signed transaction as another animated QR that the app scans and broadcasts to the network.",
          "Because both directions are QR, no cable or network link connects the device to the internet. An attacker on the phone can propose a transaction, but cannot sign it; the last check is the Keystone's screen. For large amounts, compare the first and last characters of the address and the full amount on the device screen with what you typed in the app."
        ],
        "table": {
          "head": [
            "Step",
            "On the phone app",
            "On the Keystone"
          ],
          "rows": [
            [
              "Receive",
              "Shows watch-only address (from Keystone export)",
              "Shows the same address for verification"
            ],
            [
              "Send",
              "Create transaction -> animated QR",
              "Scan QR with camera"
            ],
            [
              "Review",
              "—",
              "Read address, amount, fee on device; confirm"
            ],
            [
              "Sign",
              "—",
              "Enter PIN; device signs offline"
            ],
            [
              "Broadcast",
              "Scan signed QR -> broadcast",
              "Shows signed QR"
            ],
            [
              "Firmware update",
              "Copy file to microSD from official site",
              "Update from microSD"
            ]
          ]
        }
      },
      {
        "h": "Setting up and using a Keystone safely",
        "p": [
          "Buy from Keystone's official store or an authorised reseller, update the firmware from a microSD file downloaded from keystone.com, and set up a new seed phrase on the device — written on paper or metal, never photographed. Verify the backup on the device. Install the matching companion app from the official source, export the account's watch-only data as a QR to the app, and check the first receive address matches the device screen.",
          "For every send, read the device screen rather than the phone. If the address on the device differs from the one shown in the app, cancel — the phone may be compromised or you may have scanned the wrong QR. For firmware, use only the official file and checksum published on Keystone's site; a file from a chat or an unknown site can be malicious."
        ],
        "code": {
          "lines": [
            "# Keystone air-gapped routine:",
            "#   1) buy from official Keystone store / authorised reseller",
            "#   2) firmware update via microSD from keystone.com only",
            "#   3) set up new seed on device; write on paper/metal",
            "#   4) install companion app from official store",
            "#   5) export watch-only QR to the app; verify receive address",
            "#   6) to send: app QR -> Keystone camera; verify on device",
            "#      screen address, amount, fee; confirm with PIN",
            "#   7) app scans signed QR -> broadcast",
            "",
            "# if the device screen differs from the app: CANCEL"
          ]
        }
      },
      {
        "h": "Limits and practical tips",
        "p": [
          "QR transfer is slower than USB and the animated QR takes a few seconds to scan; that is the cost of no connection. Large transactions or multi-input ones may produce longer QR streams, so make sure the camera sees the whole code and the phone screen is bright. Do not use a screenshot of a QR from anyone else; generate the transaction in your own app.",
          "A Keystone is not a wallet for someone who wants one-tap phone trading; it suits savings and medium-term holding. Keep the seed backup offline in two places, and if a passphrase is offered, store it separately as with any hardware wallet."
        ],
        "ul": [
          "<b>QR only = no cable attack.</b> The device is never connected to the internet.",
          "<b>Device screen is truth.</b> Verify address and amount on the Keystone before approving.",
          "<b>Official firmware only.</b> microSD file from keystone.com with its checksum.",
          "<b>Offline backup.</b> Paper or metal in two places; never a photo."
        ],
        "warn": "A transaction QR code sent to you by someone else — or a 'Keystone update' file from an unknown source — can request a transfer you did not intend. Always create transactions in your own companion app and read the device screen before signing."
      }
    ],
    "faq": [
      {
        "q": "How does a Keystone wallet sign a transaction?",
        "a": "The companion app shows the unsigned transaction as an animated QR code; the Keystone scans it with its camera, you verify the details on the device screen and confirm, and the device displays a signed QR code that the app scans and broadcasts."
      },
      {
        "q": "Does a Keystone need to be connected by USB or Bluetooth?",
        "a": "No. Keystone wallets are air-gapped and communicate by QR code only — no USB, Wi-Fi or Bluetooth. Firmware updates use a microSD card with a file from the official site."
      },
      {
        "q": "Is QR signing safe from a compromised phone?",
        "a": "A compromised phone can propose a different transaction, but it cannot sign it. The Keystone's screen shows the actual address and amount, so you can catch a substituted address before approving."
      },
      {
        "q": "How do I update Keystone firmware?",
        "a": "Download the firmware file and its checksum from keystone.com, copy it to a microSD card, and run the update from the Keystone's settings. Do not use files from chat, email or third-party sites."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-coldcard-airgapped-psbt-microsd.html",
        "t": "Coldcard air-gapped PSBT via microSD",
        "d": "The Bitcoin-only equivalent that moves transactions on a memory card."
      },
      {
        "h": "/qa/crypto-hw-secure-element-chip-wallet.html",
        "t": "Secure element chip in a wallet",
        "d": "What the chip inside a hardware wallet protects."
      },
      {
        "h": "/qa/crypto-sec-sign-typed-data-message-phishing.html",
        "t": "Signing typed data messages",
        "d": "Why the device screen, not the app, is the final check."
      }
    ]
  },
  {
    "slug": "crypto-hw-coldcard-airgapped-psbt-microsd",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Coldcard",
    "question": "How does a Coldcard sign Bitcoin transactions air-gapped with a microSD card?",
    "shortQ": "A Coldcard is a Bitcoin-only hardware wallet that works fully offline: a watch-only wallet on your computer (Sparrow, Electrum and others) builds a PSBT file, you copy it to a microSD card and insert it into the Coldcard, the device reads the transaction, you verify the destination and amount on its screen and sign, then the signed PSBT on the card is imported back to the computer to broadcast",
    "title": "Coldcard Air-Gapped PSBT Signing via microSD | AutoCat",
    "desc": "Coldcard signs Bitcoin transactions offline: export a PSBT to microSD from Sparrow or Electrum, sign it on the Coldcard after checking its screen, then import the signed PSBT to broadcast.",
    "keywords": "coldcard air gapped, coldcard psbt microsd, coldcard how to sign, coldcard sparrow wallet, coldcard transaction signing, coldcard bitcoin hardware wallet",
    "lede": "Coldcard is built for Bitcoin and for paranoia: it has no USB data requirement, a keypad, a screen and a microSD slot, and it can sign transactions entirely offline. Your computer never sees the private keys; it only builds a partially signed Bitcoin transaction (PSBT) and passes it to the Coldcard on a card. The Coldcard reads the file, shows the transaction details on its screen, signs with the keys inside, and writes the signed PSBT back to the card.",
    "short": [
      {
        "b": "PSBT on a card, keys on the device.",
        "t": "The computer wallet constructs a PSBT with the inputs and outputs; the Coldcard signs it offline and the private keys never leave the device."
      },
      {
        "b": "Verify the details on the Coldcard screen.",
        "t": "The device decodes the transaction and shows the destination address, amount and fee; a compromised computer can only propose a bad transaction, not hide it from the screen."
      },
      {
        "b": "Bitcoin only.",
        "t": "Coldcard does not support Ethereum or altcoins; it is used for BTC, multisig and advanced Bitcoin features such as PSBT and air-gapped wallets."
      }
    ],
    "blocks": [
      {
        "h": "The air-gapped workflow",
        "p": [
          "On the computer, install a watch-only Bitcoin wallet such as Sparrow that supports PSBT and hardware wallets. Import the Coldcard's extended public key (xpub) by exporting it on a microSD card or QR from the device, so the computer can see addresses and balances without any private key. When you want to send, Sparrow builds the transaction and exports it as a PSBT file, which you copy to the microSD card.",
          "Insert the card into the Coldcard, choose PSBT signing from its menu, pick the file, and read the transaction details on the device screen: the outputs, amounts and fee rate. If anything is unexpected, reject on the device. Sign with your PIN, and the Coldcard writes the signed PSBT to the card. Copy the card back to the computer, open the file in Sparrow, and broadcast the now-signed transaction."
        ],
        "table": {
          "head": [
            "Step",
            "Computer (Sparrow etc.)",
            "Coldcard"
          ],
          "rows": [
            [
              "Setup",
              "Import xpub (watch-only)",
              "Export xpub via microSD/QR"
            ],
            [
              "Receive",
              "Show address from xpub",
              "Verify the address on the device"
            ],
            [
              "Build transaction",
              "Create PSBT file on microSD",
              "—"
            ],
            [
              "Sign",
              "—",
              "Read microSD, verify details on screen, sign"
            ],
            [
              "Broadcast",
              "Import signed PSBT -> broadcast",
              "Writes signed PSBT to microSD"
            ],
            [
              "Firmware",
              "Download official file, verify",
              "Update from microSD with verification"
            ]
          ]
        }
      },
      {
        "h": "Setup and verification steps",
        "p": [
          "Buy the Coldcard from the official store (or an authorised reseller), verify the packaging and run the vendor's checks; install the latest official firmware from a microSD file with its signature verified. Set up a new seed on the device, write the 24 words on paper or metal, and verify the backup. Export the xpub to Sparrow and confirm the first receive address matches what the Coldcard shows.",
          "For multisig, the Coldcard supports registering multiple wallets and PSBTs with other hardware signers; keep the multisig registration file (wallet descriptor) backed up along with each signer's seed. A multisig wallet without the descriptor can be hard to reconstruct."
        ],
        "code": {
          "lines": [
            "# Coldcard air-gapped send:",
            "#   1) Sparrow (watch-only) -> Create transaction to address",
            "#   2) Export PSBT to microSD (or show QR in newer firmware)",
            "#   3) insert card -> Coldcard -> PSBT Sign -> choose file",
            "#   4) READ the outputs, amount and fee on the Coldcard screen",
            "#   5) approve with PIN -> device writes signed PSBT to card",
            "#   6) copy card to computer -> Sparrow -> Broadcast",
            "",
            "# receive: verify the address on the Coldcard screen",
            "# firmware: only official signed firmware via microSD",
            "# backup: seed words on paper/metal; plus multisig descriptor"
          ]
        }
      },
      {
        "h": "Why air-gapped matters and what it does not solve",
        "p": [
          "Keeping the signing keys on a device that is never connected to a computer with internet removes remote malware from the key path: even a compromised PC cannot read the seed or sign without the device and PIN. It does not protect against a phishing or scam that tricks you into approving a bad transaction on the device screen, so read the screen every time; and it does not protect a seed phrase that is photographed or stored online.",
          "Coldcard's security depends on the PIN and on the firmware being genuine. Keep the seed backup offline in two places, use a passphrase if you want a hidden wallet and store it separately, and update the firmware only from official files. If the device is lost, the seed words restore the wallet in any compatible Bitcoin wallet or a new Coldcard."
        ],
        "ul": [
          "<b>Read the Coldcard screen.</b> Verify addresses, amounts and fee there, not only in Sparrow.",
          "<b>Back up the xpub and descriptor.</b> Multisig and watch-only wallets need them for recovery.",
          "<b>Official firmware only.</b> Verify the signature of the update file from the official source.",
          "<b>Seed offline.</b> Paper or metal in two places; no photos, no cloud."
        ],
        "warn": "A PSBT file from an untrusted source can contain a transaction you did not intend, and the Coldcard will show its real details. Never sign a file you did not create in your own watch-only wallet, and never enter the seed phrase into a computer to 'help' a recovery."
      }
    ],
    "faq": [
      {
        "q": "How does a Coldcard sign a transaction air-gapped?",
        "a": "A watch-only wallet such as Sparrow builds a PSBT file on a microSD card. The Coldcard reads the card, shows the destination, amount and fee on its screen, signs with the internal keys and writes the signed PSBT back to the card for the computer to broadcast."
      },
      {
        "q": "Does Coldcard support Ethereum or altcoins?",
        "a": "No. Coldcard is a Bitcoin-only hardware wallet. For EVM or multi-chain assets you need a different device."
      },
      {
        "q": "What is the xpub I export to Sparrow?",
        "a": "The extended public key lets the watch-only wallet generate addresses and see balances without any private key. Export it from the Coldcard via microSD or QR and import it into Sparrow or Electrum."
      },
      {
        "q": "What happens if I lose my Coldcard?",
        "a": "Your 24-word seed phrase restores the wallet in a new Coldcard or another compatible Bitcoin wallet. For multisig, you also need the wallet descriptor and the threshold number of signers' seeds."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-keystone-airgapped-qr-signing.html",
        "t": "Keystone air-gapped QR signing",
        "d": "The QR-based air-gapped workflow for multi-chain assets."
      },
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Sparrow PSBT multisig error",
        "d": "Why a PSBT can fail signature checks in Sparrow."
      },
      {
        "h": "/qa/crypto-hw-secure-element-chip-wallet.html",
        "t": "Secure element chip in a wallet",
        "d": "The hardware protection that backs devices like Coldcard."
      }
    ]
  },
  {
    "slug": "crypto-hw-lost-hardware-wallet-seed-recovery",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Recovery",
    "question": "I lost my hardware wallet — how do I get my crypto back?",
    "shortQ": "The device is not the wallet; the recovery seed phrase is: buy a genuine new hardware wallet from the official vendor, choose restore from backup and enter your 12 or 24 words in order on the device, attach any passphrase and reopen the accounts at the same derivation paths — the same addresses and funds return; if the seed phrase is also lost, the funds are unrecoverable by any service",
    "title": "Lost Hardware Wallet: How to Recover Funds With the Seed | AutoCat",
    "desc": "A lost hardware wallet is replaced with a new one from the official vendor and restored from the written seed phrase. Without the seed phrase, the funds cannot be recovered.",
    "keywords": "lost hardware wallet recovery, lost ledger how to recover, lost trezor seed phrase, hardware wallet lost what to do, recover crypto from lost device, lost hardware wallet no seed",
    "lede": "Losing a hardware wallet is losing a small computer, not the money. The coins sit on the blockchain at addresses derived from your recovery seed; the device only held the keys to sign for them. If the written seed phrase is safe, a new device restores the same addresses in minutes. The one unrecoverable case is losing both the device and the seed phrase at once.",
    "short": [
      {
        "b": "Seed phrase is the wallet.",
        "t": "Any compatible hardware wallet restored with the same BIP-39 or SLIP-39 backup produces the same private keys and addresses; the lost device is irrelevant."
      },
      {
        "b": "Buy a genuine replacement.",
        "t": "Order a new device from the official vendor or an authorised reseller, verify it, and choose 'restore from backup' rather than setting it up as new."
      },
      {
        "b": "No seed, no funds.",
        "t": "Without the recovery phrase there is no legitimate recovery service; if it was stored with the device or was never written down, the funds are gone."
      }
    ],
    "blocks": [
      {
        "h": "Recovering with the written seed phrase",
        "p": [
          "Take the written backup — the numbered 24 words (or 12) — and a genuine new hardware wallet. Install the vendor's official app, verify the device and run any firmware update, then choose restore from backup. Enter the words in order on the device's own screen (not on a computer). If you used a passphrase (25th word), enable it and enter the same phrase to open the hidden wallet. Add the coin accounts in the app; the balance and addresses should match what you had.",
          "Compare the first receive address of each coin with your records, then send a small test transaction before moving anything larger. The old device, if it turns up later, can simply be wiped and reset; do not use two copies of the same seed as if they were two wallets — they are the same wallet."
        ],
        "table": {
          "head": [
            "What you still have",
            "Can you recover?",
            "How"
          ],
          "rows": [
            [
              "Lost device + written seed phrase",
              "Yes",
              "New hardware wallet restored from the phrase"
            ],
            [
              "Lost device + passphrase + seed",
              "Yes",
              "Restore seed, then enable the same passphrase"
            ],
            [
              "Lost device, no seed, but a backup in another wallet",
              "Maybe",
              "If the same seed was imported to another wallet you control"
            ],
            [
              "Lost device and seed, funds in exchange",
              "Unrelated",
              "Exchange custody is not affected by the device"
            ],
            [
              "Lost device and seed, self-custody only",
              "No",
              "No service can recover it; beware of 'recovery' scams"
            ]
          ]
        }
      },
      {
        "h": "If the seed phrase is somewhere but not at hand",
        "p": [
          "Check the places a backup could have been kept: a safe, a sealed envelope, a metal plate, a family member's house — and the places it should not have been, such as a desk drawer or a photo folder. If it was stored in a password manager or cloud note, retrieve it on a clean device and then, after the restore, create a new wallet and move the funds because the phrase has been exposed digitally.",
          "Do not post parts of the seed phrase in a forum or message an 'expert' for help. A single missing word can be recovered offline against the BIP-39 checksum with your own tools; anything more needs the full phrase."
        ],
        "code": {
          "lines": [
            "# recovering from a lost hardware wallet:",
            "#   1) find your written 12/24-word backup (and passphrase)",
            "#   2) buy a genuine device from the official vendor/reseller",
            "#   3) install the official app; verify the device; update",
            "#   4) choose 'restore from backup' (not 'set up as new')",
            "#   5) enter words on the device screen, in order",
            "#   6) enable the passphrase if you used one",
            "#   7) add coin accounts; verify the first address matches",
            "#   8) small test send before moving larger amounts",
            "",
            "# if the phrase is gone: there is no recovery;",
            "# ignore any 'hardware wallet recovery' service"
          ]
        }
      },
      {
        "h": "What to do after recovering",
        "p": [
          "If the lost device might be found by someone who could guess your PIN, consider moving funds to a fresh wallet with a new seed — the seed is the same wallet even if the device is lost, but a weak PIN on a lost device is a reason to rotate. If your PIN was strong and the seed backup was offline, the recovered wallet is as safe as before.",
          "For the future, keep two offline copies of the seed in separate places, store the passphrase apart from them, and note in a will or sealed letter where the backup is and how to restore. A hardware wallet is replaceable in a day; a lost seed phrase is not."
        ],
        "ul": [
          "<b>Restore, don't panic.</b> A genuine new device plus the written phrase restores the same wallet.",
          "<b>Use the device screen.</b> Enter words on the hardware wallet in order; never on a computer.",
          "<b>Check the passphrase.</b> Without it the hidden wallet appears empty.",
          "<b>No seed, no recovery.</b> Anyone offering to recover without it is scamming you."
        ],
        "warn": "After reporting a lost hardware wallet, expect fake 'recovery' messages. Only your written seed phrase restores the wallet, and any service that asks for it or charges a recovery fee will take the funds."
      }
    ],
    "faq": [
      {
        "q": "Can I recover my crypto if I lost my Ledger or Trezor?",
        "a": "Yes, if you have the recovery seed phrase. Buy a genuine new device, choose restore from backup and enter the words in order on the device; the same addresses and funds return."
      },
      {
        "q": "What if I lost the hardware wallet and the seed phrase?",
        "a": "The funds cannot be recovered by any legitimate service. Hardware wallet recovery without the seed phrase is impossible; anyone claiming otherwise is a scam."
      },
      {
        "q": "Do I need to buy the same brand of hardware wallet to recover?",
        "a": "No, any BIP-39 (or SLIP-39 for Shamir) compatible device can restore the seed. Buying from the official vendor of whichever brand you choose is the important part."
      },
      {
        "q": "Should I move my funds after restoring a lost wallet?",
        "a": "If the lost device had a weak PIN or could be accessed, generate a new seed on a new device and move the funds. If the PIN was strong and the seed backup was offline, the same wallet remains safe."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "Restore a Ledger on a new device",
        "d": "The step-by-step restore flow for Ledger."
      },
      {
        "h": "/qa/crypto-hw-trezor-restore-seed-word-order.html",
        "t": "Restore a Trezor with the seed phrase",
        "d": "The Trezor restore flow and why word order matters."
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "Store a seed phrase offline",
        "d": "Why an offline backup is what makes a lost device recoverable."
      }
    ]
  },
  {
    "slug": "crypto-hw-same-seed-two-hardware-wallets",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Backup",
    "question": "Can I use the same seed phrase on two hardware wallets, and is that a backup?",
    "shortQ": "Technically yes: a BIP-39 phrase or SLIP-39 shares restore the same wallet on a second compatible hardware wallet, and many keep a second device loaded with the same seed as a spare — but two devices with the same seed are two copies of one wallet, not two-factor security; anyone with one device's PIN or the seed controls everything. For real separation use a multisig.",
    "title": "Same Seed on Two Hardware Wallets: Backup or Risk? | AutoCat",
    "desc": "A second hardware wallet restored from the same seed opens the same wallet and works as a spare, but it is a copy, not 2FA. For real separation use a multisig with different seeds.",
    "keywords": "same seed two hardware wallets, backup hardware wallet same seed, ledger and trezor same seed, hardware wallet spare, multisig vs same seed, duplicate hardware wallet",
    "lede": "It is a common question for anyone who owns two devices: restore the same 24 words on both? The answer is yes technically — BIP-39 is a standard, and a Ledger and a Trezor restored with the same words produce the same addresses. Whether you should depends on why you want the second device. As a cold spare for a broken device it is sensible; as an extra security factor it is not.",
    "short": [
      {
        "b": "Same seed, same wallet everywhere.",
        "t": "BIP-39 is interoperable: a Ledger, Trezor or other compatible device restored with the same words derives the same keys and addresses (passphrase and derivation path permitting)."
      },
      {
        "b": "A spare, not a second factor.",
        "t": "Both devices can sign for the same funds; there is no 'approve on both'. Whoever has one device and its PIN, or the seed phrase, controls the wallet."
      },
      {
        "b": "Use multisig for real separation.",
        "t": "A 2-of-3 multisig with three distinct seeds means one stolen device or seed cannot move funds; that is what a true second factor looks like on-chain."
      }
    ],
    "blocks": [
      {
        "h": "What happens when you restore the same seed twice",
        "p": [
          "Restoring the same 24 words on a second device produces the same private keys and the same addresses. Both devices can sign transactions for the wallet; neither is aware of the other. If one device is lost or destroyed, the other keeps working, and the written seed restores either. That is convenient and legitimate for a spare kept in a safe place.",
          "The compatibility caveats are the passphrase (25th word — must be enabled identically), the derivation path used by the app for some coins, and non-BIP-39 backup formats such as Shamir shares or vendor-specific schemes that may not restore on another brand. A Ledger recovery phrase restores on Trezor and vice versa; a Trezor Shamir backup is SLIP-39 and needs a device that supports SLIP-39."
        ],
        "table": {
          "head": [
            "Setup",
            "Protects against one device failing",
            "Protects against a stolen device+PIN",
            "Protects against seed thief"
          ],
          "rows": [
            [
              "Two devices, same seed",
              "Yes",
              "No — thief has the wallet",
              "No"
            ],
            [
              "One device + written seed backup",
              "Yes (restore on new device)",
              "Only if PIN is unknown",
              "No"
            ],
            [
              "2-of-3 multisig, three seeds",
              "Yes",
              "Yes — thief needs a second signer",
              "Yes — one seed is not enough"
            ],
            [
              "Passphrase on same device",
              "No extra",
              "Partly (passphrase separate)",
              "Some protection if passphrase secret"
            ],
            [
              "Two devices, different seeds",
              "Two wallets",
              "Per wallet",
              "Per wallet"
            ]
          ]
        }
      },
      {
        "h": "When a second device with the same seed makes sense",
        "p": [
          "As a cold spare: you leave it wrapped in a safe with the written seed and use the main device day to day. If the main device breaks or its firmware fails, the spare is ready without waiting for an order. Some people also use one device for a different app while keeping the same wallet accessible.",
          "Do not use the spare as a '2FA device' in the belief that both must sign. Hardware wallets do not work that way; a single device signs a transaction. If your goal is that a thief who takes one device cannot spend, you need multisig (or a passphrase whose secret is stored elsewhere) — not a second copy of the seed."
        ],
        "code": {
          "lines": [
            "# restoring the same seed on a second device:",
            "#   - use the same standard (BIP-39 / SLIP-39)",
            "#   - enter words in the SAME ORDER on the device screen",
            "#   - enable the SAME passphrase (if used)",
            "#   - install coin apps; add accounts; compare addresses",
            "#   - confirm both addresses match; small test if desired",
            "",
            "# remember:",
            "#   - both devices sign for the SAME wallet",
            "#   - the seed phrase + PIN of either one = control",
            "#   - for separation, use 2-of-3 multisig with 3 seeds"
          ]
        }
      },
      {
        "h": "Safer alternatives and pitfalls",
        "p": [
          "If you want redundancy with real protection, a 2-of-3 multisig gives you three separate seeds on three devices (or two devices and one backup); spending needs two signers. The trade-off is complexity and needing the wallet descriptor backed up. A passphrase hidden in another location gives some separation but a mistake in it loses the wallet.",
          "Pitfalls with a same-seed spare: storing it with the written seed in the same safe (one theft gets both), forgetting which passphrase goes with which device, or mixing a Shamir backup with a BIP-39 device and wondering why the wallet is empty. Label the devices and keep a note of the backup format and derivation paths."
        ],
        "ul": [
          "<b>Same seed = same wallet.</b> Two devices are copies, not two factors.",
          "<b>Good as a cold spare.</b> Keep it in a safe place, not next to the daily device.",
          "<b>Not a replacement for multisig.</b> Only a separate seed scheme gives real separation.",
          "<b>Match passphrase and format.</b> A missing passphrase or mismatched SLIP-39 standard gives an empty wallet."
        ],
        "warn": "Do not assume that putting the same seed on two devices gives two-factor security, and do not store the spare device next to the written seed phrase. One burglary could take both the device and the words."
      }
    ],
    "faq": [
      {
        "q": "Can I restore the same seed phrase on two hardware wallets?",
        "a": "Yes if both support the same standard (BIP-39, or SLIP-39 for Shamir). They produce the same keys and addresses. It works as a spare but not as a second security factor."
      },
      {
        "q": "Is two hardware wallets with the same seed more secure than one?",
        "a": "Not against theft: both control the same wallet, so one device plus its PIN (or the seed phrase) is enough to spend. For true separation use a 2-of-3 multisig with three different seeds."
      },
      {
        "q": "Can I restore a Ledger seed on a Trezor?",
        "a": "Yes, a standard BIP-39 phrase is interoperable. Passphrase settings and some derivation paths must be matched; a Shamir SLIP-39 backup needs a device that supports SLIP-39."
      },
      {
        "q": "Where should I keep a spare hardware wallet with the same seed?",
        "a": "In a separate secure place from the daily device and from the written seed phrase, so that one theft or disaster cannot take both the spare and the backup."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "Restore a Ledger on a new device",
        "d": "Entering the same 24 words to recreate the wallet."
      },
      {
        "h": "/qa/crypto-safe-multisig-threshold-not-met.html",
        "t": "Safe multisig threshold not met",
        "d": "How a real multi-signer setup differs from duplicating one seed."
      },
      {
        "h": "/qa/crypto-hw-trezor-shamir-backup-shares.html",
        "t": "Trezor Shamir Backup shares",
        "d": "A threshold backup scheme that splits one seed across shares."
      }
    ]
  },
  {
    "slug": "crypto-hw-secure-element-chip-wallet",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Hardware Wallet · Hardware",
    "question": "What is a secure element chip in a hardware wallet, and does it matter?",
    "shortQ": "A secure element is a tamper-resistant chip that stores the seed and private keys and checks the PIN, designed to resist physical extraction and side-channel attacks (Common Criteria EAL is the usual benchmark); it raises the bar for someone holding the device, but the written seed is still the ultimate backup and the chip does not stop a phishing approval you sign.",
    "title": "Secure Element Chip in Hardware Wallets: What It Does | AutoCat",
    "desc": "A secure element is a tamper-resistant chip that stores keys and verifies the PIN, resisting physical extraction. It protects a stolen device, not a leaked seed or a bad signature.",
    "keywords": "secure element hardware wallet, what is secure element chip, ledger secure element, trezor optiga, common criteria eal5 hardware wallet, hardware wallet tamper resistance",
    "lede": "Hardware wallets use different chips to hold the seed. A microcontroller is a general-purpose processor; a secure element adds physical tamper resistance, isolated key storage and a certified operating environment. Ledger uses a certified secure element on its devices, Trezor moved to a certified chip on the Safe 3 and Safe 5, Coldcard uses two chips, and Keystone includes one as well. The difference is mostly about someone who has the device in their hand.",
    "short": [
      {
        "b": "It isolates the keys.",
        "t": "The secure element keeps the seed and private keys inside a hardware boundary so the device's main firmware cannot easily read them out, and it verifies the PIN itself."
      },
      {
        "b": "It resists physical attacks.",
        "t": "Tamper resistance, limited data extraction and side-channel protections make a stolen and unlocked device harder to crack; Common Criteria EAL ratings describe the tested level."
      },
      {
        "b": "It does not replace backup or your own judgment.",
        "t": "The written seed phrase is still the recovery path, and a secure chip does not stop a phishing site or a bad approval you confirm yourself."
      }
    ],
    "blocks": [
      {
        "h": "What the chip protects against",
        "p": [
          "If a hardware wallet is stolen, an attacker wants the seed. On a device without a strong secure element, a determined person with good lab equipment could try to probe the memory or power analysis while the device operates. A certified secure element is designed to make that expensive or infeasible, with limited PIN attempts, internal key storage and protections against side-channel measurement.",
          "Ledger's Nano devices use a certified secure element and Ledger's OS runs on it; Trezor's original Model One is open firmware on a microcontroller without a secure element (the seed is PIN-encrypted), while Trezor Safe 3 and Safe 5 add a certified secure element. Coldcard uses two chips with separate roles, and Keystone has a secure chip too."
        ],
        "table": {
          "head": [
            "Design",
            "Where the seed sits",
            "Physical attack resistance",
            "Open firmware"
          ],
          "rows": [
            [
              "Secure element + PIN",
              "In the certified chip",
              "High (tamper-resistant, side-channel protections)",
              "Varies by vendor"
            ],
            [
              "Microcontroller only (older style)",
              "Encrypted in device flash",
              "Lower; relies on PIN encryption",
              "Often open source"
            ],
            [
              "Air-gapped + secure element",
              "In the chip, no network",
              "High",
              "Varies"
            ],
            [
              "Software wallet",
              "On a phone/computer",
              "None — malware can read",
              "N/A"
            ],
            [
              "Paper wallet",
              "Printed key",
              "None — physical loss/theft",
              "N/A"
            ]
          ]
        }
      },
      {
        "h": "Why certification wording matters",
        "p": [
          "Vendors cite Common Criteria EAL (Evaluation Assurance Level) ratings for their chips, such as EAL5+ or EAL6+. The EAL number describes how thoroughly the chip was tested against a defined threat model, not a guarantee that no attack exists. It is a useful signal when comparing devices, especially for a wallet left at home, but for most users the practical risks are phishing and seed storage rather than a lab attack on the chip.",
          "A closed-source secure element raises a trust question — you must trust the vendor's firmware — while an open-source device without a secure element relies on the PIN and on your computer not being compromised during use. Neither approach is automatically safer; the threat you face decides."
        ],
        "code": {
          "lines": [
            "# what a secure element helps with:",
            "#   - attacker steals the physical device",
            "#   - PIN guessing is limited by the chip",
            "#   - key extraction requires physical lab work",
            "",
            "# what it does NOT help with:",
            "#   - phishing site asking for your seed phrase",
            "#   - you approving a drainer transaction on screen",
            "#   - seed phrase photographed or stored online",
            "#   - malware that swaps the address your PC displays",
            "#     (check the address on the device screen)",
            "",
            "# still required: offline seed backup in two places"
          ]
        }
      },
      {
        "h": "Choosing a wallet without getting lost in specs",
        "p": [
          "Buy from the official vendor, verify the device with its genuine check, set it up as new and back up the seed offline. Whether the chip is a certified secure element matters most if the device could be physically stolen or targeted specifically. For the common attacks — phishing, seed screenshots, fake support — the chip does nothing; your habits do.",
          "A hardware wallet's real security is the combination: keys never leave the device, the screen shows what you sign, and the seed backup is offline. A secure element is a strong addition to that, not a substitute for any of it."
        ],
        "ul": [
          "<b>Chip protects a stolen device.</b> It resists extraction and PIN guessing; it does not protect your habits.",
          "<b>Read the device screen.</b> A compromised PC can propose a wrong address; the device shows the true one.",
          "<b>Offline seed backup.</b> The chip does not replace the written phrase in two places.",
          "<b>Buy official.</b> Genuine check and setup-as-new matter more than the chip's datasheet."
        ],
        "warn": "A certified chip cannot help if you type the seed phrase into a phishing website or photograph it for a cloud note. The seed phrase and your own confirmations on the device screen remain the controls that decide whether funds are safe."
      }
    ],
    "faq": [
      {
        "q": "What is a secure element in a hardware wallet?",
        "a": "A tamper-resistant chip that stores the seed and private keys, checks the PIN and resists physical and side-channel attacks. It adds protection if the device is stolen."
      },
      {
        "q": "Do all hardware wallets have a secure element?",
        "a": "No. Ledger devices, Trezor Safe 3/5, Coldcard and Keystone use certified secured chips; older designs such as the Trezor Model One use a microcontroller with PIN-encrypted storage and no secure element."
      },
      {
        "q": "Does a secure element stop phishing or seed phrase theft?",
        "a": "No. It protects keys inside the device; it does not stop you from entering the seed on a fake site or approving a malicious transaction. Offline seed storage and reading the device screen are still essential."
      },
      {
        "q": "Is a secure element chip worth paying more for?",
        "a": "It raises the cost of a physical attack on a stolen device. If that threat matters to you (large holdings, travel, theft risk), it is a useful addition; for everyday phishing and backup risks, the device screen and offline seed matter more."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "Verify a Ledger is genuine",
        "d": "The genuine check that tests the device's secure chip certificate."
      },
      {
        "h": "/qa/crypto-hw-keystone-airgapped-qr-signing.html",
        "t": "Keystone air-gapped QR signing",
        "d": "A device that combines an air gap with a secure element."
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "Store a seed phrase offline",
        "d": "The backup control that no chip replaces."
      }
    ]
  },
  {
    "slug": "crypto-scam-youtube-giveaway-doubling",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Fake Giveaway",
    "question": "Is a YouTube livestream crypto giveaway that doubles my BTC real?",
    "shortQ": "No: fake giveaways impersonate Elon Musk, exchanges or a live event with a countdown, a QR code and a promise to send back twice what you send — the stream is a replay or bot-run page, anyone saying 'send crypto to receive more' is stealing it, and real brands never run giveaways by asking you to send funds first",
    "title": "YouTube Crypto Giveaway Doubling Scam: How It Works | AutoCat",
    "desc": "A livestream promising to double the crypto you send is a replay scam using a copied logo, countdown and QR code. No legitimate giveaway asks you to send funds first.",
    "keywords": "youtube crypto giveaway scam, elon musk bitcoin giveaway, send 1 btc get 2 back, fake crypto livestream, doubling crypto scam, btc doubling scam",
    "lede": "The giveaway scam is one of the oldest and most reliable in crypto. A stream or video shows a known face — a celebrity, an exchange executive, a live event — with a ticker, a countdown and a QR code, saying that any crypto sent to the address within the next hour will be returned double. The video is old footage or an AI-generated likeness, the stream is on a channel the attacker created, and the address belongs to them.",
    "short": [
      {
        "b": "The 'live' stream is not live.",
        "t": "Old interviews or AI-generated video of a famous person are looped on a newly made channel; the countdown and incoming 'payments' are fake screen graphics."
      },
      {
        "b": "Sending first is the whole scam.",
        "t": "There is no return transfer. If you send crypto to the QR code, it leaves your wallet immediately and nobody sends anything back; first-time 'lower amount' or 'gas fee' variants are the same theft."
      },
      {
        "b": "Verified brands never ask you to send.",
        "t": "Giveaways from real exchanges or personalities may ask for a follow or an entry, but they never require you to send crypto to an address to receive more."
      }
    ],
    "blocks": [
      {
        "h": "How the fake livestream is built",
        "p": [
          "An attacker copies a real event or creates a channel that looks like a celebrity's or an exchange's, and runs a looped video with logos, a countdown timer and a list of 'recent participants' scrolling past. A QR code on screen leads to a wallet address or a lookalike site asking you to connect and 'verify'. The chat is filled with bot accounts claiming they received their doubled amount; the comments are turned off or moderated.",
          "Some versions appear as paid ads at the top of search or video feeds, or in YouTube's live chat under a popular stream. The giveaway is also repeated as an X post, a Telegram message or an airdrop page. In every form the direction of money is one way: from you to the attacker."
        ],
        "table": {
          "head": [
            "What the giveaway shows",
            "Reality",
            "What to do"
          ],
          "rows": [
            [
              "'Send 1 BTC, get 2 BTC back'",
              "No refund will ever come",
              "Do not send; report the channel"
            ],
            [
              "Countdown timer and ticking total",
              "Scripted graphics",
              "Ignore the urgency"
            ],
            [
              "Chat full of 'I received mine!'",
              "Bot accounts",
              "Report as spam"
            ],
            [
              "QR code for a wallet address",
              "Attacker's wallet",
              "Never scan or send"
            ],
            [
              "Lookalike site asks to connect/verify",
              "Drainer page",
              "Close; do not connect a wallet"
            ]
          ]
        }
      },
      {
        "h": "Why people still fall for it",
        "p": [
          "The production values are high: a familiar face, a real event background, a professional-looking page and a clock counting down. The 'send a small amount first to test' trick is replaced by 'send any amount and watch it double' — and when nothing returns, the victim is told the amount was too small or the window closed and is encouraged to send more. The stream and channel often disappear within hours.",
          "A real giveaway's mechanics are always one-directional toward you: an official account announces the winners and asks for an address, or a platform distributes tokens to holders. It never asks you to send crypto to get more; a 'doubling' promise is mathematically a record of a scam."
        ],
        "code": {
          "lines": [
            "# real giveaway vs scam:",
            "#   REAL: official account -> you follow/enter -> they send to you",
            "#   SCAM: you send to an address -> promise to send back double",
            "",
            "# warning signs:",
            "#   - channel created recently or name with extra characters",
            "#   - 'live' video that is clearly old footage or AI",
            "#   - comments off or full of identical 'got mine' posts",
            "#   - a QR code or address on screen",
            "#   - asks for a 'verification' wallet connection",
            "",
            "# if you already sent: report to the platform and police;",
            "#   the on-chain transfer is final"
          ]
        }
      },
      {
        "h": "What to do if you or someone you know sent funds",
        "p": [
          "The transfer is final on-chain. Gather the transaction hash, the receiving address and the channel or site URL, then report the video to YouTube and the address to the exchange or wallet you sent from. If a wallet connection or a signature was given rather than a transfer, revoke the approval through a known revoke tool and move any remaining funds to a new wallet.",
          "For the future, check the channel's verification and history before believing a giveaway, and remember that a real promotion never asks you to send crypto first. If someone in your family is watching such a stream, showing them the one-way nature of the transfer is more convincing than arguing about whether the celebrity is really there."
        ],
        "ul": [
          "<b>One direction only.</b> No legitimate giveaway asks you to send crypto first.",
          "<b>Check the channel.</b> Newly created channels and looped video give it away.",
          "<b>Report the stream.</b> YouTube and the exchange or wallet can act on the address.",
          "<b>After a connection: revoke.</b> If a signature was given, revoke and move remaining funds."
        ],
        "warn": "If you sent crypto to a giveaway address, do not pay any 'recovery fee' or 'unlock fee' when someone contacts you promising to get it back. That is a second scam aimed at the same person."
      }
    ],
    "faq": [
      {
        "q": "Is the Elon Musk Bitcoin giveaway real?",
        "a": "No. The livestreams showing a celebrity promising to double crypto sent to an address are fakes using old footage or AI-generated likeness. Sending crypto to the QR code sends it to the scammer with no return."
      },
      {
        "q": "Will I get my crypto back if I send to a giveaway?",
        "a": "No. The transfer is final and the address is controlled by the scammer. There is no doubling and no refund; report the channel and the address to the platform and the sending exchange."
      },
      {
        "q": "How can I tell a real crypto giveaway from a scam?",
        "a": "A real giveaway is announced by the project's official account and never asks you to send crypto first. A promise to send back double, a countdown, on-screen QR codes and a chat full of identical successes are scam signs."
      },
      {
        "q": "What if the giveaway page asked me to connect my wallet instead of sending?",
        "a": "That is a drainer site. If you connected but did not sign, disconnect the session. If you signed a transaction or permit, revoke the approval with a known revoke tool and move remaining funds to a new wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-google-search-ad-fake-wallet-site.html",
        "t": "Search-ad fake wallet site",
        "d": "Another route from a promising page to a drainer."
      },
      {
        "h": "/qa/crypto-scam-telegram-airdrop-connect-wallet-sign.html",
        "t": "Telegram airdrop wallet connection scam",
        "d": "The airdrop page version of the same wallet-drainer trick."
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Fake airdrop NFT burn scam",
        "d": "Airdrop sites that ask for a signature or burn to 'claim'."
      }
    ]
  },
  {
    "slug": "crypto-scam-whatsapp-telegram-vip-signal-group",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Signal Groups",
    "question": "Is a WhatsApp or Telegram 'VIP signal group' with a paid trading group a scam?",
    "shortQ": "Most paid 'VIP signal' groups are pump-and-dump or subscription traps: admins buy before posting a call, members' buying pushes the price up and admins sell into it while posting fake profit screenshots — some also sell access tiers or steer you to a fake exchange; treat guaranteed-win claims and screenshots as advertising and never give a group control of funds or API keys.",
    "title": "WhatsApp / Telegram VIP Signal Group: Scam or Legit? | AutoCat",
    "desc": "Paid VIP signal groups often front-run members with pump-and-dump calls backed by fake profit screenshots. Never give a group control of funds, API keys or a 'managed' account.",
    "keywords": "telegram vip signal group scam, whatsapp crypto signals scam, paid crypto signal group, pump and dump telegram, crypto trading signals group legit, vip signal scam",
    "lede": "The pitch arrives as an invitation to a private group: an 'analyst' with a track record shares profitable trades, a few members post screenshots of gains, and after a free trial you are offered a paid VIP tier. In the pump-and-dump version the admins accumulate a small low-cap token first, announce it to thousands of followers, let the group's buying push the price up and sell into it. The screenshots are old or staged, and the losers are the last buyers.",
    "short": [
      {
        "b": "The admins trade against the group.",
        "t": "If the group can move a thin market, the people who call the trade buy before and sell during the buying — your entry is their exit. The calls are timed for the admins' profit."
      },
      {
        "b": "Screenshots are not a track record.",
        "t": "Profit posts are easy to fake or cherry-pick. A real performance history needs verifiable exchange or on-chain records, and most groups charge upfront subscription fees so their income does not depend on being right."
      },
      {
        "b": "Never hand over control.",
        "t": "A group asking for your API keys, a 'managed account', a deposit into their platform, or remote access is taking your funds. Signals only say what to trade — they never need your credentials."
      }
    ],
    "blocks": [
      {
        "h": "How a pump group is organised",
        "p": [
          "The group is filled with bots and shill accounts that post enthusiastic messages and fake transaction screenshots. The admin publishes a 'target' and a countdown; members buy the token on a DEX or a minor exchange where the order book is thin, which drives the price sharply. The admin's wallets sell into the rise; after a few minutes the price collapses and the group goes quiet or blames 'market conditions'. Sometimes the same team runs several groups and a paid 'premium' tier for earlier calls, which only means you buy slightly before the others.",
          "Another version uses the group to steer you to an affiliate exchange link or a 'trading bot' or 'copy trading' platform where the admin earns a share of your losses or a deposit fee. A third collects an upfront membership fee for signals that are simply random."
        ],
        "table": {
          "head": [
            "What the group does",
            "What it is really doing",
            "Red flag"
          ],
          "rows": [
            [
              "Calls a low-cap coin with a countdown",
              "Pump and dump; admins already bought",
              "Buy urgent, sell after the pump"
            ],
            [
              "Shows member profit screenshots",
              "Faked or cherry-picked",
              "No verifiable account history"
            ],
            [
              "Sells a VIP tier for early calls",
              "Subscription business",
              "Upfront fee for 'guaranteed' trades"
            ],
            [
              "Offers 'managed account' or API keys",
              "Account takeover",
              "Never share keys or seed"
            ],
            [
              "Steers to a sign-up link",
              "Affiliate revenue, maybe fake venue",
              "Check the exchange's real domain"
            ],
            [
              "Free trial then pressure to deposit",
              "Funnel to a fake platform",
              "Deposit only on a regulated exchange you choose"
            ]
          ]
        }
      },
      {
        "h": "Checking a group before trusting it",
        "p": [
          "Look at who runs it: an anonymous admin with no accountability, a group created recently, a flood of identical messages and a promise of guaranteed returns are enough to stay out. Verify any claimed track record with a public exchange API or on-chain history, not with screenshots. Real trading involves losses and drawdowns; a group that only ever shows winners is selling a story.",
          "If you want to follow a public trader, use the official copy-trading feature of a regulated exchange with small amounts you can afford to lose, understand the fees and the lead trader's risk, and never hand over your password, API keys or seed phrase. A signal group has no legitimate need for any of them."
        ],
        "code": {
          "lines": [
            "# signal group red flags:",
            "#   - 'guaranteed profit', 'risk-free', '100% win rate'",
            "#   - urgent calls on a low-liquidity coin with a countdown",
            "#   - profit screenshots, never a verifiable track record",
            "#   - admin asks for API keys, seed phrase, or 'managed account'",
            "#   - pushes a specific sign-up link or a new exchange/app",
            "#   - membership fee demanded before any result",
            "",
            "# safe alternatives:",
            "#   - regulated exchange's copy-trading with small capital",
            "#   - your own research; only risk what you can lose",
            "#   - never share credentials, keys or seed with anyone"
          ]
        }
      },
      {
        "h": "If you already paid or followed the calls",
        "p": [
          "If you paid a membership fee by card or bank transfer and the service is a scam, contact the bank or card issuer quickly about a chargeback. If the group directed you to deposit into a platform, attempt a withdrawal immediately; if withdrawals are blocked, stop paying any 'tax' or 'fee' and report to the police and financial regulator. If you shared API keys, delete them in the exchange at once and check for unauthorized trades or withdrawals.",
          "If you bought a coin on the group's call and are holding a collapsing position, do not send more money to the group's 'recovery' or 'average down' scheme; that is a common second-stage pitch. On a DEX, check whether the token can be sold before adding any more."
        ],
        "ul": [
          "<b>No guaranteed returns.</b> Every profitable-sounding claim should be treated as advertising.",
          "<b>Never share credentials.</b> API keys, seed phrases and managed accounts are not needed for signals.",
          "<b>Check the venue.</b> Use exchanges you know, not sign-up links from a group.",
          "<b>Act fast if paid.</b> Bank or card chargeback for fees; delete API keys; stop paying 'fees'."
        ],
        "warn": "A signal group that asks for your exchange password, API key or a deposit into its own platform is not providing signals — it is taking over your account. Signals never need any of those."
      }
    ],
    "faq": [
      {
        "q": "Are Telegram or WhatsApp VIP crypto signal groups legit?",
        "a": "Most paid signal groups are pump-and-dump or subscription schemes. Admins may buy before calling a low-cap coin and sell into members' buying, while profit posts are faked. Verifiable track records are rare."
      },
      {
        "q": "What is a pump-and-dump signal group?",
        "a": "A group that coordinates buying a thinly traded token to push the price up while insiders sell. Members who buy after the call are usually the ones left holding the collapse."
      },
      {
        "q": "Should I give my API key to a signal or copy-trading group?",
        "a": "No. API key permission can trade or withdraw your funds. Signals only tell you what to trade; never share API keys, passwords or seed phrases with any group or person."
      },
      {
        "q": "I paid a VIP group membership fee — can I get it back?",
        "a": "If you paid by card or bank transfer, contact the bank or card issuer quickly about a chargeback. If funds went by crypto or to the group's platform, recovery is unlikely; report the group and stop sending more."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-copy-trading-guru-promise.html",
        "t": "Copy trading guru promises",
        "d": "How 'follow my trades' pitches steer victims into losses or fake platforms."
      },
      {
        "h": "/qa/crypto-scam-telegram-airdrop-connect-wallet-sign.html",
        "t": "Telegram airdrop wallet scam",
        "d": "Another Telegram pattern: a 'claim' page that drains a wallet."
      },
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "API key trading permissions",
        "d": "Why any key you share can trade or withdraw on the account."
      }
    ]
  },
  {
    "slug": "crypto-scam-task-like-subscribe-deposit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Task Fraud",
    "question": "Is a job paying me to like videos or complete tasks and then asking for a crypto deposit a scam?",
    "shortQ": "Yes — this is a task scam (also called click-farming): the platform pays small commissions for likes, reviews or 'order boosting' to build trust, then moves you to a 'higher tier' that requires you to deposit crypto to unlock more tasks and commission; the deposit and the supposed profit are numbers on a fake dashboard, and withdrawal is blocked by a new fee",
    "title": "Task Job Scam: Like, Subscribe, Deposit Crypto | AutoCat",
    "desc": "A task scam pays small commissions for likes or reviews, then requires crypto deposits to unlock bigger tasks. The dashboard is fake and withdrawals are blocked by fees.",
    "keywords": "task scam crypto, like and subscribe job scam, telegram task scam, click farming crypto scam, deposit to unlock tasks scam, fake commission platform crypto",
    "lede": "It starts like a flexible online job: like some videos, post reviews or 'boost order volume' for a merchant, and earn a small commission per task paid into an app. The first payments really arrive — that is the hook. Then the platform offers a premium tier where you stake your own crypto to receive larger orders, and the 'balance' on the dashboard grows rapidly until you try to withdraw and a fee or a 'combination task' blocks it.",
    "short": [
      {
        "b": "Small real payouts build trust.",
        "t": "The first few commissions are paid from the victim's own later deposits; they convince you the platform is legitimate and that a larger stake is safe."
      },
      {
        "b": "The 'deposit to unlock tasks' is the trap.",
        "t": "A higher tier asks you to top up your account to 'match an order' or 'unlock a premium set'; once the money is in, the dashboard shows profit that exists only on the scammer's server."
      },
      {
        "b": "Withdrawal needs one more payment.",
        "t": "When you try to withdraw, a 'tax', 'validation fee' or a required 'combination order' appears; paying it only raises the next demand, and the platform disappears."
      }
    ],
    "blocks": [
      {
        "h": "How the task scam recruits and escalates",
        "p": [
          "Recruits are contacted through WhatsApp, Telegram, dating apps or a message offering easy part-time income. The work is trivial — tap like on a video, rate a hotel, 'process an order' by sending money — and the first commissions of a few dollars are real. The platform shows a growing balance and a group chat of 'employees' celebrating their payouts. Then comes the upgrade: deposit crypto to become a 'certified member' or to cover a large order that pays a much higher commission.",
          "The deposit goes to the scammer's wallet. The dashboard shows the order 'completed' and the balance rising, but withdrawal is blocked by a requirement to pay a tax or complete another deposit. The people in the group chat are scammers. When the victim stops paying, the app or site closes and the contacts vanish."
        ],
        "table": {
          "head": [
            "Stage",
            "What you see",
            "Reality"
          ],
          "rows": [
            [
              "Recruit",
              "Easy part-time job, small tasks",
              "Mass-messaged bait"
            ],
            [
              "First tasks",
              "Small commission paid out",
              "Trust building, paid from future victims"
            ],
            [
              "Upgrade",
              "Deposit crypto to unlock higher tiers",
              "The scam begins; funds go to scammer"
            ],
            [
              "Big balance",
              "Dashboard shows large profit",
              "Fake numbers on their server"
            ],
            [
              "Withdrawal",
              "Pay tax/fee or 'complete another order'",
              "Never pays; each payment raises the next demand"
            ],
            [
              "After you stop",
              "App/site disappears, contacts vanish",
              "No recovery; report with records"
            ]
          ]
        }
      },
      {
        "h": "Recognising it before you deposit",
        "p": [
          "Real employers pay you; they do not ask you to pay them. Any job that requires you to deposit your own money to 'receive orders', 'activate an account', 'match a merchant's payment' or 'upgrade your level' is a scam. Trivial tasks that pay well above the market, a platform that is not a registered company, and a chat group where everyone is earning are additional signs.",
          "If a 'merchant order' asks you to send money to a bank account or crypto wallet and promises a commission back, you are being used as a money mule or simply robbed. Ask yourself where the company's revenue comes from: liking videos does not generate the money to pay you, so the payments must come from new recruits."
        ],
        "code": {
          "lines": [
            "# task scam warning signs:",
            "#   - 'earn daily by liking videos / rating products'",
            "#   - first small commissions really paid",
            "#   - 'upgrade to VIP' or 'deposit to unlock big orders'",
            "#   - send money to a merchant account / crypto wallet",
            "#   - dashboard shows huge balance; withdrawal needs a fee",
            "#   - group chat full of 'employees' celebrating payouts",
            "",
            "# rule: a real job pays YOU; it never asks you to pay",
            "#   or deposit to get work or to withdraw earnings"
          ]
        }
      },
      {
        "h": "What to do if you are already in it",
        "p": [
          "Stop paying. Do not send the 'tax', 'validation' or 'combination' payment — it is the scam continuing, and there is no balance to release. Save the chat, the app or site address, the wallet addresses and transaction hashes of what you sent, and the bank details if you transferred fiat. Report to the police and your bank immediately; a recent bank or card payment may be reversible, while crypto transfers are generally not.",
          "If the platform asked for your exchange account, personal documents or a bank account to receive 'merchant' money, do not use your accounts for it: receiving and forwarding third-party funds makes you a money mule and can freeze your bank account. Contact the exchange or bank's fraud team if your details were already used."
        ],
        "ul": [
          "<b>Real jobs pay you.</b> A job that needs a deposit to give you work is a scam.",
          "<b>Stop at the first deposit request.</b> Nothing is released by paying another fee.",
          "<b>Keep all records.</b> Chat, URL, wallet addresses and tx hashes for the police and bank.",
          "<b>Don't lend your accounts.</b> Receiving 'merchant' money makes you a money mule."
        ],
        "warn": "If you paid a 'fee to withdraw', do not pay the next one. The platform is designed so that each payment creates a new condition; only the stop and a report to the bank and police can limit the loss."
      }
    ],
    "faq": [
      {
        "q": "Is a job that pays for liking videos and asks for a deposit a scam?",
        "a": "Yes. It is a task scam: small early commissions build trust, then a 'premium tier' requires crypto deposits to unlock larger orders. The dashboard is fake and withdrawals are blocked by invented fees."
      },
      {
        "q": "I received a small commission — does that mean the platform is real?",
        "a": "No. Small real payouts are the hook, funded from later victims' deposits. The platform turns into a scam when it asks you to deposit your own money."
      },
      {
        "q": "Should I pay the fee to withdraw my task earnings?",
        "a": "No. The fee is the scam continuing; there is no real balance to release. Stop paying, keep records, and report to the police and your bank."
      },
      {
        "q": "What if they ask me to receive money in my bank account for orders?",
        "a": "That makes you a money mule. Do not let third-party funds pass through your account; report the request and contact your bank's fraud team if money has already arrived."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-job-offer-scam-receive-transfer-crypto.html",
        "t": "Job offer receive-and-transfer scam",
        "d": "The money-mule version of a fake job that asks you to move funds."
      },
      {
        "h": "/qa/crypto-fake-staking-platform-withdrawal-fee.html",
        "t": "Fake staking platform withdrawal fee",
        "d": "The same pay-to-withdraw trap behind a fake investment platform."
      },
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Recovery agent scam",
        "d": "Why anyone promising to recover task-scam funds for a fee is a second scam."
      }
    ]
  },
  {
    "slug": "crypto-scam-cloud-mining-daily-returns",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Cloud Mining",
    "question": "Is a cloud mining contract that promises daily returns a scam?",
    "shortQ": "Most offers advertising guaranteed daily cloud-mining income are scams or loss-making schemes: real mining revenue varies with hash price, difficulty and electricity costs, so no honest provider guarantees a daily percentage — fake platforms show dashboard 'mining income', let a small withdrawal work, then block larger withdrawals behind a deposit, tax or 'contract upgrade'",
    "title": "Cloud Mining Daily Returns: Scam Signs and Reality | AutoCat",
    "desc": "Guaranteed daily cloud-mining returns ignore hash price, difficulty and fees. Fake platforms pay a small withdrawal, then block larger ones behind taxes, upgrades or new deposits.",
    "keywords": "cloud mining scam, fake cloud mining platform, daily return crypto mining, cloud mining guaranteed profit, hash mining scam, crypto cloud mining withdrawal fee",
    "lede": "Cloud mining is the idea of renting mining power from a provider that runs the machines. It exists, but the honest version is a commodity business with thin and variable margins: revenue depends on the network hash price, mining difficulty, uptime and the provider's electricity bill. The scam version sells a contract with a fixed daily percentage and a dashboard that always shows income, regardless of what any miner could actually earn.",
    "short": [
      {
        "b": "Fixed daily returns are not how mining works.",
        "t": "Mining income swings with network difficulty and coin price; a provider promising a guaranteed daily or monthly percentage is either running a Ponzi or simply keeping your deposit."
      },
      {
        "b": "The dashboard is made up.",
        "t": "Numbers on a fake cloud mining site are written by the operator; nothing is mined, and early withdrawals are paid from new deposits."
      },
      {
        "b": "Withdrawal gets a new hurdle.",
        "t": "When the balance is large, the site demands a 'tax', 'upgrade' or 'activation deposit' before payout — and the payment never unlocks it."
      }
    ],
    "blocks": [
      {
        "h": "Real cloud mining vs the scam version",
        "p": [
          "Legitimate mining companies exist and list on public markets or publish audited machine counts and hosting costs; their contracts disclose fees, minimum commitments and the fact that revenue may not cover the cost. The return is variable and can be zero if the coin price falls below the electricity cost. The scam version shows a polished app, a 'daily return rate' like 1–3% a day, referral bonuses and withdrawal minimums designed to keep money inside.",
          "The tell is arithmetic: a genuine mining operation earns a small fraction of a percent per day on capital at current hash prices. Anything promising several percent a day is not mining anything; it is paying earlier withdrawals from new deposits, and it collapses like any Ponzi when deposits slow."
        ],
        "table": {
          "head": [
            "What the platform claims",
            "Reality check",
            "Verdict"
          ],
          "rows": [
            [
              "Guaranteed 1–3% daily returns",
              "Mining revenue is variable; such rates are impossible sustainably",
              "Scam"
            ],
            [
              "'Hash rate' dashboard with steady income",
              "Numbers generated by the site",
              "Scam"
            ],
            [
              "Small withdrawal works, then a larger one needs a fee",
              "Classic Ponzi withdrawal block",
              "Scam"
            ],
            [
              "Recruit 3 people to earn a bonus",
              "Referral payments from new deposits",
              "Ponzi / pyramid"
            ],
            [
              "Listed company with published reports and fees",
              "Variable revenue, no guarantees",
              "Could be legitimate; high risk"
            ],
            [
              "Contract starts from an app/Telegram link",
              "No verifiable operator",
              "Scam"
            ]
          ]
        }
      },
      {
        "h": "Checking a mining offer before paying",
        "p": [
          "Ask who operates the machines: a company name, jurisdiction, website history, audited financials or public filings. Search the company name plus 'scam' and check the domain's registration date. Read the contract: does it show the electricity and hosting fee, the pool and hash price assumptions, and what happens if the coin price drops? A genuine provider will not guarantee a fixed profit.",
          "If the only route is a link in a Telegram or WhatsApp message, an app with a referral code or a 'limited time' offer, do not pay. Never give the platform your exchange API keys or seed phrase — a mining service never needs them. And remember that mining is a business where the operator controls the machines and the accounting: you are trusting a third party with your capital, so only regulated or transparent operators are even worth considering."
        ],
        "code": {
          "lines": [
            "# cloud mining scam checklist:",
            "#   - guaranteed fixed daily/monthly return? -> scam",
            "#   - returns like 1%+ per day? -> impossible from real mining",
            "#   - dashboard balance grows but no on-chain proof? -> fake",
            "#   - withdraw needs 'tax', 'upgrade' or another deposit? -> scam",
            "#   - referral bonus paid from new deposits? -> ponzi",
            "#   - operator not a registered, findable company? -> scam",
            "",
            "# due diligence if seriously considering:",
            "#   - company registration, audited reports, machine counts",
            "#   - contract showing fees, hash price assumptions, losses",
            "#   - domain age and independent reviews"
          ]
        }
      },
      {
        "h": "If you are already in a cloud mining platform",
        "p": [
          "Try a small withdrawal first; if it works, do not invest more — try to withdraw the rest in small amounts rather than one large sum that triggers a review. If a fee, tax or 'upgrade' is demanded before a larger withdrawal, do not pay it. Save screenshots of the dashboard, contract, chat, wallet addresses and transaction hashes, and report to the police and the bank or card issuer that funded the deposit.",
          "Do not respond to 'recovery' offers, and be wary of the same team inviting you to a 'new, better version' of the platform. The only reliable protection is before the deposit: a return that beats the market risk with a guarantee is a promise nobody can keep."
        ],
        "ul": [
          "<b>No fixed daily returns.</b> Real mining income varies with difficulty and price.",
          "<b>Dashboard is not a wallet.</b> Check balances on-chain and try a small withdrawal early.",
          "<b>Never pay to withdraw.</b> A fee or upgrade demand is the scam's next stage.",
          "<b>Act fast on deposits.</b> Bank or card payments may be reversible; crypto transfers are not."
        ],
        "warn": "A 'cloud mining' contract sold through a Telegram group or a referral app with a guaranteed daily percentage is a Ponzi, not a mining business. Any profit numbers it shows exist only on its own servers."
      }
    ],
    "faq": [
      {
        "q": "Is cloud mining always a scam?",
        "a": "No, but the vast majority of retail offers with a guaranteed daily percentage are. Genuine providers disclose fees and variable revenue and do not promise fixed returns; mining profits can be zero when the coin price falls below costs."
      },
      {
        "q": "Why is a guaranteed daily return impossible from mining?",
        "a": "Mining income depends on network difficulty, hash price, uptime and electricity cost, all of which change. A provider promising a fixed daily percentage is not reflecting real mining and is usually paying older withdrawals with new deposits."
      },
      {
        "q": "The cloud mining site says I must pay tax before withdrawing — should I?",
        "a": "No. That is the next stage of the scam. There is no real balance to release, and every payment is followed by a new demand. Stop paying and report with your records."
      },
      {
        "q": "How can I check a cloud mining company is real?",
        "a": "Look for a registered company, audited reports, published machine counts and contracts that disclose fees and variable returns. If the only source is a chat group, app link or referral code, treat it as a scam."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-staking-platform-withdrawal-fee.html",
        "t": "Fake staking platform withdrawal fee",
        "d": "The same pay-to-withdraw pattern behind a fake staking site."
      },
      {
        "h": "/qa/crypto-scam-arbitrage-bot-guaranteed-profit.html",
        "t": "Arbitrage bot guaranteed profit",
        "d": "Another product sold with impossible fixed returns."
      },
      {
        "h": "/qa/crypto-scam-ponzi-mlm-matrix.html",
        "t": "Crypto Ponzi and MLM matrix",
        "d": "How referral-based schemes pay old deposits from new ones."
      }
    ]
  },
  {
    "slug": "crypto-scam-arbitrage-bot-guaranteed-profit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Trading Bots",
    "question": "Is an automated crypto arbitrage or AI trading bot that guarantees profit real?",
    "shortQ": "No honest bot can guarantee profit: real arbitrage is competed away in milliseconds by professionals and eaten by fees and spreads, and real trading bots lose in moving markets — 'guaranteed' bots funnel you to a fake platform where the dashboard grows until a withdrawal fee blocks it; never give a bot withdrawal API keys or funds to manage.",
    "title": "Arbitrage / AI Trading Bot Guaranteed Profit: Scam? | AutoCat",
    "desc": "No honest bot guarantees profit: real arbitrage is competed away in milliseconds and eaten by fees, and bots lose in moving markets. 'Guaranteed' bot pitches funnel to fake platforms.",
    "keywords": "crypto arbitrage bot scam, ai trading bot guaranteed profit, crypto trading bot scam, automated arbitrage crypto real, bot platform withdrawal fee, free trading bot telegram",
    "lede": "The promise is a machine that prints money while you sleep: a 'AI', 'arbitrage' or 'market-making' bot that returns a fixed percentage daily and is 'tested' by an influencer or a YouTube video. Real trading bots exist, but they are tools that place orders from rules you write; they do not guarantee profit and they are not a reason to give your money to someone else's platform.",
    "short": [
      {
        "b": "Arbitrage does not stay open to retail.",
        "t": "Price gaps between exchanges close in milliseconds and are captured by firms with low-latency systems and zero-fee tiers; a retail bot chasing them usually pays more in fees, spread and withdrawal costs than the gap."
      },
      {
        "b": "Bots have no edge against the market.",
        "t": "Any strategy can lose — trend-following, grid trading, market-making and AI models all draw down. A fixed daily return is a number made up for the sales page."
      },
      {
        "b": "The pitch is for your keys or deposit.",
        "t": "A 'bot' that wants your exchange API key with trading/withdrawal rights, or a deposit to their platform, or a download of a script from a link, is a route to losing the account or the funds."
      }
    ],
    "blocks": [
      {
        "h": "The two forms of bot scam",
        "p": [
          "The first is the platform scam: you sign up, deposit USDT, the bot 'trades' and the dashboard shows steady profits; a small withdrawal works; then a 'tax', 'profit share' or 'upgrade' blocks the rest. No trading happened — the dashboard is a spreadsheet controlled by the scammers. The second is the credential/software scam: a 'free bot' script or Telegram bot asks for your API key and secret, or for you to paste a code; with trading permission it can destroy your account through bad trades or withdraw if the venue allows, and with a withdrawal-enabled key it simply empties it.",
          "A third form is a sold tool that works as advertised as a tool but not as a money machine: grid bots and DCA bots can execute a strategy, but the direction of the market decides the result. Selling access is the business; the profit promise is marketing."
        ],
        "table": {
          "head": [
            "The offer",
            "What happens",
            "Red flag"
          ],
          "rows": [
            [
              "'AI bot earns 2% daily guaranteed'",
              "Fake dashboard, blocked withdrawals",
              "Guaranteed returns"
            ],
            [
              "'Free bot, just paste your API key'",
              "Account traded away or drained",
              "Asks for API key/secret"
            ],
            [
              "'Download this script and run it'",
              "Malware can steal keys and seed phrases",
              "Unverified code from a link"
            ],
            [
              "Grid bot on a real exchange",
              "Tool works; profit depends on market",
              "Legit tool, not a guarantee"
            ],
            [
              "Telegram bot with a referral code",
              "Funnel to fake platform",
              "Deposit only to their platform"
            ],
            [
              "Influencer showing withdrawals",
              "Paid promotion or own fake site",
              "Screenshots without proof"
            ]
          ]
        }
      },
      {
        "h": "Testing the claim with arithmetic",
        "p": [
          "A bot offering 1% a day doubles money in about 70 days; 2% a day multiplies by 1,000 in a year. If that were real, the operator could borrow at any rate and would not need your deposit. The only reason to sell it is that the returns come from new deposits or the fee is the product. Real arbitrage returns are a tiny fraction of a percent per trade and are only possible with fast infrastructure and deep liquidity.",
          "A legitimate trading tool runs on your own exchange account with an API key that has only trading permission, no withdrawal, and an IP whitelist. It executes rules you can read; it does not promise profit. If someone manages funds for you, that is a regulated activity in most countries and unlicensed operators offering it are a red flag."
        ],
        "code": {
          "lines": [
            "# bot/pitch arithmetic check:",
            "#   1% per day for 70 days  -> x2.0   (~37x a year)",
            "#   2% per day for 365 days -> x1,370",
            "#   real arbitrage edge: a few basis points per trade,",
            "#     consumed by fees, spread, slippage, withdrawal costs",
            "",
            "# if you use a legitimate trading bot:",
            "#   - API key: trading only, NO withdrawal permission",
            "#   - IP whitelist bound to your server/IP",
            "#   - you control the rules and can stop it anytime",
            "#   - you know it can lose money",
            "",
            "# never paste an API key into a Telegram bot or unknown site"
          ]
        }
      },
      {
        "h": "If you already gave keys or deposited",
        "p": [
          "If you gave an exchange API key, delete it in API Management immediately and check recent orders, transfers and withdrawals; if the key had withdrawal permission, contact the exchange fraud team and review the address whitelist. If you deposited into the bot platform, attempt a withdrawal at once; if it demands a fee or tax, do not pay it — record everything and report to the police and your bank.",
          "If you downloaded and ran a script, the computer may have malware: disconnect it from the network, move wallet funds to new wallets from a clean device, change passwords, and reinstall the operating system. The pattern across all three cases is the same: a promise of guaranteed profit purchases either your credentials or your trust."
        ],
        "ul": [
          "<b>Guarantees are the tell.</b> No honest bot can promise a fixed return.",
          "<b>Never share withdrawal keys.</b> A trading API key with no withdrawal and an IP whitelist is the only acceptable credential.",
          "<b>Don't run unknown scripts.</b> A 'free bot' download can be an infostealer.",
          "<b>No pay-to-withdraw.</b> A fee or tax before payout is the scam continuing."
        ],
        "warn": "A Telegram bot asking for your API key or secret is never a trading tool you should use. Anyone with a withdrawal-enabled key can empty the account, and trading keys can still be used to place losing trades against you."
      }
    ],
    "faq": [
      {
        "q": "Can a crypto arbitrage bot really make guaranteed profit?",
        "a": "No. Genuine arbitrage opportunities close in milliseconds and are captured by professional firms, with profits eaten by fees and spreads. A guaranteed daily return from a bot is a scam or a Ponzi scheme."
      },
      {
        "q": "Is there any legitimate crypto trading bot?",
        "a": "Yes, tools such as grid or DCA bots on regulated exchanges execute strategies you configure. They are tools that can lose money, not guaranteed income, and they should run with an API key that cannot withdraw."
      },
      {
        "q": "A bot asked for my exchange API key — is that safe?",
        "a": "Only if the key has trading permission and no withdrawal, with an IP whitelist, and the bot is software you run yourself. Never paste API keys into a Telegram bot or unknown website."
      },
      {
        "q": "The bot platform says I must pay a fee to withdraw — what now?",
        "a": "That is a scam stage; do not pay. Stop sending money, keep the records, and report to the police and your bank. If you gave API keys, delete them in the exchange immediately."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-cloud-mining-daily-returns.html",
        "t": "Cloud mining daily returns",
        "d": "Another guaranteed-return product that ignores real market risks."
      },
      {
        "h": "/qa/crypto-scam-mev-bot-frontrun-code.html",
        "t": "MEV / front-run bot code scam",
        "d": "The 'download this bot script' version that steals wallet funds."
      },
      {
        "h": "/qa/crypto-sec-leaked-api-key-response.html",
        "t": "Leaked API key: what to do first",
        "d": "Revoking keys after giving them to a bot platform."
      }
    ]
  },
  {
    "slug": "crypto-scam-copy-trading-guru-promise",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Copy Trading",
    "question": "A 'copy trading guru' promises to trade for me with a high win rate — is it a scam?",
    "shortQ": "Treat guaranteed copy-trading claims as a scam or at best an advertisement: win screenshots are cherry-picked, the 'guru' may lead you to a fake platform, and copy trading on a real exchange means you take every loss they take while they earn fees or rebates regardless — nobody legitimate asks for your password, seed or a deposit to their own site.",
    "title": "Copy Trading Guru Promises High Win Rate: Scam Signs | AutoCat",
    "desc": "Copy-trading 'gurus' show cherry-picked wins and funnel you to fake platforms or take a cut of your losses. Real copy trading is a risky exchange feature, not a guarantee.",
    "keywords": "copy trading scam, crypto copy trading guru, copy trading guaranteed profit, fake copy trading platform, copy trading win rate, telegram copy trader scam",
    "lede": "Copy trading lets you automatically mirror another trader's orders on an exchange. It is a real feature, and a risky one: you take every position they take, with their leverage and their losses. The scam starts when someone turns that feature into a promise — a 'guru' with a 90% win rate, a screenshot of a huge P&L, an invite to a private platform where they will 'trade your account' for a share of profits.",
    "short": [
      {
        "b": "Win-rate screenshots are marketing.",
        "t": "A screenshot shows one winning day or a demo account. A real track record is a long, public, verifiable history that includes drawdowns; a guru who shows only wins is cherry-picking or faking."
      },
      {
        "b": "Copy trading passes the losses to you.",
        "t": "When you copy a trader on a real exchange, their losing trades become your losing trades; many lead traders earn from follower volume, not from your profit, so their incentive is more trading."
      },
      {
        "b": "The 'managed account' version is fraud.",
        "t": "Someone who asks for your exchange login, seed phrase or a deposit to their own platform to trade for you is either taking over the account or running a fake dashboard; giving them funds is not copy trading."
      }
    ],
    "blocks": [
      {
        "h": "How the lure works",
        "p": [
          "A social media profile or Telegram channel shows a lifestyle, luxury cars and 'proof' of withdrawals. Followers are invited to a free group, then to a 'VIP' copy-trading program on the guru's platform. The platform shows profits coming in, a small withdrawal succeeds, and then a fee, tax or 'margin call' blocks the rest. In another version the guru uses a real exchange's copy-trading feature but with a small personal account and high leverage; followers who copy with real money can lose everything in one drawdown while the leader's followers' volume has already earned them rebates.",
          "Sometimes the 'guru' is paid by a fake platform to funnel victims through a referral link. The platform is not a licensed exchange; the deposits are sent to a wallet controlled by the operators. The instant the victim's balance is large, the withdrawal process starts failing."
        ],
        "table": {
          "head": [
            "What the guru says",
            "Reality",
            "What to do"
          ],
          "rows": [
            [
              "'90% win rate, verified screenshots'",
              "Cherry-picked or demo account",
              "Ask for a long, public, verifiable history"
            ],
            [
              "'Deposit on my platform, I trade for you'",
              "Fake exchange or managed-account fraud",
              "Use only a regulated exchange you choose"
            ],
            [
              "'Copy me and earn while you sleep'",
              "You take their losses and leverage",
              "Only copy what you can afford to lose; read their full history"
            ],
            [
              "'Guaranteed monthly return'",
              "Impossible",
              "Walk away"
            ],
            [
              "'Give me your API key or login'",
              "Account takeover",
              "Never share credentials or seed"
            ]
          ]
        }
      },
      {
        "h": "Using real copy trading safely, if at all",
        "p": [
          "On a regulated exchange, copy trading means choosing a lead trader and setting an amount and a maximum risk; the exchange executes the copy. Look at the lead trader's full history, maximum drawdown, average leverage and how long the account has existed. Check the fee structure — lead traders may receive a share of your profits or trading commissions, which can encourage frequent trading. Set a stop and only allocate money you can afford to lose completely.",
          "Use the exchange's official copy-trading page, not a link from a Telegram message. If the copy trading is offered off-exchange by a 'manager' collecting deposits, that is outside any regulated framework and is almost always a fake platform. There is no insurance for trading losses, and past performance does not guarantee future results."
        ],
        "code": {
          "lines": [
            "# checking a copy-trading lead trader:",
            "#   - public track record length (months/years), not days",
            "#   - max drawdown, leverage, win rate including losers",
            "#   - fee model: profit share or volume commission?",
            "#   - copy trading only on the exchange's official page",
            "#   - set max allocation you can lose; check stop options",
            "",
            "# hard no:",
            "#   - deposit to a platform outside the exchange",
            "#   - share login, password, 2FA or seed phrase",
            "#   - 'guaranteed' returns or 'managed account' offers"
          ]
        }
      },
      {
        "h": "If you have already deposited with a guru's platform",
        "p": [
          "Try a small withdrawal immediately; if it works, try to withdraw the rest in small pieces. If the platform imposes a 'tax', 'profit share' or 'upgrade' before withdrawal, do not pay — that is the scam continuing. Save the chat, the guru's handles, the platform URL, the deposit addresses and the transaction hashes, and report to the police and your bank or card issuer. If the deposits were made from another exchange, contact that exchange's fraud team at once.",
          "If you gave a login or an API key instead of money, reset the password and 2FA, delete API keys, sign out sessions and check withdrawals. Do not pay anyone who contacts you promising to recover the funds."
        ],
        "ul": [
          "<b>Verify the track record.</b> A real history includes drawdowns and can be checked on the exchange.",
          "<b>Only use the official feature.</b> Copy trading belongs on a regulated exchange's own page.",
          "<b>Never share login or seed.</b> A 'manager' asking for credentials is taking the account.",
          "<b>No pay-to-withdraw.</b> Fees before payout are the scam stage; stop and report."
        ],
        "warn": "A copy-trading 'guru' who asks you to deposit into a platform you have never heard of, or to send funds to a wallet instead of the exchange, is running a fake platform. The dashboard profit is not real money."
      }
    ],
    "faq": [
      {
        "q": "Is copy trading a scam?",
        "a": "Copy trading on a regulated exchange is a real, risky feature where you mirror another trader's positions and losses. Promises of guaranteed returns, managed accounts and off-exchange 'guru' platforms are scams."
      },
      {
        "q": "Can I trust a copy trader's win-rate screenshot?",
        "a": "No. Screenshots can be faked or cherry-picked. Look at the full public history on the exchange, including maximum drawdown and leverage, and remember past performance does not guarantee future results."
      },
      {
        "q": "A manager asked for my exchange login to trade for me — should I give it?",
        "a": "Never. Sharing a login or seed phrase gives someone control of the account and funds. Real copy trading happens through the exchange's official feature without sharing credentials."
      },
      {
        "q": "The copy-trading platform wants a fee before I can withdraw — what now?",
        "a": "Do not pay. It is the scam's withdrawal block. Keep records, report to the police and your bank, and try withdrawing any amount that still works in small pieces."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-whatsapp-telegram-vip-signal-group.html",
        "t": "VIP signal group pump scam",
        "d": "How paid signal groups front-run their members."
      },
      {
        "h": "/qa/crypto-fake-staking-platform-withdrawal-fee.html",
        "t": "Fake staking platform withdrawal fee",
        "d": "The same fee-to-withdraw trap on an investment platform."
      },
      {
        "h": "/qa/crypto-bybit-copy-trading-slippage.html",
        "t": "Bybit copy trading slippage",
        "d": "Why even legitimate copy trading can fill at worse prices."
      }
    ]
  },
  {
    "slug": "crypto-scam-telegram-airdrop-connect-wallet-sign",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Airdrop Draining",
    "question": "Is a Telegram airdrop that asks me to connect my wallet and sign a message a scam?",
    "shortQ": "Almost always: a real airdrop does not ask you to connect a wallet and sign from a Telegram link — the 'claim' page is a drainer that requests a Permit2 or token approval, or your seed phrase, and the tokens leave the moment you sign; real claims are announced on the project's official channels, not a DM, group reply or bot.",
    "title": "Telegram Airdrop Connect Wallet Sign: Drainer Scam | AutoCat",
    "desc": "A Telegram 'airdrop' asking you to connect a wallet and sign is usually a drainer: the signature approves your tokens to an attacker. Real airdrops do not need a signature from a DM link.",
    "keywords": "telegram airdrop scam, airdrop connect wallet drainer, free crypto airdrop telegram, claim airdrop signature scam, telegram token claim wallet drain, airdrop phishing",
    "lede": "Telegram is full of 'airdrop' messages: a token you supposedly qualify for, a bot command, a link to a claim page with a countdown. The page looks like a project site and asks you to connect your wallet and sign a message to 'verify eligibility' or 'claim'. What the signature actually does is give a spender permission over your tokens — and the tokens leave the moment the transaction is sent.",
    "short": [
      {
        "b": "A signature can be an approval.",
        "t": "The drainer asks for a typed-data signature (Permit2, permit) or a transaction that calls an approval function; the 'claim' page then moves your tokens to the attacker."
      },
      {
        "b": "Real airdrops do not come by DM.",
        "t": "Legitimate projects announce claims on their official site and social accounts you can verify; they do not message you on Telegram with a link and a countdown, and they never ask for a seed phrase."
      },
      {
        "b": "If you signed, act in minutes.",
        "t": "Revoke the approval through a known revoke tool, move remaining funds to a new wallet, and disconnect the dApp's WalletConnect or browser session."
      }
    ],
    "blocks": [
      {
        "h": "How the Telegram airdrop drainer works",
        "p": [
          "The message may come from a group, a hacked account, a fake 'official' channel with a slightly different handle, or a bot that replies to you first. It links to a claim page that shows a plausible amount and a 'claim' button. Connecting the wallet loads your balance; the page then asks for a signature 'to verify ownership' or a transaction 'to pay gas'. In the signature, the spender is the attacker and the amount is often unlimited.",
          "Some pages ask directly for the 12- or 24-word seed phrase to 'restore' or 'sync' the wallet — that is a straight theft of the whole wallet. Others use a fake 'airdrop contract' that takes your tokens as a 'claim fee' when you approve a transaction. Even a 'free mint' can carry a setApprovalForAll for your NFTs."
        ],
        "table": {
          "head": [
            "The Telegram message says",
            "What the page really does",
            "Signs of the scam"
          ],
          "rows": [
            [
              "'Your wallet is eligible for a 5,000 USDT airdrop'",
              "Drainer asks for Permit2 / approval signature",
              "DM link, countdown, 'verify eligibility'"
            ],
            [
              "'Connect and sign to prove ownership'",
              "Signature grants token allowance",
              "Typed-data signature for unknown spender"
            ],
            [
              "'Enter your seed phrase to import your wallet'",
              "Steals the whole wallet",
              "Any request for a seed phrase"
            ],
            [
              "'Pay gas to claim'",
              "A transaction sends tokens to attacker",
              "Approval/mint with 'claim fee'"
            ],
            [
              "Official project announcement",
              "Real claim on official site",
              "Announced on verified project channels, no DM"
            ]
          ]
        }
      },
      {
        "h": "Checking whether an airdrop is real",
        "p": [
          "Look up the project's official website and X account from a source you trust — not from the message. A real claim happens on the project's own domain, announced on its verified channels, and usually requires only a signature without granting spending rights or a small claim transaction on the project's official contract. Even then, read the wallet popup: the spender should be the project's known contract, the amount should not be unlimited, and the expiry should be short.",
          "A test is simple: if the page wants a signature and the wallet popup shows a spender you cannot match or an 'unlimited' approval, stop. Real airdrops sometimes appear automatically in your wallet as tokens; do not interact with unsolicited tokens, and never use a link from a Telegram DM or a group reply to claim anything."
        ],
        "code": {
          "lines": [
            "# airdrop claim check:",
            "#   1) find the project's official site/X yourself (not from the DM)",
            "#   2) does the official channel announce this claim?",
            "#   3) wallet popup: is it a SIGNATURE or TRANSACTION?",
            "#   4) spender/contract = the project's known address?",
            "#        - unknown spender, unlimited amount, long expiry -> STOP",
            "#   5) never type the seed phrase anywhere",
            "",
            "# airdrop from a DM, group reply or random bot: ignore/delete",
            "# unsolicited tokens in wallet: do not interact or approve"
          ]
        }
      },
      {
        "h": "If you already connected and signed",
        "p": [
          "Disconnect the dApp in your wallet's connected-sites list, then use a known revoke tool to remove any allowance from the token contracts and Permit2. Because the attacker may already have moved tokens, check the wallet's transaction history. Move any remaining assets to a brand-new wallet with a new seed phrase — the old address should be treated as compromised if a Permit2 approval was signed.",
          "If you entered a seed phrase, the wallet is gone: create a new wallet immediately and move whatever is left. Report the phishing domain to the wallet vendor and the project impersonated, and report the loss to the police with the transaction hashes."
        ],
        "ul": [
          "<b>DM airdrop = scam.</b> Real projects announce on their own verified channels.",
          "<b>Read the wallet popup.</b> An unknown spender or unlimited approval is a drainer.",
          "<b>Never share the seed.</b> No airdrop needs the 12 or 24 words.",
          "<b>After signing: revoke and move.</b> Remove the allowance and create a new wallet."
        ],
        "warn": "A link posted in a Telegram group reply or sent by a 'support bot' is not an official announcement, even if the group has the project's name. Check the project's own site and X account before connecting anything."
      }
    ],
    "faq": [
      {
        "q": "Are Telegram crypto airdrops real?",
        "a": "Some real projects run airdrops, but they announce them on their official website and verified social accounts, not through random DMs or bots. A message with a claim link and a countdown is almost always a drainer."
      },
      {
        "q": "What happens if I sign the airdrop message?",
        "a": "If it is a Permit2 or permit typed-data signature, it grants the attacker permission to move your tokens, often unlimited. The tokens can be transferred out immediately without another confirmation."
      },
      {
        "q": "I already signed the airdrop — what do I do now?",
        "a": "Disconnect the dApp session, revoke approvals with a known revoke tool (token contracts and Permit2), check the wallet's latest transfers, and move remaining funds to a new wallet with a new seed phrase."
      },
      {
        "q": "Can an airdrop ask for my seed phrase?",
        "a": "No. No legitimate airdrop, claim or wallet verification ever needs the seed phrase. Any page asking for the 12 or 24 words is stealing the wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-permit2-signature-phishing.html",
        "t": "Malicious Permit2 signature",
        "d": "The signature type most airdrop drainers use to empty a wallet."
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Fake airdrop NFT burn scam",
        "d": "The NFT version that asks you to burn or approve to claim."
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "setApprovalForAll NFT drainer",
        "d": "How an NFT approval can be used by a drainer later."
      }
    ]
  },
  {
    "slug": "crypto-scam-overpayment-refund-usdt",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Overpayment",
    "question": "Someone sent me more USDT than agreed and asks me to send the difference back — scam?",
    "shortQ": "Yes, this is an overpayment scam: the 'transfer' is fake (a screenshot or spoofed notice) or reversible, or the crypto came from a stolen account and can be frozen — if you refund your own funds to a different address, they are gone; check your own wallet, send nothing, and report the incoming funds if real.",
    "title": "Overpayment USDT Refund Scam: Why Not to Send Back | AutoCat",
    "desc": "An overpayment scam sends a fake or fraud-sourced payment and asks for the difference back to a different address. Your refund is lost while the original payment bounces or is frozen.",
    "keywords": "crypto overpayment scam, someone sent too much usdt, refund difference crypto scam, overpaid usdt send back scam, fake transfer notification crypto, overpayment refund scam",
    "lede": "The overpayment scam works on a basic courtesy: someone says you were paid too much by mistake and asks you to send the excess back. In the fiat world the original payment turns out to be a counterfeit cheque or a reversed card payment; in crypto the 'overpayment' is either not real (a screenshot or a fake notification) or arrives as stolen funds from a hacked account, which the real owner can report and have frozen. Your 'refund' goes to the scammer's address as your own clean money.",
    "short": [
      {
        "b": "The original payment may not exist.",
        "t": "The screenshot, email or text saying 'I sent you X' is not a transfer; check your own wallet or bank, not the sender's image. A pending or fake transaction costs you real funds if you refund."
      },
      {
        "b": "The refund goes to a different wallet.",
        "t": "The overpayer asks you to return the difference to an address that is not the one they paid from — so there is no honest 'return', only a transfer to them of your money."
      },
      {
        "b": "Crypto refunds are final.",
        "t": "Once you send USDT to the refund address it is gone; the original incoming payment, if it was from stolen funds, can later be traced and frozen while your refund remains lost."
      }
    ],
    "blocks": [
      {
        "h": "How the overpayment is staged",
        "p": [
          "In a P2P or freelance-style conversation, a buyer or client 'accidentally' sends more than agreed and politely asks for the difference. The first message may include a screenshot of a successful transfer, a fabricated notification email, or a link to a fake explorer. If any transfer actually arrives, it can be from a compromised wallet or a fraud victim, and the scammer's real profit is the portion you send back from your own funds to a different address.",
          "A fiat version works with a cheque or a payment that can be reversed: the money shows in your account, you send the excess in crypto, and days later the original is reversed or the account is frozen. Another variant sends a tiny amount on the wrong network or with a memo that suggests you received more; the goal is the same refund to their address."
        ],
        "table": {
          "head": [
            "What the overpayer says or shows",
            "Reality",
            "What to do"
          ],
          "rows": [
            [
              "Screenshot of a USDT transfer",
              "An image, not a payment",
              "Check your own wallet; do not refund"
            ],
            [
              "A notification email from 'the exchange'",
              "Phished or fake",
              "Check the exchange app/explorer yourself"
            ],
            [
              "Actual extra USDT arrived from an unknown sender",
              "Possibly stolen funds",
              "Do not send back to a new address; contact your exchange/wallet support"
            ],
            [
              "'Refund the difference to this address'",
              "Different address = scammer's",
              "Refuse; return only via the original sender's route if genuine"
            ],
            [
              "Fiat cheque or reversible payment",
              "May bounce or be frozen",
              "Do not convert or refund until it fully clears"
            ]
          ]
        }
      },
      {
        "h": "What a legitimate overpayment looks like",
        "p": [
          "If someone genuinely overpaid you, the safe way to correct it is to send the excess back to the same address or account it came from, after confirming with the sender through a channel you initiated, and only once the original payment is settled and you understand whether it can be reversed. A stranger asking you to send the difference to a different address, on a different network or in a different asset is not correcting a mistake.",
          "In a P2P exchange trade, the rule is stricter: the payment must come from the buyer's own account and match the order amount; do not refund outside the escrow. If money arrives that does not match the order, cancel the order or contact the exchange's P2P support, and never release crypto or send refunds on the side."
        ],
        "code": {
          "lines": [
            "# if someone claims they overpaid:",
            "#   1) check YOUR wallet or bank statement — not a screenshot",
            "#   2) if nothing arrived: ignore, it is a fake payment",
            "#   3) if funds arrived: note the sender address/account",
            "#   4) do NOT send anything to a different address/network",
            "#   5) contact your exchange/wallet support; report the funds",
            "#   6) in P2P: cancel/appeal through exchange support only",
            "",
            "# a refund only goes back to the exact source address/account,",
            "#   after confirmation, and never adds your own funds"
          ]
        }
      },
      {
        "h": "If you already sent the refund",
        "p": [
          "Send the transaction hash, the refund address, the original sender's address and the chat to your exchange or wallet provider and the police. If your refund went to an exchange deposit address, that exchange's fraud team may be able to freeze the funds; report quickly because crypto exits fast. If you sent from a bank or card, contact the bank immediately.",
          "Going forward, never let a stranger's urgency create a payment. A genuine mistake is resolved by reversing the original transaction, not by sending new money to a different address."
        ],
        "ul": [
          "<b>Verify with your own eyes.</b> Your wallet or bank app, not their screenshot.",
          "<b>Same route back.</b> A real overpayment returns to the account or address it came from.",
          "<b>No new address refunds.</b> A request to send the difference elsewhere is the scam.",
          "<b>Report fast.</b> If refunded to an exchange address, the exchange's fraud team may freeze it."
        ],
        "warn": "A screenshot or an email that says a transfer was made is not evidence that money arrived. Always check your own wallet or bank record, and never refund an overpayment to a different address or via another asset."
      }
    ],
    "faq": [
      {
        "q": "Someone sent me extra USDT by mistake and wants it back — is it safe to send?",
        "a": "No, not to a different address. The 'overpayment' may be fake or stolen funds. Check your own wallet and contact support; a genuine correction returns to the exact source address after confirmation."
      },
      {
        "q": "Can an overpayment scam work with a real transfer that arrived?",
        "a": "Yes. The funds may come from a hacked account or a fraud victim; the original owner reports it and it is frozen or clawed back, while the refund you sent to the scammer's address is gone."
      },
      {
        "q": "What does a fake transfer screenshot look like?",
        "a": "It copies an exchange or explorer screen with the right amount and address. It is just an image. Only your own wallet balance or bank statement can confirm a receipt."
      },
      {
        "q": "I already sent the difference back — can I recover it?",
        "a": "Report immediately to your exchange or wallet provider and the police with the transaction hashes and chat. If the refund went to an exchange deposit address, the exchange fraud team may be able to freeze it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-p2p-bank-transfer-screenshot.html",
        "t": "P2P fake bank transfer screenshot",
        "d": "The same fake-payment-proof trick in a P2P trade."
      },
      {
        "h": "/qa/crypto-tainted-usdt-exchange-freeze.html",
        "t": "Tainted USDT exchange freeze",
        "d": "Why funds from a stolen account can later be frozen by the exchange."
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "Sent to the wrong address",
        "d": "Why a crypto transfer to the scammer's address is final."
      }
    ]
  },
  {
    "slug": "crypto-scam-p2p-bank-transfer-screenshot",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · P2P",
    "question": "A P2P buyer sent a bank transfer screenshot — should I release the crypto?",
    "shortQ": "No: a screenshot is not a payment — wait until the money appears in your own bank app with the amount and sender name matching the order before releasing escrow; a buyer pushing for fast release on a screenshot, or paying from a different name, is the classic P2P fraud, and you should let the order expire or open the exchange's P2P appeal.",
    "title": "P2P Buyer Sent a Bank Transfer Screenshot: Release? | AutoCat",
    "desc": "A bank transfer screenshot is not proof of payment. Check your own banking app for the money, the amount and the sender name before releasing P2P escrow; if it does not arrive, appeal.",
    "keywords": "p2p bank transfer screenshot scam, binance p2p fake payment, upbit p2p screenshot, release escrow screenshot, p2p buyer no payment, crypto p2p payment proof",
    "lede": "On a P2P exchange, the platform holds the crypto in escrow while the buyer pays you by bank transfer. The release button is in your hands. A fake 'payment sent' screenshot or a fake bank notification is the most common way buyers get sellers to press release before any money has actually arrived — and once released, the escrow is final.",
    "short": [
      {
        "b": "A screenshot is not a payment.",
        "t": "Images and SMS notifications can be edited or generated in a browser. Only the money in your own banking app, with your own eyes, counts."
      },
      {
        "b": "Check amount and sender name.",
        "t": "The transfer has to arrive in the account, in the amount the order says, from a sender name that matches the buyer's verified exchange name; a different name is a red flag."
      },
      {
        "b": "Do not release until settled.",
        "t": "Bank transfers can be delayed by hours or recalled in fraud cases. If the order timer runs out, appeal through the exchange P2P support rather than releasing."
      }
    ],
    "blocks": [
      {
        "h": "How the fake proof works",
        "p": [
          "The buyer sends a screenshot of a banking app showing a completed transfer — copied from the web, edited, or from a demo page — and immediately messages 'sent, please release'. Some send a fake SMS or email 'payment notification'. On a real transfer that is pending or that the bank later reverses, the screenshot shows the money before it settles. The buyer is often a new account, in a rush, or insists on leaving the exchange P2P chat for Telegram.",
          "When the seller presses Release, the escrow crypto goes to the buyer's wallet. There is no money in the seller's bank, the buyer's account disappears, and the exchange treats the trade as completed. The appeal system can only help if the crypto has not been released."
        ],
        "table": {
          "head": [
            "What the buyer does",
            "What it means",
            "What to do"
          ],
          "rows": [
            [
              "Sends a screenshot and says 'release now'",
              "Fake or pending payment",
              "Do not release; check your bank app"
            ],
            [
              "Payment from a different name than the buyer",
              "Third-party/fraud money",
              "Do not release; cancel/appeal"
            ],
            [
              "Sends a fake SMS/email 'bank notification'",
              "Not proof",
              "Check the bank app or statement yourself"
            ],
            [
              "Asks to move to Telegram/WhatsApp",
              "Avoiding exchange records",
              "Keep chat and payment inside the exchange"
            ],
            [
              "Money is not in your account after the timer",
              "No payment or delayed",
              "Appeal through exchange P2P support, not release"
            ],
            [
              "Money arrived: exact amount, buyer's name",
              "Valid payment",
              "Release the crypto in the exchange"
            ]
          ]
        }
      },
      {
        "h": "What to check before pressing Release",
        "p": [
          "Open your own bank app and confirm: the amount equals the order amount (to the currency unit), the sender name matches the verified name shown by the exchange for the buyer, and the memo/reference if the venue requires one matches. A pending status is not settled; wait until it is available. If the buyer claims a transfer but nothing is there, tell them to wait and use the exchange's order-chat; do not move to another channel.",
          "If the timer expires while the money has not arrived, use the exchange's P2P appeal process rather than releasing. The exchange can review the buyer's payment proof and your bank records. Keeping the conversation inside the exchange platform is what makes the appeal possible; a screenshot sent in Telegram is worth nothing."
        ],
        "code": {
          "lines": [
            "# P2P seller release checklist:",
            "#   [ ] money visible in YOUR OWN bank app (not screenshot)",
            "#   [ ] amount matches the order exactly",
            "#   [ ] sender name matches the buyer's verified name",
            "#   [ ] memo/reference matches if required",
            "#   [ ] status is settled, not pending",
            "#   [ ] chat and payment stayed inside the exchange",
            "",
            "# if not received: do not release;",
            "#   let timer expire / open P2P appeal with records",
            "#   never release on a screenshot, SMS or email proof"
          ]
        }
      },
      {
        "h": "After a bad trade or a false claim",
        "p": [
          "If you released and the money never arrived, open an appeal with the exchange immediately: attach the order ID, the chat, the buyer's screenshot message and your bank statement showing no incoming payment. If the crypto has not been moved far, the exchange's risk team may freeze the buyer; if it is gone, the appeal may still flag the account. Report to the police if the amount is significant.",
          "In future trades, choose verified merchants with a history, set a reasonable payment window and keep the exchange's own payment instructions. A seller who never releases on a screenshot loses nothing; a seller who does loses both the crypto and the money."
        ],
        "ul": [
          "<b>Your bank app is the proof.</b> Check the balance yourself, not the buyer's image.",
          "<b>Name must match.</b> A third-party sender is a fraud red flag.",
          "<b>Stay on-platform.</b> Trades and chats outside the exchange cannot be appealed.",
          "<b>Appeal, don't release.</b> If the money has not arrived, let the exchange decide."
        ],
        "warn": "The release button is final. Once you press it the escrow crypto goes to the buyer and the exchange cannot reverse it; no screenshot, SMS or email is worth releasing against."
      }
    ],
    "faq": [
      {
        "q": "Is a bank transfer screenshot enough to release P2P crypto?",
        "a": "No. Screenshots can be edited or faked. Wait until you see the money in your own bank app in the exact amount from the buyer's verified name before releasing the escrow."
      },
      {
        "q": "The P2P buyer says they paid but the money is not in my account — what now?",
        "a": "Do not release. Ask them to wait inside the exchange order chat, and when the timer expires open a P2P appeal with the exchange support so they can review the payment proof and your bank records."
      },
      {
        "q": "Can a bank transfer be reversed after it arrives?",
        "a": "In some fraud cases, yes — banks can freeze or recall transfers. That is another reason to verify the sender name matches the buyer and to keep the trade inside the exchange's P2P rules."
      },
      {
        "q": "I already released the crypto on a fake screenshot — can the exchange help?",
        "a": "Open an appeal immediately with the order ID, chat and bank statement. If the crypto has not moved far the exchange's risk team may freeze the buyer; report to the police for large amounts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-p2p-appeal-frozen-order.html",
        "t": "Binance P2P frozen order appeal",
        "d": "How the exchange P2P dispute process works when an order is frozen."
      },
      {
        "h": "/qa/crypto-cex-p2p-bank-account-frozen.html",
        "t": "P2P trade froze my bank account",
        "d": "What happens when a P2P payment is traced to fraud money."
      },
      {
        "h": "/qa/crypto-scam-overpayment-refund-usdt.html",
        "t": "Overpayment refund scam",
        "d": "Another fake-payment pattern that asks you to send money back."
      }
    ]
  },
  {
    "slug": "crypto-scam-remote-access-screen-share-security",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Remote Access",
    "question": "A 'security team' asked me to install AnyDesk or share my screen to fix my exchange — is that a scam?",
    "shortQ": "Yes: no exchange, bank or wallet support asks you to install remote-access software such as AnyDesk, TeamViewer or QuickSupport, or to share your screen — scammers use it to watch you type passwords and 2FA codes, read your email, and open your banking and exchange apps on your own device; hang up, do not install anything, and report the call to the real exchange through its official number",
    "title": "Fake Exchange Security Asking for Remote Access: Scam | AutoCat",
    "desc": "Real exchange support never asks you to install AnyDesk or TeamViewer or share your screen. The scammer uses remote access to read passwords, 2FA codes and accounts.",
    "keywords": "exchange support remote access scam, anydesk crypto scam, share screen bank scam, teamviewer exchange support, fake security team remote access, quickSupport scam",
    "lede": "The call sounds official: fraud was detected on your exchange account, and a 'security engineer' needs remote access to your computer to 'secure it' or 'cancel the transaction'. Once you install remote-control software and share the screen, the caller can see your password as you type it, read your authenticator code, open your email, and move money through your own apps while you watch.",
    "short": [
      {
        "b": "Support never needs remote access.",
        "t": "An exchange can check your account from its own systems; it never needs to control your device or see your screen to freeze or investigate it."
      },
      {
        "b": "Screen share reveals codes and passwords.",
        "t": "While connected, the scammer watches your keystrokes, reads 2FA codes and email, and can switch to your bank or exchange tab as you sit there."
      },
      {
        "b": "Hang up and call the official number.",
        "t": "End the call, do not install anything, and if concerned contact the exchange or bank using the number on its official website or the app's support section."
      }
    ],
    "blocks": [
      {
        "h": "What the caller does once you share the screen",
        "p": [
          "The scammer directs you to an official-looking remote-access tool, has you read out the session code, and takes control of the mouse. They may open a fake exchange page or have you log in to the real one, ask you to 'confirm your identity' by reading the 2FA code on screen, then transfer funds to a 'safe account' or add a withdrawal address. In another version they ask you to install a 'security update' that is malware.",
          "Because it is your own device and your own session, the bank or exchange sees a normal login from your usual IP. By the time you realise, the transfer may already be signed. Some variants start with a call from 'the bank' about a suspicious crypto exchange withdrawal, and use the remote access to get into both the bank and the exchange."
        ],
        "table": {
          "head": [
            "What the caller says",
            "Reality",
            "What to do"
          ],
          "rows": [
            [
              "'Install AnyDesk so we can help'",
              "Remote access scam",
              "Refuse; hang up"
            ],
            [
              "'Your account is being hacked, I will cancel it'",
              "Pressure to get access",
              "Hang up; open the app yourself"
            ],
            [
              "'Move your funds to a safe account'",
              "Fake safe account",
              "No exchange does this; never transfer"
            ],
            [
              "'Read me the code on your screen'",
              "2FA relay",
              "Never share a code"
            ],
            [
              "'Download this security app'",
              "Malware",
              "Do not install; your device is at risk"
            ]
          ]
        }
      },
      {
        "h": "How to verify and respond",
        "p": [
          "Hang up and contact the exchange or bank through the number on its official website or the support section of its app — never a number the caller gave you. Check the app's login history, active sessions, API keys and withdrawal addresses. If you already installed the remote software, uninstall it by someone you trust, disconnect the device from the network, and check for other programs the caller may have installed; a clean reinstall is safest if the device was controlled.",
          "If you logged in or read a code during the call, change the password and reset the 2FA secret, sign out sessions, revoke API keys and check pending withdrawals right away. Report the call to the exchange and to the police; caller ID can be spoofed, so the number shown is not proof."
        ],
        "code": {
          "lines": [
            "# if a 'security team' calls:",
            "#   1) hang up — do not install remote software",
            "#   2) open the exchange/bank app yourself and check activity",
            "#   3) call the official number from the website, not the caller's",
            "",
            "# if you already installed remote access:",
            "#   4) disconnect from the network; uninstall the software",
            "#   5) from a clean device: change passwords, reset 2FA,",
            "#      sign out sessions, revoke API keys",
            "#   6) check withdrawal addresses and pending withdrawals",
            "#   7) consider a clean OS reinstall on the controlled device",
            "",
            "# genuine support never asks for remote access, codes,",
            "#   or a transfer to a 'safe account'"
          ]
        }
      },
      {
        "h": "Why the 'safe account' story is always fake",
        "p": [
          "No exchange, bank or government agency has a 'safe account' where you transfer crypto to protect it from fraud. Fraud units freeze accounts from their side; they never ask the customer to move funds to a wallet controlled by an agent. Likewise, a real support agent can see your account status and does not need your password or codes.",
          "Older relatives and people new to crypto are frequent targets. A simple rule shared with family — 'hang up and call the number on the card or website' — blocks this entire class of scam."
        ],
        "ul": [
          "<b>No remote access.</b> Support never needs to control your computer or see your screen.",
          "<b>No safe account.</b> No legitimate institution asks you to transfer funds to protect them.",
          "<b>No code sharing.</b> Reading a 2FA code to a caller is a takeover.",
          "<b>Call back officially.</b> Use the number from the website or the back of the card."
        ],
        "warn": "If you already let someone into your computer, treat it as compromised. Disconnect it from the network, change exchange and bank passwords and 2FA from a clean device, and consider reinstalling the operating system."
      }
    ],
    "faq": [
      {
        "q": "Does exchange support ever ask me to install AnyDesk or TeamViewer?",
        "a": "No. Legitimate support never asks for remote access to your device or to share your screen. Any caller requesting it is a scammer."
      },
      {
        "q": "A caller said my account was hacked and I need to move funds to a safe account — is it real?",
        "a": "No. Exchanges and banks do not have customer 'safe accounts' and never ask you to transfer funds to protect them. Hang up and check your account in the official app."
      },
      {
        "q": "What should I do if I already installed the remote access software?",
        "a": "Disconnect the device from the network, uninstall the software, and from a clean device change passwords and 2FA, revoke sessions and API keys, and check withdrawals. A clean OS reinstall is safest if the caller had control."
      },
      {
        "q": "The caller's number looked like my bank's real number — how can that be fake?",
        "a": "Caller ID can be spoofed to display any number. Always hang up and call the number printed on your card or the official website to verify."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-2fa-code-share-phishing.html",
        "t": "2FA code sharing phishing",
        "d": "Why reading a code to a caller completes a login or withdrawal."
      },
      {
        "h": "/qa/crypto-fake-exchange-support-telegram-dm.html",
        "t": "Fake exchange support on Telegram",
        "d": "The chat version of the same support impersonation."
      },
      {
        "h": "/qa/crypto-scam-police-prosecutor-safety-account.html",
        "t": "Fake police / safe account scam",
        "d": "The same 'safe account' script with a government impersonation."
      }
    ]
  },
  {
    "slug": "crypto-scam-collateral-loan-insurance-deposit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Fake Loans",
    "question": "A crypto loan platform says I must pay an insurance deposit first — is it a scam?",
    "shortQ": "Yes: a legitimate crypto-backed lender takes your collateral into an audited contract or regulated venue and never asks for an upfront 'insurance', 'activation' or 'release' deposit from your own pocket — the advance-fee loan scam approves a fake loan, then invents fees that must be paid in crypto before funds are released, and each payment is followed by another",
    "title": "Crypto Loan 'Insurance Deposit' Scam: How It Works | AutoCat",
    "desc": "A fake crypto lender approves a loan then demands an upfront insurance, activation or release fee in crypto. Real collateralised loans never ask for cash upfront to unlock the loan.",
    "keywords": "crypto loan scam, advance fee loan crypto, insurance deposit loan scam, fake crypto lender, collateral loan platform scam, pay fee to release loan",
    "lede": "The loan scam starts with an offer that is hard to refuse: a low-interest crypto-backed loan, perhaps through a polished website or a Telegram 'lending desk', with a generous credit limit approved in minutes. The catch arrives before any money is sent to you: an insurance deposit, a loan-activation fee, a tax or a 'credit score' payment must be paid first in crypto. Real lending takes collateral or checks credit; it does not ask the borrower to send money to unlock a loan.",
    "short": [
      {
        "b": "Real collateralised loans hold, not collect.",
        "t": "A legitimate platform takes your collateral into an on-chain contract or a regulated custody account and lends against it; it does not ask for an extra upfront 'insurance deposit' from your bank or wallet."
      },
      {
        "b": "Fees arrive one after another.",
        "t": "After the 'insurance' payment comes an 'activation fee', a 'tax clearance' or a 'minimum balance requirement'; every payment is smaller than the promised loan, which makes it tempting, and none of it is ever returned with a loan."
      },
      {
        "b": "The loan offer is fake.",
        "t": "The 'approved' amount exists only on the scammer's page; no contract is deployed or audited, and the counterparty disappears once the payments stop."
      }
    ],
    "blocks": [
      {
        "h": "How the advance-fee loan scam unfolds",
        "p": [
          "The victim is contacted through social media, a dating app, an ad or a search result, and directed to a lending website with realistic dashboards, 'partner' logos and a live-chat agent. After a quick application, the platform says a loan of tens of thousands of dollars is approved, subject to an insurance deposit of a few hundred dollars to be paid in USDT or BTC. When that is paid, a new requirement appears — a tax clearance or a verification deposit — and the loan never arrives.",
          "The same platform may also ask for your exchange account or a 'trading account' to fund the loan, or request a transfer to a wallet that turns out to be the scammer's. The presence of a polished site and an 'audit badge' proves nothing; fake sites copy these from legitimate ones."
        ],
        "table": {
          "head": [
            "What the lender says",
            "Reality",
            "What to do"
          ],
          "rows": [
            [
              "'Loan approved, pay insurance deposit'",
              "Advance-fee scam",
              "Do not pay; there is no loan"
            ],
            [
              "'Pay tax before release'",
              "Next stage of the same scam",
              "Do not pay"
            ],
            [
              "'Send collateral to this wallet'",
              "May be a scammer's wallet",
              "Use only audited DeFi contracts or regulated platforms"
            ],
            [
              "'Our platform is licensed'",
              "Check the regulator; most are fake",
              "Verify the license number on the regulator's site"
            ],
            [
              "'Your credit limit is 50,000 USDT'",
              "A number on a fake page",
              "Ignore; no money exists"
            ]
          ]
        }
      },
      {
        "h": "What legitimate crypto lending looks like",
        "p": [
          "On-chain lending protocols such as Aave or Compound have public, audited contracts: you deposit collateral into the contract, borrow against it and repay; the terms, interest rates and liquidation rules are visible on-chain. Centralised lenders that are licensed and regulated lend through an account with identity checks and do not ask for an 'insurance deposit' via crypto to a private wallet. In both cases the money flows from the lender to you, not the other way around, before the loan exists.",
          "If you need liquidity and hold crypto, a regulated exchange's margin or collateral loan, or a well-known DeFi protocol, lets you see the contract and the risk. Never send funds to an individual 'loan officer' or a private wallet, and never share your exchange login or seed phrase to 'set up' a loan."
        ],
        "code": {
          "lines": [
            "# loan scam checklist:",
            "#   - 'approved' before any credit or collateral check? -> scam",
            "#   - upfront 'insurance', 'activation' or 'tax' deposit? -> scam",
            "#   - payment requested in crypto to a private wallet? -> scam",
            "#   - lender's license cannot be verified? -> scam",
            "#   - asks for seed phrase / exchange login? -> scam",
            "",
            "# legitimate paths:",
            "#   - audited DeFi protocol: collateral locked in contract,",
            "#     rules visible on-chain (Aave, Compound etc.)",
            "#   - regulated centralised lender: identity checks, account,",
            "#     no crypto 'fee' to unlock a loan"
          ]
        }
      },
      {
        "h": "If you already paid",
        "p": [
          "Stop paying immediately; the loan will never be released, and each payment creates a new demand. Save the website URL, chat logs, the lender's contact names and wallet addresses, and the transaction hashes of every payment. Report to the police and to your bank or card issuer if you paid any fee by bank or card; crypto payments are usually not reversible, but a report to the exchange you sent from may let its fraud team flag the receiving address.",
          "Beware of a second scam offering to recover the fees. Only the police and your bank's fraud team have a legitimate role; no 'recovery agent' can get crypto back from a scammer's wallet for a fee."
        ],
        "ul": [
          "<b>Money flows to you first.</b> A loan never starts with you paying the lender in crypto.",
          "<b>Verify the license.</b> Check any license number on the regulator's own site, not a logo on the lender's page.",
          "<b>Use known protocols.</b> Audited DeFi contracts or regulated venues, not a private wallet.",
          "<b>Stop at the first fee.</b> Each payment only leads to the next demand."
        ],
        "warn": "A loan offer that arrives in a DM, a dating app or a Telegram group is almost always the advance-fee scam. No legitimate lender asks for an upfront crypto deposit to release funds."
      }
    ],
    "faq": [
      {
        "q": "Is it normal for a crypto loan to require an insurance deposit?",
        "a": "No. Legitimate crypto lending takes collateral into an audited contract or regulated account, or checks credit. An upfront crypto 'insurance', 'activation' or 'tax' payment to unlock a loan is the advance-fee loan scam."
      },
      {
        "q": "How do I check whether a crypto lender is licensed?",
        "a": "Look up the license number on the regulator's official register, not on the lender's website. Most loan-scam sites have no license at all or copy a fake badge."
      },
      {
        "q": "I paid the insurance deposit and now they ask for tax — should I pay?",
        "a": "No. The loan is fake and every new demand is part of the scam. Stop paying, keep the records, and report to the police and your bank."
      },
      {
        "q": "Can I get my advance fee back?",
        "a": "If you paid by card or bank transfer, contact the bank or card issuer quickly about a chargeback. Crypto payments are usually not reversible; report the wallet address to your exchange and the police."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-staking-platform-withdrawal-fee.html",
        "t": "Fake staking platform withdrawal fee",
        "d": "The same advance-fee trap from the withdrawal side."
      },
      {
        "h": "/qa/crypto-scam-task-like-subscribe-deposit.html",
        "t": "Task job deposit scam",
        "d": "Another scheme where small real payments lead to a required crypto deposit."
      },
      {
        "h": "/qa/crypto-aave-health-factor-liquidation-threshold.html",
        "t": "Aave health factor and liquidation",
        "d": "How a legitimate on-chain collateral loan actually works."
      }
    ]
  },
  {
    "slug": "crypto-scam-gift-card-steam-code-payment",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Payment Methods",
    "question": "Someone asked me to pay in gift cards or Steam codes — why is that always a scam?",
    "shortQ": "Gift cards and game codes are requested because they are untraceable and irreversible: once you read the code to the caller or send the card photo, the balance is spent within minutes and no bank can reverse it — no exchange, government agency, employer or legitimate merchant accepts Apple, Google Play or Steam gift cards as payment for fees, taxes, crypto or loans",
    "title": "Gift Card / Steam Code Payment Request: Always a Scam | AutoCat",
    "desc": "Scammers ask for gift cards or Steam codes because the codes are irreversible and resold instantly. No exchange, government or legitimate business accepts them as payment.",
    "keywords": "gift card scam crypto, steam card code scam, apple gift card payment scam, pay with gift cards scam, itunes card scam phone call, gift card code stolen",
    "lede": "A request to pay in gift cards — Apple, Google Play, Steam, Amazon — is one of the clearest red flags in a scam call. Normal payments can be disputed; a gift card code cannot. Once the digits are on the phone or the photo is sent, the scammer redeems the balance to an account, re-sells it at a discount, and the victim has no recourse. That is why the request appears in callers claiming to be from a bank, the police, a utility, an exchange or a 'tech support' team.",
    "short": [
      {
        "b": "The code is cash, untraceable.",
        "t": "A gift card balance can be redeemed by anyone with the code from anywhere; there is no name attached and no chargeback. The scammer resells it within minutes."
      },
      {
        "b": "No legitimate payment uses gift cards.",
        "t": "Exchanges, banks, tax authorities, courts and real companies do not take Apple, Google Play or Steam codes for fees, taxes, fines or crypto purchases."
      },
      {
        "b": "You will be asked for more.",
        "t": "Once one card is paid, a new 'fee' or 'balance' appears and the caller insists on more cards — the script never ends with the first payment."
      }
    ],
    "blocks": [
      {
        "h": "How the gift card request fits the scam",
        "p": [
          "The caller creates urgency: a family member in trouble, an unpaid tax, a frozen exchange account, a computer virus, a fraudulent purchase. When you ask to pay by bank transfer, the caller has an excuse — 'the bank is monitoring the account', 'the payment must be untraceable', 'send it by gift cards and you will be refunded'. You are then told to buy the cards at a store, scratch the code and read the numbers or send a photo.",
          "Sometimes the card request is part of a crypto scam: a fake exchange says it accepts 'gift card deposits', a 'mentor' asks for Steam cards to unlock a withdrawal, or a 'loan' needs a gift card 'insurance'. In all of them the gift card is simply the untraceable way to hand over money to the scammer."
        ],
        "table": {
          "head": [
            "Who asks for gift cards",
            "The story",
            "Reality"
          ],
          "rows": [
            [
              "Fake exchange support",
              "Pay a fee to unlock withdrawals",
              "No exchange accepts gift cards"
            ],
            [
              "Fake police/prosecutor",
              "Pay a fine or bail to avoid arrest",
              "Agencies never demand gift cards"
            ],
            [
              "Tech support",
              "Pay to fix a computer virus",
              "Real support takes cards, not gift cards"
            ],
            [
              "Fake employer/loan",
              "Pay for training/laptop/insurance",
              "No real job charges in gift cards"
            ],
            [
              "Relative scam",
              "A family member in trouble needs help",
              "The 'relative' is a scammer"
            ],
            [
              "Fake crypto 'mentor'",
              "Top up your account with codes",
              "The platform is fake"
            ]
          ]
        }
      },
      {
        "h": "What to do if the request arrives",
        "p": [
          "Hang up and do not buy the card. If the caller claims to be from a bank, exchange or the police, call the official number from the website or your card to verify. If the caller claims a relative is in trouble, call the relative directly. If you already bought a card, do not scratch it and contact the store about a refund if the policy allows; once the code is shared, call the gift card issuer's hotline and the store's fraud team immediately to freeze the balance — this is time-sensitive but rarely recovers the money.",
          "If you shared a code, report it to the card's issuer and to the police. If the request came as part of a crypto platform, stop the deposit and keep the records. Warn the people around you: retail workers see gift-card purchases by scam victims every day and can sometimes flag the transaction to a store employee."
        ],
        "code": {
          "lines": [
            "# if you are told to pay with gift cards:",
            "#   1) hang up / stop the chat",
            "#   2) it is a scam — no legitimate payment uses codes",
            "#   3) verify via the official number from the website/card",
            "#   4) if a card is bought and not scratched: ask the store",
            "#      about refund policy; do not share the code",
            "#   5) if the code was shared: call the card issuer hotline",
            "#      and the store fraud team IMMEDIATELY to freeze it",
            "#   6) report to the police; keep the card, receipt, chat",
            "",
            "# if the store asks 'is someone telling you to buy these?',",
            "#   the answer is yes — stop and tell them"
          ]
        }
      },
      {
        "h": "Why the scammer prefers codes over crypto",
        "p": [
          "Crypto transfers are traced on a public ledger and exchanges can freeze flagged deposits. A gift card code is redeemed to an account and resold through card-market websites, leaving the victim with little evidence of who took the money. For the scammer it is fast, irreversible and hard to trace, and it needs no crypto knowledge from the victim.",
          "The rule is simple enough to tell anyone: an urgent request to pay with gift cards, game codes or top-up vouchers is a scam. Even if the person claims to be from an exchange, a bank, the government or a relative, hang up and verify through a channel you choose."
        ],
        "ul": [
          "<b>Gift cards = scam.</b> No exchange, bank, agency or employer accepts them.",
          "<b>Codes can be frozen fast.</b> If you shared one, call the issuer immediately; time is short.",
          "<b>Never scratch if in doubt.</b> An unscratched card can sometimes be returned to the store.",
          "<b>Verify out-of-band.</b> Call the official number or the relative directly, not the caller's number."
        ],
        "warn": "If a caller tells you to buy gift cards and keep it a secret or says the codes must be read aloud, it is a scam. Store employees can warn you — if they ask whether someone is instructing you to buy the cards, answer honestly."
      }
    ],
    "faq": [
      {
        "q": "Why do scammers want gift cards instead of bank transfers?",
        "a": "Gift card codes are untraceable and irreversible. Once the code is shared it can be redeemed or resold in minutes and no bank can reverse the payment."
      },
      {
        "q": "Does any crypto exchange accept gift cards as deposit?",
        "a": "No. Exchanges accept bank transfers, cards or crypto transfers through their own payment pages, never Apple, Google Play or Steam gift card codes from a caller or a chat."
      },
      {
        "q": "I already sent the gift card code — can I get the money back?",
        "a": "Call the card issuer's hotline and the store's fraud team immediately to try to freeze the balance, and report to the police. Recovery depends on how fast you act; once redeemed it is rarely recoverable."
      },
      {
        "q": "The caller says my relative is in trouble and needs gift cards — what do I do?",
        "a": "Hang up and call your relative directly. That is a standard 'grandparent scam' script; the caller is not who they say."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-police-prosecutor-safety-account.html",
        "t": "Fake police / safe account scam",
        "d": "The same urgency script with a government impersonation and crypto transfer."
      },
      {
        "h": "/qa/crypto-scam-bitcoin-atm-payment.html",
        "t": "Bitcoin ATM payment scam",
        "d": "Another untraceable payment route scammers direct victims to."
      },
      {
        "h": "/qa/crypto-fake-exchange-support-telegram-dm.html",
        "t": "Fake exchange support DM",
        "d": "The chat version that often asks for gift cards or crypto."
      }
    ]
  },
  {
    "slug": "crypto-scam-bitcoin-atm-payment",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Bitcoin ATM",
    "question": "Someone told me to pay at a Bitcoin ATM to fix my account — is that a scam?",
    "shortQ": "Yes: no exchange, bank, tax office or government agency ever asks you to deposit cash at a Bitcoin ATM, and a scammer who directs you to a machine is using one of the least reversible methods in existence — the error reports and threats are scripts, the QR code goes to their wallet, and once the cash is inserted the crypto is gone; stop before depositing and call the official number",
    "title": "Bitcoin ATM Payment Scam: Why You Should Never Pay | AutoCat",
    "desc": "No legitimate institution asks you to deposit cash at a Bitcoin ATM. Scammers direct victims to machines because the transfer is irreversible; the QR code goes to their wallet.",
    "keywords": "bitcoin atm scam, crypto atm scam, tell to deposit at bitcoin atm, exchange support bitcoin atm, bitcoin kiosk scam, cash to crypto scam",
    "lede": "Bitcoin ATMs (also called crypto kiosks) let people insert cash and send crypto to a wallet address. They charge high fees and the transfer is final. That combination is why scammers send victims there: a fake exchange support agent, a 'tax officer', a utility or even a 'police officer' tells the victim that a payment must be made in cash at a nearby machine, with a QR code or wallet address supplied by the caller.",
    "short": [
      {
        "b": "No real institution uses them for fees.",
        "t": "Exchanges, tax authorities, utilities and police never collect payments through a Bitcoin ATM or a crypto wallet address."
      },
      {
        "b": "The machine is a one-way transfer.",
        "t": "You insert cash, the kiosk converts it and sends crypto to the wallet in the caller's QR code; once sent, there is no reversal and the high fees come off the top."
      },
      {
        "b": "The story is urgency plus secrecy.",
        "t": "Typical scripts: 'your account will be frozen', 'there is a warrant', 'your computer is infected', 'keep this confidential'; the caller stays on the phone while you go to the machine."
      }
    ],
    "blocks": [
      {
        "h": "How the Bitcoin ATM script works",
        "p": [
          "The caller claims to be from an exchange's fraud team, a bank, a tax office, a utility, a court or the police. Your account is at risk of being 'blocked' or you owe an immediate 'fee' or 'fine'; the only accepted payment is cash at a Bitcoin ATM. The caller stays on the phone, walks you through finding a machine and gives a QR code or wallet address to send the deposit to. The machine prints a receipt; the caller asks for a photo of it and then the money is gone.",
          "Some operators place warning stickers on machines ('we will never ask you to buy crypto for someone on the phone'), but victims are often so deep in the script they ignore them. The kiosk's fee is usually 10-20% or more, and the crypto is sent immediately to a wallet the scammer controls."
        ],
        "table": {
          "head": [
            "What the caller says",
            "Reality",
            "What to do"
          ],
          "rows": [
            [
              "'Your exchange account is frozen, pay a fee at a Bitcoin ATM'",
              "Exchanges never accept cash at a kiosk",
              "Hang up; open the exchange app yourself"
            ],
            [
              "'A warrant is out for you, pay bail in crypto'",
              "Police never collect bail via Bitcoin ATM",
              "Hang up; call the police official number"
            ],
            [
              "'Your account has a virus, pay for a fix'",
              "Tech support scam",
              "Hang up; call a reputable technician"
            ],
            [
              "'Don't tell the machine operator or the bank'",
              "Secrecy keeps the scam alive",
              "Tell the operator/employee immediately"
            ],
            [
              "QR code or wallet address on the phone",
              "Scammer's wallet",
              "Do not insert cash; do not send"
            ]
          ]
        }
      },
      {
        "h": "What to do if you are at the machine",
        "p": [
          "Stop before inserting cash. If you are still on the phone, hang up and tell the machine operator or a staff member at the location — operators are trained to spot these scams and can sometimes flag or halt a transaction. If the deposit has just been made and the receipt shows a send in progress, call the machine operator's support number immediately; some operators can pause a transaction before it is released, though it is time-critical.",
          "If the money is gone, report to the police with the receipt, the wallet address, the transaction hash and the caller's number. Keep the machine's receipt; it has the transaction details. If you were directed by a fake exchange or bank, also report it to the real institution's fraud team."
        ],
        "code": {
          "lines": [
            "# at a Bitcoin ATM with a caller on the phone:",
            "#   1) STOP — do not insert cash",
            "#   2) hang up; tell the machine operator/employee",
            "#   3) call the real institution using the number on its",
            "#      website or the back of your card",
            "",
            "# if you already deposited:",
            "#   4) keep the receipt (wallet address + tx reference)",
            "#   5) call the machine operator's support line immediately",
            "#      — ask if the transaction can be paused",
            "#   6) report to police with receipt, address, tx hash",
            "",
            "# no exchange/bank/agency ever collects fees via a Bitcoin ATM"
          ]
        }
      },
      {
        "h": "Why this route is used and how to protect family",
        "p": [
          "Bitcoin ATMs are designed for cash-to-crypto convenience, and they cannot reverse a completed transfer. Scammers use them when the victim does not already hold crypto, because the kiosk does the conversion and sends it. The same scam scripts target the elderly, people with a debt or tax worry, and anyone who is told their account is compromised.",
          "A simple family rule blocks it: 'No institution will ever ask you to pay by Bitcoin ATM, gift card, or by sending crypto to a safe account. If someone tells you to do that while staying on the phone, hang up and call the official number.' Retail staff and kiosk operators can reinforce it."
        ],
        "ul": [
          "<b>Stop before inserting cash.</b> Once deposited, the transfer is irreversible.",
          "<b>Tell the operator.</b> Machine staff are trained and may be able to pause or flag it.",
          "<b>Hang up and call officially.</b> Use the number on the website or card, not the caller's.",
          "<b>Keep the receipt.</b> The wallet address and transaction reference are what police need."
        ],
        "warn": "Any caller who stays on the line while you go to a Bitcoin ATM, tells you to keep it secret, or says police/tax/exchange require a cash crypto deposit is a scammer. No legitimate institution collects payments this way."
      }
    ],
    "faq": [
      {
        "q": "Will an exchange ever ask me to pay a fee at a Bitcoin ATM?",
        "a": "No. Exchanges never collect fees by having customers deposit cash at a Bitcoin ATM. Any caller saying an account is frozen pending a kiosk payment is a scammer."
      },
      {
        "q": "Can I reverse a Bitcoin ATM deposit?",
        "a": "Generally no. Once the cash is inserted and the kiosk sends the crypto, the transfer is final. If you are still at the machine, tell the operator immediately; some can pause a pending transaction, but time is critical."
      },
      {
        "q": "The caller said police would arrest me if I didn't pay by Bitcoin ATM — is that real?",
        "a": "No. Police never collect bail, fines or investigation payments through a Bitcoin ATM or a crypto wallet. Hang up and call the police's official number."
      },
      {
        "q": "What should I do after depositing at a Bitcoin ATM for a scammer?",
        "a": "Keep the receipt, call the machine operator's support line, and report to the police with the receipt, wallet address and transaction hash. If the caller impersonated an exchange or bank, report to that institution's fraud team too."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-gift-card-steam-code-payment.html",
        "t": "Gift card / Steam code payment scam",
        "d": "The other untraceable payment request scammers use."
      },
      {
        "h": "/qa/crypto-scam-police-prosecutor-safety-account.html",
        "t": "Fake police / safe account scam",
        "d": "The script that most often sends victims to a Bitcoin ATM."
      },
      {
        "h": "/qa/crypto-scam-remote-access-screen-share-security.html",
        "t": "Remote access security scam",
        "d": "Another call-based scam that targets exchange and bank accounts."
      }
    ]
  },
  {
    "slug": "crypto-scam-fake-kyc-deposit-unlock",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Fake Exchange",
    "question": "A site says my account is frozen and I must deposit to complete KYC — is that real?",
    "shortQ": "No: KYC identity verification is free on every legitimate exchange and is done inside the exchange's own app or website — a site or 'agent' that says your account is frozen and demands a crypto deposit to 'verify', 'unlock' or 'complete KYC' is running a fake platform, and the deposit goes to the scammer with no account behind it; if it is your real exchange, open its app yourself and check",
    "title": "Fake KYC Deposit to Unlock Account: Scam Signs | AutoCat",
    "desc": "Real exchanges verify identity for free inside their own app. A site demanding a crypto deposit to unlock KYC, release funds or verify an account is a fake platform scam.",
    "keywords": "kyc deposit scam, exchange account frozen pay to unlock, fake kyc verification fee, unlock account deposit crypto scam, verification fee exchange scam, fake exchange kyc",
    "lede": "Identity verification is a routine step, not a payment. Every legitimate exchange asks for documents, a selfie and sometimes proof of address inside its own logged-in app; none charges a crypto deposit or asks you to send USDT to a wallet to complete KYC. Scammers build fake exchange pages that look like a real platform, show a large balance and then block withdrawals behind a 'KYC verification deposit'.",
    "short": [
      {
        "b": "KYC is free and inside the exchange.",
        "t": "Uploading an ID and selfie happens in the exchange's app or website after you log in; no legitimate venue charges for it or asks you to send crypto to a wallet."
      },
      {
        "b": "The 'frozen account' page is fake.",
        "t": "The site, dashboard and balance belong to the scammer; the deposit requirement is invented to extract one more payment before the platform disappears."
      },
      {
        "b": "Verify with your own exchange.",
        "t": "If you have a real account, open its official app or type its address and check notifications; if the message came from an email, a DM or a site you reached from a link, it is phishing."
      }
    ],
    "blocks": [
      {
        "h": "How the fake KYC page works",
        "p": [
          "The victim is led to a platform through a relationship (dating, a 'mentor'), an ad or a job. After depositing, the dashboard shows profits; when the victim tries to withdraw, a notice says the account is 'under KYC' or 'frozen for security' and requires a verification deposit (often 10–30% of the balance) paid in crypto. After paying it, another notice demands a 'tax' or 'anti-money-laundering deposit'. The account never unlocks.",
          "Another version is an email or SMS that claims the exchange is updating KYC and links to a lookalike site that asks for the login, the ID and then a payment. The real exchange is unrelated; the link goes to a phishing page that collects credentials and documents. A genuine exchange never asks for KYC through an email link."
        ],
        "table": {
          "head": [
            "What the message says",
            "Reality",
            "What to do"
          ],
          "rows": [
            [
              "'Pay a verification deposit to unlock your account'",
              "Fake platform",
              "Do not pay; there is no balance"
            ],
            [
              "'KYC fee 0.1 ETH to this address'",
              "Scam",
              "No legitimate exchange charges a crypto KYC fee"
            ],
            [
              "Email link 'complete your KYC now'",
              "Phishing",
              "Open the exchange app, not the link"
            ],
            [
              "An 'agent' in chat asks for documents and deposit",
              "Fake support",
              "Real support is inside the exchange's site"
            ],
            [
              "Your real exchange app shows a notice",
              "Genuine review",
              "Follow it inside the app; it is free"
            ]
          ]
        }
      },
      {
        "h": "Checking with the real exchange",
        "p": [
          "Open the exchange's official app you already use, or type its address yourself, and look at the notification centre or Verification page. If the exchange genuinely needs something, the request appears there and asks for documents or a selfie, never a deposit to a wallet. Contact support only through the app or the official website's help page; do not use phone numbers or links from the message.",
          "If you do not have an account on the named exchange, the site is a fake. If the message came from a platform where you deposited funds, treat the whole platform as a scam: stop paying, record the site URL, wallet addresses and transaction hashes, and report to the police and your bank or card issuer. If the deposit was from another exchange, contact that exchange's fraud team."
        ],
        "code": {
          "lines": [
            "# fake KYC unlock check:",
            "#   1) open the exchange app YOU use — or type its URL",
            "#   2) does the real account show a notice / freeze?",
            "#        - real notice: follow it in the app; documents only",
            "#        - no notice: the message/site is fake",
            "#   3) KYC is free; never send crypto to verify identity",
            "#   4) never enter login/seed/ID on a page from an email/DM",
            "",
            "# if you already paid:",
            "#   5) stop paying — the next demand (tax, AML, upgrade)",
            "#      is the same scam",
            "#   6) keep URLs, chats, wallet addresses, tx hashes",
            "#   7) report to police and your bank/card issuer"
          ]
        }
      },
      {
        "h": "Distinguishing real KYC from the scam",
        "p": [
          "A genuine exchange KYC asks for a government ID, a liveness selfie and sometimes a proof of address; it may limit withdrawals until verified, but it does not charge you in crypto. It also happens on the exchange's own domain, the one in your bookmark. A 'KYC agent' on Telegram, WhatsApp or email is not part of that process.",
          "If a real exchange's review is taking time, that is normal and separate from any payment request. Contact its official support if the review is stuck; a request for money to speed up KYC is a sign you are talking to a scammer."
        ],
        "ul": [
          "<b>KYC is free.</b> No legitimate exchange charges a crypto deposit for identity verification.",
          "<b>Inside the app only.</b> Verify through the exchange's own logged-in site or app, never an email link.",
          "<b>Stop paying if asked.</b> A verification deposit is the start of a chain of fees, not the end of a review.",
          "<b>Report with records.</b> Site URLs, wallet addresses, transaction hashes and chats for the police and bank."
        ],
        "warn": "An email or SMS saying your exchange account is frozen and linking to a KYC page can be a phishing site that collects your password and ID. Open the exchange app yourself; if the notice is not there, it is not from the exchange."
      }
    ],
    "faq": [
      {
        "q": "Does a crypto exchange charge a fee to complete KYC?",
        "a": "No. Identity verification is free on legitimate exchanges and happens inside the exchange's own app or website. Any demand for a crypto deposit to complete KYC or unlock an account is a scam."
      },
      {
        "q": "My exchange account is frozen for KYC — what do I do?",
        "a": "Open the exchange's official app and check its verification page. If a genuine review asks for documents or a selfie, upload them there for free. If a site or caller demands a crypto payment, it is a fake."
      },
      {
        "q": "A link in an email asked me to re-verify KYC — should I click it?",
        "a": "No. Open the exchange app or type its address yourself. Email links lead to phishing pages that collect your password and ID."
      },
      {
        "q": "I already paid the verification deposit — can I recover it?",
        "a": "Stop paying; further demands are the scam continuing. Keep the site URL, chat, wallet addresses and transaction hashes, and report to the police and your bank. Crypto sent to a scammer's wallet is usually not recoverable."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-staking-platform-withdrawal-fee.html",
        "t": "Fake staking platform withdrawal fee",
        "d": "The same unlock-by-fee trap on a fake investment platform."
      },
      {
        "h": "/qa/crypto-scam-task-like-subscribe-deposit.html",
        "t": "Task job deposit scam",
        "d": "Another fake dashboard that blocks withdrawals behind fees."
      },
      {
        "h": "/qa/crypto-google-search-ad-fake-wallet-site.html",
        "t": "Search-ad fake wallet site",
        "d": "How a fake exchange or wallet page is reached from a search ad."
      }
    ]
  },
  {
    "slug": "crypto-scam-mev-bot-frontrun-code",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Bot Code",
    "question": "Is the 'MEV bot' or 'front-running bot' code on YouTube and GitHub a scam?",
    "shortQ": "The 'free MEV / arbitrage bot' scripts shared in videos, Telegram groups and GitHub repos are almost always backdoors: the code calls an attacker-controlled contract or withdraw function that sweeps the funds you deposit for gas, or contains malware that steals your wallet — never run or fund code you did not write or verify.",
    "title": "MEV Bot / Front-Run Bot Code on YouTube: Scam | AutoCat",
    "desc": "MEV bot scripts from videos and repos often contain a hidden withdraw or backdoor that sweeps the ETH you fund for gas. Never deploy or fund code a video told you to run.",
    "keywords": "mev bot scam, front running bot code scam, arbitrage bot github scam, mev bot youtube scam, solidity bot steals funds, flash loan bot scam",
    "lede": "The pitch: a 'MEV bot' or 'flash loan arbitrage bot' that watches the mempool for profitable trades and earns the owner thousands a day — just copy the Solidity code into Remix, deploy it, and send a small amount of ETH for gas. The code is written to look like an arbitrage bot, with comments and functions that seem to find profit, but it contains a function the deployer controls that sends the contract's balance to the attacker.",
    "short": [
      {
        "b": "The contract has a hidden owner drain.",
        "t": "The code includes a withdraw or start function tied to the video author's address; once you fund the contract for gas, the attacker calls it and takes the balance. The 'profit' numbers are written to look plausible."
      },
      {
        "b": "The video author profits from you.",
        "t": "There is no bot. The video, the repo and the Telegram 'support' are all part of the funnel; the 'gas' you send is the actual target, sometimes a few hundred dollars or more."
      },
      {
        "b": "Real MEV is institutional.",
        "t": "Profitable MEV is done by professional teams with private mempools and low-latency infrastructure; a copied contract from a video does not compete, and no stranger shares a money printer on YouTube."
      }
    ],
    "blocks": [
      {
        "h": "How the malicious contract works",
        "p": [
          "The code is often a long Solidity contract with plausible names: 'findNewContracts', 'start', 'withdraw', 'pancakeCall', 'uniswapV2Call'. It may include an external address hard-coded as the owner or a 'profit receiver'. When you deploy it with Remix and send it ETH for the 'gas' the video says to deposit, the attacker calls the drain function from the owner address and the contract's balance goes to them. In some versions the code calls an external contract at an address the attacker controls.",
          "The video explains the setup step by step and shows a fake balance growing in a wallet, with comments saying others earned; the Telegram group is bots. Other variants are Python or Node.js scripts that ask you to paste your private key or connect a wallet to a 'bot dashboard', or install malware that steals your seed phrase and session cookies."
        ],
        "table": {
          "head": [
            "What the video / repo asks",
            "What actually happens",
            "Red flag"
          ],
          "rows": [
            [
              "'Copy this code into Remix and deploy'",
              "Contract has an owner drain function",
              "Code from a video with a 'profit receiver'"
            ],
            [
              "'Send 0.5 ETH to start the bot'",
              "Attacker withdraws it via owner function",
              "Funding a contract a video gave you"
            ],
            [
              "'Paste your private key into the bot'",
              "Wallet is emptied",
              "Any request for a private key or seed"
            ],
            [
              "'Download this bot and run it'",
              "Infostealer malware",
              "Downloading executables from a video link"
            ],
            [
              "'Connect your wallet to the dashboard'",
              "Drainer page",
              "A bot that needs a wallet connection"
            ],
            [
              "Professional MEV / arbitrage",
              "Not a YouTube tutorial",
              "No one gives away a profitable strategy"
            ]
          ]
        }
      },
      {
        "h": "Checking code before you trust it",
        "p": [
          "If you are learning Solidity, run code only in a test environment with test funds. Before deploying anything that holds real funds, read every function, look for addresses you do not recognise, and search for patterns like 'owner withdraw', 'selfdestruct', hard-coded receiver addresses, or calls to external contracts at unknown addresses. A contract that claims to make money usually has a single beneficiary set by the deployer.",
          "For real trading bots, use reputable open-source tools you or a trusted community audited, keep them on an exchange account with a trading-only API key (no withdrawal), and accept that they can lose money. If someone says 'free money, just follow the steps', the only guaranteed profit is theirs."
        ],
        "code": {
          "lines": [
            "# red flags in 'free bot' code:",
            "#   - hard-coded address in a withdraw/owner function",
            "#   - external call to an unknown contract address",
            "#   - a 'profit receiver' you did not set yourself",
            "#   - asks you to paste a private key or seed phrase",
            "#   - tells you to deposit ETH 'for gas' to the contract",
            "#   - download links to executables or Telegram 'support'",
            "",
            "# before deploying any contract with real funds:",
            "#   - read every function yourself or get an audit",
            "#   - test on a testnet with test funds only",
            "#   - check every external address on the explorer",
            "",
            "# no YouTube/Telegram 'bot' is giving you free money"
          ]
        }
      },
      {
        "h": "If you already deployed and funded the contract",
        "p": [
          "If the funds are already swept, the transfer is final; report the attacker's address to the block explorer and the police. Do not send more ETH 'to cover the gas for withdrawal' — those follow-up requests are the same scam. If you pasted a private key or seed phrase, create a new wallet immediately and move any remaining assets.",
          "If you imported the contract into a wallet or approved it, revoke the approvals from the contract and move funds to a clean wallet. If you ran a downloaded script, treat the computer as compromised and reinstall the operating system after moving wallet funds from a clean device."
        ],
        "ul": [
          "<b>No free money.</b> A stranger sharing profitable MEV code on YouTube is selling your deposit to themselves.",
          "<b>Read every function.</b> Hard-coded addresses and owner drains are the tell.",
          "<b>Testnet only.</b> Learn with test funds, never real ETH, on code from a video.",
          "<b>After a drain: revoke, new wallet.</b> Move funds from a clean device; report the address."
        ],
        "warn": "A follow-up message saying you must send more ETH to 'unlock' or 'withdraw' the bot's profit is the same scam continuing. There is no profit in the contract; only the attacker's withdraw function."
      }
    ],
    "faq": [
      {
        "q": "Is the MEV bot code from a YouTube video safe?",
        "a": "Almost never. The code typically includes an owner-only withdraw function that sweeps the ETH you deposit for gas to the video author. Do not deploy or fund contracts shared in videos or Telegram."
      },
      {
        "q": "How does the MEV bot scam steal my money?",
        "a": "You copy the contract, deploy it and send ETH for gas. The contract has a function the attacker controls from their address that transfers the contract's balance to them. The advertised profit is fictional."
      },
      {
        "q": "Can I make money running a real arbitrage bot?",
        "a": "Real MEV and arbitrage are competitive, require professional infrastructure and can lose money. No one shares a profitable strategy for free on YouTube; a stranger offering one is after your deposit."
      },
      {
        "q": "I already deployed the contract and sent ETH — what now?",
        "a": "The swept funds are final on-chain. Do not send more ETH for 'withdrawal gas'; report the attacker's address to the police. If you shared a private key or seed, move remaining assets to a new wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-arbitrage-bot-guaranteed-profit.html",
        "t": "Arbitrage bot guaranteed profit",
        "d": "The platform version of the same impossible-returns pitch."
      },
      {
        "h": "/qa/crypto-sec-clickfix-fake-captcha-command.html",
        "t": "Fake CAPTCHA paste-command malware",
        "d": "Another 'paste this code to run' trick that steals wallets."
      },
      {
        "h": "/qa/crypto-scam-cloud-mining-daily-returns.html",
        "t": "Cloud mining daily returns",
        "d": "Another product promising fixed daily profit from a machine."
      }
    ]
  },
  {
    "slug": "crypto-scam-rug-pull-liquidity-locked-presale",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Rug Pull",
    "question": "A presale token says its liquidity is locked — how do rug pulls still happen?",
    "shortQ": "A 'liquidity locked' badge is not a guarantee: locks can be fake, short or owned by the developer, and the dev can still dump a large minted supply, use freeze or blacklist functions or drain via a mint authority — check on-chain whether the LP is burned or locked long-term, whether mint and freeze authorities are revoked, and how concentrated the supply is.",
    "title": "Rug Pull With 'Locked Liquidity': How It Still Happens | AutoCat",
    "desc": "A locked-liquidity claim can be fake, short-term or bypassed through mint, freeze or blacklist functions and dev-wallet dumps. Check LP burn, authorities and top holders on-chain.",
    "keywords": "rug pull locked liquidity, presale token scam, liquidity locked still rug pull, fake liquidity lock, crypto rug pull signs, token presale scam",
    "lede": "The rug pull is a token launch where the creators pull the value out of the market and leave buyers with worthless tokens. The 'liquidity locked' badge is supposed to prevent the simplest version — removing the pool — so scammers have moved to other levers: a lock whose unlock date is near or controlled by the team, a developer wallet holding most of the supply, a mint function that prints more tokens, a freeze or blacklist that blocks selling, or a separate pool they can drain. The badge on a website is a marketing claim; the chain is the evidence.",
    "short": [
      {
        "b": "The lock may not be what it says.",
        "t": "Liquidity can be locked with the developer as the lock owner, for a short period, or on a fake locker contract; and a lock on one pool does not stop a team from selling its own tokens."
      },
      {
        "b": "Authorities and supply are the other levers.",
        "t": "If the mint authority is not revoked, more tokens can be printed and sold; a freeze authority or blacklist can stop holders from selling; a dev wallet with a large share can dump on any momentum."
      },
      {
        "b": "Check the chain, not the website.",
        "t": "Verify the LP burn/lock on a locker or explorer, the mint and freeze authority status, holder distribution and whether the token is a honeypot by simulating a sell."
      }
    ],
    "blocks": [
      {
        "h": "How a 'locked' token still gets rugged",
        "p": [
          "On an EVM chain the developer adds liquidity to a DEX and locks the LP tokens in a locker contract. If the locker lets the owner withdraw after a short period, or the same address holds the majority of supply, the developer can dump. Some tokens include a transfer tax that can be changed to 99%, a blacklist or pause function that blocks selling, or an unlimited mint that dilutes holders to zero. On Solana the same roles appear as mint authority (print more), freeze authority (freeze holders' accounts) and a large concentrated supply.",
          "A presale adds another layer: buyers send funds to a contract or wallet before the token launches, with no guarantee the team will add the promised liquidity or distribute the tokens. After the token lists, the team's own wallets sell into the first wave of buyers, and the pool price collapses. The 'audit' or 'KYC' badges on the site are often bought or copied from another project."
        ],
        "table": {
          "head": [
            "Claim on the website",
            "What to verify on-chain",
            "Where a rug still happens"
          ],
          "rows": [
            [
              "'Liquidity locked for 1 year'",
              "Locker contract, owner, unlock date, LP amount",
              "Lock owned by dev; short lock; lock can be edited"
            ],
            [
              "'Ownership renounced'",
              "Contract owner field, mint/freeze authority",
              "Hidden role or privileged function elsewhere"
            ],
            [
              "'Audited'",
              "Who audited; read the report yourself",
              "Paid/vanity audit; report ignores mint or transfer tax"
            ],
            [
              "'Fair launch, no presale'",
              "Holder distribution and dev wallet",
              "Dev buys own token at launch in many wallets"
            ],
            [
              "'Community-driven'",
              "Largest holder percentage",
              "Team holds 50%+ through multiple wallets"
            ]
          ]
        }
      },
      {
        "h": "The checks to run before buying a presale or new token",
        "p": [
          "Look up the token's contract or mint on a block explorer: who holds the supply, whether the mint authority is revoked and the freeze authority is none, and whether the LP tokens are burned or held by a real locker with a long unlock. Simulate a sell of your intended amount on a honeypot checker or a DEX quote to see if the token can be sold and what the tax is. Read the token's code or use a reputable scanner for mint, pause, blacklist or high-tax functions.",
          "Treat a presale with caution: the funds leave your wallet before the token exists, and there is no market to sell into if it never launches. Use only small amounts you can lose, never connect your main wallet, and review the project's communication for realistic timelines instead of 'guaranteed 100x'."
        ],
        "code": {
          "lines": [
            "# rug-pull checks before buying a new token:",
            "#   EVM:",
            "#     - LP tokens burned or locked in a real locker (long unlock)",
            "#     - owner renounced or no privileged mint/blacklist functions",
            "#     - largest holder share and dev wallet share",
            "#     - try a DEX quote / honeypot simulator for a sell",
            "#   Solana:",
            "#     - mint authority revoked, freeze authority none",
            "#     - large-wallet % (team cluster), LP burned",
            "#     - Jupiter quote / sell simulation works",
            "",
            "# presale red flags:",
            "#   - 'guaranteed returns' or 'guaranteed listing price'",
            "#   - funds sent to a personal wallet address",
            "#   - no locked liquidity proof / no contract audit",
            "#   - team anonymous + huge supply concentration"
          ]
        }
      },
      {
        "h": "If the rug happens or you suspect one",
        "p": [
          "Sell whatever you can immediately if a market still exists; if the token is a honeypot the sell will fail. Report the token and the team's addresses to the exchange or DEX listing sites, block explorers and the police. There is no way to reverse a DEX trade or a mint, and messages promising to 'recover' stolen funds are scams aimed at the people who just lost money.",
          "Learn the pattern so the next presale is not another loss: most rugs are visible in the holder list, the authority fields or the sell simulation before the purchase. A project that hides these facts or calls them FUD is telling you what to look at."
        ],
        "ul": [
          "<b>Lock is not enough.</b> Check who owns the lock and whether mint/freeze roles still exist.",
          "<b>Simulate a sell.</b> Honeypot and tax checks reveal tokens you cannot exit.",
          "<b>Watch holders.</b> A concentrated team supply can dump on any rise.",
          "<b>Small, non-main wallet.</b> If you take a presale risk, limit it to what you can lose."
        ],
        "warn": "A 'presale' that sends your funds to a personal wallet address with only a website promise has no contract protecting you. Anyone can copy an audit badge or a liquidity-lock screenshot; verify the underlying contract and locker on-chain."
      }
    ],
    "faq": [
      {
        "q": "If liquidity is locked, can a token still be a rug pull?",
        "a": "Yes. The lock may be short or owned by the developer, or the team can rug through mint authority, a freeze/blacklist function, a large dev wallet dumping, or a presale that never delivers. Verify the lock and the contract on-chain."
      },
      {
        "q": "How do I check if a token is a rug pull before buying?",
        "a": "Check the contract on an explorer: LP burned or locked with a long unlock, mint and freeze authorities revoked, top holder concentration, and whether a sell simulation works. Avoid tokens that tell you not to check."
      },
      {
        "q": "Are presale tokens always scams?",
        "a": "Not all, but presales carry high risk because you pay before the token exists and no contract guarantees delivery. Treat unverified presales as gambling with money you can afford to lose."
      },
      {
        "q": "Why can't I sell a token after a rug pull?",
        "a": "Some rugs are honeypots that block sells through contract code, while others rely on removing liquidity so there is no buyer. Either way, the funds are usually unrecoverable; report the addresses and the token to the platforms and the police."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-honeypot-token-cannot-sell.html",
        "t": "Honeypot token cannot be sold",
        "d": "How tokens block selling and how to check before buying."
      },
      {
        "h": "/qa/solana-freeze-authority-honeypot-risk.html",
        "t": "Solana freeze authority risk",
        "d": "What a retained freeze authority lets a Solana token team do."
      },
      {
        "h": "/glossary/rug-pull.html",
        "t": "Rug pull glossary entry",
        "d": "The vocabulary of liquidity pulls and token exits."
      }
    ]
  },
  {
    "slug": "crypto-scam-honeypot-token-cannot-sell",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Honeypot",
    "question": "Why can I buy this token but not sell it — is it a honeypot?",
    "shortQ": "Yes, if the token can be bought but every sell fails or returns almost nothing: a honeypot contract blocks transfers from wallets other than the owner's, sets a 99% sell tax, blacklists addresses or keeps a freeze authority — before buying, simulate a small sell or use a honeypot checker and scan for mint, freeze, blacklist and changeable tax functions.",
    "title": "Honeypot Token: Can Buy But Can't Sell — Why | AutoCat",
    "desc": "A honeypot token lets you buy but blocks selling through a hidden transfer condition, 99% tax, blacklist or freeze authority. Simulate a sell and check the contract before buying.",
    "keywords": "honeypot token, can't sell token, can buy but not sell crypto, honeypot checker, token sell blocked, scam token cannot sell",
    "lede": "A honeypot is a token whose contract makes buying easy and selling impossible. The creator lets the price rise on buyers' purchases, holds the liquidity, and when a holder tries to sell the transfer reverts or is taxed nearly to zero. The victim is left with a token they cannot turn back into the money they put in. The trap is written into the contract code, so it shows up in tests before you buy.",
    "short": [
      {
        "b": "The sell condition is in the code.",
        "t": "The transfer function may check whether the sender is the owner, a whitelisted market maker, or whether the sell amount exceeds a hidden threshold, and revert otherwise."
      },
      {
        "b": "Tax and freeze do the same job legally.",
        "t": "A 99% sell tax or a blacklist that blocks your address leaves the token but keeps almost no value; on Solana a retained freeze authority can freeze your token account."
      },
      {
        "b": "Simulate a sell before buying.",
        "t": "Honeypot checkers or a DEX sell quote on a small amount reveal a token you cannot exit; do this from a secondary wallet, not your main one."
      }
    ],
    "blocks": [
      {
        "h": "How honeypots are built",
        "p": [
          "On Ethereum-style chains the token's transfer function can contain conditions: allow transfers if the sender is the owner or a listed router, block if the sender is not a whitelisted address, or apply a fee of 90-99% when selling while buying is free. The tax could be set high by the owner after launch. Some contracts switch behaviour after a certain block or number of trades. On Solana, a Token-2022 mint can carry a transfer hook or freeze authority that blocks sales, or a token may have its liquidity pool controlled by the creator.",
          "The project's website often shows a chart rising and a lively Telegram group. Early buyers post small wins; the pool is funded by victims. When you try to sell, the DEX router shows an error, the transaction fails, or you receive almost nothing. Even a legitimate-looking contract can hide these roles behind a proxy or a separate owner contract."
        ],
        "table": {
          "head": [
            "What you see when selling",
            "Mechanism",
            "Check before buying"
          ],
          "rows": [
            [
              "Transaction reverts / 'transfer failed'",
              "Blacklist or sell condition in contract",
              "Honeypot checker / code scan"
            ],
            [
              "You receive 1-10% of the value",
              "99% sell tax set by owner",
              "Read tax settings; check if owner can change tax"
            ],
            [
              "Only owner can sell",
              "Whitelist / approval function",
              "Simulate a sell from a fresh wallet"
            ],
            [
              "Token freezes after some trades",
              "Owner pause or blacklist function",
              "Check for pause/blacklist functions"
            ],
            [
              "Solana token account frozen",
              "Mint freeze authority",
              "Check mint authority and freeze authority on explorer"
            ]
          ]
        }
      },
      {
        "h": "Running the sell test properly",
        "p": [
          "Use a honeypot detector or the DEX's sell quote for a small amount from a wallet that holds only that token. A real quote or successful small sell tells you the token can exit; a failing transaction or a quote that returns near zero tells you it is a trap. Do not test from the wallet that holds your main funds, and do not approve unlimited allowance to an unknown router while testing.",
          "Read the token's authority state on the explorer: on EVM, the contract owner and whether mint, blacklist, pause or tax functions exist; on Solana, mint authority and freeze authority revoked and top holders' concentration. A token with a retained owner that can blacklist addresses or change tax to 100% is a risk even if it sells today."
        ],
        "code": {
          "lines": [
            "# before buying — honeypot checks:",
            "#   1) honeypot detector / sell simulation from a fresh wallet",
            "#   2) DEX sell quote for a small amount — does it return ~value?",
            "#   3) contract: owner, mint, blacklist, pause, tax functions",
            "#   4) is the sell tax changeable by the owner?",
            "#   5) Solana: mint authority revoked? freeze authority none?",
            "#   6) large-wallet % and LP status",
            "",
            "# if you only test, never use your main wallet",
            "# and never approve unlimited allowances on unknown contracts"
          ]
        }
      },
      {
        "h": "If you already bought a honeypot token",
        "p": [
          "There is usually no way to sell; do not pay a 'recovery' fee to anyone who claims they can unlock a honeypot. Some honeypots have a window when selling becomes possible (for example after the owner unlocks the trading toggle) or a hidden whitelist; check the contract code with an explorer scanner, but assume the funds are lost. Do not send more money to 'average down' or to 'activate selling'.",
          "Report the token and the creator addresses to the DEX listing site, the block explorer and the police. In future, treat any 'buy now before it's too late' token without a sell simulation as a scam."
        ],
        "ul": [
          "<b>Sell simulation first.</b> If a small sell fails, do not buy.",
          "<b>Read the contract functions.</b> Blacklist, pause, mint and changeable tax are red flags.",
          "<b>Solana authorities.</b> Mint and freeze authority revoked is the baseline for a fair token.",
          "<b>No recovery fees.</b> No service can unlock a honeypot contract for you."
        ],
        "warn": "A token whose website says 'sell tax is 0%' can still have a hidden blacklist or owner-changeable tax. Only a sell simulation or verified contract scan shows what the code actually does."
      }
    ],
    "faq": [
      {
        "q": "What is a honeypot token?",
        "a": "A token whose contract allows buying but blocks or heavily taxes selling. The creator collects the buyers' money through the liquidity pool and holders cannot exit."
      },
      {
        "q": "How can I check if a token is a honeypot before buying?",
        "a": "Run a honeypot checker or simulate a small sell from a fresh wallet, and read the contract for blacklist, pause, mint, freeze and changeable tax functions. On Solana check that mint and freeze authorities are revoked."
      },
      {
        "q": "I bought a token I can't sell — can I get the money back?",
        "a": "Usually not. A honeypot's sell block is in the contract code and transfers are final. Do not pay recovery fees; report the token and team addresses to the DEX and the police."
      },
      {
        "q": "Does a 99% sell tax count as a honeypot?",
        "a": "In effect, yes. The token can technically be sold but almost all its value is taken by the contract, leaving holders with the same loss as a blocked sell."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-rug-pull-liquidity-locked-presale.html",
        "t": "Rug pull with locked liquidity",
        "d": "How a project can pull value even after a liquidity lock."
      },
      {
        "h": "/qa/solana-freeze-authority-honeypot-risk.html",
        "t": "Solana freeze authority",
        "d": "Why a retained freeze authority can freeze a holder's tokens."
      },
      {
        "h": "/qa/solana-token-2022-permanent-delegate-risk.html",
        "t": "Token-2022 permanent delegate",
        "d": "A Token-2022 extension that gives a third party control over transfers."
      }
    ]
  },
  {
    "slug": "crypto-scam-ponzi-mlm-matrix",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Ponzi Schemes",
    "question": "How do I spot a crypto Ponzi or MLM 'matrix' scheme?",
    "shortQ": "Three signs repeat: a fixed daily or weekly return with no real business behind it, recruitment rewards where income depends on bringing in new people, and withdrawals that work only for small early amounts before fees or delays appear — a crypto 'matrix' or 'level' scheme is a pyramid that collapses when recruitment slows and most participants lose.",
    "title": "Crypto Ponzi and MLM Matrix Schemes: Warning Signs | AutoCat",
    "desc": "Crypto Ponzi and MLM matrix schemes promise fixed returns paid from new members' deposits and reward recruitment. They collapse when new money slows; most participants lose.",
    "keywords": "crypto ponzi scheme, mlm crypto matrix, crypto pyramid scheme signs, guaranteed daily return ponzi, matrix scheme crypto scam, online mlm crypto scam",
    "lede": "A Ponzi scheme pays earlier investors with money from later ones; a pyramid or MLM scheme does the same and adds a recruitment structure where income comes from the people you bring in. Crypto adds a slick app and a whitepaper, but the mechanics are old. The scheme runs until the inflow of new deposits slows, then the payout stops and the operators disappear with what remains.",
    "short": [
      {
        "b": "The return has no source.",
        "t": "A real business explains how it earns money; a Ponzi pays a fixed percentage with no revenue, so the only source is new deposits — which makes collapse certain."
      },
      {
        "b": "Recruitment is the product.",
        "t": "If your earnings come mainly from recruiting downlines and reaching 'levels' or 'ranks', it is a pyramid. Products, if any, are a cover for the money flow."
      },
      {
        "b": "Withdrawals give it away.",
        "t": "Small early withdrawals work to build trust; large ones face 'fees', 'queues', 'minimum lock periods' or 'system upgrades', and the platform vanishes when new money slows."
      }
    ],
    "blocks": [
      {
        "h": "How a crypto matrix or MLM scheme is structured",
        "p": [
          "The pitch promises a 'matrix' where each new member pays a fee that is distributed up the levels to recruiters, combined with a 'trading bot' or 'mining' that supposedly generates a fixed daily return. Participants are encouraged to recruit: the more downlines, the higher the rank and payout. The scheme may present a token or a 'staking pool' as the product, but the token price and the returns are sustained by new members' money.",
          "Variants include 'staking' platforms promising 1–3% daily, 'arbitrage pools', 'AI trading funds' and 'community payout' schemes. The website shows a dashboard and referral links; a Telegram group celebrates payouts. Early joiners may profit by recruiting enough people; the majority at the bottom lose everything when the inflow slows."
        ],
        "table": {
          "head": [
            "Feature",
            "Ponzi / MLM sign",
            "Real business"
          ],
          "rows": [
            [
              "Fixed daily return %",
              "Paid from new deposits",
              "Revenue varies with the market"
            ],
            [
              "Recruit to unlock higher earnings",
              "Pyramid structure",
              "No recruitment payments"
            ],
            [
              "Rank / level / matrix",
              "Downline compensation",
              "Product sales to outside customers"
            ],
            [
              "Withdrawal fee / queue / lock",
              "Broken at the end",
              "Normal refund terms"
            ],
            [
              "Who profits early",
              "Founders and early recruiters",
              "No guaranteed winners"
            ],
            [
              "Whitepaper with no real revenue",
              "Money's source is the next deposit",
              "Audited revenue model"
            ]
          ]
        }
      },
      {
        "h": "Testing whether a scheme is a Ponzi",
        "p": [
          "Ask where the yield comes from. If the answer is 'trading', 'arbitrage', 'AI' or 'staking rewards' without audited, verifiable accounts and on-chain transparency, then the return is funded by deposits. Look at the payout flow: if it depends on recurring membership fees and recruitment bonuses, it is a pyramid. Search the company name and founders for regulatory warnings; many jurisdictions list known schemes.",
          "Since these schemes are sold to friends and family, apologise to no one for saying no. A 'guaranteed' return above what regulated bonds or lending offer is a red flag on its own. Do not borrow money, use retirement funds or recruit relatives to 'get in early'."
        ],
        "code": {
          "lines": [
            "# Ponzi / MLM checklist:",
            "#   - promised fixed % daily/weekly? -> likely ponzi",
            "#   - income depends on recruiting others? -> pyramid",
            "#   - no audited business earning the yield? -> ponzi",
            "#   - withdrawal blocked by fees/queues/locks? -> collapsing",
            "#   - pressure to 'get in early' and recruit family? -> scam",
            "",
            "# how to verify:",
            "#   - check regulators' warning lists for the name/founders",
            "#   - demand audited financials and on-chain proof of reserves",
            "#   - if you cannot find where the money comes from, it is from",
            "#     the next person's deposit"
          ]
        }
      },
      {
        "h": "If you or someone you know is involved",
        "p": [
          "If the platform still allows withdrawals, try to take out your original deposit in small amounts; do not recruit anyone to 'unlock' a level or pay a fee. Once withdrawals stop, keep evidence of deposits, wallet addresses, transaction hashes, the website and chat logs, and report to the police and the regulator. Bank or card payments may be reversible if reported quickly.",
          "Explain to family members in the scheme that early payouts are funded by their friends' and downlines' deposits, and that continuing to recruit extends the loss to people they know. Do not pay a 'tax' or 'upgrade' when withdrawals freeze — that is the final stage where the operators collect more before the platform disappears."
        ],
        "ul": [
          "<b>Follow the money source.</b> If the yield has no audited revenue, it comes from new deposits.",
          "<b>Recruitment = pyramid.</b> Income from downlines is the defining feature.",
          "<b>Withdrawals tell the truth.</b> Fees and queues before payout are the collapse beginning.",
          "<b>Report early.</b> Police and regulators for crypto; bank or card issuer for fiat payments."
        ],
        "warn": "A 'guaranteed daily return' plus a referral matrix is a Ponzi and pyramid scheme, not an investment. Getting in early does not make it safe, and recruiting friends makes them the next victims."
      }
    ],
    "faq": [
      {
        "q": "How can I tell a crypto Ponzi scheme from a real investment?",
        "a": "A Ponzi promises a fixed return with no verified revenue source and pays early withdrawals with new deposits. A real investment has variable returns from an auditable business. Recruitment-based income makes it a pyramid."
      },
      {
        "q": "Are MLM crypto matrix schemes legal?",
        "a": "Pyramid schemes where income comes mainly from recruitment rather than product sales are illegal in many countries. Even where the legal form is vague, the money structure collapses when recruitment slows."
      },
      {
        "q": "The platform is still paying withdrawals — should I put more in?",
        "a": "No. Early withdrawals are funded by new deposits to build trust. A scheme that pays now will stop when inflow slows; take out what you can and do not recruit anyone."
      },
      {
        "q": "I already lost money in a crypto Ponzi — what can I do?",
        "a": "Keep records of deposits, wallet addresses, transaction hashes and chats, and report to the police and the regulator. For bank or card payments, contact the issuer quickly about a chargeback; crypto transfers are usually not recoverable."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-cloud-mining-daily-returns.html",
        "t": "Cloud mining daily returns",
        "d": "A common cover story for a fixed-return Ponzi."
      },
      {
        "h": "/qa/crypto-scam-whatsapp-telegram-vip-signal-group.html",
        "t": "VIP signal group pump scam",
        "d": "How recruitment-based groups push members into pump-and-dump trades."
      },
      {
        "h": "/qa/crypto-fake-staking-platform-withdrawal-fee.html",
        "t": "Fake staking platform withdrawal fee",
        "d": "The withdrawal-fee stage that marks a scheme's collapse."
      }
    ]
  },
  {
    "slug": "crypto-scam-escrow-service-third-party",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Fake Escrow",
    "question": "A trader in Telegram suggests a 'trusted escrow' middleman — is that safe?",
    "shortQ": "Almost never: in a private crypto deal the 'trusted escrow' is usually the scammer's second account or a fake site they control, so the buyer, seller or escrow can vanish together — use the escrow built into a P2P exchange or marketplace, or a well-known audited on-chain escrow, and never send funds to a chat 'middleman' wallet.",
    "title": "Telegram 'Trusted Escrow' Middleman: Scam Risk | AutoCat",
    "desc": "In private crypto trades the suggested 'trusted escrow' is often the scammer's own account or fake site. Use the escrow built into a P2P exchange or a known audited on-chain escrow.",
    "keywords": "telegram escrow scam, trusted middleman crypto, fake escrow service, p2p escrow scam, third party escrow crypto scam, discord escrow middleman",
    "lede": "Private crypto deals — an NFT sale in Discord, a token OTC trade in Telegram, a P2P purchase from a stranger — often come with a suggestion to use a 'trusted escrow' or 'middleman' from the group. The middleman holds the crypto while the other side pays, then releases it. The problem is that in an anonymous setting the trusted middleman can be the same person as the counterparty, or someone who has built fake vouches, and once they hold the funds they are the scammer.",
    "short": [
      {
        "b": "Identity is the weak point.",
        "t": "There is no verified third party in a chat. The 'escrow' can be an alt account of the buyer or seller, and screenshots of vouches are easy to fake."
      },
      {
        "b": "They control the wallet.",
        "t": "Whoever holds the escrow funds can disappear; the 'buyer' can also claim they sent funds that never arrived, and the middleman can side with the scam account."
      },
      {
        "b": "Use a platform's built-in escrow.",
        "t": "A regulated P2P exchange, marketplace or an audited on-chain escrow contract has rules, dispute procedures and real identity verification — not a Telegram handle."
      }
    ],
    "blocks": [
      {
        "h": "How a fake escrow scam plays out",
        "p": [
          "You post a 'buying/selling' request in a group. A friendly account recommends a trusted escrow, and another account vouches. You send your side to the escrow address; the other side 'sends' nothing or sends a fake screenshot; the escrow says the deal is on hold, needs a fee, or simply disappears. In another version you are the seller: the buyer sends the escrow 'proof' that shows payment, you release the crypto, and the payment turns out never to exist.",
          "Vouches are posted by the scammers' own accounts. A 'trusted escrow' website can be a one-page site with fake history; a 'KYC'd escrow' shows a stolen ID. Even a real escrow service can be misrepresented by a lookalike domain. All of this is eliminated by using the escrow feature of an established platform where the platform, not a person, holds funds and resolves disputes."
        ],
        "table": {
          "head": [
            "What the chat says",
            "What is actually happening",
            "Safer option"
          ],
          "rows": [
            [
              "'Use my trusted middleman from this group'",
              "Escrow is the scammer's alt account",
              "Platform P2P escrow"
            ],
            [
              "'Here are vouches from previous deals'",
              "Fake screenshots / accounts",
              "Verified platform's trade history"
            ],
            [
              "'Send to this escrow wallet address'",
              "Scammer's wallet",
              "Only send to addresses the platform generates"
            ],
            [
              "'The escrow says you need to pay a fee'",
              "Extra theft stage",
              "Stop; no real escrow asks for fees from one side only"
            ],
            [
              "'It's an audited on-chain escrow contract'",
              "May be a copycat contract",
              "Check the contract address from the official site"
            ]
          ]
        }
      },
      {
        "h": "Doing a private deal more safely",
        "p": [
          "Use a platform with built-in escrow: for a crypto-for-fiat trade, the P2P section of a regulated exchange; for an NFT, a marketplace with escrow; for a token OTC, a regulated OTC desk or a multisig with people you know. Those systems verify both parties, hold funds and have a formal dispute process. For an on-chain escrow, use a protocol whose contract has been audited and announced on the project's official site — not a contract address from a chat message.",
          "If you still do a direct deal, the only safe structure is a simultaneous exchange you both control: meet in person to receive cash and send after counting it, or use a multisig where both parties must sign to release. That requires trust and time. A stranger's 'trusted escrow' is none of those."
        ],
        "code": {
          "lines": [
            "# private deal safety rules:",
            "#   - use built-in escrow on a regulated exchange / marketplace",
            "#   - for on-chain escrow: contract address only from the",
            "#     official project site (not a chat link)",
            "#   - never trust a 'middleman' from a group or DM",
            "#   - vouches and screenshots can be fabricated",
            "#   - no 'fee' to release the escrow from one side",
            "",
            "# in person: cash counted, then send; or use a multisig",
            "# that requires both parties to sign"
          ]
        }
      },
      {
        "h": "If you already sent to a fake escrow",
        "p": [
          "Report the escrow and counterparty accounts to the platform (Telegram, Discord, the group admins) and to the police with the wallet addresses, chat and transaction hashes. If the escrow address is an exchange deposit address, contact that exchange's fraud team quickly; otherwise the transfer is final. Do not pay a 'fee' or 'release charge' the escrow asks for after holding your funds — that is the scammer collecting more before blocking you.",
          "Tell the group where you were scammed so others do not use the same middleman; the scam accounts often continue in the same group under new names."
        ],
        "ul": [
          "<b>Platform escrow, not person escrow.</b> Use the P2P or marketplace dispute system.",
          "<b>Vouches are not identity.</b> Screenshots and accounts are easy to fake.",
          "<b>No release fees.</b> A real escrow doesn't require you to send extra to get your funds.",
          "<b>Report to the platform and police.</b> Include wallet addresses, chats and transaction hashes."
        ],
        "warn": "A 'trusted escrow' or 'middleman' suggested by the other party in a Telegram or Discord deal is almost always part of the scam. If a deal needs an escrow, use one built into a regulated platform, not a person from the chat."
      }
    ],
    "faq": [
      {
        "q": "Is using a Telegram escrow safe?",
        "a": "Almost never. The escrow can be the counterparty's second account or someone who controls the wallet and disappears. Use the escrow built into a regulated P2P exchange or marketplace instead."
      },
      {
        "q": "How do I know an escrow service is real?",
        "a": "It should be a platform you reached from its official site, with identity verification and a dispute process. A person or a one-page site recommended in chat, with vouches from strangers, is not."
      },
      {
        "q": "The escrow says I must pay a fee to release my funds — should I?",
        "a": "No. That is the scam continuing. The escrow already has your funds and the fee will not release them. Stop paying and report the accounts and wallet addresses."
      },
      {
        "q": "What are safer ways to do a crypto deal with a stranger?",
        "a": "Use a P2P exchange or marketplace escrow, a regulated OTC desk, or meet in person and exchange simultaneously. Never send to a 'middleman' wallet suggested in the chat."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-p2p-appeal-frozen-order.html",
        "t": "Binance P2P order appeal",
        "d": "How the platform escrow and dispute process actually works."
      },
      {
        "h": "/qa/crypto-scam-p2p-bank-transfer-screenshot.html",
        "t": "P2P fake bank transfer screenshot",
        "d": "A payment-proof bluff in a platform P2P trade."
      },
      {
        "h": "/qa/crypto-safe-multisig-threshold-not-met.html",
        "t": "Safe multisig threshold not met",
        "d": "A real multi-party control that can be used for shared deals."
      }
    ]
  },
  {
    "slug": "crypto-scam-police-prosecutor-safety-account",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Scam · Impersonation",
    "question": "Someone claiming to be police or a prosecutor says my account is linked to a crime and I must move my crypto to a 'safe account' — is it real?",
    "shortQ": "No: police, prosecutors, courts and financial regulators never ask you to transfer your money or crypto to a 'safe account' or 'investigation wallet' over the phone — the script uses a forged caller ID, a case number, a notice or an arrest threat and stays on the line while you send everything; hang up, call the agency's official number yourself, and never move funds or share codes",
    "title": "Fake Police / Prosecutor 'Safe Account' Crypto Scam | AutoCat",
    "desc": "Police and prosecutors never ask you to transfer crypto to a safe account for an investigation. Hang up and call the agency's official number; caller ID and documents can be forged.",
    "keywords": "police safe account scam, prosecutor crypto scam, fake investigation wallet, voice phishing crypto, government safe account scam, cryptocurrency investigation scam call",
    "lede": "The voice-phishing script has been used against bank customers for years and now targets crypto holders. The caller claims to be from the police, the prosecution, the financial supervisory body or an 'anti-fraud centre': your account or ID is linked to a money-laundering or drug case, a warrant will be issued unless you cooperate, and the officer will 'protect' your assets by having you move them to a 'safe account' or a government wallet. No such account exists — the address belongs to the scammer.",
    "short": [
      {
        "b": "Authorities do not have safe accounts.",
        "t": "A police unit or prosecutor freezes or seizes accounts through legal orders to banks and exchanges; it never instructs a citizen to transfer funds to a wallet or an account it gives over the phone."
      },
      {
        "b": "Caller ID and documents can be forged.",
        "t": "A number displayed as the police station, a fake arrest warrant PDF, a badge photo or an ID card sent on a messenger app prove nothing; scammers buy or edit all of them."
      },
      {
        "b": "Stay on the line is the trap.",
        "t": "The caller keeps you on the phone so you cannot verify with family or the real agency and pressures you to move all accounts, including loans, into the 'safe' wallet before you think."
      }
    ],
    "blocks": [
      {
        "h": "The script and how it closes",
        "p": [
          "The victim gets a call or message: an 'investigator' says a bank account or phone number registered in the victim's name was used in a crime, or that a parcel was intercepted with drugs and the victim's ID; a 'prosecutor' takes over and threatens arrest unless the victim cooperates and keeps it secret. To 'prove the money is clean', the victim is told to withdraw savings, take loans and send it all to a 'safe account' or a 'crypto investigation wallet'. Some versions ask for a 'security deposit' paid in USDT or at a Bitcoin ATM.",
          "A courier may even collect cash or documents in person. The scammers use fake warrants, case numbers, web pages cloned from the agency and video calls with an 'officer' in uniform. The victim is told not to tell family or bank staff. By the time the family notices, the money is gone."
        ],
        "table": {
          "head": [
            "What the caller says",
            "Reality",
            "What to do"
          ],
          "rows": [
            [
              "'Your account is involved in a crime'",
              "Cold script, no real case",
              "Hang up; call the agency's official number"
            ],
            [
              "'Move your funds to a safe account'",
              "Government has no safe accounts",
              "Never transfer funds anywhere on a call"
            ],
            [
              "'Do not tell anyone or you will be arrested'",
              "Isolation tactic",
              "Tell family and the bank immediately"
            ],
            [
              "Fake warrant or ID sent on chat",
              "Edited document",
              "Verify at the police station or official hotline"
            ],
            [
              "'Pay a fine/bail via crypto or Bitcoin ATM'",
              "Never how agencies collect",
              "Hang up and report the number"
            ]
          ]
        }
      },
      {
        "h": "What to do if you receive the call",
        "p": [
          "Hang up. Do not call back the number the caller gave or that appears on the display. If you are worried, look up the agency's official website or phone directory and call that number; police and prosecutors will tell you if any case exists and will not ask for money. Talk to a family member before any large transfer — the script depends on keeping you alone and on the line.",
          "If you have already transferred funds to a 'safe account' or a wallet, contact your bank immediately to freeze or recall the payment, and report to the police on the official hotline (in Korea, 112 or the police cybercrime reporting line; financial fraud can also be reported to the FSS). If the money went to an exchange deposit address, contact that exchange's fraud team with the transaction hash. Speed matters."
        ],
        "code": {
          "lines": [
            "# if an 'officer' calls about a crime:",
            "#   1) hang up — do not stay on the line",
            "#   2) call the agency's official number from its website",
            "#      (not the caller ID, not the number they gave)",
            "#   3) tell a family member before any transfer",
            "#   4) never transfer to a 'safe account' or wallet",
            "#   5) never pay a 'bail' or 'fine' in crypto/gift cards",
            "",
            "# if you already transferred:",
            "#   6) call the bank to freeze/recall the payment immediately",
            "#   7) report to the police hotline with the wallet, tx hash,",
            "#      call number and any documents",
            "#   8) if it went to an exchange: contact its fraud team"
          ]
        }
      },
      {
        "h": "Protecting older relatives",
        "p": [
          "These scams often target people who are at home during the day and may be less familiar with crypto. Agree with your family on a rule: no one ever transfers money because of a phone call, and any call about a 'case' is verified by hanging up and calling the official number. Keep the police and family numbers on the fridge or in the phone.",
          "The caller may also ask for photos of ID and a selfie 'for the investigation' — that is identity theft. Do not send them. If you did, alert the police and your bank and watch for new accounts opened in your name."
        ],
        "ul": [
          "<b>No such thing as a safe account.</b> Agencies freeze through legal orders, not customer transfers.",
          "<b>Hang up and call officially.</b> Verify any case on the agency's own hotline.",
          "<b>Break the isolation.</b> Tell family and the bank; scammers rely on secrecy.",
          "<b>Act fast after a transfer.</b> Bank freeze, exchange fraud team, police report with tx hash."
        ],
        "warn": "A phone number that displays as a police station, a badge photo on a messenger app and a PDF warrant are all things scammers can forge. Only the agency's own hotline, called by you, can confirm whether any case exists."
      }
    ],
    "faq": [
      {
        "q": "Do police or prosecutors ever ask me to move money to a safe account?",
        "a": "No. Authorities do not have 'safe accounts' for citizens and never instruct a transfer of funds or crypto over the phone. Any caller who does is a scammer impersonating an official."
      },
      {
        "q": "The caller showed a warrant and badge — is it real?",
        "a": "Scammers forge warrants, badges, IDs and caller ID. Hang up and call the agency's official number from its website to verify. If no case exists, report the number."
      },
      {
        "q": "I transferred my savings to the 'safe account' — what now?",
        "a": "Contact your bank immediately to freeze or recall the payment, report to the police hotline with the wallet address and transaction hash, and contact the exchange's fraud team if it was a crypto transfer. Speed is critical."
      },
      {
        "q": "They asked for photos of my ID and a selfie — is that safe?",
        "a": "No. It is identity theft. Do not send them; if you already did, inform the police and your bank and monitor for accounts opened in your name."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-remote-access-screen-share-security.html",
        "t": "Fake security remote access scam",
        "d": "The same caller pressure used to take control of a bank or exchange account."
      },
      {
        "h": "/qa/crypto-scam-gift-card-steam-code-payment.html",
        "t": "Gift card payment scam",
        "d": "How the same callers ask for untraceable payment instead of a transfer."
      },
      {
        "h": "/qa/crypto-scam-bitcoin-atm-payment.html",
        "t": "Bitcoin ATM payment scam",
        "d": "Where the 'fine' or 'bail' script sends victims to deposit cash."
      }
    ]
  }
];
