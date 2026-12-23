#!/usr/bin/env node
/* =====================================================================
   Batch 51 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000-b for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch41-50.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "solana-phantom-second-account-address",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why does Phantom show a different address for my second account?",
    "shortQ": "Phantom derives each account in a wallet from the same recovery phrase at a different index, so account 2 is a different address from account 1 and from the first account Solflare imports. Import the same phrase elsewhere and pick the first account if you want the original address; adding a new account always creates a new key path.",
    "title": "Phantom Account 2: Why the Address Differs | AutoCat",
    "desc": "Phantom derives each account in a wallet from the same recovery phrase at a different index, so account 2 is a different address from account 1 and from the first account Solflare imports.",
    "keywords": "solana phantom second account address, solana · phantom & solflare, why does phantom show a different address for my second account",
    "lede": "One recovery phrase can produce unlimited accounts, and the account number is part of the derivation path, not a label you can pick freely.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Phantom derives each account in a wallet from the same recovery phrase at a different index, so account 2 is a different address from account 1 and from the first account Solflare imports."
      },
      {
        "b": "Most common cause.",
        "t": "The wallet was restored on a new device and the default account 0 is shown while the funds sit on account 1."
      },
      {
        "b": "The fix.",
        "t": "Open the account switcher and check which index holds the address that received the funds."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "One recovery phrase can produce unlimited accounts, and the account number is part of the derivation path, not a label you can pick freely."
        ],
        "code": {
          "lines": [
            "m/44'/501'/0'/0'   -> account 1",
            "m/44'/501'/1'/0'   -> account 2",
            "m/44'/501'/2'/0'   -> account 3",
            "",
            "// same phrase, different index -> different address",
            "// restore the phrase, then choose the account index you used"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet was restored on a new device and the default account 0 is shown while the funds sit on account 1.",
          "A second account was added with Add Account instead of importing the original seed, so it is a new key path.",
          "Another wallet app derives the same phrase at a different account index or uses a different derivation option."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Open the account switcher and check which index holds the address that received the funds.",
          "Restore the seed phrase and select account 1 rather than letting the app create a fresh account.",
          "Compare the address character by character on the wallet and on an explorer before sending anything."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Phantom show a different address for my second account?",
        "a": "Phantom derives each account in a wallet from the same recovery phrase at a different index, so account 2 is a different address from account 1 and from the first account Solflare imports. Import the same phrase elsewhere and pick the first account if you want the original address; adding a new account always creates a new key path."
      },
      {
        "q": "Do all accounts share the same recovery phrase?",
        "a": "Yes. Every account in a Phantom wallet is derived from the one recovery phrase at a higher index, so backing up the phrase restores all of them."
      },
      {
        "q": "Is account 2 a different wallet to the chain?",
        "a": "No. It is just another key pair on the same cluster; the chain sees two independent addresses with no link between them."
      },
      {
        "q": "Can I delete an account without the phrase?",
        "a": "You can hide or remove the account from the app, but the address stays on chain and comes back whenever the phrase is restored."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-phantom-export-private-key-json.html",
        "t": "How do I export my private key from Phantom, and what is the JSON file it gives me?",
        "d": "Phantom exports a wallet as a JSON array of 64 numbers — the 32-byte seed followed by the 32-byte public key — which is exactly the keypair…"
      },
      {
        "h": "/qa/solana-phantom-mobile-inapp-browser-connect.html",
        "t": "Why won't a dApp connect to my Phantom mobile wallet in the in-app browser?",
        "d": "A dApp opened in Safari or Chrome cannot see Phantom until it is opened inside Phantom's own in-app browser or handed over by a deep link,…"
      }
    ]
  },
  {
    "slug": "solana-phantom-swap-fee-who-charges",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Who charges the fee when I swap inside Phantom?",
    "shortQ": "Phantom routes in-wallet swaps through its own aggregator and adds a platform fee on top of the pool fee, the network base fee and any priority fee. The review screen shows the platform fee as a percentage of the input amount, and a new token account for the output mint can add a rent deposit that is not a fee.",
    "title": "Phantom Swap Fee: Who Charges It and Why | AutoCat",
    "desc": "Phantom routes in-wallet swaps through its own aggregator and adds a platform fee on top of the pool fee, the network base fee and any priority fee.",
    "keywords": "solana phantom swap fee who, solana · phantom & solflare, who charges the fee when i swap inside phantom",
    "lede": "An in-wallet swap combines three or four separate charges, and only one of them belongs to the aggregator that built the route.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Phantom routes in-wallet swaps through its own aggregator and adds a platform fee on top of the pool fee, the network base fee and any priority fee."
      },
      {
        "b": "Why it happens.",
        "t": "The user compares the swap price with a DEX quote that excludes the aggregator fee and sees a worse number."
      },
      {
        "b": "What to do.",
        "t": "Open the fee breakdown on the review screen and compare the platform fee percentage with a direct Jupiter quote."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "An in-wallet swap combines three or four separate charges, and only one of them belongs to the aggregator that built the route."
        ],
        "code": {
          "lines": [
            "swap input 1.00 SOL",
            "  pool fee        ~0.25% of the trade",
            "  platform fee    % shown in the review sheet",
            "  priority fee    micro-lamports x compute units",
            "  base fee        5,000 lamports per signature",
            "  rent            ~0.00075 SOL today if the output ATA is new"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user compares the swap price with a DEX quote that excludes the aggregator fee and sees a worse number.",
          "The output token account did not exist, so rent was charged once and later looks like a fee.",
          "A high priority fee was selected by the router during congestion and is charged even when the swap fails on a slippage error."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open the fee breakdown on the review screen and compare the platform fee percentage with a direct Jupiter quote.",
          "Swap into an output token you already hold so no new token account rent is paid.",
          "Lower the priority fee when the network is quiet, or use the dapp directly and set your own fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who charges the fee when I swap inside Phantom?",
        "a": "Phantom routes in-wallet swaps through its own aggregator and adds a platform fee on top of the pool fee, the network base fee and any priority fee. The review screen shows the platform fee as a percentage of the input amount, and a new token account for the output mint can add a rent deposit that is not a fee."
      },
      {
        "q": "Does Phantom earn from every swap?",
        "a": "The platform fee on routed swaps is how the wallet earns, and it is disclosed in the review screen before you sign."
      },
      {
        "q": "Is the platform fee refunded if the swap fails?",
        "a": "Only the network fee of a failed transaction is still charged; the swap itself and its platform fee only move when the transaction lands."
      },
      {
        "q": "Why is my output amount lower than the quote?",
        "a": "The quote is before the platform fee, pool fee and slippage; the minimum received field is the number that protects the trade."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-phantom-mobile-inapp-browser-connect.html",
        "t": "Why won't a dApp connect to my Phantom mobile wallet in the in-app browser?",
        "d": "A dApp opened in Safari or Chrome cannot see Phantom until it is opened inside Phantom's own in-app browser or handed over by a deep link,…"
      },
      {
        "h": "/qa/solana-wallet-saved-address-address-poisoning.html",
        "t": "How do I save an address in Phantom or Solflare so I don't fall for address poisoning?",
        "d": "Save the real address as a contact or address-book entry and always pick it from that list instead of copying from transaction history,…"
      }
    ]
  },
  {
    "slug": "solana-phantom-sell-button-converts-to-usdc",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why does Phantom's Sell button convert my token to USDC?",
    "shortQ": "Phantom's Sell action sells a token into USDC by default, because USDC is the stable asset its router uses as the cash-out leg. The receive token can be changed to SOL before confirming, but the route, price impact and fee are recalculated for the new output mint.",
    "title": "Phantom Sell Button: Why It Converts to USDC | AutoCat",
    "desc": "Phantom's Sell action sells a token into USDC by default, because USDC is the stable asset its router uses as the cash-out leg.",
    "keywords": "solana phantom sell button converts, solana · phantom & solflare, why does phantom's sell button convert my token to usdc",
    "lede": "The Sell button is a shortcut for a swap with a stablecoin as the output, not a bank sale, and the default output is USDC on Solana.",
    "short": [
      {
        "b": "In short.",
        "t": "Phantom's Sell action sells a token into USDC by default, because USDC is the stable asset its router uses as the cash-out leg."
      },
      {
        "b": "Usual trigger.",
        "t": "The user wanted SOL to pay fees but received USDC and then had to swap again."
      },
      {
        "b": "How to resolve it.",
        "t": "Tap the receive token in the Sell sheet and switch it to SOL before confirming."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The Sell button is a shortcut for a swap with a stablecoin as the output, not a bank sale, and the default output is USDC on Solana."
        ],
        "table": {
          "head": [
            "Button",
            "Default output",
            "What it does"
          ],
          "rows": [
            [
              "Swap",
              "SOL or the pair you choose",
              "Runs the aggregator with both sides editable"
            ],
            [
              "Sell",
              "USDC",
              "Runs the same swap with a stablecoin as output"
            ],
            [
              "Send",
              "The token you pick",
              "Transfers the balance to another Solana address"
            ]
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user wanted SOL to pay fees but received USDC and then had to swap again.",
          "USDC on the wrong Solana cluster or a bridged USDC variant gives a worse route than the native mint.",
          "The sell amount was the whole balance and the price impact on a thin pool was large."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Tap the receive token in the Sell sheet and switch it to SOL before confirming.",
          "Check the minimum received and price impact lines, not only the dollar value shown at the top.",
          "For a large position, compare the route with a direct swap in Jupiter where you can set slippage per trade."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Phantom's Sell button convert my token to USDC?",
        "a": "Phantom's Sell action sells a token into USDC by default, because USDC is the stable asset its router uses as the cash-out leg. The receive token can be changed to SOL before confirming, but the route, price impact and fee are recalculated for the new output mint."
      },
      {
        "q": "Does Sell send money to my bank?",
        "a": "No. Sell is an on-chain swap to USDC inside Phantom; cash out to a bank is a separate on-ramp step with its own KYC."
      },
      {
        "q": "Can I get SOL instead?",
        "a": "Yes, change the output token in the sheet before signing; Phantom reruns the route for SOL."
      },
      {
        "q": "Why does the value look smaller than before?",
        "a": "The fee, price impact and slippage are taken from the trade, and the displayed USD price is only an estimate."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-phantom-connect-popup-not-opening.html",
        "t": "Why won't Phantom connect or open a popup on a website?",
        "d": "Phantom connects in its own browser on mobile and in a supported extension on desktop"
      },
      {
        "h": "/qa/solana-phantom-transaction-dropped-unconfirmed.html",
        "t": "Why did Phantom say my transaction may have been dropped, and did my money move?",
        "d": "A dropped transaction expired before landing — check the signature first"
      }
    ]
  },
  {
    "slug": "solana-phantom-user-rejected-4001",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "What does Phantom's error 4001 User rejected the request mean?",
    "shortQ": "Code 4001 is the standard wallet rejection code that Phantom returns when the approval window is closed, Cancel is pressed, or the request times out. It means the user did not sign; a dapp should treat it as a deliberate no, clear its pending state and not loop the request again automatically.",
    "title": "Phantom Error 4001 User Rejected the Request | AutoCat",
    "desc": "Code 4001 is the standard wallet rejection code that Phantom returns when the approval window is closed, Cancel is pressed, or the request times out.",
    "keywords": "solana phantom user rejected 4001, solana · phantom & solflare, what does phantom's error 4001 user rejected the request mean",
    "lede": "The error comes from the wallet UI, not from the network, so no transaction was built into a block and no fee was paid.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Code 4001 is the standard wallet rejection code that Phantom returns when the approval window is closed, Cancel is pressed, or the request times out."
      },
      {
        "b": "Common trigger.",
        "t": "The user closed the popup or pressed Cancel, so the wallet answered with a rejection."
      },
      {
        "b": "What fixes it.",
        "t": "Catch code 4001 and show a neutral message instead of a red error banner."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The error comes from the wallet UI, not from the network, so no transaction was built into a block and no fee was paid."
        ],
        "code": {
          "lines": [
            "// provider error shape",
            "{ code: 4001, message: 'User rejected the request.' }",
            "",
            "// common handling",
            "try { await provider.signTransaction(tx); }",
            "catch (e) { if (e.code === 4001) ui.cancel(); }"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user closed the popup or pressed Cancel, so the wallet answered with a rejection.",
          "The popup was opened behind the browser window and timed out after a few minutes.",
          "The site fired two approval requests, the user answered the first and dismissed the second."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Catch code 4001 and show a neutral message instead of a red error banner.",
          "Ask again only when the user clicks the button a second time, never in an automatic retry loop.",
          "Debounce the connect and sign actions so a double click does not open two popups."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Phantom's error 4001 User rejected the request mean?",
        "a": "Code 4001 is the standard wallet rejection code that Phantom returns when the approval window is closed, Cancel is pressed, or the request times out. It means the user did not sign; a dapp should treat it as a deliberate no, clear its pending state and not loop the request again automatically."
      },
      {
        "q": "Was I charged a fee when I rejected?",
        "a": "No. Nothing was sent to the cluster, so there is no signature, no fee and no state change."
      },
      {
        "q": "Does 4001 also mean the wallet timed out?",
        "a": "Yes. Phantom uses the same code for a dismissed window and for an approval that timed out unanswered."
      },
      {
        "q": "Why did the request appear without me clicking?",
        "a": "A page can call connect or sign on load; 4001 just means the prompt was closed unresolved."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-wallet-address-case-sensitive.html",
        "t": "Are Solana addresses case-sensitive, and what happens if I change the capitalisation?",
        "d": "Yes — a Solana address is base58 and every character is case-sensitive; changing one letter's case produces a different address or an…"
      },
      {
        "h": "/qa/solana-solflare-forgot-password-reset.html",
        "t": "I forgot my Solflare wallet password — how do I reset it or get my funds back?",
        "d": "Solflare does not store your password and has no email reset; the password only unlocks the encrypted wallet on your device, so recovery…"
      }
    ]
  },
  {
    "slug": "solana-phantom-dapp-blocked-settings",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why does Phantom say this site is not allowed to connect?",
    "shortQ": "Phantom stores which sites may connect under Settings, then Trusted Apps or Connected Apps, and a site that was revoked or blocked cannot open the connect popup again. Remove the entry from that list or connect from a normal browser tab, because the in-app browser and some embedded frames are treated differently.",
    "title": "Phantom Blocked a Site: Trusted Apps Settings | AutoCat",
    "desc": "Phantom stores which sites may connect under Settings, then Trusted Apps or Connected Apps, and a site that was revoked or blocked cannot open the connect popup again.",
    "keywords": "solana phantom dapp blocked settings, solana · phantom & solflare, why does phantom say this site is not allowed to connect",
    "lede": "The block is a local permission list inside Phantom, so the same site may connect in another browser profile that never revoked it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Phantom stores which sites may connect under Settings, then Trusted Apps or Connected Apps, and a site that was revoked or blocked cannot open the connect popup again."
      },
      {
        "b": "Most common cause.",
        "t": "The site was disconnected earlier and the dapp still calls connect without showing a button."
      },
      {
        "b": "The fix.",
        "t": "Open Phantom settings, open Connected Apps and remove the site from the list, then reload the dapp."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The block is a local permission list inside Phantom, so the same site may connect in another browser profile that never revoked it."
        ],
        "table": {
          "head": [
            "Where",
            "What it controls",
            "Fix"
          ],
          "rows": [
            [
              "Connected Apps",
              "Sites that can read the address",
              "Disconnect to revoke access"
            ],
            [
              "Settings > Trusted Apps",
              "Sites the user allowed again",
              "Remove or re-approve the site"
            ],
            [
              "In-app browser",
              "A separate webview session",
              "Open in Safari or Chrome instead"
            ],
            [
              "Extension popup",
              "Blocked when the site is private",
              "Use a normal tab"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The site was disconnected earlier and the dapp still calls connect without showing a button.",
          "The page is running inside an in-app browser or iframe that Phantom does not treat as a top-level site.",
          "A different browser profile or a different extension window holds the earlier revoked permission."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Open Phantom settings, open Connected Apps and remove the site from the list, then reload the dapp.",
          "Click the site's own Connect Wallet button rather than letting it auto-connect on page load.",
          "Check that the address bar shows the exact domain, not a look-alike or a redirect from a shortened link."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Phantom say this site is not allowed to connect?",
        "a": "Phantom stores which sites may connect under Settings, then Trusted Apps or Connected Apps, and a site that was revoked or blocked cannot open the connect popup again. Remove the entry from that list or connect from a normal browser tab, because the in-app browser and some embedded frames are treated differently."
      },
      {
        "q": "Did somebody hack my wallet?",
        "a": "No. A blocked site just means that origin has no permission in this copy of Phantom."
      },
      {
        "q": "Does disconnecting remove my funds?",
        "a": "No, disconnecting only stops the site reading the address and asking for signatures."
      },
      {
        "q": "Why does another browser allow it?",
        "a": "Permissions are stored per browser extension profile, so a different profile has its own list."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-phantom-no-quotes-available-swap.html",
        "t": "Why does Phantom say “No quotes available” when I swap?",
        "d": "No quote means no route at that size, or the token cannot be traded"
      },
      {
        "h": "/qa/solana-phantom-browser-extension-freeze.html",
        "t": "Why does my Phantom browser extension freeze or make the whole browser unresponsive?",
        "d": "A Phantom tab frozen mid-connect is usually the extension's background worker stuck or waiting on a wallet request; a corrupted extension,…"
      }
    ]
  },
  {
    "slug": "solana-phantom-watch-only-address-import",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Can Phantom import a watch-only address without the seed phrase?",
    "shortQ": "Phantom has no watch-only import: every account it shows is derived from a recovery phrase, a private key or a hardware wallet that it can sign with. To follow an address you do not hold keys for, paste it into an explorer or a portfolio tracker, because a wallet that only had the public key could never approve a transaction.",
    "title": "Phantom Watch-Only Address: What It Can Do | AutoCat",
    "desc": "Phantom has no watch-only import: every account it shows is derived from a recovery phrase, a private key or a hardware wallet that it can sign with.",
    "keywords": "solana phantom watch only address, solana · phantom & solflare, can phantom import a watch-only address without the seed phrase",
    "lede": "A watch-only account is just the public key, and Phantom's account model assumes it owns the signing key for every entry it lists.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Phantom has no watch-only import: every account it shows is derived from a recovery phrase, a private key or a hardware wallet that it can sign with."
      },
      {
        "b": "Why it happens.",
        "t": "The user pasted an address into Import Private Key and the wallet rejected the format."
      },
      {
        "b": "What to do.",
        "t": "Use a portfolio tracker that accepts a public address for read-only tracking."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A watch-only account is just the public key, and Phantom's account model assumes it owns the signing key for every entry it lists."
        ],
        "code": {
          "lines": [
            "// Phantom account sources",
            "recovery phrase  -> derives keys, can sign",
            "private key      -> imported key, can sign",
            "Ledger           -> device signs on approval",
            "public address   -> not supported (no signing key)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user pasted an address into Import Private Key and the wallet rejected the format.",
          "A tracker asked to add a wallet and the user expected Phantom to hold it as a read-only account.",
          "The address belongs to an exchange deposit or a cold wallet whose key is kept elsewhere."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a portfolio tracker that accepts a public address for read-only tracking.",
          "Create a second Phantom wallet only when you actually hold the key for that address.",
          "Never paste a private key into a website to make an address appear in a wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can Phantom import a watch-only address without the seed phrase?",
        "a": "Phantom has no watch-only import: every account it shows is derived from a recovery phrase, a private key or a hardware wallet that it can sign with. To follow an address you do not hold keys for, paste it into an explorer or a portfolio tracker, because a wallet that only had the public key could never approve a transaction."
      },
      {
        "q": "Can I see another wallet's balance in Phantom?",
        "a": "No, Phantom only lists accounts it can derive or import with a signing key."
      },
      {
        "q": "Is there an extension for read-only viewing?",
        "a": "No official Phantom feature does this; explorers and portfolio trackers cover that use case."
      },
      {
        "q": "What happens if I import a public key by mistake?",
        "a": "The import fails or the account cannot sign, and Phantom shows an error rather than an account."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-backpack-mad-lads-staking.html",
        "t": "Why can't I stake or unstake my Mad Lads in Backpack, or where are my staking rewards?",
        "d": "Mad Lads staking is an xNFT app that runs inside Backpack; the Mad Lad stays in your wallet while a soulbound coin balance accrues to that…"
      },
      {
        "h": "/qa/solana-phantom-export-private-key-json.html",
        "t": "How do I export my private key from Phantom, and what is the JSON file it gives me?",
        "d": "Phantom exports a wallet as a JSON array of 64 numbers — the 32-byte seed followed by the 32-byte public key — which is exactly the keypair…"
      }
    ]
  },
  {
    "slug": "solana-phantom-two-seeds-merge-accounts",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "How do I use two different Phantom recovery phrases in one install?",
    "shortQ": "Phantom supports several wallets in one install: Add Wallet, then Import Recovery Phrase, adds a second entry derived from the other phrase, and the account switcher at the top lists both. Each wallet keeps its own accounts and connected sites, and switching only changes what is shown and which key signs.",
    "title": "Two Phantom Recovery Phrases in One Install | AutoCat",
    "desc": "Phantom supports several wallets in one install: Add Wallet, then Import Recovery Phrase, adds a second entry derived from the other phrase, and the account switcher at the top lists both.",
    "keywords": "solana phantom two seeds merge, solana · phantom & solflare, how do i use two different phantom recovery phrases in one install",
    "lede": "Multiple imported wallets are separate containers inside the same extension, so nothing is merged and nothing is shared between them.",
    "short": [
      {
        "b": "In short.",
        "t": "Phantom supports several wallets in one install: Add Wallet, then Import Recovery Phrase, adds a second entry derived from the other phrase, and the account switcher at the top lists both."
      },
      {
        "b": "Usual trigger.",
        "t": "The user expects both phrases to appear as accounts of one wallet and looks for them in one list."
      },
      {
        "b": "How to resolve it.",
        "t": "Open the wallet switcher, then Add Wallet, then Import Recovery Phrase for the second phrase."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "Multiple imported wallets are separate containers inside the same extension, so nothing is merged and nothing is shared between them."
        ],
        "table": {
          "head": [
            "Action",
            "Result"
          ],
          "rows": [
            [
              "Add Wallet > Import Recovery Phrase",
              "A second wallet with its own accounts"
            ],
            [
              "Account switcher",
              "Changes the active wallet and address"
            ],
            [
              "Send between them",
              "An ordinary on-chain transfer with a fee"
            ],
            [
              "Remove Wallet",
              "Hides it; the phrase still restores it later"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expects both phrases to appear as accounts of one wallet and looks for them in one list.",
          "A dapp keeps the first wallet's address after the switch and the user signs with the wrong key.",
          "Both phrases came from the same original wallet and now hold duplicate addresses."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Open the wallet switcher, then Add Wallet, then Import Recovery Phrase for the second phrase.",
          "After switching, reload the dapp so it reads the new address instead of the cached one.",
          "Check the address shown in the dapp before signing any transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use two different Phantom recovery phrases in one install?",
        "a": "Phantom supports several wallets in one install: Add Wallet, then Import Recovery Phrase, adds a second entry derived from the other phrase, and the account switcher at the top lists both. Each wallet keeps its own accounts and connected sites, and switching only changes what is shown and which key signs."
      },
      {
        "q": "Do the two wallets share a balance?",
        "a": "No. Each imported phrase controls its own addresses and balances."
      },
      {
        "q": "Can I move a token between them?",
        "a": "Yes, it is a normal Send from one address to the other, with the usual fee and token account rent."
      },
      {
        "q": "Does removing a wallet delete it?",
        "a": "It only removes it from the app; importing the phrase again restores the same addresses."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-wallet-adapter-react-connect-phantom.html",
        "t": "How do I add a Phantom connect button to a React dApp with Solana wallet adapter?",
        "d": "Install @solana/wallet-adapter-react and its UI package, wrap the app in ConnectionProvider and WalletProvider with PhantomWalletAdapter…"
      },
      {
        "h": "/qa/solana-phantom-activity-pending-stuck.html",
        "t": "Why is my Phantom activity stuck on 'pending', and did my transaction go through?",
        "d": "A pending entry in Phantom means the wallet is still waiting for a confirmation or the signature has not landed before the blockhash…"
      }
    ]
  },
  {
    "slug": "solana-phantom-mobile-passcode-biometrics",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "How does Phantom's mobile passcode or Face ID lock work?",
    "shortQ": "On iOS and Android Phantom keeps the wallet encrypted on the device and unlocks it with the device passcode or biometrics, so the lock protects the app rather than the chain. A lost phone does not move funds as long as the recovery phrase is backed up, and a reinstall asks for the phrase again.",
    "title": "Phantom Mobile Face ID and Passcode Lock | AutoCat",
    "desc": "On iOS and Android Phantom keeps the wallet encrypted on the device and unlocks it with the device passcode or biometrics, so the lock protects the app rather than the chain.",
    "keywords": "solana phantom mobile passcode biometrics, solana · phantom & solflare, how does phantom's mobile passcode or face id lock work",
    "lede": "Biometrics in Phantom unlock a key that is stored locally; they do not replace the recovery phrase and are not recoverable if the device is lost.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "On iOS and Android Phantom keeps the wallet encrypted on the device and unlocks it with the device passcode or biometrics, so the lock protects the app rather than the chain."
      },
      {
        "b": "Common trigger.",
        "t": "The user cleared the app data after too many Face ID failures and the wallet no longer opened."
      },
      {
        "b": "What fixes it.",
        "t": "Write the recovery phrase on paper and store it offline before relying on biometrics."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Biometrics in Phantom unlock a key that is stored locally; they do not replace the recovery phrase and are not recoverable if the device is lost."
        ],
        "code": {
          "lines": [
            "// where the keys live",
            "device secure storage  -> encrypted seed for this phone",
            "Face ID / passcode    -> unlocks that storage",
            "recovery phrase       -> the only backup",
            "lost phone + no phrase = no recovery"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user cleared the app data after too many Face ID failures and the wallet no longer opened.",
          "A new phone installed Phantom and expected the biometrics to carry over, but only the phrase restores the wallet.",
          "The device changed its passcode and the stored key needed to be re-encrypted on next unlock."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Write the recovery phrase on paper and store it offline before relying on biometrics.",
          "Keep the phone OS and Phantom app updated so the secure storage key survives system updates.",
          "If the app is reinstalled, choose Import Recovery Phrase rather than Create New Wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Phantom's mobile passcode or Face ID lock work?",
        "a": "On iOS and Android Phantom keeps the wallet encrypted on the device and unlocks it with the device passcode or biometrics, so the lock protects the app rather than the chain. A lost phone does not move funds as long as the recovery phrase is backed up, and a reinstall asks for the phrase again."
      },
      {
        "q": "Does Face ID protect the funds on chain?",
        "a": "It protects the local copy of the key; an on-chain attacker does not need your biometrics, only the signature."
      },
      {
        "q": "Can I disable the app lock?",
        "a": "The app follows the device's passcode and biometric settings for unlocking the wallet."
      },
      {
        "q": "What if biometrics fail?",
        "a": "The device passcode unlocks Phantom and after the backoff period Face ID is offered again."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-phantom-export-private-key-json.html",
        "t": "How do I export my private key from Phantom, and what is the JSON file it gives me?",
        "d": "Phantom exports a wallet as a JSON array of 64 numbers — the 32-byte seed followed by the 32-byte public key — which is exactly the keypair…"
      },
      {
        "h": "/qa/solana-mobile-wallet-adapter-not-found.html",
        "t": "Why does an Android app say 'No wallet found' or fail to connect over Solana Mobile Wallet Adapter?",
        "d": "Solana Mobile Wallet Adapter hands a signing request to a wallet app through an Android intent; if no installed wallet handles that intent,…"
      }
    ]
  },
  {
    "slug": "solana-phantom-extension-reset-cache",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "How do I reset the Phantom extension without losing my wallet?",
    "shortQ": "Removing and reinstalling the Phantom extension clears local state such as connected sites, pending approvals and cached balances, and the wallet only returns when you import the recovery phrase again. If you never wrote the phrase down, export the private key from Settings first, because uninstalling the extension deletes the stored keys.",
    "title": "Reset Phantom Extension Without Losing the Phrase | AutoCat",
    "desc": "Removing and reinstalling the Phantom extension clears local state such as connected sites, pending approvals and cached balances, and the wallet only returns when you import the recovery phrase…",
    "keywords": "solana phantom extension reset cache, solana · phantom & solflare, how do i reset the phantom extension without losing my wallet",
    "lede": "The extension does not keep a copy on the Phantom servers, so resetting the browser data removes the keys from that machine.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Removing and reinstalling the Phantom extension clears local state such as connected sites, pending approvals and cached balances, and the wallet only returns when you import the recovery phrase again."
      },
      {
        "b": "Most common cause.",
        "t": "The extension was frozen or failing to load and the user removed it before exporting anything."
      },
      {
        "b": "The fix.",
        "t": "Export the private key or confirm the recovery phrase before removing the extension."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The extension does not keep a copy on the Phantom servers, so resetting the browser data removes the keys from that machine."
        ],
        "code": {
          "lines": [
            "// before uninstalling, in Phantom settings",
            "Settings > Account > Export Private Key  (one account)",
            "Settings > Security > Show Recovery Phrase (whole wallet)",
            "",
            "// then remove the extension and reinstall",
            "Import Recovery Phrase -> same addresses"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The extension was frozen or failing to load and the user removed it before exporting anything.",
          "A profile sync copied the extension but not the encrypted vault, so the new browser asks for the phrase.",
          "The user expected the Phantom website login to restore the wallet without the phrase."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Export the private key or confirm the recovery phrase before removing the extension.",
          "Reinstall the extension from the official store page and import the phrase rather than a new wallet.",
          "After reinstall, check the first address and re-approve only the sites you trust."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I reset the Phantom extension without losing my wallet?",
        "a": "Removing and reinstalling the Phantom extension clears local state such as connected sites, pending approvals and cached balances, and the wallet only returns when you import the recovery phrase again. If you never wrote the phrase down, export the private key from Settings first, because uninstalling the extension deletes the stored keys."
      },
      {
        "q": "Does the extension keep a copy of the seed online?",
        "a": "No. Phantom is non-custodial; the keys stay in the browser's encrypted storage until you import them elsewhere."
      },
      {
        "q": "What is lost after a reset?",
        "a": "Connected sites, pending approvals, saved settings and local cache; the chain state is untouched."
      },
      {
        "q": "Do I have to do this to clear a wrong balance?",
        "a": "No, reload the dapp or wallet first; reset only when the extension itself is broken."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-solflare-burner-wallet-create.html",
        "t": "How do I create and use a Solflare burner wallet, and why is it not showing up?",
        "d": "A Solflare burner wallet is an extra wallet created under your existing recovery phrase for connecting to sites you do not trust; it is…"
      },
      {
        "h": "/qa/solana-phantom-buy-sol-with-card.html",
        "t": "How do I buy SOL in Phantom with a card or Apple Pay, and where does the SOL come from?",
        "d": "Phantom's Buy button hands the purchase to a licensed third-party provider that takes your card or bank payment and sends SOL to your…"
      }
    ]
  },
  {
    "slug": "solana-phantom-mobile-safari-deeplink-connect",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why does a dapp in mobile Safari fail to open Phantom?",
    "shortQ": "Mobile Safari does not inject a wallet provider into the page, so a dapp has to use the Mobile Wallet Adapter or a universal link to Phantom; a desktop style window.solana check finds nothing. Opening the site in Safari rather than an in-app social browser and allowing the site to open Phantom when iOS asks usually fixes the connect.",
    "title": "Phantom Mobile Safari Deep Link Connect Fails | AutoCat",
    "desc": "Mobile Safari does not inject a wallet provider into the page, so a dapp has to use the Mobile Wallet Adapter or a universal link to Phantom; a desktop style window.solana check finds nothing.",
    "keywords": "solana phantom mobile safari deeplink, solana · phantom & solflare, why does a dapp in mobile safari fail to open phantom",
    "lede": "On desktop the browser extension pushes a provider into every page, and on mobile there is no extension, only a deep link to the app.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Mobile Safari does not inject a wallet provider into the page, so a dapp has to use the Mobile Wallet Adapter or a universal link to Phantom; a desktop style window.solana check finds nothing."
      },
      {
        "b": "Why it happens.",
        "t": "The dapp was written for the extension API and shows no button on mobile Safari."
      },
      {
        "b": "What to do.",
        "t": "Open the site in Safari or Chrome, tap the wallet button and choose Phantom in the wallet list."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "On desktop the browser extension pushes a provider into every page, and on mobile there is no extension, only a deep link to the app."
        ],
        "code": {
          "lines": [
            "// desktop",
            "window.solana || window.phantom.solana  -> provider present",
            "// mobile Safari",
            "window.solana  -> undefined",
            "// supported paths",
            "Mobile Wallet Adapter (MWA)  or  universal link to Phantom"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The dapp was written for the extension API and shows no button on mobile Safari.",
          "The link was opened inside Instagram, X or Telegram's in-app browser, which does not hand off universal links reliably.",
          "iOS asked whether to open Phantom and the user tapped Cancel, so the request never reached the app."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open the site in Safari or Chrome, tap the wallet button and choose Phantom in the wallet list.",
          "Allow the carried over prompt that asks to open Phantom, then approve the connection inside the app.",
          "Developers should call the Mobile Wallet Adapter or a universal link instead of reading window.solana on mobile."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a dapp in mobile Safari fail to open Phantom?",
        "a": "Mobile Safari does not inject a wallet provider into the page, so a dapp has to use the Mobile Wallet Adapter or a universal link to Phantom; a desktop style window.solana check finds nothing. Opening the site in Safari rather than an in-app social browser and allowing the site to open Phantom when iOS asks usually fixes the connect."
      },
      {
        "q": "Why does it work on desktop then?",
        "a": "The extension injects a provider object; mobile browsers have no extension, so the dapp must deep link."
      },
      {
        "q": "Does Phantom have its own in-app browser?",
        "a": "Yes, and some dapps only work there or in Safari because of how they detect wallets."
      },
      {
        "q": "Is a deep link safe?",
        "a": "Yes when the link opens the real Phantom app from a domain you typed; a link that asks for the seed phrase is never a wallet connect."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-phantom-cant-send-or-sell-token.html",
        "t": "Why can't I send or sell a token in Phantom?",
        "d": "Invalid format, no fee, a frozen account or a blocked token stop a send"
      },
      {
        "h": "/qa/solana-phantom-transaction-dropped-unconfirmed.html",
        "t": "Why did Phantom say my transaction may have been dropped, and did my money move?",
        "d": "A dropped transaction expired before landing — check the signature first"
      }
    ]
  },
  {
    "slug": "solana-phantom-mobile-redirect-return-fail",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why does Phantom not return to the dapp after I approve a transaction?",
    "shortQ": "On mobile Phantom returns control through a callback URL that carries the signed transaction, so if the browser dropped the tab or the dapp's redirect URL is wrong the signature is made but never delivered. Keep the dapp tab open, approve in the same browser session, and re-run the action from the dapp rather than sending it again from Phantom history.",
    "title": "Phantom Approval Does Not Return to the Dapp | AutoCat",
    "desc": "On mobile Phantom returns control through a callback URL that carries the signed transaction, so if the browser dropped the tab or the dapp's redirect URL is wrong the signature is made but never…",
    "keywords": "solana phantom mobile redirect return, solana · phantom & solflare, why does phantom not return to the dapp after i approve a transaction",
    "lede": "The approval happens inside the wallet app, and the result only reaches the dapp when the redirect back to the browser succeeds.",
    "short": [
      {
        "b": "In short.",
        "t": "On mobile Phantom returns control through a callback URL that carries the signed transaction, so if the browser dropped the tab or the dapp's redirect URL is wrong the signature is made but never delivered."
      },
      {
        "b": "Usual trigger.",
        "t": "The browser discarded the background tab while Phantom was in the foreground and the redirect opened a new tab."
      },
      {
        "b": "How to resolve it.",
        "t": "Return to the original tab and check the transaction on an explorer before repeating the action."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The approval happens inside the wallet app, and the result only reaches the dapp when the redirect back to the browser succeeds."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely cause"
          ],
          "rows": [
            [
              "Dapp still shows pending",
              "The return redirect never reached the site"
            ],
            [
              "Transaction appears in Phantom activity",
              "Signed and sent, but the dapp missed the result"
            ],
            [
              "Dapp shows an error after return",
              "The callback URL did not match the origin"
            ],
            [
              "Nothing in Phantom activity",
              "The approval was cancelled before signing"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The browser discarded the background tab while Phantom was in the foreground and the redirect opened a new tab.",
          "The dapp passed an invalid callback or redirect URL, so the signature was returned to nowhere.",
          "The user approved twice and the second signature used an expired blockhash."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Return to the original tab and check the transaction on an explorer before repeating the action.",
          "Retry from the dapp button so a fresh blockhash and quote are used.",
          "Developers should validate the redirect URL and keep the return payload in the URL fragment."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Phantom not return to the dapp after I approve a transaction?",
        "a": "On mobile Phantom returns control through a callback URL that carries the signed transaction, so if the browser dropped the tab or the dapp's redirect URL is wrong the signature is made but never delivered. Keep the dapp tab open, approve in the same browser session, and re-run the action from the dapp rather than sending it again from Phantom history."
      },
      {
        "q": "Did the transaction go through if the dapp did not update?",
        "a": "Check the explorer with the signature or the wallet activity list; a signed mobile transaction that was sent is on chain."
      },
      {
        "q": "Can I just tap again?",
        "a": "Yes, but only after confirming the first one did not land, otherwise you may send twice."
      },
      {
        "q": "Why does it happen only on mobile?",
        "a": "Desktop returns the result inside the extension popup; mobile has to pass it back through a URL."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-phantom-cant-send-or-sell-token.html",
        "t": "Why can't I send or sell a token in Phantom?",
        "d": "Invalid format, no fee, a frozen account or a blocked token stop a send"
      },
      {
        "h": "/qa/crypto-phantom-multichain-eth-polygon-gas.html",
        "t": "Why does Phantom say I don't have enough ETH or POL for gas on Ethereum or Polygon?",
        "d": "Phantom holds each network's assets separately, so a swap or send on Ethereum pays gas in ETH on Ethereum, Polygon in POL, and Base in ETH…"
      }
    ]
  },
  {
    "slug": "solana-phantom-iframe-ui-unsupported",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why does Phantom not open when a dapp runs inside an iframe?",
    "shortQ": "Browser extensions do not inject their provider into cross-origin iframes, so a dapp embedded inside another site cannot see Phantom's wallet object. Open the dapp in a top-level tab, or connect through the embedding site if it offers its own wallet bridge, because the iframe has no way to ask the extension directly.",
    "title": "Phantom in an Iframe: Wallet Standard Blocked | AutoCat",
    "desc": "Browser extensions do not inject their provider into cross-origin iframes, so a dapp embedded inside another site cannot see Phantom's wallet object.",
    "keywords": "solana phantom iframe ui unsupported, solana · phantom & solflare, why does phantom not open when a dapp runs inside an iframe",
    "lede": "The provider lives in the page's JavaScript context, and a cross-origin iframe gets a different context that the extension does not touch.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Browser extensions do not inject their provider into cross-origin iframes, so a dapp embedded inside another site cannot see Phantom's wallet object."
      },
      {
        "b": "Common trigger.",
        "t": "The dapp is embedded in a dashboard or game portal iframe and the connect button does nothing."
      },
      {
        "b": "What fixes it.",
        "t": "Open the same dapp URL in a new top-level tab and connect there."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The provider lives in the page's JavaScript context, and a cross-origin iframe gets a different context that the extension does not touch."
        ],
        "code": {
          "lines": [
            "// top-level page",
            "window.phantom?.solana  -> available",
            "// cross-origin iframe",
            "window.phantom          -> undefined",
            "// frame-ancestors / sandbox also blocks popups"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The dapp is embedded in a dashboard or game portal iframe and the connect button does nothing.",
          "The iframe has a sandbox attribute without allow-popups, so even a correct call cannot open the approval window.",
          "The page is served over http inside a widget, which wallets treat as insecure."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open the same dapp URL in a new top-level tab and connect there.",
          "Remove sandbox restrictions or open the wallet flow in a popup window the user opens directly.",
          "Use the embedding site's wallet connection if it exposes one to its iframes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Phantom not open when a dapp runs inside an iframe?",
        "a": "Browser extensions do not inject their provider into cross-origin iframes, so a dapp embedded inside another site cannot see Phantom's wallet object. Open the dapp in a top-level tab, or connect through the embedding site if it offers its own wallet bridge, because the iframe has no way to ask the extension directly."
      },
      {
        "q": "Does this mean the dapp is malicious?",
        "a": "No, it is normal browser isolation; click-through links usually open the dapp in a full tab."
      },
      {
        "q": "Can the iframe still sign with WalletConnect?",
        "a": "Yes, WalletConnect pairing does not depend on the injected provider and can work inside an iframe."
      },
      {
        "q": "Why do other wallets work there?",
        "a": "Some mobile wallets connect through QR codes instead of an injected extension."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-backpack-xft-session-error.html",
        "t": "Why does Backpack show an XFT session error or fail to sign in?",
        "d": "Backpack keeps a local session for its wallet, dApp connections and xNFT apps, and an XFT session error means that stored session no longer…"
      },
      {
        "h": "/qa/crypto-phantom-multichain-eth-polygon-gas.html",
        "t": "Why does Phantom say I don't have enough ETH or POL for gas on Ethereum or Polygon?",
        "d": "Phantom holds each network's assets separately, so a swap or send on Ethereum pays gas in ETH on Ethereum, Polygon in POL, and Base in ETH…"
      }
    ]
  },
  {
    "slug": "solana-phantom-token-specific-slippage",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "How do I set a different slippage limit for one token in Phantom?",
    "shortQ": "Phantom keeps one slippage setting for the swap panel and does not store a separate limit per token; the gear icon changes the current quote only. For token-specific routing and slippage, quote in Jupiter or the DEX directly and pass slippageBps per request, where a memecoin can use 2 percent and a large cap token 0.5 percent.",
    "title": "Per-Token Slippage in Phantom Swap | AutoCat",
    "desc": "Phantom keeps one slippage setting for the swap panel and does not store a separate limit per token; the gear icon changes the current quote only.",
    "keywords": "solana phantom token specific slippage, solana · phantom & solflare, how do i set a different slippage limit for one token in phantom",
    "lede": "Slippage is a per-transaction field, so a wallet that remembers one global value overwrites it on every swap.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Phantom keeps one slippage setting for the swap panel and does not store a separate limit per token; the gear icon changes the current quote only."
      },
      {
        "b": "Most common cause.",
        "t": "A memecoin swap failed with slippage exceeded because the wallet was left on the 0.5% default."
      },
      {
        "b": "The fix.",
        "t": "Open the gear icon in the Phantom swap sheet and set slippage for this trade only."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "Slippage is a per-transaction field, so a wallet that remembers one global value overwrites it on every swap."
        ],
        "code": {
          "lines": [
            "// swap settings in Phantom: max slippage",
            "// example values that fit different assets",
            "SOL / USDC pool        0.5%",
            "liquid token           1.0%",
            "new memecoin           2-5%",
            "// cap on transfer fee token: check fee first"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A memecoin swap failed with slippage exceeded because the wallet was left on the 0.5% default.",
          "A large-cap swap executed at a bad price because the global setting was raised for a memecoin.",
          "The wallet's slippage did not include the Token-2022 transfer fee, so the amount received was less than expected."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Open the gear icon in the Phantom swap sheet and set slippage for this trade only.",
          "Lower it back after a volatile trade so normal swaps keep tight protection.",
          "For fee-on-transfer tokens add the transfer fee percentage to the slippage you enter."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set a different slippage limit for one token in Phantom?",
        "a": "Phantom keeps one slippage setting for the swap panel and does not store a separate limit per token; the gear icon changes the current quote only. For token-specific routing and slippage, quote in Jupiter or the DEX directly and pass slippageBps per request, where a memecoin can use 2 percent and a large cap token 0.5 percent."
      },
      {
        "q": "Does Phantom remember the last slippage?",
        "a": "It keeps the current panel value but exposes no per-mint profile, so change it back after a volatile trade."
      },
      {
        "q": "Why does max slippage say 50 percent?",
        "a": "The slider allows extreme values for illiquid tokens, which is why the review screen also shows price impact."
      },
      {
        "q": "Is lower slippage always better?",
        "a": "Lower slippage protects the price but fails more often; it also makes a sandwich harder or easier depending on the fee."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-wallet-pnl-cost-basis-calculation.html",
        "t": "How do I calculate my Solana wallet's real profit and loss, and where do trackers get it wrong?",
        "d": "Real PnL is what you put in minus what you took out, valued in a stable unit: track every SOL deposit and withdrawal, convert each trade at…"
      },
      {
        "h": "/qa/solana-solflare-connect-ledger.html",
        "t": "How do I connect a Ledger to Solflare, and why does it show a different address?",
        "d": "Install the Solana app on the Ledger, plug it in, open Solflare and choose Access via Ledger (USB or Bluetooth depending on model), then…"
      }
    ]
  },
  {
    "slug": "solana-phantom-devnet-tokens-vanish-mainnet-switch",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why do my Phantom tokens disappear after switching back to mainnet?",
    "shortQ": "A token mint exists on one cluster only, so an airdrop received on devnet is unknown on mainnet even if the same key holds the address on both. Phantom reads balances per cluster; switch back to devnet or query the devnet RPC to see the account again.",
    "title": "Phantom Devnet Tokens Vanish on Mainnet | AutoCat",
    "desc": "A token mint exists on one cluster only, so an airdrop received on devnet is unknown on mainnet even if the same key holds the address on both.",
    "keywords": "solana phantom devnet tokens vanish, solana · phantom & solflare, why do my phantom tokens disappear after switching back to mainnet",
    "lede": "Cluster selection changes which ledger the wallet reads, and the same address can hold completely different state on mainnet, devnet and testnet.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A token mint exists on one cluster only, so an airdrop received on devnet is unknown on mainnet even if the same key holds the address on both."
      },
      {
        "b": "Why it happens.",
        "t": "The token was minted or airdropped on devnet while the wallet had devnet selected."
      },
      {
        "b": "What to do.",
        "t": "Open Settings > Developer Settings and switch the network back to Devnet."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Cluster selection changes which ledger the wallet reads, and the same address can hold completely different state on mainnet, devnet and testnet."
        ],
        "table": {
          "head": [
            "Cluster",
            "What Phantom reads",
            "Where the token is"
          ],
          "rows": [
            [
              "Mainnet",
              "Mainnet-beta RPC",
              "Only mainnet mints appear"
            ],
            [
              "Devnet",
              "Devnet RPC",
              "Devnet airdrop tokens appear"
            ],
            [
              "Custom RPC",
              "The URL you set",
              "Whatever cluster that node serves"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token was minted or airdropped on devnet while the wallet had devnet selected.",
          "Phantom switched back to mainnet after an update or a network reset to the default.",
          "The custom RPC points at a different cluster than the one the token lives on."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open Settings > Developer Settings and switch the network back to Devnet.",
          "Check the cluster in the explorer link before concluding that a token is gone.",
          "Keep devnet testing in a separate account so mainnet balances are not confused with test data."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do my Phantom tokens disappear after switching back to mainnet?",
        "a": "A token mint exists on one cluster only, so an airdrop received on devnet is unknown on mainnet even if the same key holds the address on both. Phantom reads balances per cluster; switch back to devnet or query the devnet RPC to see the account again."
      },
      {
        "q": "Is the token lost forever?",
        "a": "No, it is on the cluster where it was created and is read again when the wallet points there."
      },
      {
        "q": "Why does the same address work on both networks?",
        "a": "A key pair is just bytes and works on every cluster; only the ledger state differs."
      },
      {
        "q": "Can mainnet tokens show on devnet?",
        "a": "No, mainnet mints do not exist on devnet and the devnet RPC returns no account for them."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-phantom-token-hidden-missing.html",
        "t": "Why is my token missing or flagged as spam in Phantom?",
        "d": "Phantom auto-hides tokens it flags as spam and puts them in Manage Tokens"
      },
      {
        "h": "/qa/solana-phantom-browser-extension-freeze.html",
        "t": "Why does my Phantom browser extension freeze or make the whole browser unresponsive?",
        "d": "A Phantom tab frozen mid-connect is usually the extension's background worker stuck or waiting on a wallet request; a corrupted extension,…"
      }
    ]
  },
  {
    "slug": "solana-phantom-spam-token-airdrop-hide",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why did a token I never bought appear in my Phantom wallet?",
    "shortQ": "Anyone can send an SPL token to your address, and airdropped junk tokens are a common phishing prompt when their metadata links to a claim site. Phantom lists them or lets you hide them; never open a link from an unsolicited token and never sign anything to sell it, because that signature can be an approval for your real assets.",
    "title": "Spam Token Airdrops in Phantom: Hide or Burn | AutoCat",
    "desc": "Anyone can send an SPL token to your address, and airdropped junk tokens are a common phishing prompt when their metadata links to a claim site.",
    "keywords": "solana phantom spam token airdrop, solana · phantom & solflare, why did a token i never bought appear in my phantom wallet",
    "lede": "Receiving a token needs no permission from you, so the presence of a token in the wallet says nothing about its value.",
    "short": [
      {
        "b": "In short.",
        "t": "Anyone can send an SPL token to your address, and airdropped junk tokens are a common phishing prompt when their metadata links to a claim site."
      },
      {
        "b": "Usual trigger.",
        "t": "A dust distribution sent the token to thousands of wallets, including addresses that never traded it."
      },
      {
        "b": "How to resolve it.",
        "t": "Hide the token in Phantom rather than interacting with it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Receiving a token needs no permission from you, so the presence of a token in the wallet says nothing about its value."
        ],
        "code": {
          "lines": [
            "// a spam token usually carries",
            "name: 'Visit site-x to claim'",
            "metadata URI: an off-chain JSON with a promo link",
            "amount: huge, real liquidity: none",
            "// never sign a transaction to 'sell' an airdropped token"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A dust distribution sent the token to thousands of wallets, including addresses that never traded it.",
          "The token metadata contains a claim link designed to make the holder connect a wallet.",
          "A copy of a real ticker with a fake mint address was airdropped to look like a real project."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Hide the token in Phantom rather than interacting with it.",
          "Do not open the URI link or approve a sale transaction to get rid of it.",
          "Search the mint address on an explorer and check whether the real token uses a different one."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did a token I never bought appear in my Phantom wallet?",
        "a": "Anyone can send an SPL token to your address, and airdropped junk tokens are a common phishing prompt when their metadata links to a claim site. Phantom lists them or lets you hide them; never open a link from an unsolicited token and never sign anything to sell it, because that signature can be an approval for your real assets."
      },
      {
        "q": "Can an airdropped token steal my funds by being in the wallet?",
        "a": "No. Holding a token does nothing until you sign a transaction or approval that spends your assets."
      },
      {
        "q": "Can I close the account to get the rent back?",
        "a": "Closing a spam token account needs a burn signature; safer to leave it or use a known burn tool after checking."
      },
      {
        "q": "Why does the token show a dollar price?",
        "a": "A spam token can be listed on a DEX where its maker sets the price, which is a marketing trick and not real liquidity."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-phantom-manage-multiple-wallets.html",
        "t": "How do I add, rename or switch between several wallets in Phantom?",
        "d": "Phantom keeps several independent wallets inside one app profile; each has its own address and seed phrase, and switching wallets only…"
      },
      {
        "h": "/qa/solana-phantom-connect-popup-not-opening.html",
        "t": "Why won't Phantom connect or open a popup on a website?",
        "d": "Phantom connects in its own browser on mobile and in a supported extension on desktop"
      }
    ]
  },
  {
    "slug": "solana-phantom-nft-not-showing-compressed",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why is my compressed NFT missing from Phantom?",
    "shortQ": "Compressed NFTs live in a Bubblegum merkle tree and are read through the DAS API, so a wallet only lists them when it indexes the tree and reads the collection metadata. Phantom can show compressed NFTs after a refresh when the index has them; an unverified collection or a broken metadata URI makes the asset appear as unknown.",
    "title": "Compressed NFT Not Showing in Phantom | AutoCat",
    "desc": "Compressed NFTs live in a Bubblegum merkle tree and are read through the DAS API, so a wallet only lists them when it indexes the tree and reads the collection metadata.",
    "keywords": "solana phantom nft not showing, solana · phantom & solflare, why is my compressed nft missing from phantom",
    "lede": "A cNFT is an entry in a merkle tree, not a normal token account, so any wallet that reads only token accounts will not see it.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Compressed NFTs live in a Bubblegum merkle tree and are read through the DAS API, so a wallet only lists them when it indexes the tree and reads the collection metadata."
      },
      {
        "b": "Common trigger.",
        "t": "The wallet does not index the tree, so it sees no token account for the asset."
      },
      {
        "b": "What fixes it.",
        "t": "Refresh the NFT tab in Phantom and check the collection is verified."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "A cNFT is an entry in a merkle tree, not a normal token account, so any wallet that reads only token accounts will not see it."
        ],
        "code": {
          "lines": [
            "// cNFT lookup path",
            "tree account -> merkle proof -> asset id (IndexedAsset)",
            "DAS getAssetsByOwner(owner) -> items in Phantom",
            "missing: collection verified? metadata URI returns name/image?"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet does not index the tree, so it sees no token account for the asset.",
          "The metadata URI of the cNFT fails to load or points to an unverified collection.",
          "The cNFT was minted to a different address than the wallet asset list is reading."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Refresh the NFT tab in Phantom and check the collection is verified.",
          "Open the DAS getAssetsByOwner query with the wallet address to confirm the asset exists.",
          "Import the cNFT into a marketplace or a DAS-based viewer to see its name and image."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my compressed NFT missing from Phantom?",
        "a": "Compressed NFTs live in a Bubblegum merkle tree and are read through the DAS API, so a wallet only lists them when it indexes the tree and reads the collection metadata. Phantom can show compressed NFTs after a refresh when the index has them; an unverified collection or a broken metadata URI makes the asset appear as unknown."
      },
      {
        "q": "Will a cNFT ever appear as a token account?",
        "a": "No, compressed assets are not token accounts, so they only show in wallets with DAS support."
      },
      {
        "q": "Is my cNFT lost if the wallet does not show it?",
        "a": "No, the asset exists in the tree and the owner can still prove it."
      },
      {
        "q": "Why does it show as Unknown?",
        "a": "The metadata could not be decoded, usually a broken URI or an unverified collection."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-wallet-address-case-sensitive.html",
        "t": "Are Solana addresses case-sensitive, and what happens if I change the capitalisation?",
        "d": "Yes — a Solana address is base58 and every character is case-sensitive; changing one letter's case produces a different address or an…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "solana-phantom-price-feed-source",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Where does Phantom get the token price it displays?",
    "shortQ": "Phantom reads prices from market data aggregators and its own routing service, so the number can lag an on-chain pool by minutes and may show zero for a token whose liquidity is only on one DEX. Confirm the USD value against a DEX quote before sizing a trade, because the wallet price is informational only.",
    "title": "Phantom Token Price Source and Delay | AutoCat",
    "desc": "Phantom reads prices from market data aggregators and its own routing service, so the number can lag an on-chain pool by minutes and may show zero for a token whose liquidity is only on one DEX.",
    "keywords": "solana phantom price feed source, solana · phantom & solflare, where does phantom get the token price it displays",
    "lede": "Wallet prices are aggregated off chain and not guaranteed to match the pool your swap will execute against.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Phantom reads prices from market data aggregators and its own routing service, so the number can lag an on-chain pool by minutes and may show zero for a token whose liquidity is only on one DEX."
      },
      {
        "b": "Most common cause.",
        "t": "A new token with little liquidity shows a price from its creator's pool only."
      },
      {
        "b": "The fix.",
        "t": "Request a Jupiter quote for the actual amount before deciding a price."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Wallet prices are aggregated off chain and not guaranteed to match the pool your swap will execute against."
        ],
        "table": {
          "head": [
            "Source",
            "What it is good for",
            "Caveat"
          ],
          "rows": [
            [
              "Phantom display price",
              "Quick USD glance",
              "Can lag or miss a low-liquidity token"
            ],
            [
              "Jupiter quote",
              "The price for your amount",
              "Moves with slippage and route"
            ],
            [
              "DEX pool reserves",
              "The on-chain spot price",
              "Changes every block"
            ],
            [
              "Explorer value",
              "Indexer estimate",
              "Same lag as any indexer"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A new token with little liquidity shows a price from its creator's pool only.",
          "The displayed price is cached and does not update between refreshes during volatility.",
          "The mint has a different decimal display than the price feed assumes, so the USD number looks wrong."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Request a Jupiter quote for the actual amount before deciding a price.",
          "Check the pool reserves and the price impact in the swap review.",
          "Use the explorer or a DEX screener chart to confirm the recent traded price."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does Phantom get the token price it displays?",
        "a": "Phantom reads prices from market data aggregators and its own routing service, so the number can lag an on-chain pool by minutes and may show zero for a token whose liquidity is only on one DEX. Confirm the USD value against a DEX quote before sizing a trade, because the wallet price is informational only."
      },
      {
        "q": "Can I trust the wallet price for a limit order?",
        "a": "No, a limit order should be set from the DEX interface with the quote and expiry you choose."
      },
      {
        "q": "Why does the price differ between wallets?",
        "a": "Each wallet uses a different aggregator and cache time, so they refresh at different moments."
      },
      {
        "q": "Is the wallet price a market price?",
        "a": "It is a display estimate; the market price is the last pool trade you saw."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-wallet-pnl-cost-basis-calculation.html",
        "t": "How do I calculate my Solana wallet's real profit and loss, and where do trackers get it wrong?",
        "d": "Real PnL is what you put in minus what you took out, valued in a stable unit: track every SOL deposit and withdrawal, convert each trade at…"
      },
      {
        "h": "/qa/solana-phantom-no-quotes-available-swap.html",
        "t": "Why does Phantom say “No quotes available” when I swap?",
        "d": "No quote means no route at that size, or the token cannot be traded"
      }
    ]
  },
  {
    "slug": "solana-phantom-offramp-bank-withdraw",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "How does Phantom's cash-out to a bank work, and what can fail?",
    "shortQ": "Phantom hands the sale to an on-ramp partner that sells the token, converts to fiat and sends to the bank or card through that partner's KYC. A payout can be delayed or rejected when the partner asks for more documents or the bank refuses the deposit, and the on-chain sale itself cannot be reversed once signed.",
    "title": "Phantom Cash Out to Bank: Limits and Holds | AutoCat",
    "desc": "Phantom hands the sale to an on-ramp partner that sells the token, converts to fiat and sends to the bank or card through that partner's KYC.",
    "keywords": "solana phantom offramp bank withdraw, solana · phantom & solflare, how does phantom's cash-out to a bank work, and what can fail",
    "lede": "Two separate steps happen: a swap on chain and a fiat transfer run by a regulated payment partner.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Phantom hands the sale to an on-ramp partner that sells the token, converts to fiat and sends to the bank or card through that partner's KYC."
      },
      {
        "b": "Why it happens.",
        "t": "The payment partner requested a second identity document or source of funds before releasing the payout."
      },
      {
        "b": "What to do.",
        "t": "Check the partner's fee, limit and KYC tier on the quote screen before confirming."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Two separate steps happen: a swap on chain and a fiat transfer run by a regulated payment partner."
        ],
        "code": {
          "lines": [
            "1. Phantom -> partner quote (KYC, limit, fee)",
            "2. partner -> on-chain swap to USDC or stable",
            "3. partner sells and sends fiat to bank",
            "4. bank posts the deposit (1-5 business days)",
            "on-chain step irreversible, fiat step can be reversed"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The payment partner requested a second identity document or source of funds before releasing the payout.",
          "The receiving bank flagged a first-time crypto-related deposit and held it for review.",
          "The wallet tried to cash out a token that the partner does not support, so the quote was rejected."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the partner's fee, limit and KYC tier on the quote screen before confirming.",
          "Use a bank account in your own name that matches the KYC record.",
          "Keep the transaction hash and partner order id for the support ticket if the payout is delayed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Phantom's cash-out to a bank work, and what can fail?",
        "a": "Phantom hands the sale to an on-ramp partner that sells the token, converts to fiat and sends to the bank or card through that partner's KYC. A payout can be delayed or rejected when the partner asks for more documents or the bank refuses the deposit, and the on-chain sale itself cannot be reversed once signed."
      },
      {
        "q": "Is the on-chain sale cancelled if the bank transfer fails?",
        "a": "No, the swap already settled; the partner refunds the fiat value into its own process and the token is gone."
      },
      {
        "q": "How long does the payout take?",
        "a": "The partner states a range, usually a few business days, but a review can add more."
      },
      {
        "q": "Does Phantom hold my fiat?",
        "a": "No, the payment partner holds it until it is sent to your bank."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-phantom-disconnect-connected-apps.html",
        "t": "How do I disconnect a website or revoke an app's access in Phantom?",
        "d": "Phantom lists every site you approved under Settings → Connected Apps, and disconnecting there stops future connection requests — but any…"
      },
      {
        "h": "/qa/solana-wallet-pnl-cost-basis-calculation.html",
        "t": "How do I calculate my Solana wallet's real profit and loss, and where do trackers get it wrong?",
        "d": "Real PnL is what you put in minus what you took out, valued in a stable unit: track every SOL deposit and withdrawal, convert each trade at…"
      }
    ]
  },
  {
    "slug": "solana-phantom-send-to-sol-domain-resolve",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Does Phantom resolve a .sol name when I paste it in Send?",
    "shortQ": "Phantom resolves Solana Name Service .sol names in the Send field and fills the address the name record points to, and the transaction still sends to that address. A name that was sold, expired or has a stale record can resolve to an address its owner no longer intends, so read the resolved address before confirming.",
    "title": "Phantom Send to a .sol Name: Address Resolution | AutoCat",
    "desc": "Phantom resolves Solana Name Service .sol names in the Send field and fills the address the name record points to, and the transaction still sends to that address.",
    "keywords": "solana phantom send to sol, solana · phantom & solflare, does phantom resolve a .sol name when i paste it in send",
    "lede": "A .sol name is a lookup table entry that can be changed by its owner at any time; the address is the only thing the transfer uses.",
    "short": [
      {
        "b": "In short.",
        "t": "Phantom resolves Solana Name Service .sol names in the Send field and fills the address the name record points to, and the transaction still sends to that address."
      },
      {
        "b": "Usual trigger.",
        "t": "The name record was updated by the owner after the address was remembered, so it resolves elsewhere."
      },
      {
        "b": "How to resolve it.",
        "t": "After pasting the name, check the full resolved address against the one you saved."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "A .sol name is a lookup table entry that can be changed by its owner at any time; the address is the only thing the transfer uses."
        ],
        "code": {
          "lines": [
            "alice.sol -> getDomainOwner -> 7xK...9mP (token record)",
            "// Phantom shows: sending to 7xK...9mP",
            "// verify the full address and the name record owner",
            "// subdomains: sub.alice.sol has its own record"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The name record was updated by the owner after the address was remembered, so it resolves elsewhere.",
          "The name expired and a new owner registered it pointing at their own wallet.",
          "A similar-looking name (extra letter, different suffix) was used instead of the real one."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "After pasting the name, check the full resolved address against the one you saved.",
          "Verify the name owner on the SNS app or an explorer before a large transfer.",
          "Send a small test amount first when transferring to a name for the first time."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Phantom resolve a .sol name when I paste it in Send?",
        "a": "Phantom resolves Solana Name Service .sol names in the Send field and fills the address the name record points to, and the transaction still sends to that address. A name that was sold, expired or has a stale record can resolve to an address its owner no longer intends, so read the resolved address before confirming."
      },
      {
        "q": "What happens if the name is expired?",
        "a": "Resolution fails or returns the current record of whoever holds it now, so never send to an expired name."
      },
      {
        "q": "Does a .sol name work on other chains?",
        "a": "The name may resolve to addresses on other EVM chains too, but Phantom uses the Solana record for a Solana send."
      },
      {
        "q": "Can I send to a subdomain?",
        "a": "Yes if the subdomain has its own token record; check what address the parent shows for it."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-mobile-wallet-adapter-not-found.html",
        "t": "Why does an Android app say 'No wallet found' or fail to connect over Solana Mobile Wallet Adapter?",
        "d": "Solana Mobile Wallet Adapter hands a signing request to a wallet app through an Android intent; if no installed wallet handles that intent,…"
      },
      {
        "h": "/qa/solana-phantom-export-private-key-json.html",
        "t": "How do I export my private key from Phantom, and what is the JSON file it gives me?",
        "d": "Phantom exports a wallet as a JSON array of 64 numbers — the 32-byte seed followed by the 32-byte public key — which is exactly the keypair…"
      }
    ]
  },
  {
    "slug": "solana-phantom-mobile-sync-qr-extension",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "How do I move a Phantom wallet from the extension to the phone app?",
    "shortQ": "Phantom's sync-by-QR pairs the mobile app with the extension and copies the wallet's accounts, so the phone shows the same addresses without typing the phrase. The QR only pairs the devices; it does not export the seed, and ending the paired session in settings cuts the link.",
    "title": "Phantom Extension to Mobile: Sync by QR | AutoCat",
    "desc": "Phantom's sync-by-QR pairs the mobile app with the extension and copies the wallet's accounts, so the phone shows the same addresses without typing the phrase.",
    "keywords": "solana phantom mobile sync qr, solana · phantom & solflare, how do i move a phantom wallet from the extension to the phone app",
    "lede": "QR sync moves an encrypted copy between the paired devices under Phantom's own pairing protocol.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Phantom's sync-by-QR pairs the mobile app with the extension and copies the wallet's accounts, so the phone shows the same addresses without typing the phrase."
      },
      {
        "b": "Common trigger.",
        "t": "The phone showed a new empty account because it created a wallet instead of scanning the sync code."
      },
      {
        "b": "What fixes it.",
        "t": "Open Sync with mobile in the extension settings and scan the fresh code within its time limit."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "QR sync moves an encrypted copy between the paired devices under Phantom's own pairing protocol."
        ],
        "code": {
          "lines": [
            "desktop extension: Settings > Sync with mobile -> QR",
            "phone: Phantom -> Scan QR -> confirm",
            "both show the same addresses and history",
            "Settings -> Devices / Connected devices -> remove to end"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The phone showed a new empty account because it created a wallet instead of scanning the sync code.",
          "The QR code expired because it was scanned minutes after it was generated.",
          "The user scanned a QR from a website instead of from their own Phantom extension."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open Sync with mobile in the extension settings and scan the fresh code within its time limit.",
          "Confirm that the first address on the phone matches the desktop before sending anything.",
          "Remove the paired device in settings if the old phone is lost or sold."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I move a Phantom wallet from the extension to the phone app?",
        "a": "Phantom's sync-by-QR pairs the mobile app with the extension and copies the wallet's accounts, so the phone shows the same addresses without typing the phrase. The QR only pairs the devices; it does not export the seed, and ending the paired session in settings cuts the link."
      },
      {
        "q": "Does the QR contain my recovery phrase?",
        "a": "No, it is a pairing payload for the sync protocol; the phrase is never shown by the sync flow."
      },
      {
        "q": "Can I still type the phrase on the phone?",
        "a": "Yes, importing the phrase manually gives the same accounts on both devices."
      },
      {
        "q": "Should I delete the extension after syncing?",
        "a": "Only after confirming the phone has the full phrase backed up, because the phone copy alone is not a backup."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-solflare-staking-reward-not-showing.html",
        "t": "Why don't my Solflare staking rewards show up in the wallet?",
        "d": "Native Solana stake rewards are added to the stake account's lamports at each epoch boundary and are not a separate claimable token;…"
      },
      {
        "h": "/qa/solana-phantom-cant-send-or-sell-token.html",
        "t": "Why can't I send or sell a token in Phantom?",
        "d": "Invalid format, no fee, a frozen account or a blocked token stop a send"
      }
    ]
  },
  {
    "slug": "solana-phantom-extension-state-stale-tabs",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why does Phantom show my old balance in one browser tab?",
    "shortQ": "Each tab reads the wallet state it loaded and waits for the extension to push account changes, so after a swap in one tab the other can show the earlier balance until it receives the update or is reloaded. Refresh the tab, or read getTokenAccountBalance for the mint to see the live amount immediately.",
    "title": "Phantom Stale Balance in Another Tab | AutoCat",
    "desc": "Each tab reads the wallet state it loaded and waits for the extension to push account changes, so after a swap in one tab the other can show the earlier balance until it receives the update or is…",
    "keywords": "solana phantom extension state stale, solana · phantom & solflare, why does phantom show my old balance in one browser tab",
    "lede": "The extension broadcasts account changes, and a tab that missed the event keeps rendering the snapshot it fetched earlier.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Each tab reads the wallet state it loaded and waits for the extension to push account changes, so after a swap in one tab the other can show the earlier balance until it receives the update or is reloaded."
      },
      {
        "b": "Most common cause.",
        "t": "The tab was opened before the change and its provider did not emit the accountChanged event for this action."
      },
      {
        "b": "The fix.",
        "t": "Reload the tab and confirm that the address shown in Phantom matches the dapp."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The extension broadcasts account changes, and a tab that missed the event keeps rendering the snapshot it fetched earlier."
        ],
        "code": {
          "lines": [
            "// tab A: swap executed",
            "// tab B: still shows old balance",
            "await connection.getTokenAccountBalance(ata);",
            "// value.uiAmountString is the live balance",
            "// or refresh tab B to re-read the provider"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The tab was opened before the change and its provider did not emit the accountChanged event for this action.",
          "The dapp cached the balance in its own state and only refetches after a reload.",
          "The wallet account was switched in another tab, so this tab still points at the old public key."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Reload the tab and confirm that the address shown in Phantom matches the dapp.",
          "Read the balance from RPC with getTokenAccountBalance rather than trusting the cached number.",
          "Listen for the provider's accountChanged and disconnect events in the dapp instead of polling once."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Phantom show my old balance in one browser tab?",
        "a": "Each tab reads the wallet state it loaded and waits for the extension to push account changes, so after a swap in one tab the other can show the earlier balance until it receives the update or is reloaded. Refresh the tab, or read getTokenAccountBalance for the mint to see the live amount immediately."
      },
      {
        "q": "Is the chain wrong or only the screen?",
        "a": "Only the screen. The balance is whatever the RPC reports for the token account."
      },
      {
        "q": "Why did the address change in another tab?",
        "a": "Switching accounts in Phantom changes the active key globally across tabs."
      },
      {
        "q": "Should a dapp poll for balance?",
        "a": "It can, but subscribing to account change events and refetching after each transaction is cheaper."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-wallet-address-case-sensitive.html",
        "t": "Are Solana addresses case-sensitive, and what happens if I change the capitalisation?",
        "d": "Yes — a Solana address is base58 and every character is case-sensitive; changing one letter's case produces a different address or an…"
      },
      {
        "h": "/qa/solana-phantom-no-quotes-available-swap.html",
        "t": "Why does Phantom say “No quotes available” when I swap?",
        "d": "No quote means no route at that size, or the token cannot be traded"
      }
    ]
  },
  {
    "slug": "solana-phantom-session-expired-browser-restart",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why do I have to reconnect after restarting the browser?",
    "shortQ": "A site connection is a session, and Phantom treats an extension restart or a changed origin as a new session that needs approval again. This is expected and does not mean the site lost your funds; if a page asks for your recovery phrase to reconnect, it is a phishing page and not Phantom.",
    "title": "Phantom Reconnect After Browser Restart | AutoCat",
    "desc": "A site connection is a session, and Phantom treats an extension restart or a changed origin as a new session that needs approval again.",
    "keywords": "solana phantom session expired browser, solana · phantom & solflare, why do i have to reconnect after restarting the browser",
    "lede": "The wallet remembers which sites were trusted, but each page still has to request the current public key through the provider after the extension restarts.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A site connection is a session, and Phantom treats an extension restart or a changed origin as a new session that needs approval again."
      },
      {
        "b": "Why it happens.",
        "t": "The extension was updated or the browser restarted and the dapp only calls connect on first load."
      },
      {
        "b": "What to do.",
        "t": "Click Connect in the dapp again; approval reuses the same address."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The wallet remembers which sites were trusted, but each page still has to request the current public key through the provider after the extension restarts."
        ],
        "table": {
          "head": [
            "Event",
            "What Phantom does",
            "What the user sees"
          ],
          "rows": [
            [
              "Browser restart",
              "Provider reboots",
              "Dapp must call connect again"
            ],
            [
              "Site origin changed",
              "New origin, no permission",
              "Connect prompt again"
            ],
            [
              "Disconnect pressed",
              "Permission removed",
              "No address shared until reconnect"
            ],
            [
              "Version upgrade",
              "Extension reloads",
              "Reconnect, same address"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The extension was updated or the browser restarted and the dapp only calls connect on first load.",
          "The site moved to a new subdomain, which is a different origin for the permission store.",
          "The user clicked Disconnect inside Phantom, clearing the site's access."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Click Connect in the dapp again; approval reuses the same address.",
          "If a reconnect screen asks for a seed phrase or private key, close the tab immediately.",
          "Keep the dapp on one origin so the permission is not lost by a domain redirect."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I have to reconnect after restarting the browser?",
        "a": "A site connection is a session, and Phantom treats an extension restart or a changed origin as a new session that needs approval again. This is expected and does not mean the site lost your funds; if a page asks for your recovery phrase to reconnect, it is a phishing page and not Phantom."
      },
      {
        "q": "Did the wallet forget my address?",
        "a": "No. The address is the same; the dapp just needs a fresh permission grant to read it."
      },
      {
        "q": "Is reconnecting a transaction?",
        "a": "No. It only shares the public key and runs no fee or signature."
      },
      {
        "q": "Can I make the permission permanent?",
        "a": "No, session permissions survive only while the extension keeps the site in its trusted list."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-phantom-activity-pending-stuck.html",
        "t": "Why is my Phantom activity stuck on 'pending', and did my transaction go through?",
        "d": "A pending entry in Phantom means the wallet is still waiting for a confirmation or the signature has not landed before the blockhash…"
      },
      {
        "h": "/qa/solana-wallet-export-transaction-history-csv.html",
        "t": "How do I export my Solana wallet's transaction history to CSV for taxes or records?",
        "d": "Wallets do not store your full history — they read it from the chain — so an export means paging every signature and transaction for the…"
      }
    ]
  },
  {
    "slug": "solana-phantom-ledger-blind-signing-enable",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why does Phantom say blind signing must be enabled on my Ledger?",
    "shortQ": "Solana transactions are complex enough that the Ledger Solana app shows a hash rather than decoded details, and Ledger treats that as blind signing and refuses unless the setting is on. Enable blind signing in the Solana app settings on the device, but only after simulating the transaction in Phantom so the approval is not truly blind.",
    "title": "Phantom Ledger Blind Signing for Solana | AutoCat",
    "desc": "Solana transactions are complex enough that the Ledger Solana app shows a hash rather than decoded details, and Ledger treats that as blind signing and refuses unless the setting is on.",
    "keywords": "solana phantom ledger blind signing, solana · phantom & solflare, why does phantom say blind signing must be enabled on my ledger",
    "lede": "The device cannot display what a Solana program will do with the accounts it receives, so the setting decides whether it signs a hash.",
    "short": [
      {
        "b": "In short.",
        "t": "Solana transactions are complex enough that the Ledger Solana app shows a hash rather than decoded details, and Ledger treats that as blind signing and refuses unless the setting is on."
      },
      {
        "b": "Usual trigger.",
        "t": "The Solana app on the Ledger has blind signing disabled by default after a firmware update."
      },
      {
        "b": "How to resolve it.",
        "t": "Enable blind signing in the Solana app settings on the Ledger device."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The device cannot display what a Solana program will do with the accounts it receives, so the setting decides whether it signs a hash."
        ],
        "code": {
          "lines": [
            "// on the Ledger device",
            "open Solana app -> Settings -> Blind signing -> Enabled",
            "",
            "// in Phantom, before approving",
            "simulate -> check the decoded instructions",
            "only then press approve on the device"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The Solana app on the Ledger has blind signing disabled by default after a firmware update.",
          "The transaction includes a program the app cannot display, so it asks for blind signing approval on every signature.",
          "The Ledger Solana app is outdated and does not decode the versioned transaction fields."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Enable blind signing in the Solana app settings on the Ledger device.",
          "Simulate the transaction in Phantom and read the instruction summary before approving.",
          "Update the Ledger firmware and the Solana app to the latest version so more fields decode."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Phantom say blind signing must be enabled on my Ledger?",
        "a": "Solana transactions are complex enough that the Ledger Solana app shows a hash rather than decoded details, and Ledger treats that as blind signing and refuses unless the setting is on. Enable blind signing in the Solana app settings on the device, but only after simulating the transaction in Phantom so the approval is not truly blind."
      },
      {
        "q": "Is blind signing dangerous?",
        "a": "It signs a transaction whose contents the device cannot show, so the wallet screen is your only view of what it does."
      },
      {
        "q": "Does Phantom still show details?",
        "a": "Yes, Phantom decodes and simulates first; the device is the last check."
      },
      {
        "q": "Disable it after use?",
        "a": "Turning it off again is fine when you are not sending complex program calls."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-backpack-import-recovery-phrase.html",
        "t": "How do I import or restore a wallet in Backpack using a secret recovery phrase?",
        "d": "In Backpack choose Import wallet and enter the 12- or 24-word phrase; Backpack derives Solana and EVM addresses from it, so compare the…"
      },
      {
        "h": "/qa/solana-solflare-failed-to-fetch-rpc.html",
        "t": "Why does Solflare say 'Failed to fetch' or show zero balance?",
        "d": "Solflare reads balances and token lists over Solana RPC endpoints, so 'Failed to fetch' or a zero balance usually means the default RPC is…"
      }
    ]
  },
  {
    "slug": "solana-solflare-ledger-passphrase-address",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why does Solflare show a different address for my Ledger with a passphrase?",
    "shortQ": "A Ledger passphrase creates a separate recovery phrase, so the derived Solana address changes even though the device and PIN are the same. In Solflare pick the Ledger account and passphrase option that matches the phrase you entered, and verify the address on the device screen before signing.",
    "title": "Solflare Ledger Passphrase Gives a New Address | AutoCat",
    "desc": "A Ledger passphrase creates a separate recovery phrase, so the derived Solana address changes even though the device and PIN are the same.",
    "keywords": "solana solflare ledger passphrase address, solana · phantom & solflare, why does solflare show a different address for my ledger with a passphrase",
    "lede": "The passphrase is an extra word mixed into seed generation, and a different seed produces completely different keys.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A Ledger passphrase creates a separate recovery phrase, so the derived Solana address changes even though the device and PIN are the same."
      },
      {
        "b": "Common trigger.",
        "t": "The user attached a passphrase on the device but Solflare opened the Ledger live account without it."
      },
      {
        "b": "What fixes it.",
        "t": "Choose the passphrase option in Solflare's Ledger list and confirm the address on the device screen."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The passphrase is an extra word mixed into seed generation, and a different seed produces completely different keys."
        ],
        "code": {
          "lines": [
            "seed (24 words) + passphrase 'abc' -> seed A -> address A",
            "seed (24 words) + no passphrase -> seed B -> address B",
            "",
            "// Solflare import: Ledger -> choose passphrase option",
            "// always check the address shown on the device"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user attached a passphrase on the device but Solflare opened the Ledger live account without it.",
          "The passphrase was typed with a trailing space or a different capitalization than the one originally used.",
          "A temporary passphrase was set on the device and lost when it was powered off."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Choose the passphrase option in Solflare's Ledger list and confirm the address on the device screen.",
          "Re-enter the passphrase exactly and check the derived address matches the one holding the funds.",
          "Store the passphrase separately from the seed words so the pair can always be restored."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Solflare show a different address for my Ledger with a passphrase?",
        "a": "A Ledger passphrase creates a separate recovery phrase, so the derived Solana address changes even though the device and PIN are the same. In Solflare pick the Ledger account and passphrase option that matches the phrase you entered, and verify the address on the device screen before signing."
      },
      {
        "q": "Can I recover the passphrase wallet without the passphrase?",
        "a": "No. The passphrase is part of the seed; losing it loses access to that set of addresses."
      },
      {
        "q": "Does the passphrase per-wallet or per-device?",
        "a": "It can be attached to the device for a session or requested each time, depending on the Ledger setting."
      },
      {
        "q": "Why does the device show a different address than Solflare?",
        "a": "If they differ, the passphrase or derivation option does not match; trust the device screen."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-phantom-forgot-password-reset.html",
        "t": "I forgot my Phantom wallet password — can I reset it without my seed phrase?",
        "d": "Phantom has no email or support password reset: the password only unlocks the wallet on your device, so the way back is the secret recovery…"
      },
      {
        "h": "/qa/solana-mobile-wallet-adapter-not-found.html",
        "t": "Why does an Android app say 'No wallet found' or fail to connect over Solana Mobile Wallet Adapter?",
        "d": "Solana Mobile Wallet Adapter hands a signing request to a wallet app through an Android intent; if no installed wallet handles that intent,…"
      }
    ]
  },
  {
    "slug": "solana-solflare-stake-minimum-validator",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why does Solflare refuse to stake a small amount of SOL?",
    "shortQ": "Solflare creates a stake account that needs its own rent-exempt deposit on top of the delegated amount, and a validator can also require a minimum delegation. When the SOL you entered cannot cover both, the stake button is disabled or the transaction fails, so leave extra SOL in the wallet for rent and fees.",
    "title": "Solflare Stake Minimum and Rent Requirements | AutoCat",
    "desc": "Solflare creates a stake account that needs its own rent-exempt deposit on top of the delegated amount, and a validator can also require a minimum delegation.",
    "keywords": "solana solflare stake minimum validator, solana · phantom & solflare, why does solflare refuse to stake a small amount of sol",
    "lede": "A stake is a new account with its own lamports, so the amount staked and the amount locked for rent are two different numbers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Solflare creates a stake account that needs its own rent-exempt deposit on top of the delegated amount, and a validator can also require a minimum delegation."
      },
      {
        "b": "Most common cause.",
        "t": "The entered amount left no SOL for the stake account's rent-exempt deposit."
      },
      {
        "b": "The fix.",
        "t": "Lower the staked amount so the wallet keeps enough SOL for rent and fees."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "A stake is a new account with its own lamports, so the amount staked and the amount locked for rent are two different numbers."
        ],
        "code": {
          "lines": [
            "// stake account needs",
            "rent-exempt deposit   ~0.00084 SOL (200-byte stake account, 2026 rate)",
            "delegated stake       >= 1 SOL (activation threshold)",
            "fee                   5,000 lamports per signature",
            "// leaving 0 SOL free after staking can fail the tx"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The entered amount left no SOL for the stake account's rent-exempt deposit.",
          "The validator's minimum delegation is higher than the amount being staked.",
          "The wallet was already below the rent-exempt minimum after fees."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Lower the staked amount so the wallet keeps enough SOL for rent and fees.",
          "Check the validator's minimum stake and commission before selecting it.",
          "Stake a little more than 1 SOL so the account activates in the next epoch."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Solflare refuse to stake a small amount of SOL?",
        "a": "Solflare creates a stake account that needs its own rent-exempt deposit on top of the delegated amount, and a validator can also require a minimum delegation. When the SOL you entered cannot cover both, the stake button is disabled or the transaction fails, so leave extra SOL in the wallet for rent and fees."
      },
      {
        "q": "What is the smallest stake that activates?",
        "a": "The runtime needs at least 1 SOL delegated for a stake account to activate and earn rewards."
      },
      {
        "q": "Is the rent lost when I unstake?",
        "a": "No, the rent deposit returns to the wallet when the stake account is closed after deactivation."
      },
      {
        "q": "Why is the stake button disabled?",
        "a": "The wallet balance in SOL minus rent and fee is below what the amount field asks for."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-phantom-activity-pending-stuck.html",
        "t": "Why is my Phantom activity stuck on 'pending', and did my transaction go through?",
        "d": "A pending entry in Phantom means the wallet is still waiting for a confirmation or the signature has not landed before the blockhash…"
      },
      {
        "h": "/qa/solana-solflare-burner-wallet-create.html",
        "t": "How do I create and use a Solflare burner wallet, and why is it not showing up?",
        "d": "A Solflare burner wallet is an extra wallet created under your existing recovery phrase for connecting to sites you do not trust; it is…"
      }
    ]
  },
  {
    "slug": "solana-solflare-earn-apy-source",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Where does the APY in Solflare Earn come from?",
    "shortQ": "Solflare Earn routes deposits into third-party lending or staking protocols, and the APY shown is those protocols' published yield rather than a rate Solflare guarantees. The number moves with utilization, incentives and emissions, and a protocol loss or a withdrawal pause is a risk the depositor carries.",
    "title": "Solflare Earn APY Source and Risks | AutoCat",
    "desc": "Solflare Earn routes deposits into third-party lending or staking protocols, and the APY shown is those protocols' published yield rather than a rate Solflare guarantees.",
    "keywords": "solana solflare earn apy source, solana · phantom & solflare, where does the apy in solflare earn come from",
    "lede": "Earn is an interface over external protocols, and the yield is produced by borrowers or staking rewards inside them.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Solflare Earn routes deposits into third-party lending or staking protocols, and the APY shown is those protocols' published yield rather than a rate Solflare guarantees."
      },
      {
        "b": "Why it happens.",
        "t": "The displayed APY includes a reward token emission that ends after the campaign."
      },
      {
        "b": "What to do.",
        "t": "Open the underlying protocol to confirm which market the deposit enters and its current utilization."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Earn is an interface over external protocols, and the yield is produced by borrowers or staking rewards inside them."
        ],
        "table": {
          "head": [
            "Yield source",
            "Where the APY comes from",
            "Main risk"
          ],
          "rows": [
            [
              "Lending market",
              "Borrow interest x utilization",
              "Bad debt or liquidity lock"
            ],
            [
              "Liquid staking",
              "Staking rewards minus fee",
              "Validator or slashing risk"
            ],
            [
              "Vault",
              "Strategy returns",
              "Strategy loss or cap"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The displayed APY includes a reward token emission that ends after the campaign.",
          "Utilization jumped so the borrow rate spiked and the APY looks higher than it will hold.",
          "The deposit sits in a market where withdrawals are limited by available liquidity."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open the underlying protocol to confirm which market the deposit enters and its current utilization.",
          "Compare the base rate without reward tokens to see the sustainable yield.",
          "Check that the position can be withdrawn and how long a withdrawal would take."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does the APY in Solflare Earn come from?",
        "a": "Solflare Earn routes deposits into third-party lending or staking protocols, and the APY shown is those protocols' published yield rather than a rate Solflare guarantees. The number moves with utilization, incentives and emissions, and a protocol loss or a withdrawal pause is a risk the depositor carries."
      },
      {
        "q": "Does Solflare guarantee the APY?",
        "a": "No. It is a display of the underlying protocol's variable rate, not a fixed or insured return."
      },
      {
        "q": "Can the deposit be withdrawn at any time?",
        "a": "Only while the market has liquidity; a high utilization market may delay withdrawals."
      },
      {
        "q": "Is Earn a custodial product?",
        "a": "The assets sit in the third-party protocol, not in Solflare's custody."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-solflare-failed-to-fetch-rpc.html",
        "t": "Why does Solflare say 'Failed to fetch' or show zero balance?",
        "d": "Solflare reads balances and token lists over Solana RPC endpoints, so 'Failed to fetch' or a zero balance usually means the default RPC is…"
      },
      {
        "h": "/qa/solana-phantom-buy-sol-with-card.html",
        "t": "How do I buy SOL in Phantom with a card or Apple Pay, and where does the SOL come from?",
        "d": "Phantom's Buy button hands the purchase to a licensed third-party provider that takes your card or bank payment and sends SOL to your…"
      }
    ]
  },
  {
    "slug": "solana-solflare-qr-pair-web-mobile",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "How does Solflare's QR pairing link the mobile app to the web wallet?",
    "shortQ": "Solflare's QR pairing lets the mobile app scan a code from the web wallet so the phone holds the keys and approves transactions shown on the desktop. The pairing is a session that can be revoked from the mobile app, and a QR that arrives from a website or message rather than your own screen can be a drainer prompt.",
    "title": "Solflare QR Pairing Between Web and Mobile | AutoCat",
    "desc": "Solflare's QR pairing lets the mobile app scan a code from the web wallet so the phone holds the keys and approves transactions shown on the desktop.",
    "keywords": "solana solflare qr pair web, solana · phantom & solflare, how does solflare's qr pairing link the mobile app to the web wallet",
    "lede": "Pairing lets the phone act as the signer for the browser session without moving the seed onto the computer.",
    "short": [
      {
        "b": "In short.",
        "t": "Solflare's QR pairing lets the mobile app scan a code from the web wallet so the phone holds the keys and approves transactions shown on the desktop."
      },
      {
        "b": "Usual trigger.",
        "t": "The QR expired while the user looked for the phone and the pairing failed on scan."
      },
      {
        "b": "How to resolve it.",
        "t": "Generate a fresh QR on the Solflare web page and scan it within the time shown."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Pairing lets the phone act as the signer for the browser session without moving the seed onto the computer."
        ],
        "code": {
          "lines": [
            "web: Connect mobile -> show QR",
            "phone: Solflare app -> Scan -> approve session",
            "desktop now sends signing requests to the phone",
            "mobile: Settings -> Connected devices -> revoke"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The QR expired while the user looked for the phone and the pairing failed on scan.",
          "The phone was on a different account from the one the desktop showed, so the address did not match.",
          "The user scanned a WalletConnect QR from a website and a different app took over the request."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Generate a fresh QR on the Solflare web page and scan it within the time shown.",
          "Confirm the address in the phone matches the one on the desktop before approving.",
          "Revoke an unused pairing from the mobile app's connected devices list."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Solflare's QR pairing link the mobile app to the web wallet?",
        "a": "Solflare's QR pairing lets the mobile app scan a code from the web wallet so the phone holds the keys and approves transactions shown on the desktop. The pairing is a session that can be revoked from the mobile app, and a QR that arrives from a website or message rather than your own screen can be a drainer prompt."
      },
      {
        "q": "Does pairing send my seed to the browser?",
        "a": "No, the phone keeps the key and receives only signing requests."
      },
      {
        "q": "Is Solflare QR pairing the same as WalletConnect?",
        "a": "They look similar but Solflare's pairing is its own session between its own apps."
      },
      {
        "q": "What if I lose the paired phone?",
        "a": "Revoke the session and restore the wallet on a new device from the recovery phrase."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-wallet-adapter-react-connect-phantom.html",
        "t": "How do I add a Phantom connect button to a React dApp with Solana wallet adapter?",
        "d": "Install @solana/wallet-adapter-react and its UI package, wrap the app in ConnectionProvider and WalletProvider with PhantomWalletAdapter…"
      },
      {
        "h": "/qa/solana-phantom-no-quotes-available-swap.html",
        "t": "Why does Phantom say “No quotes available” when I swap?",
        "d": "No quote means no route at that size, or the token cannot be traded"
      }
    ]
  },
  {
    "slug": "solana-solflare-network-cluster-switch",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "How do I switch Solflare to mainnet, devnet or a custom cluster?",
    "shortQ": "Solflare keeps a network selector in its settings where mainnet, devnet and testnet or a custom RPC URL can be chosen. Switching shows the same address on the other cluster with different balances, so a token that disappears after the switch simply does not exist on the new cluster.",
    "title": "Solflare Network Switch and Custom RPC | AutoCat",
    "desc": "Solflare keeps a network selector in its settings where mainnet, devnet and testnet or a custom RPC URL can be chosen.",
    "keywords": "solana solflare network cluster switch, solana · phantom & solflare, how do i switch solflare to mainnet, devnet or a custom cluster",
    "lede": "The cluster is a property of the connection, not of the wallet, and one address exists on every cluster with different state.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Solflare keeps a network selector in its settings where mainnet, devnet and testnet or a custom RPC URL can be chosen."
      },
      {
        "b": "Common trigger.",
        "t": "The network selector was moved to devnet during testing and mainnet tokens disappeared from the list."
      },
      {
        "b": "What fixes it.",
        "t": "Open settings, find the network or cluster selector and choose Mainnet-beta."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The cluster is a property of the connection, not of the wallet, and one address exists on every cluster with different state."
        ],
        "table": {
          "head": [
            "Setting",
            "Effect"
          ],
          "rows": [
            [
              "Mainnet-beta",
              "Real funds, default after install"
            ],
            [
              "Devnet",
              "Test SOL and test tokens"
            ],
            [
              "Testnet",
              "Validator and stress-test cluster"
            ],
            [
              "Custom RPC",
              "Whatever cluster that endpoint serves"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The network selector was moved to devnet during testing and mainnet tokens disappeared from the list.",
          "A custom RPC URL points to a different cluster than the one the user expects.",
          "The wallet lists no tokens because the RPC is failing and the balance cache is empty."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open settings, find the network or cluster selector and choose Mainnet-beta.",
          "Reload the balance list and confirm the explorer links show the mainnet cluster.",
          "Point custom RPC URLs at a node that serves the intended cluster and check the genesis hash."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I switch Solflare to mainnet, devnet or a custom cluster?",
        "a": "Solflare keeps a network selector in its settings where mainnet, devnet and testnet or a custom RPC URL can be chosen. Switching shows the same address on the other cluster with different balances, so a token that disappears after the switch simply does not exist on the new cluster."
      },
      {
        "q": "Is the address the same on every cluster?",
        "a": "Yes, each key pair works on every cluster; only the ledger state and balances differ."
      },
      {
        "q": "Do devnet tokens have value?",
        "a": "No, devnet SOL and tokens exist only for testing and have no market value anywhere."
      },
      {
        "q": "How do I know which cluster I am on?",
        "a": "The wallet shows a network badge and the explorer link contains the cluster name."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-backpack-mad-lads-staking.html",
        "t": "Why can't I stake or unstake my Mad Lads in Backpack, or where are my staking rewards?",
        "d": "Mad Lads staking is an xNFT app that runs inside Backpack; the Mad Lad stays in your wallet while a soulbound coin balance accrues to that…"
      },
      {
        "h": "/qa/solana-wallet-saved-address-address-poisoning.html",
        "t": "How do I save an address in Phantom or Solflare so I don't fall for address poisoning?",
        "d": "Save the real address as a contact or address-book entry and always pick it from that list instead of copying from transaction history,…"
      }
    ]
  },
  {
    "slug": "solana-solflare-add-custom-token-mint",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "How do I add a token to Solflare by its mint address?",
    "shortQ": "In Solflare, paste the mint address into the token search and choose Add token when the asset is not in the default list; the wallet then reads the metadata from the chain and Metaplex. A token with no metadata shows the mint address as its name, and a fake mint with the same ticker is a different asset from the real one.",
    "title": "Solflare Add Custom Token by Mint Address | AutoCat",
    "desc": "In Solflare, paste the mint address into the token search and choose Add token when the asset is not in the default list; the wallet then reads the metadata from the chain and Metaplex.",
    "keywords": "solana solflare add custom token, solana · phantom & solflare, how do i add a token to solflare by its mint address",
    "lede": "Wallets list tokens by mint address, so the ticker is never the identifier that matters.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Solflare, paste the mint address into the token search and choose Add token when the asset is not in the default list; the wallet then reads the metadata from the chain and Metaplex."
      },
      {
        "b": "Most common cause.",
        "t": "The token is not in Solflare's default list because it is new or has no verified metadata."
      },
      {
        "b": "The fix.",
        "t": "Get the mint address from the project's official page or the pool page, not from a screenshot."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Wallets list tokens by mint address, so the ticker is never the identifier that matters."
        ],
        "code": {
          "lines": [
            "search: 7xK...mint  -> not indexed",
            "Add token -> Solflare reads metadata account",
            "// verify: name, symbol, image come from Metaplex metadata",
            "// fake token: same ticker, different mint"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token is not in Solflare's default list because it is new or has no verified metadata.",
          "The user copied the ticker instead of the mint address and added the wrong asset.",
          "The mint belongs to Token-2022 with extensions that the wallet does not fully render."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Get the mint address from the project's official page or the pool page, not from a screenshot.",
          "Paste the address into Solflare search and choose Add token.",
          "Check the token's explorer page for the contract name, supply and holders before trusting it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I add a token to Solflare by its mint address?",
        "a": "In Solflare, paste the mint address into the token search and choose Add token when the asset is not in the default list; the wallet then reads the metadata from the chain and Metaplex. A token with no metadata shows the mint address as its name, and a fake mint with the same ticker is a different asset from the real one."
      },
      {
        "q": "Why is the name missing?",
        "a": "The mint has no metadata account or the metadata URI cannot be read, so the wallet shows the address."
      },
      {
        "q": "Can I hide a token I added by mistake?",
        "a": "Yes, hide or remove it from the list; the on-chain account is unaffected."
      },
      {
        "q": "Does adding a token risk anything?",
        "a": "No, it only adds it to the display; interacting with it or signing for it is what carries risk."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-phantom-mobile-inapp-browser-connect.html",
        "t": "Why won't a dApp connect to my Phantom mobile wallet in the in-app browser?",
        "d": "A dApp opened in Safari or Chrome cannot see Phantom until it is opened inside Phantom's own in-app browser or handed over by a deep link,…"
      },
      {
        "h": "/qa/solana-phantom-cant-send-or-sell-token.html",
        "t": "Why can't I send or sell a token in Phantom?",
        "d": "Invalid format, no fee, a frozen account or a blocked token stop a send"
      }
    ]
  },
  {
    "slug": "solana-solflare-passphrase-derivation-index",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why does importing my seed into Solflare land on an empty account?",
    "shortQ": "Solflare can derive the address with or without a BIP-39 passphrase and at a chosen derivation option, so the default import may point at an index the phrase never used. Look through the other accounts in the wallet, or use the import settings for the derivation option the original wallet used, before concluding the phrase is wrong.",
    "title": "Solflare Seed Import: Wrong Account or Derivation | AutoCat",
    "desc": "Solflare can derive the address with or without a BIP-39 passphrase and at a chosen derivation option, so the default import may point at an index the phrase never used.",
    "keywords": "solana solflare passphrase derivation index, solana · phantom & solflare, why does importing my seed into solflare land on an empty account",
    "lede": "Seed import is not one address: the wallet picks a derivation path, and a different option gives a different first address.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Solflare can derive the address with or without a BIP-39 passphrase and at a chosen derivation option, so the default import may point at an index the phrase never used."
      },
      {
        "b": "Why it happens.",
        "t": "The original wallet used a passphrase or a different derivation option than Solflare's default."
      },
      {
        "b": "What to do.",
        "t": "Browse the account list the imported wallet offers and check indices 1 and 2."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Seed import is not one address: the wallet picks a derivation path, and a different option gives a different first address."
        ],
        "code": {
          "lines": [
            "import phrase -> default account 0 -> empty",
            "check: other accounts (index 1, 2..)",
            "check: import options -> BIP-39 passphrase / derivation",
            "compare against explorer history of the old address"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The original wallet used a passphrase or a different derivation option than Solflare's default.",
          "The funds are on account 2 or 3 of the same phrase rather than the first account shown.",
          "One word of the phrase was mistyped and the checksum still matched another valid phrase, giving an empty wallet."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Browse the account list the imported wallet offers and check indices 1 and 2.",
          "Re-import with the same passphrase and derivation option the original wallet used.",
          "Compare the old address on an explorer to confirm which derivation produces it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does importing my seed into Solflare land on an empty account?",
        "a": "Solflare can derive the address with or without a BIP-39 passphrase and at a chosen derivation option, so the default import may point at an index the phrase never used. Look through the other accounts in the wallet, or use the import settings for the derivation option the original wallet used, before concluding the phrase is wrong."
      },
      {
        "q": "Can a wrong seed produce a valid empty wallet?",
        "a": "Yes, a different but checksum-valid phrase generates a different empty set of addresses."
      },
      {
        "q": "Is my phrase invalid if the checksum fails?",
        "a": "Yes, the checksum catches typos; a wrong word is usually the cause and the wallet refuses the phrase."
      },
      {
        "q": "Which derivation path does Solana use?",
        "a": "The common path is m/44'/501'/0'/0', and Solflare offers alternatives for wallets that use another path."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-phantom-no-quotes-available-swap.html",
        "t": "Why does Phantom say “No quotes available” when I swap?",
        "d": "No quote means no route at that size, or the token cannot be traded"
      },
      {
        "h": "/qa/solana-phantom-cant-send-or-sell-token.html",
        "t": "Why can't I send or sell a token in Phantom?",
        "d": "Invalid format, no fee, a frozen account or a blocked token stop a send"
      }
    ]
  },
  {
    "slug": "solana-solflare-add-account-derivation",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "What is the difference between creating a new wallet and adding an account in Solflare?",
    "shortQ": "An added account in Solflare is derived from the same recovery phrase at the next index, so restoring that phrase restores every account. A new wallet generates a different phrase that has to be backed up separately, and sending funds to it is only safe once that new phrase is written down.",
    "title": "Solflare New Wallet vs Add Account | AutoCat",
    "desc": "An added account in Solflare is derived from the same recovery phrase at the next index, so restoring that phrase restores every account.",
    "keywords": "solana solflare add account derivation, solana · phantom & solflare, what is the difference between creating a new wallet and adding an account in solflare",
    "lede": "One recovery phrase can back many accounts, but a new wallet is a new phrase with its own backup duty.",
    "short": [
      {
        "b": "In short.",
        "t": "An added account in Solflare is derived from the same recovery phrase at the next index, so restoring that phrase restores every account."
      },
      {
        "b": "Usual trigger.",
        "t": "A new wallet was created and funded before its phrase was written down, then the browser profile was reset."
      },
      {
        "b": "How to resolve it.",
        "t": "Use Add Account when you want another address under the same backup."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "One recovery phrase can back many accounts, but a new wallet is a new phrase with its own backup duty."
        ],
        "table": {
          "head": [
            "Action",
            "Phrase",
            "Backup needed"
          ],
          "rows": [
            [
              "Add account",
              "Same phrase, next index",
              "No extra backup"
            ],
            [
              "New wallet",
              "New phrase",
              "Write the new phrase down"
            ],
            [
              "Import wallet",
              "The phrase you type",
              "It is the existing backup"
            ],
            [
              "Hardware wallet",
              "Device seed",
              "Device and PIN"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A new wallet was created and funded before its phrase was written down, then the browser profile was reset.",
          "The user expected the added account to appear when restoring only part of the phrase.",
          "Both actions look the same in the UI and the new wallet's phrase was never shown again."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use Add Account when you want another address under the same backup.",
          "When you choose New Wallet, write the new phrase onto paper before moving any funds.",
          "Verify restoration on a second device before relying on a new wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between creating a new wallet and adding an account in Solflare?",
        "a": "An added account in Solflare is derived from the same recovery phrase at the next index, so restoring that phrase restores every account. A new wallet generates a different phrase that has to be backed up separately, and sending funds to it is only safe once that new phrase is written down."
      },
      {
        "q": "Does Add Account need a new backup?",
        "a": "No, the same phrase plus the account index restores it, so one written backup covers every added account."
      },
      {
        "q": "Is a new wallet safer?",
        "a": "It isolates accounts, but only if its own phrase is backed up properly."
      },
      {
        "q": "Can I merge accounts later?",
        "a": "There is nothing to merge; moving funds between them is a normal transfer."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-solflare-failed-to-fetch-rpc.html",
        "t": "Why does Solflare say 'Failed to fetch' or show zero balance?",
        "d": "Solflare reads balances and token lists over Solana RPC endpoints, so 'Failed to fetch' or a zero balance usually means the default RPC is…"
      },
      {
        "h": "/qa/solana-mobile-wallet-adapter-not-found.html",
        "t": "Why does an Android app say 'No wallet found' or fail to connect over Solana Mobile Wallet Adapter?",
        "d": "Solana Mobile Wallet Adapter hands a signing request to a wallet app through an Android intent; if no installed wallet handles that intent,…"
      }
    ]
  },
  {
    "slug": "solana-solflare-spl-send-no-sol-fee",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why can't Solflare send an SPL token when the wallet has no SOL?",
    "shortQ": "An SPL transfer is a Solana transaction paid in SOL by the fee payer, and a destination token account that does not exist yet also needs a rent deposit. A wallet holding only the token cannot pay, so send a small amount of SOL to the address first and then retry the transfer.",
    "title": "Solflare SPL Send Needs SOL for Fees | AutoCat",
    "desc": "An SPL transfer is a Solana transaction paid in SOL by the fee payer, and a destination token account that does not exist yet also needs a rent deposit.",
    "keywords": "solana solflare spl send no, solana · phantom & solflare, why can't solflare send an spl token when the wallet has no sol",
    "lede": "The fee is always charged in the chain's native SOL, no matter which token is being sent.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An SPL transfer is a Solana transaction paid in SOL by the fee payer, and a destination token account that does not exist yet also needs a rent deposit."
      },
      {
        "b": "Common trigger.",
        "t": "The wallet received an SPL token airdrop but never any SOL, so it has no balance for fees."
      },
      {
        "b": "What fixes it.",
        "t": "Send a little SOL to the wallet address from an exchange or another wallet."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The fee is always charged in the chain's native SOL, no matter which token is being sent."
        ],
        "code": {
          "lines": [
            "// fee payer balance check",
            "tx fee: 5,000 lamports + priority fee",
            "new destination ATA: ~0.00075 SOL rent (Dec 2026 rate)",
            "wallet SOL = 0 -> transaction cannot be built"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet received an SPL token airdrop but never any SOL, so it has no balance for fees.",
          "The destination has no token account yet and the sender's SOL cannot cover the rent deposit.",
          "The wallet's SOL is all locked in staked or token accounts below the rent-exempt minimum."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Send a little SOL to the wallet address from an exchange or another wallet.",
          "If the destination is new, send enough SOL to cover the token account rent.",
          "Leave a small SOL buffer in any wallet that holds tokens so future sends do not fail."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't Solflare send an SPL token when the wallet has no SOL?",
        "a": "An SPL transfer is a Solana transaction paid in SOL by the fee payer, and a destination token account that does not exist yet also needs a rent deposit. A wallet holding only the token cannot pay, so send a small amount of SOL to the address first and then retry the transfer."
      },
      {
        "q": "Does receiving tokens also need SOL?",
        "a": "No, receiving an existing token account costs the sender nothing, but creating a new ATA needs rent paid by the sender."
      },
      {
        "q": "How much SOL is enough?",
        "a": "A few thousandths of a SOL covers the fee, and about 0.00075 SOL more is needed when a new token account must be created at the current rent rate."
      },
      {
        "q": "Can the fee be paid in the token?",
        "a": "No, Solana transaction fees are always paid in SOL by the fee payer, whatever token the transfer moves."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a transaction or message."
      },
      {
        "h": "/qa/solana-mobile-wallet-adapter-not-found.html",
        "t": "Why does an Android app say 'No wallet found' or fail to connect over Solana Mobile Wallet Adapter?",
        "d": "Solana Mobile Wallet Adapter hands a signing request to a wallet app through an Android intent; if no installed wallet handles that intent,…"
      },
      {
        "h": "/qa/solana-solflare-failed-to-fetch-rpc.html",
        "t": "Why does Solflare say 'Failed to fetch' or show zero balance?",
        "d": "Solflare reads balances and token lists over Solana RPC endpoints, so 'Failed to fetch' or a zero balance usually means the default RPC is…"
      }
    ]
  },
  {
    "slug": "solana-solflare-priority-fee-preset",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "How do I set a custom priority fee in Solflare?",
    "shortQ": "Solflare's transaction review shows a priority fee with preset levels and a custom option in micro-lamports per compute unit. The fee is charged on the compute unit limit the transaction sets, not on the compute units it uses, so a high limit with a high price overpays on a simple transfer.",
    "title": "Solflare Priority Fee Custom Preset | AutoCat",
    "desc": "Solflare's transaction review shows a priority fee with preset levels and a custom option in micro-lamports per compute unit.",
    "keywords": "solana solflare priority fee preset, solana · phantom & solflare, how do i set a custom priority fee in solflare",
    "lede": "Priority fee is a price per compute unit times the limit, and the limit is a ceiling rather than the amount consumed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Solflare's transaction review shows a priority fee with preset levels and a custom option in micro-lamports per compute unit."
      },
      {
        "b": "Most common cause.",
        "t": "A preset was chosen for a congested mint while the network is quiet, adding an unneeded fee."
      },
      {
        "b": "The fix.",
        "t": "Open the review screen, choose Custom and enter the fee in micro-lamports per CU."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Priority fee is a price per compute unit times the limit, and the limit is a ceiling rather than the amount consumed."
        ],
        "code": {
          "lines": [
            "priority fee = micro-lamports per CU x CU limit / 1e6 lamports",
            "example: 50,000 micro-lamports, 200,000 CU",
            "= 0.01 SOL maximum, even if the tx uses 30,000 CU",
            "// tip: lower the CU limit for simple transfers"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A preset was chosen for a congested mint while the network is quiet, adding an unneeded fee.",
          "The compute unit limit was left at a default far above what the instruction needs.",
          "The priority fee was set in the wrong unit, such as lamports instead of micro-lamports."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Open the review screen, choose Custom and enter the fee in micro-lamports per CU.",
          "Simulate first to see the compute units used and set the limit close to it.",
          "Use the /dev/priority-fee calculator to compare the total cost before signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set a custom priority fee in Solflare?",
        "a": "Solflare's transaction review shows a priority fee with preset levels and a custom option in micro-lamports per compute unit. The fee is charged on the compute unit limit the transaction sets, not on the compute units it uses, so a high limit with a high price overpays on a simple transfer."
      },
      {
        "q": "Is priority fee paid if the transaction fails?",
        "a": "Yes, the fee is charged for the compute units used even when the transaction fails."
      },
      {
        "q": "Does a higher fee guarantee landing?",
        "a": "No, it raises the chance in the local fee market but does not guarantee inclusion."
      },
      {
        "q": "Where does the fee go?",
        "a": "Since SIMD-0096 it goes to the leader that includes the transaction rather than being burned."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-phantom-transaction-dropped-unconfirmed.html",
        "t": "Why did Phantom say my transaction may have been dropped, and did my money move?",
        "d": "A dropped transaction expired before landing — check the signature first"
      },
      {
        "h": "/qa/solana-phantom-browser-extension-freeze.html",
        "t": "Why does my Phantom browser extension freeze or make the whole browser unresponsive?",
        "d": "A Phantom tab frozen mid-connect is usually the extension's background worker stuck or waiting on a wallet request; a corrupted extension,…"
      }
    ]
  },
  {
    "slug": "solana-solflare-onramp-payment-declined",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why did my Solflare card purchase fail at the payment step?",
    "shortQ": "Solflare hands card purchases to a third-party on-ramp, which applies its own KYC, card and bank rules, so a decline comes from that provider rather than from Solana. Providers often reject debit or prepaid cards, foreign cards or banks that block crypto, and nothing is charged unless the provider marks the order paid.",
    "title": "Solflare On-Ramp Card Payment Declined | AutoCat",
    "desc": "Solflare hands card purchases to a third-party on-ramp, which applies its own KYC, card and bank rules, so a decline comes from that provider rather than from Solana.",
    "keywords": "solana solflare onramp payment declined, solana · phantom & solflare, why did my solflare card purchase fail at the payment step",
    "lede": "The on-ramp is a separate company between the wallet and the card network, and its risk checks decide the result.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Solflare hands card purchases to a third-party on-ramp, which applies its own KYC, card and bank rules, so a decline comes from that provider rather than from Solana."
      },
      {
        "b": "Why it happens.",
        "t": "The bank declined the charge as a crypto-related transaction and did not forward it."
      },
      {
        "b": "What to do.",
        "t": "Check the on-ramp's status page and your email for the exact decline reason."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The on-ramp is a separate company between the wallet and the card network, and its risk checks decide the result."
        ],
        "table": {
          "head": [
            "Decline reason",
            "What to try"
          ],
          "rows": [
            [
              "Card type not supported",
              "Use a credit card or a supported debit card"
            ],
            [
              "3-D Secure failed",
              "Complete the bank verification prompt"
            ],
            [
              "KYC not finished",
              "Finish identity checks before paying"
            ],
            [
              "Bank blocks crypto",
              "Call the bank or use another card"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bank declined the charge as a crypto-related transaction and did not forward it.",
          "The card is a prepaid or virtual card the provider does not accept for buying crypto.",
          "The identity verification for the on-ramp account is incomplete or mismatched with the card holder."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the on-ramp's status page and your email for the exact decline reason.",
          "Complete the provider's KYC with the same name as the card holder.",
          "Ask the bank to allow the merchant or try a different card."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my Solflare card purchase fail at the payment step?",
        "a": "Solflare hands card purchases to a third-party on-ramp, which applies its own KYC, card and bank rules, so a decline comes from that provider rather than from Solana. Providers often reject debit or prepaid cards, foreign cards or banks that block crypto, and nothing is charged unless the provider marks the order paid."
      },
      {
        "q": "Was I charged anyway?",
        "a": "A declined purchase releases the authorization; no SOL is delivered until the order is marked paid."
      },
      {
        "q": "Can Solflare refund me?",
        "a": "Solflare is not the merchant; the on-ramp's support handles refunds and order status."
      },
      {
        "q": "Why did the purchase fail after the money left?",
        "a": "The order can still be cancelled if KYC or a risk check fails, and the provider returns the fiat."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-solflare-burner-wallet-create.html",
        "t": "How do I create and use a Solflare burner wallet, and why is it not showing up?",
        "d": "A Solflare burner wallet is an extra wallet created under your existing recovery phrase for connecting to sites you do not trust; it is…"
      },
      {
        "h": "/qa/solana-phantom-set-priority-fee-lower.html",
        "t": "How do I change the priority fee in Phantom, and why is my transaction paying too much SOL?",
        "d": "Phantom's transaction settings let you set the priority fee to Low, Medium, High or a custom amount before signing; a swap that suddenly…"
      }
    ]
  },
  {
    "slug": "solana-solflare-import-keystore-json",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Can Solflare import a Solana CLI keypair JSON file?",
    "shortQ": "Solflare's import accepts a recovery phrase or a private key, so a Solana CLI keypair.json, which is a 64-byte array, has to be converted to its Base58 private key or seed first. Convert the file offline and never paste a key into a website that was not opened from the official app.",
    "title": "Solflare Import Solana CLI Keypair JSON | AutoCat",
    "desc": "Solflare's import accepts a recovery phrase or a private key, so a Solana CLI keypair.json, which is a 64-byte array, has to be converted to its Base58 private key or seed first.",
    "keywords": "solana solflare import keystore json, solana · phantom & solflare, can solflare import a solana cli keypair json file",
    "lede": "The CLI keypair file is a JSON array of bytes, while the wallet import field expects a Base58 string or a mnemonic phrase.",
    "short": [
      {
        "b": "In short.",
        "t": "Solflare's import accepts a recovery phrase or a private key, so a Solana CLI keypair.json, which is a 64-byte array, has to be converted to its Base58 private key or seed first."
      },
      {
        "b": "Usual trigger.",
        "t": "The JSON array pasted into the wallet failed as an invalid private key format."
      },
      {
        "b": "How to resolve it.",
        "t": "Convert the JSON locally with a small script and encode the full 64 bytes in Base58."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The CLI keypair file is a JSON array of bytes, while the wallet import field expects a Base58 string or a mnemonic phrase."
        ],
        "code": {
          "lines": [
            "// keypair.json is 64 bytes: seed(32) + public(32)",
            "const k = JSON.parse(fs.readFileSync('id.json'));",
            "const secret = bs58.encode(Buffer.from(k));",
            "// Solflare -> Import -> Private Key -> paste secret",
            "// do this offline; delete the temp output afterwards"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The JSON array pasted into the wallet failed as an invalid private key format.",
          "The 64-byte array was truncated to 32 bytes and generated an address that did not match the original.",
          "The conversion was done on a website that stored the pasted key."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Convert the JSON locally with a small script and encode the full 64 bytes in Base58.",
          "Import the resulting private key in Solflare's Private Key import screen.",
          "Verify the imported address matches the CLI pubkey before moving funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can Solflare import a Solana CLI keypair JSON file?",
        "a": "Solflare's import accepts a recovery phrase or a private key, so a Solana CLI keypair.json, which is a 64-byte array, has to be converted to its Base58 private key or seed first. Convert the file offline and never paste a key into a website that was not opened from the official app."
      },
      {
        "q": "Is the public half in the JSON required?",
        "a": "Yes, import the full 64-byte array as Base58; a 32-byte seed given alone derives the same key on most wallets but not all import screens accept it."
      },
      {
        "q": "Is it safe to use a CLI key in a browser wallet?",
        "a": "It puts a hot key in the extension, so move those funds to a fresh wallet when possible."
      },
      {
        "q": "Which key does the JSON contain?",
        "a": "The full key pair, so anyone with that file can sign for the address."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-phantom-buy-sol-with-card.html",
        "t": "How do I buy SOL in Phantom with a card or Apple Pay, and where does the SOL come from?",
        "d": "Phantom's Buy button hands the purchase to a licensed third-party provider that takes your card or bank payment and sends SOL to your…"
      },
      {
        "h": "/qa/solana-phantom-token-hidden-missing.html",
        "t": "Why is my token missing or flagged as spam in Phantom?",
        "d": "Phantom auto-hides tokens it flags as spam and puts them in Manage Tokens"
      }
    ]
  },
  {
    "slug": "solana-solflare-ledger-derivation-path-change",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why did my Ledger address change in Solflare after a firmware update?",
    "shortQ": "After a device update Solflare may list accounts under a different derivation path or Ledger live account index, so the default account shown is not the one holding the funds. Pick the previous account entry in Solflare's Ledger list, or add the Ledger live derivation option, to see the original address again.",
    "title": "Solflare Ledger Address Changed After Update | AutoCat",
    "desc": "After a device update Solflare may list accounts under a different derivation path or Ledger live account index, so the default account shown is not the one holding the funds.",
    "keywords": "solana solflare ledger derivation path, solana · phantom & solflare, why did my ledger address change in solflare after a firmware update",
    "lede": "The device seed did not change; only the index path the wallet app asks for changed.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "After a device update Solflare may list accounts under a different derivation path or Ledger live account index, so the default account shown is not the one holding the funds."
      },
      {
        "b": "Common trigger.",
        "t": "Solflare defaulted to another derivation option after the app update and the first entry is empty."
      },
      {
        "b": "What fixes it.",
        "t": "Open Add Ledger Account and choose the derivation option and index that match the old address."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The device seed did not change; only the index path the wallet app asks for changed."
        ],
        "code": {
          "lines": [
            "Ledger legacy path   m/44'/501'/0'/0'   -> old address",
            "Ledger live path     m/44'/501'/0'/0'/0' -> other address",
            "Solflare lists both when adding a Ledger account",
            "// select the entry that matches the address holding funds"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Solflare defaulted to another derivation option after the app update and the first entry is empty.",
          "The Ledger live account index used before is no longer at position zero in the list.",
          "A second Ledger device was connected and its accounts are listed under the same name."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open Add Ledger Account and choose the derivation option and index that match the old address.",
          "Compare the address on the Ledger screen with the one that holds the funds.",
          "Label the accounts so the next update does not mix them again."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my Ledger address change in Solflare after a firmware update?",
        "a": "After a device update Solflare may list accounts under a different derivation path or Ledger live account index, so the default account shown is not the one holding the funds. Pick the previous account entry in Solflare's Ledger list, or add the Ledger live derivation option, to see the original address again."
      },
      {
        "q": "Are the funds lost?",
        "a": "No, the old path still exists on the same device seed and returns the same address when selected."
      },
      {
        "q": "Does the device show the same address?",
        "a": "The device confirms the address it will sign for; if it matches the wallet list, that is the account."
      },
      {
        "q": "Why does Ledger live differ from legacy?",
        "a": "They use different path layouts, which is why the same device seed gives different addresses."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-solflare-import-phantom-seed.html",
        "t": "How do I import my Phantom wallet into Solflare?",
        "d": "Open Solflare, choose Import wallet, paste Phantom's 12- or 24-word secret recovery phrase, and the same addresses should appear; if the…"
      },
      {
        "h": "/qa/solana-solflare-failed-to-fetch-rpc.html",
        "t": "Why does Solflare say 'Failed to fetch' or show zero balance?",
        "d": "Solflare reads balances and token lists over Solana RPC endpoints, so 'Failed to fetch' or a zero balance usually means the default RPC is…"
      }
    ]
  },
  {
    "slug": "solana-solflare-dust-token-sweep",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "How do I close empty token accounts in Solflare to reclaim SOL?",
    "shortQ": "An empty SPL token account still holds its rent-exempt deposit, and closing it returns those lamports to the wallet that owns it. Solflare's token menu offers Close for zero-balance accounts, and burning the last tokens is what makes an account empty enough to close.",
    "title": "Solflare Close Empty Token Accounts for SOL | AutoCat",
    "desc": "An empty SPL token account still holds its rent-exempt deposit, and closing it returns those lamports to the wallet that owns it.",
    "keywords": "solana solflare dust token sweep, solana · phantom & solflare, how do i close empty token accounts in solflare to reclaim sol",
    "lede": "Every token account is a small account on chain, and its rent stays locked until the account is closed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An empty SPL token account still holds its rent-exempt deposit, and closing it returns those lamports to the wallet that owns it."
      },
      {
        "b": "Most common cause.",
        "t": "The token still has a dust balance, so the Close option is unavailable."
      },
      {
        "b": "The fix.",
        "t": "Burn the remaining dust to zero in the token's menu, then choose Close account."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "Every token account is a small account on chain, and its rent stays locked until the account is closed."
        ],
        "code": {
          "lines": [
            "// empty token account ~754,475 lamports locked (Dec 2026 rent rate)",
            "burn balance to 0 -> account is empty",
            "// Solflare: token menu -> Close account",
            "lamports returned to owner wallet"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token still has a dust balance, so the Close option is unavailable.",
          "The account has a delegate or is frozen, which blocks closing from the owner's side.",
          "The wallet offers Close only for accounts it can see, and a Token-2022 account may be listed separately."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Burn the remaining dust to zero in the token's menu, then choose Close account.",
          "Check the explorer to confirm the token account is closed and the SOL arrived.",
          "Batch the closes into one transaction when many zero accounts exist."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I close empty token accounts in Solflare to reclaim SOL?",
        "a": "An empty SPL token account still holds its rent-exempt deposit, and closing it returns those lamports to the wallet that owns it. Solflare's token menu offers Close for zero-balance accounts, and burning the last tokens is what makes an account empty enough to close."
      },
      {
        "q": "What if the token is a spam airdrop?",
        "a": "Burning it requires a signature; if you do not trust the token, leave it hidden rather than interacting further."
      },
      {
        "q": "Does closing a token account affect my tokens?",
        "a": "Only zero-balance accounts can be closed, so no balance is lost."
      },
      {
        "q": "Who receives the rent?",
        "a": "The rent goes back to the account owner, which is the wallet that signed the close instruction."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-wallet-saved-address-address-poisoning.html",
        "t": "How do I save an address in Phantom or Solflare so I don't fall for address poisoning?",
        "d": "Save the real address as a contact or address-book entry and always pick it from that list instead of copying from transaction history,…"
      },
      {
        "h": "/qa/solana-solflare-burner-wallet-create.html",
        "t": "How do I create and use a Solflare burner wallet, and why is it not showing up?",
        "d": "A Solflare burner wallet is an extra wallet created under your existing recovery phrase for connecting to sites you do not trust; it is…"
      }
    ]
  },
  {
    "slug": "solana-solflare-shield-warning",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "What does Solflare do when it flags a transaction as risky?",
    "shortQ": "Solflare simulates the transaction and checks the programs, token mints and approval type against known drainer patterns before signing. A warning does not block the signature, so it is the last moment to read the decoded instructions: an unlimited approval, an unknown program or a transfer to an unfamiliar address is a reason to decline.",
    "title": "Solflare Transaction Risk Warning Meaning | AutoCat",
    "desc": "Solflare simulates the transaction and checks the programs, token mints and approval type against known drainer patterns before signing.",
    "keywords": "solana solflare shield warning, solana · phantom & solflare, what does solflare do when it flags a transaction as risky",
    "lede": "The warning is produced by simulation and a threat list, and it can miss a new drainer program that it has not seen before.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Solflare simulates the transaction and checks the programs, token mints and approval type against known drainer patterns before signing."
      },
      {
        "b": "Why it happens.",
        "t": "A new drainer program was deployed recently and is not yet on the risk list."
      },
      {
        "b": "What to do.",
        "t": "Read the decoded transaction and check the spender address and the amount."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The warning is produced by simulation and a threat list, and it can miss a new drainer program that it has not seen before."
        ],
        "table": {
          "head": [
            "Warning shows",
            "Meaning",
            "Action"
          ],
          "rows": [
            [
              "Unlimited approval",
              "Spender can take the token",
              "Set an exact amount or decline"
            ],
            [
              "Unknown program",
              "Not in the allow list",
              "Check who deployed it"
            ],
            [
              "Destination mismatch",
              "Not the address you typed",
              "Decline and re-check"
            ],
            [
              "Simulation failure",
              "The call would revert",
              "Do not send"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A new drainer program was deployed recently and is not yet on the risk list.",
          "The transaction bundles an approval with a swap, which looks like a normal swap at first glance.",
          "The warning is dismissed by habit because it also appears on ordinary dapp transactions."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the decoded transaction and check the spender address and the amount.",
          "Simulate on a different tool or the explorer before signing if anything is unclear.",
          "Decline and re-open the dapp from a bookmark you typed."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Solflare do when it flags a transaction as risky?",
        "a": "Solflare simulates the transaction and checks the programs, token mints and approval type against known drainer patterns before signing. A warning does not block the signature, so it is the last moment to read the decoded instructions: an unlimited approval, an unknown program or a transfer to an unfamiliar address is a reason to decline."
      },
      {
        "q": "Does Solflare stop the transaction?",
        "a": "No, the warning is informational and the signature stays in your control."
      },
      {
        "q": "Why did I get a warning on a normal swap?",
        "a": "The router includes an approval or an unfamiliar program, which triggers the heuristic."
      },
      {
        "q": "Is a clean warning a guarantee?",
        "a": "No, new malicious programs can pass it, so check what you sign."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-phantom-browser-extension-freeze.html",
        "t": "Why does my Phantom browser extension freeze or make the whole browser unresponsive?",
        "d": "A Phantom tab frozen mid-connect is usually the extension's background worker stuck or waiting on a wallet request; a corrupted extension,…"
      },
      {
        "h": "/qa/solana-phantom-cant-send-or-sell-token.html",
        "t": "Why can't I send or sell a token in Phantom?",
        "d": "Invalid format, no fee, a frozen account or a blocked token stop a send"
      }
    ]
  },
  {
    "slug": "solana-solflare-multiple-devices-conflict",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "What happens if the same Solflare wallet is open on two devices?",
    "shortQ": "The same seed on two devices is the same account, and its balance and history are controlled by the cluster, not by either device. A transaction sent on one device can make the other's prepared transaction fail with a stale blockhash, and a compromised device shares access to the same funds.",
    "title": "Solflare Same Wallet on Two Devices | AutoCat",
    "desc": "The same seed on two devices is the same account, and its balance and history are controlled by the cluster, not by either device.",
    "keywords": "solana solflare multiple devices conflict, solana · phantom & solflare, what happens if the same solflare wallet is open on two devices",
    "lede": "Two devices with the same phrase are two signers for one private key; the cluster only sees whichever transaction arrives first.",
    "short": [
      {
        "b": "In short.",
        "t": "The same seed on two devices is the same account, and its balance and history are controlled by the cluster, not by either device."
      },
      {
        "b": "Usual trigger.",
        "t": "Both devices prepared a spend of the same balance and the second transaction failed for insufficient lamports."
      },
      {
        "b": "How to resolve it.",
        "t": "Use separate accounts on each device or approve one transaction at a time."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Two devices with the same phrase are two signers for one private key; the cluster only sees whichever transaction arrives first."
        ],
        "code": {
          "lines": [
            "device A: prepare tx with blockhash H1",
            "device B: send tx (same SOL account)",
            "device A: send tx -> same blockhash still valid",
            "// balance may be short, or nonce/rent check fails"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Both devices prepared a spend of the same balance and the second transaction failed for insufficient lamports.",
          "A transaction built minutes earlier on the other device used an expired blockhash.",
          "One device was compromised, which means the shared phrase and all its accounts are exposed."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use separate accounts on each device or approve one transaction at a time.",
          "Refresh the quote and blockhash right before signing on the second device.",
          "If any device is suspected compromised, move funds from a clean replacement and rotate the phrase."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if the same Solflare wallet is open on two devices?",
        "a": "The same seed on two devices is the same account, and its balance and history are controlled by the cluster, not by either device. A transaction sent on one device can make the other's prepared transaction fail with a stale blockhash, and a compromised device shares access to the same funds."
      },
      {
        "q": "Is the wallet split between devices?",
        "a": "No, both devices sign for the same key and read the same on-chain state and balance."
      },
      {
        "q": "Does sending on one device cancel the other?",
        "a": "If both devices spend the same funds, the second transaction fails once the balance has already been spent."
      },
      {
        "q": "Should I keep the same seed on a laptop and phone?",
        "a": "A phone is more exposed to theft and phishing, so a hardware wallet or a separate small hot wallet is safer for daily use than the same seed on both devices."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-phantom-transaction-dropped-unconfirmed.html",
        "t": "Why did Phantom say my transaction may have been dropped, and did my money move?",
        "d": "A dropped transaction expired before landing — check the signature first"
      },
      {
        "h": "/qa/solana-phantom-forgot-password-reset.html",
        "t": "I forgot my Phantom wallet password — can I reset it without my seed phrase?",
        "d": "Phantom has no email or support password reset: the password only unlocks the wallet on your device, so the way back is the secret recovery…"
      }
    ]
  },
  {
    "slug": "solana-solflare-extension-not-injected",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Phantom & Solflare",
    "question": "Why doesn't a dapp detect Solflare in my browser?",
    "shortQ": "A dapp detects Solflare through the injected provider at window.solflare or the wallet standard registration, which only appears when the extension is enabled, unlocked and allowed on that site. Check that the tab is not an incognito or restricted page, refresh after unlocking, and on mobile use the in-app browser or WalletConnect.",
    "title": "Solflare Not Detected by a Dapp | AutoCat",
    "desc": "A dapp detects Solflare through the injected provider at window.solflare or the wallet standard registration, which only appears when the extension is enabled, unlocked and allowed on that site.",
    "keywords": "solana solflare extension not injected, solana · phantom & solflare, why doesn't a dapp detect solflare in my browser",
    "lede": "The provider object is injected into each page at load time, so a page that loaded before unlocking never sees it.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A dapp detects Solflare through the injected provider at window.solflare or the wallet standard registration, which only appears when the extension is enabled, unlocked and allowed on that site."
      },
      {
        "b": "Common trigger.",
        "t": "The dapp loaded while the Solflare extension was locked, so the provider did not register itself."
      },
      {
        "b": "What fixes it.",
        "t": "Unlock Solflare, reload the page and try the connect button again."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The provider object is injected into each page at load time, so a page that loaded before unlocking never sees it."
        ],
        "code": {
          "lines": [
            "if (window.solflare) { /* provider present */ }",
            "// wallet standard: listen on 'wallet-standard:app-ready'",
            "// absent when: extension disabled, site blocked, private window"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The dapp loaded while the Solflare extension was locked, so the provider did not register itself.",
          "The page is open in a private window where extensions are disabled by default.",
          "The site is listed under the extension's restricted sites or the extension is disabled for this origin."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Unlock Solflare, reload the page and try the connect button again.",
          "Enable the extension for private windows or open the dapp in a normal window.",
          "On mobile, open the dapp in the Solflare in-app browser or connect via WalletConnect."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why doesn't a dapp detect Solflare in my browser?",
        "a": "A dapp detects Solflare through the injected provider at window.solflare or the wallet standard registration, which only appears when the extension is enabled, unlocked and allowed on that site. Check that the tab is not an incognito or restricted page, refresh after unlocking, and on mobile use the in-app browser or WalletConnect."
      },
      {
        "q": "Does Solflare support Wallet Standard?",
        "a": "Yes, it registers as a wallet standard wallet, which is how dapps list it beside other wallets."
      },
      {
        "q": "Why does another dapp detect it?",
        "a": "That dapp may use WalletConnect QR codes rather than the injected provider."
      },
      {
        "q": "Do I need a separate Solflare wallet extension?",
        "a": "It is one extension; the mobile app is separate and connects through pairing or WalletConnect."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-phantom-cant-send-or-sell-token.html",
        "t": "Why can't I send or sell a token in Phantom?",
        "d": "Invalid format, no fee, a frozen account or a blocked token stop a send"
      },
      {
        "h": "/qa/solana-wallet-address-case-sensitive.html",
        "t": "Are Solana addresses case-sensitive, and what happens if I change the capitalisation?",
        "d": "Yes — a Solana address is base58 and every character is case-sensitive; changing one letter's case produces a different address or an…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-withdraw-excess-lamports-instruction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "How does the WithdrawExcessLamports instruction work on a Token-2022 mint?",
    "shortQ": "WithdrawExcessLamports moves lamports above the rent-exempt minimum from a Token-2022 mint account to a destination account, and the mint or token account owner must sign the instruction. It exists because extensions make a mint account larger and people sometimes send extra SOL to it; only the excess above the rent reserve can be withdrawn.",
    "title": "Token-2022 WithdrawExcessLamports Explained | AutoCat",
    "desc": "WithdrawExcessLamports moves lamports above the rent-exempt minimum from a Token-2022 mint account to a destination account, and the mint or token account owner must sign the instruction.",
    "keywords": "solana token 2022 withdraw excess, solana · spl & token-2022, how does the withdrawexcesslamports instruction work on a token-2022 mint",
    "lede": "A Token-2022 mint can hold more lamports than it needs, and the token program now lets the owner take the surplus back without closing the account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "WithdrawExcessLamports moves lamports above the rent-exempt minimum from a Token-2022 mint account to a destination account, and the mint or token account owner must sign the instruction."
      },
      {
        "b": "Most common cause.",
        "t": "Extra SOL was sent to the mint address by mistake and the wallet shows no way to recover it."
      },
      {
        "b": "The fix.",
        "t": "Build the instruction with the mint account, a destination and the owner signer set."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "A Token-2022 mint can hold more lamports than it needs, and the token program now lets the owner take the surplus back without closing the account."
        ],
        "code": {
          "lines": [
            "// instruction data",
            "one byte discriminator (WithdrawExcessLamports)",
            "accounts: [source mint/token account, destination (writable), owner (signer)]",
            "",
            "excess = account.lamports - rentExemptMinimum(account.data.len)",
            "// the reserve itself cannot be withdrawn"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Extra SOL was sent to the mint address by mistake and the wallet shows no way to recover it.",
          "A tool sent lamports with a normal transfer instead of depositing only the rent, leaving a surplus on the mint.",
          "The caller expected to withdraw the whole balance and kept the rent reserve in the account."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Build the instruction with the mint account, a destination and the owner signer set.",
          "Check the account's lamports and the rent-exempt minimum to see how much is withdrawable.",
          "Only the owner signer can call it, so use the authority that owns the token account or mint."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the WithdrawExcessLamports instruction work on a Token-2022 mint?",
        "a": "WithdrawExcessLamports moves lamports above the rent-exempt minimum from a Token-2022 mint account to a destination account, and the mint or token account owner must sign the instruction. It exists because extensions make a mint account larger and people sometimes send extra SOL to it; only the excess above the rent reserve can be withdrawn."
      },
      {
        "q": "Can I withdraw the rent too?",
        "a": "No, the rent-exempt minimum stays in the account; only lamports above it can leave."
      },
      {
        "q": "Does this work on classic SPL Token?",
        "a": "No, it is a Token-2022 instruction; a classic token account leaves excess lamports until it is closed."
      },
      {
        "q": "Who signs the instruction?",
        "a": "The authority that owns the account, for example the mint authority for a mint or the account owner for a token account."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022 explained",
        "d": "How the newer token program differs from classic SPL Token."
      },
      {
        "h": "/qa/solana-token-authority-set-null-meaning.html",
        "t": "What does it mean when a token authority is set to null?",
        "d": "Setting an authority to null with SetAuthority removes it permanently: null mint authority means no more minting, null freeze authority…"
      },
      {
        "h": "/qa/solana-spl-token-error-0xd-invalid-state.html",
        "t": "Why does SPL Token return custom program error 0xd InvalidState?",
        "d": "SPL Token custom error 0xd (InvalidState) means the instruction is not allowed while the account is in its current state. Examples include…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-transfer-fee-authority-change",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "How do I change or remove a Token-2022 transfer fee after minting?",
    "shortQ": "The transfer fee authority can call the UpdateTransferFee instruction to lower the fee or set it to zero, but the change applies only to future epochs at most and the authority can never raise the fee above the maximum that was set when the mint was initialized. Remove the authority by setting it to none, which freezes the current configuration.",
    "title": "Change a Token-2022 Transfer Fee After Mint | AutoCat",
    "desc": "The transfer fee authority can call the UpdateTransferFee instruction to lower the fee or set it to zero, but the change applies only to future epochs at most and the authority can never raise the…",
    "keywords": "solana token 2022 transfer fee, solana · spl & token-2022, how do i change or remove a token-2022 transfer fee after minting",
    "lede": "The fee lives in an extension on the mint account, and the authority that was set at initialization is the only key that can update or renounce it.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The transfer fee authority can call the UpdateTransferFee instruction to lower the fee or set it to zero, but the change applies only to future epochs at most and the authority can never raise the fee above the maximum that was set when the mint was initialized."
      },
      {
        "b": "Why it happens.",
        "t": "The authority was transferred to a multisig or burned, so the new owner does not hold the key any more."
      },
      {
        "b": "What to do.",
        "t": "Confirm the current authority from the mint's TransferFeeConfig before trying an update."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The fee lives in an extension on the mint account, and the authority that was set at initialization is the only key that can update or renounce it."
        ],
        "code": {
          "lines": [
            "// initialize (once, at mint creation)",
            "TransferFeeConfig { authority: F, withdraw_withheld_authority: W,",
            "  older_transfer_fee: { fee_bps: 250, max_fee: 1e9 },",
            "  newer_transfer_fee: { fee_bps: 100, max_fee: 1e9 } }",
            "// later",
            "UpdateTransferFee { fee_bps: 0 }   // takes effect next epoch",
            "SetAuthority { authority: none }   // locks it forever"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The authority was transferred to a multisig or burned, so the new owner does not hold the key any more.",
          "The fee was set to zero but the previous values still apply until the next epoch ends.",
          "The update attempted a fee higher than max_fee, which the program rejects."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Confirm the current authority from the mint's TransferFeeConfig before trying an update.",
          "Call UpdateTransferFee with the desired bps and wait for the epoch boundary for it to apply.",
          "Renounce only after the final fee is set, because setting the authority to none is permanent."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I change or remove a Token-2022 transfer fee after minting?",
        "a": "The transfer fee authority can call the UpdateTransferFee instruction to lower the fee or set it to zero, but the change applies only to future epochs at most and the authority can never raise the fee above the maximum that was set when the mint was initialized. Remove the authority by setting it to none, which freezes the current configuration."
      },
      {
        "q": "Can the authority set any fee later?",
        "a": "No, the max fee per transfer and the bps ceiling are fixed at initialization."
      },
      {
        "q": "Does the change apply immediately?",
        "a": "No, the older fee applies until the next epoch and the newer value takes over after it."
      },
      {
        "q": "Can I remove the extension?",
        "a": "No, extensions cannot be removed after initialization; the fee itself can only be set to zero."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022 explained",
        "d": "How the newer token program differs from classic SPL Token."
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "How does a Token-2022 transfer fee take a cut out of every swap?",
        "d": "The Token-2022 transfer fee, priced"
      },
      {
        "h": "/qa/solana-token-2022-non-transferable-soulbound.html",
        "t": "Why can't I send or sell a Token-2022 non-transferable token?",
        "d": "The Token-2022 non-transferable extension marks every token account of the mint as non-transferable, so transfers and DEX sales revert by…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-whole-balance-transfer-fee-error",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Why does transferring my whole Token-2022 fee-token balance fail?",
    "shortQ": "A Token-2022 transfer with a fee must leave enough tokens in the source account to cover the fee, which is deducted from the transferred amount and withheld on the destination account. Sending the exact full balance leaves nothing for the fee calculation, or the source account is drained and the fee cannot be accounted for.",
    "title": "Token-2022 Fee Token: Sending Full Balance Fails | AutoCat",
    "desc": "A Token-2022 transfer with a fee must leave enough tokens in the source account to cover the fee, which is deducted from the transferred amount and withheld on the destination account.",
    "keywords": "solana token 2022 whole balance, solana · spl & token-2022, why does transferring my whole token-2022 fee-token balance fail",
    "lede": "The fee is calculated from the amount sent and the source must still hold the amount plus its own accounting; the fee also changes what the recipient receives.",
    "short": [
      {
        "b": "In short.",
        "t": "A Token-2022 transfer with a fee must leave enough tokens in the source account to cover the fee, which is deducted from the transferred amount and withheld on the destination account."
      },
      {
        "b": "Usual trigger.",
        "t": "The user entered the full balance shown by the wallet, which already includes the withheld fee from earlier transfers."
      },
      {
        "b": "How to resolve it.",
        "t": "Send the balance minus one unit so the source account stays valid."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The fee is calculated from the amount sent and the source must still hold the amount plus its own accounting; the fee also changes what the recipient receives."
        ],
        "code": {
          "lines": [
            "transfer amount A, fee bps B, max fee M",
            "fee = min(A * B / 10000, M)   (rounded up)",
            "recipient gets   A - fee",
            "withheld on destination account = fee",
            "// send A - 1 so the source account is not emptied"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user entered the full balance shown by the wallet, which already includes the withheld fee from earlier transfers.",
          "The wallet displayed the amount before the fee and the transfer was rejected because the source fell below zero.",
          "The account's amount fields include both the available balance and a withheld amount the wallet did not show."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send the balance minus one unit so the source account stays valid.",
          "Check the current transfer fee bps on the mint and the max fee before sizing the transfer.",
          "Harvest the withheld fees to the mint if you need the recipient to receive the net amount cleanly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does transferring my whole Token-2022 fee-token balance fail?",
        "a": "A Token-2022 transfer with a fee must leave enough tokens in the source account to cover the fee, which is deducted from the transferred amount and withheld on the destination account. Sending the exact full balance leaves nothing for the fee calculation, or the source account is drained and the fee cannot be accounted for."
      },
      {
        "q": "Who receives the withheld fee?",
        "a": "The withheld amount sits on the recipient's token account until the withdraw authority harvests it."
      },
      {
        "q": "Is the fee charged on top of the amount?",
        "a": "No, it is deducted from the transferred amount, so the recipient receives less than the sender sends."
      },
      {
        "q": "Can I send to my own account without a fee?",
        "a": "A self-transfer between accounts you own still pays the fee unless the mint waives it."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022 explained",
        "d": "How the newer token program differs from classic SPL Token."
      },
      {
        "h": "/qa/solana-token-2022-scaled-ui-multiplier-zero.html",
        "t": "Why does a Token-2022 scaled UI amount show zero?",
        "d": "Token-2022's scaled UI amount shows zero when the multiplier is zero, not set, or the effective timestamp has not reached the configured…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-hook-execute-discriminator.html",
        "t": "What is the Transfer Hook execute discriminator in Token-2022?",
        "d": "A Token-2022 transfer hook program receives an Execute instruction whose discriminator is the first 8 bytes of…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-close-account-authority-owner",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Who can close an SPL token account, the owner or the close authority?",
    "shortQ": "An SPL token account can be closed by its owner, and also by a separate close authority if one was set with SetAuthority; the remaining lamports go to a destination you pass in the instruction. The account must have a zero token balance unless it is being closed with the owner's signature under the normal rule.",
    "title": "SPL Token Close Account: Owner vs Close Authority | AutoCat",
    "desc": "An SPL token account can be closed by its owner, and also by a separate close authority if one was set with SetAuthority; the remaining lamports go to a destination you pass in the instruction.",
    "keywords": "solana spl token close account, solana · spl & token-2022, who can close an spl token account, the owner or the close authority",
    "lede": "The close authority is an optional delegate-like permission that lets another key close the account and claim its lamports.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An SPL token account can be closed by its owner, and also by a separate close authority if one was set with SetAuthority; the remaining lamports go to a destination you pass in the instruction."
      },
      {
        "b": "Common trigger.",
        "t": "A close authority was set for a service and the user wonders who can close the account and take the rent."
      },
      {
        "b": "What fixes it.",
        "t": "Burn or move the remaining tokens to zero, then call CloseAccount with a destination account."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The close authority is an optional delegate-like permission that lets another key close the account and claim its lamports."
        ],
        "code": {
          "lines": [
            "CloseAccount accounts:",
            "[token account (writable), destination (writable), owner or close authority (signer)]",
            "",
            "// remaining lamports -> destination",
            "// token balance must be zero first"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A close authority was set for a service and the user wonders who can close the account and take the rent.",
          "The account still holds tokens, so the close instruction fails regardless of who signs.",
          "The destination account was left out, and the caller expected the lamports to return to the owner automatically."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Burn or move the remaining tokens to zero, then call CloseAccount with a destination account.",
          "Check whether a close authority exists with getAccountInfo and clear it if it was set by mistake.",
          "Sign with the owner or with the close authority, since either one is accepted."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can close an SPL token account, the owner or the close authority?",
        "a": "An SPL token account can be closed by its owner, and also by a separate close authority if one was set with SetAuthority; the remaining lamports go to a destination you pass in the instruction. The account must have a zero token balance unless it is being closed with the owner's signature under the normal rule."
      },
      {
        "q": "Can a close authority also move tokens?",
        "a": "No, it can only close the account; it does not get transfer permission over the balance."
      },
      {
        "q": "Where do the lamports go?",
        "a": "To the destination account named in the close instruction, which can be any writable account."
      },
      {
        "q": "Can I close an account with dust in it?",
        "a": "No, the token balance must be zero before the account can be closed and its rent returned."
      }
    ],
    "links": [
      {
        "h": "/glossary/freeze-authority.html",
        "t": "Freeze authority",
        "d": "How a freeze authority can stop transfers of a token."
      },
      {
        "h": "/qa/solana-spl-token-error-0x5-fixed-supply.html",
        "t": "Why does SPL Token return custom program error 0x5 FixedSupply?",
        "d": "SPL Token custom error 0x5 (FixedSupply) means the program tried to mint tokens on a mint whose mint authority is None. Once the mint…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-rounding-example.html",
        "t": "How is a Token-2022 transfer fee calculated and rounded?",
        "d": "Token-2022 computes the transfer fee as ceil(amount × fee_bps / 10,000), capped at the configured maximum fee, and subtracts it from what…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-delegate-cleared-after-transfer",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Why did my token delegate disappear after a transfer?",
    "shortQ": "The SPL Token program clears an account's delegate automatically when a transfer from that account leaves its balance at zero. This is part of the program rules: once the balance is empty the delegated allowance no longer exists, so a new Approve is needed before a spender can move tokens again.",
    "title": "SPL Token Delegate Cleared When Balance Hits Zero | AutoCat",
    "desc": "The SPL Token program clears an account's delegate automatically when a transfer from that account leaves its balance at zero.",
    "keywords": "solana spl token delegate cleared, solana · spl & token-2022, why did my token delegate disappear after a transfer",
    "lede": "A delegate is a one-account allowance, and the runtime sets it back to none the moment the account is emptied.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The SPL Token program clears an account's delegate automatically when a transfer from that account leaves its balance at zero."
      },
      {
        "b": "Most common cause.",
        "t": "The account was emptied by a sell or a sweep and the delegate was removed as a side effect."
      },
      {
        "b": "The fix.",
        "t": "Re-approve the delegate after funding the account again."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A delegate is a one-account allowance, and the runtime sets it back to none the moment the account is emptied."
        ],
        "code": {
          "lines": [
            "Account layout fields: amount, delegate (COption), delegated_amount",
            "// after transfer that sets amount = 0",
            "delegate = None, delegated_amount = 0",
            "// spender must be re-approved"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The account was emptied by a sell or a sweep and the delegate was removed as a side effect.",
          "The user approved a delegate before a deposit and the deposit did not restore the old approval.",
          "A transfer of exactly the full balance triggered the program's clear rule."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Re-approve the delegate after funding the account again.",
          "To keep a delegate, leave at least one unit of the token in the account.",
          "Check the delegate field with getAccountInfo before assuming a spender still has permission."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my token delegate disappear after a transfer?",
        "a": "The SPL Token program clears an account's delegate automatically when a transfer from that account leaves its balance at zero. This is part of the program rules: once the balance is empty the delegated allowance no longer exists, so a new Approve is needed before a spender can move tokens again."
      },
      {
        "q": "Does this happen on every transfer?",
        "a": "Only when the transfer leaves the source account at a zero balance."
      },
      {
        "q": "Is the allowance restored if tokens return?",
        "a": "No, a new deposit does not restore any delegate; a fresh Approve is required."
      },
      {
        "q": "Does this also apply to Token-2022?",
        "a": "Yes, the delegate clearing rule comes from the shared token program logic in both programs."
      }
    ],
    "links": [
      {
        "h": "/glossary/mint-authority.html",
        "t": "Mint authority",
        "d": "Who can mint more supply and what revoking it changes."
      },
      {
        "h": "/qa/solana-spl-token-close-account-reclaim-rent.html",
        "t": "How do I reclaim rent by closing an SPL token account?",
        "d": "CloseAccount empties a token account and returns its rent to a destination wallet, but only when the account's amount is zero. The owner…"
      },
      {
        "h": "/qa/solana-spl-token-error-0x5-fixed-supply.html",
        "t": "Why does SPL Token return custom program error 0x5 FixedSupply?",
        "d": "SPL Token custom error 0x5 (FixedSupply) means the program tried to mint tokens on a mint whose mint authority is None. Once the mint…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-max-decimals",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Is there a maximum number of decimals for an SPL token mint?",
    "shortQ": "An SPL mint stores decimals in one byte, so the field can hold up to 255, but practical tokens use 0 to 9 and most tools assume 9 for SOL-like tokens and 6 for USDC-like ones. Extremely high decimals overflow UI amount math in wallets and exchanges, and decimals cannot be changed after the mint has supply.",
    "title": "SPL Token Decimals: Maximum and Choosing a Value | AutoCat",
    "desc": "An SPL mint stores decimals in one byte, so the field can hold up to 255, but practical tokens use 0 to 9 and most tools assume 9 for SOL-like tokens and 6 for USDC-like ones.",
    "keywords": "solana spl token max decimals, solana · spl & token-2022, is there a maximum number of decimals for an spl token mint",
    "lede": "Decimals are a display factor of 10^d on the raw integer supply, and the field is a u8 in the mint layout.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An SPL mint stores decimals in one byte, so the field can hold up to 255, but practical tokens use 0 to 9 and most tools assume 9 for SOL-like tokens and 6 for USDC-like ones."
      },
      {
        "b": "Why it happens.",
        "t": "A token was created with 9 decimals while an exchange expected 6, so the deposit was credited wrong."
      },
      {
        "b": "What to do.",
        "t": "Choose decimals before minting: 6 or 9 covers most tokens and matches exchange expectations."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "Decimals are a display factor of 10^d on the raw integer supply, and the field is a u8 in the mint layout."
        ],
        "code": {
          "lines": [
            "// mint layout offset 44: decimals (u8, 0-255)",
            "raw supply = 1_000_000_000",
            "UI supply  = raw / 10^decimals",
            "// decimals can only be set at initialization",
            "// change impossible once the mint has supply"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A token was created with 9 decimals while an exchange expected 6, so the deposit was credited wrong.",
          "Decimals were set to a very high value and the UI amount divided the supply into dust.",
          "The user tried to change decimals after minting and found no instruction for it."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Choose decimals before minting: 6 or 9 covers most tokens and matches exchange expectations.",
          "Confirm the decimals on the exchange's listing page if the token will be listed.",
          "Mint with the final decimals from the start, because the field is fixed at initialization."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there a maximum number of decimals for an SPL token mint?",
        "a": "An SPL mint stores decimals in one byte, so the field can hold up to 255, but practical tokens use 0 to 9 and most tools assume 9 for SOL-like tokens and 6 for USDC-like ones. Extremely high decimals overflow UI amount math in wallets and exchanges, and decimals cannot be changed after the mint has supply."
      },
      {
        "q": "Can decimals be changed later?",
        "a": "No. The mint has no instruction to change decimals, so they stay as created."
      },
      {
        "q": "What happens if decimals are 0?",
        "a": "The whole supply is countable only in whole units with no fractional part."
      },
      {
        "q": "Why 9 decimals for SOL?",
        "a": "Lamports are 1e9 per SOL, so 9 decimals lets a token match that smallest unit."
      }
    ],
    "links": [
      {
        "h": "/glossary/freeze-authority.html",
        "t": "Freeze authority",
        "d": "How a freeze authority can stop transfers of a token."
      },
      {
        "h": "/qa/solana-mint-address-vs-pool-address.html",
        "t": "How do I tell a token's mint address apart from its Raydium or Orca pool address?",
        "d": "The mint address is the token itself — owned by the Token program and carrying supply and decimals — while the pool address is an AMM…"
      },
      {
        "h": "/qa/solana-spl-token-syncnative-wrapped-sol.html",
        "t": "How do I update a wrapped SOL balance with SPL Token SyncNative?",
        "d": "A wrapped SOL account's balance only changes through token instructions, so after sending plain SOL to its address you must call the…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-metadata-byte-limits",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "What are the byte limits for a token name, symbol and URI?",
    "shortQ": "The Metaplex Token Metadata account stores the name in 32 bytes, the symbol in 10 bytes and the URI in 200 bytes, all UTF-8. Multi-byte characters such as emoji or Korean take more than one byte each, so a name that looks short can exceed the limit and the create or update instruction fails.",
    "title": "Token Metadata Limits: Name 32, Symbol 10, URI 200 | AutoCat",
    "desc": "The Metaplex Token Metadata account stores the name in 32 bytes, the symbol in 10 bytes and the URI in 200 bytes, all UTF-8.",
    "keywords": "solana spl token metadata byte, solana · spl & token-2022, what are the byte limits for a token name, symbol and uri",
    "lede": "The metadata fields are fixed-size byte arrays, so the limit counts bytes and not characters.",
    "short": [
      {
        "b": "In short.",
        "t": "The Metaplex Token Metadata account stores the name in 32 bytes, the symbol in 10 bytes and the URI in 200 bytes, all UTF-8."
      },
      {
        "b": "Usual trigger.",
        "t": "An emoji or Korean character pushed the name over 32 bytes while it looked like a short string."
      },
      {
        "b": "How to resolve it.",
        "t": "Count Buffer.byteLength(name, 'utf8'), not name.length, before sending."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The metadata fields are fixed-size byte arrays, so the limit counts bytes and not characters."
        ],
        "code": {
          "lines": [
            "name   [u8; 32]   max 32 bytes",
            "symbol [u8; 10]   max 10 bytes",
            "uri    [u8; 200]  max 200 bytes",
            "",
            "// UTF-8 bytes, not characters",
            "'CAT'  = 3 bytes   '🐱' = 4 bytes   '고양이' = 9 bytes"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An emoji or Korean character pushed the name over 32 bytes while it looked like a short string.",
          "A long metadata URI with a query string exceeded 200 bytes and was truncated or rejected.",
          "A trailing null padding or a copied string from a template added invisible bytes."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Count Buffer.byteLength(name, 'utf8'), not name.length, before sending.",
          "Keep the metadata JSON off chain at a short URI and store only the link in the URI field.",
          "Shorten the symbol to 10 bytes or fewer to stay compatible with wallets and exchanges."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the byte limits for a token name, symbol and URI?",
        "a": "The Metaplex Token Metadata account stores the name in 32 bytes, the symbol in 10 bytes and the URI in 200 bytes, all UTF-8. Multi-byte characters such as emoji or Korean take more than one byte each, so a name that looks short can exceed the limit and the create or update instruction fails."
      },
      {
        "q": "Is the limit enforced by the program?",
        "a": "Yes, the create and update instructions reject data longer than the field size."
      },
      {
        "q": "Can the URI point to any host?",
        "a": "Yes, any HTTPS URL that returns metadata JSON works as long as it fits in 200 bytes."
      },
      {
        "q": "Does Token-2022 embedded metadata have the same limits?",
        "a": "The embedded metadata pointer format has its own length fields and can store larger values."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022 explained",
        "d": "How the newer token program differs from classic SPL Token."
      },
      {
        "h": "/qa/solana-spl-token-close-account-reclaim-rent.html",
        "t": "How do I reclaim rent by closing an SPL token account?",
        "d": "CloseAccount empties a token account and returns its rent to a destination wallet, but only when the account's amount is zero. The owner…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-hook-mint-check.html",
        "t": "What is a Token-2022 transfer hook and why is it risky?",
        "d": "A Token-2022 mint can enable the TransferHook extension, naming a program that runs on every transfer of the token and can reject transfers…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-metadata-json-required-fields",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Which fields must a token metadata JSON file include?",
    "shortQ": "The off-chain metadata JSON should contain name, symbol, description, image and seller_fee_basis_points, plus attributes, properties with files and category. Wallets and explorers read name, symbol and image first, and a missing image or a broken HTTPS link shows the token as unknown even when the on-chain URI is valid.",
    "title": "Token Metadata JSON: Fields Wallets Require | AutoCat",
    "desc": "The off-chain metadata JSON should contain name, symbol, description, image and seller_fee_basis_points, plus attributes, properties with files and category.",
    "keywords": "solana spl token metadata json, solana · spl & token-2022, which fields must a token metadata json file include",
    "lede": "The on-chain account stores only a URI, so the JSON it points to is what wallets render for the token.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The off-chain metadata JSON should contain name, symbol, description, image and seller_fee_basis_points, plus attributes, properties with files and category."
      },
      {
        "b": "Common trigger.",
        "t": "The URI returns HTML or a 404, so the wallet cannot parse any field."
      },
      {
        "b": "What fixes it.",
        "t": "Host the JSON and the image at stable HTTPS URLs and open them in a private window to test."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The on-chain account stores only a URI, so the JSON it points to is what wallets render for the token."
        ],
        "table": {
          "head": [
            "Field",
            "Required",
            "Notes"
          ],
          "rows": [
            [
              "name",
              "Yes",
              "Shown in wallets"
            ],
            [
              "symbol",
              "Yes",
              "Short ticker"
            ],
            [
              "image",
              "Yes",
              "HTTPS URL, PNG or SVG"
            ],
            [
              "description",
              "Recommended",
              "Short text"
            ],
            [
              "properties.files",
              "Recommended",
              "Image and type list"
            ]
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The URI returns HTML or a 404, so the wallet cannot parse any field.",
          "The image URL is on a host that blocks hot linking or uses the wrong CORS policy.",
          "The JSON is valid but lacks the symbol, so wallets show the mint address only."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Host the JSON and the image at stable HTTPS URLs and open them in a private window to test.",
          "Include name, symbol, image, description and properties.files in the JSON.",
          "Check the JSON parses with a normal JSON parser and returns application/json."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which fields must a token metadata JSON file include?",
        "a": "The off-chain metadata JSON should contain name, symbol, description, image and seller_fee_basis_points, plus attributes, properties with files and category. Wallets and explorers read name, symbol and image first, and a missing image or a broken HTTPS link shows the token as unknown even when the on-chain URI is valid."
      },
      {
        "q": "Does the metadata JSON get stored on chain?",
        "a": "No, only its URI is on chain; the JSON lives on a web host or IPFS gateway."
      },
      {
        "q": "What if the image is an SVG?",
        "a": "SVG works in many wallets but some explorers rasterize it and may not display it."
      },
      {
        "q": "Can I update the JSON later?",
        "a": "Yes, replacing the file behind the same URI changes what wallets display without an on-chain update."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/solana-spl-token-error-0x1-insufficient-funds.html",
        "t": "Why does SPL Token return custom program error 0x1 InsufficientFunds?",
        "d": "SPL Token custom error 0x1 (InsufficientFunds) means the transfer or burn amount is larger than the token account's balance in base units.…"
      },
      {
        "h": "/qa/solana-token-2022-withheld-fees-collect.html",
        "t": "Where do Token-2022 withheld transfer fees go, and who can withdraw them?",
        "d": "The fee is withheld inside each recipient token account, not sent straight to a wallet: the mint's withdrawWithheldAuthority collects it…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-freeze-authority-revoked-thaw",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Can a frozen SPL account be thawed after the freeze authority is revoked?",
    "shortQ": "No. Once the freeze authority is set to none there is no key that can sign ThawAccount, so an account frozen before that point stays frozen permanently. Tokens in it cannot be moved or burned by the owner, which is why revoking the freeze authority is usually good for holders only when no account is frozen.",
    "title": "Frozen Token Account After Freeze Authority Revoked | AutoCat",
    "desc": "No. Once the freeze authority is set to none there is no key that can sign ThawAccount, so an account frozen before that point stays frozen permanently.",
    "keywords": "solana spl token freeze authority, solana · spl & token-2022, can a frozen spl account be thawed after the freeze authority is revoked",
    "lede": "ThawAccount requires the mint's freeze authority signature, and a revoked authority cannot be restored or replaced.",
    "short": [
      {
        "b": "The short answer.",
        "t": "No. Once the freeze authority is set to none there is no key that can sign ThawAccount, so an account frozen before that point stays frozen permanently."
      },
      {
        "b": "Most common cause.",
        "t": "The authority was revoked while a holder's account was still frozen for compliance or a bug."
      },
      {
        "b": "The fix.",
        "t": "Thaw any frozen accounts before revoking the freeze authority."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "ThawAccount requires the mint's freeze authority signature, and a revoked authority cannot be restored or replaced."
        ],
        "code": {
          "lines": [
            "// mint has freezeAuthority: null after revoke",
            "getAccountInfo(ata).state = frozen",
            "ThawAccount -> needs mint freezeAuthority signer",
            "// no authority -> instruction cannot be signed"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The authority was revoked while a holder's account was still frozen for compliance or a bug.",
          "A token was minted with default account state frozen and the authority was then set to none.",
          "The user confused revoking the freeze authority with unfreezing existing accounts."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Thaw any frozen accounts before revoking the freeze authority.",
          "Check the mint's freezeAuthority field and the account state before moving tokens.",
          "If you are a holder of a frozen token, contact the project; on chain there is no other way to thaw."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a frozen SPL account be thawed after the freeze authority is revoked?",
        "a": "No. Once the freeze authority is set to none there is no key that can sign ThawAccount, so an account frozen before that point stays frozen permanently. Tokens in it cannot be moved or burned by the owner, which is why revoking the freeze authority is usually good for holders only when no account is frozen."
      },
      {
        "q": "Can the authority be set again after none?",
        "a": "No, SetAuthority to none is final, and the mint has no path to restore a freeze authority."
      },
      {
        "q": "Does the owner still own the frozen tokens?",
        "a": "Yes, the balance belongs to the owner but transfers fail while the account is frozen."
      },
      {
        "q": "What about Token-2022 default frozen accounts?",
        "a": "New accounts initialize frozen and need the freeze authority to thaw them, so revoking it early locks them."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/solana-token-2022-account-type-byte-165.html",
        "t": "Why is a Token-2022 account 187 bytes when the layout is 165?",
        "d": "Why a Token-2022 account is not 165 bytes"
      },
      {
        "h": "/qa/solana-token-2022-group-pointer-member.html",
        "t": "What are Token-2022 token group pointer and group member pointers?",
        "d": "The Token-2022 TokenGroup extension lets a mint declare a token group with a maximum size, and a member mint stores a GroupPointer (the…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-transferchecked-adds-decimals-check",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "What does TransferChecked check that a plain Transfer does not?",
    "shortQ": "TransferChecked takes the mint account and the expected decimals in the instruction, so the token program can verify the decimals and the mint match the source and destination accounts. A plain Transfer only carries the amount, which makes a wrong-decimals argument or a confused-deputy account substitution possible for programs that do not check.",
    "title": "TransferChecked vs Transfer: Decimals and Mint Check | AutoCat",
    "desc": "TransferChecked takes the mint account and the expected decimals in the instruction, so the token program can verify the decimals and the mint match the source and destination accounts.",
    "keywords": "solana spl token transferchecked adds, solana · spl & token-2022, what does transferchecked check that a plain transfer does not",
    "lede": "The checked variant adds two fields the program can compare against the accounts, which closes a class of integration bugs.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "TransferChecked takes the mint account and the expected decimals in the instruction, so the token program can verify the decimals and the mint match the source and destination accounts."
      },
      {
        "b": "Why it happens.",
        "t": "A program passed the wrong decimals to TransferChecked and the call failed with MintDecimalsMismatch."
      },
      {
        "b": "What to do.",
        "t": "Use TransferChecked with the mint account and the mint's decimals in every transfer."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The checked variant adds two fields the program can compare against the accounts, which closes a class of integration bugs."
        ],
        "table": {
          "head": [
            "Instruction",
            "Accounts",
            "Checks"
          ],
          "rows": [
            [
              "Transfer",
              "source, destination, owner",
              "Balance and owner only"
            ],
            [
              "TransferChecked",
              "source, mint, destination, owner",
              "Mint, decimals, balance, owner"
            ],
            [
              "ApproveChecked",
              "source, mint, delegate, owner",
              "Mint and decimals"
            ],
            [
              "BurnChecked",
              "account, mint, owner",
              "Mint and decimals"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A program passed the wrong decimals to TransferChecked and the call failed with MintDecimalsMismatch.",
          "A dapp used plain Transfer and moved a token whose mint differed from the one displayed.",
          "The mint account was passed as the destination by mistake, which only the checked accounts layout would catch."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use TransferChecked with the mint account and the mint's decimals in every transfer.",
          "Read decimals from the mint account once and reuse the value rather than hardcoding 9.",
          "Keep the account order source, mint, destination, authority as the program expects."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does TransferChecked check that a plain Transfer does not?",
        "a": "TransferChecked takes the mint account and the expected decimals in the instruction, so the token program can verify the decimals and the mint match the source and destination accounts. A plain Transfer only carries the amount, which makes a wrong-decimals argument or a confused-deputy account substitution possible for programs that do not check."
      },
      {
        "q": "Do I always need the mint account?",
        "a": "For TransferChecked yes; it is the account the program compares decimals and mint against."
      },
      {
        "q": "Is Transfer still safe?",
        "a": "It works when the program already validated the accounts, but the checked version is the safer default."
      },
      {
        "q": "Why MintDecimalsMismatch?",
        "a": "The decimals passed in instruction data differ from the decimals field in the mint account."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/solana-spl-token-error-0x11-account-frozen.html",
        "t": "Why does SPL Token return custom program error 0x11 AccountFrozen?",
        "d": "SPL Token custom error 0x11 (AccountFrozen) means the token account's state is Frozen, so the token program blocks transfers, burns and…"
      },
      {
        "h": "/qa/solana-spl-token-error-0x5-fixed-supply.html",
        "t": "Why does SPL Token return custom program error 0x5 FixedSupply?",
        "d": "SPL Token custom error 0x5 (FixedSupply) means the program tried to mint tokens on a mint whose mint authority is None. Once the mint…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-burn-full-supply-mint-open",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Does burning the entire supply close the mint account?",
    "shortQ": "Burning every token brings the mint's supply to zero but leaves the mint account open and its rent locked, and anyone with the mint authority can still mint again. To remove the mint you must set the mint authority to none and close the account with the mint close authority on Token-2022, or on classic SPL there is no close instruction at all.",
    "title": "Burn to Zero Supply Does Not Close the Mint | AutoCat",
    "desc": "Burning every token brings the mint's supply to zero but leaves the mint account open and its rent locked, and anyone with the mint authority can still mint again.",
    "keywords": "solana spl token burn full, solana · spl & token-2022, does burning the entire supply close the mint account",
    "lede": "Burn changes the supply field; the mint account, its authorities and its rent are separate state.",
    "short": [
      {
        "b": "In short.",
        "t": "Burning every token brings the mint's supply to zero but leaves the mint account open and its rent locked, and anyone with the mint authority can still mint again."
      },
      {
        "b": "Usual trigger.",
        "t": "The team burned the supply but kept the mint authority, so holders could not verify the supply is final."
      },
      {
        "b": "How to resolve it.",
        "t": "Set the mint authority to none first to make the zero supply final."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Burn changes the supply field; the mint account, its authorities and its rent are separate state."
        ],
        "code": {
          "lines": [
            "getMint(mint).supply = 0       // after burning all tokens",
            "mint.mintAuthority = still set // can mint again",
            "// classic SPL: no CloseMint instruction",
            "// Token-2022: CloseMint needs mintCloseAuthority and supply 0"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The team burned the supply but kept the mint authority, so holders could not verify the supply is final.",
          "The user expected the rent of the mint account to return after a burn.",
          "The mint close authority was never set, so Token-2022 cannot close it either."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set the mint authority to none first to make the zero supply final.",
          "On Token-2022 set the mint close authority before closing, and close only with supply zero.",
          "Verify the mint account's authorities on an explorer rather than trusting a burn announcement."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does burning the entire supply close the mint account?",
        "a": "Burning every token brings the mint's supply to zero but leaves the mint account open and its rent locked, and anyone with the mint authority can still mint again. To remove the mint you must set the mint authority to none and close the account with the mint close authority on Token-2022, or on classic SPL there is no close instruction at all."
      },
      {
        "q": "Is a burn reversible?",
        "a": "No, but a mint authority that still exists can issue new supply at any time."
      },
      {
        "q": "Can the mint rent be recovered on SPL Token?",
        "a": "No, classic SPL Token has no instruction to close a mint account, so its rent stays locked."
      },
      {
        "q": "What does the mint close authority do?",
        "a": "It is a Token-2022 authority that allows closing the mint once the supply is zero."
      }
    ],
    "links": [
      {
        "h": "/glossary/freeze-authority.html",
        "t": "Freeze authority",
        "d": "How a freeze authority can stop transfers of a token."
      },
      {
        "h": "/qa/solana-token-rugcheck-vs-simulate-trade.html",
        "t": "Should I trust RugCheck or a live trade simulation more?",
        "d": "They answer different questions: RugCheck is a static risk scan of authorities, liquidity locks, holder concentration and metadata at check…"
      },
      {
        "h": "/qa/solana-spl-token-error-0x11-account-frozen.html",
        "t": "Why does SPL Token return custom program error 0x11 AccountFrozen?",
        "d": "SPL Token custom error 0x11 (AccountFrozen) means the token account's state is Frozen, so the token program blocks transfers, burns and…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-approve-zero-address-delegate",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "What happens if I approve the zero address or the owner as a delegate?",
    "shortQ": "Approve sets the delegate field to the address you pass, so approving the zero address writes a delegate that can never sign; it does not mean revoke. To remove a delegate use Revoke, and approving the owner address is just an allowance the owner could already use without a delegate.",
    "title": "SPL Approve to Zero Address or Owner | AutoCat",
    "desc": "Approve sets the delegate field to the address you pass, so approving the zero address writes a delegate that can never sign; it does not mean revoke.",
    "keywords": "solana spl token approve zero, solana · spl & token-2022, what happens if i approve the zero address or the owner as a delegate",
    "lede": "The program writes the delegate field literally, so a zero address is stored as a delegate rather than treated as none.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Approve sets the delegate field to the address you pass, so approving the zero address writes a delegate that can never sign; it does not mean revoke."
      },
      {
        "b": "Common trigger.",
        "t": "A tool called Approve with the system program id to revoke and left a delegate pointing at it."
      },
      {
        "b": "What fixes it.",
        "t": "Call Revoke to clear a delegate and the delegated_amount field."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The program writes the delegate field literally, so a zero address is stored as a delegate rather than treated as none."
        ],
        "code": {
          "lines": [
            "Approve { amount }  accounts: [account, delegate, owner]",
            "// delegate = 11111111111111111111111111111111 is NOT revoke",
            "Revoke accounts: [account, owner]",
            "// after Revoke: delegate = None, delegated_amount = 0"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A tool called Approve with the system program id to revoke and left a delegate pointing at it.",
          "The owner approved itself as delegate while testing and left the allowance open.",
          "A dapp instruction used Approve instead of Revoke in its close flow."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call Revoke to clear a delegate and the delegated_amount field.",
          "If you see the zero address as delegate, run Revoke to clean the account state.",
          "Read the delegate field with getParsedAccountInfo to confirm it is cleared."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if I approve the zero address or the owner as a delegate?",
        "a": "Approve sets the delegate field to the address you pass, so approving the zero address writes a delegate that can never sign; it does not mean revoke. To remove a delegate use Revoke, and approving the owner address is just an allowance the owner could already use without a delegate."
      },
      {
        "q": "Can the zero address ever sign?",
        "a": "No, it is not a key pair, so a delegate set to it can never move tokens; it just stays stored."
      },
      {
        "q": "Is approving the owner harmless?",
        "a": "The owner can already transfer the balance, so the allowance adds no power but confuses audits."
      },
      {
        "q": "How do I check who my delegate is?",
        "a": "getAccountInfo parses the account and shows the delegate field."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022 explained",
        "d": "How the newer token program differs from classic SPL Token."
      },
      {
        "h": "/qa/solana-token-rugcheck-vs-simulate-trade.html",
        "t": "Should I trust RugCheck or a live trade simulation more?",
        "d": "They answer different questions: RugCheck is a static risk scan of authorities, liquidity locks, holder concentration and metadata at check…"
      },
      {
        "h": "/qa/solana-token-2022-permanent-delegate-risk.html",
        "t": "What is a Token-2022 permanent delegate, and why is it a risk?",
        "d": "The permanent delegate extension gives one address the power to transfer or burn any holder's tokens forever, and the extension cannot be…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-balance-shows-less-than-sent",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Why does my Token-2022 balance show less than I sent?",
    "shortQ": "A Token-2022 mint with the transfer fee extension deducts a fee from each transfer, and the withheld part is stored in the recipient's token account rather than in the available balance. Wallets that display only the available amount show less than was sent, while the withheld fees are collected by the withdraw authority later.",
    "title": "Token-2022 Balance Less Than Sent: Fee Withheld | AutoCat",
    "desc": "A Token-2022 mint with the transfer fee extension deducts a fee from each transfer, and the withheld part is stored in the recipient's token account rather than in the available balance.",
    "keywords": "solana token 2022 balance shows, solana · spl & token-2022, why does my token-2022 balance show less than i sent",
    "lede": "The account has two amount fields: the spendable amount and a withheld amount that belongs to the fees.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Token-2022 mint with the transfer fee extension deducts a fee from each transfer, and the withheld part is stored in the recipient's token account rather than in the available balance."
      },
      {
        "b": "Most common cause.",
        "t": "The token was created with a transfer fee extension and each transfer takes a percentage."
      },
      {
        "b": "The fix.",
        "t": "Decode the account with the Token-2022 layout to see the withheld amount."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The account has two amount fields: the spendable amount and a withheld amount that belongs to the fees."
        ],
        "code": {
          "lines": [
            "Token-2022 account fields:",
            "amount            spendable balance",
            "withheld_amount   fees not yet harvested",
            "// displayed by most wallets: amount only",
            "getAccountInfo -> tokenAmount + withheld (if decoded)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token was created with a transfer fee extension and each transfer takes a percentage.",
          "The wallet shows only the spendable amount and hides the withheld field.",
          "The fee was set to a non-zero value after the first transfer, so earlier quotes look off."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Decode the account with the Token-2022 layout to see the withheld amount.",
          "Check the mint's TransferFeeConfig for the current bps and max fee.",
          "Ask the withdraw authority to harvest the fees if you need the full amount available."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Token-2022 balance show less than I sent?",
        "a": "A Token-2022 mint with the transfer fee extension deducts a fee from each transfer, and the withheld part is stored in the recipient's token account rather than in the available balance. Wallets that display only the available amount show less than was sent, while the withheld fees are collected by the withdraw authority later."
      },
      {
        "q": "Can I disable the transfer fee?",
        "a": "Only the fee authority can set it to zero, and the change applies from the next epoch."
      },
      {
        "q": "Who can withdraw the withheld fees?",
        "a": "Only the withdraw withheld authority set at initialization can collect the withheld fees from accounts."
      },
      {
        "q": "Is the withheld amount mine?",
        "a": "It stays in your token account but belongs to the fee configuration and is paid out when harvested."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/solana-token-2022-confidential-proof-size.html",
        "t": "Why does a Token-2022 confidential transfer fail on proof size?",
        "d": "Confidential transfers use zero-knowledge proofs (ElGamal ciphertexts and range proofs) stored in extra account space. A failure on proof…"
      },
      {
        "h": "/qa/solana-token-2022-interest-bearing-explained.html",
        "t": "What is Token-2022's interest-bearing extension, and why does my token balance keep growing?",
        "d": "Token-2022 interest-bearing mints store an interest rate and a start timestamp; wallets that support the extension show a scaled uiAmount…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-mintto-multisig-missing-signature",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Why does MintTo fail when the mint authority is a multisig?",
    "shortQ": "When the mint authority is an SPL multisig account, MintTo must include the multisig account plus enough signer accounts to reach its threshold, and the multisig account is not a signer itself. Omitting the signer accounts or passing fewer than the threshold returns a missing signature error.",
    "title": "MintTo Multisig: Missing Signer Signatures | AutoCat",
    "desc": "When the mint authority is an SPL multisig account, MintTo must include the multisig account plus enough signer accounts to reach its threshold, and the multisig account is not a signer itself.",
    "keywords": "solana spl token mintto multisig, solana · spl & token-2022, why does mintto fail when the mint authority is a multisig",
    "lede": "The token program reads the multisig's m-of-n configuration and counts the signer accounts that follow the authority in the account list.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "When the mint authority is an SPL multisig account, MintTo must include the multisig account plus enough signer accounts to reach its threshold, and the multisig account is not a signer itself."
      },
      {
        "b": "Why it happens.",
        "t": "The transaction listed the multisig address as the only signer, and the program saw no member signatures."
      },
      {
        "b": "What to do.",
        "t": "Include the multisig account and at least m member signers after it in the account list."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The token program reads the multisig's m-of-n configuration and counts the signer accounts that follow the authority in the account list."
        ],
        "code": {
          "lines": [
            "// accounts for MintTo with multisig (threshold 2 of 3)",
            "[mint, destination, multisig_authority, signer1, signer2, ...signer3 optional]",
            "// multisig_authority is NOT a signer",
            "// need at least m signers among the rest"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transaction listed the multisig address as the only signer, and the program saw no member signatures.",
          "Fewer signer accounts were included than the multisig threshold requires.",
          "One of the signer keys was included but did not sign the message."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Include the multisig account and at least m member signers after it in the account list.",
          "Collect signatures from threshold members before sending the transaction.",
          "Check the multisig's m, n and members via getAccountInfo on the multisig account."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does MintTo fail when the mint authority is a multisig?",
        "a": "When the mint authority is an SPL multisig account, MintTo must include the multisig account plus enough signer accounts to reach its threshold, and the multisig account is not a signer itself. Omitting the signer accounts or passing fewer than the threshold returns a missing signature error."
      },
      {
        "q": "Does the multisig account sign?",
        "a": "No, the multisig account is read as configuration only; the member signers sign the transaction."
      },
      {
        "q": "Can the members be changed?",
        "a": "Yes, through the multisig program's authority instructions signed by the threshold."
      },
      {
        "q": "What error shows a threshold miss?",
        "a": "The runtime returns MissingSignature or a signature verification error, depending on which account did not sign."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022 explained",
        "d": "How the newer token program differs from classic SPL Token."
      },
      {
        "h": "/qa/solana-token-simulate-buy-sell-roundtrip.html",
        "t": "How can I simulate a buy and sell round trip before trading a Solana token?",
        "d": "Build a small buy transaction and a sell transaction for the same amount, then simulate both with simulateTransaction (sigVerify false,…"
      },
      {
        "h": "/qa/solana-token-change-decimals-possible.html",
        "t": "Can I change my SPL token's decimals after it was created?",
        "d": "No — the decimals field is fixed in the mint account when the token is created and no SPL Token or Token-2022 instruction changes it; if…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-zero-amount-transfer-fee",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Does a zero-amount SPL transfer cost a fee?",
    "shortQ": "A transfer of zero tokens still creates a valid Solana transaction and pays the base network fee, and with a Token-2022 transfer fee extension a zero amount produces a zero fee because the fee is a percentage of the amount. Some wallets refuse to send zero amounts, and a zero transfer has no effect on balances.",
    "title": "Zero-Amount Token Transfer and Fees | AutoCat",
    "desc": "A transfer of zero tokens still creates a valid Solana transaction and pays the base network fee, and with a Token-2022 transfer fee extension a zero amount produces a zero fee because the fee is a…",
    "keywords": "solana spl token zero amount, solana · spl & token-2022, does a zero-amount spl transfer cost a fee",
    "lede": "The network fee is per signature, while the token fee is a function of the amount, so zero amount means only the network cost.",
    "short": [
      {
        "b": "In short.",
        "t": "A transfer of zero tokens still creates a valid Solana transaction and pays the base network fee, and with a Token-2022 transfer fee extension a zero amount produces a zero fee because the fee is a percentage of the amount."
      },
      {
        "b": "Usual trigger.",
        "t": "The user sent zero by mistake and expected no transaction at all."
      },
      {
        "b": "How to resolve it.",
        "t": "Do not send zero unless you are testing; it costs a fee and changes nothing."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The network fee is per signature, while the token fee is a function of the amount, so zero amount means only the network cost."
        ],
        "code": {
          "lines": [
            "tx fee: 5,000 lamports per signature",
            "token fee: ceil(0 * bps / 10000) = 0",
            "// a zero transfer changes no balance",
            "// some dapps use it as a memo or a test call"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent zero by mistake and expected no transaction at all.",
          "A test transaction of zero tokens still paid the base fee and a priority fee.",
          "The destination account was created by the zero transfer and needed its rent deposit."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Do not send zero unless you are testing; it costs a fee and changes nothing.",
          "If a destination token account does not exist, the transfer creates it and pays rent.",
          "Simulate first to see whether the destination account will be created."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does a zero-amount SPL transfer cost a fee?",
        "a": "A transfer of zero tokens still creates a valid Solana transaction and pays the base network fee, and with a Token-2022 transfer fee extension a zero amount produces a zero fee because the fee is a percentage of the amount. Some wallets refuse to send zero amounts, and a zero transfer has no effect on balances."
      },
      {
        "q": "Is a zero transfer rejected by the program?",
        "a": "No, the token program accepts a zero amount as long as the accounts are valid."
      },
      {
        "q": "Does it trigger a delegate clear?",
        "a": "No, a zero transfer does not empty the account, so the delegate stays."
      },
      {
        "q": "What is the cheapest way to test a transfer?",
        "a": "Send one smallest unit and check the destination account; that still pays one network fee."
      }
    ],
    "links": [
      {
        "h": "/glossary/freeze-authority.html",
        "t": "Freeze authority",
        "d": "How a freeze authority can stop transfers of a token."
      },
      {
        "h": "/qa/solana-token-account-owner-wrong-program.html",
        "t": "Why does selling a Token-2022 token fail with 'owner does not match' or pick the wrong token account?",
        "d": "An SPL token account is owned by the token program that manages its mint, not by the wallet; if the mint is Token-2022 and the dApp sends a…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-payout-less.html",
        "t": "Why does a Token-2022 token quote one price but pay out less after the transfer fee?",
        "d": "A swap quote shows the gross amount the pool will send, but a Token-2022 transfer fee is withheld from the transferred amount on its way…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-extension-init-order",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "In what order must Token-2022 mint extensions be initialized?",
    "shortQ": "The base mint must be initialized first and each extension's Initialize instruction must follow it, in the order the extensions appear in the account, before any tokens are minted. Padding accounts for the extensions are allocated at creation with getMintLen, because the account size cannot grow once the mint exists.",
    "title": "Token-2022 Extension Initialization Order | AutoCat",
    "desc": "The base mint must be initialized first and each extension's Initialize instruction must follow it, in the order the extensions appear in the account, before any tokens are minted.",
    "keywords": "solana token 2022 extension init, solana · spl & token-2022, in what order must token-2022 mint extensions be initialized",
    "lede": "Extensions are a TLV list appended to the mint account, and the size is fixed at account creation.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The base mint must be initialized first and each extension's Initialize instruction must follow it, in the order the extensions appear in the account, before any tokens are minted."
      },
      {
        "b": "Common trigger.",
        "t": "An extension was initialized after tokens had already been minted, which the program rejects."
      },
      {
        "b": "What fixes it.",
        "t": "Compute the length with getMintLen for every extension and pass it to SystemProgram.createAccount."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Extensions are a TLV list appended to the mint account, and the size is fixed at account creation."
        ],
        "code": {
          "lines": [
            "const len = getMintLen([ExtensionType.TransferFeeConfig, ExtensionType.MetadataPointer]);",
            "createAccount(mint, len, TOKEN_2022_PROGRAM_ID)",
            "initializeMint2(...)",
            "initializeTransferFeeConfig(...)",
            "initializeMetadataPointer(...)",
            "mintTo(...)   // only after all extensions are initialized"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An extension was initialized after tokens had already been minted, which the program rejects.",
          "The account was created with the base length only, so there was no room for the TLV entries.",
          "The extension's authority was set after initialization rather than during its initialize call."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute the length with getMintLen for every extension and pass it to SystemProgram.createAccount.",
          "Call initializeMint, then each extension's initialize instruction, then mint.",
          "Use the Token-2022 program id for createAccount, not the classic SPL program."
        ]
      }
    ],
    "faq": [
      {
        "q": "In what order must Token-2022 mint extensions be initialized?",
        "a": "The base mint must be initialized first and each extension's Initialize instruction must follow it, in the order the extensions appear in the account, before any tokens are minted. Padding accounts for the extensions are allocated at creation with getMintLen, because the account size cannot grow once the mint exists."
      },
      {
        "q": "Can I add an extension to an existing mint?",
        "a": "No, extensions are set up at account creation; you cannot add one to a mint already in use."
      },
      {
        "q": "What happens if initialize order is wrong?",
        "a": "The instruction fails with an error from the extension program and no state changes."
      },
      {
        "q": "Which account size is needed?",
        "a": "The base mint plus the TLV size of every extension, returned by getMintLen."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/solana-mint-owner-spl-vs-token-2022.html",
        "t": "How do I tell whether a Solana token uses the SPL Token program or Token-2022?",
        "d": "Read the mint account's owner field with getAccountInfo: TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA is the original SPL Token program and…"
      },
      {
        "h": "/qa/solana-mint-account-82-byte-layout.html",
        "t": "Where do supply and decimals live in a Solana mint account?",
        "d": "Where supply and decimals live in an 82-byte mint"
      }
    ]
  },
  {
    "slug": "solana-token-2022-wallet-zero-balance-extension",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Why does my Token-2022 token show a zero balance in some wallets?",
    "shortQ": "A wallet that lists token accounts only for the classic SPL Token program will not read a Token-2022 token account, so the balance shows as zero or the token is missing. Token-2022 accounts belong to the other program id, and a wallet or explorer must query both programs to see the balance.",
    "title": "Token-2022 Zero Balance in Some Wallets | AutoCat",
    "desc": "A wallet that lists token accounts only for the classic SPL Token program will not read a Token-2022 token account, so the balance shows as zero or the token is missing.",
    "keywords": "solana token 2022 wallet zero, solana · spl & token-2022, why does my token-2022 token show a zero balance in some wallets",
    "lede": "The owner program id of the token account decides which wallet query returns it, and many tools only query the classic program.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A wallet that lists token accounts only for the classic SPL Token program will not read a Token-2022 token account, so the balance shows as zero or the token is missing."
      },
      {
        "b": "Most common cause.",
        "t": "The wallet uses the classic SPL program id filter for its balance lookup."
      },
      {
        "b": "The fix.",
        "t": "Query getTokenAccountsByOwner with both program ids or without a program filter."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The owner program id of the token account decides which wallet query returns it, and many tools only query the classic program."
        ],
        "code": {
          "lines": [
            "SPL Token    TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
            "Token-2022   TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb",
            "// getTokenAccountsByOwner requires a programId filter",
            "// query both to see every token account"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet uses the classic SPL program id filter for its balance lookup.",
          "The explorer page was opened with the SPL Token tab selected rather than the Token-2022 program.",
          "The token account was created under the other program id by a tool that used the wrong default."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Query getTokenAccountsByOwner with both program ids or without a program filter.",
          "Use an explorer that shows the account owner program id to confirm which program holds the account.",
          "Ask the wallet vendor for Token-2022 support or use a wallet that supports it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Token-2022 token show a zero balance in some wallets?",
        "a": "A wallet that lists token accounts only for the classic SPL Token program will not read a Token-2022 token account, so the balance shows as zero or the token is missing. Token-2022 accounts belong to the other program id, and a wallet or explorer must query both programs to see the balance."
      },
      {
        "q": "Is my token lost if a wallet shows zero?",
        "a": "No, the account exists under Token-2022 and any client that queries that program sees the balance."
      },
      {
        "q": "Can I move the token to a classic SPL account?",
        "a": "No, a token's program is fixed by its mint; you cannot convert a Token-2022 token to classic."
      },
      {
        "q": "How do I check which program my token uses?",
        "a": "Look at the account owner field in the explorer or in getAccountInfo's owner."
      }
    ],
    "links": [
      {
        "h": "/glossary/freeze-authority.html",
        "t": "Freeze authority",
        "d": "How a freeze authority can stop transfers of a token."
      },
      {
        "h": "/qa/solana-token-amount-decimals-uiamount.html",
        "t": "Why does a token balance come back as a huge integer?",
        "d": "Why token amounts are integers with decimals"
      },
      {
        "h": "/qa/solana-token-2022-non-transferable-soulbound.html",
        "t": "Why can't I send or sell a Token-2022 non-transferable token?",
        "d": "The Token-2022 non-transferable extension marks every token account of the mint as non-transferable, so transfers and DEX sales revert by…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-tlv-uninitialized-padding",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "What is the uninitialized padding in a Token-2022 account?",
    "shortQ": "A Token-2022 account stores extensions as TLV entries after the base account, and uninitialized space is filled with an uninitialized padding entry whose type is 0 and whose length covers the remaining bytes. When the account is reallocated to add an extension, the program splits that padding entry into a new entry and a smaller one.",
    "title": "Token-2022 TLV Uninitialized Padding | AutoCat",
    "desc": "A Token-2022 account stores extensions as TLV entries after the base account, and uninitialized space is filled with an uninitialized padding entry whose type is 0 and whose length covers the…",
    "keywords": "solana token 2022 tlv uninitialized, solana · spl & token-2022, what is the uninitialized padding in a token-2022 account",
    "lede": "The TLV area is a chain of (type, length, value) records, and the padding record keeps the account's size valid until space is used.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A Token-2022 account stores extensions as TLV entries after the base account, and uninitialized space is filled with an uninitialized padding entry whose type is 0 and whose length covers the remaining bytes."
      },
      {
        "b": "Why it happens.",
        "t": "A decoder loops over TLV entries and fails on type 0 because it expects only known extensions."
      },
      {
        "b": "What to do.",
        "t": "Skip entries with type 0 in any custom TLV parser."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The TLV area is a chain of (type, length, value) records, and the padding record keeps the account's size valid until space is used."
        ],
        "code": {
          "lines": [
            "// TLV entry layout",
            "u16 type   (0 = Uninitialized padding)",
            "u16 length",
            "u8[length] value",
            "// reallocate splits padding into the new extension + rest"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A decoder loops over TLV entries and fails on type 0 because it expects only known extensions.",
          "The account was reallocated and the old padding length no longer matches the buffer.",
          "The account has no padding left, so a reallocate for a new extension fails."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Skip entries with type 0 in any custom TLV parser.",
          "Use getMintLen with the extra space you expect to need so reallocation stays possible.",
          "Rely on the token program for reallocation rather than editing the TLV bytes by hand."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the uninitialized padding in a Token-2022 account?",
        "a": "A Token-2022 account stores extensions as TLV entries after the base account, and uninitialized space is filled with an uninitialized padding entry whose type is 0 and whose length covers the remaining bytes. When the account is reallocated to add an extension, the program splits that padding entry into a new entry and a smaller one."
      },
      {
        "q": "Is padding the same as an extension?",
        "a": "No, it is a filler entry that marks unused space inside the account."
      },
      {
        "q": "Can the padding be removed?",
        "a": "It shrinks automatically as new extensions take its space in the account."
      },
      {
        "q": "Why does my decoder see type 0?",
        "a": "That is the padding entry the program writes to fill the unused tail of the TLV area."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/solana-token-2022-mint-close-authority-check.html",
        "t": "What does a Token-2022 mint close authority mean for holders?",
        "d": "The MintCloseAuthority extension on a Token-2022 mint lets its close authority close the mint account when the supply is zero. For holders…"
      },
      {
        "h": "/qa/solana-spl-token-error-0x11-account-frozen.html",
        "t": "Why does SPL Token return custom program error 0x11 AccountFrozen?",
        "d": "SPL Token custom error 0x11 (AccountFrozen) means the token account's state is Frozen, so the token program blocks transfers, burns and…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-metadata-update-authority-none",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "What happens if I set a token's metadata update authority to none?",
    "shortQ": "Setting the update authority to none makes the Metaplex metadata immutable, so no key can change the name, symbol, URI or creators afterwards. That can build trust for a finished project, but a broken image or a wrong symbol can no longer be fixed, and the update authority cannot be restored.",
    "title": "Token Metadata Update Authority Set to None | AutoCat",
    "desc": "Setting the update authority to none makes the Metaplex metadata immutable, so no key can change the name, symbol, URI or creators afterwards.",
    "keywords": "solana spl token metadata update, solana · spl & token-2022, what happens if i set a token's metadata update authority to none",
    "lede": "The update authority is a single optional key on the metadata account, and burning it is a one-way action.",
    "short": [
      {
        "b": "In short.",
        "t": "Setting the update authority to none makes the Metaplex metadata immutable, so no key can change the name, symbol, URI or creators afterwards."
      },
      {
        "b": "Usual trigger.",
        "t": "The authority was set to none before the metadata JSON was finalized and uploaded."
      },
      {
        "b": "How to resolve it.",
        "t": "Finalize the JSON and image and verify them in a wallet before renouncing the authority."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The update authority is a single optional key on the metadata account, and burning it is a one-way action."
        ],
        "code": {
          "lines": [
            "metadata.updateAuthority = '111...' (none)",
            "UpdateMetadataAccountV2 -> fails: no authority",
            "// what stays editable: nothing in metadata",
            "// what stays separate: on-chain supply and mint authority"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The authority was set to none before the metadata JSON was finalized and uploaded.",
          "The team lost the key when a wallet was deleted and the metadata can no longer be fixed.",
          "A creator swapped the authority to none to lock a collectible before finishing the collection fields."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Finalize the JSON and image and verify them in a wallet before renouncing the authority.",
          "Keep a multisig as the update authority if any future change is possible.",
          "Check the authority with an explorer before you burn it, because it cannot be restored."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if I set a token's metadata update authority to none?",
        "a": "Setting the update authority to none makes the Metaplex metadata immutable, so no key can change the name, symbol, URI or creators afterwards. That can build trust for a finished project, but a broken image or a wrong symbol can no longer be fixed, and the update authority cannot be restored."
      },
      {
        "q": "Can the update authority be restored?",
        "a": "No, setting the update authority to none is final for that metadata account and cannot be undone."
      },
      {
        "q": "Does renouncing affect minting?",
        "a": "No, minting is controlled by the mint authority on the token mint, a different field."
      },
      {
        "q": "Does an immutable token show a verified badge?",
        "a": "Verification depends on the creator verification records, not on the update authority alone."
      }
    ],
    "links": [
      {
        "h": "/glossary/mint-authority.html",
        "t": "Mint authority",
        "d": "Who can mint more supply and what revoking it changes."
      },
      {
        "h": "/qa/solana-token-2022-confidential-transfer-balances.html",
        "t": "What are Token-2022 confidential transfers, and why can't a scanner see the balances?",
        "d": "Confidential transfer is a Token-2022 extension that keeps token balances and transfer amounts encrypted on chain using zero-knowledge…"
      },
      {
        "h": "/qa/solana-token-deployer-launch-buy-check.html",
        "t": "How do I check how much of a new Solana token the deployer bought in the launch transaction?",
        "d": "Open the coin's creation transaction and read the token balance change of the deployer's wallet: the launch buy, if any, shows as tokens…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-emoji-symbol-metadata",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "How are emoji symbols stored in a token's metadata?",
    "shortQ": "The metadata symbol is stored as UTF-8 bytes, so an emoji takes four bytes of the 10-byte symbol field and leaves room for only two ASCII characters beside it. Wallets and exchanges often normalize or strip emoji, so a symbol that relies on an emoji may look different or be rejected in listings.",
    "title": "Emoji in Token Symbol: UTF-8 Bytes and Limits | AutoCat",
    "desc": "The metadata symbol is stored as UTF-8 bytes, so an emoji takes four bytes of the 10-byte symbol field and leaves room for only two ASCII characters beside it.",
    "keywords": "solana spl token emoji symbol, solana · spl & token-2022, how are emoji symbols stored in a token's metadata",
    "lede": "The symbol field is a byte array, and emoji are multi-byte characters that consume the limit faster than letters.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The metadata symbol is stored as UTF-8 bytes, so an emoji takes four bytes of the 10-byte symbol field and leaves room for only two ASCII characters beside it."
      },
      {
        "b": "Common trigger.",
        "t": "The symbol was set to several emoji and exceeded the 10-byte limit, failing the create call."
      },
      {
        "b": "What fixes it.",
        "t": "Count the UTF-8 bytes, not the characters, before choosing a symbol."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The symbol field is a byte array, and emoji are multi-byte characters that consume the limit faster than letters."
        ],
        "table": {
          "head": [
            "Symbol",
            "Bytes",
            "Fits in 10"
          ],
          "rows": [
            [
              "CAT",
              "3",
              "Yes"
            ],
            [
              "🐱",
              "4",
              "Yes"
            ],
            [
              "🐱CAT",
              "7",
              "Yes"
            ],
            [
              "🐱🐱🐱",
              "12",
              "No"
            ]
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The symbol was set to several emoji and exceeded the 10-byte limit, failing the create call.",
          "An exchange converted the emoji to '?' and the ticker did not match the listing.",
          "Different wallets render emoji as a box so the ticker looks broken."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Count the UTF-8 bytes, not the characters, before choosing a symbol.",
          "Keep at least the ASCII ticker in the symbol and put emoji in the name or description instead.",
          "Ask a listing exchange whether it accepts non-ASCII symbols before minting."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are emoji symbols stored in a token's metadata?",
        "a": "The metadata symbol is stored as UTF-8 bytes, so an emoji takes four bytes of the 10-byte symbol field and leaves room for only two ASCII characters beside it. Wallets and exchanges often normalize or strip emoji, so a symbol that relies on an emoji may look different or be rejected in listings."
      },
      {
        "q": "Is a non-ASCII symbol allowed on chain?",
        "a": "Yes, the program stores bytes; it does not check that they are printable ASCII."
      },
      {
        "q": "Will wallets show the emoji?",
        "a": "Some do, while others replace unknown glyphs or normalize the symbol."
      },
      {
        "q": "Is the symbol unique?",
        "a": "No, two mints can carry the same symbol, so always compare the mint address."
      }
    ],
    "links": [
      {
        "h": "/glossary/freeze-authority.html",
        "t": "Freeze authority",
        "d": "How a freeze authority can stop transfers of a token."
      },
      {
        "h": "/qa/solana-spl-token-approve-delegate-delegated-amount.html",
        "t": "How does SPL Token approve and delegate work with delegated_amount?",
        "d": "Approve sets a delegate pubkey and a delegated_amount on a token account, letting that delegate transfer up to the allowance. Each…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-hook-execute-discriminator.html",
        "t": "What is the Transfer Hook execute discriminator in Token-2022?",
        "d": "A Token-2022 transfer hook program receives an Execute instruction whose discriminator is the first 8 bytes of…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-arithmetic-overflow-mintto",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Why does MintTo fail with an arithmetic overflow error?",
    "shortQ": "The supply field of an SPL mint is a 64-bit unsigned integer, so the raw supply cannot exceed 18,446,744,073,709,551,615 base units. With 9 decimals that caps the UI amount at about 18.4 billion tokens, and a MintTo that would pass the cap fails with an arithmetic overflow error.",
    "title": "SPL MintTo Arithmetic Overflow: The u64 Cap | AutoCat",
    "desc": "The supply field of an SPL mint is a 64-bit unsigned integer, so the raw supply cannot exceed 18,446,744,073,709,551,615 base units.",
    "keywords": "solana spl token arithmetic overflow, solana · spl & token-2022, why does mintto fail with an arithmetic overflow error",
    "lede": "Every balance and the supply are stored as u64 in base units, so the decimals you choose set the largest human-readable supply.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The supply field of an SPL mint is a 64-bit unsigned integer, so the raw supply cannot exceed 18,446,744,073,709,551,615 base units."
      },
      {
        "b": "Most common cause.",
        "t": "A mint with 9 decimals tried to mint 100 billion tokens, which would exceed the u64 cap."
      },
      {
        "b": "The fix.",
        "t": "Keep the total supply in base units below 2^64 - 1 when planning the tokenomics."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "Every balance and the supply are stored as u64 in base units, so the decimals you choose set the largest human-readable supply."
        ],
        "code": {
          "lines": [
            "u64 max = 18,446,744,073,709,551,615",
            "decimals 0  -> 1.84e19 tokens",
            "decimals 6  -> 18,446,744,073.709 tokens",
            "decimals 9  -> about 18.4 billion tokens",
            "// MintTo past u64 max -> ArithmeticOverflow"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A mint with 9 decimals tried to mint 100 billion tokens, which would exceed the u64 cap.",
          "The mint used decimals 18 and the UI amount math overflowed in the client library.",
          "A transfer plus fee exceeded the recipient's u64 amount field."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep the total supply in base units below 2^64 - 1 when planning the tokenomics.",
          "Use fewer decimals if the planned supply is very large.",
          "Test the largest MintTo amount with a simulation before announcing it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does MintTo fail with an arithmetic overflow error?",
        "a": "The supply field of an SPL mint is a 64-bit unsigned integer, so the raw supply cannot exceed 18,446,744,073,709,551,615 base units. With 9 decimals that caps the UI amount at about 18.4 billion tokens, and a MintTo that would pass the cap fails with an arithmetic overflow error."
      },
      {
        "q": "Is the limit per mint or per account?",
        "a": "Both supply and each token account amount are u64, so the same numeric ceiling applies."
      },
      {
        "q": "What error appears at the cap?",
        "a": "The token program returns an arithmetic overflow error and the mint supply stays exactly as it was."
      },
      {
        "q": "Does Token-2022 use a larger type?",
        "a": "No, Token-2022 also stores its supply and account amounts as u64 values with the same ceiling."
      }
    ],
    "links": [
      {
        "h": "/glossary/freeze-authority.html",
        "t": "Freeze authority",
        "d": "How a freeze authority can stop transfers of a token."
      },
      {
        "h": "/qa/solana-token-2022-required-memo-empty-memo.html",
        "t": "Why does a Token-2022 transfer fail with a required memo error?",
        "d": "A token account with the MemoTransfer extension requires every incoming transfer to include a Memo instruction from the SPL Memo program.…"
      },
      {
        "h": "/qa/solana-token-2022-default-account-state-frozen.html",
        "t": "What is Token-2022's default account state, and why is my new token account frozen?",
        "d": "Token-2022 can be created with a default account state of frozen, so every new holder's token account starts frozen until the freeze…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-mintto-frozen-account-error",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Why does MintTo fail when the destination token account is frozen?",
    "shortQ": "MintTo requires the destination token account to be initialized and not frozen, so minting into a frozen account returns the account frozen error. The freeze authority must thaw the account first, and for a Token-2022 mint with a default frozen state every new account starts frozen until the authority thaws it.",
    "title": "MintTo to a Frozen Token Account Fails | AutoCat",
    "desc": "MintTo requires the destination token account to be initialized and not frozen, so minting into a frozen account returns the account frozen error.",
    "keywords": "solana spl token mintto frozen, solana · spl & token-2022, why does mintto fail when the destination token account is frozen",
    "lede": "The token program checks the destination account state before adding to the supply, and frozen means no balance change at all.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "MintTo requires the destination token account to be initialized and not frozen, so minting into a frozen account returns the account frozen error."
      },
      {
        "b": "Why it happens.",
        "t": "The destination was frozen by the freeze authority for compliance or during a migration."
      },
      {
        "b": "What to do.",
        "t": "Thaw the destination account with the mint's freeze authority before minting."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The token program checks the destination account state before adding to the supply, and frozen means no balance change at all."
        ],
        "code": {
          "lines": [
            "// account.state values",
            "0 = uninitialized, 1 = initialized, 2 = frozen",
            "MintTo -> FrozenAccount if destination.state == 2",
            "// Token-2022 DefaultAccountState = Frozen",
            "// new token accounts start at state 2 until ThawAccount"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The destination was frozen by the freeze authority for compliance or during a migration.",
          "The token uses Token-2022 default account state frozen and the new account was never thawed.",
          "The account was created for a different mint and initialized in a frozen state."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Thaw the destination account with the mint's freeze authority before minting.",
          "Check the destination's state with getAccountInfo and compare the mint field.",
          "For Token-2022 default frozen mints, thaw each new account after creation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does MintTo fail when the destination token account is frozen?",
        "a": "MintTo requires the destination token account to be initialized and not frozen, so minting into a frozen account returns the account frozen error. The freeze authority must thaw the account first, and for a Token-2022 mint with a default frozen state every new account starts frozen until the authority thaws it."
      },
      {
        "q": "Does minting change the account state?",
        "a": "No, a frozen account stays frozen and the token program refuses any change to its balance."
      },
      {
        "q": "Who can thaw the account?",
        "a": "Only the mint's freeze authority can sign ThawAccount for an account that is frozen."
      },
      {
        "q": "Is this error the same as the owner mismatch?",
        "a": "No, a frozen account has the right owner but its state byte is frozen."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022 explained",
        "d": "How the newer token program differs from classic SPL Token."
      },
      {
        "h": "/qa/solana-token-holders-concentration-metric.html",
        "t": "How do I measure token holder concentration on Solana?",
        "d": "Holder concentration is measured by the share of supply held by the largest wallets after excluding the liquidity pool, exchange wallets…"
      },
      {
        "h": "/qa/solana-token-change-decimals-possible.html",
        "t": "Can I change my SPL token's decimals after it was created?",
        "d": "No — the decimals field is fixed in the mint account when the token is created and no SPL Token or Token-2022 instruction changes it; if…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-send-to-address-without-ata",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Can I send an SPL token to an address that has no token account yet?",
    "shortQ": "A token transfer moves tokens between two token accounts, so the destination address needs its associated token account to exist before the transfer. Wallets create that account as part of the transaction and charge the sender its rent; a raw Transfer instruction without the account fails with account not found.",
    "title": "SPL Token Send: Destination Account Must Exist | AutoCat",
    "desc": "A token transfer moves tokens between two token accounts, so the destination address needs its associated token account to exist before the transfer.",
    "keywords": "solana spl token send to, solana · spl & token-2022, can i send an spl token to an address that has no token account yet",
    "lede": "The destination in a token transfer is a token account, not a wallet address, and the wallet address is only the owner field of that account.",
    "short": [
      {
        "b": "In short.",
        "t": "A token transfer moves tokens between two token accounts, so the destination address needs its associated token account to exist before the transfer."
      },
      {
        "b": "Usual trigger.",
        "t": "A program built Transfer using the recipient wallet as the destination account."
      },
      {
        "b": "How to resolve it.",
        "t": "Add an idempotent create-account instruction for the destination ATA before the transfer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The destination in a token transfer is a token account, not a wallet address, and the wallet address is only the owner field of that account."
        ],
        "code": {
          "lines": [
            "// wrong: destination = wallet address",
            "Transfer { amount } accounts: [fromAta, toAta, owner]",
            "// toAta must exist and be owned by the destination wallet",
            "// or add: createIdempotent + transfer in one tx",
            "// rent for the new accounts is paid by the signer"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A program built Transfer using the recipient wallet as the destination account.",
          "The recipient had never held the token, so their associated token account did not exist yet.",
          "The sender's SOL could not cover the rent for creating the destination account."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add an idempotent create-account instruction for the destination ATA before the transfer.",
          "Use the wallet's own Send screen or the token helper that handles account creation.",
          "Keep a little SOL in the sending wallet to pay for the destination rent."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I send an SPL token to an address that has no token account yet?",
        "a": "A token transfer moves tokens between two token accounts, so the destination address needs its associated token account to exist before the transfer. Wallets create that account as part of the transaction and charge the sender its rent; a raw Transfer instruction without the account fails with account not found."
      },
      {
        "q": "Who pays the rent for the new account?",
        "a": "The transaction's fee payer, which is usually the sender, pays the rent-exempt deposit for the new destination account."
      },
      {
        "q": "Is the account created automatically by the token program?",
        "a": "No, a separate instruction from the associated token account program creates it."
      },
      {
        "q": "What error appears if the account is missing?",
        "a": "The transfer fails with account not found or invalid account data because the destination is not a token account."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022 explained",
        "d": "How the newer token program differs from classic SPL Token."
      },
      {
        "h": "/qa/solana-token-2022-scaled-ui-multiplier-zero.html",
        "t": "Why does a Token-2022 scaled UI amount show zero?",
        "d": "Token-2022's scaled UI amount shows zero when the multiplier is zero, not set, or the effective timestamp has not reached the configured…"
      },
      {
        "h": "/qa/solana-token-2022-interest-bearing-explained.html",
        "t": "What is Token-2022's interest-bearing extension, and why does my token balance keep growing?",
        "d": "Token-2022 interest-bearing mints store an interest rate and a start timestamp; wallets that support the extension show a scaled uiAmount…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-required-memo-instruction-order",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Where must the memo instruction go for a Token-2022 required memo token?",
    "shortQ": "A mint with the required memo extension rejects any transfer that does not include a memo instruction from the memo program in the same transaction, and the memo must be placed before the transfer instruction it accompanies. The memo can be any non-empty text, and the token program checks the previous instruction in the transaction for the memo program id.",
    "title": "Token-2022 Required Memo: Instruction Order | AutoCat",
    "desc": "A mint with the required memo extension rejects any transfer that does not include a memo instruction from the memo program in the same transaction, and the memo must be placed before the transfer…",
    "keywords": "solana token 2022 required memo, solana · spl & token-2022, where must the memo instruction go for a token-2022 required memo token",
    "lede": "The token program inspects the transaction instructions rather than an account, so the memo has to be adjacent and earlier.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A mint with the required memo extension rejects any transfer that does not include a memo instruction from the memo program in the same transaction, and the memo must be placed before the transfer instruction it accompanies."
      },
      {
        "b": "Common trigger.",
        "t": "The wallet built the transfer first and appended the memo after it, so the check did not see a preceding memo."
      },
      {
        "b": "What fixes it.",
        "t": "Place the memo instruction immediately before the transfer in the same transaction."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The token program inspects the transaction instructions rather than an account, so the memo has to be adjacent and earlier."
        ],
        "code": {
          "lines": [
            "// transaction instructions, in order",
            "[",
            "  createMemo({ memo: 'order 1234' }),  // program MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr",
            "  transferChecked({ amount, decimals })",
            "]",
            "// memo missing or after the transfer -> required memo missing"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet built the transfer first and appended the memo after it, so the check did not see a preceding memo.",
          "The memo instruction was an empty memo and the extension requires a non-empty value.",
          "The transaction used a memo program other than the canonical one."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Place the memo instruction immediately before the transfer in the same transaction.",
          "Use the canonical memo program id and a non-empty memo string.",
          "Check the mint's extensions to see if required memo is enabled before building transfers."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where must the memo instruction go for a Token-2022 required memo token?",
        "a": "A mint with the required memo extension rejects any transfer that does not include a memo instruction from the memo program in the same transaction, and the memo must be placed before the transfer instruction it accompanies. The memo can be any non-empty text, and the token program checks the previous instruction in the transaction for the memo program id."
      },
      {
        "q": "Can the memo be empty?",
        "a": "No, an empty memo is rejected; put any short text such as an order id."
      },
      {
        "q": "Does a deposit from an exchange need a memo?",
        "a": "The exchange must add the memo instruction; if it does not support the extension, the deposit fails."
      },
      {
        "q": "Can the memo come from a different program?",
        "a": "The token program looks for the canonical memo program id in the previous instruction."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/solana-spl-token-error-0x2-invalid-mint.html",
        "t": "Why does SPL Token return custom program error 0x2 InvalidMint?",
        "d": "SPL Token custom error 0x2 (InvalidMint) means the account passed as a mint is not a valid initialized mint for that token program. The…"
      },
      {
        "h": "/qa/solana-spl-token-setauthority-authority-types.html",
        "t": "What are the SPL Token SetAuthority authority types?",
        "d": "SetAuthority changes one authority on a mint or token account: 0 MintTokens (mint authority), 1 FreezeAccount, 2 AccountOwner, 3…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-embedded-metadata-max-length",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "How much data can Token-2022 embedded metadata hold?",
    "shortQ": "The TokenMetadata extension stores its fields directly in the mint with a u32 length for each, so the practical limit is the account size and the rent that the mint pays for it. Every byte added raises the mint's rent-exempt deposit, and wallets still read Metaplex metadata more consistently than the embedded fields.",
    "title": "Token-2022 Embedded Metadata Size Limits | AutoCat",
    "desc": "The TokenMetadata extension stores its fields directly in the mint with a u32 length for each, so the practical limit is the account size and the rent that the mint pays for it.",
    "keywords": "solana token 2022 embedded metadata, solana · spl & token-2022, how much data can token-2022 embedded metadata hold",
    "lede": "Embedded metadata is part of the mint account, so its cost shows up as rent on the mint rather than as a separate account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The TokenMetadata extension stores its fields directly in the mint with a u32 length for each, so the practical limit is the account size and the rent that the mint pays for it."
      },
      {
        "b": "Most common cause.",
        "t": "A JSON metadata payload was pasted directly into the name field and the mint account grew far past the expected size."
      },
      {
        "b": "The fix.",
        "t": "Keep the embedded name, symbol and uri short and point the uri to an off-chain JSON."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Embedded metadata is part of the mint account, so its cost shows up as rent on the mint rather than as a separate account."
        ],
        "code": {
          "lines": [
            "TokenMetadata { update_authority, mint, name, symbol, uri, additional_metadata }",
            "// each String stored as u32 length + bytes",
            "accountSize = base + tlv(extension) + name + symbol + uri",
            "// larger fields -> higher rent-exempt minimum"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A JSON metadata payload was pasted directly into the name field and the mint account grew far past the expected size.",
          "The wallet shows nothing because it reads Metaplex metadata accounts and ignores the embedded fields.",
          "The extra bytes raised the rent so the createAccount call failed for insufficient lamports."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep the embedded name, symbol and uri short and point the uri to an off-chain JSON.",
          "Compute the account size before creating the mint so the rent is covered.",
          "Also create a Metaplex metadata account if you want the widest wallet support."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much data can Token-2022 embedded metadata hold?",
        "a": "The TokenMetadata extension stores its fields directly in the mint with a u32 length for each, so the practical limit is the account size and the rent that the mint pays for it. Every byte added raises the mint's rent-exempt deposit, and wallets still read Metaplex metadata more consistently than the embedded fields."
      },
      {
        "q": "Is embedded metadata cheaper than Metaplex?",
        "a": "It saves a separate account but raises the mint's own rent for every byte stored."
      },
      {
        "q": "Can the embedded metadata be updated?",
        "a": "Yes, the update authority recorded in the extension can update it."
      },
      {
        "q": "Do all wallets read it?",
        "a": "No, many wallets still read only Metaplex token metadata accounts."
      }
    ],
    "links": [
      {
        "h": "/glossary/freeze-authority.html",
        "t": "Freeze authority",
        "d": "How a freeze authority can stop transfers of a token."
      },
      {
        "h": "/qa/solana-token-holders-concentration-metric.html",
        "t": "How do I measure token holder concentration on Solana?",
        "d": "Holder concentration is measured by the share of supply held by the largest wallets after excluding the liquidity pool, exchange wallets…"
      },
      {
        "h": "/qa/solana-token-change-decimals-possible.html",
        "t": "Can I change my SPL token's decimals after it was created?",
        "d": "No — the decimals field is fixed in the mint account when the token is created and no SPL Token or Token-2022 instruction changes it; if…"
      }
    ]
  },
  {
    "slug": "solana-token-2022-confidential-pending-balance",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "What are pending and available balances in a confidential transfer account?",
    "shortQ": "A confidentially transferring token account keeps an available balance and a pending balance, and incoming transfers land in the pending amount until the owner applies them. Balances are stored as ciphertexts, and the owner uses a zk proof to move the pending amount into the available balance before spending.",
    "title": "Token-2022 Confidential Transfer Pending Balance | AutoCat",
    "desc": "A confidentially transferring token account keeps an available balance and a pending balance, and incoming transfers land in the pending amount until the owner applies them.",
    "keywords": "solana token 2022 confidential pending, solana · spl & token-2022, what are pending and available balances in a confidential transfer account",
    "lede": "Confidential transfers encrypt amounts, so an incoming amount has to be merged into the spendable balance in a separate step.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A confidentially transferring token account keeps an available balance and a pending balance, and incoming transfers land in the pending amount until the owner applies them."
      },
      {
        "b": "Why it happens.",
        "t": "The recipient saw a zero available balance after a confidential transfer and thought the funds were lost."
      },
      {
        "b": "What to do.",
        "t": "Call ApplyPendingBalance with the expected pending amount and the ElGamal proof before spending."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Confidential transfers encrypt amounts, so an incoming amount has to be merged into the spendable balance in a separate step."
        ],
        "code": {
          "lines": [
            "ConfidentialTransferAccount fields:",
            "  pending_balance_lo / hi   ciphertext of incoming",
            "  available_balance         ciphertext spendable",
            "  decryptable_available_balance (Ciphertext with AES key)",
            "flow: Deposit -> transfer -> ApplyPendingBalance -> transfer out"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The recipient saw a zero available balance after a confidential transfer and thought the funds were lost.",
          "ApplyPendingBalance was called without the proof or with the wrong expected pending balance total.",
          "The sender used the public Transfer instruction on a mint whose accounts only accept confidential transfers."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call ApplyPendingBalance with the expected pending amount and the ElGamal proof before spending.",
          "Decrypt the available balance with the account's decryption key instead of relying on the explorer.",
          "Check the mint's confidential transfer configuration before choosing which transfer instruction to use."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are pending and available balances in a confidential transfer account?",
        "a": "A confidentially transferring token account keeps an available balance and a pending balance, and incoming transfers land in the pending amount until the owner applies them. Balances are stored as ciphertexts, and the owner uses a zk proof to move the pending amount into the available balance before spending."
      },
      {
        "q": "Is the amount visible on chain?",
        "a": "No, the balances are ciphertexts and only a proof and the owner's key can reveal them."
      },
      {
        "q": "Who pays the proof cost?",
        "a": "The sender and the owner submitting each confidential instruction pay its compute and fee."
      },
      {
        "q": "Why is a new account pending?",
        "a": "Incoming funds always start in the pending balance until the owner applies them."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022 explained",
        "d": "How the newer token program differs from classic SPL Token."
      },
      {
        "h": "/qa/solana-spl-token-syncnative-wrapped-sol.html",
        "t": "How do I update a wrapped SOL balance with SPL Token SyncNative?",
        "d": "A wrapped SOL account's balance only changes through token instructions, so after sending plain SOL to its address you must call the…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-hook-mint-check.html",
        "t": "What is a Token-2022 transfer hook and why is it risky?",
        "d": "A Token-2022 mint can enable the TransferHook extension, naming a program that runs on every transfer of the token and can reject transfers…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-metadata-creator-verified-limit",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Why does a token's creator show as unverified on an explorer?",
    "shortQ": "A creator entry shows unverified until that creator's address signs the metadata during creation or an update marks it verified; only the update authority can verify creators. A token whose creators were added by a third party or via a signed message without verification will show unverified on the explorer and some wallets warn about it.",
    "title": "Token Metadata Creator Unverified: How to Verify | AutoCat",
    "desc": "A creator entry shows unverified until that creator's address signs the metadata during creation or an update marks it verified; only the update authority can verify creators.",
    "keywords": "solana spl token metadata creator, solana · spl & token-2022, why does a token's creator show as unverified on an explorer",
    "lede": "Each creator entry has a verified flag that the program only sets when the creator signs the transaction that records it.",
    "short": [
      {
        "b": "In short.",
        "t": "A creator entry shows unverified until that creator's address signs the metadata during creation or an update marks it verified; only the update authority can verify creators."
      },
      {
        "b": "Usual trigger.",
        "t": "The creator was listed at creation without signing, so its verified flag stayed false."
      },
      {
        "b": "How to resolve it.",
        "t": "Have each creator sign the transaction that sets verified to true."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "Each creator entry has a verified flag that the program only sets when the creator signs the transaction that records it."
        ],
        "code": {
          "lines": [
            "creators: [{ address: A, verified: false, share: 100 }]",
            "// to verify after creation",
            "UpdateMetadataAccountV2 { creators: [{ address: A, verified: true, share: 100 }] }",
            "// signed by updateAuthority and A"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The creator was listed at creation without signing, so its verified flag stayed false.",
          "The update authority changed and the creators list was edited without all creators signing.",
          "The creator address is a program or a PDA that cannot sign as a normal signer."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Have each creator sign the transaction that sets verified to true.",
          "Use one creator entry with share 100 when a single entity is responsible.",
          "Check the verified flag on an explorer after the update transaction confirms."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a token's creator show as unverified on an explorer?",
        "a": "A creator entry shows unverified until that creator's address signs the metadata during creation or an update marks it verified; only the update authority can verify creators. A token whose creators were added by a third party or via a signed message without verification will show unverified on the explorer and some wallets warn about it."
      },
      {
        "q": "Can anyone make a creator verified?",
        "a": "No, only the creator's own signature sets the flag, and only the update authority can change the list."
      },
      {
        "q": "Does unverified mean the token is fake?",
        "a": "Not necessarily; it means the claimed creator did not confirm the listing."
      },
      {
        "q": "Can the update authority verify a creator it is not?",
        "a": "No, the creator address must sign when it is not the update authority."
      }
    ],
    "links": [
      {
        "h": "/glossary/freeze-authority.html",
        "t": "Freeze authority",
        "d": "How a freeze authority can stop transfers of a token."
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "How does a Token-2022 transfer fee take a cut out of every swap?",
        "d": "The Token-2022 transfer fee, priced"
      },
      {
        "h": "/qa/solana-token-migration-liquidity-price-difference.html",
        "t": "Why does a freshly migrated token show a different price on the launchpad and the DEX?",
        "d": "The launchpad page can still be showing the last curve price or be a step behind the indexer, while the DEX price comes from the new pool's…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-approve-checked-vs-approve",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "What is the difference between Approve and ApproveChecked?",
    "shortQ": "ApproveChecked carries the mint account and the expected decimals so the token program can verify the account belongs to that mint, while Approve only takes the delegate and amount. Use ApproveChecked whenever the caller is not already certain of the mint, because a wrong mint or decimals in the checked form fails instead of granting an allowance on the wrong token.",
    "title": "ApproveChecked vs Approve: Mint and Decimals | AutoCat",
    "desc": "ApproveChecked carries the mint account and the expected decimals so the token program can verify the account belongs to that mint, while Approve only takes the delegate and amount.",
    "keywords": "solana spl token approve checked, solana · spl & token-2022, what is the difference between approve and approvechecked",
    "lede": "The checked instruction adds validation fields, which is why wallets and DEXs prefer it for approvals on unknown tokens.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "ApproveChecked carries the mint account and the expected decimals so the token program can verify the account belongs to that mint, while Approve only takes the delegate and amount."
      },
      {
        "b": "Common trigger.",
        "t": "An integration approved an allowance on a token account from a different mint than intended."
      },
      {
        "b": "What fixes it.",
        "t": "Use ApproveChecked with the mint and decimals read from the mint account."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The checked instruction adds validation fields, which is why wallets and DEXs prefer it for approvals on unknown tokens."
        ],
        "table": {
          "head": [
            "Instruction",
            "Accounts",
            "Verifies"
          ],
          "rows": [
            [
              "Approve",
              "source, delegate, owner",
              "Owner only"
            ],
            [
              "ApproveChecked",
              "source, mint, delegate, owner",
              "Owner, mint, decimals"
            ],
            [
              "Revoke",
              "source, owner",
              "Owner"
            ],
            [
              "SetAuthority",
              "account, current authority",
              "Authority type"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An integration approved an allowance on a token account from a different mint than intended.",
          "The decimals passed to ApproveChecked did not match the mint and the instruction failed.",
          "A dapp used Approve on a fake token with the same symbol as a real one."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use ApproveChecked with the mint and decimals read from the mint account.",
          "Check the delegate address the dapp asks for before signing.",
          "Revoke the allowance after the interaction if the app does not need standing access."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between Approve and ApproveChecked?",
        "a": "ApproveChecked carries the mint account and the expected decimals so the token program can verify the account belongs to that mint, while Approve only takes the delegate and amount. Use ApproveChecked whenever the caller is not already certain of the mint, because a wrong mint or decimals in the checked form fails instead of granting an allowance on the wrong token."
      },
      {
        "q": "Does ApproveChecked cost more compute?",
        "a": "Slightly, because it reads the mint account, but the extra check is small compared with the risk."
      },
      {
        "q": "Is an approval amount capped?",
        "a": "It is bounded by the account's balance when the spender uses it, not by the approval instruction."
      },
      {
        "q": "What does Revoke do?",
        "a": "It clears the delegate and its delegated amount in one instruction."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "How does a Token-2022 transfer fee take a cut out of every swap?",
        "d": "The Token-2022 transfer fee, priced"
      },
      {
        "h": "/qa/solana-token-2022-confidential-proof-size.html",
        "t": "Why does a Token-2022 confidential transfer fail on proof size?",
        "d": "Confidential transfers use zero-knowledge proofs (ElGamal ciphertexts and range proofs) stored in extra account space. A failure on proof…"
      }
    ]
  },
  {
    "slug": "solana-spl-token-t22-transfer-hook-accounts-missing",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Why does a Token-2022 transfer hook fail with a missing account?",
    "shortQ": "A transfer hook runs an extra program on every transfer and needs the extra accounts listed in the ExtraAccountMetaList account, so a transfer that omits the hook program, the meta list or the accounts it names fails with an account error. The sender must append the extra accounts in the order the meta list defines after the normal transfer accounts.",
    "title": "Token-2022 Transfer Hook Missing Accounts | AutoCat",
    "desc": "A transfer hook runs an extra program on every transfer and needs the extra accounts listed in the ExtraAccountMetaList account, so a transfer that omits the hook program, the meta list or the…",
    "keywords": "solana spl token t22 transfer, solana · spl & token-2022, why does a token-2022 transfer hook fail with a missing account",
    "lede": "The hook program's accounts are derived by the token program from the ExtraAccountMetaList PDA for that mint.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A transfer hook runs an extra program on every transfer and needs the extra accounts listed in the ExtraAccountMetaList account, so a transfer that omits the hook program, the meta list or the accounts it names fails with an account error."
      },
      {
        "b": "Most common cause.",
        "t": "The client built a normal TransferChecked without the hook program or the extra accounts."
      },
      {
        "b": "The fix.",
        "t": "Fetch the ExtraAccountMetaList account and resolve its accounts for this transfer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The hook program's accounts are derived by the token program from the ExtraAccountMetaList PDA for that mint."
        ],
        "code": {
          "lines": [
            "// transfer accounts order",
            "[source, mint, destination, owner,",
            " hookProgram,",
            " extraAccountMetaListPda,",
            " ...accounts named in the meta list]",
            "// meta list PDA: findProgramAddress(['extra-account-metas', mint])"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The client built a normal TransferChecked without the hook program or the extra accounts.",
          "The meta list names a PDA derived from the destination, and the client derived it from the wrong seed.",
          "The hook program id in the meta list did not match the program id in the mint's TransferHook extension."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Fetch the ExtraAccountMetaList account and resolve its accounts for this transfer.",
          "Append the hook program and the extra accounts after the standard accounts in order.",
          "Simulate the transfer to see which account the token program reports as missing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a Token-2022 transfer hook fail with a missing account?",
        "a": "A transfer hook runs an extra program on every transfer and needs the extra accounts listed in the ExtraAccountMetaList account, so a transfer that omits the hook program, the meta list or the accounts it names fails with an account error. The sender must append the extra accounts in the order the meta list defines after the normal transfer accounts."
      },
      {
        "q": "Does the hook run on every transfer?",
        "a": "Yes, the token program calls the hook program for each transfer instruction on the mint."
      },
      {
        "q": "What is the ExtraAccountMetaList?",
        "a": "A PDA account that tells the token program which extra accounts the hook needs."
      },
      {
        "q": "Can a hook block a transfer?",
        "a": "Yes, a failing hook makes the whole transfer instruction fail."
      }
    ],
    "links": [
      {
        "h": "/glossary/transfer-hook.html",
        "t": "Transfer hook",
        "d": "Why a Token-2022 transfer can call another program."
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "How does a Token-2022 transfer fee take a cut out of every swap?",
        "d": "The Token-2022 transfer fee, priced"
      }
    ]
  },
  {
    "slug": "solana-spl-token-mint-already-initialized-error",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · SPL & Token-2022",
    "question": "Why does InitializeMint fail with account already in use?",
    "shortQ": "InitializeMint expects a freshly created, zeroed mint account owned by the token program, so calling it on an account that is already initialized fails with account already in use. This happens when the script reuses the same mint keypair after a previous run or when an extension initialize is called twice.",
    "title": "InitializeMint: Account Already in Use | AutoCat",
    "desc": "InitializeMint expects a freshly created, zeroed mint account owned by the token program, so calling it on an account that is already initialized fails with account already in use.",
    "keywords": "solana spl token mint already, solana · spl & token-2022, why does initializemint fail with account already in use",
    "lede": "The mint account's first bytes hold an initialization flag and the program refuses to overwrite a live mint.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "InitializeMint expects a freshly created, zeroed mint account owned by the token program, so calling it on an account that is already initialized fails with account already in use."
      },
      {
        "b": "Why it happens.",
        "t": "The mint keypair was reused from an earlier deployment and the account already exists on chain."
      },
      {
        "b": "What to do.",
        "t": "Generate a new mint keypair for each deployment or check whether the address is already initialized."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The mint account's first bytes hold an initialization flag and the program refuses to overwrite a live mint."
        ],
        "code": {
          "lines": [
            "// correct sequence",
            "const mint = Keypair.generate();",
            "SystemProgram.createAccount({ space: MINT_SIZE, programId: TOKEN_PROGRAM_ID })",
            "initializeMint2({ decimals: 6, mintAuthority, freezeAuthority })",
            "// rerun with the same keypair -> account already in use"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The mint keypair was reused from an earlier deployment and the account already exists on chain.",
          "The same initialize instruction was retried after a transaction that had actually landed.",
          "The account was created with a data size that did not match what the program expects."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Generate a new mint keypair for each deployment or check whether the address is already initialized.",
          "Query the account before initializing and skip the create steps when data is present.",
          "Use initializeMint2 so the instruction does not need the rent sysvar and matches the create account program."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does InitializeMint fail with account already in use?",
        "a": "InitializeMint expects a freshly created, zeroed mint account owned by the token program, so calling it on an account that is already initialized fails with account already in use. This happens when the script reuses the same mint keypair after a previous run or when an extension initialize is called twice."
      },
      {
        "q": "Can I reinitialize a mint to change settings?",
        "a": "No, initialized mints cannot be reinitialized; you must deploy a new mint."
      },
      {
        "q": "What if the account exists but is not initialized?",
        "a": "Then initialize can still run if the account size and owner are correct."
      },
      {
        "q": "Why did my retry fail?",
        "a": "The first transaction landed, so the retry found an initialized account."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/solana-token-2022-interest-bearing-explained.html",
        "t": "What is Token-2022's interest-bearing extension, and why does my token balance keep growing?",
        "d": "Token-2022 interest-bearing mints store an interest rate and a start timestamp; wallets that support the extension show a scaled uiAmount…"
      },
      {
        "h": "/qa/solana-mint-address-vs-pool-address.html",
        "t": "How do I tell a token's mint address apart from its Raydium or Orca pool address?",
        "d": "The mint address is the token itself — owned by the Token program and carrying supply and decimals — while the pool address is an AMM…"
      }
    ]
  },
  {
    "slug": "solana-rent-exempt-minimum-formula",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "How is the rent-exempt minimum calculated from an account's size?",
    "shortQ": "The rent-exempt minimum is the account size in bytes multiplied by two years of rent at the current lamports-per-byte-year, rounded up, and the runtime exposes it through getMinimumBalanceForRentExemption. The charge applies to the data size plus a fixed 128 bytes of account overhead: at the December 2026 rate of 2,575 lamports per byte a 165-byte token account needs 754,475 lamports, while a larger Token-2022 account or a program account needs more.",
    "title": "Solana Rent-Exempt Minimum Formula | AutoCat",
    "desc": "The rent-exempt minimum is the account size in bytes multiplied by two years of rent at the current lamports-per-byte-year, rounded up, and the runtime exposes it through…",
    "keywords": "solana rent exempt minimum formula, solana · rent & ata, how is the rent-exempt minimum calculated from an account's size",
    "lede": "Rent is charged per byte per year, and exempting an account means depositing two years of it at once.",
    "short": [
      {
        "b": "In short.",
        "t": "The rent-exempt minimum is the account size in bytes multiplied by two years of rent at the current lamports-per-byte-year, rounded up, and the runtime exposes it through getMinimumBalanceForRentExemption."
      },
      {
        "b": "Usual trigger.",
        "t": "An account was funded with a figure copied from an older table after the rent rate changed."
      },
      {
        "b": "How to resolve it.",
        "t": "Call getMinimumBalanceForRentExemption with the actual account size before funding it."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Rent is charged per byte per year, and exempting an account means depositing two years of it at once."
        ],
        "code": {
          "lines": [
            "// getMinimumBalanceForRentExemption(sizeUsize)",
            "const lamports = await connection.getMinimumBalanceForRentExemption(165);",
            "// 165-byte token account -> 754,475 lamports (2,575 per byte on 293 charged bytes)",
            "// approve or WithdrawExcess only touches lamports above this minimum"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An account was funded with a figure copied from an older table after the rent rate changed.",
          "The size passed was for a classic account while the Token-2022 account had extensions and was larger.",
          "The deposit forgot to account for the number of signatures and fees on the create transaction."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Call getMinimumBalanceForRentExemption with the actual account size before funding it.",
          "Add the transaction fee and priority fee on top of the rent deposit.",
          "For Token-2022, use getMintLen or the account size helper so the size includes the TLV extensions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the rent-exempt minimum calculated from an account's size?",
        "a": "The rent-exempt minimum is the account size in bytes multiplied by two years of rent at the current lamports-per-byte-year, rounded up, and the runtime exposes it through getMinimumBalanceForRentExemption. The charge applies to the data size plus a fixed 128 bytes of account overhead: at the December 2026 rate of 2,575 lamports per byte a 165-byte token account needs 754,475 lamports, while a larger Token-2022 account or a program account needs more."
      },
      {
        "q": "Is the rent rate constant?",
        "a": "The lamports-per-byte-year value can change with a cluster upgrade, which is why you query it."
      },
      {
        "q": "What happens below the minimum?",
        "a": "The runtime can collect rent from the account each epoch until its lamports reach zero and it is purged."
      },
      {
        "q": "Does the deposit come back?",
        "a": "Yes, when the account is closed the remaining lamports return to its owner."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-burn.html",
        "t": "Token burn and account close",
        "d": "How burning a balance and closing the account reclaims rent."
      },
      {
        "h": "/qa/solana-nft-burn-reclaim-rent-metaplex.html",
        "t": "How do I burn a Solana NFT and reclaim its rent?",
        "d": "Burn the NFT with Metaplex's burn instruction (or the wallet's burn button) and then close the empty token account — burning closes the…"
      },
      {
        "h": "/qa/solana-rent-2575-lamports-simd-0437.html",
        "t": "Why is a Solana token account's rent 754,475 lamports today when guides say 2,039,280?",
        "d": "Why token account rent is now 754,475 lamports"
      }
    ]
  },
  {
    "slug": "solana-rent-ata-creation-sender-pays",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Who pays when an exchange withdrawal creates a new token account for me?",
    "shortQ": "The transaction's fee payer pays the rent-exempt deposit for any new associated token account it creates, so an exchange that creates your ATA for the first time is the payer for that deposit. Once created, the account belongs to your address and the rent stays in it until it is closed.",
    "title": "Solana ATA Creation: Who Pays the Rent | AutoCat",
    "desc": "The transaction's fee payer pays the rent-exempt deposit for any new associated token account it creates, so an exchange that creates your ATA for the first time is the payer for that deposit.",
    "keywords": "solana rent ata creation sender, solana · rent & ata, who pays when an exchange withdrawal creates a new token account for me",
    "lede": "Rent is a deposit held by the account itself, and whoever creates the account funds it in the same transaction.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The transaction's fee payer pays the rent-exempt deposit for any new associated token account it creates, so an exchange that creates your ATA for the first time is the payer for that deposit."
      },
      {
        "b": "Common trigger.",
        "t": "The user expected the exchange to credit a token balance without a token account and saw a small SOL cost."
      },
      {
        "b": "What fixes it.",
        "t": "Keep enough SOL in any wallet that will receive a new token for the first time."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Rent is a deposit held by the account itself, and whoever creates the account funds it in the same transaction."
        ],
        "code": {
          "lines": [
            "// create ATA transaction",
            "accounts: [payer (signer, writable), ata (writable), owner, mint, systemProgram, tokenProgram]",
            "payer -> funds rent; owner -> becomes the account owner",
            "// later only the owner can close it and get the rent"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user expected the exchange to credit a token balance without a token account and saw a small SOL cost.",
          "A wallet creating many ATAs at once ran out of SOL for the rent and the transaction failed.",
          "The destination owned by another program could not be created by the standard ATA program."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep enough SOL in any wallet that will receive a new token for the first time.",
          "Remember that a deposit from an exchange usually includes the ATA creation fee in the network fee.",
          "To recover the rent, close the token account after moving the balance out."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who pays when an exchange withdrawal creates a new token account for me?",
        "a": "The transaction's fee payer pays the rent-exempt deposit for any new associated token account it creates, so an exchange that creates your ATA for the first time is the payer for that deposit. Once created, the account belongs to your address and the rent stays in it until it is closed."
      },
      {
        "q": "Is the rent lost if the account is never closed?",
        "a": "It stays locked in the token account for as long as the account exists."
      },
      {
        "q": "Can the sender take the rent back later?",
        "a": "No, the rent belongs to the account owner once the account is created."
      },
      {
        "q": "Does creating an ATA cost a network fee too?",
        "a": "Yes, the base fee and any priority fee are charged on top of the rent deposit."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-spl-token-close-account-reclaim-rent.html",
        "t": "How do I reclaim rent by closing an SPL token account?",
        "d": "CloseAccount empties a token account and returns its rent to a destination wallet, but only when the account's amount is zero. The owner…"
      },
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "Why does creating a token account fail with “account already in use”, and what does init_if_needed do?",
        "d": "An associated token account has one fixed address, so a second create collides with the first"
      }
    ]
  },
  {
    "slug": "solana-rent-epoch-collection-paying-account",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Why is my account paying rent every epoch?",
    "shortQ": "Rent is charged on accounts that hold lamports below the rent-exempt minimum, using the rent-epoch interval, and the runtime takes a small amount each epoch until the balance is gone. Most wallets fund accounts above the minimum, so a rent-paying account usually came from a manual transfer or an underfunded create instruction.",
    "title": "Solana Rent-Paying Account: Why Rent Is Charged | AutoCat",
    "desc": "Rent is charged on accounts that hold lamports below the rent-exempt minimum, using the rent-epoch interval, and the runtime takes a small amount each epoch until the balance is gone.",
    "keywords": "solana rent epoch collection paying, solana · rent & ata, why is my account paying rent every epoch",
    "lede": "Exempt accounts pay nothing; a rent-paying account is one whose balance is below the threshold and gets charged per epoch.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Rent is charged on accounts that hold lamports below the rent-exempt minimum, using the rent-epoch interval, and the runtime takes a small amount each epoch until the balance is gone."
      },
      {
        "b": "Most common cause.",
        "t": "The account was funded with a number below the rent-exempt minimum for its data size."
      },
      {
        "b": "The fix.",
        "t": "Top up the account to its rent-exempt minimum with getMinimumBalanceForRentExemption."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "Exempt accounts pay nothing; a rent-paying account is one whose balance is below the threshold and gets charged per epoch."
        ],
        "code": {
          "lines": [
            "// account JSON",
            "{ lamports: 500000, data: ..., owner: ..., executable: false, rentEpoch: 184 }",
            "// rentEpoch = next epoch when rent is collected",
            "// if lamports < minimum for data.len, rent is deducted each epoch"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The account was funded with a number below the rent-exempt minimum for its data size.",
          "A program created an account with a lamports value copied from an old table.",
          "After a partial withdrawal the account fell below the exempt threshold."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Top up the account to its rent-exempt minimum with getMinimumBalanceForRentExemption.",
          "Check the account size before choosing the deposit amount.",
          "Close the account if it is not needed rather than letting rent drain it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my account paying rent every epoch?",
        "a": "Rent is charged on accounts that hold lamports below the rent-exempt minimum, using the rent-epoch interval, and the runtime takes a small amount each epoch until the balance is gone. Most wallets fund accounts above the minimum, so a rent-paying account usually came from a manual transfer or an underfunded create instruction."
      },
      {
        "q": "Does a rent-paying account get deleted?",
        "a": "Once its lamports run out the runtime purges the account and its data is gone."
      },
      {
        "q": "What is rentEpoch?",
        "a": "The epoch at which rent was last collected or next collected, and a value of u64 max means exempt."
      },
      {
        "q": "Can rent be refunded?",
        "a": "The remaining balance after closing an exempt account goes to the owner."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      },
      {
        "h": "/qa/solana-rent-2575-lamports-simd-0437.html",
        "t": "Why is a Solana token account's rent 754,475 lamports today when guides say 2,039,280?",
        "d": "Why token account rent is now 754,475 lamports"
      }
    ]
  },
  {
    "slug": "solana-rent-reclaim-closed-token-account",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "How do I get back the SOL locked in a closed token account?",
    "shortQ": "When you close an SPL token account the runtime transfers its remaining lamports to the destination account you name, so the rent comes back once the balance is zero and the close instruction runs. The transaction pays a fee, so the recovered amount is the account's lamports minus that fee.",
    "title": "Reclaim SOL from a Closed Token Account | AutoCat",
    "desc": "When you close an SPL token account the runtime transfers its remaining lamports to the destination account you name, so the rent comes back once the balance is zero and the close instruction runs.",
    "keywords": "solana rent reclaim closed token, solana · rent & ata, how do i get back the sol locked in a closed token account",
    "lede": "Closing is the only way to release an account's rent deposit, and it moves the lamports to the account you specify.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "When you close an SPL token account the runtime transfers its remaining lamports to the destination account you name, so the rent comes back once the balance is zero and the close instruction runs."
      },
      {
        "b": "Why it happens.",
        "t": "The wallet closed the account but the destination in the instruction was the token account itself, so nothing moved."
      },
      {
        "b": "What to do.",
        "t": "Burn or transfer the remaining balance to zero first."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Closing is the only way to release an account's rent deposit, and it moves the lamports to the account you specify."
        ],
        "code": {
          "lines": [
            "// CloseAccount",
            "accounts: [tokenAccount (writable), destination (writable), owner (signer)]",
            "// tokenAccount.amount must be 0",
            "// lamports moved: tokenAccount.lamports -> destination"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet closed the account but the destination in the instruction was the token account itself, so nothing moved.",
          "The account still had a small balance and the close instruction failed, leaving the rent locked.",
          "The account was frozen or owned by a program, so only the authority could close it."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Burn or transfer the remaining balance to zero first.",
          "Pass your own wallet address as the destination in the close instruction.",
          "Confirm the closed account on an explorer and check the balance change in the wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get back the SOL locked in a closed token account?",
        "a": "When you close an SPL token account the runtime transfers its remaining lamports to the destination account you name, so the rent comes back once the balance is zero and the close instruction runs. The transaction pays a fee, so the recovered amount is the account's lamports minus that fee."
      },
      {
        "q": "How much SOL do I get back?",
        "a": "The rent-exempt deposit of the account, 754,475 lamports for a 165-byte token account at the December 2026 rate, minus the transaction fee."
      },
      {
        "q": "Does closing also burn my tokens?",
        "a": "No, the balance must already be zero, so no tokens are destroyed by closing."
      },
      {
        "q": "Can I close someone else's account?",
        "a": "Only the owner or a close authority the owner set can close the account."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-ata-allow-owner-off-curve.html",
        "t": "How do I create an associated token account for a PDA owner?",
        "d": "An associated token account owner is normally a wallet on the ed25519 curve. If the owner is a PDA (off curve), the client must pass…"
      },
      {
        "h": "/qa/solana-token-account-owner-wrong-program.html",
        "t": "Why does selling a Token-2022 token fail with 'owner does not match' or pick the wrong token account?",
        "d": "An SPL token account is owned by the token program that manages its mint, not by the wallet; if the mint is Token-2022 and the dApp sends a…"
      }
    ]
  },
  {
    "slug": "solana-ata-derivation-token-2022-program",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "How do I compute the correct ATA address for a Token-2022 mint?",
    "shortQ": "An associated token account address is derived from the owner, the mint and the token program id, so a Token-2022 mint needs the Token-2022 program id in the derivation to get the right address. Using the classic SPL Token program id derives a different, valid-looking address that belongs to the other program and will not hold the token.",
    "title": "ATA Address for a Token-2022 Mint | AutoCat",
    "desc": "An associated token account address is derived from the owner, the mint and the token program id, so a Token-2022 mint needs the Token-2022 program id in the derivation to get the right address.",
    "keywords": "solana ata derivation token 2022, solana · rent & ata, how do i compute the correct ata address for a token-2022 mint",
    "lede": "The ATA program includes the token program in the seed list, which is why the same owner and mint produce two different addresses.",
    "short": [
      {
        "b": "In short.",
        "t": "An associated token account address is derived from the owner, the mint and the token program id, so a Token-2022 mint needs the Token-2022 program id in the derivation to get the right address."
      },
      {
        "b": "Usual trigger.",
        "t": "A client used the default allowOwnerOffCurve or token program argument and got the SPL Token ATA address."
      },
      {
        "b": "How to resolve it.",
        "t": "Pass the mint's owning program id (Token-2022) to the ATA derivation helper."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The ATA program includes the token program in the seed list, which is why the same owner and mint produce two different addresses."
        ],
        "code": {
          "lines": [
            "seeds = [owner, TOKEN_2022_PROGRAM_ID, mint]",
            "program = ASSOCIATED_TOKEN_PROGRAM_ID",
            "// classic SPL uses TOKEN_PROGRAM_ID instead",
            "getAssociatedTokenAddressSync(mint, owner, true, TOKEN_2022_PROGRAM_ID)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A client used the default allowOwnerOffCurve or token program argument and got the SPL Token ATA address.",
          "The wallet displays the Token-2022 ATA while the dapp sent the classic one, so the transfer went to an empty account.",
          "The mint's program id was read from the wrong account, such as the token metadata account."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pass the mint's owning program id (Token-2022) to the ATA derivation helper.",
          "Check with getAccountInfo which program owns the derived address before sending.",
          "Compare the address in the wallet with the one your code derived."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I compute the correct ATA address for a Token-2022 mint?",
        "a": "An associated token account address is derived from the owner, the mint and the token program id, so a Token-2022 mint needs the Token-2022 program id in the derivation to get the right address. Using the classic SPL Token program id derives a different, valid-looking address that belongs to the other program and will not hold the token."
      },
      {
        "q": "Are the two ATA addresses both valid?",
        "a": "Both are valid addresses, but each belongs to a different token program and only one holds the mint's tokens."
      },
      {
        "q": "How do I know a mint is Token-2022?",
        "a": "Check the mint account owner field: Token-2022 program id means it is a Token-2022 mint."
      },
      {
        "q": "Can a wallet show both accounts?",
        "a": "Some do, which is why the wrong one can look like an extra empty account."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "How do I burn an SPL token and close the token account to get its rent back?",
        "d": "Burn the exact base-unit balance, then close the empty account to reclaim its rent"
      },
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "Where does a token account keep its owner and its balance?",
        "d": "The 165 bytes of a token account, field by field"
      }
    ]
  },
  {
    "slug": "solana-ata-one-per-owner-mint",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Can two token accounts for the same mint belong to one wallet?",
    "shortQ": "Yes: a wallet can own any number of token accounts for the same mint, and only one of them is the associated token account at the canonical address. Wallets usually show the ATA balance, while a second account created explicitly can hold part of the balance and is missed by tools that only read the ATA.",
    "title": "One Wallet, Many Token Accounts for the Same Mint | AutoCat",
    "desc": "Yes: a wallet can own any number of token accounts for the same mint, and only one of them is the associated token account at the canonical address.",
    "keywords": "solana ata one per owner, solana · rent & ata, can two token accounts for the same mint belong to one wallet",
    "lede": "The associated account is a convention, and the token program allows other accounts with arbitrary addresses for the same owner and mint.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Yes: a wallet can own any number of token accounts for the same mint, and only one of them is the associated token account at the canonical address."
      },
      {
        "b": "Common trigger.",
        "t": "A service sent tokens to a non-ATA token account it created for the same wallet."
      },
      {
        "b": "What fixes it.",
        "t": "Use getTokenAccountsByOwner with the mint filter to list every account for that mint."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The associated account is a convention, and the token program allows other accounts with arbitrary addresses for the same owner and mint."
        ],
        "code": {
          "lines": [
            "// ATA: deterministic, derived from [owner, tokenProgram, mint]",
            "// other accounts: Keypair.generate() created with SystemProgram + initializeAccount",
            "getTokenAccountsByOwner(owner, { mint }) -> returns all of them",
            "// wallets may show only the ATA"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A service sent tokens to a non-ATA token account it created for the same wallet.",
          "An old account from a previous tool still holds a balance and the wallet shows only the ATA.",
          "A transfer used the ATA while the balance sat in the other account."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use getTokenAccountsByOwner with the mint filter to list every account for that mint.",
          "Move the balance from the extra account into the ATA and close the extra one to reclaim rent.",
          "Prefer the canonical ATA in any integration so wallets display the balance."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can two token accounts for the same mint belong to one wallet?",
        "a": "Yes: a wallet can own any number of token accounts for the same mint, and only one of them is the associated token account at the canonical address. Wallets usually show the ATA balance, while a second account created explicitly can hold part of the balance and is missed by tools that only read the ATA."
      },
      {
        "q": "Does the token program limit accounts per wallet?",
        "a": "No, the limit is rent and transaction size, not a program rule."
      },
      {
        "q": "Why does the wallet show a different balance?",
        "a": "It reads only the ATA and ignores other token accounts for the same mint."
      },
      {
        "q": "Can I delete the extra account?",
        "a": "Yes, once its balance is zero, close it and the rent returns to the owner."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-ata-token-2022-address-different.html",
        "t": "Why is the Token-2022 ATA address different from the SPL Token address?",
        "d": "An associated token account address depends on the owner, the mint and the token program id in its seeds. Token-2022 uses the program id…"
      },
      {
        "h": "/qa/solana-token-account-delegate-check.html",
        "t": "How do I check who is the delegate on my SPL token account?",
        "d": "Each SPL token account has an optional delegate pubkey and a delegated_amount number. Query the account with getAccountInfo using…"
      }
    ]
  },
  {
    "slug": "solana-ata-close-rent-destination-owner",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Can an ATA be closed to a different destination than the owner?",
    "shortQ": "The CloseAccount instruction takes any writable destination account, so an ATA can send back its remaining lamports to an address other than the owner, including a wallet or another token account you control. The owner must sign, and if a close authority is set on the account that authority can sign instead.",
    "title": "Close an ATA to Another Destination | AutoCat",
    "desc": "The CloseAccount instruction takes any writable destination account, so an ATA can send back its remaining lamports to an address other than the owner, including a wallet or another token account you…",
    "keywords": "solana ata close rent destination, solana · rent & ata, can an ata be closed to a different destination than the owner",
    "lede": "The destination is an instruction argument, and the program moves the lamports there without checking that it belongs to the owner.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The CloseAccount instruction takes any writable destination account, so an ATA can send back its remaining lamports to an address other than the owner, including a wallet or another token account you control."
      },
      {
        "b": "Most common cause.",
        "t": "A tool set the destination to the owner's ATA instead of a wallet, and the lamports stayed in another token account."
      },
      {
        "b": "The fix.",
        "t": "Use your wallet address as the destination to receive the SOL back."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The destination is an instruction argument, and the program moves the lamports there without checking that it belongs to the owner."
        ],
        "code": {
          "lines": [
            "// CloseAccount",
            "[tokenAccount, destination, owner_or_closeAuthority]",
            "// destination can be any writable account",
            "// signer must be owner or close authority",
            "// token balance must be zero"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A tool set the destination to the owner's ATA instead of a wallet, and the lamports stayed in another token account.",
          "The close authority was a program PDA, so a user could not close the account themselves.",
          "The destination account was read-only in the message and the instruction failed."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use your wallet address as the destination to receive the SOL back.",
          "Check whether a close authority exists before assuming the owner can close.",
          "Mark the destination writable in the transaction instruction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an ATA be closed to a different destination than the owner?",
        "a": "The CloseAccount instruction takes any writable destination account, so an ATA can send back its remaining lamports to an address other than the owner, including a wallet or another token account you control. The owner must sign, and if a close authority is set on the account that authority can sign instead."
      },
      {
        "q": "Does the destination have to be the owner?",
        "a": "No, the program accepts any writable destination account that you pass in the instruction."
      },
      {
        "q": "Who must sign the close?",
        "a": "The owner or the close authority that is set on the token account must sign the close instruction."
      },
      {
        "q": "Can I close an ATA with a balance?",
        "a": "No, the balance must be zero before the account can be closed."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "Where does a token account keep its owner and its balance?",
        "d": "The 165 bytes of a token account, field by field"
      },
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "Why does creating a token account fail with “account already in use”, and what does init_if_needed do?",
        "d": "An associated token account has one fixed address, so a second create collides with the first"
      }
    ]
  },
  {
    "slug": "solana-rent-token-2022-account-higher",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Why does a Token-2022 token account need more rent than an SPL one?",
    "shortQ": "A classic SPL token account is 165 bytes, while a Token-2022 account is 170 bytes because it adds an account type byte, and extensions such as transfer fees add more space. Rent is charged per byte, so the rent-exempt deposit for a Token-2022 account is slightly higher and rises with each extension.",
    "title": "Token-2022 Account Rent: Why It Costs More | AutoCat",
    "desc": "A classic SPL token account is 165 bytes, while a Token-2022 account is 170 bytes because it adds an account type byte, and extensions such as transfer fees add more space.",
    "keywords": "solana rent token 2022 account, solana · rent & ata, why does a token-2022 token account need more rent than an spl one",
    "lede": "Rent scales linearly with account size, and Token-2022 accounts carry extra bytes for the account type and extension data.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A classic SPL token account is 165 bytes, while a Token-2022 account is 170 bytes because it adds an account type byte, and extensions such as transfer fees add more space."
      },
      {
        "b": "Why it happens.",
        "t": "A client funded a Token-2022 account using the classic 165-byte rent figure and the create failed."
      },
      {
        "b": "What to do.",
        "t": "Use getMinimumBalanceForRentExemption with the Token-2022 account size, not the classic 165."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Rent scales linearly with account size, and Token-2022 accounts carry extra bytes for the account type and extension data."
        ],
        "table": {
          "head": [
            "Account",
            "Size",
            "Rent (approx)"
          ],
          "rows": [
            [
              "SPL token account",
              "165 bytes",
              "754,475 lamports"
            ],
            [
              "Token-2022 base",
              "170 bytes",
              "767,350 lamports"
            ],
            [
              "Token-2022 + extensions",
              "varies",
              "more per byte"
            ],
            [
              "Mint account",
              "82 bytes",
              "540,750 lamports"
            ]
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A client funded a Token-2022 account using the classic 165-byte rent figure and the create failed.",
          "The mint's extensions enlarge the account, and the size was not computed with the extension helper.",
          "The system fee was left out of the amount sent to create the account."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use getMinimumBalanceForRentExemption with the Token-2022 account size, not the classic 165.",
          "Use the token-2022 helper for the account length when extensions are involved.",
          "Add the transaction fee on top of the deposit."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a Token-2022 token account need more rent than an SPL one?",
        "a": "A classic SPL token account is 165 bytes, while a Token-2022 account is 170 bytes because it adds an account type byte, and extensions such as transfer fees add more space. Rent is charged per byte, so the rent-exempt deposit for a Token-2022 account is slightly higher and rises with each extension."
      },
      {
        "q": "Is the extra rent refunded?",
        "a": "Yes, closing the account returns the full deposit to the destination you pass."
      },
      {
        "q": "Does every Token-2022 account pay more?",
        "a": "Every one pays at least the 170-byte rate, and extensions raise it further."
      },
      {
        "q": "How is the size computed?",
        "a": "Use getAccountLenForMint for the mint's extensions or query the minimum balance for the exact size."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-nft-burn-reclaim-rent-metaplex.html",
        "t": "How do I burn a Solana NFT and reclaim its rent?",
        "d": "Burn the NFT with Metaplex's burn instruction (or the wallet's burn button) and then close the empty token account — burning closes the…"
      },
      {
        "h": "/qa/solana-ata-idempotent-create-instruction.html",
        "t": "What does createAssociatedTokenAccountIdempotent do?",
        "d": "createAssociatedTokenAccountIdempotent creates the associated token account only if it does not exist and succeeds without error when it…"
      }
    ]
  },
  {
    "slug": "solana-rent-epoch-field-explained",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "What does the rentEpoch field in a Solana account mean?",
    "shortQ": "rentEpoch in getAccountInfo is an epoch number used by the runtime for rent collection, and a value of 18446744073709551615 (u64 max) marks an account that is rent-exempt. For a rent-paying account the field shows the next epoch in which rent will be collected from the balance.",
    "title": "Solana Account rentEpoch Field Explained | AutoCat",
    "desc": "rentEpoch in getAccountInfo is an epoch number used by the runtime for rent collection, and a value of 18446744073709551615 (u64 max) marks an account that is rent-exempt.",
    "keywords": "solana rent epoch field explained, solana · rent & ata, what does the rentepoch field in a solana account mean",
    "lede": "The field is bookkeeping for the rent system rather than an owner-chosen setting, and most healthy accounts show u64 max.",
    "short": [
      {
        "b": "In short.",
        "t": "rentEpoch in getAccountInfo is an epoch number used by the runtime for rent collection, and a value of 18446744073709551615 (u64 max) marks an account that is rent-exempt."
      },
      {
        "b": "Usual trigger.",
        "t": "A tool reads rentEpoch as a timestamp or a normal epoch and draws wrong conclusions."
      },
      {
        "b": "How to resolve it.",
        "t": "Treat u64 max as rent-exempt and any other value as rent-paying."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The field is bookkeeping for the rent system rather than an owner-chosen setting, and most healthy accounts show u64 max."
        ],
        "code": {
          "lines": [
            "getAccountInfo(u64) -> { lamports, data, owner, executable, rentEpoch }",
            "// exempt accounts",
            "\"rentEpoch\": 18446744073709551615   // u64::MAX",
            "// rent-paying accounts show a real epoch number"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A tool reads rentEpoch as a timestamp or a normal epoch and draws wrong conclusions.",
          "An account shows a non-max value because its lamports sit below the rent-exempt minimum.",
          "An RPC omits the field or returns a zero when serializing base64 accounts inconsistently."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Treat u64 max as rent-exempt and any other value as rent-paying.",
          "Top up the account to the rent-exempt minimum to make the field u64 max.",
          "Do not compare rentEpoch with getEpochInfo; they are different counters."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the rentEpoch field in a Solana account mean?",
        "a": "rentEpoch in getAccountInfo is an epoch number used by the runtime for rent collection, and a value of 18446744073709551615 (u64 max) marks an account that is rent-exempt. For a rent-paying account the field shows the next epoch in which rent will be collected from the balance."
      },
      {
        "q": "Does rentEpoch tell me when rent was last paid?",
        "a": "It is used by the runtime as the next collection epoch, not a receipt of past payments."
      },
      {
        "q": "Do wallets care about this field?",
        "a": "Healthy wallets always fund above the exempt minimum, so they expect the max value."
      },
      {
        "q": "Is the value stable across RPCs?",
        "a": "It comes from the account data on chain, so every node returns the same number."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-nft-burn-reclaim-rent-metaplex.html",
        "t": "How do I burn a Solana NFT and reclaim its rent?",
        "d": "Burn the NFT with Metaplex's burn instruction (or the wallet's burn button) and then close the empty token account — burning closes the…"
      },
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "Why does creating a token account fail with “account already in use”, and what does init_if_needed do?",
        "d": "An associated token account has one fixed address, so a second create collides with the first"
      }
    ]
  },
  {
    "slug": "solana-rent-stake-account-reserve-amount",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "How much SOL is reserved for a stake account's rent?",
    "shortQ": "A stake account holds a rent-exempt reserve of about 0.00084 SOL on top of the delegated amount at the December 2026 rent rate, and the validator's delegation counts only lamports above that reserve. When you deactivate and withdraw, the reserve comes back with the staked SOL, and closing the stake account returns the last lamports to your wallet.",
    "title": "Stake Account Rent Reserve on Solana | AutoCat",
    "desc": "A stake account holds a rent-exempt reserve of about 0.00084 SOL on top of the delegated amount at the December 2026 rent rate, and the validator's delegation counts only lamports above that reserve.",
    "keywords": "solana rent stake account reserve, solana · rent & ata, how much sol is reserved for a stake account's rent",
    "lede": "The stake program keeps the reserve inside the stake account because the account has a fixed size and must stay rent-exempt while delegated.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A stake account holds a rent-exempt reserve of about 0.00084 SOL on top of the delegated amount at the December 2026 rent rate, and the validator's delegation counts only lamports above that reserve."
      },
      {
        "b": "Common trigger.",
        "t": "A user delegated the full wallet balance and left nothing for the reserve, so the stake instruction failed."
      },
      {
        "b": "What fixes it.",
        "t": "Stake an amount that leaves the reserve plus a fee in the wallet."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The stake program keeps the reserve inside the stake account because the account has a fixed size and must stay rent-exempt while delegated."
        ],
        "code": {
          "lines": [
            "// stake account size: 200 bytes (stake state v2)",
            "getMinimumBalanceForRentExemption(200) -> 844,600 lamports",
            "delegated stake = balance - rent reserve",
            "withdraw all after deactivation -> reserve returns"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A user delegated the full wallet balance and left nothing for the reserve, so the stake instruction failed.",
          "The effective stake is lower than expected because the reserve is excluded from the delegation.",
          "The stake account was never closed after withdrawal, leaving the last lamports in it."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Stake an amount that leaves the reserve plus a fee in the wallet.",
          "After deactivation, withdraw the stake and then close the stake account to recover the rest.",
          "Use getMinimumBalanceForRentExemption on the stake account size for the exact reserve."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much SOL is reserved for a stake account's rent?",
        "a": "A stake account holds a rent-exempt reserve of about 0.00084 SOL on top of the delegated amount at the December 2026 rent rate, and the validator's delegation counts only lamports above that reserve. When you deactivate and withdraw, the reserve comes back with the staked SOL, and closing the stake account returns the last lamports to your wallet."
      },
      {
        "q": "Is the reserve staked and earning?",
        "a": "No, the reserve is rent, so it does not earn staking rewards."
      },
      {
        "q": "When can I withdraw?",
        "a": "After deactivation completes at the end of an epoch and the stake becomes inactive."
      },
      {
        "q": "Why is my active stake smaller than I delegated?",
        "a": "The reserve is subtracted from the delegating balance before the stake is activated."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-associated-token-account-derivation.html",
        "t": "How is an associated token account address derived, and why do two exist?",
        "d": "How an associated token account is derived"
      },
      {
        "h": "/qa/solana-token-account-close-authority-risk.html",
        "t": "What is a token account's close authority and why does it matter?",
        "d": "A token account can have a close authority distinct from its owner; when set, that authority can close the account when the balance is…"
      }
    ]
  },
  {
    "slug": "solana-rent-topup-below-exempt-transfer-fails",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Why does a SOL transfer fail when it would leave an account below rent-exempt?",
    "shortQ": "The System Program refuses a transfer that would leave the sender's account with a balance between 1 lamport and the rent-exempt minimum for its size, so a wallet cannot be drained to a tiny positive balance. Send the full amount minus the fee when closing a wallet, or leave the account at the minimum or above it.",
    "title": "Solana Transfer Below Rent-Exempt Minimum | AutoCat",
    "desc": "The System Program refuses a transfer that would leave the sender's account with a balance between 1 lamport and the rent-exempt minimum for its size, so a wallet cannot be drained to a tiny positive…",
    "keywords": "solana rent topup below exempt, solana · rent & ata, why does a sol transfer fail when it would leave an account below rent-exempt",
    "lede": "A system account must end either empty or rent-exempt, and a non-zero balance below the minimum is the state the runtime rejects.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The System Program refuses a transfer that would leave the sender's account with a balance between 1 lamport and the rent-exempt minimum for its size, so a wallet cannot be drained to a tiny positive balance."
      },
      {
        "b": "Most common cause.",
        "t": "A wallet sent almost all its SOL and left a few thousand lamports behind."
      },
      {
        "b": "The fix.",
        "t": "Send the full balance minus the fee so the account ends at zero lamports."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A system account must end either empty or rent-exempt, and a non-zero balance below the minimum is the state the runtime rejects."
        ],
        "code": {
          "lines": [
            "// system account minimum for 0 data bytes: 128 x rate",
            "// Dec 2026 rate 2,575 lamports/byte -> 329,600 lamports",
            "transfer that leaves 1..329,599 lamports -> error",
            "// allowed outcomes: 0 (account closed) or >= minimum"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A wallet sent almost all its SOL and left a few thousand lamports behind.",
          "A program calculated the funding amount for a new account without the rent-exempt minimum.",
          "The fee was deducted twice, once by the client estimate and once by the runtime."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send the full balance minus the fee so the account ends at zero lamports.",
          "Or keep at least the rent-exempt minimum in the account.",
          "Query getMinimumBalanceForRentExemption(0) for the current wallet minimum."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a SOL transfer fail when it would leave an account below rent-exempt?",
        "a": "The System Program refuses a transfer that would leave the sender's account with a balance between 1 lamport and the rent-exempt minimum for its size, so a wallet cannot be drained to a tiny positive balance. Send the full amount minus the fee when closing a wallet, or leave the account at the minimum or above it."
      },
      {
        "q": "Can an account hold zero lamports?",
        "a": "Yes, but a zero-lamport account with no data is eligible for purging, so keep a minimum if it must persist."
      },
      {
        "q": "Does this apply to token accounts?",
        "a": "Token accounts are checked against their own larger size, so the minimum is higher than for a system account."
      },
      {
        "q": "Why is there a minimum at all?",
        "a": "Rent exemption prevents unbounded tiny accounts from being stored for free."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-ata-token-2022-address-different.html",
        "t": "Why is the Token-2022 ATA address different from the SPL Token address?",
        "d": "An associated token account address depends on the owner, the mint and the token program id in its seeds. Token-2022 uses the program id…"
      },
      {
        "h": "/qa/solana-nft-burn-reclaim-rent-metaplex.html",
        "t": "How do I burn a Solana NFT and reclaim its rent?",
        "d": "Burn the NFT with Metaplex's burn instruction (or the wallet's burn button) and then close the empty token account — burning closes the…"
      }
    ]
  },
  {
    "slug": "solana-rent-zero-lamports-account-purged",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "When does Solana delete an account whose balance reaches zero?",
    "shortQ": "At the end of a block the runtime purges accounts whose lamports are zero, whose data is empty and whose owner is the system program, which is how a fully emptied wallet disappears. An account that still has data or is owned by a program is not deleted by this cleanup and needs the program's own close instruction.",
    "title": "Solana Account Purge: Zero Lamports and Empty Data | AutoCat",
    "desc": "At the end of a block the runtime purges accounts whose lamports are zero, whose data is empty and whose owner is the system program, which is how a fully emptied wallet disappears.",
    "keywords": "solana rent zero lamports account, solana · rent & ata, when does solana delete an account whose balance reaches zero",
    "lede": "Zero-lamport system accounts with no data are considered dead state and removed during bank cleanup.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "At the end of a block the runtime purges accounts whose lamports are zero, whose data is empty and whose owner is the system program, which is how a fully emptied wallet disappears."
      },
      {
        "b": "Why it happens.",
        "t": "A wallet sent everything including the fee and the address disappeared from the explorer."
      },
      {
        "b": "What to do.",
        "t": "Expect a zeroed system account to vanish; its address can be created again by sending SOL."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "Zero-lamport system accounts with no data are considered dead state and removed during bank cleanup."
        ],
        "code": {
          "lines": [
            "purge condition: lamports == 0 && data.len == 0 && owner == SystemProgram",
            "// a token account with data is not purged here",
            "// closing removes the data via the token program",
            "getAccountInfo(closedAddress) -> null"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A wallet sent everything including the fee and the address disappeared from the explorer.",
          "A token account was drained by a program transfer but never closed, so its rent stayed.",
          "An account's owner changed to a program while its lamports reached zero, so the cleanup skipped it."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Expect a zeroed system account to vanish; its address can be created again by sending SOL.",
          "For token accounts use CloseAccount rather than emptying the balance.",
          "Check getAccountInfo for null before assuming an account still exists."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does Solana delete an account whose balance reaches zero?",
        "a": "At the end of a block the runtime purges accounts whose lamports are zero, whose data is empty and whose owner is the system program, which is how a fully emptied wallet disappears. An account that still has data or is owned by a program is not deleted by this cleanup and needs the program's own close instruction."
      },
      {
        "q": "Can an emptied wallet address be reused?",
        "a": "Yes, sending SOL to the same address creates the account again with the same key."
      },
      {
        "q": "Is a purged account the same as a closed one?",
        "a": "The effect on the address is the same, but only the runtime purges system accounts; program accounts need their close instruction."
      },
      {
        "q": "Do I lose anything when an account is purged?",
        "a": "An account at zero lamports holds nothing, so there is no balance to lose."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "Where does a token account keep its owner and its balance?",
        "d": "The 165 bytes of a token account, field by field"
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      }
    ]
  },
  {
    "slug": "solana-ata-derivation-seed-order-wrong-owner",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Why does my derived associated token account address not match the wallet's?",
    "shortQ": "The associated token account address comes from seeds of the owner wallet, the token program id and the mint, so a mismatch usually means one of the three inputs is different: the owner is the fee payer rather than the destination wallet, the program is the classic one instead of Token-2022, or the mint is another similar token. Print the three inputs and compare them with the wallet's account.",
    "title": "ATA Derivation Mismatch: Seeds and Owner | AutoCat",
    "desc": "The associated token account address comes from seeds of the owner wallet, the token program id and the mint, so a mismatch usually means one of the three inputs is different: the owner is the fee…",
    "keywords": "solana ata derivation seed order, solana · rent & ata, why does my derived associated token account address not match the wallet's",
    "lede": "ATA derivation is deterministic, so the same address comes back only when all three seeds match exactly.",
    "short": [
      {
        "b": "In short.",
        "t": "The associated token account address comes from seeds of the owner wallet, the token program id and the mint, so a mismatch usually means one of the three inputs is different: the owner is the fee payer rather than the destination wallet, the program is the classic one instead of Token-2022, or the mint is another similar token."
      },
      {
        "b": "Usual trigger.",
        "t": "The code passed the signer or fee payer as the owner instead of the recipient."
      },
      {
        "b": "How to resolve it.",
        "t": "Print owner, token program and mint inputs and compare them to the wallet display."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "ATA derivation is deterministic, so the same address comes back only when all three seeds match exactly."
        ],
        "code": {
          "lines": [
            "seeds = [owner.toBuffer(), tokenProgram.toBuffer(), mint.toBuffer()]",
            "program = ASSOCIATED_TOKEN_PROGRAM_ID",
            "// mismatch checklist",
            "1. owner == destination wallet, not fee payer",
            "2. tokenProgram == mint's owner program",
            "3. mint == the exact mint of the token"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The code passed the signer or fee payer as the owner instead of the recipient.",
          "The mint is a Token-2022 mint and the derivation used the classic SPL Token program id.",
          "The code used a fake copy of the token with the same ticker and different mint."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Print owner, token program and mint inputs and compare them to the wallet display.",
          "Derive the address again with the mint's actual owning program id.",
          "Read the address from getTokenAccountsByOwner for the mint to see which account the wallet reads."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my derived associated token account address not match the wallet's?",
        "a": "The associated token account address comes from seeds of the owner wallet, the token program id and the mint, so a mismatch usually means one of the three inputs is different: the owner is the fee payer rather than the destination wallet, the program is the classic one instead of Token-2022, or the mint is another similar token. Print the three inputs and compare them with the wallet's account."
      },
      {
        "q": "Do wallets always use the associated account?",
        "a": "Most do, but a wallet can also own token accounts at other addresses."
      },
      {
        "q": "Can the same seeds give two addresses?",
        "a": "No, the derivation is deterministic for a given program id and seed list."
      },
      {
        "q": "What if the mint's token program is the wrong one?",
        "a": "Then the derived address belongs to the other token program and holds none of that mint."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-burn.html",
        "t": "Token burn and account close",
        "d": "How burning a balance and closing the account reclaims rent."
      },
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "Where does a token account keep its owner and its balance?",
        "d": "The 165 bytes of a token account, field by field"
      },
      {
        "h": "/qa/solana-token-account-close-authority-risk.html",
        "t": "What is a token account's close authority and why does it matter?",
        "d": "A token account can have a close authority distinct from its owner; when set, that authority can close the account when the balance is…"
      }
    ]
  },
  {
    "slug": "solana-ata-create-and-transfer-one-transaction",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "How do I create an ATA and send tokens in the same transaction?",
    "shortQ": "Add an idempotent create-account instruction for the destination ATA and the transfer instruction in the same transaction, both from the same fee payer. The create instruction is a no-op when the account already exists, so the same code works for first-time and repeat recipients and costs the rent only once.",
    "title": "Create ATA and Transfer in One Transaction | AutoCat",
    "desc": "Add an idempotent create-account instruction for the destination ATA and the transfer instruction in the same transaction, both from the same fee payer.",
    "keywords": "solana ata create and transfer, solana · rent & ata, how do i create an ata and send tokens in the same transaction",
    "lede": "A transaction can hold several instructions, and the token transfer only needs the destination account to exist by the time it runs.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Add an idempotent create-account instruction for the destination ATA and the transfer instruction in the same transaction, both from the same fee payer."
      },
      {
        "b": "Common trigger.",
        "t": "The transfer instruction ran before the create instruction, so the destination did not exist yet."
      },
      {
        "b": "What fixes it.",
        "t": "Put the create idempotent instruction before the transfer in the same message."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A transaction can hold several instructions, and the token transfer only needs the destination account to exist by the time it runs."
        ],
        "code": {
          "lines": [
            "const ix1 = createAssociatedTokenAccountIdempotentInstruction(",
            "  payer, ata, owner, mint, TOKEN_PROGRAM_ID);",
            "const ix2 = createTransferCheckedInstruction(ata, mint, toAta, owner, amount, decimals);",
            "const tx = new Transaction().add(ix1, ix2);",
            "// payer pays the rent for the new ATA in the same tx"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transfer instruction ran before the create instruction, so the destination did not exist yet.",
          "The non-idempotent create instruction failed on the second send because the account already existed.",
          "The fee payer did not hold enough SOL for rent plus the transfer fee."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Put the create idempotent instruction before the transfer in the same message.",
          "Use the checked transfer with the mint and decimals read from the mint account.",
          "Simulate the transaction so missing accounts or rent shortfalls show up before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create an ATA and send tokens in the same transaction?",
        "a": "Add an idempotent create-account instruction for the destination ATA and the transfer instruction in the same transaction, both from the same fee payer. The create instruction is a no-op when the account already exists, so the same code works for first-time and repeat recipients and costs the rent only once."
      },
      {
        "q": "Does the create instruction cost extra compute?",
        "a": "A little; the idempotent create is cheap and saves a second transaction."
      },
      {
        "q": "What if the destination ATA already exists?",
        "a": "The idempotent create returns success without changing anything and the transfer still runs."
      },
      {
        "q": "Can I do this from a program with CPI?",
        "a": "Yes, include both instructions and the associated token program id in the CPI."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-token-account-165-byte-layout.html",
        "t": "Where does a token account keep its owner and its balance?",
        "d": "The 165 bytes of a token account, field by field"
      },
      {
        "h": "/qa/solana-ata-allow-owner-off-curve.html",
        "t": "How do I create an associated token account for a PDA owner?",
        "d": "An associated token account owner is normally a wallet on the ed25519 curve. If the owner is a PDA (off curve), the client must pass…"
      }
    ]
  },
  {
    "slug": "solana-rent-dust-ata-locked-sol",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Why do many small airdrops lock up my SOL in rent?",
    "shortQ": "Each unsolicited token that arrives creates a token account for your wallet if none exists, and that account holds a rent-exempt deposit that stays locked until the account is closed. A wallet flooded with hundreds of dust tokens can have most of its SOL in those deposits, though the deposits are recoverable by closing the accounts.",
    "title": "Dust Airdrops Lock Rent in Token Accounts | AutoCat",
    "desc": "Each unsolicited token that arrives creates a token account for your wallet if none exists, and that account holds a rent-exempt deposit that stays locked until the account is closed.",
    "keywords": "solana rent dust ata locked, solana · rent & ata, why do many small airdrops lock up my sol in rent",
    "lede": "Rent is paid per account, and every distinct mint you receive opens a new account under your address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Each unsolicited token that arrives creates a token account for your wallet if none exists, and that account holds a rent-exempt deposit that stays locked until the account is closed."
      },
      {
        "b": "Most common cause.",
        "t": "A dust sender distributed tiny amounts of many mints to thousands of wallets."
      },
      {
        "b": "The fix.",
        "t": "Find the accounts with an explorer filter by owner and sort by balance."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "Rent is paid per account, and every distinct mint you receive opens a new account under your address."
        ],
        "code": {
          "lines": [
            "100 dust tokens -> 100 token accounts",
            "100 x 754,475 lamports = ~0.075 SOL locked",
            "// closing empty ones returns it",
            "// a non-zero dust balance must be burned or sent first"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A dust sender distributed tiny amounts of many mints to thousands of wallets.",
          "The wallet automatically accepted the airdrops without the user seeing each new account.",
          "The tokens were sent as Token-2022 mints, which create larger accounts and higher deposits."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Find the accounts with an explorer filter by owner and sort by balance.",
          "Burn or transfer the dust out and close each account to recover the rent.",
          "Use a burn tool you trust for the spam tokens, or leave hidden accounts alone if the value is small."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do many small airdrops lock up my SOL in rent?",
        "a": "Each unsolicited token that arrives creates a token account for your wallet if none exists, and that account holds a rent-exempt deposit that stays locked until the account is closed. A wallet flooded with hundreds of dust tokens can have most of its SOL in those deposits, though the deposits are recoverable by closing the accounts."
      },
      {
        "q": "Is the SOL gone forever?",
        "a": "No, the SOL is not gone forever: the rent deposit returns to the owner when each token account is closed."
      },
      {
        "q": "Do spam tokens cost me anything if I ignore them?",
        "a": "Only the locked rent; holding them does not charge anything further."
      },
      {
        "q": "Should I interact with the token to close it?",
        "a": "Only if you trust the tool; a drainer pretends to help you close spam accounts."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-burn.html",
        "t": "Token burn and account close",
        "d": "How burning a balance and closing the account reclaims rent."
      },
      {
        "h": "/qa/solana-ata-allow-owner-off-curve.html",
        "t": "How do I create an associated token account for a PDA owner?",
        "d": "An associated token account owner is normally a wallet on the ed25519 curve. If the owner is a PDA (off curve), the client must pass…"
      },
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "Why does creating a token account fail with “account already in use”, and what does init_if_needed do?",
        "d": "An associated token account has one fixed address, so a second create collides with the first"
      }
    ]
  },
  {
    "slug": "solana-rent-exempt-minimum-empty-wallet",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "What is the rent-exempt minimum for a wallet with no data?",
    "shortQ": "A system wallet account has no data, so it is charged on the 128 bytes of account overhead alone: at the December 2026 rate of 2,575 lamports per byte that is 329,600 lamports, about 0.00033 SOL. Any wallet holding less than that is a rent-paying account and cannot make transfers that would leave it between 1 lamport and the minimum.",
    "title": "Solana Wallet Rent-Exempt Minimum | AutoCat",
    "desc": "A system wallet account has no data, so it is charged on the 128 bytes of account overhead alone: at the December 2026 rate of 2,575 lamports per byte that is 329,600 lamports, about 0.00033 SOL.",
    "keywords": "solana rent exempt minimum empty, solana · rent & ata, what is the rent-exempt minimum for a wallet with no data",
    "lede": "The minimum for a plain wallet comes from the fixed overhead, so it is far lower than for token accounts.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A system wallet account has no data, so it is charged on the 128 bytes of account overhead alone: at the December 2026 rate of 2,575 lamports per byte that is 329,600 lamports, about 0.00033 SOL."
      },
      {
        "b": "Why it happens.",
        "t": "A new wallet was funded with 0.0002 SOL and the transfer out failed for rent reasons."
      },
      {
        "b": "What to do.",
        "t": "Call getMinimumBalanceForRentExemption(0) to get the exact current figure."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "The minimum for a plain wallet comes from the fixed overhead, so it is far lower than for token accounts."
        ],
        "code": {
          "lines": [
            "bytes charged = 128 + data.len",
            "wallet: 128 x 2,575 = 329,600 lamports",
            "mint (82 B): 210 x 2,575 = 540,750",
            "token account (165 B): 293 x 2,575 = 754,475"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A new wallet was funded with 0.0002 SOL and the transfer out failed for rent reasons.",
          "The number was copied from a 2025 guide that used the older, higher rate.",
          "The user compared the wallet minimum with the token account minimum and mixed them up."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Call getMinimumBalanceForRentExemption(0) to get the exact current figure.",
          "Keep a small buffer above the minimum in any wallet you plan to use.",
          "Re-query the rate after network upgrades, because the rent steps have changed it during 2026."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the rent-exempt minimum for a wallet with no data?",
        "a": "A system wallet account has no data, so it is charged on the 128 bytes of account overhead alone: at the December 2026 rate of 2,575 lamports per byte that is 329,600 lamports, about 0.00033 SOL. Any wallet holding less than that is a rent-paying account and cannot make transfers that would leave it between 1 lamport and the minimum."
      },
      {
        "q": "Does a wallet need more than the minimum to send?",
        "a": "It needs the minimum left after the transfer, or exactly zero when closing the account."
      },
      {
        "q": "Is the minimum the same for all wallets?",
        "a": "Yes, all system accounts with no data share the same size and therefore the same minimum."
      },
      {
        "q": "Why 128 extra bytes?",
        "a": "The runtime charges rent on account metadata as well as the data, and that overhead is 128 bytes."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-burn.html",
        "t": "Token burn and account close",
        "d": "How burning a balance and closing the account reclaims rent."
      },
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "How do I burn an SPL token and close the token account to get its rent back?",
        "d": "Burn the exact base-unit balance, then close the empty account to reclaim its rent"
      },
      {
        "h": "/qa/solana-ata-allow-owner-off-curve.html",
        "t": "How do I create an associated token account for a PDA owner?",
        "d": "An associated token account owner is normally a wallet on the ed25519 curve. If the owner is a PDA (off curve), the client must pass…"
      }
    ]
  },
  {
    "slug": "solana-rent-mint-account-create-insufficient-lamports",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Why does creating an SPL mint fail with insufficient lamports for rent?",
    "shortQ": "Creating a mint needs an account of at least 82 bytes funded with its rent-exempt deposit, about 540,750 lamports at the December 2026 rate, and the transaction also pays fees. A createMint call that funds less than that, or forgets the fee, fails with insufficient lamports for rent before the mint is initialized.",
    "title": "SPL Mint Creation Fails: Insufficient Rent | AutoCat",
    "desc": "Creating a mint needs an account of at least 82 bytes funded with its rent-exempt deposit, about 540,750 lamports at the December 2026 rate, and the transaction also pays fees.",
    "keywords": "solana rent mint account create, solana · rent & ata, why does creating an spl mint fail with insufficient lamports for rent",
    "lede": "The System Program creates the account with a deposit in the same instruction, and the deposit must cover the minimum for the space requested.",
    "short": [
      {
        "b": "In short.",
        "t": "Creating a mint needs an account of at least 82 bytes funded with its rent-exempt deposit, about 540,750 lamports at the December 2026 rate, and the transaction also pays fees."
      },
      {
        "b": "Usual trigger.",
        "t": "The lamports value was hardcoded from an old rent rate and is now below the minimum."
      },
      {
        "b": "How to resolve it.",
        "t": "Get the exact value with getMinimumBalanceForRentExemption(MINT_SIZE) right before creating."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The System Program creates the account with a deposit in the same instruction, and the deposit must cover the minimum for the space requested."
        ],
        "code": {
          "lines": [
            "SystemProgram.createAccount({",
            "  space: MINT_SIZE,  // 82 bytes",
            "  lamports: await getMinimumBalanceForRentExemption(82),",
            "  programId: TOKEN_PROGRAM_ID,",
            "})",
            "// then initializeMint2 / initializeMint"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The lamports value was hardcoded from an old rent rate and is now below the minimum.",
          "The account was created with a space larger than 82 bytes and the deposit did not cover the extra bytes.",
          "The wallet had enough for rent but not for the transaction fee on top."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Get the exact value with getMinimumBalanceForRentExemption(MINT_SIZE) right before creating.",
          "Add the fee and a small buffer to the wallet balance.",
          "Use a helper that fetches the rent for the same space and program id as the create instruction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does creating an SPL mint fail with insufficient lamports for rent?",
        "a": "Creating a mint needs an account of at least 82 bytes funded with its rent-exempt deposit, about 540,750 lamports at the December 2026 rate, and the transaction also pays fees. A createMint call that funds less than that, or forgets the fee, fails with insufficient lamports for rent before the mint is initialized."
      },
      {
        "q": "Can the mint be created without rent?",
        "a": "No, every account must be funded to the rent-exempt minimum when created."
      },
      {
        "q": "Is the 82-byte mint size fixed?",
        "a": "For classic SPL Token yes; Token-2022 adds the extensions on top."
      },
      {
        "q": "What happens to the rent if the mint is closed?",
        "a": "On Token-2022 a mint with a close authority can be closed and the deposit returns to the destination."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      },
      {
        "h": "/qa/solana-token-account-owner-wrong-program.html",
        "t": "Why does selling a Token-2022 token fail with 'owner does not match' or pick the wrong token account?",
        "d": "An SPL token account is owned by the token program that manages its mint, not by the wallet; if the mint is Token-2022 and the dApp sends a…"
      }
    ]
  },
  {
    "slug": "solana-rent-batch-close-empty-token-accounts",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "How can I close many empty token accounts in one transaction?",
    "shortQ": "Add one CloseAccount instruction per empty token account to a single transaction, keeping the message under the size limit, which is usually dozens of accounts rather than hundreds. Each closed account's lamports go to the same destination, and if the transaction is too large split it across several transactions.",
    "title": "Batch Close Empty Token Accounts on Solana | AutoCat",
    "desc": "Add one CloseAccount instruction per empty token account to a single transaction, keeping the message under the size limit, which is usually dozens of accounts rather than hundreds.",
    "keywords": "solana rent batch close empty, solana · rent & ata, how can i close many empty token accounts in one transaction",
    "lede": "Every instruction adds account keys to the message, so the 1,232-byte transaction limit is what bounds the batch size.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Add one CloseAccount instruction per empty token account to a single transaction, keeping the message under the size limit, which is usually dozens of accounts rather than hundreds."
      },
      {
        "b": "Common trigger.",
        "t": "The batch included accounts with a non-zero balance and the whole transaction failed."
      },
      {
        "b": "What fixes it.",
        "t": "Filter to accounts whose token balance is zero before building the batch."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "Every instruction adds account keys to the message, so the 1,232-byte transaction limit is what bounds the batch size."
        ],
        "code": {
          "lines": [
            "const ixs = emptyAccounts.map(a =>",
            "  createCloseAccountInstruction(a, destination, owner));",
            "const tx = new Transaction().add(...ixs);",
            "// if tx.serialize().length > 1232 split into chunks",
            "// or use a versioned tx with a lookup table"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The batch included accounts with a non-zero balance and the whole transaction failed.",
          "Too many instructions made the serialized transaction exceed the 1,232-byte limit.",
          "One account had a close authority set and the owner's signature was not enough."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Filter to accounts whose token balance is zero before building the batch.",
          "Split the batch so each transaction stays under the message size limit.",
          "Use address lookup tables for large sets so more keys fit in one versioned transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can I close many empty token accounts in one transaction?",
        "a": "Add one CloseAccount instruction per empty token account to a single transaction, keeping the message under the size limit, which is usually dozens of accounts rather than hundreds. Each closed account's lamports go to the same destination, and if the transaction is too large split it across several transactions."
      },
      {
        "q": "How many accounts fit in one transaction?",
        "a": "Roughly 20 to 30 close instructions for plain keys, more if the keys move to a lookup table."
      },
      {
        "q": "Does batching save fees?",
        "a": "Yes, one base fee per signature instead of one per account, though compute limits still apply."
      },
      {
        "q": "What if one account fails?",
        "a": "The whole transaction rolls back, so re-check balances and authorities before resending."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-ata-idempotent-create-instruction.html",
        "t": "What does createAssociatedTokenAccountIdempotent do?",
        "d": "createAssociatedTokenAccountIdempotent creates the associated token account only if it does not exist and succeeds without error when it…"
      },
      {
        "h": "/qa/solana-associated-token-account-derivation.html",
        "t": "How is an associated token account address derived, and why do two exist?",
        "d": "How an associated token account is derived"
      }
    ]
  },
  {
    "slug": "solana-token-account-vs-wallet-account",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "What is the difference between a wallet account and a token account?",
    "shortQ": "A wallet account is a system account that holds SOL and is owned by the System Program, while a token account is a separate account owned by the token program that holds one mint's balance and names a wallet as its owner. Wallets and DEXs refer to the token account address when they say the destination of a token transfer, not the wallet address itself.",
    "title": "Wallet Account vs Token Account on Solana | AutoCat",
    "desc": "A wallet account is a system account that holds SOL and is owned by the System Program, while a token account is a separate account owned by the token program that holds one mint's balance and names…",
    "keywords": "solana token account vs wallet, solana · rent & ata, what is the difference between a wallet account and a token account",
    "lede": "Solana keeps native SOL and token balances in different account types with different owning programs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A wallet account is a system account that holds SOL and is owned by the System Program, while a token account is a separate account owned by the token program that holds one mint's balance and names a wallet as its owner."
      },
      {
        "b": "Most common cause.",
        "t": "A program passed a wallet address where a token account was expected, so the instruction failed."
      },
      {
        "b": "The fix.",
        "t": "Use the wallet address as the owner and the associated token account as the destination for token transfers."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Solana keeps native SOL and token balances in different account types with different owning programs."
        ],
        "table": {
          "head": [
            "Account",
            "Owner program",
            "Holds"
          ],
          "rows": [
            [
              "Wallet (system)",
              "System Program",
              "SOL lamports"
            ],
            [
              "Token account",
              "SPL Token",
              "Balance of one mint"
            ],
            [
              "Token-2022 account",
              "Token-2022",
              "One mint plus extensions"
            ],
            [
              "Mint",
              "SPL Token",
              "Supply, decimals, authorities"
            ]
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A program passed a wallet address where a token account was expected, so the instruction failed.",
          "A user tried to send an SPL token to a wallet address and nothing arrived because no token account existed.",
          "An explorer showed two addresses for the wallet and the user assumed one was wrong."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the wallet address as the owner and the associated token account as the destination for token transfers.",
          "Look at the account owner program to tell which type an address is.",
          "Derive the associated token account from the wallet and the mint when you need the token destination."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between a wallet account and a token account?",
        "a": "A wallet account is a system account that holds SOL and is owned by the System Program, while a token account is a separate account owned by the token program that holds one mint's balance and names a wallet as its owner. Wallets and DEXs refer to the token account address when they say the destination of a token transfer, not the wallet address itself."
      },
      {
        "q": "Can a wallet hold tokens directly?",
        "a": "No, token balances live in token accounts whose owner field points at the wallet."
      },
      {
        "q": "Does a token account need SOL?",
        "a": "It holds a rent deposit in lamports but cannot pay fees; the wallet signs as fee payer."
      },
      {
        "q": "Which address do I paste to receive a token?",
        "a": "Your wallet address works in wallet apps, which derive the token account; programs need the token account address."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-burn.html",
        "t": "Token burn and account close",
        "d": "How burning a balance and closing the account reclaims rent."
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      },
      {
        "h": "/qa/solana-ata-token-2022-address-different.html",
        "t": "Why is the Token-2022 ATA address different from the SPL Token address?",
        "d": "An associated token account address depends on the owner, the mint and the token program id in its seeds. Token-2022 uses the program id…"
      }
    ]
  },
  {
    "slug": "solana-rent-exempt-lamports-spendable-below-minimum",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Are the lamports that make up the rent-exempt minimum spendable?",
    "shortQ": "The rent-exempt deposit is not a separate locked field; it is just lamports in the account, so anything above the minimum is spendable and the minimum itself can be spent only by closing the account or dropping to zero. A transfer that leaves the account between zero and the minimum is rejected, which is what makes the deposit feel locked.",
    "title": "Can You Spend Rent-Exempt Lamports? | AutoCat",
    "desc": "The rent-exempt deposit is not a separate locked field; it is just lamports in the account, so anything above the minimum is spendable and the minimum itself can be spent only by closing the account…",
    "keywords": "solana rent exempt lamports spendable, solana · rent & ata, are the lamports that make up the rent-exempt minimum spendable",
    "lede": "The runtime compares the account's lamport balance with the minimum after each change, so the restriction is on the resulting balance.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The rent-exempt deposit is not a separate locked field; it is just lamports in the account, so anything above the minimum is spendable and the minimum itself can be spent only by closing the account or dropping to zero."
      },
      {
        "b": "Why it happens.",
        "t": "The user expected the minimum to be a separate reserve line in the wallet and could not find it."
      },
      {
        "b": "What to do.",
        "t": "Subtract the minimum from the balance to see how much SOL is actually spendable."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The runtime compares the account's lamport balance with the minimum after each change, so the restriction is on the resulting balance."
        ],
        "code": {
          "lines": [
            "account: { lamports: 1_000_000 }  // minimum 754,475",
            "spendable = 1_000_000 - 754,475 = 245,525 (minus fees)",
            "// cannot leave 1..754,474 lamports",
            "// closing the account releases the whole deposit"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user expected the minimum to be a separate reserve line in the wallet and could not find it.",
          "A transfer of nearly the whole balance left a small remainder and failed for rent reasons.",
          "A program took a fee from the deposit side and pushed the account below the minimum."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Subtract the minimum from the balance to see how much SOL is actually spendable.",
          "Close the account if you need the deposit itself back.",
          "Leave headroom above the minimum when a program deducts fees from the account."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are the lamports that make up the rent-exempt minimum spendable?",
        "a": "The rent-exempt deposit is not a separate locked field; it is just lamports in the account, so anything above the minimum is spendable and the minimum itself can be spent only by closing the account or dropping to zero. A transfer that leaves the account between zero and the minimum is rejected, which is what makes the deposit feel locked."
      },
      {
        "q": "Is the deposit visible in the wallet balance?",
        "a": "Yes, it is part of the lamport balance, which is why wallets can show SOL a user cannot move."
      },
      {
        "q": "Can a program spend the deposit?",
        "a": "Only by closing the account or spending down to zero, otherwise the runtime checks block it."
      },
      {
        "q": "Why is my spendable SOL less than the balance?",
        "a": "The difference is the rent-exempt minimum that your account must keep as its deposit at the current rate."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-spl-token-close-account-reclaim-rent.html",
        "t": "How do I reclaim rent by closing an SPL token account?",
        "d": "CloseAccount empties a token account and returns its rent to a destination wallet, but only when the account's amount is zero. The owner…"
      },
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "Why does creating a token account fail with “account already in use”, and what does init_if_needed do?",
        "d": "An associated token account has one fixed address, so a second create collides with the first"
      }
    ]
  },
  {
    "slug": "solana-rent-close-token-2022-mint",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "How do I close a Token-2022 mint account and get its rent back?",
    "shortQ": "A Token-2022 mint can be closed only when its supply is zero and the mint close authority signs the CloseMint instruction, which returns the lamports to the destination you name. Classic SPL mints have no close instruction at all, so the rent stays locked in those mints forever.",
    "title": "Close a Token-2022 Mint and Reclaim Rent | AutoCat",
    "desc": "A Token-2022 mint can be closed only when its supply is zero and the mint close authority signs the CloseMint instruction, which returns the lamports to the destination you name.",
    "keywords": "solana rent close token 2022, solana · rent & ata, how do i close a token-2022 mint account and get its rent back",
    "lede": "The mint close authority is a Token-2022 feature, and closing the mint account removes the mint from the chain.",
    "short": [
      {
        "b": "In short.",
        "t": "A Token-2022 mint can be closed only when its supply is zero and the mint close authority signs the CloseMint instruction, which returns the lamports to the destination you name."
      },
      {
        "b": "Usual trigger.",
        "t": "The mint still has supply, so CloseMint failed."
      },
      {
        "b": "How to resolve it.",
        "t": "Burn every token so the supply is zero before closing."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The mint close authority is a Token-2022 feature, and closing the mint account removes the mint from the chain."
        ],
        "code": {
          "lines": [
            "// Token-2022 mint close",
            "CloseMint accounts: [mint (writable), destination (writable), mintCloseAuthority (signer)]",
            "// requires supply == 0",
            "// set authority: SetAuthority mintCloseAuthority -> new authority"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The mint still has supply, so CloseMint failed.",
          "The mint close authority was never set at initialization, so no key can close the mint.",
          "The caller tried to close a classic SPL mint, which has no such instruction."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Burn every token so the supply is zero before closing.",
          "Set the mint close authority at initialization or through SetAuthority before closing.",
          "Pass a destination account you control that is writable in the instruction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I close a Token-2022 mint account and get its rent back?",
        "a": "A Token-2022 mint can be closed only when its supply is zero and the mint close authority signs the CloseMint instruction, which returns the lamports to the destination you name. Classic SPL mints have no close instruction at all, so the rent stays locked in those mints forever."
      },
      {
        "q": "Can the mint close authority be changed?",
        "a": "Yes, while it is set, the current authority can transfer it to a new key."
      },
      {
        "q": "Does closing the mint delete the metadata?",
        "a": "Yes, the mint account is gone; a separate Metaplex metadata account would remain unless closed too."
      },
      {
        "q": "Can I close a mint on classic SPL Token?",
        "a": "No, there is no close instruction in the classic SPL Token program."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-ata-allow-owner-off-curve.html",
        "t": "How do I create an associated token account for a PDA owner?",
        "d": "An associated token account owner is normally a wallet on the ed25519 curve. If the owner is a PDA (off curve), the client must pass…"
      },
      {
        "h": "/qa/solana-token-account-delegate-check.html",
        "t": "How do I check who is the delegate on my SPL token account?",
        "d": "Each SPL token account has an optional delegate pubkey and a delegated_amount number. Query the account with getAccountInfo using…"
      }
    ]
  },
  {
    "slug": "solana-ata-account-not-found-token-send",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "What does account not found mean when sending an SPL token?",
    "shortQ": "The error means an account the transfer instruction names does not exist on chain, most often the destination token account because the recipient has never held that token. Add an idempotent create-account instruction for the destination associated token account before the transfer, and check that the source account also exists for the mint.",
    "title": "SPL Transfer Account Not Found Error | AutoCat",
    "desc": "The error means an account the transfer instruction names does not exist on chain, most often the destination token account because the recipient has never held that token.",
    "keywords": "solana ata account not found, solana · rent & ata, what does account not found mean when sending an spl token",
    "lede": "Every account in a Solana instruction must exist before the instruction runs, and a token account exists only after it is created.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The error means an account the transfer instruction names does not exist on chain, most often the destination token account because the recipient has never held that token."
      },
      {
        "b": "Common trigger.",
        "t": "The recipient had never received this token and had no account for the mint."
      },
      {
        "b": "What fixes it.",
        "t": "Add the idempotent create instruction for the destination account."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Every account in a Solana instruction must exist before the instruction runs, and a token account exists only after it is created."
        ],
        "code": {
          "lines": [
            "// typical failure order",
            "1. toAta missing -> AccountNotFound",
            "2. toAta exists but for another mint -> TokenMintMismatch",
            "3. fromAta missing -> InvalidAccountData",
            "// fix: createAssociatedTokenAccountIdempotentInstruction(...)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The recipient had never received this token and had no account for the mint.",
          "The sender used the recipient wallet address as the token account.",
          "The destination account was closed earlier and the address is now empty."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add the idempotent create instruction for the destination account.",
          "Verify the source and destination accounts exist with getAccountInfo before sending.",
          "Use the mint filter with getTokenAccountsByOwner to find the recipient's existing accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does account not found mean when sending an SPL token?",
        "a": "The error means an account the transfer instruction names does not exist on chain, most often the destination token account because the recipient has never held that token. Add an idempotent create-account instruction for the destination associated token account before the transfer, and check that the source account also exists for the mint."
      },
      {
        "q": "Does the recipient have to create the account?",
        "a": "No, the sender's transaction can create it and the sender's fee payer funds the rent."
      },
      {
        "q": "What if the account exists but is uninitialized?",
        "a": "An uninitialized account returns invalid account data; use a tool that creates it properly."
      },
      {
        "q": "Is the error different in Token-2022?",
        "a": "The same account-not-found situation occurs, and the fix is the same idempotent create for the Token-2022 program."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-ata-idempotent-create-instruction.html",
        "t": "What does createAssociatedTokenAccountIdempotent do?",
        "d": "createAssociatedTokenAccountIdempotent creates the associated token account only if it does not exist and succeeds without error when it…"
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      }
    ]
  },
  {
    "slug": "solana-ata-idempotent-existing-account-result",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Does createIdempotent fail if the associated token account already exists?",
    "shortQ": "createAssociatedTokenAccountIdempotent succeeds without changing anything when the associated token account already exists and is valid, which is why it is the safe instruction for transfers and retries. It only fails when the existing account exists but is owned by a different program or has wrong data, such as a token account for another mint at the same address.",
    "title": "createIdempotent When the ATA Already Exists | AutoCat",
    "desc": "createAssociatedTokenAccountIdempotent succeeds without changing anything when the associated token account already exists and is valid, which is why it is the safe instruction for transfers and…",
    "keywords": "solana ata idempotent existing account, solana · rent & ata, does createidempotent fail if the associated token account already exists",
    "lede": "Idempotent means repeating the instruction has the same end state as running it once, so a retried transaction does not error on the second call.",
    "short": [
      {
        "b": "The short answer.",
        "t": "createAssociatedTokenAccountIdempotent succeeds without changing anything when the associated token account already exists and is valid, which is why it is the safe instruction for transfers and retries."
      },
      {
        "b": "Most common cause.",
        "t": "A non-idempotent create instruction was used in a retried transaction, so the second run failed."
      },
      {
        "b": "The fix.",
        "t": "Switch the create step to the idempotent variant in any flow that may be retried."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Idempotent means repeating the instruction has the same end state as running it once, so a retried transaction does not error on the second call."
        ],
        "code": {
          "lines": [
            "// behavior",
            "ata exists & valid  -> success, no state change",
            "ata exists & wrong owner -> error",
            "ata missing -> create with rent from payer",
            "// use createAssociatedTokenAccountIdempotentInstruction in every retry path"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A non-idempotent create instruction was used in a retried transaction, so the second run failed.",
          "An account already existed at the derived address owned by another program.",
          "The existing account belonged to a different mint at the same address, which cannot happen for a valid ATA but can for a manually created account."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Switch the create step to the idempotent variant in any flow that may be retried.",
          "Use the mint's token program id when deriving and creating the account.",
          "Check the account's owner program if the idempotent call still fails."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does createIdempotent fail if the associated token account already exists?",
        "a": "createAssociatedTokenAccountIdempotent succeeds without changing anything when the associated token account already exists and is valid, which is why it is the safe instruction for transfers and retries. It only fails when the existing account exists but is owned by a different program or has wrong data, such as a token account for another mint at the same address."
      },
      {
        "q": "Does the idempotent create charge rent again?",
        "a": "No, it only transfers the rent deposit when the token account is missing from the chain."
      },
      {
        "q": "Is it the same as init_if_needed?",
        "a": "It achieves the same result for token accounts from the client side without the Anchor account constraints."
      },
      {
        "q": "Can I use it with Token-2022?",
        "a": "Yes, pass the Token-2022 program id so the account is created for the correct program."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated Token Account (ATA) explained",
        "d": "How the ATA is derived and why one wallet can hold two token accounts."
      },
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "Why does creating a token account fail with “account already in use”, and what does init_if_needed do?",
        "d": "An associated token account has one fixed address, so a second create collides with the first"
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      }
    ]
  },
  {
    "slug": "solana-rent-stake-withdraw-remaining-lamports",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Why are lamports still in my stake account after I withdraw?",
    "shortQ": "Withdrawing a stake account can leave the rent-exempt reserve behind, especially when you withdraw only the staked portion or withdraw before deactivation completes, so a small balance stays in the account. Once the account is inactive and you withdraw with a final amount, close the stake account to return the remaining lamports to your wallet.",
    "title": "Stake Account Leftover Lamports After Withdraw | AutoCat",
    "desc": "Withdrawing a stake account can leave the rent-exempt reserve behind, especially when you withdraw only the staked portion or withdraw before deactivation completes, so a small balance stays in the…",
    "keywords": "solana rent stake withdraw remaining, solana · rent & ata, why are lamports still in my stake account after i withdraw",
    "lede": "The stake account's rent reserve is separate from the delegated stake, and withdrawing the stake does not automatically close the account.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Withdrawing a stake account can leave the rent-exempt reserve behind, especially when you withdraw only the staked portion or withdraw before deactivation completes, so a small balance stays in the account."
      },
      {
        "b": "Why it happens.",
        "t": "Only the delegated stake was withdrawn and the reserve remained in the account."
      },
      {
        "b": "What to do.",
        "t": "Wait until the stake is inactive, then withdraw the full lamports so the account closes."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "The stake account's rent reserve is separate from the delegated stake, and withdrawing the stake does not automatically close the account."
        ],
        "code": {
          "lines": [
            "// after deactivation (end of an epoch)",
            "withdraw(amount = stake balance - reserve)",
            "// account still open with reserve lamports",
            "withdraw(amount = all) -> account closed, lamports to wallet"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only the delegated stake was withdrawn and the reserve remained in the account.",
          "The withdrawal happened while the stake was still deactivating, so only the rent could be withdrawn.",
          "The wallet's stake screen showed the account closed while the explorer still listed a balance."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wait until the stake is inactive, then withdraw the full lamports so the account closes.",
          "Check the stake account state on an explorer to see deactivation and remaining lamports.",
          "If the account is already inactive with only the reserve left, withdraw the reserve directly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why are lamports still in my stake account after I withdraw?",
        "a": "Withdrawing a stake account can leave the rent-exempt reserve behind, especially when you withdraw only the staked portion or withdraw before deactivation completes, so a small balance stays in the account. Once the account is inactive and you withdraw with a final amount, close the stake account to return the remaining lamports to your wallet."
      },
      {
        "q": "Can I withdraw the reserve while staked?",
        "a": "No, only the amount above the reserve can be withdrawn while active, and deactivation rules apply."
      },
      {
        "q": "How long does deactivation take?",
        "a": "It completes at the end of the epoch in which the deactivation was processed."
      },
      {
        "q": "Does closing the stake account cost a fee?",
        "a": "Yes, the withdrawal transaction pays the normal base fee and any priority fee."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-ata-token-2022-address-different.html",
        "t": "Why is the Token-2022 ATA address different from the SPL Token address?",
        "d": "An associated token account address depends on the owner, the mint and the token program id in its seeds. Token-2022 uses the program id…"
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes addresses…"
      }
    ]
  },
  {
    "slug": "solana-rent-locked-sol-not-in-wallet-balance",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Why is some of my SOL not available to spend even though the wallet shows it?",
    "shortQ": "The SOL shown in a wallet includes the rent deposits held by its token accounts and other accounts it owns, and those lamports are not available for transfers until the accounts are closed. A wallet with many token accounts can look like it holds more SOL than the spendable balance, and the difference is the sum of their rent-exempt deposits.",
    "title": "Why SOL in Token Accounts Is Not Spendable | AutoCat",
    "desc": "The SOL shown in a wallet includes the rent deposits held by its token accounts and other accounts it owns, and those lamports are not available for transfers until the accounts are closed.",
    "keywords": "solana rent locked sol not, solana · rent & ata, why is some of my sol not available to spend even though the wallet shows it",
    "lede": "Wallet balances include the lamports in every account the key owns, while a transfer can only spend lamports above the minimum in the account that sends.",
    "short": [
      {
        "b": "In short.",
        "t": "The SOL shown in a wallet includes the rent deposits held by its token accounts and other accounts it owns, and those lamports are not available for transfers until the accounts are closed."
      },
      {
        "b": "Usual trigger.",
        "t": "The wallet counted the rent of token accounts as spendable SOL in its total display."
      },
      {
        "b": "How to resolve it.",
        "t": "Close empty token accounts to release their rent deposits."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Wallet balances include the lamports in every account the key owns, while a transfer can only spend lamports above the minimum in the account that sends."
        ],
        "code": {
          "lines": [
            "wallet SOL = balance of the system account (lamports)",
            "spendable  = wallet SOL - rent minimum - fees",
            "locked     = sum of rent-exempt deposits of token accounts you own"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet counted the rent of token accounts as spendable SOL in its total display.",
          "Many dust token accounts each hold a small rent deposit that is invisible in the token list.",
          "SOL was delegated to a stake account, which is not spendable until deactivated."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Close empty token accounts to release their rent deposits.",
          "Check the system account balance on an explorer for the actual spendable amount.",
          "Keep extra SOL for fees when transferring most of the balance."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is some of my SOL not available to spend even though the wallet shows it?",
        "a": "The SOL shown in a wallet includes the rent deposits held by its token accounts and other accounts it owns, and those lamports are not available for transfers until the accounts are closed. A wallet with many token accounts can look like it holds more SOL than the spendable balance, and the difference is the sum of their rent-exempt deposits."
      },
      {
        "q": "Do token accounts hold SOL?",
        "a": "Yes, each token account holds its own rent-exempt lamports, about 754,475 for a 165-byte account."
      },
      {
        "q": "Is staked SOL spendable?",
        "a": "No, it must be deactivated and withdrawn, which takes an epoch."
      },
      {
        "q": "How do I see the locked amount?",
        "a": "List the accounts owned by the wallet and sum their rent-exempt minimums."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-token-account-owner-wrong-program.html",
        "t": "Why does selling a Token-2022 token fail with 'owner does not match' or pick the wrong token account?",
        "d": "An SPL token account is owned by the token program that manages its mint, not by the wallet; if the mint is Token-2022 and the dApp sends a…"
      },
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "Why does creating a token account fail with “account already in use”, and what does init_if_needed do?",
        "d": "An associated token account has one fixed address, so a second create collides with the first"
      }
    ]
  },
  {
    "slug": "solana-ata-create-missing-system-program",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Why does createAssociatedTokenAccount fail without the System Program account?",
    "shortQ": "The associated token account create instruction lists the System Program as one of its accounts so the account program can call it to fund the new account with rent. Omitting that account, or passing a wrong program id, makes the instruction fail during account validation before anything is created.",
    "title": "Create ATA Fails: Missing System Program | AutoCat",
    "desc": "The associated token account create instruction lists the System Program as one of its accounts so the account program can call it to fund the new account with rent.",
    "keywords": "solana ata create missing system, solana · rent & ata, why does createassociatedtokenaccount fail without the system program account",
    "lede": "The ATA program does a CPI to the System Program for the lamport deposit, so the program account must be in the account list.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The associated token account create instruction lists the System Program as one of its accounts so the account program can call it to fund the new account with rent."
      },
      {
        "b": "Common trigger.",
        "t": "A hand-built instruction listed only payer, ata, owner and mint."
      },
      {
        "b": "What fixes it.",
        "t": "Include the System Program account in the instruction's account list."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The ATA program does a CPI to the System Program for the lamport deposit, so the program account must be in the account list."
        ],
        "code": {
          "lines": [
            "createAssociatedTokenAccount accounts:",
            "[payer (signer, writable), ata (writable), owner, mint,",
            " systemProgram, tokenProgram]",
            "// systemProgram: 11111111111111111111111111111111",
            "// tokenProgram: Tokenkeg... or TokenzQd..."
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A hand-built instruction listed only payer, ata, owner and mint.",
          "The system program id was passed in the token program slot or the other way around.",
          "A v0 transaction with a lookup table missed the system program key."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Include the System Program account in the instruction's account list.",
          "Use the helper from the token library so the accounts are filled in the right order.",
          "Simulate the transaction to get the exact missing account error."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does createAssociatedTokenAccount fail without the System Program account?",
        "a": "The associated token account create instruction lists the System Program as one of its accounts so the account program can call it to fund the new account with rent. Omitting that account, or passing a wrong program id, makes the instruction fail during account validation before anything is created."
      },
      {
        "q": "Which account is the fee payer?",
        "a": "The first account in the list, which is marked as the signer and pays the rent deposit."
      },
      {
        "q": "Does the idempotent variant need the same accounts?",
        "a": "Yes, it lists the same accounts and only skips creation when the account exists."
      },
      {
        "q": "Can a program call this via CPI?",
        "a": "Yes, pass the system program id and token program id to the CPI."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-ata-allow-owner-off-curve.html",
        "t": "How do I create an associated token account for a PDA owner?",
        "d": "An associated token account owner is normally a wallet on the ed25519 curve. If the owner is a PDA (off curve), the client must pass…"
      },
      {
        "h": "/qa/solana-spl-token-close-account-reclaim-rent.html",
        "t": "How do I reclaim rent by closing an SPL token account?",
        "d": "CloseAccount empties a token account and returns its rent to a destination wallet, but only when the account's amount is zero. The owner…"
      }
    ]
  },
  {
    "slug": "solana-ata-create-owner-different-from-payer",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "How do I create a token account owned by another address?",
    "shortQ": "The associated token account create instruction separates the payer from the owner: the payer signs and funds the rent, while the owner is only an account in the list and does not need to sign. That lets a service or wallet pay for a user's token account while the user keeps control of the balance.",
    "title": "Create a Token Account for Another Owner | AutoCat",
    "desc": "The associated token account create instruction separates the payer from the owner: the payer signs and funds the rent, while the owner is only an account in the list and does not need to sign.",
    "keywords": "solana ata create owner different, solana · rent & ata, how do i create a token account owned by another address",
    "lede": "Payer and owner are different fields in the instruction, so the account belongs to the owner even though someone else paid.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The associated token account create instruction separates the payer from the owner: the payer signs and funds the rent, while the owner is only an account in the list and does not need to sign."
      },
      {
        "b": "Most common cause.",
        "t": "The service passed its own address as owner, so the user could not move the tokens."
      },
      {
        "b": "The fix.",
        "t": "Derive the account address from the intended owner, not the payer."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "Payer and owner are different fields in the instruction, so the account belongs to the owner even though someone else paid."
        ],
        "code": {
          "lines": [
            "createAssociatedTokenAccountInstruction(",
            "  payer,      // signs, pays rent",
            "  ata,        // derived from owner + tokenProgram + mint",
            "  owner,      // the wallet that will control the balance",
            "  mint, tokenProgram)",
            "// owner signature NOT required"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The service passed its own address as owner, so the user could not move the tokens.",
          "The caller expected the owner to sign and built a transaction that failed on a missing signature.",
          "The derived account address was computed with the payer instead of the owner."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Derive the account address from the intended owner, not the payer.",
          "Pass the payer as the first account and the owner in the owner slot without a signature.",
          "Verify the owner field on the created account in the explorer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create a token account owned by another address?",
        "a": "The associated token account create instruction separates the payer from the owner: the payer signs and funds the rent, while the owner is only an account in the list and does not need to sign. That lets a service or wallet pay for a user's token account while the user keeps control of the balance."
      },
      {
        "q": "Does the owner need to sign?",
        "a": "No, the owner is not a signer for the create; only the payer signs and pays."
      },
      {
        "q": "Can the owner close the account later?",
        "a": "Yes, the owner can close that account later and receive the rent deposit in their own wallet."
      },
      {
        "q": "Who controls the tokens?",
        "a": "The owner controls the balance, while the payer only funded the account."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-ata-token-2022-address-different.html",
        "t": "Why is the Token-2022 ATA address different from the SPL Token address?",
        "d": "An associated token account address depends on the owner, the mint and the token program id in its seeds. Token-2022 uses the program id…"
      },
      {
        "h": "/qa/solana-token-account-delegate-check.html",
        "t": "How do I check who is the delegate on my SPL token account?",
        "d": "Each SPL token account has an optional delegate pubkey and a delegated_amount number. Query the account with getAccountInfo using…"
      }
    ]
  },
  {
    "slug": "solana-rent-lamports-per-sol-conversion",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "How many lamports are in one SOL?",
    "shortQ": "One SOL is 1,000,000,000 lamports, the same 1e9 ratio as satoshis to bitcoin, so rent figures like 754,475 lamports are about 0.00075 SOL. Wallets often show SOL with up to 9 decimals, and fee estimates in lamports are tiny fractions of a SOL.",
    "title": "Lamports to SOL: One SOL Is 1,000,000,000 | AutoCat",
    "desc": "One SOL is 1,000,000,000 lamports, the same 1e9 ratio as satoshis to bitcoin, so rent figures like 754,475 lamports are about 0.00075 SOL.",
    "keywords": "solana rent lamports per sol, solana · rent & ata, how many lamports are in one sol",
    "lede": "Lamports are the smallest unit of SOL, and every RPC amount is returned in lamports as an integer.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "One SOL is 1,000,000,000 lamports, the same 1e9 ratio as satoshis to bitcoin, so rent figures like 754,475 lamports are about 0.00075 SOL."
      },
      {
        "b": "Why it happens.",
        "t": "A lamports value was used as SOL and an amount 1e9 times too large appeared in a form."
      },
      {
        "b": "What to do.",
        "t": "Convert with integer math where possible and divide by 1e9 only for display."
      }
    ],
    "blocks": [
      {
        "h": "What happens on-chain",
        "p": [
          "Lamports are the smallest unit of SOL, and every RPC amount is returned in lamports as an integer."
        ],
        "code": {
          "lines": [
            "1 SOL = 1,000,000,000 lamports (1e9)",
            "754,475 lamports = 0.000754475 SOL  (token account rent)",
            "329,600 lamports = 0.0003296 SOL    (wallet rent minimum)",
            "5,000 lamports  = 0.000005 SOL      (base fee per signature)"
          ]
        }
      },
      {
        "h": "Why it fails",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A lamports value was used as SOL and an amount 1e9 times too large appeared in a form.",
          "A wallet showed more decimal places than the user expected and the amount looked wrong.",
          "An API returned lamports as a string and a client compared it to a float SOL value."
        ]
      },
      {
        "h": "What to change",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Convert with integer math where possible and divide by 1e9 only for display.",
          "Keep amounts in lamports in code and format them at the UI layer.",
          "Use a lamports calculator to check a value before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many lamports are in one SOL?",
        "a": "One SOL is 1,000,000,000 lamports, the same 1e9 ratio as satoshis to bitcoin, so rent figures like 754,475 lamports are about 0.00075 SOL. Wallets often show SOL with up to 9 decimals, and fee estimates in lamports are tiny fractions of a SOL."
      },
      {
        "q": "Is a lamport usable as a payment?",
        "a": "Yes, it is the base unit of SOL and fees are charged in lamports."
      },
      {
        "q": "Why 9 decimals?",
        "a": "The 1e9 ratio is fixed by the protocol and matches the smallest unit."
      },
      {
        "q": "Is the number returned by RPC an integer?",
        "a": "Yes, lamports are whole numbers; floating point values are only for display."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-spl-token-close-account-reclaim-rent.html",
        "t": "How do I reclaim rent by closing an SPL token account?",
        "d": "CloseAccount empties a token account and returns its rent to a destination wallet, but only when the account's amount is zero. The owner…"
      },
      {
        "h": "/qa/solana-associated-token-account-derivation.html",
        "t": "How is an associated token account address derived, and why do two exist?",
        "d": "How an associated token account is derived"
      }
    ]
  },
  {
    "slug": "solana-ata-close-frozen-token-account",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Why can't I close a frozen token account?",
    "shortQ": "A frozen token account cannot be closed by its owner because the token program blocks every instruction except the freeze authority's thaw, and closing would remove a balance the authority may be holding. The freeze authority has to thaw the account first, after which the owner can send out the balance and close it.",
    "title": "Closing a Frozen SPL Token Account Fails | AutoCat",
    "desc": "A frozen token account cannot be closed by its owner because the token program blocks every instruction except the freeze authority's thaw, and closing would remove a balance the authority may be…",
    "keywords": "solana ata close frozen token, solana · rent & ata, why can't i close a frozen token account",
    "lede": "Frozen state blocks transfers and burns, so an account with a non-zero balance cannot get to zero and the close is rejected.",
    "short": [
      {
        "b": "In short.",
        "t": "A frozen token account cannot be closed by its owner because the token program blocks every instruction except the freeze authority's thaw, and closing would remove a balance the authority may be holding."
      },
      {
        "b": "Usual trigger.",
        "t": "The freeze authority froze the account for compliance and the owner tried to close it."
      },
      {
        "b": "How to resolve it.",
        "t": "Ask the mint's freeze authority to thaw the account."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Frozen state blocks transfers and burns, so an account with a non-zero balance cannot get to zero and the close is rejected."
        ],
        "code": {
          "lines": [
            "account.state = 2 (frozen)",
            "CloseAccount -> AccountFrozen / InvalidState",
            "ThawAccount (freeze authority) -> state 1",
            "then burn/transfer to 0 -> CloseAccount"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The freeze authority froze the account for compliance and the owner tried to close it.",
          "A Token-2022 default frozen mint creates accounts frozen until thawed.",
          "The owner burned the tokens before freezing, but the account was still frozen when a close was attempted."
        ]
      },
      {
        "h": "Steps that fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Ask the mint's freeze authority to thaw the account.",
          "Move or burn any balance to zero after thawing, then close the account.",
          "Check the account state in the explorer before trying to close."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I close a frozen token account?",
        "a": "A frozen token account cannot be closed by its owner because the token program blocks every instruction except the freeze authority's thaw, and closing would remove a balance the authority may be holding. The freeze authority has to thaw the account first, after which the owner can send out the balance and close it."
      },
      {
        "q": "Can a frozen account be thawed by the owner?",
        "a": "No, only the mint's freeze authority can sign the thaw instruction for that frozen account."
      },
      {
        "q": "Can a frozen account hold a zero balance?",
        "a": "Yes, and the owner can burn to zero, but the frozen flag still blocks the close."
      },
      {
        "q": "Does Token-2022 change this?",
        "a": "No, both token programs reject closing while the account is frozen."
      }
    ],
    "links": [
      {
        "h": "/dev/lamports-rent.html",
        "t": "Lamports and rent calculator",
        "d": "Convert lamports to SOL and check the rent-exempt minimum."
      },
      {
        "h": "/qa/solana-token-account-close-authority-risk.html",
        "t": "What is a token account's close authority and why does it matter?",
        "d": "A token account can have a close authority distinct from its owner; when set, that authority can close the account when the balance is…"
      },
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "How do I burn an SPL token and close the token account to get its rent back?",
        "d": "Burn the exact base-unit balance, then close the empty account to reclaim its rent"
      }
    ]
  },
  {
    "slug": "solana-rent-charged-on-128-byte-overhead",
    "group": "solana",
    "date": "2026-12-23",
    "tag": "Solana · Rent & ATA",
    "question": "Why is rent charged for 128 extra bytes on every account?",
    "shortQ": "The runtime charges rent on each account's data length plus a fixed 128 bytes of account header, so even an account with zero data has a rent-exempt minimum. That overhead is why a wallet needs 329,600 lamports and a 165-byte token account is billed on 293 bytes at the current rate.",
    "title": "Solana Rent: 128 Bytes of Account Overhead | AutoCat",
    "desc": "The runtime charges rent on each account's data length plus a fixed 128 bytes of account header, so even an account with zero data has a rent-exempt minimum.",
    "keywords": "solana rent charged on 128, solana · rent & ata, why is rent charged for 128 extra bytes on every account",
    "lede": "An account is more than its data, and the per-account index and metadata cost is included in the rent formula as a constant 128 bytes.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The runtime charges rent on each account's data length plus a fixed 128 bytes of account header, so even an account with zero data has a rent-exempt minimum."
      },
      {
        "b": "Common trigger.",
        "t": "A calculation used only the data length and underfunded the account."
      },
      {
        "b": "What fixes it.",
        "t": "Let getMinimumBalanceForRentExemption add the overhead rather than computing it yourself."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or program checks",
        "p": [
          "An account is more than its data, and the per-account index and metadata cost is included in the rent formula as a constant 128 bytes."
        ],
        "code": {
          "lines": [
            "rentBytes(account) = 128 + account.data.length",
            "wallet:        128 + 0   = 128  bytes",
            "token account: 128 + 165 = 293  bytes",
            "mint:          128 + 82  = 210  bytes",
            "// lamports = rentBytes x lamports per byte (2,575 in Dec 2026)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A calculation used only the data length and underfunded the account.",
          "The minimum for a zero-data account was assumed to be zero.",
          "A tool copied a rent table that did not include the overhead."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Let getMinimumBalanceForRentExemption add the overhead rather than computing it yourself.",
          "When estimating sizes, remember the extra 128 bytes per account.",
          "Recheck the per-byte rate after upgrades; the formula stays but the rate moved in 2026."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is rent charged for 128 extra bytes on every account?",
        "a": "The runtime charges rent on each account's data length plus a fixed 128 bytes of account header, so even an account with zero data has a rent-exempt minimum. That overhead is why a wallet needs 329,600 lamports and a 165-byte token account is billed on 293 bytes at the current rate."
      },
      {
        "q": "Is the overhead charged per account?",
        "a": "Yes, every account has the fixed 128-byte overhead added on top of its data size."
      },
      {
        "q": "Does the overhead change with data size?",
        "a": "No, the 128-byte overhead is constant for every account; only the data length changes with the account type."
      },
      {
        "q": "Can the overhead be avoided?",
        "a": "No, it is part of the rent formula for every account on Solana."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-account-rent.html",
        "t": "Token account rent",
        "d": "What a token account holds and how much SOL stays locked as rent."
      },
      {
        "h": "/qa/solana-token-account-delegate-check.html",
        "t": "How do I check who is the delegate on my SPL token account?",
        "d": "Each SPL token account has an optional delegate pubkey and a delegated_amount number. Query the account with getAccountInfo using…"
      },
      {
        "h": "/qa/solana-token-account-close-authority-risk.html",
        "t": "What is a token account's close authority and why does it matter?",
        "d": "A token account can have a close authority distinct from its owner; when set, that authority can close the account when the balance is…"
      }
    ]
  }
];
