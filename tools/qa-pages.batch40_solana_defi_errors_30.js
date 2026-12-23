#!/usr/bin/env node
/* =====================================================================
   Batch 40 (staged 2026-12-22): thirty crypto answers — Solana and DeFi
   error resolution: Phantom and Wallet Adapter errors, Ledger status words
   and WebHID, transaction scheduling, RPC gateway errors, Jupiter API
   errors, Orca, Raydium, Kamino, Drift, pump.fun, Jupiter Perps, Anchor
   3014/3015, stake withdraw, Helius, DexScreener, Birdeye, CoinGecko,
   MetaMask RPC limits, Hyperliquid and GMX V2 order rejections.

   Slugs use the prefixes solana-* and crypto-*, disjoint from the live
   2,100 answers, drafts/qa-staged-300, drafts/qa-staged-500 (including the
   pending batch28/29) and the /errors/ cluster.
   Schema matches tools/qa-pages.batch39_agent_depin.js.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "solana-phantom-provider-not-found-window-solana",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · dApp Errors",
    "question": "Why is window.solana undefined ('Phantom provider not found') in my dApp?",
    "shortQ": "window.solana is undefined when the Phantom extension is not installed in that browser, when the page runs in an iframe or mobile in-app browser without an injected provider, or when the script reads the object before the extension has injected it. Detect it defensively and offer install or mobile deep-link routes.",
    "title": "window.solana Undefined: Phantom Provider Not Found Fix | AutoCat",
    "desc": "window.solana is undefined when Phantom is not injected: missing extension, an unsupported iframe or in-app browser, or reading too early. Detect and handle all three.",
    "keywords": "window.solana undefined, phantom provider not found, solana wallet not detected",
    "lede": "Phantom injects its provider into the page as window.solana, and newer builds also expose window.phantom.solana. If the object is missing, nothing was injected into that tab, so the fix is detection rather than a retry loop.",
    "short": [
      {
        "b": "Check the right object.",
        "t": "Phantom exposes window.phantom?.solana and also window.solana with isPhantom set to true, so check both instead of assuming window.solana exists."
      },
      {
        "b": "The extension only injects in a normal tab.",
        "t": "An iframe, a mobile in-app browser or a page opened from a file URL may not receive the injected provider at all."
      },
      {
        "b": "Offer a way out.",
        "t": "When no provider is present, show an install link on desktop or a deep link that opens the page in Phantom's in-app browser on mobile."
      }
    ],
    "blocks": [
      {
        "h": "What provider not found looks like",
        "p": [
          "A dApp that calls window.solana.connect() without checking throws a TypeError such as Cannot read properties of undefined (reading 'connect'). The same error appears when the check runs before the extension's content script has injected the provider."
        ],
        "table": {
          "head": [
            "Symptom",
            "What to inspect"
          ],
          "rows": [
            [
              "Cannot read properties of undefined (reading 'connect')",
              "window.solana is not present in this tab"
            ],
            [
              "Phantom not found",
              "Extension missing, disabled, or the page is in an iframe"
            ],
            [
              "Works on desktop but not mobile",
              "Mobile browsers have no extensions; use Phantom's in-app browser or WalletConnect"
            ],
            [
              "window.phantom exists, window.solana does not",
              "Newer injection path; read window.phantom.solana"
            ]
          ]
        }
      },
      {
        "h": "Why injection can be missing",
        "p": [
          "Phantom cannot inject into every browsing context. The most common causes are simple and belong to the browser or the page, not to your contract."
        ],
        "ul": [
          "The extension is not installed, or is installed in a different browser profile.",
          "The page is inside an iframe that the extension does not inject into.",
          "The user opened the site in a mobile browser tab; extensions do not run there.",
          "Incognito or another profile where the extension is not allowed.",
          "Your code reads the provider during module evaluation before the window load event."
        ]
      },
      {
        "h": "Safe detection code",
        "code": {
          "lines": [
            "const provider = (window as any).phantom?.solana ?? (window as any).solana;",
            "const isPhantom = !!provider?.isPhantom;",
            "if (!isPhantom) {",
            "  showInstallOrMobileDeepLink();",
            "  return;",
            "}",
            "await provider.connect();"
          ]
        },
        "after": [
          "On mobile, a Connect button can open a universal deep link into Phantom's in-app browser (phantom.app/ul/browse/<encoded page URL>?ref=<origin>), where the provider is available."
        ]
      },
      {
        "h": "Do not retry the same call blindly",
        "p": [
          "A polling loop that calls connect() on an undefined object throws on every tick. Detect once, check again after the window load event if needed, and fall back to WalletConnect or another wallet adapter when you need mobile support."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is window.solana the same as window.phantom.solana?",
        "a": "Both point to Phantom's provider in current versions of the extension, but newer builds document window.phantom.solana as the stable path. Read window.phantom?.solana first and fall back to window.solana, and check isPhantom before calling connect()."
      },
      {
        "q": "Why does window.solana appear in the console but not in my framework code?",
        "a": "The extension injects the provider asynchronously after the document starts. Code that runs during module evaluation or before the window load event can run first; move the check into an effect or a click handler and it will usually find the object."
      },
      {
        "q": "Can Phantom work in a mobile Chrome or Safari tab?",
        "a": "No. Mobile browsers do not support extensions, so there is no injected window.solana. Use a deep link into Phantom's in-app browser, connect with WalletConnect, or use the Mobile Wallet Adapter."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-provider-not-found-window-ethereum.html",
        "t": "Why is window.ethereum undefined when my dApp loads?",
        "d": "No injected wallet provider is present in that browser context: the extension is not installed, is disabled, or the page is open in a…"
      },
      {
        "h": "/qa/solana-wallet-adapter-react-connect-phantom.html",
        "t": "How do I add a Phantom connect button to a React dApp with Solana wallet adapter?",
        "d": "Install @solana/wallet-adapter-react and its UI package, wrap the app in ConnectionProvider and WalletProvider with PhantomWalletAdapter…"
      },
      {
        "h": "/qa/solana-phantom-mobile-inapp-browser-connect.html",
        "t": "Why won't a dApp connect to my Phantom mobile wallet in the in-app browser?",
        "d": "A dApp opened in Safari or Chrome cannot see Phantom until it is opened inside Phantom's own in-app browser or handed over by a deep link,…"
      }
    ]
  },
  {
    "slug": "solana-wallet-adapter-null-publickey-account-switch",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Wallet Adapter",
    "question": "Why does my Solana dApp throw 'Cannot read properties of null (reading toBase58)' after an account switch?",
    "shortQ": "When the user switches or disconnects a wallet, Solana Wallet Adapter sets publicKey to null and emits accountChanged. A component that still calls publicKey.toBase58() or passes the stale key to a transaction throws. Read publicKey from hook state on each render and reset balances and forms when it becomes null or changes.",
    "title": "publicKey Null After Account Switch: Solana Adapter Fix | AutoCat",
    "desc": "Switching or disconnecting a Solana wallet sets publicKey to null. A component holding the old key throws on toBase58(). Reset state on accountChanged and re-read the hook.",
    "keywords": "publicKey null solana, account changed phantom, toBase58 null error",
    "lede": "A Solana wallet connection is not permanent: Phantom can switch accounts or disconnect at any moment. Code that assumes one stable public key breaks at exactly that moment.",
    "short": [
      {
        "b": "publicKey becomes null on disconnect.",
        "t": "Wallet Adapter sets publicKey to null and connected to false when the wallet disconnects or has no selected account."
      },
      {
        "b": "Account changes give a new key.",
        "t": "Switching accounts in Phantom emits accountChanged with the new public key, and anything cached for the previous address is now wrong."
      },
      {
        "b": "Derive the UI from current state.",
        "t": "Read publicKey on each render, guard calls with an if, and clear balances, token lists and open forms when the key is null or different."
      }
    ],
    "blocks": [
      {
        "h": "Where the crash comes from",
        "p": [
          "Wallet Adapter keeps connection state in React context and re-renders your components when the wallet events arrive. The error appears when a component holds an old copy of the key, or renders while the key is null."
        ],
        "table": {
          "head": [
            "What happens",
            "Adapter state",
            "What breaks"
          ],
          "rows": [
            [
              "Disconnect in Phantom",
              "publicKey null, connected false",
              "publicKey.toBase58() throws"
            ],
            [
              "Switch account",
              "new PublicKey emitted via accountChanged",
              "cached address and token accounts no longer match"
            ],
            [
              "Lock the wallet or switch profile",
              "wallet may disconnect",
              "pending callbacks fire with null"
            ],
            [
              "Refresh before reconnect finishes",
              "connected true briefly, publicKey still null",
              "first fetch uses a null key"
            ]
          ]
        }
      },
      {
        "h": "What the hook gives you",
        "p": [
          "useWallet() returns publicKey, connected, wallet and the connection methods. WalletProvider listens for the adapter's connect, disconnect and accountChanged events and updates the context. If you copy publicKey into a ref or a closure, that copy does not update."
        ],
        "code": {
          "lines": [
            "const { publicKey, connected } = useWallet();",
            "const address = publicKey?.toBase58() ?? null;",
            "useEffect(() => {",
            "  setBalance(null);",
            "  setTokens([]);",
            "  setAmount('');",
            "}, [address]);"
          ]
        }
      },
      {
        "h": "Fix it in three places",
        "ol": [
          "Guard every direct call: use publicKey?.toBase58() instead of publicKey.toBase58(), and skip fetching when publicKey is null.",
          "Reset dependent state in a useEffect keyed on the address so balances, token accounts and forms clear when the account switches.",
          "Disable send and sign buttons while connected is false or publicKey is null, and re-fetch token accounts after the new key arrives."
        ]
      },
      {
        "h": "If the error remains after a refresh",
        "p": [
          "Check that WalletProvider wraps every component that calls useWallet(). Reconnect the wallet explicitly if you restore sessions from storage, and wait for publicKey to be non-null before starting the first fetch. A connection modal that stores a wallet name but not an active session can leave connected true while no account is selected."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is publicKey null right after connecting?",
        "a": "Some adapters emit connect before the public key is populated, or the user approved the connection without selecting an account. Wait for publicKey to be non-null in an effect before starting any fetch, and check connected as well."
      },
      {
        "q": "How do I detect an account switch in a dApp?",
        "a": "Wallet Adapter re-renders your components with a new publicKey value when the wallet emits accountChanged. Compare the new address with the previous one in an effect, then clear cached token accounts and reload the data for the new address."
      },
      {
        "q": "Does switching accounts in Phantom disconnect the site?",
        "a": "Usually the site stays connected and receives the new account through accountChanged. If the user chooses a different wallet or disconnects, publicKey becomes null and connected becomes false, which is why guards on both values are needed."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-wallet-adapter-react-connect-phantom.html",
        "t": "How do I add a Phantom connect button to a React dApp with Solana wallet adapter?",
        "d": "Install @solana/wallet-adapter-react and its UI package, wrap the app in ConnectionProvider and WalletProvider with PhantomWalletAdapter…"
      },
      {
        "h": "/qa/solana-phantom-manage-multiple-wallets.html",
        "t": "How do I add, rename or switch between several wallets in Phantom?",
        "d": "Phantom keeps several independent wallets inside one app profile; each has its own address and seed phrase, and switching wallets only…"
      },
      {
        "h": "/qa/solana-verify-wallet-signature-backend.html",
        "t": "How do I verify a Solana wallet signature on my backend to sign a user in?",
        "d": "Send the user a random challenge message, have the wallet signMessage it, send back the public key, the message and the signature bytes,…"
      }
    ]
  },
  {
    "slug": "solana-wallet-adapter-sign-message-unsupported",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Wallet Adapter",
    "question": "What does 'Wallet does not support signMessage' mean in Solana Wallet Adapter?",
    "shortQ": "WalletSignMessageError: Wallet does not support signMessage is thrown when the connected adapter or wallet does not implement signMessage, usually because the adapter is a read-only or watch-only connection, a stub that only exposes a public key, or an older wallet build. Check the adapter's support and fall back to another wallet or a transaction-based challenge.",
    "title": "Wallet Does Not Support signMessage: Solana Adapter Fix | AutoCat",
    "desc": "WalletSignMessageError means the connected Solana wallet adapter does not implement signMessage. Check adapter support, the wallet build, and whether the account is watch-only.",
    "keywords": "wallet does not support signmessage, wallet sign message error, solana signMessage",
    "lede": "Sign-in with Solana and some dApps ask the wallet to sign a plain message rather than a transaction. Not every adapter or account type can do that, and Wallet Adapter reports the gap as WalletSignMessageError.",
    "short": [
      {
        "b": "The adapter lacks the method.",
        "t": "The connected adapter does not implement signMessage, so Wallet Adapter throws WalletSignMessageError instead of opening a prompt."
      },
      {
        "b": "Watch-only and some older paths lack it.",
        "t": "Read-only connections, watch-only accounts and some older wallet or hardware paths cannot produce a message signature."
      },
      {
        "b": "Choose a supported route.",
        "t": "Check the adapter's features before offering sign-in, or use Sign In With Solana, another wallet that supports signMessage, or a transaction-based challenge."
      }
    ],
    "blocks": [
      {
        "h": "What the error actually means",
        "p": [
          "Wallet Adapter defines a SignMessage method on adapters that support it. When the connected adapter does not expose signMessage, the call rejects with WalletSignMessageError and the message Wallet does not support signMessage before any wallet prompt appears."
        ],
        "table": {
          "head": [
            "Field",
            "Value"
          ],
          "rows": [
            [
              "Error class",
              "WalletSignMessageError"
            ],
            [
              "Message",
              "Wallet does not support signMessage"
            ],
            [
              "Thrown when",
              "adapter.signMessage is missing or the wallet reports it is unsupported"
            ],
            [
              "Effect",
              "No prompt, no signature, no fee"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "ul": [
          "The connection is a read-only stub that only tracks a public key.",
          "The wallet build is older than the adapter or does not implement message signing.",
          "The user connected a watch-only account, or a hardware-only path without message support.",
          "A WalletConnect session whose wallet capability list does not include message signing.",
          "Mobile in-app fallbacks or custom adapter wrappers that omit signMessage."
        ]
      },
      {
        "h": "How to handle it in code",
        "code": {
          "lines": [
            "const adapter = wallet?.adapter;",
            "if (!adapter?.signMessage) {",
            "  showUnsupportedMessage();",
            "  return;",
            "}",
            "const signature = await adapter.signMessage(new TextEncoder().encode(challenge));"
          ]
        },
        "after": [
          "signMessage is not signTransaction: a message signature never pays a fee and cannot move funds. A transaction-based nonce costs a network fee, so most sign-in flows prefer signMessage when the wallet supports it."
        ]
      },
      {
        "h": "For wallet and adapter developers",
        "p": [
          "Implement signMessage in the adapter and expose the Wallet Standard feature solana:signMessage. Return the signature as a Uint8Array over the exact message bytes and reject with a clear error when the user cancels; never return null silently. A method that throws an unsupported error should only be used when the wallet truly cannot sign messages."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which Solana wallets support signMessage?",
        "a": "Most full wallets including Phantom, Solflare and Backpack support signMessage for connected accounts. Watch-only accounts, some hardware-only paths and adapter stubs that only expose a public key do not, and they throw the error."
      },
      {
        "q": "Is signMessage safe to use for sign-in?",
        "a": "Signing a random challenge is safe when the message is human readable and never asks for a seed phrase or a transaction. Always verify the signature on the server against the public key and keep the challenge single use with a short expiry."
      },
      {
        "q": "What is the difference between signMessage and signIn?",
        "a": "signMessage returns a raw Ed25519 signature over bytes you choose. Sign In With Solana (signIn) is a structured payload that also carries the domain, address and statement, which gives the wallet a clear consent screen."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-verify-wallet-signature-backend.html",
        "t": "How do I verify a Solana wallet signature on my backend to sign a user in?",
        "d": "Send the user a random challenge message, have the wallet signMessage it, send back the public key, the message and the signature bytes,…"
      },
      {
        "h": "/qa/solana-sign-in-with-solana-siws-domain-mismatch.html",
        "t": "Why does 'Sign in with Solana' fail verification or show the wrong domain?",
        "d": "Sign in with Solana is a signed plain-text message whose domain, address, nonce and issue time must match what the site expects; a domain…"
      },
      {
        "h": "/qa/solana-wallet-adapter-react-connect-phantom.html",
        "t": "How do I add a Phantom connect button to a React dApp with Solana wallet adapter?",
        "d": "Install @solana/wallet-adapter-react and its UI package, wrap the app in ConnectionProvider and WalletProvider with PhantomWalletAdapter…"
      }
    ]
  },
  {
    "slug": "solana-ledger-status-0x6e00-0x6d00-error",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Ledger Errors",
    "question": "What do Ledger status words 0x6e00, 0x6d00 and 0x5515 mean on Solana?",
    "shortQ": "Ledger returns two-byte APDU status words: 0x6e00 means CLA not supported (the wrong app is open), 0x6d00 means INS not supported (the Solana app is too old for the command), 0x5515 means the device is locked, and 0x6985 means the request was rejected on the device. Unlock, open the Solana app, update it and try again.",
    "title": "Ledger 0x6e00, 0x6d00, 0x5515 Status Words Explained (Solana) | AutoCat",
    "desc": "Ledger status words decode to a clear cause: 0x6e00 wrong app, 0x6d00 old Solana app, 0x5515 locked device, 0x6985 rejected. Here is what to fix for each.",
    "keywords": "ledger 0x6e00, ledger 0x6d00, ledger 5515 status word solana",
    "lede": "Ledger apps answer every command with a two-byte status word written as hex. 0x9000 is success; anything else explains why the device refused the request before any funds moved.",
    "short": [
      {
        "b": "0x6e00 is the wrong app.",
        "t": "CLA not supported means the command was addressed to a different Ledger app, or the device is sitting on its dashboard."
      },
      {
        "b": "0x6d00 is an old or wrong app.",
        "t": "INS not supported means the open app does not know this command, most often an outdated Solana app or the wrong coin app."
      },
      {
        "b": "0x5515 and 0x6985 need the device.",
        "t": "0x5515 is a locked device and 0x6985 is a rejection on the device screen; unlock with the PIN or confirm the prompt on the Ledger itself."
      }
    ],
    "blocks": [
      {
        "h": "Common Ledger status words",
        "table": {
          "head": [
            "Status word",
            "Name",
            "Meaning",
            "Fix"
          ],
          "rows": [
            [
              "0x9000",
              "OK",
              "Command succeeded",
              "Nothing"
            ],
            [
              "0x5515",
              "Locked device",
              "PIN not entered",
              "Unlock the Ledger and retry"
            ],
            [
              "0x6985",
              "Conditions not satisfied",
              "Rejected on the device screen",
              "Confirm on device; check the transaction is readable"
            ],
            [
              "0x6e00",
              "CLA not supported",
              "Wrong app open or dashboard",
              "Open the Solana app"
            ],
            [
              "0x6d00",
              "INS not supported",
              "App too old for this command",
              "Update the Solana app in Ledger Live"
            ],
            [
              "0x6a80",
              "Incorrect data",
              "App could not parse the request",
              "Update both app and wallet"
            ],
            [
              "0x6511",
              "Unknown error",
              "Usually no app or wrong app",
              "Open the Solana app"
            ]
          ]
        }
      },
      {
        "h": "Why Solana swaps hit these codes",
        "p": [
          "A Solana transaction can involve several programs, and the wallet builds a long instruction payload. If the Solana app on the device is older than the wallet integration expects, the first command the device does not recognise returns 0x6d00. If the user left the dashboard open or switched apps, the same call returns 0x6e00 or 0x6511. A device that auto-locks mid-request returns 0x5515."
        ]
      },
      {
        "h": "Fix in order",
        "ol": [
          "Unlock the Ledger and leave it on the dashboard until the wallet asks for it.",
          "Open the Solana app on the device and keep it open.",
          "Close Ledger Live and any other tab or app that may hold the USB device.",
          "Update the Solana app and the device firmware in Ledger Live, then reconnect in Phantom or Solflare.",
          "Enable blind signing if the wallet asks; Ledger's Solana app needs it for transactions it cannot fully decode.",
          "If the code repeats, try a different USB cable or port and a Chromium browser that supports WebHID."
        ]
      },
      {
        "h": "Do not repeat the transaction blindly",
        "note": "These status words come from the device before a signature exists. No transaction was signed or broadcast when you see 0x6e00, 0x6d00 or 0x5515, so it is safe to retry after fixing the app. The network fee is only spent after a signed transaction reaches the cluster."
      }
    ],
    "faq": [
      {
        "q": "Is it safe to retry after a Ledger status error like 0x6e00?",
        "a": "Yes. A status word is returned before the device signs anything, so no transaction was created or sent. Fix the app or unlock the device and build a fresh transaction from the site you trust."
      },
      {
        "q": "Why does 0x6d00 appear only on swaps or DeFi sites?",
        "a": "Simple SOL transfers use the oldest commands the Solana app has always supported. Swaps and DeFi instructions need newer commands that an outdated Solana app does not implement, so the device returns 0x6d00 until the app is updated."
      },
      {
        "q": "What is 0x6a80 on Ledger?",
        "a": "0x6a80 means the app could not parse the data it received. Usually either the device app or the wallet software is behind the other; update both, then reopen the Solana app and reconnect."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-ledger-transport-error-device-not-found.html",
        "t": "How do I fix TransportError or “device not found” with Ledger on Solana?",
        "d": "Close Ledger Live, use Chrome, unlock the right app, and decode the status word"
      },
      {
        "h": "/qa/solana-ledger-6985-denied-by-user.html",
        "t": "Why does Ledger show 'Transaction rejected' or status 6985 when I approve a Solana swap?",
        "d": "Status word 0x6985 means conditions of use were not satisfied — the Ledger app returned a rejection, usually because the request was…"
      },
      {
        "h": "/qa/solana-ledger-solana-app-update-required.html",
        "t": "Why does Phantom or Solflare say the Ledger Solana app must be updated?",
        "d": "The Ledger device runs a separate Solana app whose version has to match what the wallet integration expects; an older app rejects the…"
      },
      {
        "h": "/qa/solana-ledger-blind-signing-required.html",
        "t": "Why does Ledger say blind signing is required for Solana?",
        "d": "Ledger's Solana app needs Allow blind sign to sign smart-contract transactions"
      }
    ]
  },
  {
    "slug": "solana-ledger-device-busy-claim-interface",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Ledger Errors",
    "question": "Why does my Ledger say 'device is busy' or 'Unable to claim interface' on Chrome?",
    "shortQ": "The browser can open only one connection to a USB HID device at a time. If Ledger Live, another browser tab, another wallet extension or a leftover process already holds the Ledger, WebHID returns 'Unable to claim interface' or a device-busy error. Close the competing app or tab, then unplug and reconnect the device.",
    "title": "Ledger 'Device Is Busy' or 'Unable to Claim Interface' Fix | AutoCat",
    "desc": "Ledger busy or unable to claim interface means another program or tab holds the USB HID connection. Close Ledger Live and other tabs, check WebHID permissions, and reconnect.",
    "keywords": "ledger unable to claim interface, ledger device busy, phantom ledger not detected",
    "lede": "A Ledger on USB is a single-owner device: the operating system allows one process to claim its HID interface. Two wallets fighting over it leave one of them with a busy error rather than a prompt.",
    "short": [
      {
        "b": "One owner at a time.",
        "t": "Ledger Live, another browser tab, another wallet extension or a background process that already claimed the device blocks the new connection."
      },
      {
        "b": "Close, unplug, reconnect.",
        "t": "Quit Ledger Live and other wallet tabs, unplug the Ledger, plug it into a direct USB port and try again in Chrome or Edge."
      },
      {
        "b": "Check the browser permission.",
        "t": "If the site lost its WebHID permission or you blocked the device earlier, reset the permission in Chrome's site settings and pick the Ledger again."
      }
    ],
    "blocks": [
      {
        "h": "Where the error comes from",
        "p": [
          "Phantom, Solflare and other browser wallets reach a Ledger through WebHID. When the page calls requestDevice or opens the device, Chrome tries to claim its HID interface. That call fails when another process already uses the interface, when a system driver or hub holds it, or when the tab was denied permission."
        ],
        "table": {
          "head": [
            "Symptom",
            "Usual cause",
            "Fix"
          ],
          "rows": [
            [
              "Unable to claim interface",
              "Ledger Live or another tab is open",
              "Quit them, unplug, reconnect"
            ],
            [
              "Device is busy",
              "Another process holds the device",
              "End it, wait, reconnect"
            ],
            [
              "No device selected",
              "Permission dismissed or blocked",
              "Reset the site permission and choose the Ledger"
            ],
            [
              "Ledger not detected at all",
              "Cable, port or browser",
              "Use a data cable and Chrome or Edge"
            ]
          ]
        }
      },
      {
        "h": "Step-by-step fix",
        "ol": [
          "Quit Ledger Live from its tray or menu, not just close its window.",
          "Close other tabs or windows that connected to the Ledger.",
          "Unplug and replug into a port directly on the computer, not a hub.",
          "Open the Solana app on the Ledger.",
          "In the wallet's connect button choose Ledger again and select the device in the Chrome dialog.",
          "If it was blocked, open Chrome site settings, find HID devices and reset the blocked entry, or use the icon in the address bar to reset permission."
        ]
      },
      {
        "h": "Other things that keep the device busy",
        "ul": [
          "Ledger Live's bridge or daemon left running after an update.",
          "Another browser or Chrome profile holding the device.",
          "A USB hub, dock or KVM switch that claims the interface.",
          "Firefox or Safari, which do not implement WebHID for browser wallets.",
          "A stuck Windows HID driver after the device was pulled out mid-request."
        ]
      },
      {
        "h": "Check that it opened",
        "p": [
          "Once the wallet shows the Ledger address and asks for a signature, the claim succeeded. If it fails after the address is shown, that is a signing flow error such as blind signing or app version, not a busy device."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to close Ledger Live to use Phantom with a Ledger?",
        "a": "In practice yes. Both Ledger Live and the browser wallet try to claim the same USB HID interface, and the second one gets a busy or Unable to claim interface error. Quit Ledger Live while a browser wallet is connected."
      },
      {
        "q": "Why does the Ledger connect on one computer but not another?",
        "a": "A different computer may have a different USB port or hub, a driver holding the device, or a browser without WebHID. Use Chrome or Edge, connect directly to a USB port, and open the Solana app before choosing the Ledger in the wallet."
      },
      {
        "q": "Does the busy error mean my Ledger is damaged?",
        "a": "No. The device is refusing a second connection because something already holds it. Quitting the competing app and reconnecting a direct USB cable resolves it; no key or wallet data is involved."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-ledger-transport-error-device-not-found.html",
        "t": "How do I fix TransportError or “device not found” with Ledger on Solana?",
        "d": "Close Ledger Live, use Chrome, unlock the right app, and decode the status word"
      },
      {
        "h": "/qa/solana-phantom-hardware-ledger-usb-hid.html",
        "t": "Why won't Phantom detect my Ledger over USB (HID) on Chrome or Firefox?",
        "d": "Phantom talks to a Ledger through the browser's WebHID API, so it needs a Chromium browser, the Solana app open on the device and exclusive…"
      },
      {
        "h": "/qa/solana-solflare-connect-ledger.html",
        "t": "How do I connect a Ledger to Solflare, and why does it show a different address?",
        "d": "Install the Solana app on the Ledger, plug it in, open Solflare and choose Access via Ledger (USB or Bluetooth depending on model), then…"
      }
    ]
  },
  {
    "slug": "solana-phantom-custom-rpc-failed-to-fetch",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Phantom",
    "question": "Why does Phantom say 'Failed to fetch' after I add a custom RPC endpoint?",
    "shortQ": "A custom RPC must be an HTTPS URL that answers Solana JSON-RPC requests and allows browser requests (CORS). A typo, an http address, a key-restricted provider URL or a rate-limited endpoint makes Phantom show 'Failed to fetch' or a zero balance. Revert to the default RPC to confirm, then fix the URL or provider.",
    "title": "Phantom Custom RPC 'Failed to Fetch' or Zero Balance Fix | AutoCat",
    "desc": "Phantom 'Failed to fetch' after adding a custom RPC comes from a bad URL, http instead of https, CORS or a rate-limited provider. Test the endpoint and revert to fix.",
    "keywords": "phantom custom rpc failed to fetch, phantom rpc not working, solana custom rpc phantom",
    "lede": "Changing the RPC endpoint changes the server Phantom asks for balances, token accounts and blockhashes. If that server refuses the browser's request, every screen that depends on it looks broken.",
    "short": [
      {
        "b": "Test the URL first.",
        "t": "Call getHealth on the RPC URL over HTTPS; if it does not answer a Solana JSON-RPC request, Phantom cannot use it either."
      },
      {
        "b": "Browser calls need CORS and HTTPS.",
        "t": "A local or private http endpoint, or a provider that blocks browser origins, fails with Failed to fetch even when curl works."
      },
      {
        "b": "Switch back to compare.",
        "t": "Set Phantom back to the default mainnet RPC; if balances return, the custom endpoint is the cause rather than your wallet or tokens."
      }
    ],
    "blocks": [
      {
        "h": "What to check on the endpoint",
        "table": {
          "head": [
            "Check",
            "Good",
            "Bad"
          ],
          "rows": [
            [
              "Scheme",
              "HTTPS URL",
              "Plain HTTP or an unencrypted WebSocket in a browser context"
            ],
            [
              "Path",
              "Provider's exact RPC URL, with its key",
              "Missing key, project page URL or typo"
            ],
            [
              "Network",
              "mainnet-beta",
              "Devnet or testnet URL while expecting real balances"
            ],
            [
              "CORS",
              "Returns Access-Control-Allow-Origin for your page",
              "Browser request blocked"
            ],
            [
              "Rate limit",
              "Answers within limits",
              "429 or 403 from the provider"
            ]
          ]
        }
      },
      {
        "h": "How to test a candidate endpoint",
        "code": {
          "lines": [
            "curl -s -X POST \"$RPC_URL\" -H 'Content-Type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getHealth\"}'",
            "{\"jsonrpc\":\"2.0\",\"result\":\"ok\",\"id\":1}"
          ]
        },
        "after": [
          "A healthy endpoint returns result ok. A 401 or 403 usually means a missing or wrong API key, a 429 means rate limited, and an HTML login page means the URL is not the RPC endpoint."
        ]
      },
      {
        "h": "Fix steps in Phantom",
        "ol": [
          "Open Phantom settings for the network and choose to add a custom RPC endpoint.",
          "Enter a name and the exact HTTPS URL from your RPC provider.",
          "Save and switch to the endpoint, then check whether the balance appears.",
          "If it still fails, switch back to the default mainnet RPC to confirm the wallet and tokens are fine.",
          "Use a paid or dedicated endpoint if the public endpoint is rate limiting browser traffic."
        ]
      },
      {
        "h": "When the problem is not the RPC",
        "p": [
          "If the default RPC also shows zero, check the selected account, whether the network was switched to devnet, and whether the token is hidden. A custom RPC only changes where Phantom reads data; it never changes your keys or funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "What URL should I use as a Phantom custom RPC?",
        "a": "Use the exact HTTPS endpoint your RPC provider shows for Solana mainnet-beta, including any API key it requires. Free public endpoints are heavily rate limited; a provider that offers a dedicated endpoint will be more reliable for a browser wallet."
      },
      {
        "q": "Why does the endpoint work in curl but fail in Phantom?",
        "a": "curl does not send a browser Origin header and is not subject to CORS. Phantom runs in the browser, so an endpoint that does not allow browser origins or uses plain http will fail with Failed to fetch even though curl returns a result."
      },
      {
        "q": "Can a custom RPC steal my funds?",
        "a": "An RPC endpoint returns data and forwards transactions, but it cannot sign for you. A malicious endpoint could show false balances or refuse to relay transactions, so use a provider you trust; the private key stays inside Phantom."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-phantom-add-custom-rpc.html",
        "t": "How do I add a custom RPC endpoint in Phantom, and should I?",
        "d": "Phantom accepts a custom RPC under Settings → Developer Settings → Change Network → Add Custom RPC; use it only with a provider you trust,…"
      },
      {
        "h": "/qa/solana-solflare-failed-to-fetch-rpc.html",
        "t": "Why does Solflare say 'Failed to fetch' or show zero balance?",
        "d": "Solflare reads balances and token lists over Solana RPC endpoints, so 'Failed to fetch' or a zero balance usually means the default RPC is…"
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      }
    ]
  },
  {
    "slug": "solana-phantom-showed-failed-but-transaction-succeeded",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Phantom",
    "question": "Why did Phantom say my transaction failed when it succeeded on Solana?",
    "shortQ": "The wallet's failed message usually reflects a simulation, timeout or RPC response, not the final chain state. A transaction can land after the wallet stops waiting, a retry can succeed while the first attempt reports an error, or the RPC Phantom reads can lag behind the cluster. Look up the signature on an explorer before retrying or paying again.",
    "title": "Phantom Says Transaction Failed but It Succeeded: What to Check | AutoCat",
    "desc": "Phantom can show failed while the transaction landed: timeout, RPC lag or a second successful attempt. Check the signature status on chain before resending a payment.",
    "keywords": "phantom transaction failed but succeeded, phantom says failed solana, transaction not found phantom",
    "lede": "A wallet is a client, and its message describes what the client saw. The signature on a Solana explorer is the record of what actually happened.",
    "short": [
      {
        "b": "Look up the signature.",
        "t": "Copy the transaction signature from Phantom's activity and open it on Solscan or another explorer; the status there is the one that matters."
      },
      {
        "b": "Failed may be an old attempt.",
        "t": "If you retried, the wallet may show the failed first attempt while the second transaction is the one that moved the funds."
      },
      {
        "b": "Check before paying again.",
        "t": "Only resend after the signature is confirmed missing and its blockhash has expired, or you may pay the same recipient twice."
      }
    ],
    "blocks": [
      {
        "h": "What each message can mean",
        "table": {
          "head": [
            "What Phantom shows",
            "Likely explanation",
            "What to do"
          ],
          "rows": [
            [
              "Transaction failed during send",
              "Preflight simulation or RPC error",
              "Read the error logs and check whether a signature was produced"
            ],
            [
              "Transaction not confirmed",
              "Wallet stopped waiting; the transaction may still land",
              "Look up the signature and wait for blockhash expiry"
            ],
            [
              "Failed in activity after you retried",
              "First attempt failed, second succeeded",
              "Compare signatures and timestamps"
            ],
            [
              "Blank or missing activity",
              "RPC lag or a different network selected",
              "Check the cluster and RPC setting"
            ]
          ]
        }
      },
      {
        "h": "How to check the real result",
        "ol": [
          "Open the wallet activity and copy the transaction signature.",
          "Paste it into Solscan or another Solana explorer and check the status.",
          "If it says Success, confirm the instruction amount and recipient.",
          "If it says Not found, refresh after a few seconds and query getSignatureStatuses.",
          "If the blockhash expired about 150 blocks later, the transaction can no longer land."
        ],
        "code": {
          "lines": [
            "const status = await connection.getSignatureStatuses([signature]);",
            "console.log(status.value[0]?.confirmationStatus, status.value[0]?.err);"
          ]
        }
      },
      {
        "h": "Why the wallet can disagree with the chain",
        "ul": [
          "The RPC node Phantom used was lagging behind the cluster.",
          "The transaction landed after the wallet's confirmation timeout.",
          "The wallet showed a simulation error while a different attempt executed.",
          "The wallet is on a different network or a custom RPC that is out of date."
        ]
      },
      {
        "h": "Before you send again",
        "warn": "Resending the identical signed transaction is safe because Solana processes a signature once. Signing a new transaction to the same recipient is not safe until you know the first can no longer land: wait until the block height passes the lastValidBlockHeight you signed with."
      }
    ],
    "faq": [
      {
        "q": "How long should I wait before resending a stuck Solana transaction?",
        "a": "A Solana blockhash stays valid for about 150 blocks, roughly one minute. If the signature is not on chain by then and the block height has passed the last valid block height, the transaction can no longer land, so you can safely build a new one."
      },
      {
        "q": "Is resending the same transaction safe?",
        "a": "Yes. The signature is unique, so the cluster rejects a duplicate as already processed and cannot execute it twice. Building a brand-new transaction to pay the same person is different, because both signatures are valid and both could land."
      },
      {
        "q": "Why does Solscan show Not found right after Phantom showed an error?",
        "a": "The RPC that Phantom used may not have propagated the transaction to the explorer yet, or the transaction never left the wallet. Refresh the explorer after a few seconds and confirm the cluster and signature; if it is still not found and the blockhash expired, it did not land."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-phantom-activity-pending-stuck.html",
        "t": "Why is my Phantom activity stuck on 'pending', and did my transaction go through?",
        "d": "A pending entry in Phantom means the wallet is still waiting for a confirmation or the signature has not landed before the blockhash…"
      },
      {
        "h": "/qa/solana-phantom-transaction-dropped-unconfirmed.html",
        "t": "Why did Phantom say my transaction may have been dropped, and did my money move?",
        "d": "A dropped transaction expired before landing — check the signature first"
      },
      {
        "h": "/qa/solana-solscan-transaction-not-found.html",
        "t": "Why doesn't my Solana transaction show on Solscan or Explorer yet?",
        "d": "Not Found means the signature is not on that cluster yet — or it expired"
      },
      {
        "h": "/qa/solana-gettransaction-null-status-confirmed.html",
        "t": "Why is my transaction confirmed but getTransaction returns null?",
        "d": "Why getTransaction returns null for a confirmed signature"
      }
    ]
  },
  {
    "slug": "solana-transaction-account-in-use-error",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Transaction Errors",
    "question": "What does 'Account in use' (AccountInUse) mean on Solana?",
    "shortQ": "AccountInUse is a scheduling error: another transaction in the same batch already holds a lock on an account your transaction needs to write, so the runtime refuses to run both in parallel. Nothing executed and no fee was charged. Retry after a moment, or stop your app from sending overlapping transactions that touch the same account.",
    "title": "Solana AccountInUse ('Account in use'): Cause and Fix | AutoCat",
    "desc": "AccountInUse on Solana means another transaction in the same batch is writing an account yours needs. Retry after a short wait and avoid overlapping writes to the same pool.",
    "keywords": "solana account in use, AccountInUse solana, account locked another transaction solana",
    "lede": "Solana runs transactions in parallel whenever their accounts do not conflict. When two transactions both declare a write to the same account in one batch, the scheduler cannot start the second one.",
    "short": [
      {
        "b": "It is a lock conflict, not a broken account.",
        "t": "The account is fine; another transaction in the same batch holds a write lock on it when yours is scheduled."
      },
      {
        "b": "Nothing ran and no fee was charged.",
        "t": "The transaction was rejected at scheduling before execution, so it did not change state and did not pay a network fee."
      },
      {
        "b": "Retry later, one at a time.",
        "t": "Wait a moment and resend, avoid sending several transactions that write the same account at once, and mark accounts read-only when your instruction does not modify them."
      }
    ],
    "blocks": [
      {
        "h": "Where AccountInUse sits in the pipeline",
        "p": [
          "A Solana transaction passes through sanitization, scheduling, loading and execution. AccountInUse is a scheduling error. The runtime tries to lock every account the message marks writable and share read locks on the rest. If an earlier transaction in the same batch already holds a conflicting lock, this transaction returns AccountInUse."
        ],
        "table": {
          "head": [
            "Stage",
            "What happens",
            "Error when it fails"
          ],
          "rows": [
            [
              "Sanitize",
              "Checks size, duplicates and account limit",
              "AccountLoadedTwice, TooManyAccountLocks"
            ],
            [
              "Scheduling",
              "Locks accounts for parallel execution",
              "AccountInUse"
            ],
            [
              "Loading",
              "Fetches account data",
              "AccountNotFound, AccountOwnedByWrongProgram"
            ],
            [
              "Execution",
              "Runs instructions",
              "InstructionError"
            ]
          ]
        }
      },
      {
        "h": "What causes conflicts",
        "ul": [
          "A popular pool or mint that many traders write to in the same slots.",
          "Your own app sending the same transaction twice or several batches in parallel.",
          "Two wallets or bots sharing one token account.",
          "A transaction that marks an account writable even though it only reads it.",
          "Several transactions touching the same fee payer or token account at once."
        ]
      },
      {
        "h": "How to reduce it",
        "ol": [
          "Retry with jitter after one to three seconds instead of an immediate loop.",
          "Queue transactions from your app that share accounts and send them one after another.",
          "Split shared state per user where the program allows it.",
          "Mark accounts read-only when the instruction does not change them.",
          "Raise the priority fee slightly only if contention is coming from other users."
        ]
      },
      {
        "h": "When it is not AccountInUse",
        "warn": "Do not confuse it with Account already in use or account already initialized, which says an account was created before, such as an ATA created twice. AccountInUse says another transaction holds a lock right now and yours can be retried."
      }
    ],
    "faq": [
      {
        "q": "Was my fee charged if my transaction failed with AccountInUse?",
        "a": "No. AccountInUse is returned by the scheduler before the transaction runs, so there is no execution and no network fee charged. A priority fee is only paid when a transaction is included and processed."
      },
      {
        "q": "How long should I wait before retrying AccountInUse?",
        "a": "The lock is held only for the duration of the competing transaction, so a short delay of a second or two and a fresh blockhash usually succeeds. If it keeps happening, the conflict is your own app sending overlapping writes."
      },
      {
        "q": "Is AccountInUse the same as account already in use?",
        "a": "No. Account already in use or already initialized means the account was created before, for example a token account created twice. AccountInUse is a temporary scheduling lock on a writable account and no instruction has run."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-account-loaded-twice-duplicate-account-keys.html",
        "t": "Why does Solana reject my transaction with \"Account loaded twice\"?",
        "d": "AccountLoadedTwice: a pubkey appears twice in the message keys"
      },
      {
        "h": "/qa/solana-resend-transaction-duplicate-risk.html",
        "t": "Is it safe to resend the same Solana transaction when it seems stuck?",
        "d": "Resending the exact same signed transaction is safe because a signature can only land once, but building and signing a brand-new payment to…"
      },
      {
        "h": "/qa/solana-priority-fee-too-low.html",
        "t": "Why is my Solana transaction not landing even with a priority fee?",
        "d": "A priority fee is a bid, not a guarantee, and it is priced per compute unit"
      }
    ]
  },
  {
    "slug": "solana-rpc-502-bad-gateway",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · RPC Errors",
    "question": "Why is my Solana RPC returning 502 Bad Gateway or 503 Service Unavailable?",
    "shortQ": "A 502 or 503 comes from the provider's edge or load balancer, not from your transaction: the node behind it failed, restarted or is temporarily out of capacity. Your request did not reach the cluster. Retry with backoff, switch endpoints or RPC providers, and check the signature before resending anything important.",
    "title": "Solana RPC 502 Bad Gateway or 503 Service Unavailable Fix | AutoCat",
    "desc": "A 502 or 503 from a Solana RPC is a provider-side outage or overload, not a transaction error. Back off, fail over to another endpoint, and verify signatures before retrying.",
    "keywords": "solana rpc 502 bad gateway, solana rpc 503 service unavailable, solana rpc down",
    "lede": "HTTP status codes in the 5xx range describe the web server in front of the node. A gateway error means your JSON-RPC call never produced an answer, so nothing about the transaction is known from it.",
    "short": [
      {
        "b": "It is the provider, not your wallet.",
        "t": "502 Bad Gateway and 503 Service Unavailable mean the RPC gateway could not reach a healthy node or had no capacity to serve."
      },
      {
        "b": "Back off instead of hammering.",
        "t": "Retry with exponential backoff and jitter, starting around one second and capping near thirty seconds, and fail over to a backup RPC."
      },
      {
        "b": "Verify before resending.",
        "t": "A sendTransaction call that returned 502 may still have reached a node, so check the signature with getSignatureStatuses before building a replacement."
      }
    ],
    "blocks": [
      {
        "h": "Which error to expect",
        "table": {
          "head": [
            "HTTP status",
            "Gateway meaning",
            "What it means for your call"
          ],
          "rows": [
            [
              "502 Bad Gateway",
              "Upstream node returned an invalid response or restarted",
              "Call likely did not complete; retry"
            ],
            [
              "503 Service Unavailable",
              "No healthy upstream or a capacity guard",
              "Retry later or switch endpoint"
            ],
            [
              "504 Gateway Timeout",
              "Gateway waited for the node and gave up",
              "Call may have reached the node; verify side effects"
            ],
            [
              "429 Too Many Requests",
              "Request rate exceeded a limit",
              "Slow down and honor Retry-After"
            ],
            [
              "403 Forbidden",
              "Key, origin or firewall rule",
              "Fix credentials or allowed origins"
            ]
          ]
        }
      },
      {
        "h": "Retry and failover code",
        "code": {
          "lines": [
            "const ENDPOINTS = [primary, backup];",
            "async function rpc(method, params, attempt = 0) {",
            "  try {",
            "    const res = await fetch(ENDPOINTS[attempt % ENDPOINTS.length], { ... });",
            "    if ([502, 503, 504].includes(res.status) && attempt < 4) throw new Error(String(res.status));",
            "    return res.json();",
            "  } catch (e) {",
            "    const wait = Math.min(30000, 1000 * 2 ** attempt) * (0.75 + Math.random() * 0.5);",
            "    await new Promise(r => setTimeout(r, wait));",
            "    return rpc(method, params, attempt + 1);",
            "  }",
            "}"
          ]
        },
        "after": [
          "Treat 400, 401, 402, 403 and 404 as permanent: retrying them will not help. Only 408, 429, 5xx and network errors are worth another attempt."
        ]
      },
      {
        "h": "Why providers return 502 or 503",
        "ul": [
          "A node is restarting or upgrading behind the load balancer.",
          "The load balancer has no healthy upstream.",
          "A load spike from a mint, launch or liquidation cascade saturates the endpoint.",
          "A single region outage or a firewall rule blocking your IP.",
          "Too many concurrent requests or a long-running request such as getProgramAccounts."
        ]
      },
      {
        "h": "Before you resend a transaction",
        "p": [
          "Check getSignatureStatuses for the signature you sent. If it is confirmed, do not send again. If it is not found and the blockhash has expired, build a new transaction with a fresh blockhash. For payments, wait for the block height to pass lastValidBlockHeight so the first transaction cannot land later."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does a 502 from a Solana RPC mean my transaction failed?",
        "a": "No. A 502 comes from the gateway in front of the node and says nothing about whether an earlier request was processed. Look up the signature or query getSignatureStatuses before resending; your transaction may have landed."
      },
      {
        "q": "How long do Solana RPC outages usually last?",
        "a": "A single node restart or a load-balancer failover is usually brief, seconds to a few minutes. A free public endpoint under heavy load can stay saturated longer, which is why production apps configure a backup RPC provider and retry with backoff."
      },
      {
        "q": "Should I switch RPC providers every time I see 503?",
        "a": "Temporarily failing over to a healthy backup is reasonable. If 502 or 503 repeats on one endpoint for minutes, use a dedicated or paid provider endpoint, or spread requests across providers instead of hammering the same URL."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "What does “Node is behind” or a stale slot from a Solana RPC mean?",
        "d": "The RPC endpoint you reached is lagging behind the cluster and its answers describe an older chain state"
      },
      {
        "h": "/qa/solana-phantom-add-custom-rpc.html",
        "t": "How do I add a custom RPC endpoint in Phantom, and should I?",
        "d": "Phantom accepts a custom RPC under Settings → Developer Settings → Change Network → Add Custom RPC; use it only with a provider you trust,…"
      },
      {
        "h": "/qa/solana-rpc-cors-403-browser-dapp.html",
        "t": "Why does my browser get a CORS error or 403 from a Solana RPC endpoint?",
        "d": "A browser dApp sends JSON-RPC POST requests cross-origin, so the RPC host must answer with Access-Control-Allow-Origin and handle the…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-quote-api-504-timeout",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Jupiter API",
    "question": "Why does the Jupiter quote API return 504 Gateway Timeout, and how do I retry?",
    "shortQ": "A 504 from Jupiter's quote API means the API gateway waited for the routing service and gave up under load or slow token indexing, so no quote was produced. Retry with exponential backoff and a fresh request, reduce concurrent requests, and check Jupiter's status; 504 is transient and distinct from 429 (rate limit) or 400 (bad parameters).",
    "title": "Jupiter Quote API 504 Gateway Timeout: Causes and Fixes | AutoCat",
    "desc": "Jupiter quote API 504 Gateway Timeout means the gateway did not get a quote in time. Retry with backoff, lower concurrency, refresh the request, and check status before assuming an outage.",
    "keywords": "jupiter quote api 504, jupiter gateway timeout, jupiter api timeout retry",
    "lede": "A quote request asks Jupiter to compare routes across many pools. Under congestion or while token indexes are updating, that work can take longer than the gateway will wait, and it answers with 504 instead of a quote.",
    "short": [
      {
        "b": "504 is a timeout, not a rate limit.",
        "t": "The gateway did not receive a route in time; unlike 429 there is no quota message, and the same request may succeed a second later."
      },
      {
        "b": "Retry with backoff and jitter.",
        "t": "Wait about one second, double the delay on each retry up to roughly thirty seconds, add random jitter, and stop after a few attempts."
      },
      {
        "b": "Send a fresh request.",
        "t": "Do not reuse an old quote: request the quote again, then build and sign the swap transaction immediately from the new response."
      }
    ],
    "blocks": [
      {
        "h": "Read the status before you retry",
        "table": {
          "head": [
            "Status",
            "Meaning",
            "Action"
          ],
          "rows": [
            [
              "400 Bad Request",
              "Bad mints, amount or parameters",
              "Fix the request, do not retry"
            ],
            [
              "401 Unauthorized",
              "Invalid x-api-key",
              "Check the key; keyless calls fall back to slower limits"
            ],
            [
              "403 Forbidden",
              "Key lacks endpoint access or firewall",
              "Check plan and permission"
            ],
            [
              "404 Not Found",
              "Wrong path or unknown token",
              "Check endpoint and mint"
            ],
            [
              "429 Too Many Requests",
              "Plan rate limit or firewall rule",
              "Honor x-ratelimit-reset and back off"
            ],
            [
              "5xx including 504",
              "Gateway or service timeout",
              "Retry with backoff and check the status page"
            ]
          ]
        }
      },
      {
        "h": "Retry loop example",
        "code": {
          "lines": [
            "async function quoteWithRetry(url, options, tries = 4) {",
            "  let delay = 1000;",
            "  for (let i = 0; i < tries; i++) {",
            "    const res = await fetch(url, options);",
            "    if (res.ok) return res.json();",
            "    if (res.status !== 504 && res.status < 500 && res.status !== 429) {",
            "      throw new Error(`Jupiter ${res.status}: ${await res.text()}`);",
            "    }",
            "    await new Promise(r => setTimeout(r, delay + Math.random() * 300));",
            "    delay = Math.min(delay * 2, 30000);",
            "  }",
            "  throw new Error('Jupiter quote did not answer after retries');",
            "}"
          ]
        }
      },
      {
        "h": "What reduces 504s",
        "ul": [
          "Lower concurrent quote requests; share one quote per token pair per refresh instead of one per user.",
          "Avoid requesting quotes for many tokens at once.",
          "Cache token lists and mints instead of calling the token endpoints each time.",
          "Call the quote endpoint just before building the swap, and keep the wallet ready to sign quickly.",
          "Check Jupiter's status page and developer channels during a wider outage."
        ]
      },
      {
        "h": "A 504 never moved your funds",
        "p": [
          "A quote is a read-only API call; no transaction exists until your wallet signs and submits one. A failed quote costs nothing, and a swap that never returned a quote cannot have executed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Jupiter 504 the same as 429 Too Many Requests?",
        "a": "No. 429 says you exceeded a rate limit and usually includes rate-limit headers or a plan-limit message. A 504 is a gateway timeout while producing the quote. Both are retryable with backoff, but a 504 does not mean your quota is used up."
      },
      {
        "q": "Why does the quote API time out only for new tokens?",
        "a": "New mints may have few pools or incomplete indexing, so Jupiter has to search harder or returns no route. If a token has just launched, try a smaller amount, check whether the pool exists on a DEX, and look for a route error rather than a timeout."
      },
      {
        "q": "Should I raise my slippage setting when Jupiter returns 504?",
        "a": "No. Slippage does not affect whether the quote API answers. Fixing a timeout requires a retry, a lower request rate or a smaller route; slippage only applies to the execution you build after you receive a quote."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-swap-quote-expired-retry.html",
        "t": "Why does Jupiter say my swap quote expired, and what should I do?",
        "d": "A Jupiter quote is a snapshot of routes and prices that goes stale within seconds, and the transaction built from it carries a recent…"
      },
      {
        "h": "/qa/solana-jupiter-api-429-rate-limit.html",
        "t": "Why is the Jupiter API returning 429 Too Many Requests?",
        "d": "Jupiter's quote, swap and price endpoints are rate-limited per IP and per API key, so a script that polls quotes in a loop or shares one IP…"
      },
      {
        "h": "/qa/solana-jupiter-quote-swap-api-integration.html",
        "t": "How do I call the Jupiter quote and swap API to build a swap in my own app?",
        "d": "GET /quote with inputMint, outputMint, amount (base units) and slippageBps, then POST /swap with the quoteResponse and the user's public…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-api-key-401-403-error",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Jupiter API",
    "question": "Why does the Jupiter API return 401 or 403 with an x-api-key header?",
    "shortQ": "A 401 from Jupiter means the x-api-key header you sent is invalid or unknown, while a request with no key is treated as keyless, not rejected. A 403 means the key exists but lacks permission for that endpoint, or a firewall rule blocked the request. Check the key value, its endpoint access and the message in the response body.",
    "title": "Jupiter API 401 or 403: x-api-key Errors and Fixes | AutoCat",
    "desc": "Jupiter returns 401 for an invalid x-api-key and 403 when a key lacks endpoint access or a firewall blocks it. Keyless requests still work with much lower rate limits.",
    "keywords": "jupiter api 401, jupiter api 403, jupiter x-api-key error",
    "lede": "Jupiter's Developer Platform serves all API access from one gateway at api.jup.ag. Whether a request is keyless or keyed changes what a 401 or 403 means.",
    "short": [
      {
        "b": "401 means a key was sent and rejected.",
        "t": "A missing x-api-key header falls back to keyless access; a 401 appears only when a key is present but invalid, unknown or not yet propagated."
      },
      {
        "b": "403 is permission or firewall.",
        "t": "The key is valid but its plan or permission does not cover that endpoint, or a team firewall rule blocked the request by IP, country or key."
      },
      {
        "b": "Read the message in the body.",
        "t": "Jupiter returns a message that names the cause, such as API key does not have access to this endpoint or Request blocked by firewall."
      }
    ],
    "blocks": [
      {
        "h": "Statuses and what they mean",
        "table": {
          "head": [
            "Body message",
            "Status",
            "Meaning",
            "Fix"
          ],
          "rows": [
            [
              "No x-api-key header",
              "200 keyless",
              "Shared keyless access",
              "Low rate; add a key for more"
            ],
            [
              "Invalid API key",
              "401",
              "Key wrong, revoked or not propagated",
              "Copy the exact key, wait about 15 seconds, retry"
            ],
            [
              "API key does not have access to this endpoint",
              "403",
              "Plan or key permission",
              "Use an allowed endpoint or upgrade"
            ],
            [
              "Request blocked by firewall",
              "403",
              "Team firewall deny",
              "Check IP or country rules"
            ],
            [
              "[API Gateway] Too many requests",
              "429",
              "Plan rate limit",
              "Back off to x-ratelimit-reset"
            ],
            [
              "Too many requests",
              "429",
              "Firewall rate limit",
              "Slow down requests"
            ]
          ]
        }
      },
      {
        "h": "Check your request",
        "code": {
          "lines": [
            "const res = await fetch(JUPITER_QUOTE_URL, {",
            "  headers: { 'x-api-key': process.env.JUPITER_API_KEY }",
            "});",
            "if (!res.ok) {",
            "  const text = await res.text();",
            "  console.error(res.status, res.headers.get('x-api-gateway-request-id'), text);",
            "}"
          ]
        },
        "after": [
          "Log the x-api-gateway-request-id response header with every failure; Jupiter support uses that id to find the exact request in its logs. Never print the full API key into logs."
        ]
      },
      {
        "h": "What to fix",
        "ol": [
          "Confirm the environment variable has no whitespace, quotes or newline.",
          "A newly created key can take about 15 seconds to propagate; retry after a short wait.",
          "Make sure the key's plan covers the endpoint you call.",
          "Move off any old lite-api host to the current api.jup.ag gateway.",
          "Check whether a team firewall rule blocks your server's IP or region.",
          "Rotate a key you suspect leaked and revoke the old one, because a leaked key uses your credits."
        ]
      },
      {
        "h": "Keyless still works",
        "p": [
          "Omitting x-api-key does not produce 401. The gateway treats the call as keyless at 0.5 requests per second and 30 requests per minute, which is enough for a single-user script but not a busy app. If you see 401, you sent a key header that the gateway does not recognise."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I get 401 on api.jup.ag with no key?",
        "a": "Older Jupiter versions required a key on api.jup.ag and answered 401 without one. On the current platform a request with no x-api-key header is treated as keyless at 0.5 requests per second. A 401 now means a key was sent and was invalid, unknown or not yet propagated."
      },
      {
        "q": "How long until a new Jupiter API key works?",
        "a": "Newly created keys can take about 15 seconds to propagate through the gateway. If the first request returns 401 right after creation, wait a few seconds and retry before concluding the key is wrong."
      },
      {
        "q": "Can a Jupiter API key be used in a browser dApp?",
        "a": "No. A key embedded in client-side JavaScript is visible to anyone and will use your credits. Keep Jupiter API keys on a server or proxy requests through your own backend."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-api-429-rate-limit.html",
        "t": "Why is the Jupiter API returning 429 Too Many Requests?",
        "d": "Jupiter's quote, swap and price endpoints are rate-limited per IP and per API key, so a script that polls quotes in a loop or shares one IP…"
      },
      {
        "h": "/qa/solana-jupiter-quote-swap-api-integration.html",
        "t": "How do I call the Jupiter quote and swap API to build a swap in my own app?",
        "d": "GET /quote with inputMint, outputMint, amount (base units) and slippageBps, then POST /swap with the quoteResponse and the user's public…"
      },
      {
        "h": "/qa/solana-jupiter-price-api-v3.html",
        "t": "How do I get the current USD price of a Solana token from Jupiter's Price API?",
        "d": "Call the Price API v3 endpoint with a comma-separated list of mint addresses in ids, and read usdPrice from the object keyed by each mint —…"
      }
    ]
  },
  {
    "slug": "solana-orca-whirlpool-zero-tradable-amount",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Orca",
    "question": "What does Orca error 6035 (0x1793) ZeroTradableAmount mean?",
    "shortQ": "ZeroTradableAmount (Orca Whirlpools error 6035, hex 0x1793) means the swap would trade zero liquidity: the amount is too small to survive fee rounding, or the Whirlpool has no active in-range liquidity in the price range the trade would cross. Increase the amount, check the pool's liquidity, or route to a different pool.",
    "title": "Orca Error 6035 (0x1793) ZeroTradableAmount: Why and Fix | AutoCat",
    "desc": "Orca Whirlpools error 6035 (0x1793) ZeroTradableAmount means the swap resolves to zero tradable liquidity: dust amount, no in-range positions, or an empty pool.",
    "keywords": "orca 0x1793, orca ZeroTradableAmount, orca swap error 6035",
    "lede": "Whirlpools keep liquidity in price ranges. A swap only touches positions whose range covers the current price; if nothing is there, the math returns zero and the Whirlpool program refuses the instruction.",
    "short": [
      {
        "b": "The code is Orca's own.",
        "t": "6035 is 0x1793 in hex, an Orca Whirlpool program error, not an Anchor error or a network failure."
      },
      {
        "b": "Dust amount or an empty range.",
        "t": "Tiny amounts round to zero after fees, and a pool with no in-range positions has nothing to trade against in the direction you are swapping."
      },
      {
        "b": "Change the amount or pool.",
        "t": "Try a larger amount, trade through an aggregator that can split across pools, or pick another Whirlpool with active liquidity."
      }
    ],
    "blocks": [
      {
        "h": "How to confirm it is this error",
        "p": [
          "The transaction log shows the Whirlpool program ID whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc failed with custom program error 0x1793. In Orca's error table that is ZeroTradableAmount, message There are no tradable amount to swap."
        ],
        "table": {
          "head": [
            "Field",
            "Value"
          ],
          "rows": [
            [
              "Program",
              "whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc (Whirlpool)"
            ],
            [
              "Error name",
              "ZeroTradableAmount"
            ],
            [
              "Decimal / hex",
              "6035 / 0x1793"
            ],
            [
              "Message",
              "There are no tradable amount to swap."
            ],
            [
              "State change",
              "None; the transaction reverted"
            ]
          ]
        }
      },
      {
        "h": "Why the tradable amount can be zero",
        "ul": [
          "The amount is too small and the output floors to zero after fee rounding.",
          "No in-range liquidity on the side you are selling into.",
          "All liquidity was withdrawn from the active range.",
          "The pool is fresh and no position has been opened yet.",
          "The price sits near an edge of the concentrated range so the swap would cross uninitialized ticks.",
          "The wrong pool was selected, such as a duplicate pool with no liquidity."
        ]
      },
      {
        "h": "Fix it",
        "ol": [
          "Raise the input amount above the dust threshold.",
          "Inspect the pool's liquidity and price range in the Orca interface or from its on-chain account, and confirm in-range liquidity exists.",
          "Use Jupiter or another aggregator to route through a better pool.",
          "If you are an LP, deposit into the active range rather than a range the price never visits.",
          "Try swapping the other direction to see whether one side of the pool is empty."
        ]
      },
      {
        "h": "What it does not mean",
        "p": [
          "ZeroTradableAmount says nothing about your wallet balance, token freeze or token program; those produce different errors. Because the transaction reverted, your tokens stay where they were and only the network fee for the failed transaction is spent."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Orca 0x1793 the same as a slippage error?",
        "a": "No. Slippage errors such as 0x1794 AmountOutBelowMinimum happen when the quote moves past your limit. ZeroTradableAmount happens before a price can fill at all: the pool has nothing tradable for that amount or price range."
      },
      {
        "q": "Why does a tiny swap fail on Orca when a bigger one works?",
        "a": "Whirlpool fees are charged in the token's smallest units and round against you. A dust-sized input can leave zero output after rounding, which the program rejects as ZeroTradableAmount. Increasing the amount so output rounds above zero usually clears it."
      },
      {
        "q": "Does ZeroTradableAmount cost me SOL?",
        "a": "The failed transaction still pays the network fee and any priority fee because the leader processed it. The swapped tokens never moved and your token balances are unchanged; the transaction is atomic and reverts on error."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-swap-slippage-failed.html",
        "t": "Why does my Orca swap fail with slippage exceeded, and how do I fix it?",
        "d": "Orca swaps revert when the Whirlpool price moves past your slippage tolerance before the transaction lands; refresh the quote, reduce size…"
      },
      {
        "h": "/qa/solana-orca-whirlpool-tick-array-error.html",
        "t": "Why does Orca Whirlpool return “TickArrayNotFound” or a tick-array error?",
        "d": "Whirlpool stores prices in fixed tick arrays of 88 ticks, and the array for each price level a swap crosses has to be initialized and…"
      },
      {
        "h": "/qa/solana-jupiter-route-not-found.html",
        "t": "Why does Jupiter say it cannot find a route for my token?",
        "d": "Jupiter returns no route when none of its indexed AMM pools can fill the order, or when the token is filtered out of its list — usually a…"
      }
    ]
  },
  {
    "slug": "solana-raydium-pool-not-found-error",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Raydium",
    "question": "Why does Raydium say 'Pool not found' or fail to load a pool?",
    "shortQ": "A pool-not-found error usually means the pool ID belongs to a different Raydium program (AMM v4, CPMM or CLMM), the mint pair is not listed on Raydium, the token is still on a bonding curve, or the app reads an index that has not caught up. Verify the pool address and its owning program on chain before assuming it was deleted.",
    "title": "Raydium Pool Not Found: Wrong Program, New Token or API Lag | AutoCat",
    "desc": "Raydium pool not found usually means the wrong pool ID or program (AMM v4, CPMM, CLMM), a token still on a launchpad curve, or indexing lag. Check the pool on chain.",
    "keywords": "raydium pool not found, raydium invalid pool, raydium pool does not exist",
    "lede": "Raydium is several programs, not one. A pool address is owned by exactly one of them, and a link or script that asks the wrong program for it will come back empty.",
    "short": [
      {
        "b": "Match the pool to its program.",
        "t": "AMM v4, CPMM and CLMM pools live under different program IDs, so a pool ID looked up against the wrong program returns nothing."
      },
      {
        "b": "New tokens may have no Raydium pool.",
        "t": "A token that has not graduated from a launchpad, or has only a PumpSwap or Orca pool, will not exist on Raydium."
      },
      {
        "b": "Check the mint pair on chain.",
        "t": "Read the pool account with getAccountInfo and check its owner and mints; a pool that exists answers with data even when the web app cannot find it."
      }
    ],
    "blocks": [
      {
        "h": "Raydium's pool programs",
        "table": {
          "head": [
            "Product",
            "Program type",
            "What it is for"
          ],
          "rows": [
            [
              "AMM v4",
              "Constant-product pool",
              "Older standard pairs"
            ],
            [
              "CPMM",
              "Constant-product with Token-2022 support",
              "Newer pairs"
            ],
            [
              "CLMM",
              "Concentrated liquidity",
              "Range positions"
            ],
            [
              "LaunchLab",
              "Bonding curve",
              "Tokens before graduation"
            ]
          ]
        },
        "after": [
          "Exact program IDs should be read from Raydium's documentation or the pool page rather than typed from memory. A pool's ID only resolves inside the program that owns it."
        ]
      },
      {
        "h": "Common reasons a pool is not found",
        "ul": [
          "Pool ID copied from a different DEX such as Orca, Meteora or PumpSwap.",
          "A cached pool page holding an old ID after a migration.",
          "The token is still on a LaunchLab or other bonding curve.",
          "The pool had zero liquidity or was closed and its account rent reclaimed.",
          "Raydium's front end or API index is delayed.",
          "The wrong cluster is selected, such as a devnet pool opened on mainnet.",
          "A fake token with the same ticker but a different mint has no pool."
        ]
      },
      {
        "h": "How to verify a pool",
        "code": {
          "lines": [
            "const info = await connection.getAccountInfo(new PublicKey(poolId));",
            "console.log(info?.owner.toBase58(), info?.data.length);"
          ]
        },
        "after": [
          "If getAccountInfo returns null, no account exists at that address. If it exists, its owner tells you which program owns it, and the pool account stores the two mint addresses to compare with the token you meant to trade."
        ]
      },
      {
        "h": "If you only want to trade the token",
        "p": [
          "Search the token mint on Jupiter or DexScreener to see every pool that lists it. Trading through an aggregator or the pool's owning DEX avoids manually picking the wrong Raydium product."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did a Raydium pool link suddenly stop working?",
        "a": "The pool was probably closed or the link points to an old pool ID. Copy the mint address into Raydium's search or DexScreener to find the current pools. If the token migrated from a launchpad, its new pool is under a different address."
      },
      {
        "q": "Can a token be on Raydium but have no pool?",
        "a": "A token mint can exist on Solana without any Raydium pool. Someone has to create and fund a pool for that mint. New launchpad tokens and tokens trading only on another DEX are the common cases."
      },
      {
        "q": "Does pool not found mean my funds are lost?",
        "a": "No. Pool not found is a read error or a wrong address, and no transaction ran. Your tokens are still in your wallet. Verify the pool by mint address before sending any swap."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-openbook-market-not-found.html",
        "t": "Why does Raydium reject my pool creation with 'Invalid market' or market not found?",
        "d": "Raydium AMM v4 pools still need a live OpenBook market ID whose base and quote mints match the new pool, so a copied or closed market ID, a…"
      },
      {
        "h": "/qa/solana-verify-raydium-pool-official.html",
        "t": "How do I verify that a Raydium pool is the official one and not a copycat?",
        "d": "Because anyone can create a Raydium CPMM pool for any pair, confirm the pool through Raydium's own API or swap page by mint pair, check it…"
      },
      {
        "h": "/qa/solana-identify-pool-pumpswap-raydium-orca.html",
        "t": "How do I tell whether a Solana pool belongs to PumpSwap, Raydium or Orca from its address?",
        "d": "The address text alone does not say it; open the pool account with getAccountInfo and read its owner program — pAMMBay... is PumpSwap,…"
      }
    ]
  },
  {
    "slug": "solana-kamino-lend-deposit-limit-exceeded",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Kamino",
    "question": "Why does a Kamino Lend deposit fail with 'Cannot deposit above deposit limit'?",
    "shortQ": "Kamino's lending program caps each reserve with a deposit limit (deposit_limit): when new total supply would exceed it, deposits return DepositLimitExceeded (LendingError 6090, hex 0x17ca). The cap is a risk setting, not a wallet problem. Deposit a smaller amount, wait for borrowers to draw down capacity, or choose another reserve.",
    "title": "Kamino DepositLimitExceeded 6090: Deposit Limit Reached Fix | AutoCat",
    "desc": "Kamino Lend returns DepositLimitExceeded (6090, 0x17ca) when a deposit would push the reserve above its deposit limit. Deposit less, wait for utilization, or use another reserve.",
    "keywords": "kamino deposit limit exceeded, kamino 6090, kamino cannot deposit above deposit limit",
    "lede": "Each Kamino reserve has a deposit limit configured by its risk managers. The limit counts total supplied liquidity, not just free cash, so a busy reserve can be full even while its borrow APY still looks high.",
    "short": [
      {
        "b": "The error is program code 6090.",
        "t": "LendingError::DepositLimitExceeded, hex 0x17ca, message Cannot deposit above deposit limit."
      },
      {
        "b": "It is a reserve cap, not a wallet fault.",
        "t": "The reserve's deposit_limit is reached by total supply after your deposit; nothing about your token account or SOL is wrong."
      },
      {
        "b": "Try a smaller amount or another reserve.",
        "t": "Deposit what fits under the cap, wait for borrowers to repay or withdrawals to change supply, or use a different market for that asset."
      }
    ],
    "blocks": [
      {
        "h": "How the check is made",
        "p": [
          "In the Kamino lending program, a deposit adds liquidity to a reserve and mints collateral (kToken) in return. Before accepting, the program computes the new total supply and compares it with reserve.config.deposit_limit. If the new total is larger, it fails the instruction with DepositLimitExceeded."
        ],
        "table": {
          "head": [
            "Term",
            "Meaning"
          ],
          "rows": [
            [
              "Reserve",
              "One market's pool for a single liquidity token (SOL, USDC, and so on)"
            ],
            [
              "deposit_limit",
              "Configured maximum total supply for that reserve"
            ],
            [
              "total_supply",
              "Supplied liquidity including borrowed amounts"
            ],
            [
              "Error code",
              "6090 / 0x17ca (LendingError)"
            ]
          ]
        }
      },
      {
        "h": "Why the cap exists",
        "ul": [
          "It limits the protocol's exposure to a single asset.",
          "It keeps risk policy within governance and risk-manager limits.",
          "Risk managers can raise it as the market grows.",
          "Different markets (Main, JLP, isolated vaults) have their own reserves and caps."
        ]
      },
      {
        "h": "What you can do",
        "ol": [
          "Deposit a smaller amount that keeps total supply under the cap.",
          "Check the reserve's total supply against its deposit limit before submitting.",
          "Try a different lending market that lists the same token.",
          "Wait for borrowers to repay or withdrawals to change supply; utilization alone does not free the cap.",
          "For a large position, contact Kamino or use a vault designed for larger deposits."
        ]
      },
      {
        "h": "Other Kamino errors it is not",
        "warn": "DepositLimitExceeded is not Withdraw exceeds available liquidity, which is about utilization, and not BorrowLimitExceeded, which caps borrowing. If the message says Cannot borrow above borrow limit, the cap is on the borrow side."
      }
    ],
    "faq": [
      {
        "q": "Can I deposit in several smaller transactions to get past the Kamino limit?",
        "a": "No. The limit is checked against the reserve's total supply after each deposit, so splitting a deposit does not add room. If the remaining room is smaller than your full amount, only the amount that fits can be deposited."
      },
      {
        "q": "Does DepositLimitExceeded mean Kamino is shut down?",
        "a": "No. It only means that reserve has reached its configured supply cap. Other reserves and markets can still be open, and the cap can be raised by governance or risk managers. Check the specific reserve you are using."
      },
      {
        "q": "Where do I see a Kamino reserve's deposit limit?",
        "a": "The reserve account stores config.deposit_limit and liquidity.total_supply on chain, and Kamino's app shows capacity in its market details. Compare the two to estimate how much room remains before deposits fail."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-kamino-lend-borrow-capacity-exceeded.html",
        "t": "Why can't I borrow on Kamino Lend even with enough collateral?",
        "d": "Kamino Lend (KLend) limits a borrow by the collateral's loan-to-value, the reserve's borrow cap and available liquidity, and the…"
      },
      {
        "h": "/qa/solana-kamino-lend-withdraw-liquidity-error.html",
        "t": "Why does Kamino Lend say 'Withdraw exceeds available liquidity' or fail to withdraw my deposit?",
        "d": "Kamino Lend lends your deposited SOL or USDC out to borrowers, so the reserve only holds the part that is not borrowed; a withdrawal larger…"
      },
      {
        "h": "/qa/solana-kamino-lend-apy-utilization-change.html",
        "t": "Why does my Kamino Lend supply APY change every hour?",
        "d": "Kamino Lend's supply APY is driven by borrowers' interest and the market's utilisation: when more of the liquidity is borrowed, the borrow…"
      }
    ]
  },
  {
    "slug": "solana-kamino-lend-reserve-stale-error",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Kamino",
    "question": "Why does Kamino say 'Reserve is stale and must be refreshed'?",
    "shortQ": "Kamino's lending program requires every reserve used by an instruction to be updated in the current slot. A transaction that uses a saved or delayed reserve state returns ReserveStale. The refresh instructions must lead the transaction in the same slot; rebuild with a fresh blockhash and let the app or SDK build refresh_reserve in the same transaction.",
    "title": "Kamino 'Reserve is stale' (ReserveStale) Error: Cause and Fix | AutoCat",
    "desc": "Kamino returns ReserveStale when a reserve has not been refreshed in the current slot. Rebuild the transaction with refresh_reserve instructions and a fresh blockhash.",
    "keywords": "kamino reserve is stale, kamino ReserveStale, kamino refresh reserve error",
    "lede": "Lending rates and prices move every slot. Kamino refuses to act on an old view of a reserve, so it demands a refresh in the same transaction as the deposit, borrow or withdraw.",
    "short": [
      {
        "b": "The reserve must be current for this slot.",
        "t": "Kamino checks last_update: the reserve needs to be refreshed in the current slot before a lending instruction can use it."
      },
      {
        "b": "Prebuilt or delayed transactions go stale.",
        "t": "A transaction built earlier, or held while you sign or while the network is busy, can arrive after the reserve is no longer current."
      },
      {
        "b": "Rebuild in the app or add refresh instructions.",
        "t": "Let Kamino's SDK add refresh_reserve and refresh_obligation ahead of the action, sign a fresh transaction, and submit it promptly."
      }
    ],
    "blocks": [
      {
        "h": "How the freshness check works",
        "p": [
          "Each Kamino reserve stores a LastUpdate with the slot, a stale flag and price status bits. A lending operation checks staleness for the current slot. If the slot differs or a required price bit is missing, the instruction returns LendingError::ReserveStale with the log Reserve is stale and must be refreshed in the current slot."
        ],
        "table": {
          "head": [
            "Piece",
            "In the reserve account"
          ],
          "rows": [
            [
              "last_update.slot",
              "Slot when the reserve was last refreshed"
            ],
            [
              "price_status bits",
              "Whether the oracle price was loaded and checked"
            ],
            [
              "Requirement",
              "Refresh in the same slot as the action"
            ],
            [
              "Related",
              "refresh_obligation for the user's obligation"
            ]
          ]
        }
      },
      {
        "h": "Why it appears",
        "ul": [
          "A prebuilt transaction was copied from a bot or signed later.",
          "Wallet signing or RPC congestion delayed the transaction by a slot or more.",
          "A bundle or transaction was held before landing.",
          "A custom script built the action without refresh instructions.",
          "The oracle price status is incomplete, such as a stale price or TWAP rule.",
          "The client worked from a cached reserve account."
        ]
      },
      {
        "h": "Fixes",
        "ol": [
          "Use the Kamino SDK or app so refresh_reserve, refresh_obligation and the action are built together in one transaction.",
          "Do not store a signed transaction for later reuse; re-quote just before signing.",
          "Add a priority fee so the transaction lands in the next slot.",
          "Make sure the oracle accounts passed to refresh are the ones the reserve expects.",
          "In a custom script, put refresh_reserve and refresh_obligation before the lending instruction, as Kamino does."
        ]
      },
      {
        "h": "Not the same as a stale oracle price",
        "p": [
          "ReserveStale says the reserve has not been updated in this slot. A Pyth stale price is about the oracle feed being too old or low-confidence, and it can also leave the refresh with an incomplete price status. Check the log line: one names the reserve, the other names the price feed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does retrying the same signed Kamino transaction fix ReserveStale?",
        "a": "No, and it may fail again for the same reason: a signed transaction cannot be rebuilt. The reserve must be refreshed in the slot where the action executes, so create a new transaction with refresh instructions and a fresh blockhash, then sign and send it promptly."
      },
      {
        "q": "Do I need to refresh the reserve myself as a Kamino user?",
        "a": "Normally no. Kamino's app and SDK add the needed refresh instructions automatically. ReserveStale appears when a custom script omits them, or when a prepared transaction lands after its slot; rebuilding from a fresh quote fixes it."
      },
      {
        "q": "Why does it happen more during busy times?",
        "a": "Network congestion delays a transaction past the slot where its reserve was current, and a later slot means the reserve is stale. A fresh build with an adequate priority fee lands sooner and reduces the chance of this error."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-kamino-lend-borrow-capacity-exceeded.html",
        "t": "Why can't I borrow on Kamino Lend even with enough collateral?",
        "d": "Kamino Lend (KLend) limits a borrow by the collateral's loan-to-value, the reserve's borrow cap and available liquidity, and the…"
      },
      {
        "h": "/qa/solana-pyth-oracle-price-stale-error.html",
        "t": "What does a stale price from a Pyth oracle mean on Solana?",
        "d": "Pyth flags a price as stale when its publish time is older than the staleness threshold or its confidence is too wide, so a program rejects…"
      },
      {
        "h": "/qa/solana-kamino-lend-withdraw-liquidity-error.html",
        "t": "Why does Kamino Lend say 'Withdraw exceeds available liquidity' or fail to withdraw my deposit?",
        "d": "Kamino Lend lends your deposited SOL or USDC out to borrowers, so the reserve only holds the part that is not borrowed; a withdrawal larger…"
      }
    ]
  },
  {
    "slug": "solana-drift-insufficient-collateral-order-error",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Drift",
    "question": "Why does a Drift order fail with InsufficientCollateral or 'not enough free collateral'?",
    "shortQ": "Drift requires free collateral to cover the initial margin of a new position plus open-order margin and fees. If Total Collateral minus its margin requirement is too low, the order fails with InsufficientCollateral or the UI reports not enough free collateral. Add USDC or SOL collateral, reduce size or leverage, or close another position to free margin.",
    "title": "Drift InsufficientCollateral: Not Enough Free Collateral Fix | AutoCat",
    "desc": "Drift orders fail with InsufficientCollateral when free collateral does not cover initial margin, open-order margin and fees. Reduce size or leverage, add collateral, or close positions.",
    "keywords": "drift insufficient collateral, drift not enough free collateral, drift order failed margin",
    "lede": "Drift is a cross-margined perpetual exchange. Every open order and position has a margin requirement, and a new order must leave free collateral at or above zero.",
    "short": [
      {
        "b": "Free collateral is collateral minus margin.",
        "t": "Drift computes Total Collateral from weighted spot assets and unrealized PnL, then subtracts the initial margin requirement; the remainder is what new orders can use."
      },
      {
        "b": "Open orders also reserve margin.",
        "t": "Resting orders hold an order margin, so many open orders can block a new order even when no position is open."
      },
      {
        "b": "Shrink, add, or free up.",
        "t": "Lower the position size or leverage, deposit more USDC or SOL, cancel open orders, or close a position to release margin."
      }
    ],
    "blocks": [
      {
        "h": "How Drift measures your buying power",
        "p": [
          "Free collateral is Total Collateral minus Initial Margin requirement. Total Collateral weights spot assets by their asset weight and includes unrealized PnL, so a volatile token counts for less than its market value."
        ],
        "table": {
          "head": [
            "Term",
            "Meaning"
          ],
          "rows": [
            [
              "Total Collateral",
              "Weighted spot assets plus unrealized PnL"
            ],
            [
              "Initial Margin Requirement",
              "Margin needed to open new risk with positions and orders"
            ],
            [
              "Maintenance Margin",
              "Lower threshold used for liquidation"
            ],
            [
              "Free Collateral",
              "Total Collateral minus Initial Margin; must stay at or above zero"
            ],
            [
              "Error code",
              "InsufficientCollateral"
            ]
          ]
        }
      },
      {
        "h": "Why the order fails",
        "ul": [
          "The order is too large for your collateral at the chosen leverage.",
          "Other positions or resting orders already use the margin.",
          "Spot collateral is a volatile token with a low asset weight.",
          "Unrealized PnL is negative or an oracle price is stale.",
          "An isolated position has its own margin pool.",
          "Fees and borrow costs are added to the margin requirement."
        ]
      },
      {
        "h": "Fix it",
        "ol": [
          "Check free collateral and margin requirement in the Drift account view before ordering.",
          "Lower size or leverage to fit.",
          "Deposit more USDC or SOL into Drift; wallet balance alone is not collateral.",
          "Cancel resting orders that hold margin.",
          "Close or reduce another position.",
          "For isolated positions, move collateral to that subaccount and refresh an unhealthy oracle."
        ]
      },
      {
        "h": "Not the same as liquidation",
        "p": [
          "InsufficientCollateral rejects a new order when it would push free collateral below zero. Liquidation happens later when an existing position falls under the maintenance margin. A rejected order does not change your position."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Drift say I have no free collateral when my account shows USDC?",
        "a": "USDC in your wallet is not collateral until it is deposited into Drift. If the USDC is already deposited, it may be backing open positions, resting orders or an isolated position. Check the free collateral figure and margin requirement in the account view."
      },
      {
        "q": "Does lowering leverage help an InsufficientCollateral error?",
        "a": "No, lower leverage raises the margin requirement for the same size. A higher leverage needs less margin, though it moves liquidation closer. The safest fixes are a smaller order, cancelling open orders, or adding collateral."
      },
      {
        "q": "Is InsufficientCollateral a network error?",
        "a": "No. The Drift program returned a business-rule error and the transaction reverted. Your position is unchanged apart from the network fee for the failed transaction. Check free collateral and the oracle price, then retry with a smaller order."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-drift-perp-margin-liquidation.html",
        "t": "Why was my Drift perp position liquidated, and how does Drift calculate margin?",
        "d": "Drift values every position and collateral at its oracle mark price; liquidation starts when free collateral falls below zero, not when the…"
      },
      {
        "h": "/qa/solana-drift-subaccount-transfer-collateral.html",
        "t": "How do I create a Drift subaccount and move collateral between mine?",
        "d": "Drift keeps each trading account — called a subaccount — separate, holding its own collateral and positions; in the Drift app create a new…"
      },
      {
        "h": "/qa/solana-drift-funding-rate-payments.html",
        "t": "How do Drift's funding rate payments work, and who pays whom?",
        "d": "On Drift, when the perpetual price trades above the spot index, longs pay shorts a funding payment (and shorts pay longs when it trades…"
      }
    ]
  },
  {
    "slug": "solana-pumpfun-slippage-error-6002-6003",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · pump.fun",
    "question": "Why does pump.fun fail with custom program error 6002 or 6003?",
    "shortQ": "On pump.fun's bonding curve, 6002 TooMuchSolRequired means a buy would cost more SOL than your maximum allowed, and 6003 TooLittleSolReceived means a sell would return less SOL than your minimum. The curve price moved past your slippage limit between quote and execution. Refresh the quote, retry, or widen slippage modestly; nothing traded and only the network fee was spent.",
    "title": "pump.fun Error 6002 / 6003: Slippage Exceeded Fix | AutoCat",
    "desc": "pump.fun error 6002 TooMuchSolRequired and 6003 TooLittleSolReceived mean the bonding curve moved past your slippage limit. Re-quote, retry, or widen slippage modestly.",
    "keywords": "pumpfun error 6002, pumpfun 6003, pumpfun slippage exceeded",
    "lede": "Every pump.fun trade carries a hard limit: a maximum SOL cost for a buy and a minimum SOL return for a sell. When the bonding curve moves past it, the program refuses the trade instead of filling at a worse price.",
    "short": [
      {
        "b": "6002 is a buy limit.",
        "t": "TooMuchSolRequired means the buy would cost more SOL than max_sol_cost allowed; the curve rose before your transaction ran."
      },
      {
        "b": "6003 is a sell limit.",
        "t": "TooLittleSolReceived means the sell would return less SOL than min_sol_output allowed; the curve fell before your transaction ran."
      },
      {
        "b": "Retry or widen a little.",
        "t": "Get a fresh quote and retry first; if the coin stays busy, widen slippage a step and add a priority fee so the transaction lands sooner."
      }
    ],
    "blocks": [
      {
        "h": "Bonding curve error codes",
        "table": {
          "head": [
            "Code",
            "Name",
            "When it fires"
          ],
          "rows": [
            [
              "6002 / 0x1772",
              "TooMuchSolRequired",
              "Buy: cost above max_sol_cost"
            ],
            [
              "6003 / 0x1773",
              "TooLittleSolReceived",
              "Sell: return below min_sol_output"
            ],
            [
              "6005 / 0x1775",
              "BondingCurveComplete",
              "Curve finished; the token now trades on PumpSwap"
            ],
            [
              "6042 / 0x179a",
              "BuySlippageBelowMinTokensOut",
              "Buy: output below the minimum set"
            ]
          ]
        },
        "after": [
          "The numbers are custom errors of pump.fun's bonding curve program, not wallet errors. Check which program failed in the transaction logs."
        ]
      },
      {
        "h": "Why the curve moves so fast",
        "p": [
          "A bonding curve prices every trade as a function of how much supply has been sold. Every buy raises the next price and every sell lowers it; there is no order book absorbing trades at a fixed level. In a busy minute several trades can land in the same slots, so a quote fetched a moment ago is already behind. A large order moves the price against itself too."
        ]
      },
      {
        "h": "Fix it",
        "ol": [
          "Refresh the quote and submit immediately; do not sit on a stale quote.",
          "Retry once before changing settings.",
          "If 6002 or 6003 repeats on a busy coin, raise slippage by a step; wider slippage allows worse fills and gives sandwich bots room.",
          "Raise the priority fee so the transaction lands sooner.",
          "Split a large trade into smaller pieces.",
          "For a multi-wallet sell, quote each wallet in the order the transactions will land, not all at once.",
          "If the error is 6005, go to PumpSwap or Raydium where the token now trades."
        ]
      },
      {
        "h": "What a failed trade costs",
        "p": [
          "When the program rejects a trade on slippage, no tokens change hands and no SOL is paid to the curve. The failed transaction still pays the network fee and any priority fee because validators ran it. Retrying is fine as long as you fetch a new quote."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does pump.fun error 6002 mean?",
        "a": "6002 is TooMuchSolRequired: a buy would have cost more SOL than the maximum the transaction allowed. Other buys moved the bonding curve up before your transaction ran, so the trade reverted rather than paying more than your slippage setting permitted."
      },
      {
        "q": "Should I set 20% or higher slippage on pump.fun?",
        "a": "Higher slippage makes trades land more often in fast moves, but it also lets your buy fill at a much worse price and gives sandwich bots room to profit. Raise slippage only a step at a time, and prefer landing faster with a priority fee or splitting the order."
      },
      {
        "q": "What is the difference between pump.fun 6002 and 6005?",
        "a": "6002 is a slippage failure on a buy while the coin is still on the bonding curve. 6005 BondingCurveComplete means the curve has finished and the token now trades on PumpSwap or another AMM; retrying buys on the curve will keep failing."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-buy-sell-fee-percent.html",
        "t": "What fee does pump.fun take on every buy and sell, and who gets it?",
        "d": "pump.fun charges about 1% of each trade on the bonding curve, split between the protocol and the coin creator, and a similar trading fee on…"
      },
      {
        "h": "/qa/solana-pumpfun-sell-back-bonding-curve.html",
        "t": "Can I always sell a pump.fun token back to the bonding curve, and at what price?",
        "d": "While the curve is not complete you can sell back to it at any time, receiving SOL from the curve's real reserve at the reserve ratio minus…"
      },
      {
        "h": "/qa/solana-pumpfun-bonding-curve-price-formula.html",
        "t": "How does a pump.fun bonding curve calculate a token's price from its virtual reserves?",
        "d": "A pump.fun bonding curve prices a token with the constant-product rule: price = virtual SOL reserves ÷ virtual token reserves, starting…"
      },
      {
        "h": "/qa/solana-pumpswap-migration-after-pumpfun.html",
        "t": "What is PumpSwap, and what happens to a pump.fun coin after it graduates?",
        "d": "When a pump.fun bonding curve fills (about 85 SOL of real reserves), the remaining SOL and tokens are moved into a PumpSwap AMM pool…"
      }
    ]
  },
  {
    "slug": "solana-jupiter-perps-order-cancelled-slippage",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Jupiter Perps",
    "question": "Why was my Jupiter Perps order cancelled or not filled?",
    "shortQ": "On Jupiter Perps JLP markets, trades go through a keeper that fills your request at the oracle price. If the price moves beyond your slippage tolerance (default 1%, up to 5%) before the keeper executes, the request is cancelled and the input is refunded. Beta markets instead use a fixed 1% book limit and the unfilled part is cancelled. Retry with a fresh quote or a wider tolerance.",
    "title": "Jupiter Perps Order Cancelled or Not Filled: Slippage Fix | AutoCat",
    "desc": "Jupiter Perps cancels a request when the oracle price moves past your slippage tolerance before a keeper fills it. Refresh the quote, adjust the tolerance, or check the 1% Beta limit.",
    "keywords": "jupiter perps order cancelled, jupiter perps not filled, jupiter perps slippage",
    "lede": "Jupiter Perps does not trade in the same transaction you sign on its JLP markets. A request is recorded first and a keeper executes it a moment later, which leaves time for the price to move.",
    "short": [
      {
        "b": "A keeper fills the trade, not your transaction.",
        "t": "Your wallet transaction creates a request; a keeper matches it against the oracle price in a second transaction."
      },
      {
        "b": "Price moved past your slippage.",
        "t": "If execution would be worse than your slippage tolerance, 1% by default and custom below 5%, the request is cancelled rather than filled."
      },
      {
        "b": "Beta markets use a fixed 1% limit.",
        "t": "On Beta order-book markets your slippage setting does not apply; a market order fills within Max: 1% and any unfilled part is cancelled."
      }
    ],
    "blocks": [
      {
        "h": "Two execution models, two reasons for cancellation",
        "table": {
          "head": [
            "Market type",
            "How it executes",
            "Why it is cancelled or partially filled"
          ],
          "rows": [
            [
              "JLP markets (SOL, ETH, BTC)",
              "Request tx, then keeper tx",
              "Price moves beyond slippage tolerance; request expires"
            ],
            [
              "Beta markets",
              "Single signed tx to orderbook engine",
              "Unfilled part beyond fixed 1% limit is cancelled; full close is all or nothing"
            ],
            [
              "Limit, TP and SL",
              "Keeper when the trigger hits",
              "Price moves too fast and misses the slippage limit"
            ]
          ]
        },
        "after": [
          "A cancelled request refunds the input and the rent of the request account, minus the small network fees. The request and its fulfillment are visible on an explorer."
        ]
      },
      {
        "h": "How to read the state",
        "ul": [
          "Two signatures, your request and the keeper's fulfillment, mean the trade is live.",
          "One signature only means the request is pending or was cancelled.",
          "A cancelled or expired request means the input was refunded.",
          "A partial fill on Beta means the position is smaller than requested.",
          "Taking longer than expected means refresh and check positions before resubmitting.",
          "Deposit amount is above the maximum value is a collateral rule, not slippage."
        ]
      },
      {
        "h": "What to do",
        "ol": [
          "Wait for the pending request to resolve before resubmitting; a second request can double your position.",
          "Refresh the quote so the acceptable price reflects the current oracle.",
          "Adjust slippage tolerance: 1%, 2% or 3% presets, custom above 0% and below 5%.",
          "On Beta market orders, split into smaller clips if you need more of the order filled.",
          "Keep SOL in the wallet for fees and request rent.",
          "If a close was cancelled, the position is still open and can be liquidated; do not assume it closed."
        ]
      },
      {
        "h": "What a cancelled request means for your money",
        "warn": "When a request is cancelled, the collateral or position change never happens and the input returns to your account. The only cost is the network fee of the request transaction. A pending decrease does not protect an open position: until the keeper's execution transaction is confirmed, the position still exists and can be liquidated."
      }
    ],
    "faq": [
      {
        "q": "Does a cancelled Jupiter Perps order lose my collateral?",
        "a": "No. Cancellation means the keeper did not execute the trade, so the collateral or tokens are returned to your account and the request account's rent is refunded. You lose only the small network fee for the transaction you signed."
      },
      {
        "q": "Why does Jupiter Perps say my position closed but the position is still there?",
        "a": "A close is not complete until the keeper's fulfillment transaction confirms. If the request was cancelled by slippage, the position stayed open. Check the position and the request state in the app or on an explorer before assuming you are flat."
      },
      {
        "q": "What slippage should I use for Jupiter Perps?",
        "a": "The default is 1%, with presets of 1%, 2% and 3% and a custom value from above 0% to below 5%. Higher tolerance fills more often in volatile moments but accepts a worse price; lower tolerance protects price but cancels more trades."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-jupiter-perps-collateral-request-pending.html",
        "t": "Why is my Jupiter Perps deposit or withdrawal request still pending or cancelled?",
        "d": "Jupiter Perps does not change a position or move pool liquidity in the same transaction the user signs; it records a request account and a…"
      },
      {
        "h": "/qa/solana-jupiter-perps-open-position-fees.html",
        "t": "What fees does Jupiter Perps charge to open and close a leveraged position?",
        "d": "Jupiter Perps charges a trading fee on the position size when you open and again when you close (about 0.06% each way at the time of…"
      },
      {
        "h": "/qa/solana-jupiter-perps-liquidation-price.html",
        "t": "How does Jupiter Perps calculate liquidation price and keep my position safe?",
        "d": "Jupiter Perps liquidates a position when its collateral falls below the maintenance margin that the size, entry price and fees imply, which…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3014-accountnotassociatedtokenaccount",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Anchor Errors",
    "question": "What is Anchor error 3014 AccountNotAssociatedTokenAccount and how do I fix it?",
    "shortQ": "Anchor error 3014 (hex 0xbc6) means the account passed where the program expected an associated token account (ATA) is not one: wrong token account for that wallet and mint, an ATA created for another owner, or a regular token account used instead of the derived ATA. Derive the ATA from the owner and mint and pass that exact address.",
    "title": "Anchor 3014 AccountNotAssociatedTokenAccount: Fix | AutoCat",
    "desc": "Anchor error 3014 (0xbc6) means the given account is not the associated token account the program expects. Derive the ATA from owner and mint, and check the owner passed.",
    "keywords": "anchor 3014, AccountNotAssociatedTokenAccount, anchor error 0xbc6",
    "lede": "An associated token account is a token account at a deterministic address derived from the wallet and the mint. Anchor's constraints can require exactly that address, and any other token account fails.",
    "short": [
      {
        "b": "The address is derived, not chosen.",
        "t": "An ATA address is the program-derived address of the owner and the mint under the associated token program; a regular token account has a different address."
      },
      {
        "b": "Check the owner, not just the mint.",
        "t": "The ATA is bound to owner and mint, so passing an ATA belonging to a different wallet or a different mint fails the constraint."
      },
      {
        "b": "Derive and create it.",
        "t": "Derive the ATA with getAssociatedTokenAddress(mint, owner), create it if missing with createAssociatedTokenAccountIdempotent, then pass that address to the program."
      }
    ],
    "blocks": [
      {
        "h": "When Anchor raises 3014",
        "p": [
          "Anchor constraints such as associated_token::mint and associated_token::authority validate that the given account equals the ATA derived from those seeds. If the account is a different token account, or the owner or mint seeds resolve to a different address, Anchor returns ErrorCode::AccountNotAssociatedTokenAccount = 3014 (0xbc6)."
        ],
        "table": {
          "head": [
            "Field",
            "Value"
          ],
          "rows": [
            [
              "Error name",
              "AccountNotAssociatedTokenAccount"
            ],
            [
              "Number / hex",
              "3014 / 0xbc6"
            ],
            [
              "Message",
              "The given account is not the associated token account"
            ],
            [
              "Program",
              "Anchor-based program"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "ul": [
          "Passing a manually created token account instead of the ATA.",
          "The owner account passed to the program does not match the ATA's owner.",
          "The ATA was derived for a different mint.",
          "Using the token account of a vault or PDA instead of the user's ATA.",
          "Deriving with the wrong token program for a Token-2022 mint.",
          "Accounts passed in the wrong order in the IDL call."
        ]
      },
      {
        "h": "How to fix",
        "code": {
          "lines": [
            "const ata = getAssociatedTokenAddressSync(mint, owner, true);",
            "// Token-2022: add the token program id as the fourth argument",
            "// getAssociatedTokenAddressSync(mint, owner, true, TOKEN_2022_PROGRAM_ID)"
          ]
        },
        "ol": [
          "Read the account name in the AnchorError caused by account line in the logs.",
          "Derive the ATA with the same owner, mint and token program the program's constraint uses.",
          "Create it first if it does not exist.",
          "For a PDA owner, pass allowOwnerOffCurve = true to the derivation."
        ]
      },
      {
        "h": "Not the same as 3012",
        "p": [
          "3012 AccountNotInitialized says the account is missing or not initialized; 3014 says it exists but is not the expected ATA. A missing ATA on send may show 3012 first; creating it in the same transaction then reveals 3014 only if the wrong address was derived."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I derive a Solana ATA?",
        "a": "Use the associated token program: the address is the PDA of owner, token program id and mint under the associated token program id ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL. In JavaScript call getAssociatedTokenAddressSync(mint, owner) from @solana/spl-token."
      },
      {
        "q": "What is hex 0xbc6 in Solana logs?",
        "a": "0xbc6 is 3014 in decimal, Anchor's AccountNotAssociatedTokenAccount. Custom errors of Anchor start at 6000, so any code below 6000 in a log is an Anchor framework error and can be looked up in its error table."
      },
      {
        "q": "Why does the ATA check fail for a PDA?",
        "a": "A PDA is off the Ed25519 curve, so the default derivation refuses it. Pass allowOwnerOffCurve = true when deriving the ATA for a PDA owner, and pass the same owner in the instruction's accounts."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "Why does creating a token account fail with “account already in use”, and what does init_if_needed do?",
        "d": "An associated token account has one fixed address, so a second create collides with the first"
      },
      {
        "h": "/qa/solana-associated-token-account-derivation.html",
        "t": "How is an associated token account address derived, and why do two exist?",
        "d": "How an associated token account is derived"
      },
      {
        "h": "/qa/solana-swap-account-not-found-ata.html",
        "t": "What does 'Account not found' mean when a Solana swap fails?",
        "d": "Account not found on a swap usually means a token account the instruction expects does not exist yet — most often the associated token…"
      }
    ]
  },
  {
    "slug": "solana-anchor-error-3015-accountsysvarmismatch",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Anchor Errors",
    "question": "What is Anchor error 3015 AccountSysvarMismatch and how do I fix it?",
    "shortQ": "Anchor error 3015 (hex 0xbc7) means the account passed where the program expected a sysvar does not have the required sysvar address, for example Clock, Rent or SlotHashes. Pass the canonical sysvar public key from the Solana SDK instead of a random account or a copied ID.",
    "title": "Anchor 3015 AccountSysvarMismatch: Wrong Sysvar Account Fix | AutoCat",
    "desc": "Anchor error 3015 (0xbc7) means the given public key does not match the required sysvar. Pass the official sysvar address such as SYSVAR_CLOCK_PUBKEY from the SDK.",
    "keywords": "anchor 3015, AccountSysvarMismatch, anchor 0xbc7",
    "lede": "Anchor's Sysvar account type checks that the account's key equals the known sysvar address for that type. It is a guard against passing an ordinary account in a sysvar slot.",
    "short": [
      {
        "b": "It is a fixed address check.",
        "t": "Each sysvar lives at a well-known public key; Anchor compares the passed account key with that constant and rejects anything else."
      },
      {
        "b": "Most often a client-side mistake.",
        "t": "A script passes a dummy account, a random account, or the wrong sysvar such as Rent where Clock is required."
      },
      {
        "b": "Pass the SDK constant.",
        "t": "Use SYSVAR_CLOCK_PUBKEY, SYSVAR_RENT_PUBKEY, SYSVAR_SLOT_HASHES_PUBKEY and the matching constants in web3.js or the Anchor provider."
      }
    ],
    "blocks": [
      {
        "h": "Error details",
        "table": {
          "head": [
            "Field",
            "Value"
          ],
          "rows": [
            [
              "Error name",
              "AccountSysvarMismatch"
            ],
            [
              "Number / hex",
              "3015 / 0xbc7"
            ],
            [
              "Message",
              "The given public key does not match the required sysvar"
            ],
            [
              "Trigger",
              "Sysvar<'info, T> account type check"
            ],
            [
              "Log line",
              "AnchorError caused by account: <name>"
            ]
          ]
        }
      },
      {
        "h": "Correct sysvar keys",
        "table": {
          "head": [
            "Sysvar",
            "Constant",
            "Address"
          ],
          "rows": [
            [
              "Clock",
              "SYSVAR_CLOCK_PUBKEY",
              "SysvarC1ock11111111111111111111111111111111"
            ],
            [
              "Rent",
              "SYSVAR_RENT_PUBKEY",
              "SysvarRent111111111111111111111111111111111"
            ],
            [
              "SlotHashes",
              "SYSVAR_SLOT_HASHES_PUBKEY",
              "SysvarS1otHashes111111111111111111111111111"
            ],
            [
              "RecentBlockhashes",
              "SYSVAR_RECENT_BLOCKHASHES_PUBKEY",
              "SysvarRecentB1ockHashes11111111111111111111"
            ],
            [
              "Instructions",
              "SYSVAR_INSTRUCTIONS_PUBKEY",
              "Sysvar1nstructions1111111111111111111111111"
            ]
          ]
        },
        "after": [
          "Import the constants from @solana/web3.js instead of typing these strings."
        ]
      },
      {
        "h": "Why it happens",
        "ul": [
          "The client passed an ordinary account where the struct expects a Sysvar.",
          "The instruction was built by hand and copied an address from another cluster.",
          "Anchor's accounts() builder omitted the sysvar and another account shifted into its place.",
          "An old SDK constant was used.",
          "The program itself declared the wrong sysvar type in Rust."
        ]
      },
      {
        "h": "Fix",
        "ol": [
          "Check the AnchorError account name in the logs.",
          "Pass the SDK constant for that sysvar in the JavaScript or TypeScript call.",
          "If calling from another program through CPI, pass the same sysvar account through.",
          "In tests, pass anchor.web3.SYSVAR_CLOCK_PUBKEY and the other constants.",
          "If you are the program author, verify the struct uses the right Sysvar<T> type."
        ],
        "after": [
          "A sysvar account is read-only and shared; you never create one, and it never holds your funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Anchor check sysvar keys?",
        "a": "A program reads data like the current slot or the rent rate from a known sysvar account. Without the key check, an attacker could pass a fake account with made-up data. Anchor's Sysvar type enforces the canonical address."
      },
      {
        "q": "What is 0xbc7?",
        "a": "0xbc7 is 3015 in decimal, Anchor's AccountSysvarMismatch. You can confirm by converting the hex in the transaction log to decimal and matching it against Anchor's error table."
      },
      {
        "q": "Does this error mean my transaction failed due to network issues?",
        "a": "No. The program rejected the accounts list during deserialization, before running the instruction. Nothing executed and the only cost is the network fee for the failed transaction. Fix the account passed and rebuild."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-sysvar-clock-slot-timestamp.html",
        "t": "How do I read the slot and timestamp inside a Solana program?",
        "d": "Read the Clock sysvar: Clock::get()? in Rust returns slot, epoch, unix_timestamp, epoch_start_timestamp and leader_schedule_epoch. The…"
      },
      {
        "h": "/qa/solana-anchor-account-discriminator-mismatch.html",
        "t": "What is Anchor’s “account discriminator mismatch” (3002) and how do I fix it?",
        "d": "The account’s first eight bytes do not name the account type the program expected"
      },
      {
        "h": "/qa/solana-anchor-instruction-discriminator-8-bytes.html",
        "t": "How does an Anchor program know which instruction was called?",
        "d": "The eight bytes that name an Anchor instruction"
      }
    ]
  },
  {
    "slug": "solana-stake-withdraw-still-active-error",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Staking",
    "question": "Why does withdrawing from a Solana stake account fail with 'stake is still active'?",
    "shortQ": "A delegated stake account can only be withdrawn after it is deactivated and cooled down. If it is still active (deactivation_epoch = u64::MAX) or deactivating in the current epoch, Withdraw fails with InsufficientFunds for the staked lamports or an active-stake error. Deactivate first and wait until an epoch after the deactivation epoch ends.",
    "title": "Solana Stake Withdraw: 'Stake Still Active' Fix | AutoCat",
    "desc": "Solana withdraw fails while a stake account is active or still cooling down. Deactivate, wait for the epoch after deactivation_epoch, then withdraw the inactive lamports.",
    "keywords": "solana stake withdraw failed, stake still active solana, stake deactivating withdraw",
    "lede": "Stake lamports are locked while delegated and for the rest of the epoch after deactivation. Withdraw can only take lamports above the rent-exempt reserve that are not part of active or cooling stake.",
    "short": [
      {
        "b": "Deactivate first.",
        "t": "A delegated stake account stays active until you submit a Deactivate instruction with the stake authority."
      },
      {
        "b": "Wait past the deactivation epoch.",
        "t": "Deactivation takes effect at the epoch boundary; the stake is withdrawable only once the current epoch is greater than deactivation_epoch."
      },
      {
        "b": "Withdraw only what is inactive.",
        "t": "Rewards above the active stake and the rent-exempt reserve can be withdrawn earlier, but the principal unlocks only after cooldown."
      }
    ],
    "blocks": [
      {
        "h": "Stake account states and withdraw rules",
        "table": {
          "head": [
            "State",
            "Withdrawable now",
            "Notes"
          ],
          "rows": [
            [
              "Initialized (never delegated)",
              "All lamports above rent",
              "Withdraw authority signs"
            ],
            [
              "Active stake (deactivation_epoch = u64::MAX)",
              "Only rewards above active stake plus rent",
              "Call Deactivate first"
            ],
            [
              "Deactivating (deactivation_epoch == current epoch)",
              "Only inactive excess",
              "Still cooling down"
            ],
            [
              "Inactive (current epoch > deactivation_epoch)",
              "Full principal minus rent",
              "Can withdraw or re-delegate"
            ]
          ]
        }
      },
      {
        "h": "How the check works",
        "p": [
          "The stake program computes the effective stake for the current epoch. While stake is active or cooling, Withdraw can only take lamports above rent plus active_stake. Asking for more returns InstructionError::InsufficientFunds. A fully active account also cannot be emptied to zero."
        ]
      },
      {
        "h": "Steps",
        "ol": [
          "Check the stake account state with the Solana CLI or an explorer.",
          "If delegated, deactivate with the stake authority and note the deactivation epoch.",
          "Wait for the epoch to roll over; on mainnet an epoch is about 432,000 slots, roughly two days.",
          "Refresh and confirm the current epoch is greater than deactivation_epoch.",
          "Withdraw with the withdraw authority; withdrawing all lamports closes the account."
        ]
      },
      {
        "h": "Why the error says InsufficientFunds",
        "p": [
          "The stake program does not always say still active. When you ask to withdraw more than the inactive portion plus rewards, it returns InstructionError::InsufficientFunds, which is confusing if the wallet shows a balance that includes the stake. The locked active stake is still yours; it just cannot leave yet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does a Solana stake take to deactivate?",
        "a": "Deactivation is recorded at the epoch you submit it in and completes at the epoch boundary. The stake becomes withdrawable when the current epoch is greater than the deactivation epoch, so expect about one to two epochs, roughly two to four days on mainnet."
      },
      {
        "q": "Can I withdraw staking rewards before deactivating?",
        "a": "Yes. Rewards that sit above the active stake and the rent-exempt reserve can be withdrawn at any time while the account is active. The principal itself stays locked until the stake is fully inactive."
      },
      {
        "q": "Why can't I close my stake account?",
        "a": "A stake account with active or cooling stake cannot be closed or emptied to zero. Deactivate it, wait until the epoch after the deactivation epoch has started, then withdraw all lamports to close it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-staking-unstake-deactivation-epoch.html",
        "t": "Why is my unstaked SOL still deactivating, and when can I withdraw it?",
        "d": "Unstaking finishes at the next epoch boundary, then you must press Withdraw Stake"
      },
      {
        "h": "/qa/solana-stake-account-rent-unstake-withdraw.html",
        "t": "Why is my unstaked SOL less than I staked, and how do I get the rent back from a stake account?",
        "d": "A native stake account carries a rent-exempt deposit on top of the staked SOL, and a partial withdrawal leaves that deposit behind; to…"
      },
      {
        "h": "/qa/solana-stake-account-lockup-custodian-withdraw.html",
        "t": "Why can't I withdraw from a Solana stake account because of a lockup or custodian?",
        "d": "A native Solana stake account can carry a lockup (a unix timestamp and an epoch) plus a custodian key, and while the lockup is active a…"
      }
    ]
  },
  {
    "slug": "solana-helius-rpc-429-too-many-requests",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Helius",
    "question": "Why is my Helius RPC returning 429 Too Many Requests, and how do I fix it?",
    "shortQ": "Helius returns 429 when requests exceed your plan's rate limit: the free plan allows 10 RPC requests per second and 2 DAS or Enhanced requests per second, with monthly credits too (1M on free). Bursts, shared keys, polling loops and DAS calls count against separate buckets. Cache, batch, add exponential backoff, or upgrade.",
    "title": "Helius RPC 429 Too Many Requests: Rate Limits and Fixes | AutoCat",
    "desc": "Helius 429 means you passed your plan's per-second rate limit or monthly credits. Free is 10 RPC/s and 2 DAS/s. Cache, batch, back off exponentially, or upgrade.",
    "keywords": "helius 429, helius rate limit, helius too many requests",
    "lede": "Helius enforces limits per second for RPC and for DAS and Enhanced APIs, plus monthly credits. A 429 is about your request pattern, not about the Solana cluster.",
    "short": [
      {
        "b": "Two separate per-second buckets.",
        "t": "RPC requests, 10 per second on Free, and DAS or Enhanced API requests, 2 per second on Free, are counted separately."
      },
      {
        "b": "Bursts and loops trigger it.",
        "t": "Several apps sharing a key, tight polling loops, repeated identical lookups and large getProgramAccounts calls push you over the limit."
      },
      {
        "b": "Back off and reduce calls.",
        "t": "Wait about a second before the first retry, double the wait up to 30 seconds with plus or minus 25 percent jitter, cache responses, and batch where the API allows."
      }
    ],
    "blocks": [
      {
        "h": "Helius plan limits",
        "table": {
          "head": [
            "Plan",
            "RPC rate limit",
            "DAS and Enhanced APIs",
            "Monthly credits"
          ],
          "rows": [
            [
              "Free",
              "10 req/s",
              "2 req/s",
              "1M"
            ],
            [
              "Developer ($49)",
              "50 req/s",
              "10 req/s",
              "10M"
            ],
            [
              "Business ($499)",
              "200 req/s",
              "50 req/s",
              "100M"
            ],
            [
              "Professional ($999)",
              "500 req/s",
              "100 req/s",
              "200M"
            ]
          ]
        },
        "after": [
          "Some endpoints have their own limits: getProgramAccounts is 5 per second on Free, sendTransaction 1 per second on Free, and historical methods have batch caps. DAS calls cost 10 credits each; standard RPC calls cost 1."
        ]
      },
      {
        "h": "Read the 429 response",
        "p": [
          "JSON-RPC endpoints return the standard error envelope with code -32005 and message Too many requests. REST endpoints such as the Wallet API return HTTP 429 with a JSON body like RATE_LIMIT_EXCEEDED. Retry on 429, 503, 502, 504, 408 and network errors; do not retry 400, 401, 403, 404, 409 or 422."
        ]
      },
      {
        "h": "How to stay under it",
        "ul": [
          "Cache getAccountInfo and token metadata for a few seconds.",
          "Use getMultipleAccounts with up to 100 keys instead of 100 separate calls.",
          "Use DAS getAssetsByOwner instead of looping over getTokenAccountsByOwner.",
          "Stop polling every block; subscribe over WebSocket or poll every few seconds.",
          "Use one Helius key per app, not shared across environments.",
          "Move heavy reads to a batch job and upgrade the plan if the load is sustained."
        ]
      },
      {
        "h": "If you hit monthly credits",
        "p": [
          "A 429 from the rate limit recovers when the window frees. Running out of monthly credits is a billing limit: on Business and Professional autoscaling is enabled by default, while Free and Developer plans need an upgrade or prepaid credits."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I get 429 from Helius getProgramAccounts below my RPS limit?",
        "a": "getProgramAccounts is resource-intensive and has an additional rate limit beyond the normal RPC bucket: 5 per second on Free, 25 on Developer, 50 on Business. Narrow the query with dataSlice and filters, or use paginated getProgramAccountsV2."
      },
      {
        "q": "What is the difference between Helius RPC and DAS rate limits?",
        "a": "They are independent buckets. A plan with 50 RPC requests per second and 10 DAS requests per second lets you make 50 standard RPC calls and 10 DAS or Enhanced API calls per second at the same time. A flood on one does not consume the other's budget."
      },
      {
        "q": "How should I retry after a Helius 429?",
        "a": "Wait about 1 second before the first retry, double the wait each time up to 30 seconds, and add random variation of about plus or minus 25 percent. Give up after around five attempts. Immediate retries make the queue longer and delay recovery."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "How do you batch Solana account reads without hitting 429?",
        "d": "Batching Solana reads without a 429"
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
      },
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
        "d": "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its…"
      }
    ]
  },
  {
    "slug": "solana-dexscreener-api-429-rate-limit",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · DexScreener API",
    "question": "Why does the DexScreener API return 429, and what are its rate limits?",
    "shortQ": "DexScreener's public API limits calls per minute by endpoint group: 300 per minute for pairs, search, token-pairs and tokens endpoints, and 60 per minute for profiles, boosts, ads, orders and metas. Exceeding a group returns HTTP 429, and responses carry no rate-limit headers. Batch up to 30 token addresses per tokens call, cache for 30 seconds, pace calls, and back off 20-30 seconds on 429.",
    "title": "DexScreener API 429: Rate Limits and How to Avoid Them | AutoCat",
    "desc": "DexScreener API 429 comes from per-minute group limits: 300/min for pair and token lookups, 60/min for profiles and boosts. Batch 30 tokens, cache, pace and back off.",
    "keywords": "dexscreener api 429, dexscreener rate limit, dexscreener api too many requests",
    "lede": "DexScreener's REST API is free and unauthenticated, so every client shares the same per-minute rules. When you cross a group limit the API simply answers 429.",
    "short": [
      {
        "b": "Two rate limit groups.",
        "t": "Pair, search, token-pairs and tokens endpoints allow 300 requests per minute; profiles, boosts, ads, orders and metas allow 60 per minute."
      },
      {
        "b": "Batch and cache.",
        "t": "One tokens call takes up to 30 comma-separated addresses and costs one request; responses are cached for about 30 seconds, so polling faster wastes budget."
      },
      {
        "b": "Back off 20-30 seconds.",
        "t": "On 429 stop calling that group for 20-30 seconds; hammering through the block extends it. There are no rate-limit headers to read."
      }
    ],
    "blocks": [
      {
        "h": "DexScreener endpoint limits",
        "table": {
          "head": [
            "Endpoint",
            "Returns",
            "Limit"
          ],
          "rows": [
            [
              "/latest/dex/pairs/{chainId}/{pairIds}",
              "One or more pairs",
              "300/min"
            ],
            [
              "/latest/dex/search?q=",
              "Pairs matching a query",
              "300/min"
            ],
            [
              "/token-pairs/v1/{chainId}/{tokenAddress}",
              "Pools of one token",
              "300/min"
            ],
            [
              "/tokens/v1/{chainId}/{tokenAddresses}",
              "Pairs for up to 30 addresses",
              "300/min"
            ],
            [
              "/token-profiles/latest/v1",
              "Latest token profiles",
              "60/min"
            ],
            [
              "/token-boosts/latest/v1",
              "Latest boosted tokens",
              "60/min"
            ],
            [
              "/orders/v1/... /ads/latest/v1 /metas/...",
              "Orders, ads, metas",
              "60/min"
            ]
          ]
        }
      },
      {
        "h": "Why limits are easy to hit",
        "ul": [
          "Polling one token address per call instead of using the 30-address tokens endpoint.",
          "Refreshing every second while the server caches responses for 30 seconds.",
          "Multiple workers each keeping their own limiter.",
          "A shared office, NAT or cloud IP sharing one bucket.",
          "A 429 block whose duration is not documented and has no headers to read."
        ]
      },
      {
        "h": "Pacing example",
        "code": {
          "lines": [
            "const sleep = ms => new Promise(r => setTimeout(r, ms));",
            "// keep pair/token lookups under about 4 per second (240/min, below 300)",
            "let next = 0;",
            "async function ds(path) {",
            "  const wait = Math.max(0, next - Date.now());",
            "  next = Math.max(next, Date.now()) + 250;",
            "  if (wait) await sleep(wait);",
            "  const res = await fetch(DEXSCREENER_BASE + path); // host from the API docs",
            "  if (res.status === 429) { await sleep(25000); return ds(path); }",
            "  return res.json();",
            "}"
          ]
        }
      },
      {
        "h": "If you need more than the limits",
        "p": [
          "There is no paid higher limit on the public API. Beyond caching and batching, use a WebSocket feed where available or another data provider such as Birdeye or Helius for high-frequency reads. Re-read the official API reference, because endpoint limits can change."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does DexScreener return rate-limit headers?",
        "a": "No. Responses carry no rate-limit remaining or reset headers, so a client cannot see how much budget is left. Count your own calls, aim for about 80 percent of the limit, and back off for 20-30 seconds when you receive a 429."
      },
      {
        "q": "How many token addresses can one DexScreener API call take?",
        "a": "The tokens endpoint accepts up to 30 comma-separated token addresses on one chain in a single request. Use it instead of calling token-pairs once per token, which turns a 30-token refresh into 30 requests instead of one."
      },
      {
        "q": "Why did I get 429 when my own traffic looked small?",
        "a": "DexScreener limits are per client IP and shared. An office network, a NAT or a cloud function that recycles egress IPs can share one bucket with other processes. Check for other workers or apps on the same machine or IP using the API."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-dexscreener-new-pair-not-showing.html",
        "t": "How long does DexScreener take to list a new Solana pair, and why isn't my token showing?",
        "d": "DexScreener discovers Solana pairs automatically from the DEX factories it indexes, so there is no listing form; a new token shows up once…"
      },
      {
        "h": "/qa/solana-dexscreener-token-info-update-paid.html",
        "t": "Why does DexScreener ask me to pay to update my token's info or socials?",
        "d": "DexScreener indexes pairs from on-chain DEX activity for free; the paid update button is for reviewing and displaying a curated token…"
      },
      {
        "h": "/qa/solana-dexscreener-makers-buyers-sellers.html",
        "t": "What do DexScreener's makers, buyers and sellers numbers mean on a new Solana pair?",
        "d": "Makers counts the distinct wallets that traded the pair in the window, buyers counts the wallets that bought and sellers the wallets that…"
      }
    ]
  },
  {
    "slug": "solana-birdeye-api-401-429-error",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Birdeye API",
    "question": "Why does the Birdeye API return 401 Unauthorized or 429 Too Many Requests?",
    "shortQ": "Birdeye 401 means the X-API-KEY header is missing or invalid: every tier needs a key and the header name must be exact. 429 means the account's rate limit is exceeded: the free Standard plan is 1 request per second (30,000 compute units a month, 3 endpoints), and the Wallet API group has a 30 rpm cap. Check the header first, then pace or upgrade.",
    "title": "Birdeye API 401 Unauthorized or 429 Rate Limit: How to Fix | AutoCat",
    "desc": "Birdeye API 401 is a missing or invalid X-API-KEY header; 429 is the account rate limit (free plan 1 rps, wallet endpoints 30 rpm). Fix the header first, then pace calls.",
    "keywords": "birdeye api 401, birdeye api 429, birdeye rate limit",
    "lede": "Birdeye's Solana token data needs an API key on every request and applies one rate limit per account across all endpoints. Two status codes cover most of the failures.",
    "short": [
      {
        "b": "401 is the key header.",
        "t": "Send X-API-KEY on every request; 401 means it is missing, malformed or invalid, and 403 means the key is not entitled to that route."
      },
      {
        "b": "429 is the plan limit.",
        "t": "Limits are per account, not per endpoint: free Standard is 1 rps, Lite and Starter 15 rps, Premium 50 rps, Business 100 rps."
      },
      {
        "b": "Wallet endpoints are slower.",
        "t": "The Wallet API group, including portfolio, wallet transactions, token balance and simulation, is capped at 30 requests per minute."
      }
    ],
    "blocks": [
      {
        "h": "Birdeye error responses",
        "table": {
          "head": [
            "Status",
            "Message",
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "401",
              "Unauthorized. Authentication required.",
              "Missing or invalid key",
              "Add X-API-KEY"
            ],
            [
              "403",
              "Access Denied. You don't have permission...",
              "Plan lacks the endpoint",
              "Check package and endpoint access"
            ],
            [
              "429",
              "Too many requests. Please wait and try again later.",
              "Account rate limit",
              "Back off, pace, upgrade"
            ]
          ]
        },
        "after": [
          "The body is JSON with success false and a message field. Log the status and message, never the full key."
        ]
      },
      {
        "h": "Check the request",
        "code": {
          "lines": [
            "const res = await fetch(BIRDEYE_PRICE_URL + mint, {",
            "  headers: { 'X-API-KEY': process.env.BIRDEYE_API_KEY, 'x-chain': 'solana', 'Accept': 'application/json' }",
            "});",
            "console.log(res.status, await res.text());"
          ]
        },
        "after": [
          "Header casing varies in old docs; X-API-KEY is the documented name. A missing x-chain header or an unsupported chain returns its own error, not 401."
        ]
      },
      {
        "h": "Rate limit by plan",
        "table": {
          "head": [
            "Plan",
            "Rate limit",
            "Notes"
          ],
          "rows": [
            [
              "Standard (free)",
              "1 rps",
              "30,000 compute units a month, 3 endpoints"
            ],
            [
              "Lite / Starter",
              "15 rps",
              "Most APIs"
            ],
            [
              "Premium",
              "50 rps (1,000 rpm)",
              "Websockets"
            ],
            [
              "Business",
              "100-150 rps",
              "Websockets"
            ],
            [
              "Wallet API group",
              "30 rpm per endpoint",
              "Portfolio, tx list, balance, simulation"
            ]
          ]
        }
      },
      {
        "h": "Handle 429 without losing data",
        "ul": [
          "Exponential backoff: 1s, 2s, 4s, 8s, 16s.",
          "For wallet endpoints wait at least 2 seconds between calls.",
          "Cache token metadata and prices for a few seconds.",
          "Use multi endpoints where available to cut call count.",
          "Monitor compute-unit usage on the dashboard."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Birdeye return 401 even though my key is in the dashboard?",
        "a": "The key has to be sent in the exact header the API expects, X-API-KEY, on every request including the first. Check for surrounding whitespace, a wrong header name, or a key from a different environment. Also confirm you are calling the data API host, not another Birdeye host."
      },
      {
        "q": "Does Birdeye limit per endpoint or per account?",
        "a": "The main rate limit applies per user account across all APIs. The exception is the Wallet API group, whose endpoints have a lower 30 requests per minute cap that can apply even when the account has headroom elsewhere."
      },
      {
        "q": "What does a Birdeye 403 mean if my key works elsewhere?",
        "a": "403 means authentication succeeded but your account or key is not allowed to use that endpoint, for example a free Standard plan calling an API outside its 3 endpoints. Check the plan access table before rotating the key."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-birdeye-api-key-token-price.html",
        "t": "How do I get a Birdeye API key and fetch a Solana token's price with it?",
        "d": "Create a free Birdeye account, open the API dashboard to generate a key, then call the Birdeye API with the X-API-KEY header and x-chain:…"
      },
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      },
      {
        "h": "/qa/solana-copy-trade-follow-wallet-realtime.html",
        "t": "How do I follow or copy-trade a Solana wallet in real time?",
        "d": "Add the wallet address to a copy-trading feature in a bot or tracker, or watch its transactions with an explorer, a tracker or a…"
      }
    ]
  },
  {
    "slug": "crypto-coingecko-api-429-rate-limit",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Crypto · CoinGecko API",
    "question": "Why does the CoinGecko API return 429 Too Many Requests?",
    "shortQ": "CoinGecko returns 429 when your request rate exceeds the plan limit: the free Demo plan allows 100 calls per minute (10,000 call credits a month), paid plans 300 or more, and keyless calls are rate limited by shared IP. Every request counts toward the limit, including 4xx and 5xx errors. Cache coin ID lookups, batch coins, and back off on 429.",
    "title": "CoinGecko API 429 Too Many Requests: Limit and Fix | AutoCat",
    "desc": "CoinGecko 429 means the minute rate limit is exceeded: Demo 100/min, keyless shares an IP limit. Errors count too. Cache, batch coins, and retry with backoff.",
    "keywords": "coingecko api 429, coingecko rate limit, coingecko too many requests",
    "lede": "CoinGecko's public API is rate limited per plan and per minute. A 429 means the calls arrived faster than the current plan allows, not that the request itself was wrong.",
    "short": [
      {
        "b": "Demo is 100 calls per minute.",
        "t": "The free Demo plan allows 100 requests per minute and 10,000 call credits a month; paid Basic is 300 per minute and higher plans go to 2,500."
      },
      {
        "b": "Errors count too.",
        "t": "Every request counts toward the minute, even 4xx and 5xx responses, so a retry loop on a bad parameter burns your budget."
      },
      {
        "b": "Keyless uses a shared IP limit.",
        "t": "With no demo API key the limit is per IP and shared with everyone on that IP, which makes 429 unpredictable; register a free Demo key."
      }
    ],
    "blocks": [
      {
        "h": "CoinGecko status codes",
        "table": {
          "head": [
            "Status",
            "Meaning",
            "Action"
          ],
          "rows": [
            [
              "401 Unauthorized",
              "Missing or invalid API key",
              "Add the key in x-cg-demo-api-key or x-cg-pro-api-key"
            ],
            [
              "403 Forbidden",
              "Blocked by the server",
              "Check host and policy"
            ],
            [
              "404 Not Found",
              "Unknown endpoint or coin id",
              "Check the path and IDs"
            ],
            [
              "429 Too Many Requests",
              "Rate limit reached",
              "Slow down, back off, upgrade"
            ],
            [
              "500 / 503",
              "Provider error",
              "Retry after checking status.coingecko.com"
            ]
          ]
        }
      },
      {
        "h": "Plan limits",
        "table": {
          "head": [
            "Plan",
            "Rate limit",
            "Monthly credits"
          ],
          "rows": [
            [
              "Demo (free)",
              "100 req/min",
              "10,000 calls"
            ],
            [
              "Basic ($35)",
              "300 req/min",
              "100,000 calls"
            ],
            [
              "Analyst / Lite",
              "500 req/min",
              "500k / 2M"
            ],
            [
              "Pro",
              "1,000 req/min",
              "5M"
            ],
            [
              "Keyless public API",
              "IP-based shared limit",
              "Not guaranteed"
            ]
          ]
        }
      },
      {
        "h": "How to avoid 429",
        "ul": [
          "Use /coins/list once and cache the coin ID mapping.",
          "Use /simple/price with a comma list of ids instead of one call per coin.",
          "Request /coins/markets for up to 250 coins per call.",
          "Poll no more often than your data freshness needs; prices update per minute.",
          "Avoid retry loops for 4xx errors.",
          "Keep a client-side limiter and do not share one key across many containers."
        ]
      },
      {
        "h": "Backoff example",
        "code": {
          "lines": [
            "async function gecko(url, tries = 4) {",
            "  let wait = 2000;",
            "  for (let i = 0; i < tries; i++) {",
            "    const res = await fetch(url, { headers: { 'x-cg-demo-api-key': process.env.CG_KEY } });",
            "    if (res.status !== 429 && res.status < 500) return res;",
            "    await new Promise(r => setTimeout(r, wait + Math.random() * 500));",
            "    wait = Math.min(wait * 2, 60000);",
            "  }",
            "  throw new Error('CoinGecko rate limit');",
            "}"
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Does the CoinGecko free Demo plan still work?",
        "a": "Yes. The Demo plan is free and provides a stable rate limit of 100 requests per minute with 10,000 call credits a month and about 65 endpoints. You need an account and a demo API key; keyless calls share an IP-based limit and get 429 far more often."
      },
      {
        "q": "Why do I get 429 from Google Sheets with CoinGecko?",
        "a": "Google Sheets runs from shared IP addresses, so many users' keyless calls count against the same IP budget. CoinGecko says this is the usual cause of 429 in Sheets. Use a registered Demo or paid API key so the limit is tied to your account."
      },
      {
        "q": "Do failed CoinGecko requests count toward the rate limit?",
        "a": "Yes. All requests count toward your per-minute limit, including 4xx and 5xx responses and the 429 responses themselves. Stop retrying a request that returns 400 or 404; fix the parameters before sending another call."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-listing-coingecko-apply.html",
        "t": "How do I add my token to CoinGecko?",
        "d": "Submit your token through CoinGecko's request form with the name, symbol, contract address, chain, website, social links and a live market.…"
      },
      {
        "h": "/qa/crypto-listing-coingecko-verification-requirements.html",
        "t": "What does CoinGecko's verification require?",
        "d": "CoinGecko verifies a token or a project by confirming the contract address, the chain, the official website and social accounts and the…"
      },
      {
        "h": "/qa/solana-birdeye-api-key-token-price.html",
        "t": "How do I get a Birdeye API key and fetch a Solana token's price with it?",
        "d": "Create a free Birdeye account, open the API dashboard to generate a key, then call the Birdeye API with the X-API-KEY header and x-chain:…"
      }
    ]
  },
  {
    "slug": "crypto-metamask-rpc-request-rate-exceeded-429",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Crypto · MetaMask",
    "question": "Why does MetaMask say 'Request-Rate Exceeded' or the RPC endpoint returned HTTP 429?",
    "shortQ": "The error comes from the RPC provider behind the network, most often Infura's default endpoint: the dApp or wallet sent more requests than the plan allows per second (JSON-RPC error -32005 on HTTP 429), or the daily credit limit was reached (HTTP 402). It is not a MetaMask wallet fault. Slow down polling, use fewer calls per second, or switch RPC provider.",
    "title": "MetaMask 429 'Request-Rate Exceeded': RPC Limit and Fix | AutoCat",
    "desc": "MetaMask 429 or Request-Rate Exceeded is the RPC provider rate-limiting your calls (Infura -32005), or a 402 daily credit cap. Cut request bursts, batch calls, or switch RPC.",
    "keywords": "metamask 429, request-rate exceeded metamask, metamask rpc error -32005",
    "lede": "MetaMask itself does not rate-limit dApps; it forwards requests to the network's RPC provider. When that provider throttles, MetaMask surfaces the provider's 429 message in the popup or console.",
    "short": [
      {
        "b": "It is the provider's limit.",
        "t": "Infura, Alchemy or a custom RPC answers HTTP 429 and JSON-RPC error -32005 Request is being rate limited when your rate exceeds the plan."
      },
      {
        "b": "A daily cap looks different.",
        "t": "Infura returns HTTP 402 with Payment Required when the daily credit limit is reached; that stops traffic until the next day or an upgrade."
      },
      {
        "b": "Reduce calls or switch RPC.",
        "t": "Stop tight polling loops, cache results, batch JSON-RPC calls where supported, or point the network at another provider endpoint."
      }
    ],
    "blocks": [
      {
        "h": "What the error contains",
        "table": {
          "head": [
            "Status / code",
            "Message",
            "Cause"
          ],
          "rows": [
            [
              "HTTP 429, JSON-RPC -32005",
              "Project ID request rate exceeded / Request is being rate limited",
              "Requests per second above plan"
            ],
            [
              "HTTP 402, event -33000",
              "Payment Required: daily credit limit",
              "Daily credits used up"
            ],
            [
              "HTTP 429",
              "Too Many Requests",
              "Throughput limit exceeded"
            ],
            [
              "Custom RPC 429",
              "Provider-specific message",
              "Custom endpoint plan limit"
            ]
          ]
        }
      },
      {
        "h": "Infura's rate-limit response",
        "p": [
          "Infura puts the numbers in the error data object: current_rps, allowed_rps and backoff_seconds. Respect backoff_seconds before sending the next request and keep your RPS under allowed_rps."
        ],
        "code": {
          "lines": [
            "{",
            "  \"jsonrpc\": \"2.0\", \"id\": 3419,",
            "  \"error\": { \"code\": -32005, \"message\": \"project ID request rate exceeded\",",
            "    \"data\": { \"rate\": { \"allowed_rps\": 50, \"backoff_seconds\": 1, \"current_rps\": 52.3 } } }",
            "}"
          ]
        }
      },
      {
        "h": "Common causes in dApps",
        "ul": [
          "Polling eth_blockNumber or eth_getBalance every second instead of waiting for a block.",
          "Calling eth_chainId and eth_accounts repeatedly on every render.",
          "Many users sharing one Infura project ID.",
          "A fork, indexer or script replaying thousands of log calls.",
          "A startup burst of eth_call and eth_getLogs calls.",
          "Gas estimation loops after a failed transaction."
        ]
      },
      {
        "h": "Fix it",
        "ol": [
          "Cache chain data and refresh only when needed.",
          "Use eth_subscribe over WebSocket for new blocks.",
          "Throttle requests with a queue.",
          "Handle both 429 and 402 and back off.",
          "Move high-volume reads to your own backend with a separate key.",
          "Add a custom RPC in MetaMask to a provider with more capacity if the user is affected.",
          "Do not retry immediately."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is MetaMask rate limiting me?",
        "a": "No. MetaMask forwards your request to the RPC provider configured for the network, and its default provider has plan limits. The 429 or Request-Rate Exceeded response comes back from that provider and is shown in the MetaMask interface or log."
      },
      {
        "q": "What does the -32005 error mean in MetaMask?",
        "a": "-32005 is the JSON-RPC code for a request rate limit (limit exceeded). MetaMask's RPC service maps an HTTP 429 from the provider to this code. Slowing down requests or switching to another RPC endpoint resolves it."
      },
      {
        "q": "Why did the error come with 402 Payment Required?",
        "a": "Infura returns HTTP 402 when an account reaches its daily credit quota, and stops accepting requests until the quota resets at 00:00 UTC or the plan is upgraded. A 402 is a billing limit, not a per-second rate limit, so waiting a few seconds will not fix it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-32005-limit-exceeded.html",
        "t": "What does RPC error -32005 limit exceeded mean?",
        "d": "Error -32005 means the RPC node refused the request because it exceeded a limit: too many results for a log or block query, a block range…"
      },
      {
        "h": "/qa/crypto-metamask-execution-reverted.html",
        "t": "What does “execution reverted” mean in MetaMask?",
        "d": "The contract rejected the call; the reason is in the revert data"
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-order-rejected-minimum-size",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Crypto · Hyperliquid",
    "question": "Why does Hyperliquid reject my order with 'Order must have minimum value of $10'?",
    "shortQ": "Hyperliquid enforces a minimum order notional: $10 for perps (price times size), and 10 units of the quote token for spot orders. If price times size is below that, the response's per-order status contains this error even though the request itself returned status ok. Increase the size until the notional is at least the minimum.",
    "title": "Hyperliquid 'Order must have minimum value of $10': Fix | AutoCat",
    "desc": "Hyperliquid rejects an order with 'Order must have minimum value of $10' when price times size is under the perps minimum; spot orders need 10 of the quote token. Size up.",
    "keywords": "hyperliquid minimum order value, hyperliquid order minimum 10, hyperliquid min trade ntl",
    "lede": "Hyperliquid returns a successful HTTP response even when an individual order inside the batch is rejected. The reason sits in the per-order status object, not in the top-level status field.",
    "short": [
      {
        "b": "$10 minimum for perps.",
        "t": "Perp order notional, price times size, must be at least $10; the error type is MinTradeNtl."
      },
      {
        "b": "Spot needs 10 quote tokens.",
        "t": "Spot orders must be worth at least 10 units of the pair's quote token, for example 10 USDC on a USDC pair."
      },
      {
        "b": "Check each status entry.",
        "t": "The top-level reply says status ok while the order status array can contain an error string for one or more orders; read every entry in statuses."
      }
    ],
    "blocks": [
      {
        "h": "What the response looks like",
        "code": {
          "lines": [
            "{",
            "  \"status\": \"ok\",",
            "  \"response\": { \"type\": \"order\", \"data\": { \"statuses\": [",
            "    { \"resting\": { \"oid\": 77738308 } },",
            "    { \"error\": \"Order must have minimum value of $10.\" }",
            "  ] } }",
            "}"
          ]
        },
        "after": [
          "The first order rested; the second was rejected. A 200 HTTP response or status ok does not mean every order was accepted."
        ]
      },
      {
        "h": "Hyperliquid order rejection messages",
        "table": {
          "head": [
            "Error string",
            "Type",
            "Cause"
          ],
          "rows": [
            [
              "Order must have minimum value of $10.",
              "MinTradeNtl",
              "Perp notional below $10"
            ],
            [
              "Order must have minimum value of 10 {quote_token}.",
              "MinTradeSpotNtl",
              "Spot notional below 10 quote units"
            ],
            [
              "Price must be divisible by tick size.",
              "Tick",
              "Price has too many significant figures or decimals"
            ],
            [
              "Insufficient margin to place order.",
              "PerpMargin",
              "Free margin too low for size and leverage"
            ],
            [
              "Post only order would have immediately matched...",
              "BadAloPx",
              "ALO (post-only) would cross the book"
            ],
            [
              "Order could not immediately match against any resting orders.",
              "IocCancel",
              "IOC could not fill"
            ],
            [
              "No liquidity available for market order.",
              "MarketOrderNoLiquidity",
              "Empty book for a market order"
            ]
          ]
        }
      },
      {
        "h": "How to fix it",
        "ol": [
          "Compute price times size in quote terms (USD for perps) before submitting.",
          "Raise the size or choose a higher-priced asset.",
          "For spot, count quote token units, not USD, and ensure at least 10.",
          "Check szDecimals and tick rules when sizing up.",
          "In a batch, inspect every statuses[i] and handle per-order errors.",
          "In history, the rejection appears as minTradeNtlRejected."
        ]
      },
      {
        "h": "Why it is rejected per order",
        "p": [
          "Hyperliquid processes an order batch with one status per order, in request order. Some orders in the same batch can rest or fill while others are rejected; the network does not reject the whole batch for a single order's minimum-size error. Your code has to check each entry instead of only the top-level status."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is $10 the minimum order size on Hyperliquid for all markets?",
        "a": "The documentation lists $10 for perps and 10 units of the quote token for spot. Outcome markets have had their own minimum, and tick-size, leverage and position limits apply separately. Check the market's rules before sizing an order."
      },
      {
        "q": "Why does Hyperliquid say the order succeeded when it was rejected?",
        "a": "The outer response only says the batch was processed. Each order gets its own object in response.data.statuses; a rejected one contains an error string instead of resting or filled. Always iterate over the statuses array."
      },
      {
        "q": "What is minTradeNtlRejected in order history?",
        "a": "It is the status recorded when an order was rejected at placement for being below the minimum notional (MinTradeNtl). It means the order never entered the book."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-hyperliquid-cross-vs-isolated-margin.html",
        "t": "How do cross and isolated margin work on Hyperliquid?",
        "d": "On Hyperliquid, cross margin shares the whole account's value across all cross positions, so one losing trade can draw on the rest of the…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        "t": "How does Hyperliquid calculate its hourly funding rate?",
        "d": "Hyperliquid computes an 8-hour-style funding rate from the average premium index — sampled every 5 seconds over the hour and measured…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-orderbook-onchain-vs-amm.html",
        "t": "Is Hyperliquid's order book on-chain, and how does it differ from an AMM perp?",
        "d": "Yes: Hyperliquid's HyperCore runs fully on-chain perpetual and spot order books with price-time priority, margin checks in the…"
      }
    ]
  },
  {
    "slug": "crypto-hyperliquid-insufficient-margin-order-rejected",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Crypto · Hyperliquid",
    "question": "Why does Hyperliquid say 'Insufficient margin to place order'?",
    "shortQ": "Hyperliquid returns 'Insufficient margin to place order.' (type PerpMargin) when the order's required initial margin, size times mark price divided by leverage, is larger than the free collateral on that account. Lower size or leverage, add USDC to perps (spot USDC does not count in standard mode), or free margin from other positions.",
    "title": "Hyperliquid 'Insufficient margin to place order': Fix | AutoCat",
    "desc": "Hyperliquid's Insufficient margin rejection means free collateral on the perp account cannot cover size times price divided by leverage. Lower size, add perps USDC, or free margin.",
    "keywords": "hyperliquid insufficient margin, hyperliquid margin to place order, perpMargin error",
    "lede": "Hyperliquid checks margin per order at placement. A rejection leaves no order and no position change; the fix is always a smaller order or more free collateral.",
    "short": [
      {
        "b": "Margin is size times price divided by leverage.",
        "t": "The initial margin needed is the position notional divided by leverage; if it exceeds the account's available margin the order is rejected."
      },
      {
        "b": "Spot USDC does not back perps in standard mode.",
        "t": "In Hyperliquid's standard manual mode spot and perp balances are separate; move USDC to perps before trading or use unified or portfolio mode."
      },
      {
        "b": "Shrink, add, or free margin.",
        "t": "Reduce the order size, add USDC to the perp account, or close or reduce other positions to free collateral."
      }
    ],
    "blocks": [
      {
        "h": "The exact error and status",
        "table": {
          "head": [
            "String or status",
            "Where",
            "Meaning"
          ],
          "rows": [
            [
              "Insufficient margin to place order.",
              "statuses[i].error",
              "PerpMargin rejection at placement"
            ],
            [
              "perpMarginRejected",
              "Order history",
              "The same rejection status"
            ],
            [
              "marginCanceled",
              "Order status",
              "A resting order removed later because margin was no longer enough"
            ]
          ]
        },
        "after": [
          "The error appears as a string in a successful response's statuses array, so check every status rather than only the top-level status."
        ]
      },
      {
        "h": "Why margin can be short",
        "ul": [
          "The order is too large for the chosen leverage.",
          "Other positions already use initial margin in cross margin.",
          "Spot USDC was left in the spot account in standard mode.",
          "USDC is on another DEX in a HIP-3 market in standard mode.",
          "An open position is losing and unrealized loss reduced equity.",
          "Fees are added to the initial margin."
        ]
      },
      {
        "h": "Fix it",
        "ol": [
          "Check account value, margin used and withdrawable in the account panel.",
          "Compute needed margin as size times mark price divided by leverage.",
          "Lower the size until it fits.",
          "Add USDC from spot to perps in standard mode, or deposit more.",
          "Reduce or close another position.",
          "Raising leverage lowers margin needed but moves liquidation closer; check the liquidation price first.",
          "For HIP-3 markets, remember USDC on the main perp DEX does not back orders there in standard mode."
        ]
      },
      {
        "h": "After it is placed",
        "p": [
          "An order that rested can later be cancelled by the protocol with status marginCanceled if the account no longer has enough margin to fill it. A rejection at placement shows in order history as perpMarginRejected. Neither means a position was opened."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does lowering leverage help with insufficient margin?",
        "a": "No. Lower leverage increases the margin required for a given size, making the error more likely. Higher leverage reduces required margin but moves the liquidation price closer. The safest fixes are a smaller order or more collateral."
      },
      {
        "q": "Why can't I use my spot USDC to place a perp order?",
        "a": "In standard manual mode Hyperliquid keeps spot and perp balances separate. Move USDC from spot to the perp account first, or switch the account to unified or portfolio margin mode where a single USDC balance backs both."
      },
      {
        "q": "Is insufficient margin the same as a liquidation?",
        "a": "No. Insufficient margin is a rejection when placing an order; nothing is opened and no position changes. Liquidation is a later forced close of an existing position when its maintenance margin is no longer met."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-hyperliquid-liquidation-mechanism.html",
        "t": "How does liquidation work on Hyperliquid?",
        "d": "Hyperliquid liquidates a position when account equity falls below maintenance margin — half of the initial margin at the asset's max…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-cross-vs-isolated-margin.html",
        "t": "How do cross and isolated margin work on Hyperliquid?",
        "d": "On Hyperliquid, cross margin shares the whole account's value across all cross positions, so one losing trade can draw on the rest of the…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        "t": "How does Hyperliquid calculate its hourly funding rate?",
        "d": "Hyperliquid computes an 8-hour-style funding rate from the average premium index — sampled every 5 seconds over the hour and measured…"
      }
    ]
  },
  {
    "slug": "crypto-gmx-v2-order-could-not-be-executed",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Crypto · GMX V2",
    "question": "Why does a GMX V2 order say 'could not be executed' or get cancelled?",
    "shortQ": "GMX V2 orders run in two phases: your transaction creates a request, then a keeper executes it using oracle prices. An order is cancelled or frozen if user-side conditions fail: insufficient collateral, slippage or unmet acceptable price, max leverage or price impact, or insufficient execution fee. Funds are returned. Check the failure reason, then resize or add collateral.",
    "title": "GMX V2 Order Could Not Be Executed or Was Cancelled: Why | AutoCat",
    "desc": "GMX V2 order requests are executed by keepers in a second transaction. Unmet price, collateral, leverage, price impact or execution fee conditions cancel or freeze the order.",
    "keywords": "gmx order could not be executed, gmx v2 order cancelled, gmx order frozen",
    "lede": "GMX splits a trade into a request and an execution. The swap or position does not happen in the transaction you sign; a keeper does it later against fresh oracle prices, and conditions can fail in between.",
    "short": [
      {
        "b": "Request, then keeper execution.",
        "t": "Your transaction records the order request; a keeper later supplies signed oracle prices and executes the order on chain."
      },
      {
        "b": "User-side failures cancel or freeze.",
        "t": "Market orders that cannot meet acceptable price, collateral, leverage or price impact are cancelled and funds returned; limit and trigger orders can be frozen instead."
      },
      {
        "b": "Read the failure reason.",
        "t": "GMX shows the reason in the trade history of the app and emits a cancellation event; the usual fixes are add collateral, reduce size or leverage, or adjust slippage."
      }
    ],
    "blocks": [
      {
        "h": "Request and execution failures",
        "table": {
          "head": [
            "Failure",
            "When",
            "Outcome"
          ],
          "rows": [
            [
              "Unmet acceptable price or slippage",
              "Keeper execution price outside your slippage",
              "Market order cancelled, funds returned"
            ],
            [
              "Insufficient collateral or max leverage",
              "Execution check on account after price",
              "Order cancelled or frozen"
            ],
            [
              "Price impact too high",
              "Execution against open interest imbalance",
              "Fails the check"
            ],
            [
              "Insufficient execution fee",
              "Gas or oracle cost higher than fee paid",
              "Creation reverts InsufficientExecutionFee or order freezes"
            ],
            [
              "Oracle or keeper issue (gas, missing oracle)",
              "Keeper transaction",
              "Keeper tx reverts; request is not cancelled and can retry"
            ]
          ]
        }
      },
      {
        "h": "Why the price condition fails",
        "p": [
          "For a market order the interface sets an acceptable price from the mark price and your slippage setting, default 1% and max 5%. At execution a keeper bundles signed oracle prices and the contract checks the executed price against acceptablePrice. If the price moved further than the setting, the order does not execute. For limit, stop and TP/SL orders the trigger may not have been reached, and execution is never guaranteed."
        ]
      },
      {
        "h": "How to fix it",
        "ol": [
          "Wait for the pending order to resolve; do not send duplicates.",
          "Read the cancellation reason in the app's history.",
          "For price slippage, adjust slippage within the allowed range or retry in calmer conditions.",
          "For collateral or leverage, add collateral, reduce size or reduce leverage.",
          "For execution fee, let the app compute it with a buffer, or top up a frozen order when editing.",
          "For frozen limit orders, edit with executionFeeTopUp that covers the minimum.",
          "Market orders that stay unexecuted are cancelled by keepers after the request expiration, about 300 seconds plus a buffer, and funds are returned."
        ]
      },
      {
        "h": "Your funds are returned",
        "p": [
          "When a GMX request is cancelled, the deposited funds go back to the creator or cancellationReceiver, and the unused execution fee goes to the receiver. Editing a frozen order unfreezes it, but the update reverts unless the existing execution fee plus executionFeeTopUp covers the minimum."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a Frozen GMX order mean?",
        "a": "A limit, stop, TWAP or TP/SL order that cannot execute right now is frozen rather than cancelled, so it can still execute later if conditions change. The Trades tab shows why it failed. Editing it unfreezes it, but you must add enough execution fee in the same update."
      },
      {
        "q": "Why was my GMX market order cancelled about six minutes after I placed it?",
        "a": "Market swap, increase and decrease orders that are still unexecuted after the request expiration time, currently 300 seconds, plus a short keeper buffer can be cancelled automatically by keepers on Arbitrum, Avalanche and MegaETH. Funds and execution fee are returned."
      },
      {
        "q": "What is InsufficientExecutionFee?",
        "a": "Creating a GMX deposit, order, withdrawal or shift requires an executionFee that covers the keeper's gas and oracle cost. If the value sent is below the minimum, the creation transaction reverts with InsufficientExecutionFee. Let the interface compute it and add a buffer."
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
      },
      {
        "h": "/qa/crypto-futures-reduce-only-order-rejected.html",
        "t": "Why was my reduce-only futures order rejected or cancelled?",
        "d": "A reduce-only order is only allowed to shrink or close an existing position. It is rejected or cancelled when there is no position to…"
      }
    ]
  },
  {
    "slug": "solana-kamino-lend-withdrawal-cap-reached",
    "group": "solana",
    "date": "2026-12-22",
    "tag": "Solana · Kamino",
    "question": "Why does a Kamino Lend withdrawal fail with WithdrawalCapReached?",
    "shortQ": "Kamino's reserve can set a withdrawal cap that limits how much liquidity leaves in a time interval. When a withdrawal would exceed that interval's cap, the program returns WithdrawalCapReached (LendingError 6064, hex 0x17b0). Withdraw less, wait for the next interval, or use another reserve; it is a risk control, not a wallet error.",
    "title": "Kamino WithdrawalCapReached (6064): Withdraw Limit Fix | AutoCat",
    "desc": "Kamino returns WithdrawalCapReached (6064, 0x17b0) when a withdrawal would exceed the reserve's configured cap for the interval. Withdraw a smaller amount or wait for the window to reset.",
    "keywords": "kamino withdrawal cap reached, kamino 6064, kamino withdraw failed cap",
    "lede": "A Kamino reserve can limit outflows with a withdrawal cap and a refresh interval. The cap exists for liquidity risk management, and it applies even when the reserve still holds available liquidity.",
    "short": [
      {
        "b": "Code 6064 / 0x17b0.",
        "t": "LendingError::WithdrawalCapReached, message Withdrawal cap is reached, is returned when the withdrawal would exceed the reserve's cap for the current interval."
      },
      {
        "b": "Different from low liquidity.",
        "t": "Available liquidity can still be positive; the cap is an extra limit on how much can leave within the configured interval."
      },
      {
        "b": "Withdraw less or wait.",
        "t": "Request a smaller amount, wait for the cap window to reset, or use a reserve with remaining withdrawal capacity."
      }
    ],
    "blocks": [
      {
        "h": "Kamino withdraw-related errors compared",
        "table": {
          "head": [
            "Error",
            "Code",
            "Meaning"
          ],
          "rows": [
            [
              "WithdrawalCapReached",
              "6064 / 0x17b0",
              "Interval withdrawal cap exceeded"
            ],
            [
              "DepositLimitExceeded",
              "6090 / 0x17ca",
              "Deposit would exceed deposit limit"
            ],
            [
              "Withdraw exceeds available liquidity",
              "UI message",
              "Reserve is highly utilised; not enough free cash"
            ],
            [
              "ReserveStale",
              "LendingError::ReserveStale",
              "Reserve not refreshed in this slot"
            ]
          ]
        }
      },
      {
        "h": "How the cap is applied",
        "p": [
          "Reserve config includes a withdrawal cap with a capacity and an interval. The program tracks outflow in the current interval; if a withdrawal would push the total past the capacity, the instruction fails with WithdrawalCapReached before any liquidity moves. Capacities and intervals are set by risk managers and differ per reserve and market."
        ]
      },
      {
        "h": "What to do",
        "ol": [
          "Reduce the withdrawal amount to what fits in the current window.",
          "Wait for the interval to refresh and try again.",
          "Withdraw from another reserve or market for the same asset.",
          "If you used a full-withdraw button, try a partial withdrawal.",
          "Check the reserve status in the app before retrying.",
          "Contact Kamino if you need a large exit planned."
        ]
      },
      {
        "h": "Nothing moved",
        "p": [
          "Because the instruction failed its validation, no liquidity was transferred and your deposit stays intact in the reserve. Only the network fee for the failed transaction is spent. You can safely retry later with a smaller amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Kamino error 6064?",
        "a": "6064 is LendingError::WithdrawalCapReached, hex 0x17b0, with the message Withdrawal cap is reached. It fires when a withdrawal would exceed the reserve's configured withdrawal cap for the current interval."
      },
      {
        "q": "Why can't I withdraw when Kamino still shows available liquidity?",
        "a": "Available liquidity and the withdrawal cap are separate checks. The cap limits how much can leave within one interval even if the reserve holds cash; a large withdrawal can hit the cap while smaller withdrawals still work."
      },
      {
        "q": "Does WithdrawalCapReached mean my deposit is lost?",
        "a": "No. The transaction reverted before any liquidity moved, so your deposit remains in the reserve. Reduce the amount or wait for the next interval, then try again."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-kamino-lend-withdraw-liquidity-error.html",
        "t": "Why does Kamino Lend say 'Withdraw exceeds available liquidity' or fail to withdraw my deposit?",
        "d": "Kamino Lend lends your deposited SOL or USDC out to borrowers, so the reserve only holds the part that is not borrowed; a withdrawal larger…"
      },
      {
        "h": "/qa/solana-kamino-lend-deposit-limit-exceeded.html",
        "t": "Why does a Kamino Lend deposit fail with 'Cannot deposit above deposit limit'?",
        "d": "Kamino's lending program caps each reserve with a deposit limit (deposit_limit): when new total supply would exceed it, deposits return…"
      },
      {
        "h": "/qa/solana-kamino-lend-borrow-capacity-exceeded.html",
        "t": "Why can't I borrow on Kamino Lend even with enough collateral?",
        "d": "Kamino Lend (KLend) limits a borrow by the collateral's loan-to-value, the reserve's borrow cap and available liquidity, and the…"
      }
    ]
  }
];
