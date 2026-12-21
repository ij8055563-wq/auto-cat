#!/usr/bin/env node
/* =====================================================================
   Batch 32 (2026-12-21): one hundred crypto answers — EVM wallets,
   smart contracts and DeFi protocol errors: EIP-1193 provider codes,
   ethers/viem/foundry errors, Uniswap/Aave/Compound/Morpho reverts,
   OpenZeppelin and proxy errors, ERC-4337 EntryPoint codes, compiler and
   deployment limits, and Ethereum MEV infrastructure (MEV-Boost, PBS, relays).
   Wired into qa-pages.data.js (1300 -> 1400).

   Slugs use the single prefix crypto-evmdev-*, disjoint from the main 1100
   live answers and the sibling staged batches. Schema matches
   tools/qa-pages.batch21_crypto_2.js, batch23, batch24 and batch29.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-evmdev-wallet-4001-user-rejected-handle",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "How do I handle MetaMask error code 4001 (user rejected the request)?",
    "shortQ": "Code 4001 is the EIP-1193 error a wallet returns when the user rejects a request, such as declining a transaction, signature or connection. Catch it by checking error.code === 4001 (ethers v6 reports ACTION_REJECTED) and show a calm cancelled message. Do not retry automatically or loop the prompt; let the user initiate the action again.",
    "title": "MetaMask Error 4001: User Rejected the Request | AutoCat",
    "desc": "Wallet error 4001 means the user rejected the request in MetaMask or another EIP-1193 wallet. Detect the code, avoid automatic retries and show a cancelled state instead of an error.",
    "keywords": "metamask error 4001, user rejected request, EIP-1193 4001, ethers ACTION_REJECTED, wallet reject transaction handle",
    "lede": "Wallets following EIP-1193 share a small set of standard error codes. Code 4001 is the most common: the user closed or declined the wallet prompt. It is not a failure of your app or the network, and treating it like a crash or retrying the request produces a frustrating popup loop. Good dApp code catches 4001 quietly and resets the button to an idle state.",
    "short": [
      {
        "b": "It means the user said no.",
        "t": "The request was rejected at the wallet prompt; nothing was sent to the network."
      },
      {
        "b": "Check the error code.",
        "t": "Look for code 4001, including inside nested provider or cause objects in wrapped libraries."
      },
      {
        "b": "No automatic retry.",
        "t": "Show a cancelled state and let the user click again when ready."
      }
    ],
    "blocks": [
      {
        "h": "Catching 4001 in JavaScript",
        "p": [
          "Raw EIP-1193 providers reject with an object that has a code property. Libraries wrap errors, so check error.code, error.info?.error?.code or error.cause?.code. In ethers v6 the rejection surfaces with code ACTION_REJECTED, which corresponds to the same user rejection."
        ],
        "code": {
          "lines": [
            "try {",
            "  const tx = await signer.sendTransaction(txRequest);",
            "  await tx.wait();",
            "} catch (err) {",
            "  const code = err?.code ?? err?.info?.error?.code ?? err?.cause?.code;",
            "  if (code === 4001 || code === \"ACTION_REJECTED\") {",
            "    setStatus(\"cancelled by user\"); return;",
            "  }",
            "  throw err;",
            "}"
          ]
        }
      },
      {
        "h": "Where 4001 shows up",
        "p": [
          "It can happen on wallet connection (eth_requestAccounts), a personal or typed-data signature, a transaction send, a chain switch, or an add-token request. Each prompt cancellation returns the same code, so your handler should apply to all wallet interactions, not only to transactions."
        ],
        "table": {
          "head": [
            "Action",
            "When 4001 appears"
          ],
          "rows": [
            [
              "Connect wallet",
              "User closes the account permission prompt"
            ],
            [
              "Sign message or typed data",
              "User clicks reject in the signature prompt"
            ],
            [
              "Send transaction",
              "User rejects or closes the confirmation"
            ],
            [
              "Switch or add chain",
              "User declines the network prompt"
            ]
          ]
        }
      },
      {
        "h": "UX tips",
        "p": [
          "Distinguish user rejection from real errors in logs so monitoring does not flag normal cancellations. Keep the form values so the user can retry easily. If a multi-step flow needs several signatures, show which step was cancelled. Never auto-retry a rejected transaction in a loop, because it will just re-open the wallet prompt."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does MetaMask error 4001 mean?",
        "a": "The user rejected the request in the wallet prompt, whether that was a transaction, a signature or a connection request."
      },
      {
        "q": "What error code does ethers v6 give for user rejection?",
        "a": "ethers v6 reports code ACTION_REJECTED for the same 4001 user rejection condition."
      },
      {
        "q": "Should I retry automatically after 4001?",
        "a": "No. Re-prompting immediately is annoying and looks like a bug; return to an idle state and let the user start the action again."
      },
      {
        "q": "Can a library hide the 4001 code?",
        "a": "Yes. Some libraries wrap provider errors, so inspect nested cause, info and error fields for the code when the top-level code is missing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-4100-unauthorized-request.html",
        "t": "EIP-1193 error 4100 unauthorized",
        "d": "When the request was not authorized because accounts were never connected."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-accounts-empty-connect-required.html",
        "t": "Empty accounts array after connecting",
        "d": "Handling the case where a wallet is locked or not connected."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-call-exception-reason.html",
        "t": "ethers v6 CALL_EXCEPTION",
        "d": "The other common ethers error that is not a user rejection."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-4100-unauthorized-request",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "What does wallet provider error 4100 (unauthorized) mean?",
    "shortQ": "EIP-1193 code 4100 means the requested method or account is not authorized for this dApp yet. It usually appears when you call methods like eth_sendTransaction or eth_accounts returned no account because the user has not connected the wallet. Call eth_requestAccounts from a user gesture first, then retry.",
    "title": "EIP-1193 Error 4100: Unauthorized Account Request | AutoCat",
    "desc": "Wallet error 4100 means the dApp has not been authorized to call that method or use that account. Request accounts with eth_requestAccounts from a click, then re-check the permission.",
    "keywords": "wallet error 4100, EIP-1193 4100 unauthorized, metamask 4100, eth_requestAccounts unauthorized, provider unauthorized account",
    "lede": "EIP-1193 separates account discovery from authorization. The eth_accounts method returns accounts the user has already allowed, and if none are allowed it returns an empty array. Calling account-dependent methods such as eth_sendTransaction or eth_sign without that permission produces error 4100. The fix is to request permission explicitly with eth_requestAccounts, from a user click so the wallet shows a prompt.",
    "short": [
      {
        "b": "The dApp is not authorized.",
        "t": "The wallet has not granted this origin access to the requested method or account."
      },
      {
        "b": "Request accounts first.",
        "t": "Call eth_requestAccounts from a click, or connect through your wallet connector, then retry."
      },
      {
        "b": "eth_accounts is passive.",
        "t": "It only reports already-authorized accounts and never triggers a prompt."
      }
    ],
    "blocks": [
      {
        "h": "Triggering authorization correctly",
        "p": [
          "The request must come from a user gesture; wallets may ignore or reject calls made automatically on page load. After approval, the accounts array contains the selected account and remains available on later loads via eth_accounts. If the user locks MetaMask or revokes the site permission, later calls return 4100 again until reconnected."
        ],
        "code": {
          "lines": [
            "const accounts = await window.ethereum.request({ method: \"eth_accounts\" });",
            "if (accounts.length === 0) {",
            "  // only on a button click:",
            "  const [account] = await window.ethereum.request({ method: \"eth_requestAccounts\" });",
            "}",
            "// after connecting, build the signer/provider and retry the action"
          ]
        }
      },
      {
        "h": "Situations that look like 4100",
        "p": [
          "Connecting with one wallet connector but signing with a different provider, such as an injected provider on a different domain or iframe, can return 4100 because the origin is not the one the user authorized. Switching accounts in the wallet to an account the site did not see also matters: listen for accountsChanged and update your state instead of assuming the old account."
        ],
        "table": {
          "head": [
            "Situation",
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Calling sendTransaction before connect",
              "No authorized account",
              "Connect via eth_requestAccounts first"
            ],
            [
              "Auto-connect on page load",
              "Wallets often require a gesture",
              "Connect on button click"
            ],
            [
              "Wallet locked",
              "No accessible account",
              "Ask user to unlock wallet, then reconnect"
            ],
            [
              "Wrong provider instance",
              "Request sent to unauthorized origin or connector",
              "Use the same provider used for connection"
            ]
          ]
        }
      },
      {
        "h": "UX pattern",
        "p": [
          "Track connection state explicitly: disconnected, connecting, connected, and account or chain changed. If a request returns 4100, show a connect button instead of a generic failure. After connecting, replay the user's original intent, such as sending a prepared transaction, so they do not have to click through the form again."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does error 4100 mean in MetaMask or an EIP-1193 wallet?",
        "a": "The dApp is not authorized to use that method or account; most often no account has been connected for the current origin."
      },
      {
        "q": "How do I fix a 4100 error?",
        "a": "Call eth_requestAccounts from a user click to request permission, then retry the action with the returned account."
      },
      {
        "q": "What is the difference between eth_accounts and eth_requestAccounts?",
        "a": "eth_accounts passively returns already-authorized accounts and can be empty; eth_requestAccounts prompts the user for permission."
      },
      {
        "q": "Why do I get 4100 after locking MetaMask?",
        "a": "Locking or revoking the site permission clears the dApp's authorized account until it reconnects."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-4001-user-rejected-handle.html",
        "t": "Wallet error 4001 user rejected",
        "d": "Handling a declined request rather than a missing authorization."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-accounts-empty-connect-required.html",
        "t": "Empty accounts after connect",
        "d": "Diagnosing an empty account list when authorization is missing."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-provider-not-found-window-ethereum.html",
        "t": "window.ethereum not found",
        "d": "The provider missing entirely rather than unauthorized."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-4200-unsupported-method",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "Why does a wallet return error 4200 unsupported method?",
    "shortQ": "EIP-1193 code 4200 means the wallet provider does not support the RPC method you called, such as wallet_switchEthereumChain on an older wallet or eth_signTypedData_v4 on a limited provider. Feature-detect before calling, provide a fallback path, and avoid assuming every EIP-1193 provider implements every optional method.",
    "title": "EIP-1193 Error 4200: Unsupported Method | AutoCat",
    "desc": "Wallet error 4200 means the provider does not implement the requested method. Detect supported methods and provide fallbacks for optional calls such as chain switching or typed signatures.",
    "keywords": "wallet error 4200, EIP-1193 4200 unsupported method, metamask method not supported, wallet_switchEthereumChain unsupported, provider method not found",
    "lede": "EIP-1193 requires only a small core of methods such as eth_requestAccounts and eth_sendTransaction. Optional methods like wallet_switchEthereumChain, wallet_addEthereumChain, wallet_watchAsset and some signing methods are implemented by each wallet as it chooses. Calling one a provider does not implement returns code 4200, and the right response is a fallback, not a generic error.",
    "short": [
      {
        "b": "The provider lacks that method.",
        "t": "Your call asked for an optional RPC method this wallet or provider does not implement."
      },
      {
        "b": "Detect before calling.",
        "t": "Check provider capabilities or catch 4200 to choose an alternative flow."
      },
      {
        "b": "Offer a fallback.",
        "t": "For chain switching, ask the user to switch manually; for signatures, fall back to a compatible method."
      }
    ],
    "blocks": [
      {
        "h": "Common unsupported methods",
        "p": [
          "The list shifts as wallets add features. Older or non-MetaMask providers sometimes lack wallet_switchEthereumChain or wallet_addEthereumChain, mobile or hardware connectors may not support eth_signTypedData_v4, and some wallets reject newer watch-asset or permissions methods. When caught, 4200 is a clear signal to branch to the fallback."
        ],
        "table": {
          "head": [
            "Method",
            "Fallback when 4200"
          ],
          "rows": [
            [
              "wallet_switchEthereumChain",
              "Show chain details and ask the user to switch in wallet settings, then verify chainId"
            ],
            [
              "wallet_addEthereumChain",
              "Ask user to add the network manually and reload"
            ],
            [
              "eth_signTypedData_v4",
              "Use another supported typed data method or a different connector"
            ],
            [
              "wallet_watchAsset",
              "Provide the token address and instructions to add manually"
            ]
          ]
        }
      },
      {
        "h": "Handling 4200 in code",
        "p": [
          "Wrap optional calls and branch on code 4200. For connectors that expose a capabilities object, you can check before calling, but catching 4200 covers wallets that do not report capabilities. Avoid surfacing an unsupported-method error to users as a crash; convert it into an instruction they can follow."
        ],
        "code": {
          "lines": [
            "try {",
            "  await provider.request({ method: \"wallet_switchEthereumChain\", params: [{ chainId: \"0x89\" }] });",
            "} catch (e) {",
            "  if (e.code === 4200) {",
            "    // wallet does not support programmatic switching",
            "    showManualSwitchInstructions(\"Polygon (chainId 137)\");",
            "  } else if (e.code === 4902) {",
            "    await addChain(); // unknown chain, see 4902 page",
            "  } else throw e;",
            "}"
          ]
        }
      },
      {
        "h": "Testing across wallets",
        "p": [
          "Test your dApp in at least one mobile wallet and one extension wallet besides MetaMask, because 4200 is most often triggered by wallet-specific support gaps. WalletConnect connectors must use methods supported by the wallet app behind the session. Logging the method name with the 4200 error makes diagnosing support gaps much faster."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does wallet error 4200 mean?",
        "a": "The EIP-1193 provider does not support the RPC method you called; optional wallet methods vary by wallet implementation."
      },
      {
        "q": "Which methods commonly return 4200?",
        "a": "Optional ones such as wallet_switchEthereumChain, wallet_addEthereumChain, eth_signTypedData_v4 or wallet_watchAsset on wallets that do not implement them."
      },
      {
        "q": "How should an app react to 4200?",
        "a": "Use a fallback such as manual switch instructions or an alternative connector and method, instead of showing a crash."
      },
      {
        "q": "Is 4200 the same as 32601 method not found?",
        "a": "No. 32601 is a JSON-RPC method-not-found error from an RPC node; 4200 is the wallet-level unsupported method error from EIP-1193."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-4902-unrecognized-chain-add.html",
        "t": "Error 4902 unrecognized chain",
        "d": "The companion chain error when a wallet does not know the network."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-4901-chain-disconnected.html",
        "t": "Error 4901 chain disconnected",
        "d": "What to do when the wallet is not connected to the requested chain."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-chainchanged-event-handle.html",
        "t": "Handling chainChanged",
        "d": "Reacting when the user switches network manually."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-4900-disconnected-provider",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "What does provider error 4900 disconnected mean?",
    "shortQ": "EIP-1193 code 4900 means the provider is disconnected from all chains, usually because the wallet extension cannot reach its network, the WalletConnect session dropped, or the provider was closed. Show a reconnect option, check connectivity, re-establish the session and refresh chain state before retrying the request.",
    "title": "EIP-1193 Error 4900: Provider Disconnected | AutoCat",
    "desc": "Provider error 4900 means the wallet provider is disconnected from all chains. Reconnect the session, check network access and re-establish state before retrying the request.",
    "keywords": "provider error 4900, EIP-1193 4900 disconnected, metamask 4900, walletconnect disconnected provider, dapp provider disconnected",
    "lede": "Error 4900 is the EIP-1193 notification that the provider is not connected to any chain. Unlike 4901, which is about one specific chain, 4900 says the whole connection is down. The cause can be on the user side, such as a locked or offline wallet or a dropped mobile session, or on the transport side, such as a failed RPC or WalletConnect relay. Recovery means reconnecting and then re-reading chain ID and accounts.",
    "short": [
      {
        "b": "The provider is offline.",
        "t": "It is not connected to any chain, so no request can be routed."
      },
      {
        "b": "Reconnect the session.",
        "t": "For extensions, check the wallet or RPC; for WalletConnect, the session has to be re-established."
      },
      {
        "b": "Refresh chain state.",
        "t": "After reconnecting, re-read accounts and chainId before retrying the transaction."
      }
    ],
    "blocks": [
      {
        "h": "Common causes",
        "p": [
          "Browser extensions can hit 4900 when the wallet's built-in RPC is unreachable, when the extension was updated and needs a reload, or when the user is on a restricted network. Mobile and WalletConnect sessions disconnect when the app is closed, the relay connection drops or the session expires. Hardware wallets routed through a bridge can disconnect if the bridge is closed."
        ],
        "table": {
          "head": [
            "Setup",
            "Likely cause",
            "Recovery"
          ],
          "rows": [
            [
              "Browser extension",
              "Wallet RPC unreachable or extension reloaded",
              "Check network, reload page, approve reconnect"
            ],
            [
              "WalletConnect",
              "Relay or session dropped",
              "Re-init connector and pair again"
            ],
            [
              "Hardware wallet bridge",
              "Bridge closed or locked",
              "Reopen bridge, unlock device"
            ],
            [
              "Injected provider in iframe",
              "Provider blocked in iframe context",
              "Use the top-level page provider"
            ]
          ]
        }
      },
      {
        "h": "Recovering in code",
        "p": [
          "Catch 4900, switch your UI to a disconnected state, and offer a reconnect action. For WalletConnect or similar connectors, call their disconnect and reconnect methods so stale sessions are cleaned up. After reconnecting, re-run the usual connection bootstrapping: request accounts, read chain ID, and refresh balances and allowances before letting the user send again."
        ],
        "code": {
          "lines": [
            "provider.on(\"disconnect\", () => setDisconnected(true));",
            "try {",
            "  await sendTx();",
            "} catch (e) {",
            "  if (e.code === 4900) { setDisconnected(true); showReconnect(); return; }",
            "  throw e;",
            "}"
          ]
        }
      },
      {
        "h": "Distinguishing 4900 from other errors",
        "p": [
          "4900 is about the provider link; 4901 means connected to some chain but not the requested one; 4001 is user rejection; 32603 is an RPC internal error from a connected provider. If the error occurs only for one RPC call while other reads work, it may be an RPC error rather than 4900; check the provider's disconnect events to confirm the session actually dropped."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does error 4900 mean?",
        "a": "The EIP-1193 provider is disconnected from all chains, so it cannot route any request until reconnected."
      },
      {
        "q": "How do I fix a 4900 error?",
        "a": "Reconnect the wallet session, check network connectivity and extension status, then refresh accounts and chainId before retrying."
      },
      {
        "q": "Is 4900 the same as 4901?",
        "a": "No. 4900 means disconnected from all chains; 4901 means the provider is not connected to the specific chain requested."
      },
      {
        "q": "Why does WalletConnect show 4900?",
        "a": "The mobile session or relay connection dropped, so the connector must be reset and paired again."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-4901-chain-disconnected.html",
        "t": "Error 4901 chain disconnected",
        "d": "When the provider is connected but not to the chain you requested."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-4001-user-rejected-handle.html",
        "t": "Error 4001 user rejected",
        "d": "The user-declined error that is easy to confuse with disconnects."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-provider-not-found-window-ethereum.html",
        "t": "Provider not found",
        "d": "When there is no injected provider at all."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-4901-chain-disconnected",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "What does provider error 4901 chain disconnected mean?",
    "shortQ": "EIP-1193 code 4901 means the provider is not connected to the chain you requested, even though it may be connected to another chain. It usually appears after the user switches networks or when a dApp on the wrong chain calls a chain-specific method. Listen for chainChanged, prompt a switch to the expected chain and retry.",
    "title": "EIP-1193 Error 4901: Chain Disconnected | AutoCat",
    "desc": "Provider error 4901 means the wallet is not connected to the requested chain. Detect the current chainId, prompt wallet_switchEthereumChain or ask the user to switch, then retry the request.",
    "keywords": "provider error 4901, EIP-1193 4901 chain disconnected, metamask wrong network 4901, chain disconnected fix, dapp chain mismatch",
    "lede": "4901 is the chain-specific sibling of 4900. The provider link is alive, but the chain the request targets is not connected. This is common when a user changes network in the wallet or opens a dApp configured for a chain the wallet has not enabled. Handling it well means comparing the wallet's current chainId with your app's required chain before each sensitive action and offering a switch button.",
    "short": [
      {
        "b": "Wrong network for the request.",
        "t": "The provider is not connected to the chain you asked about, so switch its network or add the chain first."
      },
      {
        "b": "Check chainId.",
        "t": "Compare eth_chainId with the expected chain before sending transactions."
      },
      {
        "b": "Prompt a switch.",
        "t": "Call wallet_switchEthereumChain and retry after the chainChanged event."
      }
    ],
    "blocks": [
      {
        "h": "A pre-flight chain check",
        "p": [
          "Read the chain ID as a hex string and compare it to the chain your app expects. If they differ, show the network name and a switch button. After the wallet switches it emits chainChanged; re-create providers or signers bound to the old chain if your library requires it, then let the user retry."
        ],
        "code": {
          "lines": [
            "const expected = \"0x89\"; // Polygon 137",
            "const current = await provider.request({ method: \"eth_chainId\" });",
            "if (current !== expected) {",
            "  await provider.request({ method: \"wallet_switchEthereumChain\", params: [{ chainId: expected }] });",
            "  return; // wait for chainChanged, then retry the action",
            "}"
          ]
        }
      },
      {
        "h": "Why 4901 appears",
        "p": [
          "User changed networks in MetaMask while your page was open. Your app was built for one chain but the wallet is on another. A multi-chain provider requires an explicit chain target for a call, or a WalletConnect session was approved only for a different chain. In all these cases the wallet rejects the request with 4901."
        ],
        "table": {
          "head": [
            "Cause",
            "Detection",
            "Fix"
          ],
          "rows": [
            [
              "User switched network",
              "chainChanged event or eth_chainId mismatch",
              "Show switch prompt"
            ],
            [
              "App is chain-locked",
              "chainId differs from config",
              "Block outdated action, prompt switch"
            ],
            [
              "Wallet does not know the chain",
              "4902 instead of 4901",
              "Add the chain with wallet_addEthereumChain"
            ],
            [
              "Provider does not support the chain",
              "Switch fails",
              "Offer an alternative network or manual instructions"
            ]
          ]
        }
      },
      {
        "h": "Library-specific notes",
        "p": [
          "ethers v6 attaches the network to a BrowserProvider and throws NETWORK_ERROR when it changes; recreate the provider or call getNetwork to refresh. viem reads the chain from the client and needs the wallet chain to match. wagmi exposes useChainId and useSwitchChain hooks that update your UI from chainChanged events."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does error 4901 mean?",
        "a": "The EIP-1193 provider is not connected to the chain the request targets, often because the user is on a different network."
      },
      {
        "q": "How do I fix a 4901 error?",
        "a": "Check the current chainId, prompt wallet_switchEthereumChain to the required chain, wait for chainChanged and retry."
      },
      {
        "q": "What is the difference between 4901 and 4902?",
        "a": "4901 is chain disconnected for a known chain; 4902 means the wallet does not recognize the chain ID at all and needs the chain added."
      },
      {
        "q": "Why does ethers throw NETWORK_ERROR after a network switch?",
        "a": "The provider was bound to the old chain; recreate it or refresh its network before sending again."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-chainchanged-event-handle.html",
        "t": "Handling the chainChanged event",
        "d": "How to react when the user switches chains."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-4902-unrecognized-chain-add.html",
        "t": "Error 4902 unrecognized chain",
        "d": "Adding a chain the wallet does not know yet."
      },
      {
        "h": "/qa/crypto-evmdev-viem-chain-mismatch-wallet.html",
        "t": "viem chain mismatch with wallet",
        "d": "Checking chain configuration in a viem client."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-4902-unrecognized-chain-add",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "What does error 4902 unrecognized chain mean, and how do I add the chain?",
    "shortQ": "EIP-1193 code 4902 means the wallet does not have the chain you tried to switch to. Handle it by calling wallet_addEthereumChain with the chain parameters (hex chainId, name, RPC URLs, native currency, block explorer URLs), then call wallet_switchEthereumChain again. Validate chain IDs and RPC URLs carefully because the user sees these details as the network's identity.",
    "title": "EIP-1193 Error 4902: Unrecognized Chain ID | AutoCat",
    "desc": "Wallet error 4902 means the chain has not been added to the wallet. Call wallet_addEthereumChain with chainId, name, RPC URL, currency and explorer, then switch to it.",
    "keywords": "error 4902 unrecognized chain, wallet_addEthereumChain, metamask add network 4902, wallet_switchEthereumChain 4902, EIP-3085 add ethereum chain",
    "lede": "Wallets ship with a handful of networks. When your dApp asks to switch to a chain the wallet has never configured, it returns 4902. The EIP-3085 method wallet_addEthereumChain lets the dApp propose the chain parameters, which the wallet shows to the user for approval. After the user approves, switch again to complete the flow.",
    "short": [
      {
        "b": "The wallet lacks that network.",
        "t": "4902 is returned when switching to a chain unknown to the wallet."
      },
      {
        "b": "Add it with wallet_addEthereumChain.",
        "t": "Pass all chain fields in the EIP-3085 format the wallet expects."
      },
      {
        "b": "Switch again afterward.",
        "t": "Some wallets switch automatically after adding; others need a second switch call."
      }
    ],
    "blocks": [
      {
        "h": "Adding a chain after 4902",
        "p": [
          "Catch 4902 from wallet_switchEthereumChain, then call wallet_addEthereumChain with the chain ID in hex, a human name, at least one HTTPS RPC URL, the native currency symbol and decimals, and block explorer URLs. The wallet displays these to the user; make sure they are accurate and the RPC is reputable."
        ],
        "code": {
          "lines": [
            "const polygon = {",
            "  chainId: \"0x89\", chainName: \"Polygon\",",
            "  nativeCurrency: { name: \"POL\", symbol: \"POL\", decimals: 18 },",
            "  rpcUrls: [\"https://polygon-rpc.com\"],",
            "  blockExplorerUrls: [\"https://polygonscan.com\"]",
            "};",
            "try {",
            "  await provider.request({ method: \"wallet_switchEthereumChain\", params: [{ chainId: polygon.chainId }] });",
            "} catch (e) {",
            "  if (e.code === 4902) await provider.request({ method: \"wallet_addEthereumChain\", params: [polygon] });",
            "  else throw e;",
            "}"
          ]
        }
      },
      {
        "h": "Well-known chain IDs in hex",
        "p": [
          "Chain IDs are decimal numbers in EIP-155 but hex strings in EIP-1193 wallet calls. A wrong hex value causes the wrong network to open or an error. Always verify on a chain list and use the chain's official RPC for user-facing config."
        ],
        "table": {
          "head": [
            "Network",
            "Decimal",
            "Hex"
          ],
          "rows": [
            [
              "Ethereum Mainnet",
              "1",
              "0x1"
            ],
            [
              "BNB Smart Chain",
              "56",
              "0x38"
            ],
            [
              "Polygon",
              "137",
              "0x89"
            ],
            [
              "Optimism",
              "10",
              "0xa"
            ],
            [
              "Arbitrum One",
              "42161",
              "0xa4b1"
            ],
            [
              "Base",
              "8453",
              "0x2105"
            ]
          ]
        }
      },
      {
        "h": "Caveats",
        "p": [
          "Not all wallets support wallet_addEthereumChain; some return 4200, so provide manual instructions as fallback. Some wallets ignore RPC URLs you pass and use their own for known chains. If the user rejects adding the chain, that returns 4001; treat it as a cancellation. Changing the RPC URL of an already added chain requires a separate update flow and is not done by EIP-3085 alone."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does error 4902 mean?",
        "a": "The wallet does not recognize the chain ID you tried to switch to, because that network has not been added to the wallet."
      },
      {
        "q": "How do I add a chain in MetaMask from a dApp?",
        "a": "Call wallet_addEthereumChain with the EIP-3085 chain parameters after catching 4902, then call wallet_switchEthereumChain again."
      },
      {
        "q": "What fields does wallet_addEthereumChain require?",
        "a": "A hex chainId, chainName, nativeCurrency (name, symbol, decimals), rpcUrls array and blockExplorerUrls array."
      },
      {
        "q": "Why is my chain ID hex value wrong?",
        "a": "Chain IDs are decimal in EIP-155 but 0x-prefixed hex in wallet calls; convert carefully, for example 137 is 0x89."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-4901-chain-disconnected.html",
        "t": "Error 4901 chain disconnected",
        "d": "Connected to the wrong chain rather than missing the chain entirely."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-chainchanged-event-handle.html",
        "t": "Handling chainChanged",
        "d": "Reacting when the wallet moves to a new chain after adding it."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-4200-unsupported-method.html",
        "t": "Error 4200 unsupported method",
        "d": "Wallets that do not support programmatic chain switching."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-32603-internal-json-rpc",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "Why does MetaMask show Internal JSON-RPC error -32603?",
    "shortQ": "MetaMask's -32603 internal JSON-RPC error is a catch-all for failures inside the wallet or its RPC, such as insufficient funds for gas times price plus value, gas estimation failure, a nonce conflict, or the wallet's RPC endpoint being down. Look at the nested error message and data fields and the transaction parameters before assuming a contract bug.",
    "title": "MetaMask Internal JSON-RPC Error -32603 Causes | AutoCat",
    "desc": "MetaMask error -32603 is an internal JSON-RPC failure that often wraps insufficient funds, gas estimation failure or a flaky wallet RPC. Read nested error data and validate transaction fields.",
    "keywords": "metaMask -32603, internal json-rpc error metamask, -32603 insufficient funds, metamask gas estimation failed, ethers UNKNOWN_ERROR -32603",
    "lede": "JSON-RPC reserves -32603 for internal errors, and MetaMask uses it whenever something inside the wallet or its upstream RPC fails without a more specific code. The top-level message is unhelpful, but the error object usually has nested details such as a revert reason, a funds check message or a network failure. Checking those fields and simulating the transaction first usually identifies the real issue.",
    "short": [
      {
        "b": "It is a catch-all error.",
        "t": "MetaMask uses -32603 when the wallet or its RPC fails without a specific error code."
      },
      {
        "b": "Read nested fields.",
        "t": "Inspect err.data, err.originalError or err.info.error.message for the real cause."
      },
      {
        "b": "Check funds, gas and nonce.",
        "t": "Insufficient funds, failed gas estimation and nonce conflicts are the most common hidden causes."
      }
    ],
    "blocks": [
      {
        "h": "Common underlying causes",
        "p": [
          "Insufficient funds for gas plus value is frequently wrapped as -32603 when the user has not enough native token for the fee. A contract that reverts during gas estimation or execution can also surface here if MetaMask cannot decode the revert. A stuck pending transaction can cause nonce conflicts, and a failing wallet RPC endpoint produces internal errors on otherwise valid requests."
        ],
        "table": {
          "head": [
            "Hidden cause",
            "Clue in error or behavior"
          ],
          "rows": [
            [
              "Insufficient funds for fee",
              "Message mentions funds, gas * price + value"
            ],
            [
              "Revert during gas estimation",
              "estimateGas fails or originalError has revert data"
            ],
            [
              "Nonce too low or pending tx",
              "Previous transaction stuck; nonce mismatch message"
            ],
            [
              "Wallet RPC down",
              "Reads and other calls fail too"
            ],
            [
              "Gas limit too low",
              "Out of gas or intrinsic gas error from node"
            ]
          ]
        }
      },
      {
        "h": "Diagnosing it",
        "p": [
          "Before asking the wallet to send, call estimateGas or simulate the call with your RPC and show a readable error. If estimation passes, compare balance against gasLimit times maxFeePerGas plus value. Check pending nonce with eth_getTransactionCount and clear stuck transactions by speeding up or cancelling in the wallet."
        ],
        "code": {
          "lines": [
            "try {",
            "  await signer.sendTransaction(tx);",
            "} catch (e) {",
            "  console.log(e.code, e.message, e.data?.message, e.originalError?.data, e.info?.error);",
            "  // -32603 often carries the real reason in one of these nested fields",
            "}"
          ]
        }
      },
      {
        "h": "Reducing it",
        "p": [
          "Estimate gas locally and pass gasLimit with a margin so MetaMask does not fail its own estimate. Keep a small native balance buffer for fees. Use a reliable RPC configured in the wallet when the default endpoint is flaky, and show the nested revert message in your UI to help users understand a contract rejection rather than a generic internal error."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does MetaMask error -32603 mean?",
        "a": "An internal JSON-RPC error from the wallet or its RPC; it is a catch-all whose real cause is usually in nested error fields."
      },
      {
        "q": "Why does -32603 say insufficient funds?",
        "a": "MetaMask wraps the funds check failure, meaning the account cannot cover value plus gas at the suggested fee, as an internal error."
      },
      {
        "q": "How do I find the real reason behind -32603?",
        "a": "Inspect data, originalError and info.error fields for a revert reason or message, and simulate the transaction with estimateGas."
      },
      {
        "q": "Is -32603 a contract bug?",
        "a": "Not necessarily. It can come from funds, gas, nonce or wallet RPC issues; only after ruling those out should you suspect contract logic."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-32000-invalid-input-gas.html",
        "t": "RPC error -32000 gas errors",
        "d": "More specific gas and nonce errors from the node."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-insufficient-funds-code.html",
        "t": "ethers v6 insufficient funds",
        "d": "How ethers identifies the funds error behind a generic failure."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-4001-user-rejected-handle.html",
        "t": "Error 4001 user rejected",
        "d": "The other common MetaMask error that is not an RPC failure."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-32700-parse-error",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "Why does a JSON-RPC request fail with -32700 parse error?",
    "shortQ": "JSON-RPC error -32700 means the server could not parse the request body as JSON. In dApp code it typically comes from sending a malformed body, wrong content type, BigInt values that break JSON.stringify, or passing an object where the provider expects a JSON string. Serialize with safe bigint handling and check headers and method parameters.",
    "title": "JSON-RPC -32700: Parse Error on a dApp Request | AutoCat",
    "desc": "JSON-RPC -32700 parse error means the request body was not valid JSON. Common causes in dApps are BigInt serialization, wrong headers or malformed params sent to an RPC or wallet provider.",
    "keywords": "json-rpc -32700 parse error, parse error ethereum rpc, JSON.stringify BigInt rpc, metamask parse error, invalid json body fetch rpc",
    "lede": "Before an RPC node or wallet can process a method call it must parse the request as JSON. Error -32700 is returned when that parsing fails. When using a library like ethers or viem you rarely see it because the library serializes requests correctly. It appears mostly when code calls fetch directly against an RPC URL or when custom serialization produces invalid JSON.",
    "short": [
      {
        "b": "The body was not valid JSON.",
        "t": "The server could not parse the request at all, so the method never ran."
      },
      {
        "b": "BigInt breaks JSON.stringify.",
        "t": "Passing bigint values throws or produces invalid JSON unless you convert them to hex or strings."
      },
      {
        "b": "Check headers and shape.",
        "t": "Use Content-Type: application/json and include jsonrpc, id, method and params."
      }
    ],
    "blocks": [
      {
        "h": "Correct raw JSON-RPC request",
        "p": [
          "A JSON-RPC 2.0 request is an object with jsonrpc \"2.0\", an id, a method and a params array. Sending a bare array, a string with trailing commas, or a body missing quotes produces -32700. Using a fetch wrapper that JSON.stringify's the body after converting bigint to hex avoids the problem."
        ],
        "code": {
          "lines": [
            "const body = JSON.stringify({",
            "  jsonrpc: \"2.0\", id: 1, method: \"eth_getBalance\",",
            "  params: [address, \"latest\"],",
            "  // never put BigInt here: use \"0x\" + value.toString(16)",
            "});",
            "const res = await fetch(RPC_URL, { method: \"POST\", headers: { \"Content-Type\": \"application/json\" }, body });"
          ]
        }
      },
      {
        "h": "Typical causes in dApps",
        "p": [
          "Serializing objects containing bigint throws a TypeError in JSON.stringify, and some custom replacers output invalid tokens. Passing a transaction object with undefined or function values or with hex strings missing 0x can confuse serializers. Sending params as an object instead of an array, or calling a provider's request method with a non-serializable value like a signer or contract object, also yields errors at the transport layer."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "BigInt in body",
              "Convert to hex string or decimal string before stringify"
            ],
            [
              "Wrong content type",
              "Send Content-Type: application/json"
            ],
            [
              "Nested quotes mishandled",
              "Build objects and call JSON.stringify once"
            ],
            [
              "Undefined or function fields",
              "Strip them before sending"
            ],
            [
              "Params not an array",
              "Use params: [...] for JSON-RPC"
            ]
          ]
        }
      },
      {
        "h": "When it comes from a library call",
        "p": [
          "If your provider library surfaces -32700, it may be forwarding custom request arguments that are not serializable. Use the library's typed methods for transactions and use provider.request only with plain JSON-RPC params. Log the exact body you send when debugging against a raw RPC; many providers show the offending request in their dashboard."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does -32700 parse error mean?",
        "a": "The JSON-RPC server could not parse the request body as valid JSON, so no method was executed."
      },
      {
        "q": "Why does JSON.stringify fail with BigInt in RPC calls?",
        "a": "JSON has no bigint type; convert bigint values to hex strings or decimal strings before serializing."
      },
      {
        "q": "Is -32700 the same as invalid params -32602?",
        "a": "No. -32700 means the JSON itself was malformed; -32602 means the JSON was valid but the method parameters were wrong."
      },
      {
        "q": "Which libraries avoid this?",
        "a": "ethers and viem serialize RPC requests correctly; -32700 mostly occurs with manual fetch calls or custom serializers."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-bad-data-hex-decode.html",
        "t": "ethers v6 bad data hex decode",
        "d": "Data encoding issues that surface in the client rather than the RPC."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-32603-internal-json-rpc.html",
        "t": "Error -32603 internal JSON-RPC",
        "d": "A server-side failure distinct from a parse error."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-32000-invalid-input-gas.html",
        "t": "Error -32000 invalid input or gas",
        "d": "Valid JSON but invalid transaction fields."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-32000-invalid-input-gas",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "What does RPC error -32000 invalid input or gas error mean?",
    "shortQ": "Error -32000 is a generic server error used by Ethereum nodes for invalid input or transaction rejection, including gas limit too low, gas required exceeds allowance, nonce too low, already known, replacement transaction underpriced and intrinsic gas too low. Read the message text and the node data field, then fix gas, nonce or fee parameters and simulate again.",
    "title": "EVM RPC Error -32000: Invalid Input or Gas | AutoCat",
    "desc": "RPC error -32000 on Ethereum covers invalid input and gas-related rejections: gas too low, nonce too low, already known, underpriced replacement. Fix transaction parameters based on the message.",
    "keywords": "rpc error -32000, invalid input gas error, gas required exceeds allowance, intrinsic gas too low, nonce too low -32000, replacement transaction underpriced",
    "lede": "Ethereum nodes use the -32000 code for a wide band of server-side rejections. For transactions, it commonly signals a problem with gas or nonce: the gas limit is below what the transaction needs, the account cannot afford the gas at the current fee, or the nonce conflicts with a pending or mined transaction. The human-readable message and data field distinguish the exact case.",
    "short": [
      {
        "b": "Check the message text.",
        "t": "The node names the exact problem: gas too low, nonce too low, already known and so on."
      },
      {
        "b": "Gas errors need estimation.",
        "t": "Run estimateGas and add a margin; also verify the account can pay value plus gas."
      },
      {
        "b": "Nonce and replacement errors.",
        "t": "Refresh the pending nonce and adjust fee for replacement transactions."
      }
    ],
    "blocks": [
      {
        "h": "Common -32000 messages and fixes",
        "p": [
          "Nodes such as Geth return -32000 with these familiar messages. Treating each one as a different case is important: raising gas when the issue is a nonce wastes time, and bumping the fee when the account is simply short of funds does not help."
        ],
        "table": {
          "head": [
            "Message",
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "intrinsic gas too low",
              "Gas limit below 21000 or below data cost",
              "Estimate gas and raise the limit"
            ],
            [
              "gas required exceeds allowance",
              "Gas limit below simulated usage",
              "Use estimateGas with a buffer"
            ],
            [
              "insufficient funds for gas * price + value",
              "Balance cannot cover fee and value",
              "Reduce amount or add native token"
            ],
            [
              "nonce too low",
              "Nonce already used or pending tx exists",
              "Refresh nonce with the pending tag"
            ],
            [
              "already known",
              "Identical transaction already in mempool",
              "Wait or check the existing hash"
            ],
            [
              "replacement transaction underpriced",
              "Replacement fee below the required bump",
              "Bump fee by at least the node's replacement percentage"
            ]
          ]
        },
        "code": {
          "lines": [
            "try {",
            "  const hash = await walletClient.sendTransaction(tx);",
            "} catch (e) {",
            "  console.log(e.message, e.data); // -32000 message names the exact rejection",
            "}"
          ]
        }
      },
      {
        "h": "How to estimate gas correctly",
        "p": [
          "Estimate against the same state and from the same sender that will send the transaction, then add a margin for state changes between estimation and execution. For contracts that revert only for some callers, estimation fails with the revert reason instead of -32000; fix the contract reason first. Also remember EIP-1559 transactions have both maxFeePerGas and maxPriorityFeePerGas, and a low max fee produces a 'max fee per gas less than block base fee' style error."
        ]
      },
      {
        "h": "When -32000 means node issue",
        "p": [
          "Some -32000 errors are infrastructure problems, such as 'header not found', 'missing trie node' or 'state not available' on pruned or archive requests. If the same transaction works on another RPC or after a retry, the node was behind or missing state rather than your transaction being wrong. Use a reliable provider or retry with backoff for those cases."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Ethereum RPC error -32000 mean?",
        "a": "A generic node error for invalid input or rejected requests; for transactions it usually points to gas, fee, nonce or funds problems."
      },
      {
        "q": "How do I fix 'intrinsic gas too low'?",
        "a": "Estimate gas for the transaction and set a gas limit above the intrinsic cost (21000 for simple transfers) plus execution gas."
      },
      {
        "q": "What does 'replacement transaction underpriced' mean?",
        "a": "You tried to replace a pending transaction with a fee too close to the original; raise maxFeePerGas and maxPriorityFeePerGas by at least the node's required bump."
      },
      {
        "q": "Is -32000 always my transaction's fault?",
        "a": "No. Errors like missing trie node or header not found indicate the RPC node is behind or pruned; retry on another node."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-replacement-underpriced.html",
        "t": "ethers v6 replacement underpriced",
        "d": "Handling fee bump errors when replacing a transaction."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-32603-internal-json-rpc.html",
        "t": "MetaMask -32603 internal error",
        "d": "How the wallet wraps gas and funds failures."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-32005-limit-exceeded.html",
        "t": "RPC error -32005 limit exceeded",
        "d": "Node limits on queries and request volume."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-32005-limit-exceeded",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "What does RPC error -32005 limit exceeded mean?",
    "shortQ": "Error -32005 means the RPC node refused the request because it exceeded a limit: too many results for a log or block query, a block range that is too large, or a rate limit on requests. Narrow the range, paginate, filter by topic and address, and back off or move to a higher-tier provider if the rate limit persists.",
    "title": "EVM RPC Error -32005: Limit Exceeded | AutoCat",
    "desc": "JSON-RPC -32005 limit exceeded means the node's query or rate limit blocked the request, common with eth_getLogs range limits. Paginate logs, narrow ranges and back off on rate limits.",
    "keywords": "rpc error -32005, limit exceeded ethereum rpc, eth_getLogs query returned more than 10000 results, rpc rate limit backoff, infura limit exceeded -32005",
    "lede": "Public and hosted Ethereum RPC nodes enforce limits to stay healthy. A -32005 response usually means one of two things: the query would return more data than allowed, most often eth_getLogs over a large block range, or your request rate for the period is over the plan. Unlike invalid input errors, the request itself is valid and will succeed with a smaller scope or after a pause.",
    "short": [
      {
        "b": "Query too large or too frequent.",
        "t": "The node's result limit or rate limit blocked an otherwise valid request."
      },
      {
        "b": "Narrow log queries.",
        "t": "Use smaller block ranges, topic and address filters, and paginate results."
      },
      {
        "b": "Back off and upgrade.",
        "t": "Add exponential backoff on retries and use a provider plan sized for your request rate."
      }
    ],
    "blocks": [
      {
        "h": "Paginating eth_getLogs",
        "p": [
          "Providers cap the number of blocks and results for eth_getLogs. Request a range in smaller chunks, filter by contract address and event topic so indexes reduce results, and move the range forward as each chunk returns. For very active contracts, a few hundred to a few thousand blocks per call is typical; adapt to the provider's documented limit."
        ],
        "code": {
          "lines": [
            "for (let from = startBlock; from <= endBlock; from += chunk) {",
            "  const to = Math.min(from + chunk - 1, endBlock);",
            "  const logs = await provider.getLogs({ address, topics: [eventTopic], fromBlock: from, toBlock: to });",
            "  // on -32005 reduce chunk and retry with backoff",
            "}"
          ]
        }
      },
      {
        "h": "How limits differ by provider",
        "p": [
          "Free tiers generally have low request-per-second limits, smaller log ranges and fewer archive requests. Some providers return -32005 for 'query returned more than N results' and others return a custom error with similar meaning. If your requests are batched JSON-RPC arrays, one oversized request can cause the whole batch to fail, so split batches and check per-call limits."
        ],
        "table": {
          "head": [
            "Limit type",
            "Symptom",
            "Fix"
          ],
          "rows": [
            [
              "eth_getLogs result cap",
              "Query returned more than N results",
              "Reduce block range and add filters"
            ],
            [
              "eth_getLogs block range cap",
              "Log response size or block range exceeded",
              "Chunk the range"
            ],
            [
              "Requests per second",
              "Many calls rejected during bursts",
              "Backoff, queue, buy higher rate"
            ],
            [
              "Batch size or payload",
              "Large eth_call batches rejected",
              "Split batch requests"
            ]
          ]
        }
      },
      {
        "h": "Resilient indexing",
        "p": [
          "Treat -32005 as a retryable error: halve the range or wait with exponential backoff and jitter, and keep track of where you are so re-running resumes from the last processed block. Deduplicate events by block number and log index because retries can overlap. Monitor error rates by endpoint and fail over to a secondary provider when rate limits persist."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does RPC error -32005 mean?",
        "a": "The request exceeded a node limit, either too many results or block range for a query like eth_getLogs, or a rate limit on requests."
      },
      {
        "q": "How do I fix -32005 on eth_getLogs?",
        "a": "Reduce the block range, add address and topic filters, paginate the results and retry with backoff."
      },
      {
        "q": "Is -32005 a permanent error?",
        "a": "No. The request is valid; it succeeds with a smaller scope or after waiting, unless the provider's limit is too low for your usage."
      },
      {
        "q": "Why do batched requests fail with -32005?",
        "a": "One request in the batch exceeds a limit and some providers fail the whole batch; split batches and respect per-call limits."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-32000-invalid-input-gas.html",
        "t": "RPC error -32000 invalid input",
        "d": "Errors caused by invalid transaction parameters rather than limits."
      },
      {
        "h": "/qa/crypto-evmdev-foundry-cast-send-gas-estimate-fail.html",
        "t": "cast send gas estimation failure",
        "d": "Another frequent RPC-side failure during transaction sending."
      },
      {
        "h": "/qa/crypto-evmdev-viem-contract-function-reverted-decode.html",
        "t": "Decoding contract revert errors",
        "d": "Telling contract reverts apart from RPC limit errors."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-provider-not-found-window-ethereum",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet SDK",
    "question": "Why is window.ethereum undefined when my dApp loads?",
    "shortQ": "No injected wallet provider is present in that browser context: the extension is not installed, is disabled, or the page is open in a browser without EIP-1193 injection such as some mobile browsers. Guard against undefined, offer an install link or WalletConnect fallback, and use EIP-6963 or wallet discovery to find multiple wallets.",
    "title": "window.ethereum Is Undefined: Detecting a Wallet | AutoCat",
    "desc": "window.ethereum is undefined when no injected EVM wallet is available. Detect providers safely, handle mobile browsers and iframes, and offer install or WalletConnect fallbacks.",
    "keywords": "window.ethereum undefined, ethereum provider not found, metamask not detected dapp, EIP-6963 discover providers, no injected wallet",
    "lede": "Browser extensions such as MetaMask inject an EIP-1193 provider at <code>window.ethereum</code>. If that property is undefined, no extension has injected into the page: the user may not have a wallet installed, may have disabled the extension for this site, or may be on a browser or in-app browser that injects a different provider or none at all. Calling methods on undefined crashes the page, so dApps must detect and guide.",
    "short": [
      {
        "b": "No provider was injected.",
        "t": "The wallet extension is missing, disabled for the site or unsupported in that browser."
      },
      {
        "b": "Check before use.",
        "t": "Guard with typeof window.ethereum !== \"undefined\" and show a connect-with-wallet fallback."
      },
      {
        "b": "Mobile needs WalletConnect.",
        "t": "Mobile browsers rarely inject window.ethereum, so offer WalletConnect or deep links."
      }
    ],
    "blocks": [
      {
        "h": "Safe detection and fallback",
        "p": [
          "Wrap access to window.ethereum in a check. If absent, show a message with links to install a wallet extension and a WalletConnect option for mobile users. In iframes and sandboxed embeds, injections may be blocked; detect that the page is framed and suggest opening in the top-level tab."
        ],
        "code": {
          "lines": [
            "const hasProvider = typeof window !== \"undefined\" && typeof window.ethereum !== \"undefined\";",
            "if (!hasProvider) {",
            "  showInstallAndWalletConnectOptions();",
            "} else {",
            "  const accounts = await window.ethereum.request({ method: \"eth_requestAccounts\" });",
            "}"
          ]
        }
      },
      {
        "h": "Multiple wallets and EIP-6963",
        "p": [
          "When several extensions inject, they compete for window.ethereum and the last one may win. EIP-6963 defines a discovery event so dApps can list all installed wallets with icons and names. Libraries such as wagmi and RainbowKit use EIP-6963 plus wallet connectors to show a proper wallet picker, which also improves the no-provider case."
        ],
        "table": {
          "head": [
            "Environment",
            "Provider availability"
          ],
          "rows": [
            [
              "Desktop Chrome with MetaMask",
              "window.ethereum injected"
            ],
            [
              "Desktop without any wallet extension",
              "undefined"
            ],
            [
              "Mobile browser",
              "Usually undefined; use WalletConnect or deep link"
            ],
            [
              "In-app browser",
              "Provider may be injected by the host app or absent"
            ],
            [
              "Iframe dApp",
              "Injection may be restricted by the browser or wallet"
            ]
          ]
        }
      },
      {
        "h": "Why detection must happen on the client",
        "p": [
          "During server-side rendering or static generation window is undefined; touching window.ethereum at module load time crashes the build. Check inside useEffect or on user interaction in React and similar frameworks. Also do not cache a missing provider forever: a user may install a wallet and refresh, so re-check after load and on focus."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is window.ethereum undefined?",
        "a": "No injected wallet provider exists in that page context: the extension is not installed or enabled, or the browser does not support injection."
      },
      {
        "q": "How do I detect an EVM wallet safely?",
        "a": "Check typeof window.ethereum !== \"undefined\" in client-side code and offer install or WalletConnect options when it is missing."
      },
      {
        "q": "What is EIP-6963?",
        "a": "A standard event-based discovery mechanism that lets dApps list multiple installed wallet providers instead of relying only on the single window.ethereum property."
      },
      {
        "q": "Why does it work on desktop but not mobile?",
        "a": "Mobile browsers usually do not inject providers; connect through WalletConnect or a wallet app's in-app browser instead."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-accounts-empty-connect-required.html",
        "t": "Empty accounts array before connect",
        "d": "Provider exists but returns no accounts until you request them."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-4100-unauthorized-request.html",
        "t": "Error 4100 unauthorized",
        "d": "Provider exists but the dApp lacks account permission."
      },
      {
        "h": "/qa/crypto-evmdev-wagmi-hydration-ssr-disconnected.html",
        "t": "Wagmi SSR hydration mismatch",
        "d": "Window access issues during server-side rendering."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-accounts-empty-connect-required",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet SDK",
    "question": "Why does eth_accounts return an empty array before eth_requestAccounts?",
    "shortQ": "By EIP-1193 design, eth_accounts only returns accounts the user has already authorized for the current origin and returns an empty array otherwise, without showing a prompt. Call eth_requestAccounts from a user action to request access. Treat an empty array as disconnected and offer a connect button rather than an error.",
    "title": "eth_accounts Empty Until eth_requestAccounts | AutoCat",
    "desc": "eth_accounts returns an empty array until the user authorizes the origin via eth_requestAccounts. That is normal EIP-1193 behaviour; treat it as disconnected and prompt on a user click.",
    "keywords": "eth_accounts empty array, eth_accounts vs eth_requestAccounts, metamask accounts empty, EIP-1193 accounts, dapp connect accounts empty",
    "lede": "A common confusion for new dApp developers is that calling eth_accounts on page load returns [] even though MetaMask is installed and the user is logged in. That is intentional privacy: wallets do not reveal accounts to sites the user has not connected. eth_requestAccounts is the only method that triggers the permission prompt, and it must be called from a user gesture.",
    "short": [
      {
        "b": "Empty means not connected.",
        "t": "eth_accounts returns only already-authorized accounts; an empty array means this site has no permission yet."
      },
      {
        "b": "Request access explicitly.",
        "t": "Call eth_requestAccounts on a click to show the wallet prompt and get accounts."
      },
      {
        "b": "Do not prompt on load.",
        "t": "Automatic prompts on page load are ignored or rejected by wallets and annoy users."
      }
    ],
    "blocks": [
      {
        "h": "The correct connection flow",
        "p": [
          "On page load, call eth_accounts passively to see if the user was already connected from a previous visit. If it returns accounts, restore the connection silently and listen for events. If it is empty, show a Connect Wallet button; the click handler calls eth_requestAccounts, which shows the prompt and returns the chosen accounts."
        ],
        "code": {
          "lines": [
            "// passive check on load",
            "const existing = await provider.request({ method: \"eth_accounts\" });",
            "if (existing.length === 0) setDisconnected();",
            "// user click",
            "async function connect() {",
            "  const accounts = await provider.request({ method: \"eth_requestAccounts\" });",
            "  setAccount(accounts[0]);",
            "}"
          ]
        }
      },
      {
        "h": "When it can become empty again",
        "p": [
          "The user can lock the wallet, disconnect the site in wallet settings, switch to an account the site is not allowed to see, or clear permissions. In those cases accountsChanged fires with an empty array or later eth_accounts returns empty. Always update your UI from these events rather than assuming a connection persists forever."
        ],
        "table": {
          "head": [
            "State",
            "eth_accounts result"
          ],
          "rows": [
            [
              "First visit, not yet connected",
              "[]"
            ],
            [
              "User previously approved the site",
              "[account] on page load"
            ],
            [
              "User disconnected site or locked wallet",
              "[]"
            ],
            [
              "User switched to a different account",
              "New account array and accountsChanged event"
            ]
          ]
        }
      },
      {
        "h": "Library behaviour",
        "p": [
          "Libraries such as wagmi expose a reconnect step that uses eth_accounts passively and a connect step that uses eth_requestAccounts or the connector's flow. With ethers v6, BrowserProvider.send(\"eth_requestAccounts\", []) is the typical connect call. Do not treat an empty eth_accounts response as a wallet error; it is the normal unauthenticated state."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does eth_accounts return an empty array?",
        "a": "The user has not authorized this site to see their accounts yet; eth_accounts is passive and returns only already-authorized accounts."
      },
      {
        "q": "What is the difference between eth_accounts and eth_requestAccounts?",
        "a": "eth_accounts quietly returns authorized accounts or an empty array; eth_requestAccounts prompts the user for permission and returns the selected accounts."
      },
      {
        "q": "Can I call eth_requestAccounts on page load?",
        "a": "Wallets usually require a user gesture and may ignore or reject automatic prompts; call it from a click handler."
      },
      {
        "q": "Why did my connected wallet suddenly return empty?",
        "a": "The user locked the wallet, disconnected the site, revoked permissions or switched accounts; listen to accountsChanged to update state."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-4100-unauthorized-request.html",
        "t": "Error 4100 unauthorized request",
        "d": "What happens when you call account methods without permission."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-provider-not-found-window-ethereum.html",
        "t": "window.ethereum undefined",
        "d": "When there is no provider to call at all."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-chainchanged-event-handle.html",
        "t": "Handling wallet events",
        "d": "Updating state when accounts or chains change."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-chainchanged-event-handle",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet SDK",
    "question": "How do I handle chainChanged and accountsChanged events correctly?",
    "shortQ": "Subscribe to the provider's chainChanged and accountsChanged events and update your app state from them rather than polling. On accountsChanged, switch the signer to the new account or clear state if the array is empty. On chainChanged, treat the value as a hex chain ID string, rebuild any chain-bound provider or signer, or simply reload the page as MetaMask recommends.",
    "title": "Handling chainChanged and accountsChanged in a dApp | AutoCat",
    "desc": "Handle EIP-1193 chainChanged and accountsChanged events to keep signers, balances and UI in sync. Treat chainChanged as hex, refresh chain-bound providers and handle empty accounts as disconnect.",
    "keywords": "chainchanged event, accountschanged event, metamask chainChanged reload, EIP-1193 events, wallet account changed dapp",
    "lede": "Wallets can change the active account or network at any time from the wallet UI. EIP-1193 notifies dApps through events on the provider. If your app ignores them, it keeps showing the old account or sends transactions on the wrong chain. Reacting to both events, disposing listeners on unmount and re-fetching balances and chain-specific data when they fire keeps state consistent.",
    "short": [
      {
        "b": "Listen on the provider.",
        "t": "Use provider.on(\"chainChanged\", ...) and provider.on(\"accountsChanged\", ...) and remove listeners when done."
      },
      {
        "b": "Empty accounts means disconnect.",
        "t": "When accountsChanged fires with [], reset the session and show the connect screen."
      },
      {
        "b": "Chain ID is a hex string.",
        "t": "Compare chainChanged values as hex or convert with Number(BigInt(chainId)); refresh providers on change."
      }
    ],
    "blocks": [
      {
        "h": "Subscribing and reacting",
        "p": [
          "The payload of chainChanged is a hex chain ID string such as \"0x89\". MetaMask recommends reloading the page on chain change to avoid stale data, though well-structured apps can rebuild their provider and refetch instead. accountsChanged passes an array of addresses; when the user picks another account or disconnects, you must replace the signer or clear state."
        ],
        "code": {
          "lines": [
            "provider.on(\"accountsChanged\", (accounts) => {",
            "  if (accounts.length === 0) return disconnect();",
            "  setAccount(accounts[0]);",
            "});",
            "provider.on(\"chainChanged\", (chainIdHex) => {",
            "  const chainId = Number(BigInt(chainIdHex));",
            "  setChainId(chainId);",
            "  // recreate provider/signer bound to the new chain and refetch data",
            "});",
            "// cleanup on unmount: provider.removeListener(\"chainChanged\", handler)"
          ]
        }
      },
      {
        "h": "Why stale providers break",
        "p": [
          "Ethers v6 BrowserProvider caches the network it first saw; after a chain switch, calls can throw NETWORK_ERROR until you create a new BrowserProvider or call getNetwork again. viem clients are configured with a chain and refuse or misroute when the wallet is on a different one. Rebuild the client or trigger a refresh after chainChanged."
        ],
        "table": {
          "head": [
            "Event",
            "Payload",
            "Required action"
          ],
          "rows": [
            [
              "accountsChanged",
              "Array of addresses, possibly empty",
              "Update signer or disconnect"
            ],
            [
              "chainChanged",
              "Hex chain ID string",
              "Update chain config, rebuild provider, refetch data"
            ],
            [
              "disconnect",
              "Error object",
              "Mark disconnected, offer reconnect"
            ],
            [
              "connect",
              "Connect info with chainId",
              "Mark connected to that chain"
            ]
          ]
        }
      },
      {
        "h": "Framework patterns",
        "p": [
          "In React, register listeners in an effect that depends on the provider and remove them in cleanup; do not add a new listener on every render. wagmi and similar hooks subscribe for you and expose useAccount and useChainId. Regardless of framework, treat accountsChanged and chainChanged as the source of truth for wallet-dependent UI."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does chainChanged pass?",
        "a": "A hex chain ID string such as \"0x1\" or \"0x89\"; convert it to a number with BigInt or Number if your app compares decimal IDs."
      },
      {
        "q": "What should I do when accountsChanged fires with an empty array?",
        "a": "Treat it as a disconnect: clear the signer and show the connect UI."
      },
      {
        "q": "Why do my calls fail after the user switches networks?",
        "a": "Libraries bind a provider to the chain they first saw; recreate the provider or refresh its network after chainChanged."
      },
      {
        "q": "Should I reload the page on chainChanged?",
        "a": "MetaMask historically recommended a reload to avoid stale state; it is still a safe option if your app does not fully reset chain-bound state."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-4901-chain-disconnected.html",
        "t": "Error 4901 chain disconnected",
        "d": "What happens when the chain does not match the request."
      },
      {
        "h": "/qa/crypto-evmdev-viem-chain-mismatch-wallet.html",
        "t": "viem chain mismatch with wallet",
        "d": "Detecting and fixing chain mismatch in a viem client."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-accounts-empty-connect-required.html",
        "t": "Empty accounts before connect",
        "d": "Why accountsChanged can be empty after a wallet reset."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-ledger-metamask-open-app-error",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "Why does MetaMask say the Ledger app is closed or the device is locked?",
    "shortQ": "MetaMask is connected to a Ledger hardware wallet, but the Ledger must be unlocked, the Ethereum app must be open on the device and contract data or blind signing may need to be enabled for contract interactions. Close other apps on the device, use the USB cable or update firmware, and retry the transaction after opening the Ethereum app.",
    "title": "MetaMask Ledger: Open the Ethereum App First | AutoCat",
    "desc": "MetaMask Ledger errors about a locked device or closed app are fixed by unlocking the Ledger, opening the Ethereum app, enabling blind signing for contracts and keeping the bridge connected.",
    "keywords": "metamask ledger app closed, ledger device locked metamask, ledger ethereum app open, metamask ledger blind signing, hardware wallet connection error metamask",
    "lede": "When you send from a MetaMask account backed by a Ledger hardware wallet, the transaction is signed on the device. MetaMask calls the Ledger through its bridge or WebHID and forwards the signing request to the Ethereum app on the device. If the device is locked, the Ethereum app is not the active app, or the bridge connection dropped, MetaMask reports that the Ledger app is closed or the device is locked, and the transaction does not proceed.",
    "short": [
      {
        "b": "Unlock the device.",
        "t": "Enter your PIN on the Ledger and open the Ethereum app, because a locked device cannot sign a request."
      },
      {
        "b": "Open the Ethereum app.",
        "t": "The Ethereum app must be the active app on the device, not the dashboard or another coin app."
      },
      {
        "b": "Enable contract data.",
        "t": "For ERC-20 transfers or contracts, enable blind signing or contract data in the Ethereum app settings."
      }
    ],
    "blocks": [
      {
        "h": "Step-by-step fix",
        "p": [
          "Connect the Ledger by cable, unlock it, open the Ethereum app and keep it on screen while signing. For contract calls or ERC-20 approvals, open the Ethereum app settings and enable blind signing (older firmware called it contract data) so the device can display and approve contract operations. Close any other wallet app that may be holding the device connection."
        ],
        "table": {
          "head": [
            "Error or symptom",
            "Fix"
          ],
          "rows": [
            [
              "Device locked",
              "Unlock with PIN and keep it unlocked during signing"
            ],
            [
              "App is closed",
              "Open the Ethereum app on the device"
            ],
            [
              "Blind signing disabled",
              "Enable blind signing / contract data in the Ethereum app settings"
            ],
            [
              "Device not recognized",
              "Reconnect USB, check bridge or browser HID permissions"
            ],
            [
              "Wrong address shown",
              "Confirm the account's derivation path and address in MetaMask"
            ]
          ]
        }
      },
      {
        "h": "Address and derivation path",
        "p": [
          "A hardware account in MetaMask corresponds to a specific derivation path such as m/44'/60'/0'/0/0. If the Ledger is initialized with a different recovery phrase or passphrase than the one you used before, the address list shown on the device differs from the account you expect. Verify the address shown on the Ledger screen matches the MetaMask account before confirming."
        ]
      },
      {
        "h": "Bridge and connection issues",
        "p": [
          "Older MetaMask setups use the Ledger Live bridge app while newer Chrome versions can use WebHID directly. Make sure only one method is active; having Ledger Live open while MetaMask uses WebHID, or vice versa, can cause connection conflicts. Update Ledger firmware, the Ethereum app and MetaMask extension to current versions if the device is recognized but requests keep failing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does MetaMask say the Ledger app is closed?",
        "a": "The Ledger is locked or the Ethereum app is not the active app on the device; unlock it and open Ethereum before signing."
      },
      {
        "q": "What is blind signing on Ledger?",
        "a": "An Ethereum app setting that allows signing contract transactions whose details the device cannot fully decode; it is required for many ERC-20 and DeFi interactions."
      },
      {
        "q": "Is it safe to enable blind signing?",
        "a": "It reduces what the device can display for verification, so enable it only while you trust the dApp and consider turning it off when not doing contract transactions."
      },
      {
        "q": "Why is my Ledger not detected by MetaMask?",
        "a": "Check the cable and USB permissions, make sure only one bridge method is in use, and update the firmware, Ethereum app and MetaMask."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-4001-user-rejected-handle.html",
        "t": "Error 4001 user rejected",
        "d": "A device rejection also surfaces as a user rejected request."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-provider-not-found-window-ethereum.html",
        "t": "window.ethereum undefined",
        "d": "MetaMask provider missing entirely rather than device errors."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-already-processing-request.html",
        "t": "Request already pending",
        "d": "When a previous Ledger prompt is still open in MetaMask."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wallet-already-processing-request",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Wallet Errors",
    "question": "Why does MetaMask say a request is already pending?",
    "shortQ": "MetaMask allows only one open request prompt at a time; the error 'Already processing eth_requestAccounts' or similar appears when a previous request is still awaiting user action. Check the MetaMask popup, approve or reject the open prompt, disable your connect button while a request is pending, and never fire multiple connection requests at once.",
    "title": "MetaMask Already Processing: Pending Request Lock | AutoCat",
    "desc": "MetaMask returns an already processing error when a previous request prompt is still open. Resolve the pending prompt, guard your buttons against double clicks and avoid overlapping requests.",
    "keywords": "metamask already processing, already processing eth_requestAccounts, metamask request already pending, metamask popup stuck, dapp connect called twice",
    "lede": "EIP-1193 wallets funnel prompts through a single UI channel. While a request is open, MetaMask will not open another one and rejects new requests with a message that a request is already being processed. This usually comes from UI bugs: double-clicked connect buttons, multiple components calling connect on mount, or retry logic that fires again before the user answers the first prompt.",
    "short": [
      {
        "b": "Only one prompt can be open.",
        "t": "MetaMask rejects new requests while an earlier one is waiting for the user."
      },
      {
        "b": "Resolve the open prompt.",
        "t": "Open MetaMask, approve or reject the pending request, then try again."
      },
      {
        "b": "Guard your UI.",
        "t": "Disable the button while connecting and avoid multiple automatic requests on page load."
      }
    ],
    "blocks": [
      {
        "h": "Preventing overlapping requests",
        "p": [
          "Track a pending flag per wallet interaction and keep the button disabled until the promise settles. Do not call eth_requestAccounts from multiple components independently; centralize connection logic in one place. If a request hangs because the popup was closed improperly, asking the user to reload the page usually clears the wallet's in-memory lock."
        ],
        "code": {
          "lines": [
            "let connecting = false;",
            "async function connect() {",
            "  if (connecting) return;",
            "  connecting = true;",
            "  try {",
            "    const accounts = await window.ethereum.request({ method: \"eth_requestAccounts\" });",
            "    setAccount(accounts[0]);",
            "  } finally { connecting = false; }",
            "}"
          ]
        }
      },
      {
        "h": "Why it happens in frameworks",
        "p": [
          "React StrictMode runs effects twice in development, so an effect that requests accounts on mount fires two requests. Using a library connector (wagmi, RainbowKit, ethers) avoids most of this because the connector manages connection state. If you use a custom flow, ensure auto-connect only calls passive eth_accounts, which does not open a prompt, and only call eth_requestAccounts on an explicit click."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Double-clicked connect button",
              "Disable button while pending"
            ],
            [
              "Multiple components calling connect",
              "Centralize connection logic"
            ],
            [
              "StrictMode double effect",
              "Use passive eth_accounts on mount, prompt on click"
            ],
            [
              "Previous popup never closed",
              "Approve or reject it in the wallet, or reload the page"
            ],
            [
              "Retry loop after a timeout",
              "Wait for the promise to settle before retrying"
            ]
          ]
        }
      },
      {
        "h": "If the prompt seems stuck",
        "p": [
          "Open the MetaMask extension or app and check for an open request popup; on mobile, open MetaMask's notification or request list. Rejecting the stale request releases the lock so your next click can prompt fresh. If MetaMask itself is frozen, lock and unlock the wallet or restart the browser extension; no on-chain state is affected because the request never reached the network."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'Already processing eth_requestAccounts' mean?",
        "a": "MetaMask already has an open request waiting for the user and will not open a second prompt until it is resolved."
      },
      {
        "q": "How do I fix the already processing error?",
        "a": "Answer or reject the pending MetaMask prompt, disable duplicate connect calls in your dApp, and reload the page if the prompt is stuck."
      },
      {
        "q": "Why does it happen only in development?",
        "a": "React StrictMode runs effects twice, which can trigger two connection requests on mount; use passive checks on mount and prompt on click."
      },
      {
        "q": "Does this error mean a transaction was sent?",
        "a": "No. It is a wallet UI lock that occurs before any request is approved, so no transaction or signature is produced."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-4001-user-rejected-handle.html",
        "t": "Error 4001 user rejected",
        "d": "The result when the user answers the pending prompt by rejecting."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-accounts-empty-connect-required.html",
        "t": "Empty accounts before connect",
        "d": "Why passive eth_accounts is safe to call on mount."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-ledger-metamask-open-app-error.html",
        "t": "MetaMask Ledger device errors",
        "d": "Hardware prompts that can stay open and block new requests."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ethers-v6-missing-revert-data",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ethers.js",
    "question": "Why does ethers throw 'missing revert data' on a failed call?",
    "shortQ": "ethers v6 throws 'missing revert data' when an eth_call or estimateGas failed but the RPC returned no revert bytes to decode. Common causes are calling an address with no contract code, a revert with no reason string, out-of-gas during simulation, a wrong ABI or a node that does not return revert data. Check contract existence, simulate with explicit gas and read the nested error.",
    "title": "ethers v6 missing revert data: Decode CALL_EXCEPTION | AutoCat",
    "desc": "ethers v6 missing revert data means the call failed without revert bytes to decode. Check the contract exists, the ABI and args match, and the node returns revert reasons for eth_call.",
    "keywords": "ethers v6 missing revert data, CALL_EXCEPTION missing revert data, ethers estimateGas missing revert data, contract call failed no revert data, ethers v6 revert reason",
    "lede": "When a contract call reverts, Solidity typically returns encoded revert data containing an error message. ethers decodes it and reports a reason. If the node returns an error without that data, ethers v6 surfaces 'missing revert data' inside a CALL_EXCEPTION or UNPREDICTABLE_GAS_LIMIT error. The revert still happened; you just have to dig into the nested error or reproduce the failure in another way.",
    "short": [
      {
        "b": "The call reverted with no data.",
        "t": "The RPC returned an error but no revert bytes for ethers to decode."
      },
      {
        "b": "Check the basics first.",
        "t": "Address has code, ABI matches the contract, arguments and sender are correct."
      },
      {
        "b": "Read nested error fields.",
        "t": "error.info.error, error.data and error.transaction give the node's raw message."
      }
    ],
    "blocks": [
      {
        "h": "Common reasons for missing revert data",
        "p": [
          "Calling an address that has no contract code returns empty output, which ethers treats as a failure. A Solidity require without a message or a custom error the ABI does not know produces revert data that may not decode into a reason. Simulation with an implicit gas limit that is too low can run out of gas without revert data. Some RPC providers omit revert reasons for eth_call unless tracing is enabled."
        ],
        "table": {
          "head": [
            "Cause",
            "How to confirm"
          ],
          "rows": [
            [
              "No contract at address",
              "getCode(address) returns 0x"
            ],
            [
              "Wrong ABI or function args",
              "Compare selector with contract ABI"
            ],
            [
              "Revert without reason",
              "Custom error or require without string"
            ],
            [
              "Out of gas in simulation",
              "Pass explicit gasLimit and retry eth_call"
            ],
            [
              "Node omits revert data",
              "Try another RPC or use debug_traceCall"
            ]
          ]
        },
        "code": {
          "lines": [
            "try {",
            "  await contract.someFunction(args);",
            "} catch (e) {",
            "  console.log(e.code, e.shortMessage);",
            "  console.log(e.info?.error?.message, e.info?.error?.data);",
            "  console.log(e.transaction);",
            "}"
          ]
        }
      },
      {
        "h": "Getting better diagnostics",
        "p": [
          "Call the function statically or with an explicit gas limit on a node that supports eth_call with revert data. If you have the ABI, try decoding e.data with interface.parseError. For deeper debugging, use a trace RPC (debug_traceCall, trace_call) or a tool like Foundry cast call against a mainnet fork, which often prints the actual revert reason."
        ]
      },
      {
        "h": "Handling it in UI",
        "p": [
          "Do not show raw 'missing revert data' to users. Show a friendly failure and include the shortMessage or the nested message when available. If the failure happens only in gas estimation, the transaction might still succeed with an explicit gas limit, but you should be careful: increasing gas blindly can send a transaction that reverts on chain and costs fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'missing revert data' mean in ethers v6?",
        "a": "The call failed but the RPC returned no revert bytes for ethers to decode, so it cannot produce a revert reason."
      },
      {
        "q": "Why would an eth_call have no revert data?",
        "a": "The address may have no code, the contract may revert without a reason, the simulation may run out of gas, or the RPC provider may omit revert data."
      },
      {
        "q": "How do I get the real revert reason?",
        "a": "Read nested error fields, pass an explicit gas limit, try another RPC, decode e.data with interface.parseError, or use a trace or local fork simulation."
      },
      {
        "q": "Can I just set a higher gas limit and send?",
        "a": "Only if you understand the cause; if the contract truly reverts, the transaction will fail on chain and still cost gas."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-call-exception-reason.html",
        "t": "Reading CALL_EXCEPTION reason and data",
        "d": "How to decode revert reasons when data is present."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-unpredictable-gas-limit.html",
        "t": "UNPREDICTABLE_GAS_LIMIT",
        "d": "Estimation failures that often carry the same missing-data issue."
      },
      {
        "h": "/qa/crypto-evmdev-viem-contract-function-reverted-decode.html",
        "t": "Decoding contract revert errors in viem",
        "d": "The viem equivalent for reading revert details."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ethers-v6-call-exception-reason",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ethers.js",
    "question": "How do I read the revert reason from an ethers v6 CALL_EXCEPTION?",
    "shortQ": "Catch the error and read error.reason for the decoded Error string, error.data for the raw hex revert data and error.revert for a decoded custom error when the ABI knows it. Use the contract interface's parseError on error.data to decode Panic or custom errors, and inspect error.info.error for the node's raw message.",
    "title": "ethers v6 CALL_EXCEPTION: reason and data Fields | AutoCat",
    "desc": "ethers v6 CALL_EXCEPTION carries reason, data, revert and info fields. Decode Error(string), Panic(uint256) and custom errors from error.data with the contract interface.",
    "keywords": "ethers v6 CALL_EXCEPTION reason, error.data decode revert, interface.parseError ethers v6, solidity custom error decode ethers, ethers revert reason",
    "lede": "In ethers v6 a reverted contract call throws an error with code CALL_EXCEPTION. The error object is richer than a plain message: reason holds the decoded revert string, data holds the raw revert bytes as hex, revert holds a decoded custom error when the interface knows its ABI, and info holds the underlying JSON-RPC error. Learning these fields makes error handling precise.",
    "short": [
      {
        "b": "reason is the string message.",
        "t": "For require(false, \"message\") errors, error.reason contains the decoded message."
      },
      {
        "b": "data is the raw revert hex.",
        "t": "Window 4 bytes is the selector: 0x08c379a0 Error(string), 0x4e487b71 Panic(uint256) or a custom error."
      },
      {
        "b": "Use interface.parseError.",
        "t": "Decode data into a typed error object using the contract's ABI."
      }
    ],
    "blocks": [
      {
        "h": "Reading the error fields",
        "p": [
          "With an ABI that includes custom errors, ethers decodes them into error.revert, with name and args. Standard errors are shown in reason or shortMessage. Always log the full error at debug level while showing a friendly message to users."
        ],
        "code": {
          "lines": [
            "try {",
            "  await contract.connect(signer).swap(amount);",
            "} catch (e) {",
            "  if (e.code === \"CALL_EXCEPTION\") {",
            "    console.log(\"reason\", e.reason);",
            "    console.log(\"data\", e.data);",
            "    console.log(\"revert\", e.revert?.name, e.revert?.args);",
            "    if (e.data) console.log(\"parsed\", contract.interface.parseError(e.data));",
            "  }",
            "}"
          ]
        }
      },
      {
        "h": "Decoding revert data manually",
        "p": [
          "Revert data starts with a 4-byte selector. The standard Error(string) selector is 0x08c379a0; Panic(uint256) is 0x4e487b71; anything else is either a custom error in the contract's ABI or raw data. An interface built from the contract ABI can parse the selector and return the error name and arguments."
        ],
        "table": {
          "head": [
            "Selector",
            "Meaning"
          ],
          "rows": [
            [
              "0x08c379a0",
              "Error(string) from require with message or revert string"
            ],
            [
              "0x4e487b71",
              "Panic(uint256) with a panic code such as 0x11 or 0x12"
            ],
            [
              "Other 4 bytes",
              "Custom error defined in the contract ABI"
            ],
            [
              "No data",
              "Revert without reason, out of gas or missing code at address"
            ]
          ]
        }
      },
      {
        "h": "Common usage errors",
        "p": [
          "If e.revert is undefined and e.reason is null, the ABI used by the contract object may not include the custom error definitions, so rebuild the interface with the full ABI (including errors) or parse e.data against the verified ABI. Sometimes e.data is absent because the RPC omitted it; in that case look at e.info.error for the raw provider message or retry on another node."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get the revert reason in ethers v6?",
        "a": "Catch the CALL_EXCEPTION and read error.reason for decoded strings, error.revert for decoded custom errors and error.data for the raw revert hex."
      },
      {
        "q": "How do I decode a custom error in ethers v6?",
        "a": "Call contract.interface.parseError(error.data) with an interface that includes the error definition, or read error.revert when ethers has already decoded it."
      },
      {
        "q": "What is error.data in ethers v6?",
        "a": "The raw hex revert data returned by the node, starting with the 4-byte error selector and followed by encoded arguments."
      },
      {
        "q": "Why is error.reason null?",
        "a": "The revert may be a custom error or Panic rather than an Error(string), or the ABI lacks the error definition and the RPC did not return a reason."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-missing-revert-data.html",
        "t": "ethers v6 missing revert data",
        "d": "When the call fails with no revert bytes to decode at all."
      },
      {
        "h": "/qa/crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51.html",
        "t": "Solidity panic codes",
        "d": "How to read Panic(uint256) codes like 0x11 and 0x12."
      },
      {
        "h": "/qa/crypto-evmdev-viem-contract-function-reverted-decode.html",
        "t": "vmiem revert decoding",
        "d": "Decoding the same errors with viem."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ethers-v6-unpredictable-gas-limit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ethers.js",
    "question": "Why does ethers throw UNPREDICTABLE_GAS_LIMIT?",
    "shortQ": "UNPREDICTABLE_GAS_LIMIT means ethers' automatic gas estimation failed, usually because the transaction would revert during simulation, or the account lacks balance or allowance, or the RPC returned an error. Read error.error or error.info for the revert reason, fix the underlying cause, and only pass an explicit gasLimit when you understand the risk.",
    "title": "ethers UNPREDICTABLE_GAS_LIMIT: Estimate Gas Failed | AutoCat",
    "desc": "ethers UNPREDICTABLE_GAS_LIMIT happens when estimateGas fails for a transaction, often due to a revert, allowance or balance issue. Inspect the nested error and simulate before sending.",
    "keywords": "ethers UNPREDICTABLE_GAS_LIMIT, estimateGas failed ethers v6, ethers gas estimation error, UNPREDICTABLE_GAS_LIMIT reason, ethers v6 gasLimit override",
    "lede": "Before sending a transaction ethers calls estimateGas to set a safe gas limit. If the contract would revert, the sender lacks the required balance or allowance, or the node rejects the simulation, the estimate fails and ethers throws UNPREDICTABLE_GAS_LIMIT. The nested error usually contains the real reason, so this error is actually a helpful pre-flight check.",
    "short": [
      {
        "b": "Gas estimation failed.",
        "t": "The transaction simulation did not succeed, so ethers cannot determine a gas limit."
      },
      {
        "b": "Read the nested cause.",
        "t": "error.error or error.info.error often holds the revert reason or insufficient funds message."
      },
      {
        "b": "Do not blindly override.",
        "t": "Passing gasLimit hides the error; fix allowance, balance or contract preconditions first."
      }
    ],
    "blocks": [
      {
        "h": "Diagnosing the underlying failure",
        "p": [
          "Common causes are missing ERC-20 allowance for a router, insufficient token or native balance, the transaction arriving before an earlier approval finalized, a slippage limit that fails on current reserves, or a contract pause. The nested error may be a revert string, custom error data or a node message such as insufficient funds."
        ],
        "table": {
          "head": [
            "Nested message",
            "Likely cause"
          ],
          "rows": [
            [
              "ERC20: insufficient allowance",
              "Approve router to spend tokens first"
            ],
            [
              "ERC20: transfer amount exceeds balance",
              "Token balance too low"
            ],
            [
              "insufficient funds for gas",
              "Native token balance cannot cover fees"
            ],
            [
              "Slippage / price impact revert",
              "Slippage tolerance too tight or pool changed"
            ],
            [
              "Pausable: paused / frozen market",
              "Contract paused for this action"
            ]
          ]
        },
        "code": {
          "lines": [
            "try {",
            "  await contract.someMethod(args);",
            "} catch (e) {",
            "  console.log(e.code); // UNPREDICTABLE_GAS_LIMIT",
            "  console.log(e.error?.reason || e.info?.error?.message || e.error?.data);",
            "}"
          ]
        }
      },
      {
        "h": "When to set gasLimit manually",
        "p": [
          "Some valid transactions cannot be estimated reliably because they depend on state that changes in the same or previous block, or on msg.sender balance changes inside the call. In those cases, providing an explicit gasLimit from a successful simulation or a safe upper bound is legitimate, but you should simulate the transaction first with eth_call and a gas limit to confirm it succeeds. Otherwise you risk paying for a failed transaction."
        ]
      },
      {
        "h": "Libraries and retries",
        "p": [
          "ethers v6 throws this error before a transaction is signed, so no funds are spent. Retrying automatically without fixing the cause will repeat the same failure. In a UI, translate the decoded reason into an action for the user, such as an Approve button when allowance is insufficient."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does UNPREDICTABLE_GAS_LIMIT mean in ethers?",
        "a": "ethers could not estimate gas because the transaction simulation failed, typically due to a revert, missing allowance or balance issue."
      },
      {
        "q": "How do I find the reason behind it?",
        "a": "Inspect error.error, error.info.error or error.data for the revert reason or node message before trying again."
      },
      {
        "q": "Can I just set a gasLimit to bypass the error?",
        "a": "Only if you have confirmed the transaction succeeds with that gas limit through simulation; otherwise it may revert on chain and still cost fees."
      },
      {
        "q": "Was any fee spent when this error was thrown?",
        "a": "No. Estimation happens before signing and sending, so no transaction was broadcast."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-missing-revert-data.html",
        "t": "Missing revert data in ethers v6",
        "d": "When estimation fails without a decodable reason."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "Uniswap V3 slippage check revert",
        "d": "A common swap failure that shows up as a gas estimation error."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-insufficient-funds-code.html",
        "t": "ethers INSUFFICIENT_FUNDS",
        "d": "The fee plus value balance error."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ethers-v6-insufficient-funds-code",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ethers.js",
    "question": "What does ethers INSUFFICIENT_FUNDS mean when sending a transaction?",
    "shortQ": "INSUFFICIENT_FUNDS means the account balance cannot cover the transaction value plus the maximum possible gas cost at the fee settings ethers uses. ethers v6 checks conservatively using maxFeePerGas times gasLimit plus value. Reduce the amount, lower fees appropriately or add native token to the account.",
    "title": "ethers INSUFFICIENT_FUNDS: Fee Plus Value | AutoCat",
    "desc": "ethers v6 throws INSUFFICIENT_FUNDS when balance is below value plus gasLimit times maxFeePerGas. Check value, gas limit and fee settings before resending.",
    "keywords": "ethers INSUFFICIENT_FUNDS, insufficient funds for gas price value, ethers v6 insufficient funds, metamask insufficient funds gas fee, evm balance gas plus value",
    "lede": "Before broadcasting, ethers v6 estimates or accepts a gas limit and fee values and checks that the sender's balance covers the value being sent plus the worst-case fee. For EIP-1559 transactions that worst case uses maxFeePerGas times gasLimit. If the check fails it throws an error with code INSUFFICIENT_FUNDS and a shortMessage like 'insufficient funds for gas * price + value'.",
    "short": [
      {
        "b": "Balance is below value plus max fee.",
        "t": "ethers reserves gasLimit times maxFeePerGas plus the value in the balance check."
      },
      {
        "b": "Value may actually be affordable.",
        "t": "A high maxFeePerGas or generous gasLimit can push the check over the balance even when the real fee would be lower."
      },
      {
        "b": "Fix amount, gas or funding.",
        "t": "Send less, tighten gas and fee estimates reasonably, or add ETH or native token."
      }
    ],
    "blocks": [
      {
        "h": "Reading and fixing the error",
        "p": [
          "The error message often includes the resource and amount needed. Compare balance with value plus gasLimit times maxFeePerGas. On L2s the fee is paid in the L2 native token, usually ETH, even if the activity is on an L2; users who bridged tokens but not gas money get stuck."
        ],
        "code": {
          "lines": [
            "const balance = await provider.getBalance(account);",
            "const value = tx.value ?? 0n;",
            "const gasLimit = await contract.method.estimateGas(args);",
            "const { maxFeePerGas } = await provider.getFeeData();",
            "console.log(balance, value + gasLimit * maxFeePerGas);",
            "// if balance < needed: reduce value, adjust gas/fee or fund the account"
          ]
        }
      },
      {
        "h": "Why the check can be stricter than the real fee",
        "p": [
          "EIP-1559 maxFeePerGas is a ceiling; the actual fee paid is baseFee plus priority fee. ethers checks against the ceiling, so an account with just enough real balance can still fail. Sending the transaction from a wallet that lowers the fee or using a provider fee estimate closer to current base fee can resolve a borderline case, but the account must still cover the actual fee at execution."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Sending near full balance",
              "Leave room for gas or send max minus fee"
            ],
            [
              "High maxFeePerGas",
              "Use current fee data instead of stale high values"
            ],
            [
              "Gas limit too generous",
              "Estimate gas more tightly before sending"
            ],
            [
              "No native token for gas",
              "Transfer ETH or the chain's native token to the account"
            ],
            [
              "L2 fee in ETH",
              "Fund ETH on that L2 to cover gas"
            ]
          ]
        }
      },
      {
        "h": "Special cases",
        "p": [
          "Token transfers do not cost the token; gas is paid in the chain's native token. A contract call that sends native value plus does token operations needs both balances. For multisig or smart account transactions, the smart account's own gas deposit may be the issue rather than the EOA's balance."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does ethers INSUFFICIENT_FUNDS mean?",
        "a": "The account balance is less than the transaction value plus gasLimit times maxFeePerGas, so ethers refuses to send."
      },
      {
        "q": "Why does it happen when I have ETH?",
        "a": "ethers checks the worst-case fee using maxFeePerGas; a high fee ceiling or generous gas limit can require more than your balance even if the real fee would fit."
      },
      {
        "q": "Does sending an ERC-20 token cost the token for gas?",
        "a": "No. Gas is paid in the chain's native token, so the sender needs native balance even when sending tokens."
      },
      {
        "q": "How do I send my entire balance minus gas?",
        "a": "Compute the actual fee estimate, subtract it from the balance for a native transfer, or use a wallet's max-send function; leave a small buffer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-viem-insufficient-funds-gas-message.html",
        "t": "viem insufficient funds message",
        "d": "The same balance check from viem."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-32603-internal-json-rpc.html",
        "t": "MetaMask -32603 wrapping funds errors",
        "d": "How wallets wrap the insufficient funds condition."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-replacement-underpriced.html",
        "t": "Replacement transaction underpriced",
        "d": "Fee bumping for a transaction that is already pending."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ethers-v6-replacement-underpriced",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ethers.js",
    "question": "Why does ethers say replacement transaction underpriced?",
    "shortQ": "Replacement transactions with the same nonce must raise fees enough for nodes to accept them. Geth's default requires both maxFeePerGas and maxPriorityFeePerGas to be at least 10 percent higher than the pending transaction. ethers v6 reports this as REPLACEMENT_UNDERPRICED; bump both fee fields above the minimum and resend with the same nonce.",
    "title": "ethers REPLACEMENT_UNDERPRICED on a Speed-Up | AutoCat",
    "desc": "ethers throws REPLACEMENT_UNDERPRICED when a speed-up or cancel transaction with the same nonce does not raise both maxFeePerGas and maxPriorityFeePerGas enough, usually 10 percent or more.",
    "keywords": "ethers REPLACEMENT_UNDERPRICED, replacement transaction underpriced ethers v6, speed up transaction fee bump 10 percent, cancel pending transaction nonce, ethers replace transaction",
    "lede": "To speed up or cancel a pending transaction you send a new transaction with the same nonce and higher fees. Nodes will not accept just any higher fee: they require a meaningful increase over the pending transaction, commonly 10 percent on both EIP-1559 fee fields. If the bump is too small, ethers surfaces the node's rejection as REPLACEMENT_UNDERPRICED.",
    "short": [
      {
        "b": "Same nonce and higher fees.",
        "t": "A replacement must reuse the pending transaction's nonce and raise its fee."
      },
      {
        "b": "Bump both EIP-1559 fields.",
        "t": "Increase maxFeePerGas and maxPriorityFeePerGas by at least 10 to 12 percent each."
      },
      {
        "b": "Wait for the original to settle.",
        "t": "Only one transaction per nonce can be mined, so the replacement competes with the pending one."
      }
    ],
    "blocks": [
      {
        "h": "Building a valid replacement",
        "p": [
          "Read the pending transaction's nonce and fee values. Build a new transaction with the same nonce and bumped fees; for a cancel, send a 0-value transfer to your own address. Wallets hide this under Speed Up and Cancel buttons, but custom scripts must handle it themselves."
        ],
        "code": {
          "lines": [
            "const pending = await provider.getTransaction(txHash);",
            "const bump = (v) => (v * 115n) / 100n;",
            "await signer.sendTransaction({",
            "  to: pending.to, data: pending.data, value: pending.value,",
            "  nonce: pending.nonce,",
            "  maxFeePerGas: bump(pending.maxFeePerGas),",
            "  maxPriorityFeePerGas: bump(pending.maxPriorityFeePerGas),",
            "  gasLimit: pending.gasLimit,",
            "});"
          ]
        }
      },
      {
        "h": "Why nodes enforce a bump",
        "p": [
          "Without a minimum increase, spam could replace transactions cheaply and flood the mempool. The bump rule protects the network and also ensures replacements are meaningfully higher-fee. Legacy transactions compare gasPrice; EIP-1559 transactions need both maxFeePerGas and maxPriorityFeePerGas raised because the effective fee is the lower of the two mechanisms at execution time."
        ],
        "table": {
          "head": [
            "Transaction type",
            "Fields to bump"
          ],
          "rows": [
            [
              "Legacy (type 0)",
              "gasPrice by at least the node's price bump, default 10%"
            ],
            [
              "EIP-1559 (type 2)",
              "maxFeePerGas and maxPriorityFeePerGas each by at least 10%"
            ],
            [
              "EIP-2930 (type 1)",
              "gasPrice"
            ],
            [
              "Blob transaction",
              "Fee fields for blob and execution gas"
            ]
          ]
        }
      },
      {
        "h": "Other failure modes when replacing",
        "p": [
          "If the original transaction has already been mined, the nonce is used and the replacement fails with nonce too low. If the account has other pending transactions, replacement must respect nonce ordering. Replacing a contract call with different data can be dangerous if the original might still land; a cancel to yourself is safer when you do not want either version to execute."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does REPLACEMENT_UNDERPRICED mean in ethers?",
        "a": "The node rejected a same-nonce replacement transaction because its fee bump was below the required minimum, usually 10 percent."
      },
      {
        "q": "How much should I bump fees to replace a transaction?",
        "a": "Increase both maxFeePerGas and maxPriorityFeePerGas by at least 10 to 12 percent, or more if the network is busy."
      },
      {
        "q": "How do I cancel a stuck Ethereum transaction?",
        "a": "Send a 0-value transaction to your own address with the same nonce and higher fees so the original can no longer be mined."
      },
      {
        "q": "Why does the replacement fail with nonce too low?",
        "a": "The original transaction or another transaction with that nonce was already mined; there is nothing left to replace at that nonce."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-transaction-replaced.html",
        "t": "ethers TRANSACTION_REPLACED",
        "d": "How ethers reports that a pending transaction was replaced by another."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-32000-invalid-input-gas.html",
        "t": "RPC error -32000 gas errors",
        "d": "The node-level message behind replacement underpriced."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-nonce-expired-retry.html",
        "t": "ethers nonce expired retry",
        "d": "Handling nonce races when transactions are pending."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ethers-v6-nonce-expired-retry",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ethers.js",
    "question": "How do I retry after ethers NONCE_EXPIRED?",
    "shortQ": "NONCE_EXPIRED means the nonce you used is already consumed or is lower than the node's pending nonce for the account. Do not just resend the same transaction; fetch a fresh nonce with getTransactionCount(address, \"pending\"), check whether the earlier transaction actually landed, then build a new transaction with the current nonce. Approve the same action twice only if the first truly did not land.",
    "title": "ethers NONCE_EXPIRED: Refetch the Nonce | AutoCat",
    "desc": "ethers NONCE_EXPIRED means the transaction used a stale nonce. Check if the earlier transaction mined, refetch the pending nonce and rebuild rather than resending the same raw transaction.",
    "keywords": "ethers NONCE_EXPIRED, nonce expired ethers v6, nonce too low retry, getTransactionCount pending, resend transaction nonce ethers",
    "lede": "Every transaction from an account carries a nonce that must equal the next unused value. If two transactions are built from the same nonce, or a previous one is still pending and you fetched the mined nonce instead of the pending one, the second send fails with NONCE_EXPIRED. ethers v6 throws this when the node reports the nonce is too low, so the fix is to refresh nonce state and decide whether the earlier transaction is still alive.",
    "short": [
      {
        "b": "The nonce is stale.",
        "t": "A transaction with that nonce already landed or is pending in the mempool."
      },
      {
        "b": "Use the pending nonce.",
        "t": "getTransactionCount(address, \"pending\") includes transactions not yet mined."
      },
      {
        "b": "Check before re-sending.",
        "t": "Verify the earlier transaction's status so you do not perform the same action twice."
      }
    ],
    "blocks": [
      {
        "h": "Recovering from NONCE_EXPIRED",
        "p": [
          "If you kept the original transaction hash, query getTransaction and getTransactionReceipt: if it is mined, update your state instead of retrying. If it is still pending, wait or speed it up with a replacement at the same nonce. Only if the original was dropped should you rebuild with the pending nonce from getTransactionCount."
        ],
        "code": {
          "lines": [
            "const nonce = await provider.getTransactionCount(address, \"pending\");",
            "try {",
            "  const tx = await wallet.sendTransaction({ ...request, nonce });",
            "  await tx.wait();",
            "} catch (e) {",
            "  if (e.code === \"NONCE_EXPIRED\") {",
            "    // earlier tx used this nonce; check its hash before rebuilding",
            "  }",
            "}"
          ]
        }
      },
      {
        "h": "Why it happens in bots and UIs",
        "p": [
          "Parallel sends from the same account built with the same nonce, a cached nonce after a previous send, or retries after a timeout where the original was actually accepted all lead to NONCE_EXPIRED. Wallets manage nonces for user transactions but custom scripts and automated pipelines must track them explicitly or fetch the pending nonce right before each send."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Two sends built with one nonce",
              "Serialise sends or assign incrementing nonces"
            ],
            [
              "Retry after timeout while original pending",
              "Check original hash first; replace or wait instead of resending"
            ],
            [
              "Cached nonce after tx landed",
              "Refetch pending nonce"
            ],
            [
              "Using latest instead of pending",
              "Use \"pending\" tag for back-to-back transactions"
            ]
          ]
        }
      },
      {
        "h": "Avoiding double actions",
        "p": [
          "If a transaction with a given nonce landed, a new transaction with a fresh nonce will execute the action again. Before rebuilding, confirm with the receipt or by reading contract state that the original action did not happen. For token transfers or swaps, a duplicate can cost real funds; idempotency checks on chain or off chain are worth the effort."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does ethers NONCE_EXPIRED mean?",
        "a": "The transaction used a nonce lower than the account's next pending nonce, so a transaction with that nonce already exists or was mined."
      },
      {
        "q": "How do I get the right nonce?",
        "a": "Call provider.getTransactionCount(address, \"pending\") right before building the transaction."
      },
      {
        "q": "Can I safely resend after NONCE_EXPIRED?",
        "a": "Only after checking that the earlier transaction did not land; otherwise you may repeat the same action."
      },
      {
        "q": "How do I replace a pending transaction instead of adding a new one?",
        "a": "Send a transaction with the same nonce and higher fees so it replaces the pending one."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-replacement-underpriced.html",
        "t": "ethers REPLACEMENT_UNDERPRICED",
        "d": "Bumping fees when replacing a pending transaction at the same nonce."
      },
      {
        "h": "/qa/crypto-evmdev-hardhat-nonce-already-used-local.html",
        "t": "Hardhat nonce already used locally",
        "d": "Nonce mismatches in a local Hardhat network."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-transaction-replaced.html",
        "t": "ethers TRANSACTION_REPLACED",
        "d": "Handling a transaction that was replaced by another at the same nonce."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ethers-v6-transaction-replaced",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ethers.js",
    "question": "What does ethers TRANSACTION_REPLACED mean?",
    "shortQ": "TRANSACTION_REPLACED is thrown by tx.wait() when another transaction with the same nonce is mined instead of the one you waited on, usually a speed-up or cancel from your wallet. The error includes reason (repriced, cancelled or replaced), the replacement hash and receipt. Treat cancelled as not executed; for repriced, wait on the replacement hash.",
    "title": "ethers TRANSACTION_REPLACED: Another Tx Won the Nonce | AutoCat",
    "desc": "ethers v6 throws TRANSACTION_REPLACED when a pending transaction is replaced by a same-nonce transaction, such as a wallet speed-up or cancel. Inspect reason and replacementHash before acting.",
    "keywords": "ethers TRANSACTION_REPLACED, transaction replaced ethers v6, ethers tx.wait replaced, cancelled repriced reason, ethers replacementHash",
    "lede": "When a transaction is stuck, users often press Speed Up or Cancel in MetaMask, which sends another transaction with the same nonce and a higher fee. One of the two gets mined. If your code is awaiting the original hash with tx.wait(), ethers v6 detects that the nonce was consumed by a different hash and throws TRANSACTION_REPLACED with details about the winner.",
    "short": [
      {
        "b": "tx.wait() found a different hash.",
        "t": "Another transaction with the same nonce was mined before the one you awaited."
      },
      {
        "b": "Read the reason.",
        "t": "reason is cancelled, repriced or replaced; cancelled means the action did not execute."
      },
      {
        "b": "Follow the replacement.",
        "t": "For repriced or replaced, await the replacement hash to get the real receipt."
      }
    ],
    "blocks": [
      {
        "h": "Handling TRANSACTION_REPLACED",
        "p": [
          "Catch the error around wait, inspect <code>error.reason</code>, <code>error.replacement</code> and <code>error.receipt</code>. If reason is cancelled, the original action never happened and you can offer to retry. If repriced, the same or a modified transaction executed; wait for the replacement receipt and then read logs or state to confirm the result."
        ],
        "code": {
          "lines": [
            "try {",
            "  const receipt = await tx.wait();",
            "} catch (e) {",
            "  if (e.code === \"TRANSACTION_REPLACED\") {",
            "    console.log(e.reason, e.replacement?.hash, e.receipt?.status);",
            "    if (e.reason === \"cancelled\") setStatus(\"cancelled\");",
            "    else if (e.receipt) handleReceipt(e.receipt); // replacement mined",
            "  } else throw e;",
            "}"
          ]
        }
      },
      {
        "h": "The three reasons",
        "p": [
          "The reasons follow the ethers v6 types: cancelled means the replacement had no data or a 0-value self transfer used to cancel. repriced means a replacement with the same or increased fees replaced it. replaced means another transaction with the same nonce and different data was mined. In every case, the original hash will never be mined."
        ],
        "table": {
          "head": [
            "Reason",
            "Meaning",
            "Action"
          ],
          "rows": [
            [
              "cancelled",
              "Nonce consumed by a cancel transaction",
              "Action did not run; inform user and retry if wanted"
            ],
            [
              "repriced",
              "Same action with higher fee was mined",
              "Use the replacement receipt"
            ],
            [
              "replaced",
              "Different transaction with same nonce was mined",
              "Check the replacement receipt and state"
            ]
          ]
        }
      },
      {
        "h": "Preventing confusion",
        "p": [
          "Wallet users trigger replacements often when the network is busy, so production apps should handle TRANSACTION_REPLACED rather than treating it as a crash. Record transactions by nonce and account in your backend so a replacement can be reconciled against the original intent. Displaying the final mined hash keeps support requests much lower."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does ethers throw TRANSACTION_REPLACED?",
        "a": "When tx.wait() sees that a different transaction with the same nonce was mined, so the original hash will never be included."
      },
      {
        "q": "What do reason values mean?",
        "a": "cancelled means the nonce was used by a cancel transaction, repriced means the same action executed with a higher fee, replaced means a different transaction won the nonce."
      },
      {
        "q": "Did my transaction succeed if it was repriced?",
        "a": "The action likely succeeded under the replacement hash; wait for the replacement receipt and check its status and logs."
      },
      {
        "q": "Does TRANSACTION_REPLACED spend fees on the original?",
        "a": "No. Only the transaction that was actually mined pays gas; the original was replaced and discarded."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-replacement-underpriced.html",
        "t": "Building a valid replacement",
        "d": "How fee bumps and same-nonce replacements work."
      },
      {
        "h": "/qa/crypto-evmdev-viem-wait-for-transaction-replaced.html",
        "t": "viem waitForTransactionReceipt replacements",
        "d": "The same replacement handling in viem."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-nonce-expired-retry.html",
        "t": "ethers NONCE_EXPIRED",
        "d": "Nonce errors when sending a new transaction after replacements."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ethers-v6-timeout-vs-network-error",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ethers.js",
    "question": "What is the difference between ethers TIMEOUT and NETWORK_ERROR?",
    "shortQ": "TIMEOUT means an RPC request did not get a response within the configured timeout; it is usually transient and safe to retry with backoff. NETWORK_ERROR means ethers could not match the provider to a network, for example the RPC returned a different chain ID, the wallet changed chains, or the RPC URL is unreachable or invalid. Check chain ID and provider setup for NETWORK_ERROR instead of just retrying.",
    "title": "ethers TIMEOUT vs NETWORK_ERROR: What Failed | AutoCat",
    "desc": "ethers v6 TIMEOUT is a slow RPC request that can be retried; NETWORK_ERROR is a provider or chain mismatch such as a changed network or bad RPC endpoint. Diagnose each differently.",
    "keywords": "ethers TIMEOUT, ethers NETWORK_ERROR, ethers v6 network error chain changed, ethers provider timeout, ethers failed to detect network",
    "lede": "ethers v6 uses distinct error codes for infrastructure problems. TIMEOUT is raised when a provider request exceeds its timeout, which is common on public RPCs during congestion. NETWORK_ERROR is raised when the provider cannot satisfy network detection or the network changes underneath it, such as after a MetaMask chain switch. Retrying blindly helps the first case but hides the second.",
    "short": [
      {
        "b": "TIMEOUT is a slow request.",
        "t": "The RPC did not answer in time; usually safe to retry with backoff or a faster provider."
      },
      {
        "b": "NETWORK_ERROR is a mismatch.",
        "t": "Wrong chain, changed chain, unreachable RPC or invalid endpoint cause it."
      },
      {
        "b": "Recreate providers on chain change.",
        "t": "BrowserProvider binds to a network; after switching chains build a new provider."
      }
    ],
    "blocks": [
      {
        "h": "When each error appears",
        "p": [
          "TIMEOUT often happens with eth_call, estimateGas or getLogs on overloaded free RPCs; the request may still have reached the node but the client gave up. NETWORK_ERROR appears when ethers asks the provider for its chain ID and does not get the expected answer, when a browser wallet changes network, or when the RPC URL responds with HTML or an auth error instead of JSON-RPC. Its error.errors array sometimes contains the underlying failures."
        ],
        "table": {
          "head": [
            "Error code",
            "Typical trigger",
            "Response"
          ],
          "rows": [
            [
              "TIMEOUT",
              "Slow RPC, large query, busy network",
              "Retry with backoff, use chunked queries or another RPC"
            ],
            [
              "NETWORK_ERROR",
              "Wallet switched chains",
              "Recreate provider or refresh network"
            ],
            [
              "NETWORK_ERROR",
              "Wrong chain ID or invalid RPC URL",
              "Fix chain config and endpoint"
            ],
            [
              "NETWORK_ERROR",
              "RPC returns HTML or auth error",
              "Check API key and URL"
            ]
          ]
        },
        "code": {
          "lines": [
            "try {",
            "  await provider.getBlockNumber();",
            "} catch (e) {",
            "  if (e.code === \"TIMEOUT\") retryWithBackoff();",
            "  else if (e.code === \"NETWORK_ERROR\") {",
            "    console.log(e.errors); // inspect chain mismatch or bad endpoint",
            "  }",
            "}"
          ]
        }
      },
      {
        "h": "Configuring timeouts",
        "p": [
          "Ethers v6 JsonRpcProvider accepts a static network and request timeout settings in its options. Setting a known chain avoids an extra chain discovery call and reduces NETWORK_ERROR noise; raising the timeout helps slow archive queries. For browser providers, chainChanged should trigger creating a new BrowserProvider rather than reusing the old instance."
        ]
      },
      {
        "h": "Avoiding retries that duplicate transactions",
        "p": [
          "Retrying a slow eth_call or getLogs is harmless, but retrying sendTransaction after a TIMEOUT can submit the same transaction twice if the first actually reached the node. Wait for the original hash or check its status before resending, and prefer resending the same signed bytes with the same nonce when you must rebroadcast."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does ethers TIMEOUT mean?",
        "a": "An RPC request did not receive a response within the provider's timeout window; it is usually a slow or congested endpoint."
      },
      {
        "q": "What does ethers NETWORK_ERROR mean?",
        "a": "The provider could not match the expected network, the chain changed, or the RPC endpoint is unreachable or returning invalid responses."
      },
      {
        "q": "Why does NETWORK_ERROR appear after I switch chains in MetaMask?",
        "a": "BrowserProvider was bound to the previous chain; create a new provider or refresh the network after chainChanged."
      },
      {
        "q": "Is it safe to retry a sendTransaction TIMEOUT?",
        "a": "Check whether the transaction was accepted first; resend the same signed transaction or wait for status instead of sending a second new transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-chainchanged-event-handle.html",
        "t": "Handling chainChanged",
        "d": "Recreating providers after the wallet changes chain."
      },
      {
        "h": "/qa/crypto-evmdev-viem-chain-mismatch-wallet.html",
        "t": "viem chain mismatch",
        "d": "The viem equivalent of network mismatch errors."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-nonce-expired-retry.html",
        "t": "ethers NONCE_EXPIRED",
        "d": "What to check before retrying a transaction send."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ethers-v6-bad-data-hex-decode",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ethers.js",
    "question": "Why does ethers throw BAD_DATA when decoding a contract response?",
    "shortQ": "BAD_DATA means the returned bytes did not match what the ABI expected to decode. Usual causes are calling an address with no contract code, using a wrong or incomplete ABI, calling a proxy with the implementation ABI mismatch, or a contract returning a different type than declared. Check getCode, the ABI and the function signature.",
    "title": "ethers BAD_DATA: Wrong ABI or Empty Code | AutoCat",
    "desc": "ethers v6 throws BAD_DATA when eth_call returns bytes that do not decode for the ABI function: wrong ABI, no contract at address, proxy mismatch or dangling data.",
    "keywords": "ethers BAD_DATA, ethers could not decode result data, ethers v6 bad data hex, contract function result decode error, ethers call to non contract",
    "lede": "When you call a contract function with ethers, the library encodes your call using the ABI function fragment and decodes the return bytes with the declared output types. If the returned bytes cannot be decoded, ethers throws an error with code BAD_DATA, message like 'could not decode result data'. The failure is in the encoding match between your ABI and what the contract actually returned.",
    "short": [
      {
        "b": "Return bytes did not decode.",
        "t": "The contract returned data that does not match the ABI output types ethers expects."
      },
      {
        "b": "No code at the address.",
        "t": "Calling an EOA or wrong network returns empty data, which fails decoding."
      },
      {
        "b": "Check ABI and address.",
        "t": "Verify the contract exists, the ABI matches the deployed implementation and the function signature is right."
      }
    ],
    "blocks": [
      {
        "h": "Common causes",
        "p": [
          "Calling an address on the wrong network where no contract is deployed returns 0x. Using an outdated ABI whose return types changed, or calling a proxy contract with a mismatched implementation ABI, returns data in a different shape. Some contracts return raw bytes or a tuple where the ABI says single address, which also fails decoding."
        ],
        "table": {
          "head": [
            "Cause",
            "How to check"
          ],
          "rows": [
            [
              "No contract at address",
              "provider.getCode(address) returns 0x"
            ],
            [
              "Wrong network",
              "Check chainId and explorer for the address"
            ],
            [
              "Outdated or wrong ABI",
              "Compare with verified source on the explorer"
            ],
            [
              "Proxy implementation mismatch",
              "Call through the proxy ABI and confirmed implementation"
            ],
            [
              "Function signature changed",
              "Check selector and overloaded function names"
            ]
          ]
        },
        "code": {
          "lines": [
            "const code = await provider.getCode(address);",
            "if (code === \"0x\") console.log(\"no contract at this address on this chain\");",
            "try {",
            "  const result = await contract.someView();",
            "} catch (e) {",
            "  console.log(e.code, e.shortMessage); // BAD_DATA",
            "}"
          ]
        }
      },
      {
        "h": "Raw call for debugging",
        "p": [
          "If you want to see the raw return bytes, use provider.call with the encoded data and inspect the hex. Compare it with the expected ABI encoding to see whether the contract returned fewer bytes, a different type or an unexpected selector. A call that returns an unexpected error selector may actually be a revert that ethers could not classify as a reason."
        ]
      },
      {
        "h": "Fixing it",
        "p": [
          "Regenerate your contract bindings from the verified ABI of the deployed implementation, confirm the address per chain, and make sure you are using the right provider for that chain. For proxy patterns, call the proxy address with the implementation ABI. If the contract uses a custom encoding, decode with the raw interface functions instead of high-level getters."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does ethers BAD_DATA mean?",
        "a": "The data returned from the call could not be decoded according to the ABI function's output types."
      },
      {
        "q": "Why does ethers say could not decode result data?",
        "a": "The address may have no contract code, the ABI may differ from the deployed contract, or the function returned a different type than expected."
      },
      {
        "q": "How do I check if an address is a contract?",
        "a": "Call provider.getCode(address); a result of 0x means no contract code exists at that address on that chain."
      },
      {
        "q": "Can a proxy cause BAD_DATA?",
        "a": "Yes, if the ABI or address does not match the actual implementation called through the proxy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-missing-revert-data.html",
        "t": "Missing revert data",
        "d": "Empty responses on failed calls rather than decode mismatches."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-numeric-fault-overflow.html",
        "t": "Numeric fault overflow",
        "d": "Errors when values in ABI calls exceed expected numeric ranges."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-call-exception-reason.html",
        "t": "Decoding revert reasons",
        "d": "When the return bytes are actually revert data."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ethers-v6-numeric-fault-overflow",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ethers.js",
    "question": "Why does ethers throw NUMERIC_FAULT overflow?",
    "shortQ": "NUMERIC_FAULT overflow means a number exceeded the range ethers can represent for that operation, usually from converting a huge BigInt amount to a JavaScript Number, passing a float where an integer is expected or using the wrong token decimals in parseUnits. Keep amounts as bigint, use parseUnits and formatUnits with the mint's real decimals, and never do token math in Number.",
    "title": "ethers NUMERIC_FAULT: BigInt Units and Overflow | AutoCat",
    "desc": "ethers v6 NUMERIC_FAULT overflow comes from Number conversion of large token amounts, floats passed as integers or wrong decimals in parseUnits. Use bigint and parseUnits.",
    "keywords": "ethers NUMERIC_FAULT overflow, ethers v6 numeric fault, parseUnits overflow, bigint ethers token amount, ethers number too large",
    "lede": "JavaScript numbers are floating point and lose precision above 2^53, while Ethereum amounts are 256-bit integers. Ethers v6 uses native bigint for values and throws NUMERIC_FAULT when an operation would overflow or break the numeric type contract, such as converting a huge bigint to Number or passing a fractional number where an integer uint256 is required. Token decimals amplify the scale quickly.",
    "short": [
      {
        "b": "Use bigint for amounts.",
        "t": "Token raw amounts and wei values must stay bigint, not Number."
      },
      {
        "b": "Match decimals exactly.",
        "t": "parseUnits(value, decimals) must use the token's decimals; 18 versus 6 changes the scale by a trillion."
      },
      {
        "b": "No fractional integers.",
        "t": "Passing 1.5 where an integer is expected throws a numeric fault."
      }
    ],
    "blocks": [
      {
        "h": "Typical mistakes",
        "p": [
          "Number(amount) on a raw token balance with 18 decimals overflows exactly when precision matters. Using parseEther for an ERC-20 with 6 decimals sends the wrong amount, and using parseUnits with a decimal string that has more fractional digits than the token supports can round or fault depending on the helper. Mixing Number and BigInt in arithmetic throws TypeError or numeric faults."
        ],
        "table": {
          "head": [
            "Mistake",
            "Result",
            "Fix"
          ],
          "rows": [
            [
              "Number(bigAmount)",
              "Precision loss or numeric fault",
              "Keep bigint; use formatUnits for display"
            ],
            [
              "parseEther for 6-decimal token",
              "1000000000000x wrong amount",
              "parseUnits(value, 6)"
            ],
            [
              "Float passed as uint",
              "NUMERIC_FAULT underflow/overflow",
              "Convert to integer string or bigint"
            ],
            [
              "toBigInt on decimal string",
              "Throws",
              "Use parseUnits for decimal values"
            ]
          ]
        },
        "code": {
          "lines": [
            "import { parseUnits, formatUnits } from \"ethers\";",
            "const decimals = 6;",
            "const raw = parseUnits(\"12.5\", decimals); // 12500000n",
            "const shown = formatUnits(raw, decimals);    // \"12.5\"",
            "const total = raw * 2n; // bigint math only"
          ]
        }
      },
      {
        "h": "Where the overflow actually triggers",
        "p": [
          "Ethers checks that a value fits a uint256 for encoding; passing a negative number or a value above 2^256-1 faults. Passing numbers above Number.MAX_SAFE_INTEGER into functions that require integer numbers triggers overflow checks. In ethers v6 the helpers accept strings or bigint for large values, so prefer those types from the start and only format at the very end for display."
        ]
      },
      {
        "h": "Displaying amounts safely",
        "p": [
          "Convert bigint to a human string with formatUnits and trim trailing zeros, rather than dividing by 10**decimals in JavaScript. For very large or very small values, use a decimal library or the string helpers to avoid scientific notation and rounding. This also keeps price and balance math consistent across tokens with different decimals."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does ethers NUMERIC_FAULT overflow mean?",
        "a": "A numeric value exceeded what the operation can represent safely, such as converting a huge bigint to Number or encoding a value outside uint256."
      },
      {
        "q": "Why should I not use Number for token amounts?",
        "a": "JavaScript numbers lose integer precision above 2^53, and 18-decimal token amounts exceed that quickly; use bigint."
      },
      {
        "q": "What is the right way to convert a user amount to raw units?",
        "a": "Use parseUnits(valueString, tokenDecimals), passing the string or integer and the token's decimals."
      },
      {
        "q": "Why does parseUnits fail on some decimals?",
        "a": "The value string may have more fractional digits than the decimals argument allows or include invalid characters; validate the input first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-bad-data-hex-decode.html",
        "t": "ethers BAD_DATA decode error",
        "d": "Another type mismatch between ABI expectations and values."
      },
      {
        "h": "/qa/crypto-evmdev-safecast-value-does-not-fit.html",
        "t": "SafeCast value does not fit",
        "d": "The on-chain Solidity equivalent of a narrowing overflow."
      },
      {
        "h": "/qa/crypto-evmdev-math-muldiv-overflow.html",
        "t": "Solidity mulDiv overflow",
        "d": "Overflow checks in on-chain math libraries."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-viem-insufficient-funds-gas-message",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · viem",
    "question": "Why does viem throw 'insufficient funds for gas * price + value'?",
    "shortQ": "The account's native-token balance is less than the transaction value plus the maximum gas cost (gas limit times fee per gas). viem or the node rejects the call before sending. Reduce the value, lower gas or fee settings, or fund the account with the chain's native token; remember gas is never paid in the ERC-20 token you are sending.",
    "title": "viem Insufficient Funds for Gas: Causes | AutoCat",
    "desc": "viem throws insufficient funds for gas * price + value when the sender cannot cover value plus maximum gas cost. Check native balance, gas, fee settings and the chain you are on.",
    "keywords": "viem insufficient funds for gas, insufficient funds for gas * price + value viem, viem sendTransaction funds error, viem balance gas fee, ethereum gas price value insufficient",
    "lede": "When you send a transaction with viem, the node checks the sender's balance against the value sent plus the maximum gas cost the transaction specifies. If the check fails, the JSON-RPC error message is 'insufficient funds for gas * price + value' and viem surfaces it inside a transaction or estimation error. It is one of the most common errors for new wallets and L2 users.",
    "short": [
      {
        "b": "Balance below value plus max gas.",
        "t": "The native balance must cover the amount sent and the worst-case fee."
      },
      {
        "b": "Gas uses native token.",
        "t": "Even when sending an ERC-20 or calling a contract, fees are paid in ETH or the chain's native token."
      },
      {
        "b": "Check chain and fee settings.",
        "t": "Wrong network, missing ETH on an L2, or stale high gas fees cause it."
      }
    ],
    "blocks": [
      {
        "h": "Finding the gap",
        "p": [
          "Compare the balance from getBalance with value plus gas times the fee. For EIP-1559 that fee is maxFeePerGas; viem estimates fees with estimateFeesPerGas. On L2s, the L1 data fee may also be reserved on top of execution gas, so leaving only execution gas is not enough."
        ],
        "code": {
          "lines": [
            "const balance = await publicClient.getBalance({ address: account.address });",
            "const gas = await publicClient.estimateGas({ account: account.address, to, value, data });",
            "const fees = await publicClient.estimateFeesPerGas();",
            "console.log(balance, value + gas * fees.maxFeePerGas);"
          ]
        }
      },
      {
        "h": "Frequent scenarios",
        "p": [
          "A user bridges USDC to an L2 without ETH and tries to send it; the token transfer needs ETH on that L2 for gas. A script sends the full balance of a native transfer without subtracting the fee. Fee data cached from earlier under congestion overstates maxFeePerGas and pushes the check over a tight balance."
        ],
        "table": {
          "head": [
            "Scenario",
            "Fix"
          ],
          "rows": [
            [
              "L2 token transfer but no ETH on L2",
              "Bridge or buy ETH on that L2 for gas"
            ],
            [
              "Sending full native balance",
              "Subtract estimated fee or use max-send helper"
            ],
            [
              "Stale high maxFeePerGas",
              "Refetch estimateFeesPerGas from current block"
            ],
            [
              "Wrong network",
              "Switch walletClient to the intended chain first"
            ]
          ]
        }
      },
      {
        "h": "Preventing the error in apps",
        "p": [
          "Before asking for a signature, show the estimated fee and verify the balance covers value plus fee, then disable the send button with a helpful message if not. On L2s, remind users they need ETH for fees even when the app displays amounts in another token. In scripts, read the balance fresh before each transaction rather than caching it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What causes the viem insufficient funds for gas error?",
        "a": "The account's native balance is lower than the value being sent plus the maximum gas cost allowed by the transaction."
      },
      {
        "q": "Why do I get it when sending USDC on an L2?",
        "a": "The USDC transfer costs gas in the chain's native token (ETH on most L2s), and that account has too little native balance."
      },
      {
        "q": "How do I send my whole native balance?",
        "a": "Subtract the estimated gas fee from the amount you send so the balance still covers the fee."
      },
      {
        "q": "Does the actual fee get charged if I send anyway?",
        "a": "The transaction is rejected before sending; if it were included and reverted you would still pay the fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-insufficient-funds-code.html",
        "t": "ethers INSUFFICIENT_FUNDS",
        "d": "The same check reported by ethers v6."
      },
      {
        "h": "/qa/crypto-evmdev-viem-chain-mismatch-wallet.html",
        "t": "viem ChainMismatchError",
        "d": "Checking the chain before estimating fees and sending."
      },
      {
        "h": "/qa/crypto-evmdev-viem-contract-function-reverted-decode.html",
        "t": "viem ContractFunctionExecutionError",
        "d": "Contract reverts that can look similar to funding errors."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-viem-chain-mismatch-wallet",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · viem",
    "question": "How do I fix viem ChainMismatchError?",
    "shortQ": "ChainMismatchError means the chain configured on your viem wallet client (or the action's chain) does not match the chain the wallet is currently on. Call walletClient.switchChain to the intended chain, or construct the client with the chain the wallet is actually using, then retry. Always compare with await walletClient.getChainId() before writing.",
    "title": "viem ChainMismatchError: Wallet on Another Chain | AutoCat",
    "desc": "viem ChainMismatchError occurs when the walletClient chain differs from the wallet's active chain. Switch the wallet chain with switchChain or align the client's chain config before sending.",
    "keywords": "viem ChainMismatchError, viem chain mismatch wallet, viem switchChain, walletClient chain not match, viem wrong network error",
    "lede": "Viem wallet actions are typed to a chain. When you create a walletClient with chain set to mainnet but the user's wallet is on Optimism, viem refuses to send and throws ChainMismatchError rather than producing a transaction for the wrong network. That protection is good, but the app must handle it by asking the wallet to switch chains and then retrying the action.",
    "short": [
      {
        "b": "Client chain differs from wallet.",
        "t": "The chain configured in walletClient is not the wallet's current chain."
      },
      {
        "b": "Call switchChain.",
        "t": "walletClient.switchChain({ id }) asks the wallet to switch, then retry the transaction."
      },
      {
        "b": "Compare chain IDs first.",
        "t": "await walletClient.getChainId() reveals the wallet's current chain."
      }
    ],
    "blocks": [
      {
        "h": "Handling the mismatch",
        "p": [
          "Before a write, read the wallet's chain ID and compare with the chain your app expects. If they differ, call walletClient.switchChain with the target chain id; the wallet shows a network switch prompt and may throw if the chain is unknown (adding it is a separate flow). After switching, recreate or reuse the client with the correct chain and send."
        ],
        "code": {
          "lines": [
            "const walletClient = createWalletClient({ chain: mainnet, transport: custom(window.ethereum) });",
            "const current = await walletClient.getChainId();",
            "if (current !== mainnet.id) {",
            "  await walletClient.switchChain({ id: mainnet.id });",
            "}",
            "await walletClient.sendTransaction({ account, to, value });"
          ]
        }
      },
      {
        "h": "Why the error is thrown",
        "p": [
          "Each viem chain object carries IDs, RPC defaults and contract addresses. Sending a transaction built for one chain while on another could result in a lost transaction or wrong contract interaction. ChainMismatchError prevents that by failing fast. It commonly appears after the user changes networks in MetaMask or when an app is configured for mainnet but tested on Sepolia."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "User switched network in wallet",
              "switchChain back to expected chain"
            ],
            [
              "App config points to mainnet on test env",
              "Use the right chain object and addresses"
            ],
            [
              "Wallet does not know the chain",
              "Add the chain before switching"
            ],
            [
              "Multiple chains in one app",
              "Pass chain per action and validate before writing"
            ]
          ]
        }
      },
      {
        "h": "Working with public and wallet clients",
        "p": [
          "Keep the publicClient and walletClient for the same chain. After a chain change, create clients for the new chain or use viem's multi-chain utilities. For React apps, wagmi manages chain state and exposes useSwitchChain; using it avoids manual chain mismatch handling for most users."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does viem ChainMismatchError mean?",
        "a": "The chain configured on the wallet client does not match the chain the wallet is currently connected to."
      },
      {
        "q": "How do I switch the wallet chain with viem?",
        "a": "Call await walletClient.switchChain({ id: targetChain.id }) and wait for the wallet to switch before retrying the transaction."
      },
      {
        "q": "How do I check the wallet's current chain?",
        "a": "Call await walletClient.getChainId() or read the chain from the provider before sending."
      },
      {
        "q": "Why does it happen right after the user changes networks?",
        "a": "Your client was created for the old chain; update the client's chain or recreate it for the new network."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-4901-chain-disconnected.html",
        "t": "Error 4901 chain disconnected",
        "d": "The EIP-1193 code behind a chain mismatch in the wallet."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-chainchanged-event-handle.html",
        "t": "Handling chainChanged",
        "d": "Reacting when the user manually switches chains."
      },
      {
        "h": "/qa/crypto-evmdev-viem-insufficient-funds-gas-message.html",
        "t": "viem insufficient funds error",
        "d": "Another common viem transaction failure."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-viem-contract-function-reverted-decode",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · viem",
    "question": "How do I decode a viem ContractFunctionExecutionError revert?",
    "shortQ": "A viem ContractFunctionExecutionError wraps the revert. Read error.cause: it may be a ContractFunctionRevertedError with errorName, args, reason and data, or a RevertError. Decode raw revert bytes with decodeErrorResult from viem using the contract ABI, and use simulateContract before writing to catch reverts early.",
    "title": "viem ContractFunctionExecutionError: Decode Revert | AutoCat",
    "desc": "viem ContractFunctionExecutionError contains a cause with the decoded revert: reason, errorName and args. Use decodeErrorResult with the ABI and simulateContract to catch errors before sending.",
    "keywords": "viem ContractFunctionExecutionError, viem decode revert error, ContractFunctionRevertedError, viem decodeErrorResult, viem revert reason",
    "lede": "When a contract read or write fails in viem, the top-level error is usually a ContractFunctionExecutionError whose message is generic. The useful information sits in its cause chain: a ContractFunctionRevertedError with a decoded error name or reason, or a raw revert error with data. Viem provides decodeErrorResult and simulateContract to turn that data into readable names and catch failures before sending a transaction.",
    "short": [
      {
        "b": "Look at error.cause.",
        "t": "The top-level error wraps the real revert in its walk() or cause chain."
      },
      {
        "b": "Use decodeErrorResult.",
        "t": "Pass the revert data and ABI to decode custom errors, Error strings and Panic codes."
      },
      {
        "b": "Simulate before writing.",
        "t": "simulateContract runs the call first and throws a decoded error instead of spending gas on a revert."
      }
    ],
    "blocks": [
      {
        "h": "Inspecting and decoding the error",
        "p": [
          "Print error.name, error.shortMessage and walk through error.cause. If you have raw data, decodeErrorResult({ abi, data }) returns the errorName, args and a human-readable reason for Error and Panic; for custom errors the ABI must include the error definition."
        ],
        "code": {
          "lines": [
            "import { decodeErrorResult, BaseError, ContractFunctionRevertedError } from \"viem\";",
            "try {",
            "  await walletClient.writeContract(request);",
            "} catch (err) {",
            "  if (err instanceof BaseError) {",
            "    const revert = err.walk(e => e instanceof ContractFunctionRevertedError);",
            "    if (revert) console.log(revert.data?.errorName, revert.data?.args, revert.reason);",
            "    else if (err.data) console.log(decodeErrorResult({ abi, data: err.data }));",
            "  }",
            "}"
          ]
        }
      },
      {
        "h": "Simulate before writing",
        "p": [
          "Viem's simulateContract performs eth_call against current state and returns the decoded result or throws the decoded revert. Use it as a pre-flight check for writes so users see the real reason such as insufficient allowance or slippage instead of paying gas for a failed transaction."
        ],
        "table": {
          "head": [
            "Cause type",
            "Fields to read"
          ],
          "rows": [
            [
              "ContractFunctionRevertedError",
              "reason, data.errorName, data.args"
            ],
            [
              "RevertError with raw data",
              "data hex to decode with decodeErrorResult"
            ],
            [
              "Insufficient funds error",
              "Balance and fee values, not a revert"
            ],
            [
              "Chain mismatch",
              "ChainMismatchError before execution"
            ],
            [
              "User rejected",
              "UserRejectedRequestError (code 4001)"
            ]
          ]
        }
      },
      {
        "h": "Common mistakes in viem error handling",
        "p": [
          "Checking only error.message loses the decoded fields. Not including custom errors in the ABI means the decode shows a raw selector instead of a name. If viem cannot decode the revert it may show a generic revert with data; in that case read the verified contract ABI to get the custom error definitions and try again."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is ContractFunctionExecutionError in viem?",
        "a": "A wrapper error around a failed contract call; the real revert details are in its cause chain."
      },
      {
        "q": "How do I decode a viem revert?",
        "a": "Walk the error cause for ContractFunctionRevertedError and read errorName, args and reason, or call decodeErrorResult with the raw data and ABI."
      },
      {
        "q": "How do I avoid paying gas for reverts?",
        "a": "Call simulateContract before writeContract so viem simulates the transaction and throws the decoded error without sending."
      },
      {
        "q": "Why does decodeErrorResult return an unknown selector?",
        "a": "The ABI passed to it does not include the custom error definition; use the full verified ABI."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-call-exception-reason.html",
        "t": "ethers v6 CALL_EXCEPTION reason",
        "d": "The ethers equivalent of decoding revert data."
      },
      {
        "h": "/qa/crypto-evmdev-viem-wait-for-transaction-replaced.html",
        "t": "viem transaction replaced or timeout",
        "d": "Handling transaction tracking after a successful simulation."
      },
      {
        "h": "/qa/crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51.html",
        "t": "Solidity panic codes",
        "d": "Decoding Panic(uint256) reverts returned in the cause data."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-viem-wait-for-transaction-replaced",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · viem",
    "question": "Why does viem waitForTransactionReceipt time out or see a replacement?",
    "shortQ": "waitForTransactionReceipt polls until the hash is mined. It throws WaitForTransactionReceiptTimeoutError when the timeout passes without a receipt, often because the transaction is still pending or was dropped. If the transaction was replaced by a speed-up or cancel at the same nonce, viem can notify through the onReplaced callback with reason cancelled, repriced or replaced. Raise the timeout or check status and replacements.",
    "title": "viem waitForTransactionReceipt: Replaced or Timeout | AutoCat",
    "desc": "viem waitForTransactionReceipt times out when no receipt arrives before its timeout and reports replacements via onReplaced. Handle cancelled, repriced and replaced reasons and check the tx status.",
    "keywords": "viem waitForTransactionReceipt timeout, viem onReplaced, viem transaction replaced, WaitForTransactionReceiptTimeoutError, viem wait receipt pending",
    "lede": "After sending a transaction, viem's waitForTransactionReceipt polls the chain for a receipt with a configurable timeout and polling interval. On a congested network the transaction can sit pending longer than the timeout, producing WaitForTransactionReceiptTimeoutError, which does not mean it failed. If the user speeds up or cancels the transaction in their wallet, a replacement takes the nonce; viem can call onReplaced so your app can follow the new hash.",
    "short": [
      {
        "b": "Timeout is not failure.",
        "t": "The receipt did not arrive before the timeout; the transaction may still be pending or dropped."
      },
      {
        "b": "Handle onReplaced.",
        "t": "Use the onReplaced callback to learn whether the transaction was cancelled, repriced or replaced."
      },
      {
        "b": "Check status before resending.",
        "t": "Query the hash or nonce status before sending a new transaction so you do not duplicate the action."
      }
    ],
    "blocks": [
      {
        "h": "Waiting with replacement handling",
        "p": [
          "Pass onReplaced to waitForTransactionReceipt. For a replacement, the callback receives the new transaction and the reason. If the reason is cancelled, treat the action as not executed. If repriced or replaced, wait on the new hash instead of the original. Tune timeout per chain: L2s can be quick, mainnet congested periods may need longer."
        ],
        "code": {
          "lines": [
            "const receipt = await publicClient.waitForTransactionReceipt({",
            "  hash,",
            "  timeout: 180_000,",
            "  onReplaced: (replacement) => {",
            "    console.log(replacement.reason, replacement.transaction.hash);",
            "  },",
            "});"
          ]
        }
      },
      {
        "h": "After a timeout",
        "p": [
          "A timeout does not cancel the transaction. Check getTransaction and getTransactionReceipt for the hash, and getTransactionCount with the pending tag for the account nonce to see whether it is still queued. If the transaction was dropped or you want to replace it, send a new transaction with the same nonce and higher fees, or a cancel to yourself."
        ],
        "table": {
          "head": [
            "After timeout",
            "What to check"
          ],
          "rows": [
            [
              "Receipt exists now",
              "Process the receipt; it landed late"
            ],
            [
              "Transaction pending",
              "Wait longer or speed it up with same nonce and higher fee"
            ],
            [
              "Transaction missing",
              "It was dropped; resend or rebuild"
            ],
            [
              "Nonce consumed by other hash",
              "Find the replacement transaction and its receipt"
            ]
          ]
        }
      },
      {
        "h": "Polling interval and RPC reliability",
        "p": [
          "By default viem polls at a chain-specific interval; on a slow public RPC, polling can miss the mined block or hit rate limits, making wait feel slow. Use a dependable RPC for receipt watching and consider websocket transports for faster block updates. For batch operations, wait on many hashes in parallel but keep RPC rate limits in mind."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does WaitForTransactionReceiptTimeoutError mean in viem?",
        "a": "No receipt arrived before the configured timeout; the transaction may still be pending, dropped or replaced, so check its status."
      },
      {
        "q": "How do I handle a replaced transaction in viem?",
        "a": "Use the onReplaced callback of waitForTransactionReceipt; it reports cancelled, repriced or replaced with the new transaction."
      },
      {
        "q": "Does a timeout mean my transaction failed?",
        "a": "No. It only means the wait ended; query the hash or nonce to learn whether it is still pending, mined or dropped."
      },
      {
        "q": "How do I increase the wait time in viem?",
        "a": "Pass a larger timeout value (in milliseconds) to waitForTransactionReceipt."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-transaction-replaced.html",
        "t": "ethers TRANSACTION_REPLACED",
        "d": "How ethers reports the same replacement situation."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-timeout-vs-network-error.html",
        "t": "ethers TIMEOUT vs NETWORK_ERROR",
        "d": "Distinguishing slow RPCs from network problems."
      },
      {
        "h": "/qa/crypto-evmdev-viem-contract-function-reverted-decode.html",
        "t": "Decoding viem contract errors",
        "d": "Reading the revert when a receipt reports status reverted."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wagmi-connector-not-connected-error",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · wagmi",
    "question": "Why does wagmi throw ConnectorNotConnectedError?",
    "shortQ": "ConnectorNotConnectedError is thrown when a wagmi action like writeContract or sendTransaction runs while no connector is connected, or after a disconnect or failed reconnect. Check the account's connection status before calling write actions, prompt the user to connect with useConnect, and handle the error gracefully instead of letting it crash the UI.",
    "title": "wagmi ConnectorNotConnectedError: Connect First | AutoCat",
    "desc": "wagmi throws ConnectorNotConnectedError when a write action runs without a connected connector. Guard actions with connection state, connect via useConnect and avoid stale connector references.",
    "keywords": "wagmi ConnectorNotConnectedError, wagmi not connected error, wagmi writeContract connector not connected, wagmi connect first, wagmi disconnected action error",
    "lede": "wagmi manages wallet connections through connectors and only exposes write actions when a connector is active. Calling writeContract, sendTransaction or signMessage before connecting, or after the wallet disconnected, fails with ConnectorNotConnectedError. Common in apps during SSR hydration, after page reloads before reconnection completes, or when a user disconnects from the wallet while a page is open.",
    "short": [
      {
        "b": "No active connector.",
        "t": "The action needs a connected wallet, but wagmi has no live connector for it."
      },
      {
        "b": "Check isConnected first.",
        "t": "Use useAccount().isConnected and disable actions until a wallet is connected."
      },
      {
        "b": "Reconnect on load.",
        "t": "Wagmi attempts reconnect on mount; wait for its status to settle before enabling writes."
      }
    ],
    "blocks": [
      {
        "h": "Guarding actions",
        "p": [
          "In React, read connection status from useAccount and only enable buttons when isConnected is true. In imperative code, check config.state.status or the connector state before calling actions. If a write throws ConnectorNotConnectedError, trigger the connect modal and store the intended action to retry after connecting."
        ],
        "code": {
          "lines": [
            "const { isConnected, status } = useAccount();",
            "const { writeContractAsync } = useWriteContract();",
            "async function onSubmit() {",
            "  if (!isConnected) return openConnectModal();",
            "  try { await writeContractAsync({ ...request }); }",
            "  catch (e) { if (e.name === \"ConnectorNotConnectedError\") openConnectModal(); else throw e; }",
            "}"
          ]
        }
      },
      {
        "h": "Common triggers",
        "p": [
          "Reloading the page during the brief window before wagmi reconnects, calling an action from a component outside the WagmiProvider, disconnecting the wallet while a form is open, or using a connector that was removed from config after a config change with a stale persisted state."
        ],
        "table": {
          "head": [
            "Trigger",
            "Fix"
          ],
          "rows": [
            [
              "Action before reconnect finishes",
              "Wait for status to be connected, disable buttons while connecting"
            ],
            [
              "Disconnected wallet in another tab",
              "Check isConnected at submit time"
            ],
            [
              "Stale persisted connector after config change",
              "Clear storage or version the config"
            ],
            [
              "Component outside provider",
              "Ensure WagmiProvider wraps the tree"
            ]
          ]
        }
      },
      {
        "h": "SSR and hydration",
        "p": [
          "During server-side rendering wagmi cannot read wallet state, so components render disconnected on the server and reconnect on the client. This causes hydration mismatches and briefly applicable ConnectorNotConnectedError if buttons fire too early. Guard wallet-dependent UI with a mounted flag or use wagmi's SSR helpers so server and client markup match."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does ConnectorNotConnectedError mean in wagmi?",
        "a": "A wagmi action was called without an active wallet connector, either before connecting or after a disconnect."
      },
      {
        "q": "How do I fix it?",
        "a": "Check useAccount().isConnected before write actions, wait for reconnection on load and open the connect modal when disconnected."
      },
      {
        "q": "Why does it happen right after page reload?",
        "a": "Wagmi attempts to reconnect stored connectors asynchronously; actions fired before that finishes see no connected connector."
      },
      {
        "q": "Why does it happen only in production SSR builds?",
        "a": "Server rendering has no wallet state and hydration may differ; guard wallet UI until mounted so actions are only enabled on the client."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wagmi-hydration-ssr-disconnected.html",
        "t": "wagmi hydration SSR disconnected",
        "d": "SSR hydration mismatches that make wagmi render as disconnected."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-accounts-empty-connect-required.html",
        "t": "Empty accounts before connect",
        "d": "The underlying EIP-1193 account permission state."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-4100-unauthorized-request.html",
        "t": "Error 4100 unauthorized",
        "d": "A related unauthorized request error from the provider."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-wagmi-hydration-ssr-disconnected",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · wagmi",
    "question": "Why does wagmi show disconnected during server-side rendering?",
    "shortQ": "On the server there is no window or localStorage, so wagmi cannot read the wallet connection and renders as disconnected. On the client it reconnects asynchronously, causing a hydration mismatch or a flash of the connect button. Configure wagmi with cookieStorage and ssr: true, and delay wallet-dependent UI until mounted.",
    "title": "wagmi Hydration and SSR: The Disconnected Flash | AutoCat",
    "desc": "wagmi renders disconnected during SSR because wallets and storage exist only in the browser. Use cookieStorage with ssr: true and a mounted guard to avoid hydration mismatches.",
    "keywords": "wagmi ssr disconnected, wagmi hydration mismatch, wagmi cookieStorage ssr true, nextjs wagmi connect button flash, wagmi useAccount server render",
    "lede": "Wagmi reads wallet state from browser APIs: injected providers, localStorage and wallet extensions. During server-side rendering none of that exists, so useAccount reports disconnected. The HTML sent to the browser shows the disconnected state; on the client wagmi reconnects after mount and changes to connected, causing React hydration mismatch warnings or a visible flash of the connect button. Wagmi provides configuration and hooks to make SSR consistent.",
    "short": [
      {
        "b": "Server has no wallet state.",
        "t": "SSR cannot access window or localStorage, so the first render is always disconnected."
      },
      {
        "b": "Configure cookieStorage and ssr.",
        "t": "createConfig with storage: createStorage({ storage: cookieStorage }) and ssr: true keeps server and client in sync."
      },
      {
        "b": "Guard wallet UI until mounted.",
        "t": "Render wallet-dependent components only after a mounted flag becomes true on the client."
      }
    ],
    "blocks": [
      {
        "h": "SSR-safe wagmi config",
        "p": [
          "Pass cookieStorage as the storage and set ssr true in createConfig so wagmi can read connection state from cookies sent with the request. In Next.js, include cookie headers in server-side requests for the provider. Also wrap the app in WagmiProvider with a QueryClientProvider."
        ],
        "code": {
          "lines": [
            "import { createConfig, http, createStorage, cookieStorage } from \"wagmi\";",
            "import { mainnet } from \"wagmi/chains\";",
            "import { injected } from \"wagmi/connectors\";",
            "export const config = createConfig({",
            "  chains: [mainnet], ssr: true,",
            "  storage: createStorage({ storage: cookieStorage }),",
            "  connectors: [injected()], transports: { [mainnet.id]: http() },",
            "});"
          ]
        }
      },
      {
        "h": "Avoiding hydration warnings",
        "p": [
          "Set a mounted flag in useEffect and render neutral markup on the server and first client render; after mount, render the real account UI. Alternatively use a client-only component with dynamic import and ssr: false for the wallet button. Never read window.localStorage at module scope during render."
        ],
        "table": {
          "head": [
            "Symptom",
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Hydration mismatch warning in console",
              "Server HTML differs from first client render",
              "Mounted guard or ssr: true cookie storage"
            ],
            [
              "Connect button flashes then shows address",
              "Reconnect occurs after mount",
              "Delay wallet UI until mounted"
            ],
            [
              "Always disconnected in production",
              "Config not using SSR storage",
              "Set ssr: true and cookieStorage"
            ],
            [
              "ConnectorNotConnectedError on mount",
              "Actions fired before reconnect",
              "Wait for status to become connected"
            ]
          ]
        }
      },
      {
        "h": "Broader pattern",
        "p": [
          "Even outside wagmi, any wallet-dependent UI faces the same SSR problem: the server cannot know the user's wallet. Keeping server-rendered HTML neutral and moving connection state into a client component is the reliable pattern. Test by loading the page with JavaScript disabled and with a connected wallet to compare markup."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does wagmi show disconnected on the server?",
        "a": "Server-side rendering has no window or localStorage access, so wagmi cannot detect an injected wallet and renders as disconnected."
      },
      {
        "q": "How do I fix wagmi hydration mismatch?",
        "a": "Set ssr: true with cookieStorage in createConfig and delay wallet-dependent UI until the component has mounted on the client."
      },
      {
        "q": "Does ssr: true reconnect the wallet automatically?",
        "a": "It allows wagmi to read persisted state consistently; the actual wallet connection still completes on the client after mount."
      },
      {
        "q": "Can I use dynamic import with ssr false instead?",
        "a": "Yes. Rendering the wallet button only on the client with next/dynamic and ssr: false avoids hydration differences."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wagmi-connector-not-connected-error.html",
        "t": "wagmi ConnectorNotConnectedError",
        "d": "Errors from actions fired before reconnect finishes."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-provider-not-found-window-ethereum.html",
        "t": "window.ethereum undefined",
        "d": "Client-side detection when no provider exists."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-accounts-empty-connect-required.html",
        "t": "Empty accounts before connect",
        "d": "Why passive account reads return empty on first render."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-hardhat-network-not-defined-config",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Hardhat",
    "question": "Why does Hardhat say network hardhat is not defined?",
    "shortQ": "Hardhat resolves the name passed to --network against the networks object in hardhat.config.js or .ts. The error means that name is missing or misspelled there, or the config failed to load. Built-in networks include hardhat and localhost; add a custom entry with url and chainId for any other name, and check that the config file exports the networks correctly.",
    "title": "Hardhat Network Not Defined: Config and --network | AutoCat",
    "desc": "Hardhat network not defined (HH100) means --network or hardhat.config's default network name does not exist under networks. Use built-in hardhat or localhost or add a custom network entry.",
    "keywords": "hardhat network hardhat is not defined, HH100 network not defined, hardhat --network config, hardhat networks url chainId, hardhat localhost network",
    "lede": "Hardhat tools take a network name and look it up in the configuration. The built-in in-process network is called hardhat and the local node is localhost. Any other name such as sepolia, mainnet or polygon must be defined under networks in the config file with an RPC URL and chain ID. Getting the name wrong, or defining it in a different config file than the one being run, produces the network is not defined error.",
    "short": [
      {
        "b": "The name is not in config.",
        "t": "Hardhat looks up the --network name under networks in hardhat.config.js or .ts."
      },
      {
        "b": "Built-ins: hardhat and localhost.",
        "t": "Use hardhat for in-process tests and localhost for a running node."
      },
      {
        "b": "Add custom networks explicitly.",
        "t": "Define url and chainId under networks.&lt;name&gt; and keep the same name in every command."
      }
    ],
    "blocks": [
      {
        "h": "Defining a custom network",
        "p": [
          "Add the network under the networks key in your config file. For mainnet or testnet use an RPC URL and the chain ID; accounts can be provided via environment variables so private keys are not committed. Then pass the same key to --network, or set defaultNetwork in the config."
        ],
        "code": {
          "lines": [
            "module.exports = {",
            "  networks: {",
            "    hardhat: { chainId: 31337 },",
            "    localhost: { url: \"http://127.0.0.1:8545\" },",
            "    sepolia: { url: process.env.SEPOLIA_RPC_URL, accounts: [process.env.PRIVATE_KEY] }",
            "  }",
            "};",
            "// npx hardhat run scripts/deploy.js --network sepolia"
          ]
        }
      },
      {
        "h": "Why the network is missing",
        "p": [
          "The config file is TypeScript and failed to compile or export networks. The command is run from a directory without that config, so Hardhat uses a default empty config. The network name has a typo or wrong case. Using a third-party plugin's network name without installing or configuring the plugin also triggers it."
        ],
        "table": {
          "head": [
            "Symptom",
            "Check"
          ],
          "rows": [
            [
              "Error names a network you defined",
              "Config file location, export syntax and compile errors"
            ],
            [
              "--network hardhat fails in tests",
              "A custom config overwrote the networks object incorrectly"
            ],
            [
              "Command run from another folder",
              "Run from the project root with hardhat.config"
            ],
            [
              "Plugin network like fork",
              "Plugin installed and configured"
            ]
          ]
        }
      },
      {
        "h": "Default network and best practices",
        "p": [
          "You can set defaultNetwork in config to avoid passing --network every time, and create named configs via environment variables for deploy scripts. Keep secrets in .env and load them with dotenv. In tests, the default hardhat network needs no definition, but its settings such as forking, chainId or allowUnlimitedContractSize go under networks.hardhat."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'network hardhat is not defined' mean?",
        "a": "Hardhat could not find a network with that name in the config's networks object, usually due to a missing or misspelled entry or a broken config."
      },
      {
        "q": "What are Hardhat's built-in networks?",
        "a": "The in-process hardhat network and the localhost network pointing at a local node; all other network names must be configured explicitly."
      },
      {
        "q": "How do I add a custom network in Hardhat?",
        "a": "Add a networks entry with url, chainId and accounts in hardhat.config.js or .ts, then run commands with --network &lt;name&gt;."
      },
      {
        "q": "Why is it ignoring my hardhat.config.ts?",
        "a": "You may be running from the wrong directory or have a TypeScript error preventing the config from loading; check the working directory and compile output."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-hardhat-fork-block-not-found.html",
        "t": "Hardhat fork block not found",
        "d": "Fork configuration issues in the hardhat network."
      },
      {
        "h": "/qa/crypto-evmdev-hardhat-nonce-already-used-local.html",
        "t": "Hardhat nonce already used",
        "d": "Another local network state problem during tests."
      },
      {
        "h": "/qa/crypto-evmdev-foundry-fork-url-missing-error.html",
        "t": "Foundry fork URL missing",
        "d": "The Foundry equivalent of RPC configuration errors."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-hardhat-nonce-already-used-local",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Hardhat",
    "question": "Why does Hardhat throw nonce has already been used?",
    "shortQ": "Hardhat's local network rejected a transaction whose nonce was already mined or pending. This usually comes from hard-coding nonces, reusing a signed transaction, or stale nonce state after resetting or forking the network. Do not set nonce manually, reset the network with hardhat_reset or restart the node, and let ethers or viem fetch the nonce.",
    "title": "Hardhat Nonce Already Used: Resetting the Fork | AutoCat",
    "desc": "Hardhat nonce has already been used happens when a transaction reuses a mined nonce, often after resets, forks or manual nonce overrides. Let signers fetch nonces and reset network state.",
    "keywords": "hardhat nonce has already been used, hardhat nonce error, hardhat_reset nonce, hardhat fork nonce conflict, hardhat send transaction nonce",
    "lede": "The Hardhat network enforces the same nonce rules as mainnet: each account's transactions must use sequential nonces. In local testing the error usually comes from the test setup rather than the contract: a hard-coded nonce, the same signed transaction sent twice, nonce counters that survive a network reset, or impersonated accounts with existing nonce history on a fork. The fix is almost always to stop overriding nonces and to reset local state.",
    "short": [
      {
        "b": "Do not hard-code nonces.",
        "t": "Let ethers or viem query the pending nonce for each transaction."
      },
      {
        "b": "Reset the local network.",
        "t": "hardhat_reset or restarting the node clears stale nonce state in tests."
      },
      {
        "b": "Forged transactions cannot be replayed.",
        "t": "Sending the same signed raw transaction twice always reuses its nonce."
      }
    ],
    "blocks": [
      {
        "h": "Fixing the test setup",
        "p": [
          "Remove any explicit nonce field from transactions and helper calls. If your test calls hardhat_reset between cases, re-fetch signers and nonce state afterward. When using fixtures like loadFixture, ensure the fixture returns fresh contract instances tied to the current snapshot rather than reusing objects from an earlier state."
        ],
        "code": {
          "lines": [
            "// avoid hard-coded nonce",
            "// await wallet.sendTransaction({ to, value, nonce: 0 });",
            "// let the signer resolve the nonce",
            "await wallet.sendTransaction({ to, value });",
            "// or reset local network between cases",
            "await network.provider.send(\"hardhat_reset\");"
          ]
        }
      },
      {
        "h": "Fork and impersonation cases",
        "p": [
          "On a forked network, a real account already has a nonce at the fork block. If you impersonate that account and send a transaction without adjusting the nonce or funding it, conflicting nonces can appear. Hardhat sets impersonated accounts correctly when you omit nonce; if you set nonce based on a stale value, it collides. Reset the fork to get consistent state."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Hard-coded nonce in script",
              "Omit nonce; let library fetch pending"
            ],
            [
              "Same raw transaction sent twice",
              "Send a new transaction instead of replaying bytes"
            ],
            [
              "Stale state after hardhat_reset",
              "Refetch signers and balances after reset"
            ],
            [
              "Impersonated fork account nonce",
              "Do not set nonce; ensure account is funded"
            ],
            [
              "Multiple parallel sends from one account",
              "Queue sends or assign incrementing nonces"
            ]
          ]
        }
      },
      {
        "h": "Debugging nonce state",
        "p": [
          "Read the account's transaction count with the pending tag and compare it with the nonce in your transaction. Hardhat also offers methods like getTransactionCount and network helpers to inspect state. In tests that deliberately test nonce behavior, snapshot and revert the network around each case so state does not leak between them."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Hardhat say nonce has already been used?",
        "a": "A transaction used a nonce that Hardhat has already mined or queued, often from manual nonce overrides, replays or stale state after a reset."
      },
      {
        "q": "How do I reset nonce state on the Hardhat network?",
        "a": "Call hardhat_reset through network.provider or restart the node; tests can snapshot and revert between cases."
      },
      {
        "q": "Should I set nonce manually in Hardhat tests?",
        "a": "Normally no. Let the signer fetch the pending nonce unless a test specifically exercises nonce ordering."
      },
      {
        "q": "Why does it happen on a fork with an impersonated account?",
        "a": "The impersonated account has an existing nonce on the fork; setting a nonce manually can conflict with the fork's state."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-nonce-expired-retry.html",
        "t": "ethers NONCE_EXPIRED",
        "d": "The same nonce concept on real networks."
      },
      {
        "h": "/qa/crypto-evmdev-hardhat-fork-block-not-found.html",
        "t": "Hardhat fork block not found",
        "d": "Fork configuration failures that need resetting the network."
      },
      {
        "h": "/qa/crypto-evmdev-hardhat-network-not-defined-config.html",
        "t": "Hardhat network not defined",
        "d": "Config errors when running commands against the wrong network."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-hardhat-fork-block-not-found",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Hardhat",
    "question": "Why does a Hardhat fork fail with block not found?",
    "shortQ": "The forking configuration points to an RPC that does not have the requested block: the block number may be beyond the latest block, the RPC may be pruned or not an archive node, or the URL is for a different network than expected. Verify the block exists with cast block or eth_getBlockByNumber, use a current block number or an archive RPC, and confirm the chain ID.",
    "title": "Hardhat Fork: Block Not Found or Wrong Chain | AutoCat",
    "desc": "Hardhat fork errors about a missing block come from a block number beyond the RPC head, a pruned non-archive node or a wrong network URL. Check the block exists and use an archive RPC.",
    "keywords": "hardhat fork block not found, hardhat forking blockNumber, hardhat fork archive node, hardhat fork wrong chain id, hardhat fork header not found",
    "lede": "Hardhat forking fetches state from a remote RPC at a specific block. If the node cannot serve that block, Hardhat fails during startup or on the first call that reads state from it. Public RPCs often prune older state and refuse requests for history; a typo in the block number or a testnet URL used for a mainnet fork produces the same failure.",
    "short": [
      {
        "b": "Block must exist on the RPC.",
        "t": "Use a block number at or below the latest block on that endpoint."
      },
      {
        "b": "Forking needs archive state.",
        "t": "Historical state queries require an archive node once the block is old."
      },
      {
        "b": "URL must match the intended chain.",
        "t": "A testnet URL for a mainnet block number returns not found."
      }
    ],
    "blocks": [
      {
        "h": "Config and verification",
        "p": [
          "Set forking under networks.hardhat with the url and optional blockNumber. Before running, query the block with eth_getBlockByNumber or cast block &lt;number&gt; --rpc-url &lt;url&gt; to confirm it exists and the RPC serves the chain you expect. Omit blockNumber to fork the latest block when you do not need reproducibility."
        ],
        "code": {
          "lines": [
            "hardhat: {",
            "  forking: { url: process.env.MAINNET_RPC_URL, blockNumber: 19000000 }",
            "}",
            "// verify:",
            "// cast block 19000000 --rpc-url $MAINNET_RPC_URL",
            "// cast chain-id --rpc-url $MAINNET_RPC_URL"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "A blockNumber taken from a block explorer on another network, a future block from before the chain caught up, or an RPC provider returning 'header not found' because the block is pruned. Some free endpoints restrict archive requests entirely, so even a recent block might fail. Rate-limited or failing endpoints also surface as missing blocks during fork startup."
        ],
        "table": {
          "head": [
            "Error or symptom",
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "header not found / block not found",
              "Block pruned or RPC not archive",
              "Use an archive RPC or a more recent block"
            ],
            [
              "Block number too high",
              "Beyond current head",
              "Use latest or a lower blockNumber"
            ],
            [
              "Wrong chain state",
              "URL points at another network",
              "Check chain ID and URL"
            ],
            [
              "Intermittent failures",
              "RPC rate limit or flaky endpoint",
              "Switch provider or add retries"
            ]
          ]
        }
      },
      {
        "h": "Stability tips",
        "p": [
          "Pin a block number for reproducible tests and make sure your CI has access to an archive-quality RPC for that block. Cache the fork state when possible or pin tests to recent blocks. When tests only need a few contracts, you can also fork with a block close to now and use storage overrides instead of fetching deep historical state."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Hardhat forking say block not found?",
        "a": "The RPC cannot serve the requested block, typically because the block does not exist on that chain or the endpoint is pruned and not an archive node."
      },
      {
        "q": "Do I need an archive node for Hardhat forking?",
        "a": "Yes for historical blocks whose state has been pruned; recent blocks work on standard nodes."
      },
      {
        "q": "Should I pin a block number when forking?",
        "a": "Yes for reproducible tests, as long as your RPC supports archive state for that block; otherwise omit it to fork latest."
      },
      {
        "q": "Why does the same config work sometimes and fail other times?",
        "a": "The RPC endpoint may be rate limited or unstable; switch provider or ensure the pinned block is available."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-hardhat-nonce-already-used-local.html",
        "t": "Hardhat nonce already used",
        "d": "Local network state issues after fork resets."
      },
      {
        "h": "/qa/crypto-evmdev-foundry-fork-url-missing-error.html",
        "t": "Foundry fork URL missing error",
        "d": "Setting up RPC endpoints for Foundry fork tests and scripts."
      },
      {
        "h": "/qa/crypto-evmdev-hardhat-network-not-defined-config.html",
        "t": "Hardhat network not defined",
        "d": "Config lookup errors for network names."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-foundry-fork-url-missing-error",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Foundry",
    "question": "Why does forge test fail with failed to get chain id or missing fork URL?",
    "shortQ": "The fork URL is empty or unreachable. forge test --fork-url reads the value you pass or the configured RPC alias; if the environment variable is unset or the RPC rejects the request, forge cannot get the chain ID and fails. Set ETH_RPC_URL or define [rpc_endpoints] in foundry.toml and pass the alias or variable correctly.",
    "title": "Foundry Fork URL Missing: RPC and API Key Setup | AutoCat",
    "desc": "forge test fork errors mean the fork URL is empty or the RPC failed to answer chain ID. Set ETH_RPC_URL or foundry.toml rpc_endpoints, load .env and verify the endpoint.",
    "keywords": "foundry fork url missing, forge test failed to get chain id, ETH_RPC_URL foundry, foundry.toml rpc_endpoints, forge --fork-url env",
    "lede": "Foundry fork tests need an RPC endpoint to copy state from. You provide it with --fork-url, a named RPC from foundry.toml, or the ETH_RPC_URL environment variable. When the URL is empty, the environment file is not loaded, the API key is missing or the endpoint returns an error, forge reports failed to get chain id or a missing fork URL error.",
    "short": [
      {
        "b": "The fork URL is empty.",
        "t": "ETH_RPC_URL is unset or --fork-url received a variable that expanded to nothing."
      },
      {
        "b": "Configure rpc_endpoints.",
        "t": "Define named RPCs in foundry.toml under [rpc_endpoints] and pass the alias to --fork-url."
      },
      {
        "b": "Load env and test the URL.",
        "t": "Load .env, verify with cast chain-id --rpc-url, and check that the API key is valid."
      }
    ],
    "blocks": [
      {
        "h": "Configuring fork URLs in Foundry",
        "p": [
          "Foundry reads foundry.toml for rpc_endpoints aliases such as mainnet = \"${ETH_RPC_URL}\". The variable is resolved from the environment; make sure it is exported in the shell or loaded with dotenv before running forge. Then run forge test --fork-url mainnet or set [profile.default] with an ethers alias."
        ],
        "code": {
          "lines": [
            "# foundry.toml",
            "[rpc_endpoints]",
            "mainnet = \"${ETH_RPC_URL}\"",
            "",
            "# shell",
            "export ETH_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/KEY",
            "cast chain-id --rpc-url $ETH_RPC_URL",
            "forge test --fork-url mainnet -vv"
          ]
        }
      },
      {
        "h": "Why chain ID fetch fails",
        "p": [
          "Forge calls eth_chainId to identify the fork network. If the endpoint returns 401 unauthorized (bad API key), 429 rate limit, HTML from a wrong URL or a DNS error, the chain ID call fails. Check the URL in a browser or with curl and verify the API key has access to that network. Some providers use different keys or URLs per chain."
        ],
        "table": {
          "head": [
            "Symptom",
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "fork URL is empty",
              "Env var not set",
              "Export ETH_RPC_URL or load .env"
            ],
            [
              "401 unauthorized",
              "Missing or wrong API key",
              "Check provider key and URL"
            ],
            [
              "429 too many requests",
              "Rate limit",
              "Use a dedicated key or back off"
            ],
            [
              "Wrong chain data",
              "URL alias points to another network",
              "Verify with cast chain-id"
            ]
          ]
        }
      },
      {
        "h": "Forking in CI",
        "p": [
          "CI environments do not have your shell exports, so set the RPC URL in repository secrets and pass it to the test step. Pin a fork block with --fork-block-number for reproducible tests and ensure the provider can serve archive state for that block. Keep RPC keys out of foundry.toml by using environment substitution."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does forge test say failed to get chain id?",
        "a": "The fork RPC URL is empty, unreachable or returning an error, so forge could not call eth_chainId on it."
      },
      {
        "q": "How do I set the fork URL for forge?",
        "a": "Export ETH_RPC_URL, or define mainnet = \"${ETH_RPC_URL}\" under [rpc_endpoints] in foundry.toml and pass --fork-url mainnet."
      },
      {
        "q": "Why is my .env not loaded?",
        "a": "Foundry does not always auto-load .env; export the variables in your shell, use dotenv run, or configure the environment in your shell profile or CI."
      },
      {
        "q": "Does --fork-url need an archive node?",
        "a": "For older fork block numbers yes, because forge fetches historical state; recent blocks can often be served by standard nodes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-hardhat-fork-block-not-found.html",
        "t": "Hardhat fork block not found",
        "d": "The Hardhat equivalent of fork RPC configuration issues."
      },
      {
        "h": "/qa/crypto-evmdev-foundry-cast-send-gas-estimate-fail.html",
        "t": "cast send gas estimation failure",
        "d": "The next common Foundry CLI error after RPC setup."
      },
      {
        "h": "/qa/crypto-evmdev-foundry-evm-error-revert-decode.html",
        "t": "Foundry EvmError: Revert traces",
        "d": "Reading revert traces once fork tests run."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-foundry-cast-send-gas-estimate-fail",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Foundry",
    "question": "Why does cast send fail with gas required exceeds allowance?",
    "shortQ": "cast send estimates gas before sending; if the transaction would revert or the account lacks balance or allowance, the node returns a gas estimation error like gas required exceeds allowance. Run cast call or cast estimate with the same from address and arguments to see the real reason, fix contract preconditions or funding, and only then send with an explicit --gas-limit if needed.",
    "title": "Foundry cast send: Gas Estimation Failed | AutoCat",
    "desc": "cast send gas estimation errors mean the transaction simulation failed: revert, missing allowance, insufficient balance or wrong args. Use cast call and cast estimate to diagnose before sending.",
    "keywords": "cast send gas required exceeds allowance, foundry cast send gas estimation failed, cast estimate revert, cast send --gas-limit, cast call decrypt revert",
    "lede": "By default <code>cast send</code> asks the node to estimate gas for the transaction before broadcasting. If estimation fails, cast aborts and prints the RPC error, often 'gas required exceeds allowance' or a revert. That is useful protection: the transaction would likely have reverted on chain and cost fees. Diagnose with <code>cast call</code> or <code>cast estimate</code> using the same parameters.",
    "short": [
      {
        "b": "Estimation simulates the transaction.",
        "t": "A revert, missing allowance or low balance makes gas estimation fail before anything is sent."
      },
      {
        "b": "Reproduce with cast call.",
        "t": "Use the same from, to, signature and args to see the revert or return data."
      },
      {
        "b": "Override gas only knowingly.",
        "t": "Pass --gas-limit only after confirming the transaction succeeds with that limit."
      }
    ],
    "blocks": [
      {
        "h": "Diagnosing with cast",
        "p": [
          "Use cast call to execute the function as eth_call and print the revert reason or return value. Check the sender's balance for value plus gas, and for ERC-20 calls check allowance and balanceOf. If the transaction depends on a prior approval, send the approve first and wait for it to mine before the main transaction."
        ],
        "code": {
          "lines": [
            "cast call $CONTRACT \"swap(address,uint256)\" $TO $AMOUNT --from $FROM --rpc-url $RPC",
            "cast estimate $CONTRACT \"swap(address,uint256)\" $TO $AMOUNT --from $FROM --rpc-url $RPC",
            "cast send $CONTRACT \"swap(address,uint256)\" $TO $AMOUNT --private-key $PK --rpc-url $RPC",
            "# only after confirming success:",
            "cast send ... --gas-limit 500000"
          ]
        }
      },
      {
        "h": "Common failure reasons",
        "p": [
          "Missing ERC-20 allowance to the router, insufficient token or native balance, a deadline that already passed, slippage below current price impact, or a paused contract. Supplying a wrong function signature or argument type also causes the call to hit a fallback or revert. If the node itself is overloaded or the nonce is off, the message may mention gas even though the real problem is elsewhere."
        ],
        "table": {
          "head": [
            "Message",
            "Likely cause"
          ],
          "rows": [
            [
              "gas required exceeds allowance",
              "Revert or gas limit below simulated requirement"
            ],
            [
              "execution reverted: ERC20 insufficient allowance",
              "Approve first"
            ],
            [
              "insufficient funds for transfer",
              "Sender lacks native balance for value and gas"
            ],
            [
              "nonce too low",
              "Pending transaction or stale nonce"
            ],
            [
              "intrinsic gas too low",
              "Gas below 21000 or below data cost"
            ]
          ]
        }
      },
      {
        "h": "Other cast send flags worth knowing",
        "p": [
          "Use --legacy for legacy gas pricing on chains that expect it, --priority-gas-price and --gas-price for EIP-1559 fields, and --async to send without waiting. When testing on a fork or local node, make sure the private key account is funded. Verify the transaction hash with cast receipt after sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does cast send fail with gas required exceeds allowance?",
        "a": "The node's gas estimation simulation failed, usually because the transaction would revert, the allowance is missing or the account lacks funds."
      },
      {
        "q": "How do I see the actual revert reason?",
        "a": "Run cast call with the same target, signature, args and --from; it prints the revert reason or return data."
      },
      {
        "q": "Should I pass --gas-limit to bypass the error?",
        "a": "Only if you have verified the transaction succeeds with that gas limit; otherwise it may revert on chain and you still pay gas."
      },
      {
        "q": "Why does cast call succeed but cast send fail?",
        "a": "The call may use a different sender or state; pass the same --from and check balance and allowance for the sender that will send the transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-foundry-evm-error-revert-decode.html",
        "t": "Foundry EvmError: Revert traces",
        "d": "Reading deeper traces when a call reverts without a reason."
      },
      {
        "h": "/qa/crypto-evmdev-wallet-32000-invalid-input-gas.html",
        "t": "RPC error -32000 gas errors",
        "d": "The node-level error messages behind cast failures."
      },
      {
        "h": "/qa/crypto-evmdev-foundry-fork-url-missing-error.html",
        "t": "Foundry fork URL missing",
        "d": "RPC configuration issues before sending transactions."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-foundry-evm-error-revert-decode",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Foundry",
    "question": "How do I decode EvmError: Revert in a Foundry trace?",
    "shortQ": "Run forge test with higher verbosity such as -vvvv or -vvvvv to see the full call trace and the frame that reverted. Look at the revert data in the trace and decode it with cast 4byte or the contract ABI. If the trace only shows EvmError: Revert with no data, the contract reverted without a reason; narrow it down with console logs, assertions and a minimal reproduction.",
    "title": "Foundry EvmError Revert: Reading the Trace | AutoCat",
    "desc": "EvmError: Revert in Foundry traces means a call reverted. Increase verbosity, find the deepest reverting frame, decode revert data with the ABI or cast 4byte, and inspect state before the call.",
    "keywords": "foundry EvmError Revert, forge test -vvvv revert, decode revert data foundry, cast 4byte revert selector, solidity trace revert frame",
    "lede": "Foundry tests show <code>EvmError: Revert</code> when a Solidity call reverts without a decoded reason, often because the test runner has no ABI or the require had no message. The trace output with higher verbosity shows each call frame with gas, inputs and outputs, so you can locate the exact call that failed and inspect its revert data. Turning that data into an error name tells you what to fix.",
    "short": [
      {
        "b": "Increase verbosity.",
        "t": "forge test -vvvv prints the trace; -vvvvv shows more detail including setup."
      },
      {
        "b": "Find the reverting frame.",
        "t": "Look for the deepest frame showing [Revert] and inspect its input and output."
      },
      {
        "b": "Decode the revert data.",
        "t": "Use the ABI or cast 4byte on the selector to identify the custom error or reason."
      }
    ],
    "blocks": [
      {
        "h": "Reading the trace and decoding",
        "p": [
          "The trace is indented by call depth. The failing call is usually the deepest one before the revert propagates up. Output data next to the revert contains the selector and encoded arguments. Match the selector against the contract ABI; for unknown selectors, cast 4byte looks it up in an open signature database."
        ],
        "code": {
          "lines": [
            "forge test --match-test testSwap -vvvv",
            "# trace shows: ├─ [12345] Router.swap(...) [Revert] EvmError: Revert",
            "# find revert data hex, then:",
            "cast 4byte 0x08c379a0            # Error(string)",
            "cast 4byte-calldata 0x08c379a0... # decode the string",
            "# for custom errors: forge inspect Contract errors or use the ABI"
          ]
        }
      },
      {
        "h": "Why no reason appears",
        "p": [
          "Foundry decodes revert reasons when it knows the contract interface. Calling through a low-level call, an interface without the custom error, or a require without a message yields just 'EvmError: Revert'. Also an out-of-gas condition inside a call can appear as a revert in some traces; check gas usage near the failing call."
        ],
        "table": {
          "head": [
            "Trace shows",
            "Meaning"
          ],
          "rows": [
            [
              "EvmError: Revert with data",
              "Decode selector and args from the output"
            ],
            [
              "EvmError: Revert with no data",
              "require without message, custom error unknown or low-level call"
            ],
            [
              "OutOfGas",
              "Increase gas or optimize the call; may appear as revert in inner frames"
            ],
            [
              "Revert in only the test function",
              "Test assertion failed rather than contract revert"
            ]
          ]
        }
      },
      {
        "h": "Tools for harder cases",
        "p": [
          "Use forge test -vvvvv to include setUp traces, cast run &lt;txhash&gt; to trace a mainnet transaction locally against a fork, and console.log from forge-std to print intermediate values. Snapshot tests with vm.snapshot and write a minimal reproduction test that calls only the failing function to isolate the issue."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does EvmError: Revert mean in Foundry?",
        "a": "A contract call in the test reverted; the trace at high verbosity shows which frame failed and its revert data."
      },
      {
        "q": "How do I see the full Foundry trace?",
        "a": "Run forge test with -vvvv (or -vvvvv for more detail) to print call traces with inputs and outputs."
      },
      {
        "q": "How do I decode a revert selector?",
        "a": "Use the contract ABI with cast or forge inspect, or look up the 4-byte selector with cast 4byte for common errors."
      },
      {
        "q": "Why is there no revert reason?",
        "a": "The contract used require without a message, a custom error not in the ABI, a low-level call, or ran out of gas."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-foundry-cast-send-gas-estimate-fail.html",
        "t": "cast send gas estimation failure",
        "d": "Reverts showing up as gas estimation errors in the CLI."
      },
      {
        "h": "/qa/crypto-evmdev-viem-contract-function-reverted-decode.html",
        "t": "Decoding revert errors generally",
        "d": "How revert selectors and custom errors are decoded."
      },
      {
        "h": "/qa/crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51.html",
        "t": "Solidity panic codes",
        "d": "Panic codes that appear in Foundry revert output."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-etherscan-already-verified-constructor-args",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Etherscan",
    "question": "Why does Etherscan say contract already verified or constructor args fail?",
    "shortQ": "Already verified means the exact source and settings are already on Etherscan for that address, so no action is needed unless you want to verify a different implementation or proxy. Constructor argument failures mean the ABI-encoded arguments you pasted do not match the deployment input; encode them with the exact constructor types using cast abi-encode or the deploy tool's artifact, and use the matching compiler version and optimizer settings.",
    "title": "Etherscan Verify: Constructor Arguments and Already Verified | AutoCat",
    "desc": "Etherscan already verified means source matches; constructor argument errors mean encoding or types differ from the deployment. ABI-encode with cast or the deployment tool and match compiler settings.",
    "keywords": "etherscan already verified contract, etherscan constructor arguments invalid, verify contract constructor args mismatch, cast abi-encode constructor, etherscan verify proxy implementation",
    "lede": "Etherscan verification compares the source code you submit, compiled with the exact compiler version, optimizer settings and EVM version, against the bytecode deployed at the address. Constructor arguments are appended to the creation bytecode, so they must be ABI-encoded with the exact types. Two frequent messages are 'Contract source code already verified' and 'Invalid constructor arguments', each with a straightforward cause.",
    "short": [
      {
        "b": "Already verified is usually final.",
        "t": "The address already has verified source that matches its bytecode; you cannot verify different source for the same address."
      },
      {
        "b": "Constructor args must match exactly.",
        "t": "Types and order must match the constructor; encode with cast abi-encode or your framework's artifact."
      },
      {
        "b": "Match compiler settings.",
        "t": "Optimizer, runs, EVM version and compiler build must match the deployment transaction."
      }
    ],
    "blocks": [
      {
        "h": "Encoding constructor arguments",
        "p": [
          "Use the exact constructor signature. For a constructor taking an address and a uint256, encode with cast abi-encode \"constructor(address,uint256)\" &lt;addr&gt; &lt;value&gt; and paste the hex without the 0x prefix into Etherscan (Etherscan expects ABI-encoded hex, usually without 0x). For complex types like structs or arrays, encode as the constructor declares them."
        ],
        "code": {
          "lines": [
            "cast abi-encode \"constructor(address,uint256)\" 0xToken... 1000000000000000000",
            "# paste the resulting hex (without 0x) into Etherscan's constructor args field",
            "# or let Hardhat verify pass constructorArguments automatically:",
            "npx hardhat verify --network mainnet 0xADDRESS \"0xToken...\" \"1000000000000000000\""
          ]
        }
      },
      {
        "h": "Already verified and proxy contracts",
        "p": [
          "If Etherscan reports already verified, the implementation or contract is already public. For a proxy deployment, verify the proxy itself with the proxy standard (EIP-1967) and verify each implementation contract separately; submitting implementation source at the proxy address fails. If you redeployed an updated implementation, that is a new address that needs verification."
        ],
        "table": {
          "head": [
            "Message",
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Already verified",
              "Exact bytecode already has verified source",
              "Nothing to do; verify other implementations separately"
            ],
            [
              "Constructor arguments invalid",
              "Wrong types, order or encoding",
              "Re-encode with exact constructor signature"
            ],
            [
              "Bytecode does not match",
              "Different compiler, optimizer or source",
              "Match build settings from the deployment artifact"
            ],
            [
              "Proxy cannot be verified",
              "Proxy standard needs proxy ABI",
              "Use the proxy verification option in Etherscan"
            ]
          ]
        }
      },
      {
        "h": "Getting verification right the first time",
        "p": [
          "Verify right after deployment using the framework's built-in verify task, which reads the artifact and constructor args. Keep the exact compiler version, optimizer settings and libraries list from the build, including link addresses for libraries. For multi-part sources, use standard JSON input generated from the compiler settings you deployed with."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does already verified mean on Etherscan?",
        "a": "Exact source code matching the deployed bytecode is already verified for that address; you cannot submit different source for the same address."
      },
      {
        "q": "Why do my constructor arguments fail Etherscan verification?",
        "a": "They are not ABI-encoded with the exact constructor types and order, or the deployed bytecode came from different compiler settings."
      },
      {
        "q": "How do I verify a proxy contract?",
        "a": "Verify the proxy using Etherscan's proxy option or the proxy standard, and verify the implementation contract separately at its own address."
      },
      {
        "q": "How do I encode constructor arguments?",
        "a": "Use cast abi-encode with the constructor signature, or pass the arguments to hardhat verify or forge verify-contract, which encode them for you."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uups-unauthorized-call-context.html",
        "t": "Proxy call context for verification",
        "d": "Why proxies and implementations need separate verification and ABIs."
      },
      {
        "h": "/qa/crypto-evmdev-hardhat-network-not-defined-config.html",
        "t": "Hardhat network configuration",
        "d": "Setting up networks before running deploy and verify tasks."
      },
      {
        "h": "/qa/crypto-evmdev-transparent-proxy-admin-fallback.html",
        "t": "Transparent proxy admin fallback",
        "d": "How proxies affect verification and interaction."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v2-insufficient-liquidity",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap",
    "question": "What does 'UniswapV2: INSUFFICIENT_LIQUIDITY' mean?",
    "shortQ": "UniswapV2 returned INSUFFICIENT_LIQUIDITY because the pair's liquidity supply would be zero or the operation requires reserves that do not exist yet. It happens when swapping against an empty pair, minting initial liquidity incorrectly or burning the entire liquidity. Check getReserves; a new pair needs the first mint to seed liquidity and the pair burns MINIMUM_LIQUIDITY on that first mint.",
    "title": "UniswapV2 INSUFFICIENT_LIQUIDITY: Empty-or-First Pool | AutoCat",
    "desc": "UniswapV2 INSUFFICIENT_LIQUIDITY means the pair has no usable liquidity or the operation would zero it out. Check reserves, seed the first mint and never burn the last LP tokens.",
    "keywords": "UniswapV2 INSUFFICIENT_LIQUIDITY, uniswap v2 pair no liquidity, first mint minimum liquidity, burn all lp tokens revert, uniswapv2 getReserves zero",
    "lede": "Uniswap V2 pairs hold two token reserves and mint LP tokens representing a share of them. The pair requires liquidity to stay nonzero: the first mint permanently locks MINIMUM_LIQUIDITY, and burns or swaps that would work with zero reserves revert. INSUFFICIENT_LIQUIDITY is the router or pair reporting that the pool is empty or that the requested operation would leave it without liquidity.",
    "short": [
      {
        "b": "Pair has no reserves.",
        "t": "Swapping or burning on a pair with zero liquidity fails with this revert."
      },
      {
        "b": "First mint seeds liquidity.",
        "t": "The initial mint must send both tokens and mints the minimum liquidity lock."
      },
      {
        "b": "Do not burn the last LP.",
        "t": "Burning all LP tokens reverts because the pair keeps a small locked liquidity."
      }
    ],
    "blocks": [
      {
        "h": "Where it is thrown",
        "p": [
          "In Uniswap V2 core, swapping requires both reserves to be positive; the pair's swap function reverts with INSUFFICIENT_LIQUIDITY when reserve0 or reserve1 is zero. Minting checks that liquidity minted is above the minimum and the first mint locks 1000 wei of LP tokens. Burning checks that the LP balance and total supply are positive and that the sender does not burn everything that would leave the pool empty."
        ],
        "table": {
          "head": [
            "Operation",
            "Condition causing the revert"
          ],
          "rows": [
            [
              "swap",
              "Pair has zero reserve for either token"
            ],
            [
              "mint (first)",
              "Liquidity would be below MINIMUM_LIQUIDITY"
            ],
            [
              "burn",
              "LP balance zero or the burn would remove all liquidity"
            ],
            [
              "Router addLiquidity",
              "Pair exists but is not initialized with liquidity yet"
            ]
          ]
        }
      },
      {
        "h": "Fixing an empty or new pair",
        "p": [
          "For a new token, create the pair with the factory, then add the first liquidity through the router with both tokens approved. The first mint determines the initial price, so send the amounts carefully. Swaps must wait until liquidity exists; a quote from the router on an empty pair shows zero output or a revert."
        ],
        "code": {
          "lines": [
            "// check reserves first",
            "const [r0, r1] = await pair.getReserves();",
            "if (r0 === 0n || r1 === 0n) console.log(\"pair has no liquidity yet\");",
            "// seed first liquidity via router.addLiquidity (both tokens approved)"
          ]
        }
      },
      {
        "h": "When a pool used to have liquidity",
        "p": [
          "If reserves are now zero, all liquidity was removed by LPs. Anyone can add liquidity again, which re-initializes the pool price. For traders, a route through a zero-liquidity pool should be skipped in favor of another pair; for integrators, verify reserves before calling the router and handle the revert gracefully."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does UniswapV2 INSUFFICIENT_LIQUIDITY mean?",
        "a": "The pair has zero usable liquidity or the operation would leave it with none, so the pair contract reverted."
      },
      {
        "q": "How do I add initial liquidity to a new Uniswap V2 pair?",
        "a": "Create the pair, approve both tokens to the router and call addLiquidity; the first mint locks MINIMUM_LIQUIDITY and sets the initial price."
      },
      {
        "q": "Why can't I burn all my LP tokens?",
        "a": "The pair requires nonzero liquidity to remain; MINIMUM_LIQUIDITY is permanently locked at the first mint and burning everything reverts."
      },
      {
        "q": "Why does a swap quote return zero?",
        "a": "The pair is empty or the amount would move reserves to zero; check getReserves and use a pair with liquidity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-k-invariant-fee-token.html",
        "t": "UniswapV2: K with fee-on-transfer tokens",
        "d": "The invariant error when tokens take a fee on transfer."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-locked-reentrancy.html",
        "t": "UniswapV2: LOCKED reentrancy",
        "d": "The pair lock error when a malicious token re-enters."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "Uniswap V3 slippage check",
        "d": "The V3 equivalent of swap protection reverts."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v2-k-invariant-fee-token",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap",
    "question": "Why does a swap revert with 'UniswapV2: K' for a fee-on-transfer token?",
    "shortQ": "The V2 pair checks that after a swap the adjusted reserves still satisfy the constant product invariant. A fee-on-transfer token delivers less to the pair than the router sent, so the actual received amount is below the amount used in the router's calculation and the K check fails. Standard Uniswap V2 does not support tokens that take a fee on transfer.",
    "title": "UniswapV2: K Errors With Fee-On-Transfer Tokens | AutoCat",
    "desc": "UniswapV2: K reverts when the pair receives less than the router expects, a classic symptom of fee-on-transfer or rebasing tokens. Use a FoT-aware router or avoid such tokens in V2.",
    "keywords": "UniswapV2 K error fee on transfer, uniswapv2 k revert, fee on transfer token uniswap, rebasing token uniswap v2, uniswapv2 invariant k",
    "lede": "Uniswap V2's core safety check is the constant product invariant. For a swap, the pair checks that (balance0 * 1000 - amount0In * 300) * (balance1 * 1000 - amount1In * 300) >= reserve0 * reserve1 * 1000^2 using its actual token balances. If the input token takes a fee during transfer, the pair's balance increases by less than amountIn, the left side falls below the right side, and the transaction reverts with UniswapV2: K.",
    "short": [
      {
        "b": "The invariant check failed.",
        "t": "After the swap, adjusted reserves did not satisfy the constant product rule."
      },
      {
        "b": "Fee tokens deliver less.",
        "t": "Transfer fees or rebasing reduce how many tokens actually arrive at the pair."
      },
      {
        "b": "V2 does not support them.",
        "t": "Use a router or AMM designed for fee-on-transfer tokens, or avoid listing them in a standard V2 pair."
      }
    ],
    "blocks": [
      {
        "h": "Why the K check fails",
        "p": [
          "The router calls transfer to send tokens and then swap, expecting the pair to have received the full amount. With a fee token, the pair receives amount minus fee. The pair computes the invariant from actual balance increases, so its amountIn is smaller than the router assumed and the check fails. The same mismatch happens with tokens that burn on transfer or have dynamic balances."
        ],
        "table": {
          "head": [
            "Token behaviour",
            "Effect on V2 swap"
          ],
          "rows": [
            [
              "Fee on transfer",
              "Pair receives less than expected; K check fails"
            ],
            [
              "Rebasing token",
              "Reserve does not match balanceOf; swaps break"
            ],
            [
              "Token with max tx limit",
              "Transfer itself reverts or delivers partial"
            ],
            [
              "Standard ERC-20",
              "Works normally"
            ]
          ]
        }
      },
      {
        "h": "Workarounds",
        "p": [
          "Some forks or aggregators implement a supporting fee-on-transfer router that measures the actual balance difference before and after transfer and uses that amount. Standard Uniswap V2 router does not. If you are launching a fee token, use a protocol that documents support or implement your own carefully audited pair. For traders, route these tokens through an aggregator that simulates transfers or avoid V2 pools for them."
        ]
      },
      {
        "h": "Debugging a K revert",
        "p": [
          "Read the token's transfer logic to see whether it deducts a fee, burns tokens or uses reflection. Check the pair's reserves and balanceOf before and after the transfer in a test. Compare amountIn passed to swap with the actual balance increase. If amounts differ, the token is not V2-compatible and the fix belongs in the token design or router choice, not in gas settings."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does UniswapV2: K mean?",
        "a": "The pair's post-swap invariant check failed: the adjusted product of reserves fell below the required k value."
      },
      {
        "q": "Why does a fee-on-transfer token cause UniswapV2: K?",
        "a": "The pair receives less than the router expects because of the transfer fee, so the actual amounts sent do not satisfy the invariant."
      },
      {
        "q": "Can I swap a fee token on Uniswap V2?",
        "a": "Not reliably with the standard router; use a FoT-aware router or another AMM that measures actual received amounts."
      },
      {
        "q": "Is raising the slippage tolerance a fix?",
        "a": "No. Slippage settings do not change the pair's received balance; the invariant check fails regardless of tolerance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-insufficient-liquidity.html",
        "t": "UniswapV2 INSUFFICIENT_LIQUIDITY",
        "d": "The empty-pool liquidity error in the same pair contract."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "Uniswap V3 slippage check",
        "d": "Slippage and amount checks in the V3 pool."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-locked-reentrancy.html",
        "t": "UniswapV2: LOCKED",
        "d": "Reentrancy lock errors from tokens calling back into the pair."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-transferhelper-transfer-from-failed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap",
    "question": "Why does a token swap fail with TransferHelper: TRANSFER_FROM_FAILED?",
    "shortQ": "Uniswap's TransferHelper calls the token's transferFrom and reverts with TRANSFER_FROM_FAILED when the call fails or returns false. The usual causes are insufficient allowance to the router, insufficient token balance, a blacklisted or paused account, or a token that returns false or no data in unexpected ways. Approve the right amount and verify balance and token behavior.",
    "title": "TransferHelper TRANSFER_FROM_FAILED: Allowance or Tax | AutoCat",
    "desc": "Uniswap TransferHelper: TRANSFER_FROM_FAILED means the token's transferFrom failed: missing allowance, low balance, blacklist or a non-standard token. Check approval, balance and token restrictions.",
    "keywords": "TransferHelper TRANSFER_FROM_FAILED, uniswap transfer from failed, swap failed allowance, safe transfer from failed, ERC20 approve router uniswap",
    "lede": "The Uniswap V2 and V3 routers move your tokens with a library function called TransferHelper. It low-level calls the token, checks that the call succeeded and, if the token returned data, that the boolean is true. Any failure reverts with 'TransferHelper: TRANSFER_FROM_FAILED'. It is a generic wrapper, so the specific reason lies in the token or your approval state.",
    "short": [
      {
        "b": "Allowance or balance is short.",
        "t": "The router cannot pull the required input amount from your account."
      },
      {
        "b": "Token refuses the transfer.",
        "t": "Blacklists, paused tokens, max-wallet limits or fees can make transferFrom return false or revert."
      },
      {
        "b": "Approve and check first.",
        "t": "Approve the router for the exact amount, check balanceOf and token transfer rules."
      }
    ],
    "blocks": [
      {
        "h": "Diagnosing the failure",
        "p": [
          "Check allowance(owner, router) and balanceOf(owner) for the input token. Remember V2 and V3 routers are different addresses; approving one does not approve the other. If the token has a transfer fee, the router may still receive less than expected and later checks can fail too. If the token returns no boolean like USDT, TransferHelper handles it, but non-standard tokens can behave differently."
        ],
        "code": {
          "lines": [
            "const allowance = await token.allowance(account, routerAddress);",
            "const balance = await token.balanceOf(account);",
            "console.log(allowance, balance, amountIn);",
            "// approve the router, then wait for the approval tx to be mined before swapping",
            "await token.approve(routerAddress, amountIn);"
          ]
        }
      },
      {
        "h": "Token-specific causes",
        "p": [
          "Some tokens block transfers from addresses on a blacklist or when trading is paused, and their transferFrom returns false rather than reverting. Tokens with a max transaction amount can reject a swap larger than the cap. Tokens with fees or rebasing can pass transferFrom but break later pool logic. Check the token contract or its docs if approval and balance are clearly sufficient."
        ],
        "table": {
          "head": [
            "Cause",
            "How to confirm"
          ],
          "rows": [
            [
              "Allowance too low",
              "allowance(owner, router) below amount"
            ],
            [
              "Balance too low",
              "balanceOf(owner) below amount"
            ],
            [
              "Wrong router approved",
              "Compare approval spender with the router address"
            ],
            [
              "Blacklisted or paused",
              "Simulate transfer or call token view functions"
            ],
            [
              "Fee-on-transfer token",
              "Pair receives less; may fail invariant or output checks"
            ]
          ]
        }
      },
      {
        "h": "Fixing it in a dApp",
        "p": [
          "Show an Approve step when allowance is insufficient, wait for the approval receipt before sending the swap, and refresh state after each step. Some integrators use exact approvals rather than unlimited ones for security. When a swap fails with TRANSFER_FROM_FAILED despite approval, surface the token's own restriction message or simulate the transfer first with eth_call to get a clearer reason."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does TransferHelper: TRANSFER_FROM_FAILED mean?",
        "a": "The router's call to the token's transferFrom failed or returned false, so it reverted the whole swap."
      },
      {
        "q": "Is it always an approval issue?",
        "a": "No. Insufficient allowance and balance are common, but token blacklists, pauses, transfer limits or non-standard return behavior also cause it."
      },
      {
        "q": "Why did it fail after I approved?",
        "a": "The approval may not have been mined yet, may have been given to another router address, or the token may have a restriction or fee."
      },
      {
        "q": "How do I fix it?",
        "a": "Approve the correct router, ensure the token balance covers the input, wait for the approval receipt and check the token's transfer restrictions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-stf-safe-transfer-failed.html",
        "t": "Uniswap V3 STF Safe Transfer Failed",
        "d": "The V3 pool's version of a failed transferFrom."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-k-invariant-fee-token.html",
        "t": "UniswapV2: K with fee tokens",
        "d": "How transfer fees break V2 swaps after the transfer succeeds."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-unpredictable-gas-limit.html",
        "t": "Swap fails during gas estimation",
        "d": "How a failed swap appears before sending in ethers."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v2-locked-reentrancy",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap",
    "question": "What does 'UniswapV2: LOCKED' mean?",
    "shortQ": "Uniswap V2 pairs have a reentrancy lock that is set during swap, mint and burn. LOCKED means one of those functions was called while the lock was already held, for example because a token's transfer hook called back into the pair. It usually indicates a malicious or non-standard token callback or an integration that re-enters the pair; use the router or avoid callbacks into the pair.",
    "title": "UniswapV2 LOCKED: Reentrancy Lock Explained | AutoCat",
    "desc": "UniswapV2: LOCKED is the pair's reentrancy guard firing when swap, mint or burn re-enters during another pool operation, often via a token callback. Use the router or fix the token.",
    "keywords": "UniswapV2 LOCKED, uniswap v2 locked reentrancy, uniswapv2 pair locked error, reentrancy lock uniswap, uniswapv2 pair reentrant call",
    "lede": "Uniswap V2 pairs protect their invariant math with a simple reentrancy lock: every swap, mint and burn sets unlocked from true to false, does the work and flips it back at the end. If any of those functions is invoked while unlocked is false, the pair reverts with 'UniswapV2: LOCKED'. That can only happen if code runs during a pool operation and calls back into the same pair.",
    "short": [
      {
        "b": "It is a reentrancy guard.",
        "t": "The pair refuses overlapping swap, mint or burn calls from the same transaction."
      },
      {
        "b": "A token callback caused it.",
        "t": "ERC-777 style hooks, ERC-1363 callbacks or a malicious token can call the pair mid-operation."
      },
      {
        "b": "Do not re-enter the pair.",
        "t": "Integrate through the router or complete pool operations before calling back into the pair."
      }
    ],
    "blocks": [
      {
        "h": "How the lock is triggered",
        "p": [
          "During a swap the pair calls the input token's transfer and the output token's transfer. If one of those tokens runs custom logic such as ERC-777 tokensReceived hooks, that logic runs while the pair lock is held. If the hook or an attacker-controlled callback calls pair.swap, pair.mint or pair.burn on the same pair, the pair sees unlocked false and reverts with LOCKED."
        ],
        "table": {
          "head": [
            "Trigger",
            "Nature"
          ],
          "rows": [
            [
              "ERC-777 or callback token calling pair",
              "Non-standard token incompatibility"
            ],
            [
              "Malicious token attempting reentrancy exploit",
              "Attack attempt blocked by the lock"
            ],
            [
              "Custom integration calling pair from token approve/transfer callback",
              "App design issue"
            ],
            [
              "Standard ERC-20 tokens through router",
              "No LOCKED error"
            ]
          ]
        }
      },
      {
        "h": "What it means for traders and projects",
        "p": [
          "For a normal swap routed through the Uniswap router with standard ERC-20 tokens, LOCKED should never appear. Seeing it means one of the tokens involved has callbacks or the transaction interacts with the pair in an unusual way. If you are launching a token with transfer hooks, test swaps through the router and aggregators and consider whether the hooks are compatible with V2."
        ]
      },
      {
        "h": "Developers building on the pair",
        "p": [
          "If you need to read pool state or do multiple operations, do it after the pair call finishes rather than from a token callback. The pair's reentrancy lock only guards the same pair, not other pools; cross-pool calls are allowed but can still create price inconsistencies a flash loan attack exploits, so validate amounts and use flash loan safety patterns."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does UniswapV2: LOCKED mean?",
        "a": "The pair's reentrancy lock was already active, so a second swap, mint or burn call on the same pair during the operation was rejected."
      },
      {
        "q": "Why would a normal swap hit LOCKED?",
        "a": "One of the tokens likely has transfer callbacks or custom logic that re-enters the pair; standard ERC-20 swaps through the router do not hit it."
      },
      {
        "q": "Is LOCKED a sign of an exploit?",
        "a": "It can be the guard successfully blocking a reentrancy attempt by a malicious token, or an innocent but incompatible token design."
      },
      {
        "q": "How do I fix it for my token?",
        "a": "Remove or redesign callbacks that call the pair during transfers, or use an AMM that supports your token's callback model."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-k-invariant-fee-token.html",
        "t": "UniswapV2: K on fee tokens",
        "d": "Another V2 error caused by non-standard token transfers."
      },
      {
        "h": "/qa/crypto-evmdev-reentrancy-guard-reentrant-call.html",
        "t": "ReentrancyGuard reentrant call",
        "d": "How OpenZeppelin's guard produces the same protection."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-insufficient-liquidity.html",
        "t": "UniswapV2 INSUFFICIENT_LIQUIDITY",
        "d": "Empty-pool errors from the same pair contract."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v3-stf-safe-transfer-failed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap",
    "question": "What does Uniswap V3 'STF' or Safe Transfer Failed mean?",
    "shortQ": "In Uniswap V3 pools, STF means the pool's call to token.transferFrom failed while pulling the input amount from the sender. Causes include insufficient allowance or balance, using the wrong router or spender, tokens that take a fee or return false, and paying less than the swapped amount. Approve the correct router, check balance and avoid fee-on-transfer tokens.",
    "title": "Uniswap V3 STF: Safe Transfer From Failed | AutoCat",
    "desc": "Uniswap V3 STF revert means the pool could not pull tokens from the sender with transferFrom: allowance, balance or a non-standard token issue. Check approvals and balances.",
    "keywords": "Uniswap V3 STF, uniswap v3 safe transfer failed, STF revert uniswap, v3 pool transferFrom failed, uniswap v3 approve router",
    "lede": "Uniswap V3 pools pull input tokens from the sender at the end of a swap using a safe transfer check. If that transferFrom does not succeed and return true, the pool reverts with the short code STF. Because V3 routes through pools directly, the spender that needs allowance is the router used for the swap, not the pool address you see on an explorer.",
    "short": [
      {
        "b": "transferFrom from sender failed.",
        "t": "The pool could not pull the input tokens needed to settle the swap."
      },
      {
        "b": "Approve the router, not the pool.",
        "t": "The SwapRouter or router contract is the spender that pulls your tokens."
      },
      {
        "b": "Check balance and token type.",
        "t": "Insufficient balance, fee tokens or false-returning tokens trigger STF."
      }
    ],
    "blocks": [
      {
        "h": "Common causes of STF",
        "p": [
          "The user approved an older router or an aggregator contract but swapped through a different router. The token balance is below the required input including any fee or rebasing adjustment. The token is a fee-on-transfer token, so the pool receives less than requested and the transfer logic fails. Some tokens are paused or blacklisted and return false."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Approval to wrong spender",
              "Approve the router used by the transaction"
            ],
            [
              "Approval not mined yet",
              "Wait for approve receipt before swapping"
            ],
            [
              "Insufficient balance",
              "Reduce swap amount or add tokens"
            ],
            [
              "Fee-on-transfer token",
              "Uniswap V3 standard pools do not support it; use a different venue"
            ],
            [
              "Token paused or blacklisted",
              "Check token restrictions"
            ]
          ]
        }
      },
      {
        "h": "Router and spender differences",
        "p": [
          "Uniswap V3 has SwapRouter, SwapRouter02 and the Universal Router, plus aggregator routers. Each is a separate spender address. If a dApp hides the spender or you interacted with an older interface, allowance may sit on the wrong contract. Check the transaction's approve call spender or read allowance for the router you are actually using."
        ]
      },
      {
        "h": "Debugging a failing swap",
        "p": [
          "Simulate the swap with eth_call or estimateGas to get the revert. Check allowance(owner, router), balanceOf(owner) and the token's decimals against the swap amount. If you use Permit2-based routers, ensure the Permit2 approval is set and signed correctly, because a missing Permit2 allowance can surface as a transfer failure."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does STF mean in Uniswap V3?",
        "a": "Safe Transfer From failed: the pool could not pull the input tokens from the sender using transferFrom."
      },
      {
        "q": "Which contract should I approve for Uniswap V3?",
        "a": "The router contract used for the swap, such as SwapRouter or Universal Router, not the pool address."
      },
      {
        "q": "Why does STF happen with enough balance?",
        "a": "Approval may be missing for the correct router, the token may be paused or blacklisted, or it may be a fee-on-transfer token unsupported by V3 pools."
      },
      {
        "q": "Does Permit2 change what I approve?",
        "a": "Yes. Routers using Permit2 need token approval to Permit2 and a Permit2 signature allowing the router to spend."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-transferhelper-transfer-from-failed.html",
        "t": "TransferHelper TRANSFER_FROM_FAILED",
        "d": "The V2 router version of a failed token pull."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "Uniswap V3 SPL price limit",
        "d": "The next pool revert code after transfer succeeds."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-as-lok-errors.html",
        "t": "Uniswap V3 AS and LOK codes",
        "d": "Other short revert codes from the V3 pool."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v3-spl-slippage-check",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap",
    "question": "What does Uniswap V3 'SPL' mean on a swap?",
    "shortQ": "In a Uniswap V3 pool, SPL is the revert when sqrtPriceLimitX96 is invalid for the swap direction or too tight for the trade to execute. Routers set that limit from your slippage setting and amountOutMinimum, so SPL usually means the price already moved beyond your slippage tolerance or the swap amount exceeds what the limit allows. Loosen slippage carefully or reduce the trade size.",
    "title": "Uniswap V3 SPL: Price Slippage Check Failed | AutoCat",
    "desc": "Uniswap V3 SPL revert comes from an invalid or too-tight sqrtPriceLimitX96. Usually price moved past your slippage tolerance; adjust slippage, reduce size or check the limit direction.",
    "keywords": "Uniswap V3 SPL, sqrtPriceLimitX96, uniswap v3 price limit exceeded, SPL revert uniswap, uniswap v3 slippage error",
    "lede": "Uniswap V3 lets a swap specify a sqrt price limit the pool must not cross. Routers derive that limit from the user's slippage tolerance and minimum output. The pool validates the limit at the start of the swap: for a zeroForOne swap it must be below the current price and above the minimum ratio, and for oneForZero it must be above the current price and below the maximum ratio. If not, the pool reverts with SPL.",
    "short": [
      {
        "b": "Invalid or reached price limit.",
        "t": "SPL fires when the sqrt price limit is outside the valid range for the direction or cannot be satisfied."
      },
      {
        "b": "Price moved past tolerance.",
        "t": "Usually the pool price changed, making the router's calculated limit invalid or unattainable."
      },
      {
        "b": "Adjust slippage or size.",
        "t": "Reduce trade size, refresh the quote or widen slippage cautiously."
      }
    ],
    "blocks": [
      {
        "h": "Why SPL appears for traders",
        "p": [
          "The front end fetches a quote, computes a sqrt price limit from your slippage tolerance and submits the swap. If another trade moves the pool price before yours executes, the current price may already be past the limit in the opposite direction, so the limit check fails and the pool reverts with SPL. High price impact trades or very tight slippage make this more likely."
        ],
        "table": {
          "head": [
            "Situation",
            "Cause"
          ],
          "rows": [
            [
              "Quote stale after big market move",
              "Price crossed the slippage-derived limit"
            ],
            [
              "Slippage set extremely tight",
              "Limit too close to current price"
            ],
            [
              "Swap amount large relative to liquidity",
              "Price impact exceeds tolerance"
            ],
            [
              "Wrong direction flag / zero limit",
              "Limit placed on the wrong side of current price"
            ]
          ]
        }
      },
      {
        "h": "How developers set the limit",
        "p": [
          "If calling the pool or router directly, compute sqrtPriceLimitX96 correctly for the direction or pass 0 to let the router use slippage from amountOutMinimum. For exact output swaps, the router converts the maximum input into a limit. Passing a limit on the wrong side or equal to the current price trips SPL before any swap occurs."
        ],
        "code": {
          "lines": [
            "// Router handles the limit from slippage; direct pool calls need a correct limit:",
            "// zeroForOne: sqrtPriceLimitX96 < current sqrtPriceX96 and > MIN_SQRT_RATIO",
            "// oneForZero: sqrtPriceLimitX96 > current sqrtPriceX96 and < MAX_SQRT_RATIO",
            "// or pass slippage guard to router via amountOutMinimum"
          ]
        }
      },
      {
        "h": "When the swap partially fills instead of reverting",
        "p": [
          "A pool swap hitting its price limit stops and returns remaining input instead of reverting; the router then checks the output against amountOutMinimum and may revert with a slippage error of its own. Seeing both SPL and slippage-style errors in the same pool points to price movement rather than a broken token."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does SPL mean in Uniswap V3?",
        "a": "The sqrtPriceLimitX96 supplied to the swap was invalid for the swap direction or too tight, so the pool reverted with SPL."
      },
      {
        "q": "Why do I get SPL when my slippage was fine before?",
        "a": "The pool price moved after the quote was computed, so the previously valid limit is now on the wrong side of the current price."
      },
      {
        "q": "Is increasing slippage the fix?",
        "a": "It can avoid the revert, but check price impact and liquidity first; a very high slippage tolerance risks being sandwiched."
      },
      {
        "q": "What is sqrtPriceLimitX96?",
        "a": "A Uniswap V3 price bound encoded as a square root price with 96-bit fixed point precision."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-price-limit-exceeded.html",
        "t": "Uniswap V3 price limit stops a swap",
        "d": "How a swap can stop early at the price limit instead of reverting."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-universal-router-too-little-received.html",
        "t": "Universal Router too little received",
        "d": "The output slippage check after a swap."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-as-lok-errors.html",
        "t": "Uniswap V3 AS and LOK codes",
        "d": "Other V3 pool revert codes."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-universal-router-too-little-received",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap",
    "question": "Why does a Uniswap Universal Router swap revert with 'Too little received'?",
    "shortQ": "The Universal Router checks that the amount received at the end meets the minimum output you specified. 'Too little received' means the actual output was below that minimum because of price movement, high price impact, fees on transfer or a stale route. Refresh the quote, reduce the trade size or adjust slippage within reason, and check the deadline.",
    "title": "Uniswap Universal Router: Too Little Received | AutoCat",
    "desc": "Too little received on the Uniswap Universal Router means the swap output fell below your minimum amount out. Causes: price movement, price impact, fee tokens or stale quotes.",
    "keywords": "Uniswap Universal Router too little received, universal router slippage revert, amountOutMinimum failed, uniswap swap too little received, universal router deadline",
    "lede": "The Universal Router executes a list of commands and enforces your slippage protection and deadline. After the swap commands complete it checks that the output token amount is at least the minimum you passed (for example through a SLIPPAGE_CHECK command or amountOutMinimum). If the pool or route delivered less, the router reverts with 'Too little received' and no swap happens.",
    "short": [
      {
        "b": "Output fell below your minimum.",
        "t": "The actual swap result did not meet the amountOutMinimum you specified."
      },
      {
        "b": "Prices moved or impact is high.",
        "t": "Stale quotes, thin liquidity or large trades reduce the output."
      },
      {
        "b": "Check deadline and fees.",
        "t": "Expired deadlines or fee-on-transfer output tokens also reduce what the router receives."
      }
    ],
    "blocks": [
      {
        "h": "How to react",
        "p": [
          "If the deadline passed, the router may revert with a deadline error instead. For 'Too little received', fetch a fresh quote and simulate the route again. Large trades in thin pools can have price impact higher than the slippage tolerance allows, so splitting the trade or using a better route helps more than raising slippage."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Market moved after quote",
              "Refresh quote and resimulate"
            ],
            [
              "Slippage tolerance too tight",
              "Raise slightly while weighing sandwich risk"
            ],
            [
              "Large trade in thin pool",
              "Split the trade or use another route"
            ],
            [
              "Fee-on-transfer output token",
              "Router receives less than pool output; use supporting venue"
            ],
            [
              "Wrong minimum or command encoding",
              "Verify command and amountOutMinimum decoding"
            ]
          ]
        }
      },
      {
        "h": "Setting a safe minimum",
        "p": [
          "Slippage tolerance is a trade-off: too tight and normal price movement reverts your swap; too loose and a sandwich bot can extract value. For liquid pairs 0.1 to 0.5 percent is common, while volatile or low-liquidity tokens need more caution and smaller size. Use the quote's expected output times one minus tolerance as the minimum."
        ]
      },
      {
        "h": "Developers building Universal Router calls",
        "p": [
          "The Universal Router command encoding must match the installed version: commands bytes, inputs array, deadline and the proper command for the route. Encoding a slippage check with wrong parameters or omitting it entirely changes behavior. Simulate with eth_call and inspect the trace to confirm the router received the expected output before broadcasting."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'Too little received' mean on the Uniswap Universal Router?",
        "a": "The swap delivered less output than the minimum amount you specified, so the router reverted."
      },
      {
        "q": "How do I fix it?",
        "a": "Refresh the quote and simulate again, reduce trade size or evaluate slippage; check whether the output token takes a transfer fee."
      },
      {
        "q": "Should I set very high slippage?",
        "a": "Be careful. High slippage prevents reverts but exposes you to sandwich attacks and bad fills."
      },
      {
        "q": "Is this the same as V3 SPL?",
        "a": "Related but different: SPL is the V3 pool rejecting a price limit, while 'Too little received' is the Universal Router's output amount check."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "Uniswap V3 SPL price limit",
        "d": "The pool-level price limit revert during a swap."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v4-currency-not-settled.html",
        "t": "Uniswap v4 CurrencyNotSettled",
        "d": "The v4 settlement error for swaps through the v4 router."
      },
      {
        "h": "/qa/crypto-evmdev-mev-blocker-rpc-sandwich-protection.html",
        "t": "MEV Blocker sandwich protection",
        "d": "Protecting trades from being sandwiched when tolerances are wide."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v3-as-lok-errors",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap",
    "question": "What do Uniswap V3 'AS' and 'LOK' revert codes mean?",
    "shortQ": "In the Uniswap V3 pool, AS means amountSpecified was zero, so the swap has nothing to do. LOK means the reentrancy lock is active: a mint, burn or swap was re-entered while another pool operation was running, usually through a token callback or a custom integration calling back into the pool. Fix the amount or remove the reentrant call.",
    "title": "Uniswap V3 AS and LOK Revert Codes | AutoCat",
    "desc": "Uniswap V3 short revert codes: AS is amountSpecified zero in a swap; LOK is the pool reentrancy lock during mint, burn or swap, often triggered by token callbacks re-entering the pool.",
    "keywords": "Uniswap V3 AS error, Uniswap V3 LOK, uniswap v3 revert codes, amountSpecified zero uniswap, uniswap v3 reentrancy locked",
    "lede": "Uniswap V3 code uses very short require messages to save bytecode. AS and LOK are two you can hit through integrations. AS comes from the pool's swap function when the requested amount is zero. LOK comes from the pool's reentrancy lock and appears when a pool function is called while another pool function on the same pool is already executing.",
    "short": [
      {
        "b": "AS: amountSpecified is zero.",
        "t": "The swap amount passed to the pool was 0, so the pool reverted."
      },
      {
        "b": "LOK: the pool lock is held.",
        "t": "A second mint, burn or swap re-entered the same pool while locked."
      },
      {
        "b": "Usually caused by custom code.",
        "t": "Standard router swaps do not hit these; check your integration or token callbacks."
      }
    ],
    "blocks": [
      {
        "h": "AS: zero amount swap",
        "p": [
          "The pool's swap checks that amountSpecified is nonzero and reverts with AS otherwise. Bugs that compute inputs from a quote of zero, set the amount from an unset variable or route a swap with an empty path lead here. Validate the amount before calling the router and confirm the route's token amounts are greater than zero."
        ],
        "table": {
          "head": [
            "Code",
            "Meaning",
            "Typical cause"
          ],
          "rows": [
            [
              "AS",
              "amountSpecified == 0",
              "Zero swap amount from bad input or a broken route"
            ],
            [
              "LOK",
              "Reentrancy lock active",
              "Callback or custom contract re-entering the pool"
            ],
            [
              "SPL",
              "Invalid sqrtPriceLimit",
              "Wrong price limit direction or stale slippage"
            ],
            [
              "STF",
              "Safe transfer from failed",
              "Allowance, balance or fee token"
            ],
            [
              "T",
              "Tick out of bounds",
              "Tick not aligned to tick spacing or out of range"
            ]
          ]
        }
      },
      {
        "h": "LOK: reentrancy during pool operations",
        "p": [
          "V3 pools use a reentrancy lock on mint, burn and swap. A token with ERC-777 style callbacks or a custom contract that calls the pool inside a callback violates the lock and gets LOK. V3's own flash function bypasses the lock deliberately and requires the caller to repay within the callback, which is a separate API from swap."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "For AS, fix the zero amount and re-quote. For LOK, check whether any token has transfer hooks or whether your contract re-enters the pool from a callback; restructure so the callback only performs non-pool work and finishes the pool operation after. If you are using a fork or a custom router, verify it follows the V3 reentrancy patterns."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does AS mean in Uniswap V3?",
        "a": "A swap was called with amountSpecified equal to zero, which the pool rejects."
      },
      {
        "q": "What does LOK mean in Uniswap V3?",
        "a": "The pool is locked: a mint, burn or swap re-entered the same pool while another such operation was executing."
      },
      {
        "q": "Why does my token cause LOK?",
        "a": "It may invoke transfer callbacks that call back into the pool; standard ERC-20 tokens do not."
      },
      {
        "q": "Is LOK the same as UniswapV2 LOCKED?",
        "a": "Conceptually yes: both are reentrancy guards protecting pool math; V3 uses the short code LOK."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-stf-safe-transfer-failed.html",
        "t": "Uniswap V3 STF Safe Transfer Failed",
        "d": "The transfer failure code next to AS and LOK."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-locked-reentrancy.html",
        "t": "UniswapV2: LOCKED",
        "d": "The V2 reentrancy lock error."
      },
      {
        "h": "/qa/crypto-evmdev-reentrancy-guard-reentrant-call.html",
        "t": "ReentrancyGuard reentrant call",
        "d": "How Solidity contracts implement the same guard."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v3-tick-out-of-bounds",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap",
    "question": "Why does a Uniswap V3 mint fail with 'tick out of bounds'?",
    "shortQ": "Uniswap V3 positions take a tickLower and tickUpper that must be within the global tick range and aligned to the pool's tick spacing. If a tick is outside MIN_TICK to MAX_TICK or not a multiple of the spacing, minting reverts. Round the ticks to the nearest valid multiples of tickSpacing and ensure tickLower is less than tickUpper.",
    "title": "Uniswap V3 Tick Out of Bounds and Tick Spacing | AutoCat",
    "desc": "Uniswap V3 tick out of bounds occurs when tickLower or tickUpper is outside MIN_TICK to MAX_TICK or not aligned to the pool's tickSpacing. Align the ticks to the pool's spacing multiples.",
    "keywords": "Uniswap V3 tick out of bounds, tick spacing uniswap v3, tickLower tickUpper range, uniswap v3 mint T revert, tick aligned multiple",
    "lede": "Uniswap V3 represents prices as ticks on a logarithmic grid. A pool has its own tick spacing: 1 for 0.01% fee pools, 10 for 0.05%, 60 for 0.3% and 200 for 1%. Positions must use ticks that are multiples of that spacing and stay inside the global bounds of -887272 to 887272. Violating either rule causes the mint to revert.",
    "short": [
      {
        "b": "Ticks must be aligned.",
        "t": "tickLower and tickUpper must be multiples of the pool's tickSpacing."
      },
      {
        "b": "Global range applies.",
        "t": "Ticks must lie between MIN_TICK and MAX_TICK."
      },
      {
        "b": "Order matters.",
        "t": "tickLower must be strictly less than tickUpper."
      }
    ],
    "blocks": [
      {
        "h": "Finding the pool's tick spacing",
        "p": [
          "The factory maps fee tiers to tick spacing, and the pool exposes tickSpacing() directly. For a fee of 3000 (0.3%) the spacing is 60, so valid ticks are multiples of 60. Many SDKs, including v3-sdk and the position manager interface, align ticks automatically from a price range; if you build calldata manually, round them yourself."
        ],
        "table": {
          "head": [
            "Fee",
            "Tick spacing"
          ],
          "rows": [
            [
              "100 (0.01%)",
              "1"
            ],
            [
              "500 (0.05%)",
              "10"
            ],
            [
              "3000 (0.3%)",
              "60"
            ],
            [
              "10000 (1%)",
              "200"
            ],
            [
              "Custom pools",
              "Read tickSpacing() from the pool"
            ]
          ]
        },
        "code": {
          "lines": [
            "const spacing = await pool.tickSpacing();",
            "const tickLower = Math.floor(rawLower / Number(spacing)) * Number(spacing);",
            "const tickUpper = Math.ceil(rawUpper / Number(spacing)) * Number(spacing);",
            "// require tickLower < tickUpper and within MIN_TICK..MAX_TICK"
          ]
        }
      },
      {
        "h": "Other tick errors",
        "p": [
          "Ticks outside the global range fail in TickMath, and positions where lower equals upper are invalid. After minting, swapping can move the current tick outside your range, which is normal; your position simply stops earning fees until price returns. That is different from the mint-time out-of-bounds error."
        ]
      },
      {
        "h": "Using the position manager",
        "p": [
          "The NonfungiblePositionManager's mint accepts tickLower and tickUpper and validates alignment on chain. If you use the SDK's nearestUsableTick helper, pass the pool's tick spacing. Check the transaction's parameters on an explorer if a wallet reports the mint failing, because some older interfaces cache stale spacing for custom fee tiers."
        ]
      }
    ],
    "faq": [
      {
        "q": "What causes 'tick out of bounds' in Uniswap V3?",
        "a": "A tick is outside the global MIN_TICK to MAX_TICK range or not a multiple of the pool's tickSpacing."
      },
      {
        "q": "What is tick spacing?",
        "a": "The granularity of usable ticks for a pool, set by its fee tier; ticks must be multiples of this value."
      },
      {
        "q": "What are the global tick bounds?",
        "a": "Uniswap V3 ticks range from -887272 to 887272 globally, and within each pool they must also be multiples of that pool's tickSpacing."
      },
      {
        "q": "How do I convert a price range to ticks?",
        "a": "Use the Uniswap v3-sdk priceToClosestTick and nearestUsableTick helpers with the pool's tick spacing, then order the lower and upper ticks."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-price-limit-exceeded.html",
        "t": "Uniswap V3 price limit stopped a swap",
        "d": "How ticks and sqrt price limits interact during swaps."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-as-lok-errors.html",
        "t": "Uniswap V3 AS and LOK codes",
        "d": "Other V3 pool revert codes including T for ticks."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "Uniswap V3 SPL price limit",
        "d": "Price-bound checks in the V3 pool swap."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v3-price-limit-exceeded",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap",
    "question": "Why is my Uniswap V3 swap stopped by the price limit?",
    "shortQ": "Uniswap V3 swaps stop when the pool price reaches sqrtPriceLimitX96 instead of reverting. The router sets that limit from your slippage tolerance and minimum output, so a partial fill means price movement or price impact hit your limit. The router then usually fails the slippage check; refresh the quote, reduce size or adjust tolerance.",
    "title": "Uniswap V3 sqrtPriceLimit: Why the Swap Stopped Early | AutoCat",
    "desc": "A Uniswap V3 swap stops when sqrtPriceLimitX96 is reached, returning partial fills with remaining amount. Routers turn that into slippage reverts when output is below minimum.",
    "keywords": "Uniswap V3 price limit exceeded, sqrtPriceLimitX96 reached, uniswap v3 partial fill, swap stopped at price limit, uniswap v3 slippage stop",
    "lede": "A Uniswap V3 pool swaps along its price curve until the requested amount is filled or the price reaches the sqrt price limit set by the caller. Unlike an error, reaching the limit ends the swap successfully with some input remaining. Routers pass a limit derived from slippage and then verify the output against the minimum, so users usually see a slippage error even though the pool simply stopped at the limit.",
    "short": [
      {
        "b": "The swap hit its price bound.",
        "t": "The pool stopped moving price at sqrtPriceLimitX96 and left part of the input unfilled."
      },
      {
        "b": "It is not a pool error.",
        "t": "The pool returns remaining amount; the router decides whether that is acceptable."
      },
      {
        "b": "Quote, size and slippage matter.",
        "t": "Refresh the quote, reduce trade size or adjust slippage tolerance based on liquidity."
      }
    ],
    "blocks": [
      {
        "h": "How the limit is set",
        "p": [
          "Routers such as SwapRouter compute sqrtPriceLimitX96 from the slippage tolerance: for exact input they set a limit that would produce amountOutMinimum, and for exact output they set a limit from amountInMaximum. If you call the pool directly with a limit of 0, the pool uses the minimum or maximum ratio instead of a user-derived limit, which removes slippage protection—do not do that in production without your own check."
        ],
        "table": {
          "head": [
            "Caller",
            "Limit source"
          ],
          "rows": [
            [
              "SwapRouter exact input",
              "Derived from amountOutMinimum and slippage"
            ],
            [
              "SwapRouter exact output",
              "Derived from amountInMaximum"
            ],
            [
              "Direct pool call with 0",
              "Global min or max ratio, no user slippage protection"
            ],
            [
              "Custom contract",
              "Your responsibility to set and validate"
            ]
          ]
        }
      },
      {
        "h": "What to check when a swap stops early",
        "p": [
          "Look at the pool's current sqrtPriceX96 and liquidity versus your trade size. Thin liquidity pools move many ticks quickly, so even moderate trades hit the limit. Check whether the quote is stale after a large market move. Splitting the trade across pools or time reduces impact and keeps the swap within tolerance."
        ]
      },
      {
        "h": "For integrators",
        "p": [
          "The pool swap returns amount0, amount1 and remaining amount. If remaining is nonzero, the swap was not fully filled. Your contract should handle partial fills by refunding the unused input or reverting if the output does not meet the user's minimum. Do not assume a swap always consumes the entire amount you sent to the pool."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Uniswap V3 revert when it hits the price limit?",
        "a": "No. The pool stops swapping and returns the remaining input; the router may then revert if the output is below your minimum."
      },
      {
        "q": "What is sqrtPriceLimitX96?",
        "a": "A price bound encoded as a square-root price with 96-bit fixed point precision that caps how far a swap can move the pool price."
      },
      {
        "q": "How do I avoid swaps stopping early?",
        "a": "Refresh quotes, trade smaller amounts relative to liquidity and set slippage tolerance appropriate for the pair's volatility."
      },
      {
        "q": "Is a partial fill a failed swap?",
        "a": "Not at the pool level, but your application should treat a fill below your minimum as a failure and revert or refund."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "Uniswap V3 SPL revert",
        "d": "When the sqrt price limit itself is invalid for the swap direction."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-universal-router-too-little-received.html",
        "t": "Universal Router too little received",
        "d": "How the router turns low output into a revert."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-tick-out-of-bounds.html",
        "t": "Tick bounds and tick spacing",
        "d": "How price movement maps to ticks during a swap."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v4-currency-not-settled",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap v4",
    "question": "What does CurrencyNotSettled mean in a Uniswap v4 swap?",
    "shortQ": "Uniswap v4 tracks deltas per currency inside the PoolManager and requires every currency you owe to be settled (paid) before the unlock callback ends. CurrencyNotSettled means a negative delta remains unpaid when the lock closes. Settle owed currency with sync, transfer and clear, or use the v4 router or a CurrencySettler helper.",
    "title": "Uniswap v4 CurrencyNotSettled: Settle Before Take | AutoCat",
    "desc": "Uniswap v4 CurrencyNotSettled means a currency delta owed to the pool was not paid before the unlock callback ended. Use sync, transfer and clear or a router helper to settle.",
    "keywords": "Uniswap v4 CurrencyNotSettled, v4 settle currency, pool manager delta not settled, uniswap v4 unlockCallback, CurrencySettler",
    "lede": "Uniswap v4 moves accounting into a singleton PoolManager that keeps a per-account, per-currency delta. Positive deltas are owed to the user, negative deltas are owed to the pool. The unlock callback must settle all negative deltas before it returns; if a currency still has an unpaid delta at the end, the PoolManager reverts with CurrencyNotSettled. This is v4's flash-accounting style settlement requirement.",
    "short": [
      {
        "b": "A currency delta is unpaid.",
        "t": "You owed tokens to the PoolManager at the end of the unlock callback."
      },
      {
        "b": "Settle with sync/transfer/clear.",
        "t": "Sync the currency, transfer tokens in, then clear the delta."
      },
      {
        "b": "Or use a router helper.",
        "t": "v4 routers and CurrencySettler handle settlement for you."
      }
    ],
    "blocks": [
      {
        "h": "How v4 settlement works",
        "p": [
          "Inside poolManager.unlock(data), you call swap or modifyLiquidity, which update your currency deltas. To settle a negative delta you call sync(currency), send tokens to the PoolManager and call settle() or settleFor; v4 measures the balance difference using the synced reserve. Alternatively, use the PoolManager's take to withdraw positive deltas. Every delta must end at zero when the lock is released."
        ],
        "code": {
          "lines": [
            "// simplified settle sequence",
            "poolManager.sync(currency);",
            "currency.transfer(address(poolManager), amount);",
            "poolManager.settle();",
            "// positive deltas are taken:",
            "poolManager.take(currency, recipient, amount);"
          ]
        }
      },
      {
        "h": "Common causes of CurrencyNotSettled",
        "p": [
          "The callback swapped but never transferred the input token. The amount transferred was less than the delta (wrong decimals, fee-on-transfer token, slippage with exact output). The callback took the output without settling the input. Native ETH was sent incorrectly or not sent at all. All result in a leftover negative delta at lock release."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Missing transfer for owed currency",
              "Complete sync, transfer, settle before returning"
            ],
            [
              "Transferred less than delta",
              "Check amount, decimals and token fees"
            ],
            [
              "Forgot to settle native ETH",
              "Send ETH with the settle call as v4 requires"
            ],
            [
              "Multiple swaps not netted",
              "Let the router net deltas or settle each before final take"
            ]
          ]
        }
      },
      {
        "h": "Using routers instead",
        "p": [
          "If you do not need custom hook interactions, use the v4 Universal Router or PositionManager flows which wrap unlock and settlement correctly. If you write your own unlockCallback, follow the official v4-periphery examples and CurrencySettler library, and test with both ERC-20 and native ETH currencies because their settlement paths differ."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does CurrencyNotSettled mean in Uniswap v4?",
        "a": "At the end of the unlock callback a currency still had a negative delta owed to the PoolManager, so the manager reverted."
      },
      {
        "q": "How do I settle a currency in v4?",
        "a": "Call sync for the currency, transfer the owed amount to the PoolManager and call settle, or use the CurrencySettler helper or a v4 router."
      },
      {
        "q": "Does native ETH settle differently?",
        "a": "Yes. For the native currency address, ETH is sent with the settle call rather than as an ERC-20 transfer."
      },
      {
        "q": "Is this related to ManagerLocked?",
        "a": "Yes. PoolManager actions must happen inside unlock, and all deltas must be settled before unlock ends; ManagerLocked is called outside unlock."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v4-manager-locked.html",
        "t": "Uniswap v4 ManagerLocked",
        "d": "Calling PoolManager actions outside the unlock callback."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v4-hook-call-failed.html",
        "t": "Uniswap v4 hook call failed",
        "d": "How hooks interact with pool actions and settlement."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-universal-router-too-little-received.html",
        "t": "Universal Router output check",
        "d": "Slippage checks in router-based swaps."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v4-manager-locked",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap v4",
    "question": "Why does Uniswap v4 revert with ManagerLocked?",
    "shortQ": "The Uniswap v4 PoolManager only allows swap, modifyLiquidity and other pool actions while locked, inside the unlock() callback. ManagerLocked means you called a PoolManager action directly outside unlock or tried to unlock again while already locked. Wrap actions in poolManager.unlock(data) and implement unlockCallback.",
    "title": "Uniswap v4 ManagerLocked: The PoolManager Lock | AutoCat",
    "desc": "Uniswap v4 ManagerLocked happens when PoolManager actions are called outside the unlock callback or unlock is re-entered. Use poolManager.unlock and perform swaps inside unlockCallback.",
    "keywords": "Uniswap v4 ManagerLocked, poolManager unlock, unlockCallback uniswap v4, v4 pool manager locked revert, ManagerLocked fix",
    "lede": "Uniswap v4's singleton PoolManager uses a lock to enforce its flash-accounting model: pool state can only change while the manager is unlocked, and locking happens through the unlock() function that calls back into your contract. Calling swap, modifyLiquidity or donate directly without going through unlock reverts with ManagerLocked. Calling unlock a second time from inside the callback also trips the lock.",
    "short": [
      {
        "b": "Actions must run inside unlock.",
        "t": "PoolManager state-changing functions require the lock that unlock() sets."
      },
      {
        "b": "Implement unlockCallback.",
        "t": "unlock(data) calls back to your contract with the data, and you perform actions there."
      },
      {
        "b": "Do not re-enter unlock.",
        "t": "Nested unlock calls while already unlocked revert with ManagerLocked."
      }
    ],
    "blocks": [
      {
        "h": "Correct unlock pattern",
        "p": [
          "Call poolManager.unlock(abi.encode(params)). The manager stores a lock and calls unlockCallback on msg.sender. Inside the callback decode your data, call swap or modifyLiquidity, settle deltas, take outputs and return. When the callback returns, the manager unlocks and verifies that all deltas are settled."
        ],
        "code": {
          "lines": [
            "poolManager.unlock(abi.encode(actionParams));",
            "",
            "function unlockCallback(bytes calldata data) external onlyPoolManager returns (bytes memory) {",
            "  ActionParams memory p = abi.decode(data, (ActionParams));",
            "  // swap / modifyLiquidity / settle here",
            "  return \"\";",
            "}"
          ]
        }
      },
      {
        "h": "Why ManagerLocked appears",
        "p": [
          "A common mistake is calling swap or modifyLiquidity from a test or script directly on the PoolManager instead of through a router or unlock callback. Another is calling a router function from inside unlockCallback that itself calls unlock again. And calling unlock on the PoolManager when it is already locked by an outer call triggers the same error."
        ],
        "table": {
          "head": [
            "Situation",
            "Fix"
          ],
          "rows": [
            [
              "Direct swap on PoolManager",
              "Use poolManager.unlock and swap inside the callback"
            ],
            [
              "Router call inside unlockCallback",
              "Do not nest unlock; let one unlock own the flow"
            ],
            [
              "Test calling pool actions directly",
              "Use a router or a test router contract that unlocks"
            ],
            [
              "Re-entrant hook calling unlock",
              "Restructure hook or callback to avoid nested unlock"
            ]
          ]
        }
      },
      {
        "h": "Routers and periphery",
        "p": [
          "v4 routers such as the Universal Router and the v4 PositionManager already implement unlock and settlement for you. Most integrators should call those rather than writing a custom unlockCallback. When you do write one, follow the v4-periphery base contracts and test recall that ERC-6909 claims and native ETH have separate handling."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does ManagerLocked mean in Uniswap v4?",
        "a": "A PoolManager action was called while the manager was not unlocked, or unlock was called while it was already locked."
      },
      {
        "q": "How do I fix ManagerLocked?",
        "a": "Wrap your pool actions in poolManager.unlock(data) and run swap or modifyLiquidity inside the unlockCallback, settling all deltas before returning."
      },
      {
        "q": "Do I need to write my own callback?",
        "a": "Usually not; the v4 routers and periphery contracts handle unlocking and settlement for common actions."
      },
      {
        "q": "What happens after the callback returns?",
        "a": "The manager verifies all currency deltas are settled; if any remain unpaid it reverts with CurrencyNotSettled."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v4-currency-not-settled.html",
        "t": "Uniswap v4 CurrencyNotSettled",
        "d": "Settling currency deltas before unlock ends."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v4-hook-call-failed.html",
        "t": "Uniswap v4 hook call failed",
        "d": "Hook callbacks that run during pool actions."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-universal-router-too-little-received.html",
        "t": "Universal Router output check",
        "d": "Router flows that handle unlock and settlement for you."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v4-hook-call-failed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Uniswap v4",
    "question": "Why does a Uniswap v4 pool revert with HookCallFailed?",
    "shortQ": "HookCallFailed means a before or after hook on the pool reverted or returned invalid data during a swap or liquidity action. Common causes are a hook that reverts on some inputs, a hook contract missing the required permission flags or address bits, or a hook that runs out of gas. Check the hook's revert with a trace and confirm its permissions match the pool key.",
    "title": "Uniswap v4 HookCallFailed: Hook Revert Decoded | AutoCat",
    "desc": "Uniswap v4 HookCallFailed wraps a revert from a pool hook such as beforeSwap or afterSwap. Decode the hook's own error, check address permission bits and ensure the hook returns valid selectors.",
    "keywords": "Uniswap v4 HookCallFailed, v4 hook revert, hook address permissions uniswap v4, beforeSwap revert, HookCallFailed decode",
    "lede": "Uniswap v4 pools can call external hook contracts before and after swaps, liquidity changes and donations. If a hook reverts or returns something the PoolManager does not expect, the manager reverts the whole operation with HookCallFailed and includes information about the hook address. The actual reason is in the hook's own revert, which you can surface with a trace or a simulation.",
    "short": [
      {
        "b": "A hook reverted.",
        "t": "The pool called a hook and it failed or returned invalid data."
      },
      {
        "b": "Permissions and address bits matter.",
        "t": "Hook contracts must be deployed to addresses whose low bits match their flag permissions."
      },
      {
        "b": "Trace the hook.",
        "t": "Simulate the swap to read the hook's own revert reason and check its logic and gas."
      }
    ],
    "blocks": [
      {
        "h": "Finding the real hook failure",
        "p": [
          "HookCallFailed is a wrapper. Simulate the transaction with a tracer or call the pool through eth_call to see the inner hook revert with its custom error. Common hook failures are a require on the caller, an incorrect amount or sender check, a missing permission, or an arithmetic underflow in the hook's own accounting."
        ],
        "table": {
          "head": [
            "Cause",
            "How to confirm"
          ],
          "rows": [
            [
              "Hook reverts on require",
              "Trace shows the hook's revert reason or custom error"
            ],
            [
              "Wrong hook address flags",
              "Low bits of hook address must encode enabled permissions"
            ],
            [
              "Hook not returning selector",
              "Hook functions must return the correct magic value"
            ],
            [
              "Out of gas in hook",
              "Trace shows OOG inside hook frame"
            ],
            [
              "Pool key hook mismatch",
              "Pool's hook address differs from the intended hook"
            ]
          ]
        }
      },
      {
        "h": "Permissions and hook deployment",
        "p": [
          "In v4, hook permissions are encoded in the lowest bits of the hook contract's address. A hook that implements beforeSwap must be deployed at an address with the corresponding bit set; the pool manager checks the hook's permission flags when calling it and requires hooks to return the expected selector. Deployment tools like HookMiner or CREATE2 salt mining find a matching address."
        ]
      },
      {
        "h": "Designing hooks that fail safely",
        "p": [
          "Hooks should validate their inputs and revert with clear custom errors rather than generic failures. Avoid unbounded loops or expensive storage writes in hot paths such as beforeSwap, which runs on every swap. If a hook should block only certain swaps, return a selector and delta from beforeSwap instead of reverting so the pool can respond according to the hook's rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does HookCallFailed mean in Uniswap v4?",
        "a": "A hook called by the PoolManager reverted or returned invalid data during a pool action."
      },
      {
        "q": "How do I decode the underlying hook error?",
        "a": "Trace or simulate the transaction to read the hook's own revert; HookCallFailed wraps the hook's failure rather than replacing its reason."
      },
      {
        "q": "What are hook permissions in v4?",
        "a": "Flags encoded in the low bits of the hook contract address that tell the PoolManager which before and after callbacks the hook implements."
      },
      {
        "q": "Why does my hook work in tests but fail on mainnet?",
        "a": "The deployed hook address must have the correct permission bits; a hook deployed to a random address will not match its intended flags."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v4-manager-locked.html",
        "t": "Uniswap v4 ManagerLocked",
        "d": "Pool actions must run inside the unlock callback."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v4-currency-not-settled.html",
        "t": "Uniswap v4 CurrencyNotSettled",
        "d": "Settlement requirements when hooks manage deltas."
      },
      {
        "h": "/qa/crypto-evmdev-foundry-evm-error-revert-decode.html",
        "t": "Decoding Foundry revert traces",
        "d": "How to read a hook's inner revert in a trace."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-aave-v3-health-factor-liquidation-revert",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Aave",
    "question": "Why does Aave V3 revert with HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD?",
    "shortQ": "Aave V3 checks the account's health factor after every risk-changing action. This error means the action would leave your health factor below 1, the liquidation threshold, so Aave blocks it. It usually happens when withdrawing collateral or borrowing more than your remaining collateral supports; reduce the amount or repay debt first.",
    "title": "Aave V3 HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD | AutoCat",
    "desc": "Aave V3 reverts with HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD when a withdraw or borrow would push health factor below 1. Reduce the amount or repay debt to keep it safe.",
    "keywords": "Aave V3 health factor lower than liquidation threshold, Aave health factor error, aave withdraw collateral revert, aave V3 error 27, aave borrow health factor",
    "lede": "Aave uses a health factor to measure how safe a borrower is: total collateral value times liquidation thresholds divided by total debt value. Actions that reduce collateral or increase debt can lower it. If the resulting health factor would fall below 1, the Aave V3 pool reverts with HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD, even though the action might be fine on another protocol with different parameters.",
    "short": [
      {
        "b": "Health would drop below 1.",
        "t": "The action would leave the account immediately liquidatable, so Aave rejects it."
      },
      {
        "b": "Withdrawals and borrows cause it.",
        "t": "Taking out collateral or borrowing more reduces the health factor."
      },
      {
        "b": "Reduce amount or repay first.",
        "t": "Borrow or withdraw less, add collateral or repay debt to raise the buffer."
      }
    ],
    "blocks": [
      {
        "h": "Calculating before you act",
        "p": [
          "Read getUserAccountData(account) to get totalCollateralBase, totalDebtBase, currentLiquidationThreshold and healthFactor (all in the market's base currency, often 8 decimals for USD). A withdraw of value W reduces collateral base by W times the asset's liquidation threshold. Check that the post-action health factor stays above 1 with a comfortable margin before sending."
        ],
        "code": {
          "lines": [
            "const data = await pool.getUserAccountData(user);",
            "console.log(data.healthFactor, data.totalCollateralBase, data.totalDebtBase);",
            "// healthFactor is 1e18 scaled: 1.05e18 means 1.05",
            "// simulate withdraw/borrow with pool.callStatic or eth_call first"
          ]
        }
      },
      {
        "h": "How to fix it",
        "p": [
          "Reduce the withdraw or borrow amount, repay part of the debt, or add more collateral. If you have multiple collateral assets, consider supplying an asset with a higher liquidation threshold. In eMode, thresholds are different and usually higher for correlated assets, but only certain assets are allowed, so check the category before relying on it."
        ],
        "table": {
          "head": [
            "Action",
            "Effect on health"
          ],
          "rows": [
            [
              "Withdraw collateral",
              "Decreases collateral value; check threshold loss"
            ],
            [
              "Borrow more",
              "Increases debt; lowers health"
            ],
            [
              "Repay debt",
              "Raises health"
            ],
            [
              "Supply collateral",
              "Raises health"
            ],
            [
              "Enable eMode",
              "May raise threshold for correlated assets"
            ]
          ]
        }
      },
      {
        "h": "Why Aave is strict",
        "p": [
          "The check protects both the borrower and the protocol from opening positions that would be liquidated immediately. If health is already near 1, you may not be able to withdraw any collateral until you repay debt. Watch out for interest accrual: health drifts down over time, so leaving a position just above 1 is risky even if the transaction succeeds."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD mean on Aave V3?",
        "a": "The action would drop your health factor below 1, making the position liquidatable, so Aave reverted it."
      },
      {
        "q": "Why can't I withdraw my collateral from Aave?",
        "a": "You have outstanding debt and withdrawing that account would push health below 1; repay debt or withdraw less."
      },
      {
        "q": "How is Aave health factor calculated?",
        "a": "Collateral value times each asset's liquidation threshold, divided by total debt value; below 1 is liquidatable."
      },
      {
        "q": "Can eMode help me withdraw or borrow more?",
        "a": "eMode can raise liquidation thresholds for correlated assets, but only assets in the category qualify and risks remain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-collateral-cannot-cover-borrow.html",
        "t": "Aave V3 COLLATERAL_CANNOT_COVER_NEW_BORROW",
        "d": "The borrow-limit error checked against loan-to-value."
      },
      {
        "h": "/qa/solana-kamino-multiply-leverage-liquidation.html",
        "t": "Leverage liquidation on Kamino",
        "d": "A comparable health-factor and liquidation concept on Solana."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-isolation-mode-borrow-error.html",
        "t": "Aave V3 isolation mode borrow error",
        "d": "Another restriction that blocks borrowing specific assets."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-aave-v3-collateral-cannot-cover-borrow",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Aave",
    "question": "What does Aave V3 COLLATERAL_CANNOT_COVER_NEW_BORROW mean?",
    "shortQ": "It means the new borrow would exceed the borrowing power of your supplied collateral, measured with loan-to-value rather than the liquidation threshold. Borrow less or add collateral. This check is stricter than health factor because the LTV is lower than the liquidation threshold, leaving a safety margin above health 1.",
    "title": "Aave V3 COLLATERAL_CANNOT_COVER_NEW_BORROW | AutoCat",
    "desc": "Aave V3 COLLATERAL_CANNOT_COVER_NEW_BORROW means the borrow exceeds available borrowing power based on collateral times LTV. Borrow less, add collateral or repay other debt.",
    "keywords": "Aave V3 COLLATERAL_CANNOT_COVER_NEW_BORROW, aave borrow limit error, aave ltv borrowing power, aave v3 cannot borrow, aave collateral cover borrow",
    "lede": "Aave V3 limits how much you can borrow to the collateral's loan-to-value, which is lower than the liquidation threshold so a new borrow starts with a health buffer above 1. If your requested borrow pushes total debt beyond the LTV-weighted collateral value, the pool reverts with COLLATERAL_CANNOT_COVER_NEW_BORROW. It is a capacity error, not a health error.",
    "short": [
      {
        "b": "Borrow exceeds your LTV power.",
        "t": "Total debt would exceed collateral value times each asset's loan-to-value."
      },
      {
        "b": "LTV is lower than liquidation threshold.",
        "t": "The maximum borrow is deliberately below the liquidation line to leave a buffer."
      },
      {
        "b": "Fix: borrow less or add collateral.",
        "t": "Reduce the amount, supply more collateral or repay existing debt."
      }
    ],
    "blocks": [
      {
        "h": "How the available to borrow is computed",
        "p": [
          "Each collateral asset has a loan-to-value percentage. Your borrowing power is the sum of collateral value times LTV across supplied assets, minus outstanding debt. getUserAccountData returns availableBorrowsBase in the base currency and ltv. Requests above that number fail with this error before the health factor is even considered."
        ],
        "table": {
          "head": [
            "Term",
            "Meaning"
          ],
          "rows": [
            [
              "LTV",
              "Maximum borrow fraction of collateral value"
            ],
            [
              "Liquidation threshold",
              "Higher percentage where liquidation begins"
            ],
            [
              "Available borrows",
              "Collateral value times LTV minus current debt"
            ],
            [
              "Health factor",
              "Collateral value times liquidation threshold divided by debt"
            ]
          ]
        },
        "code": {
          "lines": [
            "const data = await pool.getUserAccountData(user);",
            "console.log(\"availableBorrowsBase\", data.availableBorrowsBase, \"ltv\", data.ltv);",
            "// compare requested borrow converted to base currency with availableBorrowsBase"
          ]
        }
      },
      {
        "h": "Why it happens even with a healthy position",
        "p": [
          "If your health factor is 1.1 but your LTV is set lower than your liquidation threshold, you can be above the liquidation line yet have zero borrowing capacity left. That is expected: you cannot borrow more until you repay or supply more collateral. Different assets have different LTVs, so a collateral with high LTV gives more borrowing power per dollar."
        ]
      },
      {
        "h": "What to do next",
        "p": [
          "Check availableBorrowsBase before calling borrow. If it is zero or small, repay debt, supply more collateral or switch collateral mix. Remember that borrow interest accrues continuously, so borrowing right at the limit leaves no room for interest; keep some headroom to avoid hitting the health check later."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does COLLATERAL_CANNOT_COVER_NEW_BORROW mean?",
        "a": "The requested borrow exceeds your available borrowing power, which is collateral value multiplied by each asset's loan-to-value minus existing debt."
      },
      {
        "q": "How is it different from the health factor error?",
        "a": "LTV is lower than the liquidation threshold, so this error fires before health reaches 1; it limits how much you can borrow."
      },
      {
        "q": "How do I borrow more on Aave V3?",
        "a": "Supply more collateral, repay debt or use collateral assets with higher LTV; check availableBorrowsBase first."
      },
      {
        "q": "Why does my available borrow show zero?",
        "a": "Your debt already equals or exceeds the LTV-weighted value of your collateral."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
        "t": "Aave V3 health factor error",
        "d": "The stricter liquidation-threshold check after borrowing."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
        "t": "Aave V3 cap exceeded errors",
        "d": "Reserve-level supply and borrow caps that limit borrowing."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-isolation-mode-borrow-error.html",
        "t": "Aave V3 isolation mode",
        "d": "Extra borrowing restrictions when using isolated collateral."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-aave-v3-borrow-supply-cap-exceeded",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Aave",
    "question": "Why does Aave V3 revert with BORROW_CAP_EXCEEDED or SUPPLY_CAP_EXCEEDED?",
    "shortQ": "Aave V3 sets a maximum supply and borrow amount for each reserve as a risk control. If your deposit or borrow would push the reserve above its supply cap or total borrows above its borrow cap, the pool reverts with SUPPLY_CAP_EXCEEDED or BORROW_CAP_EXCEEDED. Wait for a cap increase by governance or borrow from another market or asset.",
    "title": "Aave V3 Cap Errors: Borrow and Supply Cap Exceeded | AutoCat",
    "desc": "Aave V3 SUPPLY_CAP_EXCEEDED and BORROW_CAP_EXCEEDED mean a reserve reached its governance-set limits. Check getReserveCaps and reduce the amount or use another asset.",
    "keywords": "Aave V3 BORROW_CAP_EXCEEDED, Aave SUPPLY_CAP_EXCEEDED, aave v3 supply cap, aave reserve cap error, aave borrow cap reached",
    "lede": "For each reserve, Aave V3 governance sets a supply cap and a borrow cap to limit risk concentration. The caps apply to the whole reserve, not to your account, so you can hit them even with healthy collateral and adequate borrowing power. When the requested amount would exceed the cap, deposit reverts with SUPPLY_CAP_EXCEEDED and borrow reverts with BORROW_CAP_EXCEEDED.",
    "short": [
      {
        "b": "The reserve hit its cap.",
        "t": "Supply or total variable borrows on that asset reached the governance-set limit."
      },
      {
        "b": "It is market-wide, not your account.",
        "t": "The error is about the whole reserve total, not your collateral or health."
      },
      {
        "b": "Use another asset or wait.",
        "t": "Reduce the amount, switch to another reserve or wait for governance to raise the cap."
      }
    ],
    "blocks": [
      {
        "h": "Reading the current caps",
        "p": [
          "The pool's data provider exposes reserve configuration and caps, and getReserveData returns the reserve state. Some caps are zero, which disables supply or borrow entirely for that asset. Compare totalAToken supply and total variable debt against the caps before transacting."
        ],
        "code": {
          "lines": [
            "// using Aave data provider / Ui pool data provider",
            "// reserve.supplyCap, reserve.borrowCap, reserve.totalAToken, reserve.totalVariableDebt",
            "// requested deposit/borrow must keep totals <= caps"
          ]
        }
      },
      {
        "h": "What the caps mean in practice",
        "p": [
          "Stablecoins or long-tail assets often have tight caps. A large deposit can hit the supply cap even when smaller wallets deposit fine; the failing amount is the difference between the cap and current total. Borrow caps can block new borrows while repayments still work, and withdrawals can still free supply cap space for others."
        ],
        "table": {
          "head": [
            "Action",
            "Cap that applies"
          ],
          "rows": [
            [
              "Supply / deposit",
              "SUPPLY_CAP_EXCEEDED if total aToken supply would exceed supplyCap"
            ],
            [
              "Borrow",
              "BORROW_CAP_EXCEEDED if total debt would exceed borrowCap"
            ],
            [
              "Repay / withdraw",
              "Not blocked by caps"
            ],
            [
              "Liquidation",
              "Not blocked by caps"
            ]
          ]
        }
      },
      {
        "h": "Workarounds",
        "p": [
          "Check the caps and current usage right before sending, because other users can take the remaining room between your read and your transaction. If a cap is the issue, use another market or asset or reduce the amount to fit. Governance votes can raise caps later through the risk steward or Aave governance proposals."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does BORROW_CAP_EXCEEDED mean on Aave V3?",
        "a": "The total borrows for that reserve would exceed the governance-set borrow cap if your transaction succeeded."
      },
      {
        "q": "Is a cap error about my account's health?",
        "a": "No. It is about the reserve's overall supply or borrowing limit, independent of your collateral."
      },
      {
        "q": "How do I check Aave V3 reserve caps?",
        "a": "Use the Aave data provider or UiPoolDataProvider to read supplyCap, borrowCap and current totals for the reserve."
      },
      {
        "q": "Can I repay or withdraw when a cap is reached?",
        "a": "Yes. Repayments and withdrawals reduce usage and are not blocked by supply or borrow caps."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-reserve-inactive-frozen.html",
        "t": "Aave V3 reserve inactive or frozen",
        "d": "Reserve states that block supply or borrow entirely."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-collateral-cannot-cover-borrow.html",
        "t": "Aave V3 borrow power error",
        "d": "The account-level limit checked against collateral LTV."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-isolation-mode-borrow-error.html",
        "t": "Aave V3 isolation mode",
        "d": "Additional isolation debt ceilings on top of caps."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-aave-v3-reserve-inactive-frozen",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Aave",
    "question": "What do Aave V3 RESERVE_INACTIVE and RESERVE_FROZEN mean?",
    "shortQ": "RESERVE_INACTIVE means the reserve is not active: it cannot be used for deposits, borrows or as collateral at all. RESERVE_FROZEN means new deposits and borrows are blocked, but existing users can still repay, withdraw and be liquidated. Both are risk controls set by Aave governance, so you wait, choose another asset or continue repaying what you owe.",
    "title": "Aave V3 Reserve Inactive vs Frozen | AutoCat",
    "desc": "Aave V3 RESERVE_INACTIVE blocks all use including collateral; RESERVE_FROZEN blocks new supply and borrow while allowing repay, withdraw and liquidation. Check reserve state before calling.",
    "keywords": "Aave V3 RESERVE_INACTIVE, Aave RESERVE_FROZEN, aave reserve frozen cannot borrow, aave v3 reserve state, aave frozen withdraw",
    "lede": "Aave V3 tracks a state for every reserve: active, frozen, paused and inactive. Governance uses these to wind down or limit risk without breaking existing positions. Inactive removes the reserve from use, while frozen is a softer stop that lets users exit or repay but blocks new risk. Paused is another state that halts most actions for an emergency.",
    "short": [
      {
        "b": "Inactive: reserve is out of service.",
        "t": "Deposits, borrows and its use as collateral are disabled by the Aave risk admin for this reserve."
      },
      {
        "b": "Frozen: no new risk.",
        "t": "Supply and borrow are blocked, but repay, withdraw and liquidation still work."
      },
      {
        "b": "Your funds are not lost.",
        "t": "Existing positions can be repaid or withdrawn according to the reserve state and health."
      }
    ],
    "blocks": [
      {
        "h": "What each state allows",
        "p": [
          "Reserve state comes from getConfiguration or reserve data flags. When inactive, the reserve cannot be supplied or borrowed and is excluded from borrowing power. When frozen, supply and borrow are disabled but repay, withdraw, liquidation and interest accrual continue. Paused reserves block most user actions including withdraw until unpaused by governance."
        ],
        "table": {
          "head": [
            "State",
            "Supply",
            "Borrow",
            "Repay / Withdraw",
            "Liquidation"
          ],
          "rows": [
            [
              "Active",
              "Yes",
              "Yes",
              "Yes",
              "Yes"
            ],
            [
              "Frozen",
              "No",
              "No",
              "Yes",
              "Yes"
            ],
            [
              "Paused",
              "No",
              "No",
              "Usually no",
              "Limited"
            ],
            [
              "Inactive",
              "No",
              "No",
              "Disabled; reserve out of use",
              "Disabled"
            ]
          ]
        }
      },
      {
        "h": "Why reserves are frozen or deactivated",
        "p": [
          "Risk teams freeze a reserve when an asset becomes volatile or risky, when a market is being deprecated or when a new cap or listing review is underway. Inactive is used to retire a reserve completely. Freezing is designed to protect the protocol without trapping users who need to repay debt or withdraw."
        ]
      },
      {
        "h": "What users should do",
        "p": [
          "If you hold supplied assets in a frozen reserve, you can typically still withdraw as long as your health factor stays above 1. If you have debt, keep repaying to avoid interest and liquidation. Check the reserve configuration via the Aave data provider before calling so your app can explain the state instead of showing a raw revert."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does RESERVE_FROZEN mean on Aave?",
        "a": "The reserve is frozen: new deposits and borrows are blocked, but repay, withdraw and liquidation remain allowed."
      },
      {
        "q": "What does RESERVE_INACTIVE mean?",
        "a": "The reserve is not active and cannot be used for supply, borrow or as collateral."
      },
      {
        "q": "Can I withdraw from a frozen Aave reserve?",
        "a": "Yes, withdrawals are generally allowed as long as the account's health factor stays above 1."
      },
      {
        "q": "Why can't I supply to Aave anymore?",
        "a": "The reserve may be frozen, paused or inactive, or the supply cap may be reached; check reserve configuration and caps."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
        "t": "Aave V3 cap errors",
        "d": "Supply and borrow caps that block actions while the reserve is active."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-isolation-mode-borrow-error.html",
        "t": "Aave V3 isolation mode",
        "d": "Asset-specific borrowing restrictions."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
        "t": "Aave V3 health factor error",
        "d": "Health checks that still apply when withdrawing from a frozen reserve."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-aave-v3-isolation-mode-borrow-error",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Aave",
    "question": "Why can't I borrow an asset in Aave V3 isolation mode?",
    "shortQ": "In isolation mode the account uses an isolated collateral asset that allows borrowing only approved stablecoins up to a debt ceiling. Borrowing a non-borrowable asset or exceeding the isolation debt ceiling reverts with ASSET_NOT_BORROWABLE_IN_ISOLATION or DEBT_CEILING_EXCEEDED. To borrow others, exit isolation by repaying and withdrawing the isolated collateral.",
    "title": "Aave V3 Isolation Mode: ASSET_NOT_BORROWABLE_IN_ISOLATION | AutoCat",
    "desc": "Aave V3 isolation mode restricts borrowing to approved stablecoins up to a debt ceiling when using an isolated collateral. Exit by repaying debt and removing the isolated collateral.",
    "keywords": "Aave V3 isolation mode, ASSET_NOT_BORROWABLE_IN_ISOLATION, aave isolation debt ceiling, aave isolated collateral, aave cannot borrow isolation",
    "lede": "Newer or riskier collateral assets in Aave V3 are often listed in isolation mode. If you supply such an asset, your account becomes isolated: it can borrow only specific stablecoins up to a ceiling, and that isolated collateral cannot be mixed with other isolated mode assets or unlimited borrowing. Trying to borrow an unsupported asset or exceed the ceiling reverts.",
    "short": [
      {
        "b": "Isolated collateral has rules.",
        "t": "Only approved stablecoins can be borrowed and total debt is capped by a debt ceiling."
      },
      {
        "b": "Error names the restriction.",
        "t": "ASSET_NOT_BORROWABLE_IN_ISOLATION or DEBT_CEILING_EXCEEDED are returned by the pool."
      },
      {
        "b": "Exit to borrow freely.",
        "t": "Repay the debt and withdraw the isolated collateral to leave isolation mode."
      }
    ],
    "blocks": [
      {
        "h": "What isolation mode allows",
        "p": [
          "With an isolated collateral, you can borrow only assets flagged as borrowable in isolation (usually major stablecoins), and your debt cannot exceed the collateral's isolation debt ceiling which is a market-wide limit. You also cannot use another asset as collateral in the same account while isolated unless you exit first. This limits contagion from risky collateral."
        ],
        "table": {
          "head": [
            "Restriction",
            "Meaning"
          ],
          "rows": [
            [
              "Borrowable assets",
              "Only stablecoins approved for isolation"
            ],
            [
              "Isolation debt ceiling",
              "Market-wide cap on debt backed by that isolated collateral"
            ],
            [
              "Multiple collateral assets",
              "Cannot mix with other collateral while isolated"
            ],
            [
              "Exit isolation",
              "Repay all debt and withdraw the isolated collateral"
            ]
          ]
        }
      },
      {
        "h": "Diagnosing the revert",
        "p": [
          "Check whether any asset you supplied is marked isolated in the Aave data provider. If so, see which assets are allowed and the current ceiling usage. The pool returns ASSET_NOT_BORROWABLE_IN_ISOLATION for disallowed assets and a debt ceiling error when the market-wide ceiling is reached."
        ],
        "code": {
          "lines": [
            "// reserve config flags include isolationBorrowable / isolationCollateral",
            "// read user's isolation status and debt ceiling usage via UiPoolDataProvider",
            "// if isolated: borrow only allowed stablecoin within remaining ceiling"
          ]
        }
      },
      {
        "h": "Common paths forward",
        "p": [
          "If you want to borrow a non-stable asset, exit isolation: repay the isolated debt and withdraw the isolated collateral, then supply a normal collateral and borrow what you want. If you want more leverage on an isolated asset, eMode may cover correlated pairs if the asset is included in a category; check eMode availability in the Aave UI and docs."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is isolation mode in Aave V3?",
        "a": "A listing for riskier collateral that limits borrowing to approved stablecoins up to a debt ceiling and prevents mixing with other collateral."
      },
      {
        "q": "What does ASSET_NOT_BORROWABLE_IN_ISOLATION mean?",
        "a": "You tried to borrow an asset that is not approved for accounts using isolated collateral."
      },
      {
        "q": "How do I exit isolation mode on Aave?",
        "a": "Repay all debt and withdraw the isolated collateral; the account then returns to normal mode."
      },
      {
        "q": "What is a debt ceiling?",
        "a": "A market-wide limit on total debt that can be backed by an isolated collateral asset."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-collateral-cannot-cover-borrow.html",
        "t": "Aave V3 borrow power error",
        "d": "The LTV limit that also applies in isolation mode."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
        "t": "Aave V3 cap errors",
        "d": "Reserve-level caps that can block isolated collateral borrowing."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
        "t": "Aave V3 health factor error",
        "d": "Liquidation threshold checks for isolated positions."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-aave-v3-flashloan-executor-return",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Aave",
    "question": "What does INVALID_FLASHLOAN_EXECUTOR_RETURN mean on Aave V3?",
    "shortQ": "Aave V3 flash loans call executeOperation on your receiver contract and require it to return true (for flashLoanSimple) or the correct value for the flash loan mode. If your contract returns nothing, false or a wrong value, the pool reverts with INVALID_FLASHLOAN_EXECUTOR_RETURN and the loan unwinds. Return true from executeOperation and approve the pool to pull back the amount plus premium.",
    "title": "Aave V3 Flash Loan Executor Return Check | AutoCat",
    "desc": "Aave V3 INVALID_FLASHLOAN_EXECUTOR_RETURN means executeOperation did not return the expected true value. Return true and approve repayment of principal plus premium.",
    "keywords": "Aave V3 INVALID_FLASHLOAN_EXECUTOR_RETURN, aave flash loan executor return, executeOperation return true, aave flashLoanSimple receiver, aave flashloan revert",
    "lede": "Aave V3 flash loans call back into your receiver contract's executeOperation so it can use the funds. After the callback, the pool checks two things: that executeOperation returned the expected acknowledgement and that it can pull back the borrowed amount plus the flash loan premium. If the return value is wrong or missing, the pool reverts with INVALID_FLASHLOAN_EXECUTOR_RETURN before even attempting repayment.",
    "short": [
      {
        "b": "Return value is checked.",
        "t": "executeOperation must return the value the pool expects (true for flashLoanSimple)."
      },
      {
        "b": "Repayment approval is separate.",
        "t": "After the return check the pool pulls principal plus premium; approve it in the callback."
      },
      {
        "b": "Atomic revert protects the pool.",
        "t": "Any failure reverts the entire transaction, including your operations."
      }
    ],
    "blocks": [
      {
        "h": "Implementing executeOperation correctly",
        "p": [
          "Inherit from FlashLoanSimpleReceiverBase or implement IFlashLoanSimpleReceiver. In executeOperation, perform your logic, approve the pool to pull amount + premium for the asset, and return true. For the multi-asset flashLoan, the receiver callback returns true as well and approvals are needed for each asset. Returning nothing (no return statement) makes the call return empty data and triggers the error."
        ],
        "code": {
          "lines": [
            "function executeOperation(address asset, uint256 amount, uint256 premium, address initiator, bytes calldata params)",
            "  external override returns (bool) {",
            "  // ... use the funds ...",
            "  uint256 owed = amount + premium;",
            "  IERC20(asset).approve(address(POOL), owed);",
            "  return true;",
            "}"
          ]
        }
      },
      {
        "h": "Other flash loan checks after the return",
        "p": [
          "If the return value is fine, the pool pulls amount plus premium; failure to approve or insufficient balance reverts the transfer. The premium is set by the pool's flash loan fee and accrues to liquidity providers. Also check that initiator is your contract when you want to prevent others from using your receiver."
        ],
        "table": {
          "head": [
            "Check",
            "Failure"
          ],
          "rows": [
            [
              "executeOperation returns expected value",
              "INVALID_FLASHLOAN_EXECUTOR_RETURN"
            ],
            [
              "Approval to pool for amount plus premium",
              "Transfer failure revert"
            ],
            [
              "Receiver has enough balance",
              "Transfer failure revert"
            ],
            [
              "Initiator validation (optional)",
              "Your own require"
            ]
          ]
        }
      },
      {
        "h": "Testing flash loan receivers",
        "p": [
          "Write a Foundry test that calls pool.flashLoanSimple with your receiver and asserts the return value and balances. Simulate on a fork because flash loan fees and pool addresses vary by chain. If you get INVALID_FLASHLOAN_EXECUTOR_RETURN even with return true, verify the function signature matches the interface exactly, including the parameter order and types."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does INVALID_FLASHLOAN_EXECUTOR_RETURN mean on Aave V3?",
        "a": "Your executeOperation callback did not return the value the pool expects, such as true for flashLoanSimple."
      },
      {
        "q": "What should executeOperation return?",
        "a": "Return true after approving the pool to pull the borrowed amount plus the flash loan premium."
      },
      {
        "q": "Why does my flash loan fail after returning true?",
        "a": "The repayment pull may fail because the receiver did not approve the pool for amount plus premium or lacks the balance."
      },
      {
        "q": "Can anyone call my flash loan receiver?",
        "a": "They can try, but you can require msg.sender to be the Aave pool and check initiator when you want only your own flow."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-no-debt-selected-type.html",
        "t": "Aave V3 NO_DEBT_OF_SELECTED_TYPE",
        "d": "Another Aave V3 revert code when repaying debt."
      },
      {
        "h": "/qa/crypto-soldefi-kamino-flash-loan-fee.html",
        "t": "Solana flash loans and fees",
        "d": "How flash loans work on another chain with atomic repayment."
      },
      {
        "h": "/qa/crypto-evmdev-foundry-evm-error-revert-decode.html",
        "t": "Foundry revert traces",
        "d": "Testing flash loan receivers and decoding reverts."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-aave-v3-no-debt-selected-type",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Aave",
    "question": "Why does Aave V3 say NO_DEBT_OF_SELECTED_TYPE when repaying?",
    "shortQ": "Aave V3 repay takes a rate mode: 1 for stable rate and 2 for variable rate. The error means the account has no outstanding debt of that asset in the chosen mode, for example repaying with stable mode when the borrow is variable. Read the user's variable and stable debt balances and pass the matching rate mode, or use repayWithATokens for a different path.",
    "title": "Aave V3 NO_DEBT_OF_SELECTED_TYPE: Wrong Rate Mode | AutoCat",
    "desc": "Aave V3 NO_DEBT_OF_SELECTED_TYPE means repay used the wrong rate mode for your debt. Use rate mode 2 for variable debt and 1 for stable debt, or check the current debt balances.",
    "keywords": "Aave V3 NO_DEBT_OF_SELECTED_TYPE, aave repay rate mode error, aave rate mode 1 2 repay, aave v3 repay wrong mode, aave error code 46",
    "lede": "Aave V3 allows borrowing at a stable or variable rate, and the repay function requires you to specify which rate mode you are repaying. Each mode has its own debt token balance. If you pass the stable mode for a variable-rate borrow or repay an asset you do not owe in that mode, the pool reverts with NO_DEBT_OF_SELECTED_TYPE. Most users have variable debt and should repay with mode 2.",
    "short": [
      {
        "b": "Rate mode mismatch.",
        "t": "Repay must name the mode (1 stable, 2 variable) that matches your debt."
      },
      {
        "b": "Check debt balances first.",
        "t": "getUserDebtByMode or debt token balances tell you which mode has debt."
      },
      {
        "b": "Most users repay variable.",
        "t": "Variable debt is the default; pass rateMode 2 unless you explicitly borrowed stable."
      }
    ],
    "blocks": [
      {
        "h": "Repaying with the correct mode",
        "p": [
          "The pool's repay function takes asset, amount, rateMode and onBehalfOf. Use rateMode 2 for variable debt. If you want to repay the full debt, read the current variable debt including accrued interest or approve the max and call the repayment helper with the exact balance, because repaying slightly less leaves dust and slightly more can revert."
        ],
        "code": {
          "lines": [
            "// rateMode: 1 = stable, 2 = variable",
            "await pool.repay(asset, amount, 2n, userAddress);",
            "// or use the wrapper that pulls variable debt token balance",
            "// read variableDebtToken.balanceOf(user) for exact amount"
          ]
        }
      },
      {
        "h": "Why you might have no debt of that type",
        "p": [
          "Stable rate borrowing has been limited or disabled in many Aave V3 markets in favor of variable rates, so most accounts only ever hold variable debt. A position may have been fully repaid already, or you may be repaying a different asset than the one borrowed. In those cases the selected mode has no debt to repay."
        ],
        "table": {
          "head": [
            "Situation",
            "Fix"
          ],
          "rows": [
            [
              "Repaying variable debt with mode 1",
              "Use rateMode 2"
            ],
            [
              "Already fully repaid",
              "Nothing to repay; check debt token balance 0"
            ],
            [
              "Wrong asset",
              "Repay the asset actually borrowed"
            ],
            [
              "Stable borrowing disabled on market",
              "Variable is the only mode"
            ]
          ]
        }
      },
      {
        "h": "Paying with aTokens and interest",
        "p": [
          "Aave also offers repayWithATokens to repay using supplied aTokens, which uses the variable mode. Interest accrues on debt every block, so exact full repayments need the latest balance including interest. For apps, read the variable debt token balance right before building the repay transaction and approve that amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does NO_DEBT_OF_SELECTED_TYPE mean?",
        "a": "The repay call named a rate mode (stable or variable) in which the account has no outstanding debt of that asset."
      },
      {
        "q": "What rate mode should I use to repay Aave V3 debt?",
        "a": "Use rateMode 2 for variable-rate debt, which is the standard for most borrowers; rateMode 1 is stable rate."
      },
      {
        "q": "How do I repay my full Aave debt exactly?",
        "a": "Read the variable debt token balance including accrued interest right before repaying, approve that amount and pass it as the repay amount with mode 2."
      },
      {
        "q": "Can I repay with my supplied aTokens?",
        "a": "Yes. Aave V3 provides repayWithATokens, which repays using aTokens in variable mode."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
        "t": "Aave V3 health factor error",
        "d": "Repaying raises health factor and prevents liquidation reverts."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-collateral-cannot-cover-borrow.html",
        "t": "Aave V3 borrow power error",
        "d": "Borrow-side limits that are separate from repay issues."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-flashloan-executor-return.html",
        "t": "Aave V3 flash loan executor return",
        "d": "Another Aave revert code in the pool."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-compound-v3-too-much-repay",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Compound",
    "question": "Why does Compound v3 revert with TOO_MUCH_REPAY?",
    "shortQ": "Compound v3 reverts with TOO_MUCH_REPAY when the repay amount exceeds the account's outstanding borrow balance of the base asset for that market. Read borrowBalanceOf(account) right before repaying, account for interest accrued since the read, or use a repay function that handles full repayment without overpaying.",
    "title": "Compound v3 TOO_MUCH_REPAY: Repay Amount Limit | AutoCat",
    "desc": "Compound v3 TOO_MUCH_REPAY means the repay amount is above your current borrow balance on that Comet market. Read borrowBalanceOf and repay the exact amount or use full repay handling.",
    "keywords": "Compound v3 TOO_MUCH_REPAY, compound III repay too much, comet repay borrow balance, too much repay error compound, compound v3 repay full borrow",
    "lede": "Compound v3 (Comet) tracks each account's base asset borrow balance in the market's base token, for example USDC on the USDC market. Repaying more than that balance reverts with TOO_MUCH_REPAY. The balance includes interest that accrues with every block and can increase between the moment you read it and the moment your transaction executes, so a repay built with a stale balance can be off in either direction.",
    "short": [
      {
        "b": "Repay exceeds your borrow balance.",
        "t": "The amount is greater than what you owe on that Compound v3 market."
      },
      {
        "b": "Interest moves the balance.",
        "t": "Accrued interest since your read can make the real balance slightly higher or lower."
      },
      {
        "b": "Read borrowBalanceOf right before repaying.",
        "t": "Repay the exact balance or leave a buffer, then check the remaining debt."
      }
    ],
    "blocks": [
      {
        "h": "Repaying the correct amount",
        "p": [
          "Read <code>borrowBalanceOf(account)</code> on the Comet contract immediately before building the repay. If repaying in full, approve the balance amount and send the repay in the same transaction flow; if interest accrues meanwhile, some Comet versions accept paying the full amount without over-paying, but generally you should add a tiny buffer or use the exact returned value. For partial repayments, the amount just needs to be at most the balance."
        ],
        "code": {
          "lines": [
            "const owed = await comet.read.borrowBalanceOf([account]);",
            "// approve base token to comet for at least owed",
            "await comet.write.repay([baseAsset, owed], { account });",
            "// verify remaining balance",
            "console.log(await comet.read.borrowBalanceOf([account]));"
          ]
        }
      },
      {
        "h": "Why accounts hit it",
        "p": [
          "Front ends prefill the repay field with a cached borrow balance that becomes stale after a few blocks of interest accrual. Scripts with a hard-coded amount from an earlier step overpay. Attempting to repay a market where you have no borrow also triggers the same check with amount greater than zero."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Stale borrow balance",
              "Re-read borrowBalanceOf just before repay"
            ],
            [
              "Hard-coded amount too high",
              "Repay partial amount or exact current balance"
            ],
            [
              "No borrow on this market",
              "Check you are on the right Comet market"
            ],
            [
              "Approval or balance too low",
              "Approve base token and fund enough for principal plus interest"
            ]
          ]
        }
      },
      {
        "h": "Collateral and liquidation context",
        "p": [
          "Repaying debt in Compound v3 is straightforward once the amount is right; repaying can also stop liquidation risk by improving the account's collateral balance. If you are repaying on behalf of another account, the repay function accepts an account parameter and anyone can repay for a borrower to protect them from liquidation; the amount still cannot exceed that account's borrow balance."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does TOO_MUCH_REPAY mean on Compound v3?",
        "a": "The repay amount exceeds the account's outstanding base borrow balance on that Comet market."
      },
      {
        "q": "How do I repay my full Compound v3 debt?",
        "a": "Read borrowBalanceOf(account) right before repaying and pass that exact amount, approving the base token to Comet."
      },
      {
        "q": "Can I repay more than my balance to be safe?",
        "a": "No. Compound v3 reverts with TOO_MUCH_REPAY when the amount exceeds the balance; use the exact amount."
      },
      {
        "q": "Can someone else repay my Compound v3 debt?",
        "a": "Yes. The repay function accepts an account parameter, so anyone can repay a borrower's debt, typically to prevent liquidation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-compound-v3-insufficient-supply.html",
        "t": "Compound v3 INSUFFICIENT_SUPPLY",
        "d": "Withdraw or supply errors from the same Comet contract."
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-transfer-not-allowed-paused.html",
        "t": "Compound v3 transfer not allowed",
        "d": "Transfer restrictions and paused markets in Comet."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-no-debt-selected-type.html",
        "t": "Aave V3 NO_DEBT_OF_SELECTED_TYPE",
        "d": "A comparable repay error on Aave when the debt mode is wrong."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-compound-v3-insufficient-supply",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Compound",
    "question": "What does Compound v3 INSUFFICIENT_SUPPLY mean?",
    "shortQ": "Compound v3 INSUFFICIENT_SUPPLY means a withdraw, transfer or borrow would take more base asset than your supplied balance or the market has available. Check supplyBalanceOf or balanceOf for the account and the market's total base liquidity. Reduce the amount, repay borrows first or supply more.",
    "title": "Compound v3 INSUFFICIENT_SUPPLY: Base Asset Shortfall | AutoCat",
    "desc": "Compound v3 INSUFFICIENT_SUPPLY happens when withdraw or transfer exceeds your supplied balance or the market lacks liquidity. Check your supply balance and Comet totals.",
    "keywords": "Compound v3 INSUFFICIENT_SUPPLY, compound III withdraw error, comet insufficient supply, compound v3 cannot withdraw, compound v3 supply liquidity",
    "lede": "In Compound v3, supplying the base asset mints a supply balance that earns interest; if you have borrowed against it, your withdrawable amount is also limited by collateral requirements. INSUFFICIENT_SUPPLY is the Comet contract's revert when the requested amount exceeds what is available to withdraw or transfer from the account or the market's base supply. Determine whether it is your own balance or market liquidity before adjusting.",
    "short": [
      {
        "b": "Your supply balance is too low.",
        "t": "You are trying to withdraw or transfer more base asset than you supplied."
      },
      {
        "b": "Market liquidity may be low.",
        "t": "If most supplied base is borrowed out, withdrawals beyond available cash revert."
      },
      {
        "b": "Borrows reduce withdrawable amount.",
        "t": "Collateral requirements can block withdrawing supply used as collateral."
      }
    ],
    "blocks": [
      {
        "h": "Checking balances before withdrawing",
        "p": [
          "Use balanceOf(account) for the account's supplied base balance and supplyBalanceOf for the principal plus interest representation. Also check the market's totalBaseSupply and totalBorrow to estimate available liquidity. If you have a borrow, check isLiquidatable or borrowBalanceOf and use the Comet's quoteCollateral logic to see how much can be withdrawn."
        ],
        "table": {
          "head": [
            "Scenario",
            "Check"
          ],
          "rows": [
            [
              "Withdrawing more than supplied",
              "balanceOf(account)"
            ],
            [
              "Supply used as collateral for borrow",
              "borrowBalanceOf and collateral asset price"
            ],
            [
              "Market out of base liquidity",
              "totalBorrow close to totalSupply"
            ],
            [
              "Wrong Comet market",
              "Confirm the base token of the market you call"
            ]
          ]
        },
        "code": {
          "lines": [
            "const balance = await comet.read.balanceOf([account]);",
            "const owed = await comet.read.borrowBalanceOf([account]);",
            "console.log(balance, owed);",
            "// reduce withdraw amount or repay borrow before withdrawing collateral"
          ]
        }
      },
      {
        "h": "Liquidity versus solvency",
        "p": [
          "If the error happens for other users too on large withdrawals, the market may be highly utilized with little idle base asset. Compound v3 markets allow borrowing up to the collateral factor limits, and in rare cases high utilization means withdraws wait for borrowers to repay. Lenders cannot force repayment, so supply decisions on tight markets carry liquidity risk."
        ]
      },
      {
        "h": "Fixing your position",
        "p": [
          "If borrows exist, repay debt or supply more collateral so the withdrawable supply increases. If the issue is your own balance, withdraw a smaller amount or check that you are on the right market. When transferring supplied tokens to another address, remember the transfer is limited by your available supply and collateral health as well."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does INSUFFICIENT_SUPPLY mean on Compound v3?",
        "a": "The withdraw or transfer amount exceeds the available base supply for the account or the market's unused liquidity."
      },
      {
        "q": "Why can't I withdraw my supplied USDC on Compound v3?",
        "a": "Your supply may be collateralizing a borrow, or the market may have little idle base asset; repay debt or reduce the amount."
      },
      {
        "q": "How do I check my Compound v3 supply balance?",
        "a": "Call balanceOf(account) and borrowBalanceOf(account) on the Comet contract for the market's base asset."
      },
      {
        "q": "Does Compound v3 have separate markets?",
        "a": "Yes. Each Comet contract has one base asset and its own collateral assets, so check you are using the right market."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-compound-v3-too-much-repay.html",
        "t": "Compound v3 TOO_MUCH_REPAY",
        "d": "Repaying more than the borrow balance reverts."
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-not-touched-account.html",
        "t": "Compound v3 not touched account",
        "d": "Account tracking rules that affect actions on new or inactive accounts."
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-transfer-not-allowed-paused.html",
        "t": "Compound v3 transfer not allowed",
        "d": "Comet transfer restrictions and paused markets."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-compound-v3-transfer-not-allowed-paused",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Compound",
    "question": "Why does Compound v3 revert with TRANSFER_NOT_ALLOWED or PAUSED?",
    "shortQ": "Compound v3's governor can pause specific actions on a Comet market, such as supply, transfer, borrow or withdraw, during an incident. When a pause flag is set, calling that action reverts with Paused or a related transfer-not-allowed error. Check the market's pause flags (isSupplyPaused, isTransferPaused, isBorrowPaused and so on) before building the transaction.",
    "title": "Compound v3 Transfer Not Allowed and Paused | AutoCat",
    "desc": "Compound v3 PAUSED or TRANSFER_NOT_ALLOWED means governance paused that action on the Comet market. Read the market's pause flags and wait for unpause or use an unpaused action.",
    "keywords": "Compound v3 TRANSFER_NOT_ALLOWED, Comet PAUSED error, compound v3 isTransferPaused, compound pause flags, comet pauseSupply",
    "lede": "Comet markets have a set of pause flags controlled by the protocol governor. They allow the community to freeze a specific action without upgrading contracts, for example pausing borrowing on one market during a price anomaly while supplies and repayments continue. When a paused action is called, Comet reverts with Paused or an action-specific error such as transfer not allowed.",
    "short": [
      {
        "b": "An action is paused.",
        "t": "Governance set a pause flag for supply, transfer, borrow or another Comet function."
      },
      {
        "b": "Not all actions stop.",
        "t": "Often only one action is paused while repay, withdraw or liquidation can continue."
      },
      {
        "b": "Check pause flags first.",
        "t": "Read isSupplyPaused, isTransferPaused, isBorrowPaused and related views on the Comet contract."
      }
    ],
    "blocks": [
      {
        "h": "Checking pause flags",
        "p": [
          "Comet exposes view functions for its pause state, including whether supply, transfer, borrow or withdraw are paused. Your app should read these before building actions and show a clear message if paused. Note that collateral transfers between accounts may be disallowed while repaying and withdrawing still work, depending on which flags are set."
        ],
        "code": {
          "lines": [
            "const supplyPaused = await comet.read.isSupplyPaused();",
            "const transferPaused = await comet.read.isTransferPaused();",
            "const borrowPaused = await comet.read.isBorrowPaused();",
            "console.log({ supplyPaused, transferPaused, borrowPaused });"
          ]
        }
      },
      {
        "h": "Which action is blocked",
        "p": [
          "Each error maps to a pause category. A supply reverts when supply is paused; transferring collateral reverts when transfer is paused; borrowing reverts when borrow is paused. Governance may also pause a whole market for emergencies. Pause flags are public on chain and can change at any governance transaction, so read them close to submit time."
        ],
        "table": {
          "head": [
            "Action",
            "Relevant flag or error"
          ],
          "rows": [
            [
              "Supply base or collateral",
              "Supply paused"
            ],
            [
              "Transfer collateral",
              "Transfer paused / transfer not allowed"
            ],
            [
              "Borrow base",
              "Borrow paused"
            ],
            [
              "Repay or withdraw",
              "Usually allowed unless a broader pause is active"
            ],
            [
              "Liquidate",
              "Check protocol-specific pause state"
            ]
          ]
        }
      },
      {
        "h": "What users can do",
        "p": [
          "If an action you need is paused, wait for the governor to unpause or use an action that remains allowed, such as repaying debt to improve health. Pause is a protective measure, not a sign that funds are lost. Follow the protocol's governance forum or status page for the reason and expected duration."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does PAUSED mean on Compound v3?",
        "a": "Governance has paused that specific Comet action or market using the protocol's pause flags, so calls to it revert."
      },
      {
        "q": "Why does my collateral transfer say transfer not allowed?",
        "a": "The Comet market's transfer pause flag is active, blocking collateral transfers between accounts while other actions may be allowed."
      },
      {
        "q": "Can I still repay or withdraw when Compound v3 is paused?",
        "a": "It depends which flags are set; repayments and withdrawals usually remain available unless a broad emergency pause is active. Check the individual pause views."
      },
      {
        "q": "How do I know when Compound will unpause?",
        "a": "Unpause requires a governance action; monitor the protocol governance forum or status page for updates."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-compound-v3-too-much-repay.html",
        "t": "Compound v3 TOO_MUCH_REPAY",
        "d": "Repaying more than the outstanding borrow reverts."
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-insufficient-supply.html",
        "t": "Compound v3 INSUFFICIENT_SUPPLY",
        "d": "Withdrawing more than your available supply reverts."
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-not-touched-account.html",
        "t": "Compound v3 NOT_TOUCHED",
        "d": "Account state errors on actions for untouched accounts."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-compound-v3-not-touched-account",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Compound",
    "question": "What does Compound v3 NOT_TOUCHED mean?",
    "shortQ": "NOT_TOUCHED is Comet's error when an action targets an account that has no tracked state in that market, such as an account that never supplied or borrowed. Comet creates account tracking when you first supply or borrow. Supply or use the correct account and market, then retry.",
    "title": "Compound v3 NOT_TOUCHED: Account Not Loaded | AutoCat",
    "desc": "Compound v3 NOT_TOUCHED means the account has no tracked state in that Comet market, usually because it never supplied or borrowed there. Use an initialized account or the right market.",
    "keywords": "Compound v3 NOT_TOUCHED, Comet not touched error, compound v3 account not loaded, compound III untouched account, comet userBasic zero",
    "lede": "Compound v3 stores per-account tracking data in each Comet market, created the first time the account supplies or borrows. Some operations on an account with no state in the market revert with NOT_TOUCHED rather than silently doing nothing. It commonly appears when a script or UI calls an action for a fresh address, or uses an address that interacted with a different Comet market.",
    "short": [
      {
        "b": "Account has no state in the market.",
        "t": "The address never supplied or borrowed on that Comet contract."
      },
      {
        "b": "Supply or borrow initializes tracking.",
        "t": "Once the account has activity, its state exists in the market."
      },
      {
        "b": "Check market and account.",
        "t": "Make sure you call the right Comet market and the right address."
      }
    ],
    "blocks": [
      {
        "h": "Why it happens",
        "p": [
          "Each Comet market has its own user state. An address that used the USDC market has no state on the WETH market, and a brand-new wallet has no state anywhere. Calling actions that expect an existing account (such as withdrawing or transferring a non-existent supply, or repaying when there is no tracked account) hits NOT_TOUCHED."
        ],
        "table": {
          "head": [
            "Scenario",
            "Fix"
          ],
          "rows": [
            [
              "Fresh wallet never supplied",
              "Supply first or verify the address"
            ],
            [
              "Used a different Comet market",
              "Call the market contract where the position exists"
            ],
            [
              "Withdrawing when balance is zero",
              "Check balanceOf; nothing to withdraw"
            ],
            [
              "Script passed wrong account",
              "Verify the account parameter"
            ]
          ]
        }
      },
      {
        "h": "Checking account state",
        "p": [
          "Read balanceOf(account), borrowBalanceOf(account) and userBasic data on the specific Comet market. A zero supply and zero borrow with no activity means the account is not touched. If you are building a front end, detect this and guide the user to supply or connect the right account rather than showing a contract error."
        ]
      },
      {
        "h": "After initialization",
        "p": [
          "Once the account supplies or borrows, it stays tracked for the market. Actions like repaying on behalf of an untouched account are not useful anyway because there is no debt; ensure the user actually has a position before calling. If you are migrating between Compound versions or markets, confirm which market holds the position first."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does NOT_TOUCHED mean on Compound v3?",
        "a": "The account has no tracked state in that Comet market, usually because it never supplied or borrowed there."
      },
      {
        "q": "How do I initialize my Compound v3 account?",
        "a": "Supply or borrow on the Comet market once; Comet then creates tracking state for your address."
      },
      {
        "q": "Why does my account work on one market but not another?",
        "a": "Each Comet market keeps separate state; you need activity on the specific market you are calling."
      },
      {
        "q": "Is NOT_TOUCHED a loss of funds?",
        "a": "No. It means there is no position state for that account on that market; check that you are on the right market and account."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-compound-v3-too-much-repay.html",
        "t": "Compound v3 TOO_MUCH_REPAY",
        "d": "Repay amount errors on a Comet market."
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-insufficient-supply.html",
        "t": "Compound v3 INSUFFICIENT_SUPPLY",
        "d": "Supply balance errors when withdrawing."
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-no-debt-selected-type.html",
        "t": "Aave V3 repay mode error",
        "d": "A comparable debt-state error on Aave V3."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-reentrancy-guard-reentrant-call",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "What does 'ReentrancyGuard: reentrant call' mean?",
    "shortQ": "A function protected by OpenZeppelin's nonReentrant modifier was called again while it was still executing, so the guard reverted with 'reentrant call'. This happens when a token or ETH callback re-enters the same contract, or when one nonReentrant function calls another on the same contract sharing the guard. Fix the call flow instead of removing the guard.",
    "title": "ReentrancyGuard: Reentrant Call Error Explained | AutoCat",
    "desc": "ReentrancyGuard reentrant call means a nonReentrant function was re-entered before finishing. Find the callback path, follow checks-effects-interactions and avoid nested guarded calls.",
    "keywords": "ReentrancyGuard reentrant call, openzeppelin reentrancy guard error, solidity reentrant call revert, nonReentrant callback, checks effects interactions reentrancy",
    "lede": "OpenZeppelin's ReentrancyGuard sets a status to ENTERED when a nonReentrant function starts and resets it to NOT_ENTERED when it returns. If any code executed during that window calls another nonReentrant function on the same contract, the guard sees ENTERED and reverts with ReentrancyGuard: reentrant call. It is protecting you from reentrancy, so the fix is to understand what re-entered and remove the loop.",
    "short": [
      {
        "b": "A guarded function re-entered.",
        "t": "The same contract's nonReentrant function was called again before the outer one returned."
      },
      {
        "b": "External calls trigger it.",
        "t": "ETH receives, ERC-777 hooks or token callbacks can call back into your contract."
      },
      {
        "b": "Fix the flow, not the guard.",
        "t": "Update state before external calls and avoid calling guarded functions from inside each other."
      }
    ],
    "blocks": [
      {
        "h": "Common causes",
        "p": [
          "Sending ETH to a contract whose receive function calls back into your guarded function; a token like ERC-777 invoking tokensReceived during transferFrom; or one nonReentrant function internally calling another public nonReentrant function on the same contract. The last case is common in upgradeable or modular contracts where a public wrapper calls a guarded internal entry point."
        ],
        "table": {
          "head": [
            "Trigger",
            "Fix"
          ],
          "rows": [
            [
              "ETH recipient callback re-enters",
              "Use pull payments or update state before sending"
            ],
            [
              "ERC-777 hooks re-enter",
              "Guard external token calls or use compatible patterns"
            ],
            [
              "Public function calls another guarded function",
              "Use internal functions without the modifier"
            ],
            [
              "Cross-function reentrancy sharing guard",
              "Keep one guard on all entry points and reorder effects"
            ]
          ]
        }
      },
      {
        "h": "Designing reentrancy-safe functions",
        "p": [
          "Follow checks-effects-interactions: validate inputs, update your own storage, then make external calls. If a function must call another guarded public function, refactor the shared logic into a private internal function that lacks the modifier and let only the outer entry point carry nonReentrant."
        ],
        "code": {
          "lines": [
            "function withdraw(uint256 amount) external nonReentrant {",
            "  require(balance[msg.sender] >= amount, \"balance\");",
            "  balance[msg.sender] -= amount;           // effect first",
            "  (bool ok, ) = msg.sender.call{value: amount}(\"\"); // interaction last",
            "  require(ok, \"send failed\");",
            "}"
          ]
        }
      },
      {
        "h": "Testing for reentrancy",
        "p": [
          "Write an attacker contract in Foundry that calls your function from its receive or token callback and assert that the guard holds and state remains consistent. Also test read-only reentrancy concerns in view functions if you integrate with pools. The guard is a safety net, not a license to ignore effects ordering."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does ReentrancyGuard: reentrant call mean?",
        "a": "A nonReentrant function was entered again while it was already executing, so the guard reverted the call."
      },
      {
        "q": "Why does my function hit it when I call my own code?",
        "a": "One nonReentrant public function is calling another nonReentrant function on the same contract; extract shared logic into an internal function without the modifier."
      },
      {
        "q": "Should I remove the nonReentrant modifier to fix it?",
        "a": "No. That exposes you to real reentrancy attacks; fix the call flow and state updates instead."
      },
      {
        "q": "Are view functions protected by ReentrancyGuard?",
        "a": "No, nonReentrant applies to state-changing functions; read-only reentrancy needs separate consideration."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-locked-reentrancy.html",
        "t": "UniswapV2: LOCKED",
        "d": "The same reentrancy guard pattern inside Uniswap pairs."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-as-lok-errors.html",
        "t": "Uniswap V3 LOK reentrancy code",
        "d": "V3's short code for a reentrancy lock revert."
      },
      {
        "h": "/qa/crypto-evmdev-ownable-caller-not-owner.html",
        "t": "Ownable caller is not the owner",
        "d": "Another common Solidity access revert."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ownable-caller-not-owner",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "Why does my contract revert with 'Ownable: caller is not the owner'?",
    "shortQ": "The function has onlyOwner and the msg.sender is not the contract's current owner. Common causes are calling from a different account, the owner being a deployer or multisig you do not control, the contract behind a proxy where owner was set on the implementation or proxy, or ownership having been transferred or renounced. Read owner() and call from that account.",
    "title": "Ownable: Caller Is Not the Owner — Fixes | AutoCat",
    "desc": "Ownable caller is not the owner means onlyOwner saw an unauthorized msg.sender. Check owner(), proxy context, multisig ownership and pending two-step transfers.",
    "keywords": "Ownable caller is not the owner, solidity onlyOwner error, openzeppelin ownable revert, proxy owner mismatch, ownable2step acceptOwnership",
    "lede": "OpenZeppelin's Ownable contract stores an owner address and an onlyOwner modifier that reverts with 'Ownable: caller is not the owner' when msg.sender differs. Most of the time the current owner is not the wallet you think: a different deployer, a multisig, the proxy admin, or a newly set owner that has not been accepted in Ownable2Step. Checking owner() on chain answers it immediately.",
    "short": [
      {
        "b": "msg.sender is not owner().",
        "t": "The calling account is not the owner address the contract checks."
      },
      {
        "b": "Read owner() on chain.",
        "t": "Compare owner() of the contract (or proxy) with the account sending the transaction."
      },
      {
        "b": "Proxy and multisig context.",
        "t": "Behind a proxy, storage lives at the proxy; a multisig owner needs its proposal executed."
      }
    ],
    "blocks": [
      {
        "h": "Checking who the owner is",
        "p": [
          "Call owner() on the contract address you interact with. For proxy contracts, the owner is stored in the proxy's storage, which may differ from the implementation contract's own owner slot. If the owner is a multisig or timelock, the call must come from that contract after a proposal is executed, not from an EOA signer."
        ],
        "code": {
          "lines": [
            "// using ethers or viem",
            "const owner = await contract.owner();",
            "console.log(owner, await signer.getAddress());",
            "// if different, call from owner or transfer ownership properly"
          ]
        }
      },
      {
        "h": "Ownership transfer and renounce",
        "p": [
          "If the contract uses Ownable2Step, calling transferOwnership only sets a pending owner, and the new owner must call acceptOwnership before it becomes owner. A contract whose owner was renounced to address(0) cannot be owner-called again. Renouncing is irreversible, so double-check before doing it in a deployment script."
        ],
        "table": {
          "head": [
            "Situation",
            "Fix"
          ],
          "rows": [
            [
              "Wrong account sending",
              "Send from owner account"
            ],
            [
              "Owner is multisig/timelock",
              "Execute through that contract"
            ],
            [
              "Proxy implementation vs proxy owner",
              "Operate on the proxy address with proxy storage"
            ],
            [
              "Pending owner not accepted",
              "Pending owner calls acceptOwnership"
            ],
            [
              "Owner renounced to zero address",
              "No owner actions are possible anymore"
            ]
          ]
        }
      },
      {
        "h": "Best practices",
        "p": [
          "Use Ownable2Step for safer transfers so a typo in the new owner address does not lose control. For production, ownership should be a multisig plus optionally a timelock. In tests, use the deployer account explicitly as owner and assert that non-owners revert, which catches configuration mistakes early."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'Ownable: caller is not the owner' mean?",
        "a": "An onlyOwner function was called by an address other than the contract's current owner."
      },
      {
        "q": "How do I find the contract owner?",
        "a": "Call the public owner() view function on the contract or proxy address."
      },
      {
        "q": "Why does my owner account still fail?",
        "a": "You may be calling the implementation instead of the proxy, the owner may be a multisig, or the ownership transfer is pending acceptance."
      },
      {
        "q": "Can ownership be restored after renouncing?",
        "a": "No. Renouncing sets the owner to the zero address with no recovery path."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-accesscontrol-missing-role.html",
        "t": "AccessControl missing role",
        "d": "Role-based access errors in OpenZeppelin AccessControl."
      },
      {
        "h": "/qa/crypto-evmdev-uups-unauthorized-call-context.html",
        "t": "UUPS unauthorized call context",
        "d": "Owner and admin checks that differ behind proxies."
      },
      {
        "h": "/qa/crypto-evmdev-transparent-proxy-admin-fallback.html",
        "t": "Transparent proxy admin fallback",
        "d": "How admin and owner calls behave through a proxy."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-accesscontrol-missing-role",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "How do I fix 'AccessControl: account is missing role'?",
    "shortQ": "The caller does not hold the bytes32 role required by the function's onlyRole modifier. Read the role constant (often keccak256(\"MINTER_ROLE\")), compare with hasRole(role, account), and grant it from an account holding that role's admin (often DEFAULT_ADMIN_ROLE) via grantRole. Check the correct contract and proxy, since roles are stored per contract.",
    "title": "AccessControl: Account Is Missing Role | AutoCat",
    "desc": "AccessControl missing role means msg.sender lacks the bytes32 role required by onlyRole. Check hasRole, the role's admin, the right contract address and grantRole usage.",
    "keywords": "AccessControl account is missing role, openzeppelin access control revert, hasRole grantRole, missing role solidity, DEFAULT_ADMIN_ROLE error",
    "lede": "OpenZeppelin's AccessControl lets contracts define bytes32 roles and restrict functions with onlyRole. When the caller does not hold the required role, it reverts with a description naming the missing role and the account. Roles are per-contract storage: a role on one deployment or proxy does not carry to another, and each role has its own admin role that controls who can grant it.",
    "short": [
      {
        "b": "Caller lacks the role.",
        "t": "hasRole(role, msg.sender) is false for the function's required bytes32 role."
      },
      {
        "b": "Grant through the role admin.",
        "t": "An account holding the role's admin role (or DEFAULT_ADMIN_ROLE) calls grantRole."
      },
      {
        "b": "Confirm contract and account.",
        "t": "Check the proxy address, role hash and the actual sender address."
      }
    ],
    "blocks": [
      {
        "h": "Checking and granting roles",
        "p": [
          "The role is usually a public constant on the contract, or computed as keccak256 of a name like MINTER_ROLE. Query hasRole(role, account) for the caller and getRoleAdmin(role) to find who can grant it. Then from the admin account call grantRole(role, account), remembering it is a transaction that needs the admin to send it."
        ],
        "code": {
          "lines": [
            "const role = await contract.MINTER_ROLE();",
            "console.log(await contract.hasRole(role, signer.address));",
            "const adminRole = await contract.getRoleAdmin(role);",
            "console.log(await contract.hasRole(adminRole, adminAddress));",
            "await contract.connect(adminSigner).grantRole(role, signer.address);"
          ]
        }
      },
      {
        "h": "Why the role looks missing",
        "p": [
          "The account passed the wrong signer, for example a different wallet than the one granted the role. The grant was sent to another deployment or test network. The role was granted but the grant transaction failed or is still pending. The contract is behind a proxy and the role lives in the proxy's storage while you queried the implementation directly."
        ],
        "table": {
          "head": [
            "Symptom",
            "Check"
          ],
          "rows": [
            [
              "hasRole returns false for expected account",
              "Transaction grant failed, wrong network or wrong address"
            ],
            [
              "Role exists on another contract",
              "Confirm you call the proxy/deployment that holds the role"
            ],
            [
              "Admin cannot grant",
              "Admin account may have renounced DEFAULT_ADMIN_ROLE"
            ],
            [
              "Renounced admin role",
              "No one can grant roles unless another role admin remains"
            ]
          ]
        }
      },
      {
        "h": "Designing role management safely",
        "p": [
          "Grant roles to multisig or timelock contracts rather than individual EOAs for privileged roles. Avoid renouncing DEFAULT_ADMIN_ROLE unless you are sure the role setup is final, because it can lock you out of granting or revoking roles. Emit and monitor RoleGranted and RoleRevoked events in your operations tooling."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'account is missing role' mean?",
        "a": "The caller does not hold the bytes32 role required by the function's onlyRole modifier."
      },
      {
        "q": "How do I grant a role in OpenZeppelin AccessControl?",
        "a": "From an account holding the role's admin role, call grantRole(role, account) in a transaction."
      },
      {
        "q": "Why does the admin account fail to grant the role?",
        "a": "It may not hold the admin role for that role, the contract address may be the wrong deployment, or the admin role was renounced."
      },
      {
        "q": "Can a missing role be fixed on the implementation contract?",
        "a": "No. Roles are stored in the proxy or deployment you interact with; grant them through the correct contract address."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ownable-caller-not-owner.html",
        "t": "Ownable caller is not the owner",
        "d": "Single-owner access control errors compared with roles."
      },
      {
        "h": "/qa/crypto-evmdev-uups-unauthorized-call-context.html",
        "t": "UUPS unauthorized call context",
        "d": "Proxy authorization checks that can look like role errors."
      },
      {
        "h": "/qa/crypto-evmdev-ecdsa-invalid-signature-recover.html",
        "t": "ECDSA invalid signature",
        "d": "Signature-based authorization errors that fail before role checks."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc20-transfer-amount-exceeds-balance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "Why does an ERC-20 transfer revert with 'transfer amount exceeds balance'?",
    "shortQ": "The token's transfer logic checked balanceOf(from) and found it smaller than the amount, so it reverted with 'ERC20: transfer amount exceeds balance'. Check the sender's token balance, remember decimals scale the amount, and if a contract is sending, make sure the contract itself holds the tokens. Also check you are on the right token and chain.",
    "title": "ERC20: Transfer Amount Exceeds Balance | AutoCat",
    "desc": "ERC20 transfer amount exceeds balance reverts when the sender balance is below the amount: wrong decimals, low balance, contract not holding tokens or wrong token address.",
    "keywords": "ERC20 transfer amount exceeds balance, erc20 insufficient balance revert, transfer amount exceeds balance openzeppelin, erc20 decimals wrong amount, contract token balance",
    "lede": "OpenZeppelin's ERC-20 implementation checks that the sender's balance is at least the transfer amount before updating balances, reverting with 'ERC20: transfer amount exceeds balance' otherwise. The check is simple, so when it fires the balance really is lower than the amount after accounting for decimals and which address is actually sending.",
    "short": [
      {
        "b": "Balance is below the amount.",
        "t": "The token's balanceOf(sender) is smaller than the amount passed to transfer."
      },
      {
        "b": "Decimals scale amounts.",
        "t": "One token with 18 decimals is 1e18 raw units; passing 1 instead of 1e18 sends a tiny amount, while the reverse errors."
      },
      {
        "b": "Check who is sending.",
        "t": "If a contract calls transfer, the contract must hold the tokens, not the user."
      }
    ],
    "blocks": [
      {
        "h": "Checking balances and decimals",
        "p": [
          "Call balanceOf(sender) and read decimals() on the token. Compare the raw amount with the balance. If you use ethers parseUnits or viem parseUnits, pass the token's decimals; using 18 for a 6-decimal token multiplies the requested amount by a trillion. For a wallet that just received tokens, confirm the transfer transaction is mined before sending again."
        ],
        "code": {
          "lines": [
            "const bal = await token.balanceOf(sender);",
            "const dec = await token.decimals();",
            "console.log(bal, dec, parseUnits(\"10\", dec));",
            "// for contracts: balance of the contract address, not the caller"
          ]
        }
      },
      {
        "h": "Common scenarios",
        "p": [
          "A contract is asked to transfer tokens that belong to a user; the contract needs the user to transfer them in first or use transferFrom with allowance. A script tries to send more than the balance minus pending outflows. A token was swapped or bridged into a wrapper, so the original token balance is zero. Another common case is sending from the wrong address (fee payer versus owner)."
        ],
        "table": {
          "head": [
            "Scenario",
            "Fix"
          ],
          "rows": [
            [
              "Wrong decimals in amount",
              "Use parseUnits with token decimals"
            ],
            [
              "Contract does not hold tokens",
              "Transfer tokens to the contract or use transferFrom with allowance"
            ],
            [
              "Pending transfer not mined",
              "Wait for confirmation"
            ],
            [
              "Wrong token or chain",
              "Verify contract address and network"
            ],
            [
              "Balance spent elsewhere",
              "Re-read balance right before transfer"
            ]
          ]
        }
      },
      {
        "h": "Preventing the revert in apps",
        "p": [
          "Check the balance before constructing the transaction and show the user the correct maximum. Note that gas is paid in the native token, not the ERC-20, so an ERC-20 balance check is separate from the native fee balance. For fee-on-transfer or rebasing tokens, the amount that arrives can differ from the amount requested even when the transfer succeeds."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'transfer amount exceeds balance' mean?",
        "a": "The ERC-20 contract checked the sender's balance and it was less than the amount requested to transfer."
      },
      {
        "q": "Why does it fail when my wallet shows tokens?",
        "a": "The amount may be scaled with wrong decimals, the tokens may be a different contract address, or the sending address is the wrong one."
      },
      {
        "q": "Why does my contract fail to transfer tokens users sent?",
        "a": "The tokens may not have reached the contract yet, or the contract is trying to send from its own address while the balance sits elsewhere."
      },
      {
        "q": "Does gas come out of the token balance?",
        "a": "No. Gas is paid in the chain's native token; the ERC-20 balance is only the amount being transferred."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc1155-insufficient-balance-transfer.html",
        "t": "ERC-1155 insufficient balance",
        "d": "The multi-token equivalent of a transfer balance error."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-numeric-fault-overflow.html",
        "t": "ethers numeric overflow",
        "d": "Decimal and bigint mistakes that lead to wrong transfer amounts."
      },
      {
        "h": "/qa/crypto-evmdev-safeerc20-low-level-call-failed.html",
        "t": "SafeERC20 low-level call failed",
        "d": "Failures from non-standard ERC-20 tokens during transfers."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc721-invalid-token-id",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "What does 'ERC721: invalid token ID' mean?",
    "shortQ": "The ERC-721 contract returned this revert (or the newer ERC721NonexistentToken custom error) because the token ID does not exist: it has not been minted yet, was burned, or belongs to a different collection. Check ownerOf(tokenId) or a tokenExists-style view, use the correct collection address and confirm the token ID range on that contract.",
    "title": "ERC721: Invalid Token ID or Nonexistent Token | AutoCat",
    "desc": "ERC721 invalid token ID means the token does not exist on that contract because it was never minted, was burned or you are querying the wrong collection or chain.",
    "keywords": "ERC721 invalid token ID, ERC721 nonexistent token, erc721 ownerOf revert, NFT token id does not exist, ERC721NonexistentToken",
    "lede": "ERC-721 identifies each NFT by a uint256 token ID that must exist to have an owner. OpenZeppelin's older versions reverted with 'ERC721: invalid token ID' when ownerOf or tokenURI was called for a nonexistent ID; newer versions use a custom error like ERC721NonexistentToken. Either way, the token ID is not present in that contract's state.",
    "short": [
      {
        "b": "Token does not exist.",
        "t": "The ID was never minted, was burned, or is outside the contract's valid range."
      },
      {
        "b": "Check ownerOf first.",
        "t": "ownerOf(tokenId) reverts for nonexistent tokens; use try/catch or an exists view."
      },
      {
        "b": "Confirm contract and chain.",
        "t": "The same ID may exist on another collection or another network."
      }
    ],
    "blocks": [
      {
        "h": "Diagnosing the invalid token ID",
        "p": [
          "Call ownerOf(tokenId) inside a try/catch. If it reverts, check totalSupply and the mint events to see which IDs were issued. Many collections start from 1 while others start from 0, and ERC-721 does not require sequential IDs. If the collection uses a separate metadata contract or proxy, ensure you query the NFT contract address itself."
        ],
        "code": {
          "lines": [
            "try {",
            "  const owner = await nft.ownerOf(tokenId);",
            "  console.log(owner);",
            "} catch (e) {",
            "  console.log(\"token does not exist or wrong contract\", e.shortMessage);",
            "}"
          ]
        }
      },
      {
        "h": "Common reasons",
        "p": [
          "The token was burned, for example a redeemable NFT burned on redemption. The mint has not happened yet or failed. The token ID from an API refers to a different collection standard or a compressed NFT whose address is not an ERC-721 token ID. Or you are on the wrong chain where the collection is not deployed."
        ],
        "table": {
          "head": [
            "Cause",
            "Check"
          ],
          "rows": [
            [
              "Never minted or mint failed",
              "totalSupply and Transfer mint events"
            ],
            [
              "Burned token",
              "burn events and ownerOf reverting"
            ],
            [
              "Wrong contract address",
              "Verify on explorer from the marketplace link"
            ],
            [
              "Wrong chain",
              "Check chain ID and contract deployment"
            ],
            [
              "ID offset",
              "Collection may start at 0 or 1, or use sparse IDs"
            ]
          ]
        }
      },
      {
        "h": "Handling in marketplaces and wallets",
        "p": [
          "Use try/catch around ownerOf and tokenURI so a single burned token does not break a listing page. Cache existence checks with a short TTL because tokens can be burned or minted. If you build a mint page, wait for the mint transaction receipt before fetching ownerOf, since the read may run before the token exists."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'ERC721: invalid token ID' mean?",
        "a": "The token ID does not exist in that ERC-721 contract, typically because it was never minted, was burned or you queried the wrong contract."
      },
      {
        "q": "How can I check if an ERC-721 token exists?",
        "a": "Call ownerOf(tokenId) in a try/catch; if it reverts or returns zero, the token does not exist."
      },
      {
        "q": "Why did ownerOf work before and now reverts?",
        "a": "The token may have been burned, or you may be querying a different contract or chain."
      },
      {
        "q": "Do ERC-721 token IDs start at 1?",
        "a": "Not necessarily. ERC-721 allows any uint256 ID; many collections start at 1 but some start at 0 or use sparse numbering."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc1155-insufficient-balance-transfer.html",
        "t": "ERC-1155 insufficient balance",
        "d": "Multi-token balance errors in ERC-1155 transfers."
      },
      {
        "h": "/qa/crypto-evmdev-erc20-transfer-amount-exceeds-balance.html",
        "t": "ERC-20 transfer exceeds balance",
        "d": "The ERC-20 balance error for fungible tokens."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-bad-data-hex-decode.html",
        "t": "ethers BAD_DATA on contract calls",
        "d": "Decode errors when calling a wrong contract or ABI."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc1155-insufficient-balance-transfer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "Why does an ERC-1155 transfer revert with insufficient balance?",
    "shortQ": "OpenZeppelin ERC-1155 reverts with 'ERC1155: insufficient balance for transfer' when the sender holds less than the requested amount of that token ID. Check balanceOf(account, id), confirm you are the owner or an approved operator (setApprovalForAll), and remember amounts are in raw units scaled by the token's decimals if it uses any.",
    "title": "ERC1155: Insufficient Balance for Transfer | AutoCat",
    "desc": "ERC1155 insufficient balance for transfer means balanceOf(from, id) is below the amount. Check token ID, raw amounts, operator approval and pending mints or burns.",
    "keywords": "ERC1155 insufficient balance for transfer, erc1155 transfer revert, erc1155 balanceOf id, setApprovalForAll erc1155, erc1155 safeTransferFrom error",
    "lede": "ERC-1155 is a multi-token standard where each token ID has its own balance per account. A safeTransferFrom call checks that the source account holds at least the amount for that ID and that the caller is the owner or an approved operator. If the balance check fails, OpenZeppelin reverts with 'ERC1155: insufficient balance for transfer'.",
    "short": [
      {
        "b": "Not enough of that token ID.",
        "t": "balanceOf(from, id) is lower than the amount in the transfer."
      },
      {
        "b": "Right owner or operator.",
        "t": "The caller must be the token holder or approved via setApprovalForAll."
      },
      {
        "b": "Check ID and raw amount.",
        "t": "Wrong token ID or decimals-scaled amount are common mistakes."
      }
    ],
    "blocks": [
      {
        "h": "Checking balance and approval",
        "p": [
          "Call balanceOf(account, id) for the specific token ID. ERC-1155 approvals are operator-level through setApprovalForAll, not per-ID allowances like ERC-721, unless the contract adds custom approval extensions. Confirm isApprovedForAll(owner, operator) when a marketplace or game contract is moving the token."
        ],
        "code": {
          "lines": [
            "const bal = await token.balanceOf(account, tokenId);",
            "const approved = await token.isApprovedForAll(account, operator);",
            "// safeTransferFrom(from, to, id, amount, data)",
            "// requires bal >= amount and (msg.sender == from || approved)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Using the wrong token ID from a batch mint or metadata list, or assuming IDs are sequential. Burning or consuming tokens in a game before the transfer transaction executes. Sending an amount in whole tokens when the contract expects raw units, or vice versa. Passing the wrong `from` address such as a contract vault that never received the tokens."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Insufficient balance for ID",
              "Read balanceOf and reduce amount"
            ],
            [
              "Wrong token ID",
              "Verify ID from the contract metadata or mint event"
            ],
            [
              "Caller not operator",
              "Owner calls setApprovalForAll(operator, true)"
            ],
            [
              "Pending burn or transfer",
              "Wait for earlier transactions to confirm"
            ],
            [
              "Wrong from address",
              "Use the account that actually holds the tokens"
            ]
          ]
        }
      },
      {
        "h": "Batch transfers",
        "p": [
          "The batch version safeBatchTransferFrom checks every ID and amount; one insufficient entry reverts the whole batch. Pre-validate each entry with balanceOf before sending, and consider splitting large batches so a single bad ID does not block all transfers."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does ERC1155 insufficient balance for transfer mean?",
        "a": "The source account holds less than the requested amount of that specific token ID."
      },
      {
        "q": "How do I approve an ERC-1155 operator?",
        "a": "The token holder calls setApprovalForAll(operator, true) on the ERC-1155 contract; approvals are not per token ID in the base standard."
      },
      {
        "q": "Why does balanceOf show tokens but the transfer fails?",
        "a": "Check the token ID, the `from` address and pending transactions; the tokens may be a different ID or already committed elsewhere."
      },
      {
        "q": "Does a batch transfer fail if one item is short?",
        "a": "Yes. safeBatchTransferFrom reverts the entire batch if any ID or amount check fails."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc20-transfer-amount-exceeds-balance.html",
        "t": "ERC-20 transfer exceeds balance",
        "d": "The fungible token equivalent of a balance error."
      },
      {
        "h": "/qa/crypto-evmdev-erc721-invalid-token-id.html",
        "t": "ERC-721 invalid token ID",
        "d": "Non-fungible token existence errors."
      },
      {
        "h": "/qa/crypto-evmdev-safeerc20-low-level-call-failed.html",
        "t": "SafeERC20 low-level call failed",
        "d": "Token call failures from non-standard contracts."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-safeerc20-low-level-call-failed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "What does SafeERC20: low-level call failed mean?",
    "shortQ": "OpenZeppelin's SafeERC20 wraps token calls in a low-level call and reverts with 'SafeERC20: low-level call failed' when the token call itself reverts or fails. Causes include calling a non-contract address, a paused or blacklisting token, insufficient funds inside the token or a token that reverts without returning. Check the token address has code and trace the token's revert.",
    "title": "SafeERC20 Low-Level Call Failed: Token Gotcha | AutoCat",
    "desc": "SafeERC20 low-level call failed happens when the underlying token call reverts or fails, not when it returns false. Verify the token address, check its logic and trace the inner revert.",
    "keywords": "SafeERC20 low-level call failed, openzeppelin safeERC20 revert, safeTransfer low level call, erc20 call failed contract, SafeERC20 return data",
    "lede": "OpenZeppelin's SafeERC20 exists to handle ERC-20 tokens that do not return a boolean, like USDT, and to revert when a token returns false. It uses a low-level call, and if that low-level call itself fails, SafeERC20 reverts with 'SafeERC20: low-level call failed' or a related address error. Unlike a false return, this usually means the token contract reverted or the target has no code.",
    "short": [
      {
        "b": "The token call reverted.",
        "t": "The low-level call to the token failed inside the token contract itself."
      },
      {
        "b": "Target may not be a token.",
        "t": "Calling a non-contract or wrong address fails immediately."
      },
      {
        "b": "Trace the inner revert.",
        "t": "The token's own require or restriction message is the real cause."
      }
    ],
    "blocks": [
      {
        "h": "Finding the underlying failure",
        "p": [
          "Check that the token address has deployed code using getCode; calling an EOA or an address with no bytecode fails with no return data. If code exists, trace or simulate the transaction to see the token's revert message, such as paused, blacklisted, insufficient balance or transfer disabled. Common token gotchas: USDT-style blacklists, tokens with transfer cooldowns, and proxy tokens whose implementation reverts."
        ],
        "table": {
          "head": [
            "Cause",
            "Check"
          ],
          "rows": [
            [
              "Wrong token address or no code",
              "provider.getCode(address) is 0x"
            ],
            [
              "Token paused or blacklisted",
              "Token's own revert in trace"
            ],
            [
              "Insufficient balance or allowance",
              "Token balanceOf and allowance"
            ],
            [
              "Token reverts on transfer to contracts",
              "Reference or token-specific restriction"
            ],
            [
              "Proxy token misconfigured",
              "Proxy implementation and admin"
            ]
          ]
        }
      },
      {
        "h": "SafeERC20 behavior",
        "p": [
          "SafeERC20 checks the return data: if the token returns no data (USDT) it treats the call as successful, if it returns false it reverts with 'SafeERC20: ERC20 operation did not succeed', and if the call fails it reverts with 'SafeERC20: low-level call failed' or 'address is not a contract'. Distinguishing these messages narrows whether the token returned false, reverted or was not a contract."
        ]
      },
      {
        "h": "Fixing it",
        "p": [
          "Verify the token address from an authoritative source such as the protocol docs or explorer. If the token reverts due to restrictions, the sender must resolve them (unpause, remove blacklist, top up). In tests, mock standard ERC-20s but also test with a non-standard token like USDT behavior to make sure your SafeERC20 usage handles both."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does SafeERC20: low-level call failed mean?",
        "a": "The low-level call to the token contract failed, usually because the token reverted or the target address is not a contract."
      },
      {
        "q": "How is it different from ERC20 operation did not succeed?",
        "a": "That message means the token returned false; low-level call failed means the call itself reverted or returned no data from a non-contract."
      },
      {
        "q": "Why does safeTransfer work in tests but fail on mainnet?",
        "a": "The test token may be a simple mock, while the real token has pause, blacklist or compliance restrictions that revert."
      },
      {
        "q": "How do I debug the token's revert?",
        "a": "Trace the transaction or simulate it with eth_call to see the token's own revert message, and verify the token address has code."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-transferhelper-transfer-from-failed.html",
        "t": "TransferHelper TRANSFER_FROM_FAILED",
        "d": "Uniswap's equivalent low-level token call failure."
      },
      {
        "h": "/qa/crypto-evmdev-erc20-transfer-amount-exceeds-balance.html",
        "t": "ERC-20 transfer exceeds balance",
        "d": "A common token-level revert behind SafeERC20 failures."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-call-exception-reason.html",
        "t": "Reading revert reasons",
        "d": "How to decode the token's inner revert message."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-ecdsa-invalid-signature-recover",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "Why does ECDSA.recover revert with 'invalid signature'?",
    "shortQ": "OpenZeppelin ECDSA.recover reverts with 'invalid signature' when the signature bytes are not a valid secp256k1 signature under its rules: wrong length (not 65 bytes), s value in the upper half (EIP-2 requires low-s), invalid v (not 27 or 28), or the recovered address is zero. Canonicalize s, use EIP-2098 compact signatures or check the digest and signing method.",
    "title": "ECDSA Invalid Signature: EIP-2 s Value and v | AutoCat",
    "desc": "OpenZeppelin ECDSA.recover invalid signature comes from wrong length, high s value, bad v or a mismatched digest. Canonicalize signatures and match eth_sign or EIP-712.",
    "keywords": "ECDSA invalid signature, openzeppelin ECDSA recover revert, EIP-2 low s signature, v 27 28 invalid, EIP-2098 compact signature solidity",
    "lede": "OpenZeppelin's ECDSA library recovers the signer from a signature hash. It enforces strict rules to prevent signature malleability: the signature must be 65 bytes (r, s, v) or a 64-byte EIP-2098 compact form, the s value must be in the lower half of the curve order per EIP-2, and v must be 27 or 28 (or 0 or 1 where accepted through the v conversion). Violations revert with 'ECDSA: invalid signature'.",
    "short": [
      {
        "b": "s must be low.",
        "t": "EIP-2 rejects signatures with s in the upper half of the curve order."
      },
      {
        "b": "v must be 27 or 28.",
        "t": "Signatures from some wallets use 0 or 1; convert or normalize before recover."
      },
      {
        "b": "Digest must match.",
        "t": "eth_sign adds a prefix, EIP-712 uses typed data hashing; contract must hash the same way."
      }
    ],
    "blocks": [
      {
        "h": "Common causes of invalid signature",
        "p": [
          "Wallets using ethers or viem sign with low s and v 27 or 28, but raw secp256k1 libraries, hardware or older tools may output high s or v 0 or 1. EIP-2098 compact signatures are 64 bytes and need ECDSA.recover with bytes calldata compact or the tryRecover overloads. Signing a raw hash without the expected prefix when the contract hashes with toEthSignedMessageHash is another frequent mismatch."
        ],
        "table": {
          "head": [
            "Problem",
            "Fix"
          ],
          "rows": [
            [
              "Signature length not 65 or 64",
              "Check how the signature is serialized and passed"
            ],
            [
              "High s value",
              "Normalize with a library that produces low-s signatures (ethers, viem)"
            ],
            [
              "v is 0 or 1",
              "Convert v to 27 or 28 before passing, or use the appropriate overload"
            ],
            [
              "Recovered address is zero",
              "Signature invalid for this hash or key"
            ],
            [
              "Digest mismatch",
              "Match eth_sign vs EIP-712 vs raw hash logic"
            ]
          ]
        },
        "code": {
          "lines": [
            "// Solidity",
            "bytes32 digest = keccak256(abi.encodePacked(\"\\x19Ethereum Signed Message:\\n32\", hash));",
            "address signer = ECDSA.recover(digest, signature);",
            "// for compact 64-byte signatures use ECDSA.recover or tryRecover with compact",
            "// JS side: const sig = await signer.signMessage(arrayify(hash));"
          ]
        }
      },
      {
        "h": "EIP-2 and malleability",
        "p": [
          "For every valid secp256k1 signature there is a second valid signature with high s (s' = n - s and flipped v). Allowing both would let an attacker replay a signed message in a different form and break nonce accounting. EIP-2 requires low s, and OpenZeppelin's ECDSA enforces it. Always sign with modern libraries that produce low-s signatures."
        ]
      },
      {
        "h": "Matching the hashing scheme",
        "p": [
          "The contract must hash the signed message exactly like the client. eth_sign in Ethereum signs keccak256 of the prefixed message; EIP-712 signs a structured typed data hash; raw signing signs the 32-byte digest directly. If your contract manually builds a digest, make sure it matches the client's signMessage or signTypedData. Front-end libraries like ethers and viem handle the standard schemes for you."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does ECDSA.recover revert with invalid signature?",
        "a": "The signature is not valid under OpenZeppelin's strict rules: wrong length, high s value, invalid v or an unrecoverable digest."
      },
      {
        "q": "What does EIP-2 low-s mean?",
        "a": "It requires the signature's s value to be in the lower half of the secp256k1 curve order, preventing signature malleability."
      },
      {
        "q": "How do I fix a signature with v 0 or 1?",
        "a": "Convert v to 27 or 28 before calling recover, or use an ECDSA overload that supports compact or raw values."
      },
      {
        "q": "Why does the recovered address not match my wallet?",
        "a": "The digest being verified differs from what the wallet signed, such as missing the Ethereum signed message prefix or using different EIP-712 domain data."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-accesscontrol-missing-role.html",
        "t": "AccessControl missing role",
        "d": "Role checks after signature-based auth succeeds."
      },
      {
        "h": "/qa/crypto-evmdev-ownable-caller-not-owner.html",
        "t": "Ownable caller is not the owner",
        "d": "A simpler authorization pattern compared with signatures."
      },
      {
        "h": "/qa/crypto-evmdev-merkle-proof-invalid-whitelist.html",
        "t": "Merkle proof invalid on whitelist",
        "d": "Another signature-like verification that fails on wrong hashing or data."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-safecast-value-does-not-fit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "What does SafeCast 'value doesn't fit' mean?",
    "shortQ": "OpenZeppelin's SafeCast reverts when a downcast value does not fit the target type, for example converting a uint256 larger than type(uint128).max to uint128, or a negative int to uint. Check the bounds before casting, use the appropriate bit width, or handle the overflow condition with your own validation.",
    "title": "Solidity SafeCast: Value Doesn't Fit in Type | AutoCat",
    "desc": "SafeCast value doesn't fit means the number is outside the target type's range during a downcast or signed-to-unsigned cast. Validate bounds or choose a wider type.",
    "keywords": "SafeCast value doesn't fit, openzeppelin safecast error, solidity downcast overflow, SafeCast toUint128 revert, solidity safe casting",
    "lede": "Solidity implicitly truncates integer downcasts, so OpenZeppelin's SafeCast functions revert if the value cannot be represented in the smaller type. A uint256 to uint128 cast fails when the value exceeds 2^128 - 1. Signed to unsigned casts fail for negative values. The revert message names the target bits, such as 'SafeCast: value doesn't fit in 128 bits'.",
    "short": [
      {
        "b": "Downcast exceeds target range.",
        "t": "The value is larger than the max or smaller than the min of the target type."
      },
      {
        "b": "Negative to unsigned fails.",
        "t": "Casting a negative int to uint always reverts in SafeCast."
      },
      {
        "b": "Validate or widen the type.",
        "t": "Check bounds explicitly or store the value in a larger type."
      }
    ],
    "blocks": [
      {
        "h": "Where it happens",
        "p": [
          "SafeCast is used to compress storage values, convert between uint256 and uint128 or uint64 for packing, and convert signed results to unsigned after arithmetic. If your math can produce a value outside the target range, the safe cast catches it instead of silently wrapping. That is good for safety but requires your code to handle the case."
        ],
        "table": {
          "head": [
            "Cast",
            "Fails when"
          ],
          "rows": [
            [
              "toUint128(uint256)",
              "value &gt; 2^128 - 1"
            ],
            [
              "toUint64(uint256)",
              "value &gt; 2^64 - 1"
            ],
            [
              "toInt256(uint256)",
              "value &gt; 2^255 - 1"
            ],
            [
              "toUint256(int256)",
              "value &lt; 0"
            ],
            [
              "toInt128(int256)",
              "outside int128 range"
            ]
          ]
        },
        "code": {
          "lines": [
            "// instead of failing on user input, validate first:",
            "require(amount <= type(uint128).max, \"amount too large\");",
            "uint128 packed = SafeCast.toUint128(amount);",
            "// or store amount as uint256 if it can exceed uint128"
          ]
        }
      },
      {
        "h": "Common root causes",
        "p": [
          "Token amounts with 18 decimals can exceed uint128 or uint64 when multiplied by prices or shares. Accumulators or interest indexes grow over time and pass previous bounds. A calculation that subtracts without checking can underflow below zero before casting to unsigned."
        ]
      },
      {
        "h": "Handling it in contracts",
        "p": [
          "For packed storage, decide the maximum realistic value and add input validation that returns a clear error instead of a SafeCast panic. For arithmetic, use checked math and ensure intermediate values fit. If values can genuinely exceed the packed range, widen the storage type or split the value into high and low parts rather than risking a revert on user funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does SafeCast 'value doesn't fit' mean?",
        "a": "A cast attempted to convert a number outside the target type's representable range, and SafeCast reverted instead of truncating."
      },
      {
        "q": "Why does SafeCast.toUint256 revert on a negative int?",
        "a": "Negative numbers cannot be represented as unsigned integers, so SafeCast rejects the cast."
      },
      {
        "q": "Should I use unchecked casts instead?",
        "a": "No. Unchecked downcasts silently truncate and can corrupt balances or accounting; validate bounds or store a wider type."
      },
      {
        "q": "How do I store large token amounts in packed storage?",
        "a": "Use a wider bit width, validate the maximum amount before casting, or store the amount in a separate uint256 field."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ethers-v6-numeric-fault-overflow.html",
        "t": "ethers numeric fault overflow",
        "d": "The off-chain JavaScript overflow equivalent."
      },
      {
        "h": "/qa/crypto-evmdev-math-muldiv-overflow.html",
        "t": "Math.mulDiv overflow",
        "d": "Overflow in full-precision multiplication and division."
      },
      {
        "h": "/qa/crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51.html",
        "t": "Solidity panic codes",
        "d": "Runtime panics from arithmetic and arrays."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-math-muldiv-overflow",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "Why does OpenZeppelin Math.mulDiv revert with overflow?",
    "shortQ": "Math.mulDiv(a, b, denominator) computes the full-precision product before dividing, so intermediate products do not overflow, but the final result must fit in uint256 and the denominator must be non-zero. Overflow means the quotient exceeds 2^256 - 1, usually from scaling too large amounts or dividing by a very small value. Add bounds checks or rescale the calculation.",
    "title": "Math.mulDiv Overflow: Precision and Limits | AutoCat",
    "desc": "OpenZeppelin Math.mulDiv reverts with overflow when the result exceeds uint256 or the denominator is zero. Scale values down, bounds-check, or split the calculation.",
    "keywords": "Math.mulDiv overflow, openzeppelin mulDiv revert, solidity muldiv overflowing, mulDiv denominator zero, full precision math solidity",
    "lede": "OpenZeppelin's Math.mulDiv calculates floor(a times b divided by denominator) without losing precision by using a 512-bit intermediate. That avoids overflow in a times b, but the final quotient must still fit in a uint256 and the denominator must be non-zero. If the result is larger than the maximum uint256 or the denominator is zero, the function reverts with MathOverflowedMulDiv.",
    "short": [
      {
        "b": "Result exceeds uint256.",
        "t": "The quotient is larger than 2^256 - 1 even though the intermediate product is handled in 512 bits."
      },
      {
        "b": "Denominator is zero.",
        "t": "Division by zero reverts."
      },
      {
        "b": "Rescale or bounds-check.",
        "t": "Reduce precision, add scaling, or split the computation to keep results in range."
      }
    ],
    "blocks": [
      {
        "h": "When mulDiv overflows",
        "p": [
          "Pricing formulas like amount times price divided by 1e18 can overflow if both amount and price are huge. Share calculations dividing by totalSupply or totalAssets overflow if the denominator is tiny relative to the numerators. A denominator of zero from an uninitialized state also triggers a revert. In all cases, the intermediate product is fine; the quotient is too big or invalid."
        ],
        "table": {
          "head": [
            "Expression",
            "Risk"
          ],
          "rows": [
            [
              "mulDiv(amount, price, 1e18)",
              "Overflow if amount and price are both close to uint256 max"
            ],
            [
              "mulDiv(shares, totalAssets, totalSupply)",
              "Zero totalSupply on empty vault"
            ],
            [
              "mulDiv(a, b, 1)",
              "Just multiplication; overflows if a*b &gt; uint256 max"
            ],
            [
              "mulDiv with very small denominator",
              "Large quotient overflow"
            ]
          ]
        },
        "code": {
          "lines": [
            "// validate denominator and bound inputs before full precision math:",
            "require(denominator != 0, \"zero denominator\");",
            "uint256 result = Math.mulDiv(a, b, denominator, Math.Rounding.Floor);",
            "// or compute with smaller scaled units where appropriate"
          ]
        }
      },
      {
        "h": "Choosing scaling and rounding",
        "p": [
          "Pick a scaling factor that keeps typical results well below 2^256, for example multiplying by 1e18 only when values fit, or using 1e27 and dividing down. OpenZeppelin also offers mulDiv with rounding directions Floor, Ceil and Expand; use Ceil for amounts owed to the protocol and Floor for user withdrawals to avoid over-crediting."
        ]
      },
      {
        "h": "Alternatives for extreme ranges",
        "p": [
          "If values can exceed uint256, split calculations into steps with rescaling between them, store values in signed int256 with careful bounds, or use a fixed-point library designed for the range. Check that the first step does not overflow before scaling. In vaults, enforce deposit caps so share prices and totals stay within expected ranges."
        ]
      }
    ],
    "faq": [
      {
        "q": "What causes Math.mulDiv to revert?",
        "a": "The final quotient does not fit in uint256 or the denominator is zero; the intermediate 512-bit product itself does not overflow."
      },
      {
        "q": "How do I fix mulDiv overflow?",
        "a": "Validate the denominator, bound or rescale inputs so the result fits in uint256, and use rounding modes appropriate to the calculation."
      },
      {
        "q": "Does mulDiv avoid overflow in a times b?",
        "a": "Yes, it uses 512-bit precision for the product, but the quotient after division must still fit in 256 bits."
      },
      {
        "q": "What rounding should I use for vault shares?",
        "a": "Round down when issuing shares to depositors and up when calculating assets required, so the vault never over-credits."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-safecast-value-does-not-fit.html",
        "t": "SafeCast value doesn't fit",
        "d": "Narrowing casts that fail after arithmetic."
      },
      {
        "h": "/qa/crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51.html",
        "t": "Solidity panic codes",
        "d": "Arithmetic and boundary panics in Solidity."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-numeric-fault-overflow.html",
        "t": "ethers numeric overflow",
        "d": "Off-chain number overflow when mirroring contract math."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-initializable-already-initialized",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "Why does my proxy contract revert with 'already initialized'?",
    "shortQ": "OpenZeppelin Initializable lets an initializer run only once per version. The error means initialize was already called on this contract or proxy, or the implementation was already initialized in its constructor. Use the proxy address, initialize once atomically with deployment, and for upgraded logic use reinitializer(version) instead of initializer.",
    "title": "Initializable: Contract Already Initialized | AutoCat",
    "desc": "Initializable already initialized means the initializer ran before. Check proxy versus implementation, initialize once at deploy, and use reinitializer for upgrade migrations.",
    "keywords": "Initializable contract already initialized, openzeppelin initializer revert, proxy already initialized, reinitializer version, implementation initializer disabled",
    "lede": "Upgradeable contracts cannot use constructors to set state, so OpenZeppelin Initializable provides initializer functions that set up proxy storage once. The library tracks an initialized version per contract. If initializer is called again, or if the implementation contract was initialized directly, the call reverts with 'Initializable: contract is already initialized'.",
    "short": [
      {
        "b": "Only one initializer call.",
        "t": "An initializer function with the initializer modifier can run only once per contract."
      },
      {
        "b": "Implementation is locked.",
        "t": "OpenZeppelin disables initializers on the implementation contract automatically."
      },
      {
        "b": "Use reinitializer for upgrades.",
        "t": "New state from an upgrade uses reinitializer(version) with an increasing version number."
      }
    ],
    "blocks": [
      {
        "h": "Common causes",
        "p": [
          "Calling initialize twice on the proxy, for example from both a script and a test or a deployment tool. Trying to initialize the implementation contract directly. Using a contract that already initialized at some prior version and calling initializer instead of reinitializer for the new version. In a factory, deploying a beacon proxy or clone where the target was already initialized."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Initialize called twice",
              "Check initialized state before deploying, or ignore AlreadyInitialized in script"
            ],
            [
              "Calling implementation directly",
              "Call initialize on the proxy address"
            ],
            [
              "Upgrade adds state",
              "Use reinitializer(2) or next version"
            ],
            [
              "Clone/beacon targeting initialized logic",
              "Use a fresh implementation per initializable instance"
            ],
            [
              "Constructor _disableInitializers missing",
              "Keep it in implementation to block direct initialization"
            ]
          ]
        },
        "code": {
          "lines": [
            "contract Vault is Initializable, OwnableUpgradeable {",
            "  /// @custom:oz-upgrades-unsafe-allow constructor",
            "  constructor() { _disableInitializers(); }",
            "  function initialize(address owner) external initializer { __Ownable_init(owner); }",
            "  function migrateV2() external reinitializer(2) { /* new state */ }",
            "}"
          ]
        }
      },
      {
        "h": "How initialized state is tracked",
        "p": [
          "Initializable stores an _initialized version in a storage slot. initializer checks it is 0 and sets it to 1; reinitializer(n) requires n greater than the stored version. That is why an upgrade that adds new state must use reinitializer at a higher version rather than initializer, and why the same initializer cannot be run once state is set."
        ]
      },
      {
        "h": "Safe deployment flow",
        "p": [
          "Deploy the implementation with initializers disabled, deploy the proxy, then call initialize through the proxy in the same transaction when possible using the upgrades plugin or a factory. Verify on an explorer that the initialized state is set on the proxy storage and not just the implementation. For tests, reset between cases by deploying fresh proxies."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'Initializable: contract is already initialized' mean?",
        "a": "An initializer function was called on a contract or proxy where initialization has already run for that version."
      },
      {
        "q": "Should I call initialize on the implementation or the proxy?",
        "a": "Always through the proxy address; the implementation's initializers are disabled to prevent direct state changes."
      },
      {
        "q": "How do I initialize new state in an upgrade?",
        "a": "Add a function with reinitializer(next version) and call it once after upgrading the proxy."
      },
      {
        "q": "Why is the implementation already initialized in my deployment?",
        "a": "The constructor likely calls _disableInitializers as recommended, which marks the implementation's initializer version as used."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uups-unauthorized-call-context.html",
        "t": "UUPSUnauthorizedCallContext",
        "d": "Calling upgrade functions in the wrong context."
      },
      {
        "h": "/qa/crypto-evmdev-transparent-proxy-admin-fallback.html",
        "t": "Transparent proxy admin fallback",
        "d": "How admin and user calls are routed through a proxy."
      },
      {
        "h": "/qa/crypto-evmdev-ownable-caller-not-owner.html",
        "t": "Ownable caller is not the owner",
        "d": "Initializer owner setup mistakes that leave the wrong owner."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uups-unauthorized-call-context",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "What does UUPSUnauthorizedCallContext mean?",
    "shortQ": "ERC-1822 UUPS defines this error for calling upgrade functions in an invalid context: typically calling upgradeToAndCall on the implementation contract directly instead of through the proxy, or the proxy's stored implementation is not the expected one. Call upgrades on the proxy address and ensure only the authorized owner can trigger them via _authorizeUpgrade.",
    "title": "UUPSUpgradeable: Unauthorized Call Context | AutoCat",
    "desc": "UUPSUnauthorizedCallContext means a UUPS upgrade function was called outside the proxy delegatecall context, usually directly on the implementation. Call upgradeToAndCall through the proxy.",
    "keywords": "UUPSUnauthorizedCallContext, ERC1822 unauthorized call context, UUPS upgrade directly on implementation, uups upgrade revert, proxiableUUID",
    "lede": "UUPS proxies place upgrade logic inside the implementation contract, executed through delegatecall from the proxy. ERC-1822 protects this by requiring that upgrade calls happen in the context of a proxy and that the implementation slot matches. Calling upgradeToAndCall on the implementation contract directly, or in another invalid delegatecall context, reverts with UUPSUnauthorizedCallContext.",
    "short": [
      {
        "b": "Wrong call context.",
        "t": "Upgrade functions were not called through a UUPS proxy delegatecall."
      },
      {
        "b": "Call the proxy, not the implementation.",
        "t": "Users and admins interact with upgradeToAndCall on the proxy address."
      },
      {
        "b": "Authorize upgrades in code.",
        "t": "_authorizeUpgrade must restrict who can upgrade, usually onlyOwner or a role."
      }
    ],
    "blocks": [
      {
        "h": "Why it happens",
        "p": [
          "A script or admin sends upgradeToAndCall to the implementation address directly. A contract calls upgrade functions from a non-proxy context. Or the proxy's implementation slot does not match the contract executing, for example after a broken upgrade or a mismatched beacon. UUPS checks both the proxy context and the implementation address via ERC-1967 slots before allowing an upgrade."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Called upgrade on implementation",
              "Send the upgrade transaction to the proxy address"
            ],
            [
              "Admin uses wrong ABI or address",
              "Verify proxy and implementation addresses in deployment artifacts"
            ],
            [
              "Delegatecall from non-proxy contract",
              "Use only the proxy admin path"
            ],
            [
              "Upgrade function not authorized for caller",
              "Check _authorizeUpgrade and owner/role"
            ]
          ]
        },
        "code": {
          "lines": [
            "// upgrade through the proxy, signed by the authorized owner:",
            "await upgrades.upgradeProxy(proxyAddress, VaultV2);",
            "// or direct: call upgradeToAndCall(newImpl, data) on proxyAddress"
          ]
        }
      },
      {
        "h": "Implementing UUPS correctly",
        "p": [
          "Contracts inheriting UUPSUpgradeable must implement _authorizeUpgrade(address newImplementation) and restrict it. They should also disable initializers in the constructor and include the proxiableUUID check. Forgetting _authorizeUpgrade or leaving it open lets anyone upgrade and take over the proxy, so auditors flag it immediately."
        ]
      },
      {
        "h": "Testing upgrades",
        "p": [
          "Use OpenZeppelin Upgrades plugins in Hardhat or Foundry to validate storage layout compatibility before upgrading. In tests, assert that non-owners cannot call _authorizeUpgrade and that calling upgrade on the implementation reverts with UUPSUnauthorizedCallContext. Keep an upgrade history with implementation addresses and versions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does UUPSUnauthorizedCallContext mean?",
        "a": "An ERC-1822 UUPS upgrade function was called outside a valid proxy delegatecall context, such as calling the implementation directly."
      },
      {
        "q": "How do I fix it?",
        "a": "Call upgradeToAndCall through the proxy address with the authorized admin account and ensure _authorizeUpgrade permits that caller."
      },
      {
        "q": "Can users call upgradeToAndCall on the proxy?",
        "a": "They can send the transaction, but _authorizeUpgrade must reject unauthorized callers or anyone could replace the implementation."
      },
      {
        "q": "What is the difference between UUPS and transparent proxies?",
        "a": "UUPS puts upgrade logic in the implementation and requires proxy context checks, while transparent proxies keep upgrade logic in the proxy and restrict admin calls to admin functions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-initializable-already-initialized.html",
        "t": "Initializable already initialized",
        "d": "Initialization rules for upgradeable contracts."
      },
      {
        "h": "/qa/crypto-evmdev-transparent-proxy-admin-fallback.html",
        "t": "Transparent proxy admin fallback",
        "d": "The other proxy pattern and its admin restrictions."
      },
      {
        "h": "/qa/crypto-evmdev-ownable-caller-not-owner.html",
        "t": "Ownable caller is not the owner",
        "d": "Why only the owner can authorize upgrades."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-transparent-proxy-admin-fallback",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "Why does TransparentUpgradeableProxy say the admin cannot fall back?",
    "shortQ": "In a transparent proxy, the admin address can only call proxy admin functions such as upgradeTo or changeAdmin. If the admin sends a call meant for the implementation, the proxy reverts with 'TransparentUpgradeableProxy: admin cannot fallback to proxy target'. Use a separate non-admin account for user interactions, or switch to UUPS or a ProxyAdmin-owned design.",
    "title": "Transparent Proxy Admin Cannot Call Implementation | AutoCat",
    "desc": "TransparentUpgradeableProxy reverts when the admin calls implementation functions. Use a different account for user calls, a ProxyAdmin contract, or switch to UUPS.",
    "keywords": "TransparentUpgradeableProxy admin cannot fallback, transparent proxy admin call revert, openzeppelin proxy admin, ProxyAdmin contract, transparent vs uups proxy",
    "lede": "OpenZeppelin's TransparentUpgradeableProxy routes calls by sender: if the caller is the proxy admin, it only exposes the admin interface; everyone else is delegated to the implementation. That design prevents admin from accidentally calling implementation functions and confusing admin and user namespaces. When the admin address tries to call an implementation function, it is rejected with 'admin cannot fallback to proxy target'.",
    "short": [
      {
        "b": "Admin has a separate interface.",
        "t": "Admin calls only reach upgrade and admin functions, never the implementation."
      },
      {
        "b": "Use another account for users.",
        "t": "Interact with implementation functions from a non-admin wallet."
      },
      {
        "b": "ProxyAdmin contract avoids it.",
        "t": "Deploying with a ProxyAdmin contract means the deployer EOA is not the admin and can still use the app."
      }
    ],
    "blocks": [
      {
        "h": "Diagnosing the revert",
        "p": [
          "Read the proxy's admin() function and compare with the account sending the transaction. If they match and the transaction is meant to call an app function, that is the cause. Deployment tools often set the deployer as admin by default; using an OpenZeppelin ProxyAdmin contract as the admin separates the operator from the owner wallet."
        ],
        "code": {
          "lines": [
            "// read admin slot via the proxy's admin view (or EIP-1967 admin slot)",
            "const admin = await proxy.admin();",
            "console.log(\"admin\", admin, \"sender\", await signer.getAddress());",
            "// call app functions from a non-admin signer, or transfer admin to a ProxyAdmin contract"
          ]
        }
      },
      {
        "h": "Transparent versus UUPS design",
        "p": [
          "Transparent proxies keep upgrade logic in the proxy and restrict the admin; UUPS puts upgrade logic in the implementation and does not reserve an admin namespace, so the admin can also use the app. Many new projects choose UUPS for simplicity, while transparent proxies with ProxyAdmin remain common in older deployments."
        ],
        "table": {
          "head": [
            "Pattern",
            "Admin user calls",
            "Upgrade logic location"
          ],
          "rows": [
            [
              "Transparent proxy",
              "Blocked; must use another account",
              "Proxy"
            ],
            [
              "Transparent proxy with ProxyAdmin",
              "EOA is not admin, so calls work",
              "Proxy via ProxyAdmin"
            ],
            [
              "UUPS proxy",
              "Allowed if authorized",
              "Implementation"
            ]
          ]
        }
      },
      {
        "h": "Operational advice",
        "p": [
          "Transfer proxy admin rights to a ProxyAdmin contract owned by a multisig for production. Avoid using the same wallet for deployment scripts and user testing; label admin and user accounts clearly. When writing upgrade scripts, remember that admin calls go directly to upgradeToAndCall on the proxy, not through the implementation ABI."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the transparent proxy say admin cannot fallback?",
        "a": "The caller is the proxy admin, and transparent proxies do not allow the admin to call implementation functions."
      },
      {
        "q": "How do I fix it?",
        "a": "Call the app from a non-admin account, transfer admin to a ProxyAdmin contract, or switch to a UUPS design."
      },
      {
        "q": "What is ProxyAdmin?",
        "a": "An OpenZeppelin contract that holds proxy admin rights so the deployer EOA is not the admin and can interact with the app normally."
      },
      {
        "q": "Can the admin still upgrade the contract?",
        "a": "Yes. The admin calls upgradeTo or upgradeToAndCall on the proxy, which are admin functions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uups-unauthorized-call-context.html",
        "t": "UUPSUnauthorizedCallContext",
        "d": "Upgrade context errors in UUPS proxies instead of transparent proxies."
      },
      {
        "h": "/qa/crypto-evmdev-etherscan-already-verified-constructor-args.html",
        "t": "Verifying proxy contracts",
        "d": "Proxy verification and implementation addresses on Etherscan."
      },
      {
        "h": "/qa/crypto-evmdev-initializable-already-initialized.html",
        "t": "Initializable already initialized",
        "d": "Initializing the implementation behind the proxy."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-merkle-proof-invalid-whitelist",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "Why does my Merkle proof fail with 'invalid proof'?",
    "shortQ": "The leaf hash or the proof path does not reconstruct the Merkle root stored in the contract. Most often the leaf encoding differs (abi.encode vs abi.encodePacked, different field order), the leaf is not in the list used to build the root, or the tree library sorts pairs differently from the contract's verifier. Match the exact leaf hash and use a standard proof library on both sides.",
    "title": "Merkle Proof Invalid: Leaf Encoding and Order | AutoCat",
    "desc": "A failing Merkle whitelist proof usually comes from mismatched leaf encoding, double hashing, proof order or the wrong root. Match the contract's leaf hash and OpenZeppelin MerkleProof.",
    "keywords": "Merkle proof invalid whitelist, openzeppelin MerkleProof verify, merkle leaf encoding mismatch, merkle tree solidity, whitelist merkle proof failed",
    "lede": "A Merkle whitelist stores a single root on chain. To claim, a user supplies their data and a proof of sibling hashes. The contract recomputes the leaf hash from the supplied data and hashes it with the proof up to the root. If the computed root differs from storage, the proof is invalid. Any mismatch in leaf encoding, hashing, sorting or which list was used to build the root produces that failure.",
    "short": [
      {
        "b": "Leaf hashing mismatch.",
        "t": "The contract and the tree builder must use the same leaf format and hash function."
      },
      {
        "b": "Proof or root mismatch.",
        "t": "The proof belongs to a different tree or the stored root is from an older snapshot."
      },
      {
        "b": "Use the same library both sides.",
        "t": "OpenZeppelin MerkleProof verifies sorted-pair trees; use a matching JS builder."
      }
    ],
    "blocks": [
      {
        "h": "Matching the leaf format",
        "p": [
          "Decide a leaf convention: for example keccak256(abi.encodePacked(account)) or double-hashed keccak256(abi.encode(account, amount)) and use exactly that in the contract and the off-chain builder. OpenZeppelin's StandardMerkleTree in JavaScript uses a specific double-hashing leaf format that matches MerkleProof.verify, so using that library on both sides avoids most mismatches."
        ],
        "code": {
          "lines": [
            "// JS: build tree with @openzeppelin/merkle-tree",
            "const tree = StandardMerkleTree.of(entries.map(e => [e.account, e.amount]), [\"address\", \"uint256\"]);",
            "const proof = tree.getProof(entries.findIndex(e => e.account === user));",
            "// Solidity: verify with the same leaf values",
            "bytes32 leaf = keccak256(bytes.concat(keccak256(abi.encode(account, amount))));",
            "require(MerkleProof.verify(proof, root, leaf), \"invalid proof\");"
          ]
        }
      },
      {
        "h": "Other common issues",
        "p": [
          "The proof array order matters for non-sorted trees; for sorted-pair verification the order is handled by OpenZeppelin's library on both sides, so mixing custom builders with sorted verification breaks. Claiming with an account or amount that differs even slightly from the leaf entry fails. The root stored on chain may be from a previous whitelist update if you changed the list without updating the root."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Different leaf encoding",
              "Use identical encoding in builder and contract"
            ],
            [
              "Missing double hash",
              "Match the library's leaf hashing (StandardMerkleTree double-hashes)"
            ],
            [
              "Proof from another tree",
              "Regenerate proof from the tree matching the on-chain root"
            ],
            [
              "Root not updated",
              "Update root after changing allowlist"
            ],
            [
              "Wrong fields in leaf",
              "Use the same fields and order as the tree entries"
            ]
          ]
        }
      },
      {
        "h": "Debugging",
        "p": [
          "Recompute the root off chain from the leaf and proof and compare with the contract's root. If they differ, log the leaf hex and compare it to a leaf computed in a Foundry test. Write a test that builds a small tree in JS and verifies a proof in Solidity to lock the encoding between your front end and contract."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Merkle proof invalid?",
        "a": "The leaf hash, proof or root do not match: usually leaf encoding differs, the proof is from another list, or the stored root is outdated."
      },
      {
        "q": "What leaf format does OpenZeppelin MerkleProof expect?",
        "a": "It verifies against whatever leaf you pass; StandardMerkleTree uses a double-hashed leaf of ABI-encoded leaf values. Use the same library on both sides."
      },
      {
        "q": "Does proof order matter?",
        "a": "For sorted-pair verification OpenZeppelin's library sorts internally; for unsorted trees order matters and must match the builder."
      },
      {
        "q": "How do I test a whitelist Merkle proof?",
        "a": "Build a small tree in JS with StandardMerkleTree, generate a proof, and verify it in a Foundry test against the same root and leaf encoding."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ecdsa-invalid-signature-recover.html",
        "t": "ECDSA invalid signature",
        "d": "Another whitelist mechanism that fails on hashing mismatches."
      },
      {
        "h": "/qa/crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51.html",
        "t": "Solidity panic codes",
        "d": "Reverts from array bounds in proof loops."
      },
      {
        "h": "/qa/crypto-evmdev-foundry-evm-error-revert-decode.html",
        "t": "Foundry EvmError traces",
        "d": "Debugging failed proof verifications in tests."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "What do Solidity Panic codes 0x21, 0x22, 0x31, 0x41 and 0x51 mean?",
    "shortQ": "Solidity panics are runtime errors with a code: 0x21 enum conversion out of range, 0x22 incorrectly encoded storage byte array, 0x31 pop on an empty array, 0x41 memory allocation too large, 0x51 zero-initialized variable of internal function type. The common arithmetic kinds are 0x11 overflow and 0x12 divide by zero. Each points to a specific compiler check.",
    "title": "Solidity Panic 0x21, 0x22, 0x31, 0x41, 0x51 | AutoCat",
    "desc": "Solidity Panic codes: 0x21 enum conversion, 0x22 storage byte array encoding, 0x31 empty array pop, 0x41 memory allocation, 0x51 uninitialized internal function. Decode them in traces.",
    "keywords": "Solidity panic codes, panic 0x21, panic 0x22, panic 0x31, panic 0x41, panic 0x51, solidity Panic(uint256)",
    "lede": "Since Solidity 0.8, runtime failures revert with Panic(uint256) carrying an error code instead of silent wrapping. Arithmetic overflows and division by zero are the most common, but the compiler emits other panic codes for enum conversions, storage encoding, empty array operations, memory allocation and internal function pointers. Reading the code narrows the bug quickly.",
    "short": [
      {
        "b": "0x21: bad enum conversion.",
        "t": "Conversion of an integer to an enum outside its defined members."
      },
      {
        "b": "0x22: corrupt storage byte array.",
        "t": "A storage bytes or string length or data is incorrectly encoded."
      },
      {
        "b": "0x31, 0x41, 0x51.",
        "t": "0x31 pop on empty array, 0x41 memory allocation too large, 0x51 zero-initialized internal function variable."
      }
    ],
    "blocks": [
      {
        "h": "Full panic code table",
        "p": [
          "The selector for Panic is 0x4e487b71 followed by the 32-byte code. The code values map to compiler checks documented by Solidity. In ethers, error.data starts with the selector and ethers may decode it; in Foundry traces you see Panic(0x11) and similar."
        ],
        "table": {
          "head": [
            "Code",
            "Meaning",
            "Typical cause"
          ],
          "rows": [
            [
              "0x01",
              "assert failure",
              "assert(condition) failed"
            ],
            [
              "0x11",
              "arithmetic overflow or underflow",
              "Value outside type range in checked math"
            ],
            [
              "0x12",
              "division or modulo by zero",
              "Denominator zero"
            ],
            [
              "0x21",
              "enum conversion out of range",
              "Casting a number to an enum with fewer members"
            ],
            [
              "0x22",
              "storage byte array incorrectly encoded",
              "Corrupt storage or assembly writing bytes length"
            ],
            [
              "0x31",
              "pop on empty array",
              "Calling pop on an empty array"
            ],
            [
              "0x32",
              "array out-of-bounds access",
              "Index &gt;= length"
            ],
            [
              "0x41",
              "memory allocation too large",
              "Huge memory array or overflow in size math"
            ],
            [
              "0x51",
              "zero-initialized internal function variable",
              "Calling an internal function pointer that was never set"
            ]
          ]
        },
        "code": {
          "lines": [
            "// decode revert data manually:",
            "// selector 0x4e487b71 = Panic(uint256)",
            "// next 32 bytes = code, e.g. 0x000...0011 -> 0x11 overflow",
            "// ethers: error.revert? or parseError on interface with Panic"
          ]
        }
      },
      {
        "h": "Fixing common ones",
        "p": [
          "For 0x21, validate the enum ordinal before converting from user input or external calldata. For 0x22, check assembly blocks that manipulate storage bytes or string lengths and avoid writing arbitrary length slots. For 0x31 and 0x32, check array length before pop or indexing. For 0x41, bound array sizes derived from user input. For 0x51, initialize the function pointer variable before calling it."
        ]
      },
      {
        "h": "Defensive code patterns",
        "p": [
          "Use custom errors and explicit checks for user-facing validation so failures are readable instead of generic panics. Where overflow is intentional, wrap only narrow blocks with unchecked after proving bounds. Test edge cases such as empty arrays, zero denominators and out-of-range enums in Foundry."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Solidity panic 0x21?",
        "a": "An enum conversion out of range: an integer outside the enum's member count was converted to the enum."
      },
      {
        "q": "What causes panic 0x22?",
        "a": "A storage bytes or string value with an incorrectly encoded length or data, often from assembly or corrupt storage writes."
      },
      {
        "q": "What are panic 0x31 and 0x41?",
        "a": "0x31 is calling pop on an empty array; 0x41 is a memory allocation that is too large."
      },
      {
        "q": "What is panic 0x51?",
        "a": "A zero-initialized variable of internal function type was called as a function pointer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-safecast-value-does-not-fit.html",
        "t": "SafeCast value does not fit",
        "d": "Explicit range checks that revert before an arithmetic panic."
      },
      {
        "h": "/qa/crypto-evmdev-math-muldiv-overflow.html",
        "t": "Math.mulDiv overflow",
        "d": "A library-level overflow revert distinct from Panic 0x11."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-call-exception-reason.html",
        "t": "Decoding revert data",
        "d": "How to parse Panic(uint256) data in ethers."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-contract-code-size-24576-limit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "Why does deployment fail with contract code size over 24576 bytes?",
    "shortQ": "EIP-170 caps deployed contract bytecode at 24,576 bytes on Ethereum mainnet. If your compiled runtime bytecode is larger, deployment fails with a max code size error. Shrink it by moving code to linked libraries, splitting into modules behind a proxy, lowering optimizer runs, using custom errors, removing unused code or setting viaIR. Testnets or L2s may have different limits.",
    "title": "Contract Code Size Limit 24 KB (EIP-170) | AutoCat",
    "desc": "EIP-170 limits deployed contract code to 24,576 bytes. Reduce size with libraries, modular proxies, optimizer settings, custom errors and viaIR, and check chain-specific limits.",
    "keywords": "contract code size 24576 limit, EIP-170 max code size, solidity contract too large, deploy code size exceeded, reduce contract size solidity",
    "lede": "Ethereum's EIP-170 limits the runtime bytecode of a deployed contract to 24,576 bytes, about 24 KB. The init bytecode used during deployment has a separate limit (EIP-3860, 49,152 bytes). When your compiled contract runtime exceeds 24 KB, the deployment transaction fails. Large DeFi protocols manage this by splitting logic across libraries and proxy modules.",
    "short": [
      {
        "b": "Runtime limit is 24,576 bytes.",
        "t": "Deployed bytecode above EIP-170 limit cannot be deployed on Ethereum and many chains."
      },
      {
        "b": "Init code has its own limit.",
        "t": "EIP-3860 caps initcode at 49,152 bytes; constructor logic can push over it."
      },
      {
        "b": "Split and optimize.",
        "t": "Use external libraries, proxy modules, custom errors, fewer strings and optimizer settings."
      }
    ],
    "blocks": [
      {
        "h": "How to measure and reduce",
        "p": [
          "Check the build output bytes or use forge build --sizes to see deployed and init size. Common reducers: replace require strings with custom errors (saves a lot), move pure logic to external libraries linked at deploy time, split the contract into facets or implementation contracts behind a proxy, raise the optimizer runs when size matters (lower runs optimizes for size), enable viaIR which can produce smaller code, and delete unused functions and events."
        ],
        "code": {
          "lines": [
            "# Foundry",
            "forge build --sizes",
            "# Hardhat / solc: check compiler output deployedBytecode length",
            "# optimizer runs lower (e.g. runs: 200 -> 1) trades gas for size; viaIR: true",
            "// custom errors instead of require strings:",
            "error Unauthorized(); if (msg.sender != owner) revert Unauthorized();"
          ]
        }
      },
      {
        "h": "Architecture patterns for large protocols",
        "p": [
          "Diamond pattern (EIP-2535) splits a contract into facets sharing storage. Modular proxy implementations with delegatecall each handle a subset of functions. External libraries with public or external functions get deployed separately and linked. Choose based on upgradeability needs and audit complexity; libraries with public functions add a link step to deployment."
        ],
        "table": {
          "head": [
            "Technique",
            "Effect"
          ],
          "rows": [
            [
              "Custom errors instead of strings",
              "Large bytecode reduction"
            ],
            [
              "External linked libraries",
              "Moves logic to separate deployed contracts"
            ],
            [
              "Lower optimizer runs / viaIR",
              "Some size reduction, may cost runtime gas"
            ],
            [
              "Proxy modules or diamond facets",
              "Distributes function code across contracts"
            ],
            [
              "Remove unused code and events",
              "Direct size reduction"
            ]
          ]
        }
      },
      {
        "h": "Chain differences",
        "p": [
          "Some L2s and testnets allow larger contracts through EVM equivalence flags or different limits, and some chains have raised limits. Optimism, Arbitrum and other rollups may have their own constraints, so check the target chain's rules. A contract that deploys on a local Hardhat network with allowUnlimitedContractSize will still fail on mainnet, so test with real limits enabled."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the max contract size on Ethereum?",
        "a": "24,576 bytes of deployed runtime bytecode under EIP-170; init code is capped separately at 49,152 bytes by EIP-3860."
      },
      {
        "q": "How do I reduce my Solidity contract size?",
        "a": "Use custom errors, move logic to external libraries, split modules with proxies, adjust optimizer runs, enable viaIR and remove unused code."
      },
      {
        "q": "Why does the contract deploy locally but fail on mainnet?",
        "a": "Local networks often have allowUnlimitedContractSize enabled; mainnet enforces the EIP-170 limit."
      },
      {
        "q": "Does a proxy help with code size?",
        "a": "Yes. Splitting logic across implementation contracts or facets keeps each deployed contract under the limit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-stack-too-deep-via-ir-fix.html",
        "t": "Stack too deep and viaIR",
        "d": "Compiler settings that also affect contract size."
      },
      {
        "h": "/qa/crypto-evmdev-transparent-proxy-admin-fallback.html",
        "t": "Transparent proxy admin",
        "d": "One way to split logic behind a proxy."
      },
      {
        "h": "/qa/crypto-evmdev-etherscan-already-verified-constructor-args.html",
        "t": "Verifying the deployed contract",
        "d": "Match constructor args and settings when verifying a large contract."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-stack-too-deep-via-ir-fix",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "How do I fix 'Stack too deep' in Solidity?",
    "shortQ": "Solidity's EVM stack is limited to 16 slots, and expressions or functions with too many local variables and parameters hit 'Stack too deep'. Enable the viaIR pipeline in compiler settings, group variables into structs, use block scoping, reduce function parameters or split functions. viaIR often fixes it, while structs and smaller functions keep the code readable.",
    "title": "Solidity Stack Too Deep: viaIR and Structs | AutoCat",
    "desc": "Stack too deep hits Solidity with too many local variables or params on the 16-slot stack. Enable viaIR, use structs to group variables, scope blocks or split functions.",
    "keywords": "solidity stack too deep, fix stack too deep viaIR, solidity too many local variables, stack too deep struct, solidity compiler stack limit",
    "lede": "The EVM is a stack machine with a maximum depth of 1,024 slots, but Solidity only allows direct access to the top 16 slots. When a function needs more live variables than that, the compiler cannot keep them within reach and fails with 'Stack too deep'. It is a compile-time limit, not a runtime out-of-gas issue, and it becomes common in functions with many struct fields, constructor parameters or large return tuples.",
    "short": [
      {
        "b": "Too many live variables.",
        "t": "Solidity can only access the top 16 stack slots, so many locals or parameters trigger the error."
      },
      {
        "b": "Enable viaIR.",
        "t": "viaIR: true in compiler settings changes code generation and resolves most cases."
      },
      {
        "b": "Use structs and blocks.",
        "t": "Group variables in structs, scope temporaries in blocks or split functions."
      }
    ],
    "blocks": [
      {
        "h": "Compiler setting fix: viaIR",
        "p": [
          "Set viaIR: true in Hardhat, Foundry or standard JSON compiler settings. The IR pipeline produces different bytecode and handles many more variables. It can increase compile time and sometimes change bytecode size, so run your tests and check size limits after enabling it. It also enables features like custom codegen and is required for some libraries."
        ],
        "code": {
          "lines": [
            "// hardhat.config.ts",
            "solidity: { version: \"0.8.24\", settings: { viaIR: true, optimizer: { enabled: true, runs: 200 } } }",
            "// foundry.toml",
            "[profile.default] via_ir = true"
          ]
        }
      },
      {
        "h": "Code-level fixes",
        "p": [
          "Group related variables into a struct and pass the struct instead of many arguments. Use block scoping so temporary variables go out of scope. Reduce return values by returning a struct or writing into storage. For constructors and initializers with many parameters, consider an init struct pattern that is common in OpenZeppelin upgradeable contracts."
        ],
        "table": {
          "head": [
            "Technique",
            "When to use"
          ],
          "rows": [
            [
              "viaIR compiler option",
              "Quick global fix; test size and compile time"
            ],
            [
              "Group params/locals in a struct",
              "Readable fix for long argument lists"
            ],
            [
              "Block scoping { }",
              "Temporary variables only needed in a subsection"
            ],
            [
              "Split into internal functions",
              "Large function with many phases"
            ],
            [
              "Return struct instead of tuple",
              "Functions returning many values"
            ]
          ]
        }
      },
      {
        "h": "Trade-offs",
        "p": [
          "viaIR can increase compile times significantly on large projects and may affect gas slightly. Adding it just for one function is fine, but check all contract sizes because bytecode may grow past 24 KB. Struct-based refactoring is better for maintainability but needs ABI updates if it changes external interfaces."
        ]
      }
    ],
    "faq": [
      {
        "q": "What causes Stack too deep in Solidity?",
        "a": "Too many local variables, parameters or expression temporaries that must be live on the EVM stack beyond the 16 accessible slots."
      },
      {
        "q": "Does viaIR fix stack too deep?",
        "a": "Yes in most cases. Enabling viaIR uses the IR code generator and resolves typical stack-too-deep errors."
      },
      {
        "q": "What else fixes it besides viaIR?",
        "a": "Grouping variables into structs, reducing parameters, using block scopes, splitting functions and returning structs instead of large tuples."
      },
      {
        "q": "Does viaIR change gas cost?",
        "a": "It can change gas usage and bytecode size; review foundry gas reports and contract sizes after enabling it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-contract-code-size-24576-limit.html",
        "t": "Contract code size limit",
        "d": "Another compiler constraint that viaIR can affect."
      },
      {
        "h": "/qa/crypto-evmdev-initializable-already-initialized.html",
        "t": "Initializable and init structs",
        "d": "A common reason constructors or initializers have many parameters."
      },
      {
        "h": "/qa/crypto-evmdev-data-location-must-be-memory-calldata.html",
        "t": "Data location errors",
        "d": "Another common Solidity compile-time error with reference types."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-data-location-must-be-memory-calldata",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · Solidity",
    "question": "Why does Solidity say data location must be memory or calldata?",
    "shortQ": "Reference types such as string, bytes, arrays and structs need an explicit data location. External function parameters must use calldata or memory; local variables of reference type default to storage pointers and must be marked memory or storage; public and external function parameters cannot be storage except in some internal cases. Add calldata for external inputs, memory for temporaries, storage for state references.",
    "title": "Solidity Data Location Errors: memory vs calldata | AutoCat",
    "desc": "Solidity data location must be memory or calldata errors come from reference type parameters or locals without a location. Use calldata for external inputs, memory for copies and storage for state.",
    "keywords": "solidity data location must be memory or calldata, data location error solidity, calldata vs memory solidity, storage pointer local variable, solidity function parameter data location",
    "lede": "Solidity stores reference type values in one of three data locations: storage on chain, memory temporary and calldata read-only call data. The compiler requires you to state which one is meant for parameters and local variables. Getting it wrong produces errors like 'Data location must be memory or calldata for parameter in function, but none was given', especially when upgrading old code from Solidity 0.4 or writing structs without a location.",
    "short": [
      {
        "b": "Specify a data location.",
        "t": "string, bytes, arrays and structs need calldata, memory or storage explicitly."
      },
      {
        "b": "External inputs: calldata or memory.",
        "t": "External and public function parameters cannot be storage; use calldata for read-only inputs."
      },
      {
        "b": "Locals default to storage.",
        "t": "A local struct or array without a location is a storage pointer; mark memory to copy."
      }
    ],
    "blocks": [
      {
        "h": "Choosing the right location",
        "p": [
          "Use calldata for external function arguments that you do not modify; it is cheap and read-only. Use memory for parameters you modify or return values you build, and for local copies. Use storage for references to state variables inside internal functions or local pointers you intend to write back. Returning memory structs is normal; returning storage references is only possible for internal functions."
        ],
        "table": {
          "head": [
            "Location",
            "Use case",
            "Properties"
          ],
          "rows": [
            [
              "calldata",
              "External function inputs",
              "Read-only, cheapest for inputs"
            ],
            [
              "memory",
              "Temporaries, modified inputs, return values",
              "Copied, mutable"
            ],
            [
              "storage",
              "State variables and references in internal functions",
              "Persistent, costly writes"
            ],
            [
              "none on local reference",
              "Defaults to storage pointer",
              "Often the cause of the compile error"
            ]
          ]
        },
        "code": {
          "lines": [
            "// wrong: missing location",
            "// function transfer(address[] recipients) external { }",
            "// right:",
            "function transfer(address[] calldata recipients) external { }",
            "function build(string memory name) public pure returns (bytes memory) {",
            "  return abi.encodePacked(name);",
            "}"
          ]
        }
      },
      {
        "h": "Common error variants",
        "p": [
          "Public and external function parameters with storage are rejected because external calls pass data in calldata. Internal and private functions may accept storage parameters to pass state references. Assigning a storage struct to a memory variable copies it, and changes to the copy do not affect state; forgetting this causes logic bugs even when it compiles."
        ]
      },
      {
        "h": "Performance and correctness",
        "p": [
          "Prefer calldata for external inputs in Solidity 0.8 to reduce gas from memory copying. For large arrays passed to internal functions, pass storage references when you only read them to avoid copies. Remember copies between locations cost gas proportional to size, and storage writes are the most expensive operations."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'data location must be memory or calldata' mean?",
        "a": "A reference type parameter or variable was declared without a data location where Solidity requires an explicit one."
      },
      {
        "q": "Should external function parameters be calldata or memory?",
        "a": "Prefer calldata for read-only external inputs; use memory if you need to modify the data inside the function."
      },
      {
        "q": "Why does my local array default to storage?",
        "a": "Local reference type variables default to storage pointers; declare memory to create an independent copy."
      },
      {
        "q": "Can a public function take a storage parameter?",
        "a": "No. Public and external functions cannot accept storage parameters; use calldata or memory."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-stack-too-deep-via-ir-fix.html",
        "t": "Stack too deep fixes",
        "d": "Grouping parameters in structs that then need data locations."
      },
      {
        "h": "/qa/crypto-evmdev-math-muldiv-overflow.html",
        "t": "Math.mulDiv overflow",
        "d": "Arithmetic checks in Solidity libraries."
      },
      {
        "h": "/qa/crypto-evmdev-panic-codes-0x21-0x22-0x31-0x41-0x51.html",
        "t": "Solidity panic codes",
        "d": "Runtime failures from storage and memory misuse."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc4337-aa10-sender-already-constructed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ERC-4337",
    "question": "What does ERC-4337 error AA10 sender already constructed mean?",
    "shortQ": "AA10 means the UserOperation supplied initCode for a sender contract that already has code deployed. The EntryPoint only calls the factory when the sender account does not exist. For an already deployed smart account, send the UserOperation with an empty initCode (or omit factory and factoryData in v0.7).",
    "title": "ERC-4337 AA10: Sender Already Constructed | AutoCat",
    "desc": "ERC-4337 AA10 sender already constructed means initCode was provided for a smart account that is already deployed. Clear factory and initCode for existing accounts and resubmit.",
    "keywords": "ERC-4337 AA10, sender already constructed, AA10 initCode, userOperation initCode already deployed, entrypoint AA10 error",
    "lede": "ERC-4337 smart accounts can be deployed lazily on their first UserOperation using initCode, which calls a factory to create the account. If the account contract already exists on chain, the EntryPoint should not run the factory again. Supplying initCode for an existing sender triggers AA10: sender already constructed.",
    "short": [
      {
        "b": "Sender contract already exists.",
        "t": "The smart account has code on chain, so the factory step is unnecessary."
      },
      {
        "b": "Clear initCode.",
        "t": "Send an empty initCode (or no factory/factoryData in v0.7) for an already deployed account."
      },
      {
        "b": "Bundler or SDK usually fills it.",
        "t": "The userOp builder should detect deployed code and skip the factory."
      }
    ],
    "blocks": [
      {
        "h": "Fixing the UserOperation",
        "p": [
          "Check getCode(sender) on the EntryPoint's chain. If code exists, set initCode to 0x (v0.6) or remove the factory and factoryData fields (v0.7). If the account is new, ensure the factory address and calldata in initCode are correct so the first deployment succeeds in the same UserOperation."
        ],
        "code": {
          "lines": [
            "const code = await provider.getCode(sender);",
            "if (code !== \"0x\") {",
            "  // account already deployed: no initCode",
            "  userOp.initCode = \"0x\"; // or omit factory/factoryData in v0.7",
            "}"
          ]
        }
      },
      {
        "h": "Why it happens",
        "p": [
          "An earlier UserOperation deployed the account, but the client cached the counterfactual address with factory data still attached. A test or script built the UserOperation before deployment and reused it after. Or the account is deployed by another flow, such as a direct deployment transaction or a different bundler, while the client still thinks it is undeployed."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Account already deployed by previous op",
              "Clear initCode/factory for next ops"
            ],
            [
              "Cached counterfactual userOp",
              "Rebuild userOp after checking getCode"
            ],
            [
              "Account deployed externally",
              "Query code before building userOp"
            ],
            [
              "SDK not detecting deployment",
              "Update SDK or add explicit code check"
            ]
          ]
        }
      },
      {
        "h": "Related deployment errors",
        "p": [
          "If the account does not exist and initCode is missing, the EntryPoint rejects with a different error about missing initCode. If the factory reverts or returns a different address, you get AA13 or AA14 instead. Always test both the first deployment UserOperation and subsequent ones in a fork environment."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does AA10 sender already constructed mean?",
        "a": "The UserOperation included initCode for a smart account that is already deployed on chain."
      },
      {
        "q": "How do I fix AA10?",
        "a": "Remove the factory data: set initCode to empty in v0.6 or omit factory and factoryData in v0.7, then resubmit."
      },
      {
        "q": "How do I know if the account is deployed?",
        "a": "Call eth_getCode on the sender address; a non-empty result means the contract exists."
      },
      {
        "q": "Will AA10 resolve itself if I retry?",
        "a": "No. Retrying the same UserOperation with initCode still set will keep failing until the initCode is cleared."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa13-aa14-initcode-failed.html",
        "t": "ERC-4337 AA13 and AA14 initCode errors",
        "d": "Factory failures during first-time account deployment."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa25-invalid-account-nonce.html",
        "t": "ERC-4337 AA25 invalid nonce",
        "d": "Nonce errors when reusing or rebuilding UserOperations."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa23-reverted-or-oog.html",
        "t": "ERC-4337 AA23 validation revert",
        "d": "Account validation failures during handleOps."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc4337-aa13-aa14-initcode-failed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ERC-4337",
    "question": "What do ERC-4337 errors AA13 and AA14 mean?",
    "shortQ": "AA13 means the EntryPoint called the factory in initCode and the call failed, reverted or ran out of gas, so the sender account was not deployed. AA14 means the factory call returned data that does not match the sender address; the factory must return the deployed account address. Check factory address, init calldata, gas and the factory's return value.",
    "title": "ERC-4337 AA13 and AA14: initCode Failed | AutoCat",
    "desc": "ERC-4337 AA13 means factory initCode execution reverted or ran out of gas; AA14 means the factory did not return the sender address. Fix initCode calldata, factory and gas.",
    "keywords": "ERC-4337 AA13 AA14, initCode failed AA13, factory must return sender AA14, entrypoint initCode error, smart account deployment failed 4337",
    "lede": "On the first UserOperation for a smart account, the EntryPoint uses initCode: the first 20 bytes are the factory address and the rest is calldata for the factory's account creation function. The EntryPoint calls the factory and expects it to return the new account address. AA13 is thrown when that call fails, and AA14 when the returned address is not the sender of the UserOperation.",
    "short": [
      {
        "b": "AA13: factory call failed.",
        "t": "The account creation call reverted, ran out of gas or hit a bad factory address."
      },
      {
        "b": "AA14: wrong return value.",
        "t": "The factory's return data did not decode to the sender address."
      },
      {
        "b": "Fix initCode and gas.",
        "t": "Verify factory address, calldata, salt and that the factory returns the deployed account."
      }
    ],
    "blocks": [
      {
        "h": "Checking initCode and factory",
        "p": [
          "In v0.6 initCode is the factory address concatenated with the calldata. The calldata must call the factory function that deploys the account for the expected owner and salt. Simulate the factory call with eth_call to see its revert or return value. Ensure the gas limits (verificationGasLimit and preVerificationGas) are enough for deployment plus validation."
        ],
        "table": {
          "head": [
            "Error",
            "Meaning",
            "Typical cause"
          ],
          "rows": [
            [
              "AA13",
              "initCode failed or OOG",
              "Wrong factory address or calldata, factory reverts, or out of gas"
            ],
            [
              "AA14",
              "initCode must return sender",
              "Factory returns wrong address, zero or no data"
            ],
            [
              "Missing initCode",
              "Sender does not exist and no initCode",
              "Account not deployed and not provided"
            ]
          ]
        },
        "code": {
          "lines": [
            "// v0.6 initCode = factory address (20 bytes) + calldata",
            "const initCode = concat([factoryAddress, encodeFunctionData({ abi: factoryAbi, functionName: \"createAccount\", args: [owner, salt] })]);",
            "// simulate the factory call",
            "const ret = await provider.call({ to: factoryAddress, data: calldata });",
            "// ret should be the sender address"
          ]
        }
      },
      {
        "h": "Why factories fail or return wrong data",
        "p": [
          "Using a factory for a different account implementation or EntryPoint version creates an address that differs from the sender. Passing the wrong salt or owner produces a different address. If the factory has already deployed an account for that salt, some factories revert instead of returning the existing address. Also check that the factory function returns the address explicitly rather than only emitting an event."
        ]
      },
      {
        "h": "Testing first deployment",
        "p": [
          "In Foundry or on a local fork, call the EntryPoint handleOps with the first UserOperation and trace it. If AA13 appears, trace the initCode call to see the factory revert; if AA14, log the factory return value and compare with the sender. After deployment, subsequent UserOperations must omit initCode to avoid AA10."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does AA13 mean in ERC-4337?",
        "a": "The UserOperation's initCode call to the factory failed, reverted or ran out of gas, so the account was not deployed."
      },
      {
        "q": "What does AA14 mean?",
        "a": "The factory call succeeded but its return value did not equal the sender address of the UserOperation."
      },
      {
        "q": "How do I fix AA14?",
        "a": "Make sure the factory returns the deployed account address, and that the owner, salt and factory match the sender address you expect."
      },
      {
        "q": "Why did my factory revert with AA13?",
        "a": "Common reasons are wrong function signature or args, factory not intended for this EntryPoint version, or insufficient verification gas."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa10-sender-already-constructed.html",
        "t": "ERC-4337 AA10 sender already constructed",
        "d": "Sending initCode for an already deployed account."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa23-reverted-or-oog.html",
        "t": "ERC-4337 AA23 validation revert",
        "d": "Account validation failures after deployment."
      },
      {
        "h": "/qa/crypto-evmdev-foundry-evm-error-revert-decode.html",
        "t": "Foundry revert traces",
        "d": "Tracing the factory call to see its revert reason."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc4337-aa22-expired-not-due",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ERC-4337",
    "question": "What does ERC-4337 AA22 expired or not due mean?",
    "shortQ": "AA22 means the UserOperation's time-range validity failed: validAfter is still in the future or validUntil is in the past relative to the EntryPoint's block timestamp. The account or paymaster validation returned a validUntil/validAfter window that does not include the current block. Widen the validity window or check the device clock and chain timestamp.",
    "title": "ERC-4337 AA22: UserOperation Expired or Not Due | AutoCat",
    "desc": "ERC-4337 AA22 expired or not due means validAfter is in the future or validUntil has passed in the account or paymaster validation time range. Adjust validity window and timestamps.",
    "keywords": "ERC-4337 AA22, userOperation expired or not due, validUntil validAfter 4337, AA22 time range, entrypoint AA22 error",
    "lede": "ERC-4337 validation can return a time range (validAfter, validUntil) that tells the bundler and EntryPoint when the UserOperation is valid. The EntryPoint checks the current block timestamp against this range. If the timestamp is before validAfter or after validUntil, it reverts with AA22 expired or not due. Sessions keys, subscriptions and paymasters use this to limit when operations are accepted.",
    "short": [
      {
        "b": "Outside the validity window.",
        "t": "Block timestamp is earlier than validAfter or later than validUntil."
      },
      {
        "b": "Check validUntil/validAfter.",
        "t": "The account's validateUserOp or paymaster validation sets the range."
      },
      {
        "b": "Widen or fix time.",
        "t": "Set a sensible window, check expiry logic and ensure device clocks are accurate."
      }
    ],
    "blocks": [
      {
        "h": "How the time range is set",
        "p": [
          "The account's validateUserOp returns a validation data packed value that includes validUntil and validAfter. It may be derived from a signature with expiry, a session key policy or a paymaster's rules. Bundlers also reject expired operations ahead of time, returning a similar AA22 reason. If validUntil is 0 it means no expiry; validAfter 0 means valid immediately."
        ],
        "table": {
          "head": [
            "Condition",
            "Meaning"
          ],
          "rows": [
            [
              "now &lt; validAfter",
              "Operation is not yet valid (not due)"
            ],
            [
              "now &gt; validUntil",
              "Operation has expired"
            ],
            [
              "validUntil = 0",
              "No expiry set"
            ],
            [
              "validAfter = 0",
              "Valid immediately"
            ]
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "A session key or paymaster policy with a short expiry was signed earlier and submitted after it expired. The signature's validAfter was set in the future intentionally for a scheduled operation and the bundler sent it early. The client device clock is wrong, so a locally computed expiry or deadline is inconsistent with chain time. Or the account's own validation code packs the time fields incorrectly."
        ]
      },
      {
        "h": "Fixing it",
        "p": [
          "Check the current block timestamp on the target chain and compare with the operation's validity range. Build a new UserOperation with an appropriate validUntil in the future or widen the session policy. For scheduled operations, let the bundler wait until validAfter. Verify the packing of validation data in custom accounts, because a mistake there can produce unintended time ranges."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does AA22 expired or not due mean?",
        "a": "The EntryPoint's block time is outside the validAfter to validUntil range returned by the account or paymaster validation."
      },
      {
        "q": "Where does the validity window come from?",
        "a": "The account's validateUserOp or paymaster validation returns time fields; session keys and subscription models commonly set them."
      },
      {
        "q": "How do I fix AA22?",
        "a": "Create a new UserOperation with a current validity window, adjust the session key expiry, or check that the account's validation data packing is correct."
      },
      {
        "q": "Does validUntil 0 mean expired?",
        "a": "No. A zero validUntil conventionally means no expiry; check your account implementation's convention."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa24-signature-error.html",
        "t": "ERC-4337 AA24 signature error",
        "d": "Validation data failures from signatures rather than time."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa23-reverted-or-oog.html",
        "t": "ERC-4337 AA23 validation revert",
        "d": "Validation reverts that can also come from expiry checks."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa31-paymaster-deposit-low.html",
        "t": "ERC-4337 AA31 paymaster deposit",
        "d": "Paymaster validation failures during verification."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc4337-aa23-reverted-or-oog",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ERC-4337",
    "question": "What does ERC-4337 AA23 reverted (or OOG) mean?",
    "shortQ": "AA23 means the account's validateUserOp call reverted or ran out of gas during the verification phase. Causes include a revert inside the account's validation logic, an invalid signature format that causes a library revert, an external call during validation that fails, or verificationGasLimit being too low. Simulate the operation and check the trace.",
    "title": "ERC-4337 AA23: Account Validation Reverted | AutoCat",
    "desc": "ERC-4337 AA23 means validateUserOp reverted or ran out of gas. Trace the validation call, fix account logic or external calls, and raise verificationGasLimit if needed.",
    "keywords": "ERC-4337 AA23, account validation reverted, AA23 out of gas, entrypoint AA23, validateUserOp revert 4337",
    "lede": "During handleOps, the EntryPoint calls the smart account's validateUserOp to verify the signature and pay prefund. If that call reverts or consumes more gas than allowed, the EntryPoint reverts the whole operation with AA23 reverted (or OOG). AA23 is a contract-level failure inside your account, unlike AA24 which is a clean invalid signature result.",
    "short": [
      {
        "b": "validateUserOp failed.",
        "t": "The smart account's validation call reverted or ran out of gas."
      },
      {
        "b": "Trace the validation call.",
        "t": "Simulate handleOps or call validateUserOp directly to see the revert."
      },
      {
        "b": "Raise gas or fix logic.",
        "t": "Increase verificationGasLimit or fix the account's signature parsing and external calls."
      }
    ],
    "blocks": [
      {
        "h": "Finding the revert",
        "p": [
          "Call the account's validateUserOp directly from the EntryPoint address (using eth_call with a from override) or trace a simulated handleOps. Common reverts are out-of-bounds array reads on malformed signatures, a require inside a signature library, a failing oracle or registry call, or an arithmetic revert in gas accounting. Out-of-gas AA23 means verification used more than verificationGasLimit."
        ],
        "table": {
          "head": [
            "Cause",
            "Signal in trace"
          ],
          "rows": [
            [
              "Malformed signature bytes",
              "Revert in signature parsing or slice bounds"
            ],
            [
              "External call in validation",
              "Revert in a called contract"
            ],
            [
              "Out of gas",
              "Gas left exhausted inside validateUserOp"
            ],
            [
              "Custom require failure",
              "Account's own revert message"
            ],
            [
              "Wrong function selector / version",
              "Revert at entry dispatch"
            ]
          ]
        },
        "code": {
          "lines": [
            "// simulate validation from the EntryPoint address",
            "await provider.call({ from: entryPointAddress, to: sender, data: validateUserOpCalldata });",
            "// or run a bundler simulation and inspect the trace"
          ]
        }
      },
      {
        "h": "Signature parsing and libraries",
        "p": [
          "ERC-4337 accounts often support multiple signature schemes and parse op.signature with offsets. A signature shorter than expected can cause a slice revert. Validate lengths and fall back to returning SIG_VALIDATION_FAILED instead of reverting for bad signatures; that yields AA24 (a clean failure) rather than AA23. Never let validation depend on unbounded loops or expensive storage reads that risk out-of-gas."
        ]
      },
      {
        "h": "Gas limit tuning",
        "p": [
          "verificationGasLimit must cover validateUserOp plus the initCode factory call if present. Bundlers estimate it but custom accounts with signature verification libraries (ECDSA, passkeys, multisig) often need more. Increase the limit in your userOp builder and confirm the bundler's gas estimation covers it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does AA23 mean in ERC-4337?",
        "a": "The account's validateUserOp call reverted or ran out of gas during the EntryPoint's verification phase."
      },
      {
        "q": "How is AA23 different from AA24?",
        "a": "AA24 is a clean signature validation failure returned as validation data; AA23 is an actual revert or out-of-gas in validation code."
      },
      {
        "q": "How do I debug AA23?",
        "a": "Simulate validateUserOp from the EntryPoint address or trace handleOps to see the revert reason, then fix the account logic or gas limit."
      },
      {
        "q": "Should my account revert on a bad signature?",
        "a": "No. Return SIG_VALIDATION_FAILED for invalid signatures so it maps to AA24, and reserve reverts for truly broken calls."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa24-signature-error.html",
        "t": "ERC-4337 AA24 signature error",
        "d": "The clean invalid-signature result returned by validation."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa40-aa41-gas-limit.html",
        "t": "ERC-4337 AA40 and AA41 gas limits",
        "d": "Verification gas limit errors during validation."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa13-aa14-initcode-failed.html",
        "t": "ERC-4337 AA13 and AA14 initCode failures",
        "d": "Factory reverts during deployment phase of the same flow."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc4337-aa24-signature-error",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ERC-4337",
    "question": "How do I fix ERC-4337 AA24 signature error?",
    "shortQ": "AA24 means the account's validateUserOp returned the SIG_VALIDATION_FAILED value, so the signature did not verify for this UserOperation. Check the signer key and address match, the signature format the account expects (raw ECDSA, EIP-712, passkey), the userOpHash including chain ID and EntryPoint version, and that fields like nonce and gas were not modified after signing.",
    "title": "ERC-4337 AA24: Signature Error in UserOperation | AutoCat",
    "desc": "ERC-4337 AA24 signature error means validateUserOp returned SIG_VALIDATION_FAILED. Match signer, hashing scheme (userOpHash), EntryPoint version and signature encoding.",
    "keywords": "ERC-4337 AA24, signature error userOperation, SIG_VALIDATION_FAILED, AA24 fix, userOpHash signature 4337",
    "lede": "After validating the UserOperation, the smart account returns a validation data value. If the signature is invalid it returns SIG_VALIDATION_FAILED (a specific uint256 constant). The EntryPoint interprets that as AA24 signature error. Because the signed digest is the userOpHash, which includes the EntryPoint address, chain ID, nonce and all gas fields, any change after signing or a mismatch in the hashing method produces AA24.",
    "short": [
      {
        "b": "Signature did not verify.",
        "t": "The account returned SIG_VALIDATION_FAILED from validateUserOp."
      },
      {
        "b": "Hash depends on the whole op.",
        "t": "userOpHash includes chain ID, EntryPoint version, nonce and all UserOperation fields."
      },
      {
        "b": "Match owner and format.",
        "t": "Sign with the account's owner key using the scheme the account expects."
      }
    ],
    "blocks": [
      {
        "h": "Common causes and fixes",
        "p": [
          "Signing with a different owner key than the account expects, or a counterfactual account address not matching the owner and salt. Modifying any field like gas limits or nonce after signing invalidates the signature. Using the wrong EntryPoint version's userOpHash format (v0.6 vs v0.7 pack fields differently). For passkey or multisig accounts, the signature encoding and verification threshold must match."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Wrong signer key",
              "Sign with the owner registered in the account"
            ],
            [
              "Fields changed after signing",
              "Sign last, after finalizing the whole UserOperation"
            ],
            [
              "Wrong EntryPoint version hash",
              "Use the hash helper matching your EntryPoint version and SDK"
            ],
            [
              "Wrong chain ID",
              "Ensure chainId in the domain/hash matches the target chain"
            ],
            [
              "Bad signature encoding",
              "Match the account's expected format (raw, EIP-712, WebAuthn)"
            ]
          ]
        },
        "code": {
          "lines": [
            "// SDK builds the userOpHash and signs it:",
            "const hash = await entryPoint.getUserOpHash(userOp);",
            "userOp.signature = await signer.signMessage(getBytes(hash));",
            "// or use the account SDK (permissionless, smart-account-kit) that handles packing"
          ]
        }
      },
      {
        "h": "Validating locally before sending",
        "p": [
          "Call validateUserOp on the sender with the exact UserOperation and signature before handing it to a bundler. If it returns SIG_VALIDATION_FAILED, simulate with the signer to confirm the recovered address matches the account owner. For counterfactual accounts, check whether the address derived from owner and salt matches the account implementation's expectations."
        ]
      },
      {
        "h": "Owner changes and session keys",
        "p": [
          "If the account's owner was updated on chain, old off-chain configs may still sign with the previous key. Session key accounts validate signatures against the session key and its permissions and expiry, so an expired or revoked session key also produces AA24 or AA22. Refresh keys and re-sign the UserOperation after any signer change."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does AA24 signature error mean in ERC-4337?",
        "a": "The account's validation returned SIG_VALIDATION_FAILED, meaning the signature did not verify for the UserOperation."
      },
      {
        "q": "Why is my signature invalid when the same key works elsewhere?",
        "a": "The userOpHash format and chain ID differ from ordinary message signing; use the EntryPoint's getUserOpHash or SDK helper."
      },
      {
        "q": "Can I reuse a signature after changing gas limits?",
        "a": "No. Gas, nonce and fee fields are part of the signed userOpHash; any change requires re-signing."
      },
      {
        "q": "How do I test signature validity before submitting?",
        "a": "Call validateUserOp on the sender with the EntryPoint as caller or simulate handleOps and inspect the return value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa23-reverted-or-oog.html",
        "t": "ERC-4337 AA23 validation revert",
        "d": "Validation that reverted or ran out of gas rather than failing the signature check."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa22-expired-not-due.html",
        "t": "ERC-4337 AA22 expired or not due",
        "d": "Session key time windows that make validation fail."
      },
      {
        "h": "/qa/crypto-evmdev-ecdsa-invalid-signature-recover.html",
        "t": "ECDSA invalid signature",
        "d": "Signature encoding issues inside Solidity signature checks."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc4337-aa25-invalid-account-nonce",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ERC-4337",
    "question": "What does ERC-4337 AA25 invalid account nonce mean?",
    "shortQ": "AA25 means the UserOperation's nonce does not equal the EntryPoint's current nonce for that sender and nonce key. ERC-4337 nonces are two-part values: a key and a sequence. Another operation with the same key was mined, a cached nonce was reused, or the key part was set wrong. Fetch getNonce(sender, key) fresh before building and signing.",
    "title": "ERC-4337 AA25: Invalid Account Nonce | AutoCat",
    "desc": "ERC-4337 AA25 invalid account nonce means the nonce does not match getNonce(sender, nonceKey). Nonces are key plus sequence; fetch a fresh nonce and resolve pending ops before resubmitting.",
    "keywords": "ERC-4337 AA25, invalid account nonce, entrypoint getNonce, userOperation nonce key, AA25 fix 4337",
    "lede": "ERC-4337 accounts use a 2D nonce managed by the EntryPoint. The high 192 bits are a key that lets an account use independent nonce sequences, and the low 64 bits are the sequence for that key. EntryPoint checks nonce against its recorded value and reverts with AA25 invalid account nonce when they differ. It is the smart account equivalent of a stale EVM transaction nonce.",
    "short": [
      {
        "b": "Nonce mismatch.",
        "t": "The provided nonce does not match EntryPoint.getNonce(sender, key)."
      },
      {
        "b": "Nonces are key plus sequence.",
        "t": "The key selects a nonce lane; the sequence must be the next number for that lane."
      },
      {
        "b": "Fetch fresh nonce.",
        "t": "Call getNonce right before building and signing the UserOperation."
      }
    ],
    "blocks": [
      {
        "h": "How EntryPoint nonces work",
        "p": [
          "The nonce is packed as key in the upper bits and sequence in the lower 64 bits. EntryPoint.getNonce(sender, key) returns the next valid nonce for that key. Many accounts use key 0 for sequential operations and other keys for parallel or session-specific flows. If you build the nonce manually, construct it as key shifted left by 64 OR sequence."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "Key (upper bits)",
              "Selects an independent nonce sequence"
            ],
            [
              "Sequence (low 64 bits)",
              "Increments by one per operation in that key"
            ],
            [
              "getNonce(sender, key)",
              "Returns next valid full nonce"
            ],
            [
              "AA25",
              "Provided nonce differs from expected"
            ]
          ]
        },
        "code": {
          "lines": [
            "const key = 0n;",
            "const nonce = await entryPoint.read.getNonce([sender, key]);",
            "// build userOp with this nonce, then sign",
            "// for parallel lanes use distinct keys and fetch each lane's next nonce"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Two UserOperations built with the same nonce because one was sent twice or a client cached the nonce between builds. An operation mined but the dApp kept using the old nonce. Some accounts use nonce keys for session keys, and the client computes the key incorrectly, producing a nonce with the wrong high bits. Replays from failed or replaced bundler submissions can also carry an already-used nonce."
        ]
      },
      {
        "h": "Fixing and handling concurrency",
        "p": [
          "Fetch getNonce(sender, key) after any prior operation confirms. For multiple parallel operations, either use separate keys (including session keys) or send sequentially per key. If a UserOperation is replaced or dropped by a bundler, check whether it was mined before rebuilding so you do not duplicate actions with a stale nonce."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does AA25 invalid account nonce mean?",
        "a": "The UserOperation nonce does not match the EntryPoint's next expected nonce for that sender and nonce key."
      },
      {
        "q": "How do I get the correct nonce for a UserOperation?",
        "a": "Call entryPoint.getNonce(sender, key) right before building the operation and sign with that value."
      },
      {
        "q": "What is a nonce key in ERC-4337?",
        "a": "The upper bits of the nonce that select an independent nonce sequence, allowing parallel operations on different keys."
      },
      {
        "q": "Why does my nonce look huge?",
        "a": "It is packed: key shifted left 64 bits plus the sequence. Use getNonce or shift the key explicitly."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa10-sender-already-constructed.html",
        "t": "ERC-4337 AA10 sender already constructed",
        "d": "Another operation-building error when reusing cached userOps."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa24-signature-error.html",
        "t": "ERC-4337 AA24 signature error",
        "d": "Re-signing after updating the nonce invalidates the previous signature."
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-nonce-expired-retry.html",
        "t": "ethers NONCE_EXPIRED",
        "d": "The EOA nonce equivalent on regular Ethereum transactions."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc4337-aa31-paymaster-deposit-low",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ERC-4337",
    "question": "Why does a paymaster fail with AA31 deposit too low?",
    "shortQ": "AA31 means the paymaster's deposit in the EntryPoint is lower than the required prefund for the UserOperation, so the EntryPoint cannot guarantee payment. Top up the paymaster's EntryPoint deposit with depositTo, lower the UserOperation gas limits or fees, or use a paymaster context that requests a smaller max cost.",
    "title": "ERC-4337 AA31: Paymaster Deposit Too Low | AutoCat",
    "desc": "ERC-4337 AA31 deposit too low means the paymaster's EntryPoint balance cannot cover the required prefund. Deposit more ETH via depositTo or reduce gas limits and fees.",
    "keywords": "ERC-4337 AA31, paymaster deposit too low, entrypoint depositTo paymaster, prefund paymaster 4337, AA31 fix",
    "lede": "In ERC-4337, the paymaster must maintain a deposit in the EntryPoint to sponsor UserOperations. Before validation, the EntryPoint calculates a prefund from the operation's gas limits and fee values and checks the paymaster's deposit against it. If the deposit is smaller than the prefund, it reverts with AA31 paymaster deposit too low.",
    "short": [
      {
        "b": "Paymaster deposit is insufficient.",
        "t": "The paymaster's EntryPoint balance is below the required max gas cost for the operation."
      },
      {
        "b": "Top up with depositTo.",
        "t": "Send ETH to the EntryPoint's deposit for the paymaster address."
      },
      {
        "b": "Or reduce the prefund.",
        "t": "Lower gas limits or fee values so the required max cost fits the current deposit."
      }
    ],
    "blocks": [
      {
        "h": "How prefund is calculated",
        "p": [
          "The prefund is based on verificationGasLimit, callGasLimit, preVerificationGas and the max fee fields (maxFeePerGas and maxPriorityFeePerGas in v0.6 or maxFeePerGas in v0.7). The EntryPoint multiplies gas by fee to get the maximum possible cost and requires the paymaster's deposit to cover it. After execution, unused prefund is returned to the deposit."
        ],
        "code": {
          "lines": [
            "// check paymaster deposit in EntryPoint",
            "const deposit = await entryPoint.read.balanceOf([paymasterAddress]);",
            "// top up: entryPoint.depositTo(paymasterAddress, { value: parseEther(\"1\") })",
            "// or via paymaster.deposit() depending on the paymaster contract"
          ]
        }
      },
      {
        "h": "Why it happens even with a funded paymaster",
        "p": [
          "The paymaster's ETH may sit in the paymaster contract, not in the EntryPoint deposit. Funds must be deposited into the EntryPoint for the paymaster address. High fee estimates from the bundler or very large gas limits inflate the prefund. Multiple users sponsoring at the same time also draw the deposit down faster than you expect."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Deposit below prefund",
              "Deposit more ETH to EntryPoint for the paymaster"
            ],
            [
              "ETH held by paymaster contract not deposited",
              "Call depositTo on EntryPoint or the paymaster's deposit function"
            ],
            [
              "Stale high gas fees",
              "Re-estimate gas and fees from the bundler"
            ],
            [
              "Many concurrent ops draining deposit",
              "Monitor deposit and set sponsorship limits"
            ]
          ]
        }
      },
      {
        "h": "Monitoring and safeguards",
        "p": [
          "Paymaster operators should monitor the EntryPoint deposit balance and top up before it runs low. Set per-user or per-period sponsorship limits so one user cannot drain the deposit. Some paymasters reject operations whose prefund exceeds a threshold with their own error before the EntryPoint check, which saves gas."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does AA31 paymaster deposit too low mean?",
        "a": "The paymaster's deposit balance in the EntryPoint is below the prefund required to cover the maximum gas cost of the UserOperation."
      },
      {
        "q": "How do I fix AA31?",
        "a": "Deposit more ETH to the EntryPoint for the paymaster with depositTo, or reduce gas limits and fee estimates for the UserOperation."
      },
      {
        "q": "Why does my paymaster have ETH but still get AA31?",
        "a": "The funds must be deposited inside the EntryPoint for the paymaster address, not just held by the paymaster contract."
      },
      {
        "q": "Is unused prefund lost?",
        "a": "No. After execution the EntryPoint charges actual gas cost and leaves the remainder in the paymaster deposit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa33-aa34-paymaster-reverted.html",
        "t": "ERC-4337 AA33 and AA34 paymaster errors",
        "d": "Paymaster validation reverts and signature failures."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa51-prefund-below-actual.html",
        "t": "ERC-4337 AA51 prefund below actual",
        "d": "When the deposit cannot cover the actual gas cost at settlement."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa40-aa41-gas-limit.html",
        "t": "ERC-4337 AA40 and AA41 gas limits",
        "d": "Gas limit errors that also inflate prefund requirements."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc4337-aa33-aa34-paymaster-reverted",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ERC-4337",
    "question": "What do ERC-4337 AA33 and AA34 mean?",
    "shortQ": "AA33 means the paymaster's validatePaymasterUserOp function reverted or ran out of gas during verification. AA34 means the paymaster validation returned SIG_VALIDATION_FAILED, typically because the paymaster signature or paymasterAndData is invalid or expired. Trace the paymaster validation call, fix its logic or gas, and ensure the signed paymaster data matches the UserOperation.",
    "title": "ERC-4337 AA33 and AA34: Paymaster Reverted | AutoCat",
    "desc": "ERC-4337 AA33 means paymaster validation reverted or OOG; AA34 means paymaster signature validation failed. Trace paymaster validation, check gas and signed paymasterAndData.",
    "keywords": "ERC-4337 AA33, ERC-4337 AA34, paymaster validation reverted, paymaster signature error 4337, validatePaymasterUserOp revert",
    "lede": "When a UserOperation specifies a paymaster, the EntryPoint calls the paymaster's validatePaymasterUserOp during verification. If that call reverts or runs out of gas, the EntryPoint reports AA33 paymaster reverted (or OOG). If it completes but returns the SIG_VALIDATION_FAILED value, usually because the paymaster's own signature or policy check failed, the error is AA34.",
    "short": [
      {
        "b": "AA33: paymaster validation reverted.",
        "t": "validatePaymasterUserOp reverted or ran out of gas, so the paymaster refused to sponsor the user operation."
      },
      {
        "b": "AA34: paymaster validation failed signature.",
        "t": "The paymaster returned SIG_VALIDATION_FAILED for invalid signature or expired data."
      },
      {
        "b": "Trace paymaster logic and data.",
        "t": "Simulate validation, check paymasterAndData format, signature, signer and expiry."
      }
    ],
    "blocks": [
      {
        "h": "Distinguishing AA33 and AA34",
        "p": [
          "AA33 is a hard failure: a revert, an OOG, a failed external call inside the paymaster, or malformed paymasterAndData that the paymaster cannot parse. AA34 is a clean validation failure returned by the paymaster, so the paymaster code ran and decided the signature or policy was invalid."
        ],
        "table": {
          "head": [
            "Error",
            "Meaning",
            "Common causes"
          ],
          "rows": [
            [
              "AA33",
              "Paymaster validation reverted or OOG",
              "Bad paymasterAndData parsing, out of gas, failing oracle/storage call"
            ],
            [
              "AA34",
              "Paymaster signature failed",
              "Wrong signer, expired signature, tampered data, policy rejected"
            ],
            [
              "AA31",
              "Deposit too low",
              "Prefund exceeds paymaster deposit"
            ]
          ]
        }
      },
      {
        "h": "Checking paymasterAndData",
        "p": [
          "The paymasterAndData field starts with the paymaster address, then possibly a verification gas limit in older versions and the paymaster-specific data. A common bug is encoding the wrong address length or order, or passing a signature computed over different data. Verify the paymaster's expected format and simulate validatePaymasterUserOp with the EntryPoint as caller."
        ],
        "code": {
          "lines": [
            "// simulate the paymaster validation call from EntryPoint",
            "await provider.call({ from: entryPointAddress, to: paymasterAddress, data: validatePaymasterCalldata });",
            "// inspect the returned validationData: sigFailed => AA34, revert => AA33"
          ]
        }
      },
      {
        "h": "Fixing policies and gas",
        "p": [
          "For policy paymasters, check the user's eligibility and context parameters that the paymaster reads. For signature paymasters, make sure the signature covers the exact UserOperation fields and chain and has not expired. Increase verificationGasLimit for complex paymaster validation; bundler gas estimation usually accounts for both account and paymaster validation but can underestimate custom logic."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does AA33 mean in ERC-4337?",
        "a": "The paymaster's validatePaymasterUserOp call reverted or ran out of gas during verification."
      },
      {
        "q": "What does AA34 mean?",
        "a": "The paymaster returned SIG_VALIDATION_FAILED, typically due to an invalid signature, expired data or policy rejection."
      },
      {
        "q": "How do I debug AA33?",
        "a": "Simulate the paymaster validation call from the EntryPoint, trace the revert inside the paymaster and check gas limits and paymasterAndData encoding."
      },
      {
        "q": "Why does my paymaster signature fail only sometimes?",
        "a": "The signed data may include fields that change between builds (gas or nonce) or the signature has an expiry that passes before inclusion."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa31-paymaster-deposit-low.html",
        "t": "ERC-4337 AA31 paymaster deposit low",
        "d": "Deposit shortfall errors before validation."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa51-prefund-below-actual.html",
        "t": "ERC-4337 AA51 prefund below actual",
        "d": "Settlement failure when the deposit cannot cover actual cost."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa24-signature-error.html",
        "t": "ERC-4337 AA24 account signature error",
        "d": "The account-side signature validation failure."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc4337-aa40-aa41-gas-limit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ERC-4337",
    "question": "What do ERC-4337 AA40 and AA41 mean?",
    "shortQ": "AA40 means the verification phase used more gas than verificationGasLimit, so the account or paymaster validation ran out of gas. AA41 means verificationGasLimit is too low to cover the verification work or is below the required minimum. Raise verificationGasLimit based on bundler estimation and optimize expensive validation logic or avoid external calls in validation.",
    "title": "ERC-4337 AA40 and AA41: Verification Gas Limits | AutoCat",
    "desc": "AA40 over verificationGasLimit and AA41 too little verificationGas happen when account or factory validation exceeds the operation's verification gas limit. Raise the limit or trim validation.",
    "keywords": "ERC-4337 AA40, ERC-4337 AA41, over verificationGasLimit, too little verificationGas, userOperation verification gas limit, entrypoint AA40 AA41",
    "lede": "ERC-4337 splits a UserOperation's gas into verification gas, call gas and pre-verification gas. During the verification phase the EntryPoint measures how much gas the account validation, factory initCode and paymaster validation consume. If they exceed the verificationGasLimit you specified, it reverts with AA40; if the limit is too small to satisfy EntryPoint's requirements for the operation, it reverts with AA41.",
    "short": [
      {
        "b": "AA40: verification ran out of gas.",
        "t": "Account, factory or paymaster validation used more than verificationGasLimit."
      },
      {
        "b": "AA41: limit too low.",
        "t": "verificationGasLimit is too small for the operation's required verification gas."
      },
      {
        "b": "Raise or optimize.",
        "t": "Increase the limit from bundler estimation and remove expensive work from validation."
      }
    ],
    "blocks": [
      {
        "h": "What counts toward verification gas",
        "p": [
          "Verification gas covers validateUserOp, the initCode factory call on first deployment, validatePaymasterUserOp and EntryPoint overhead during verification. Signature checks with passkeys, multisig or ZK proofs can be expensive. ERC-4337 also requires that verificationGasLimit be high enough relative to callGasLimit and preVerificationGas for the EntryPoint's internal safety checks, which is where AA41 comes from."
        ],
        "table": {
          "head": [
            "Component",
            "Contributes to verification gas"
          ],
          "rows": [
            [
              "validateUserOp",
              "Account signature and nonce validation"
            ],
            [
              "initCode factory",
              "Account deployment on first operation"
            ],
            [
              "validatePaymasterUserOp",
              "Paymaster checks, signatures, policy reads"
            ],
            [
              "EntryPoint overhead",
              "Accounting and safety checks"
            ]
          ]
        }
      },
      {
        "h": "How to set verificationGasLimit",
        "p": [
          "Let the bundler estimate gas with eth_estimateUserOperationGas, then add a margin of roughly 10 to 20 percent. If the bundler cannot estimate because validation fails, fix AA23/AA33 first. In v0.7 tooling the limits may be named differently (verificationGasLimit and callGasLimit remain but estimate returns them). Keep gas limits consistent with the signed UserOperation."
        ],
        "code": {
          "lines": [
            "// bundler estimation (v0.6 style)",
            "// eth_estimateUserOperationGas -> verificationGasLimit, callGasLimit, preVerificationGas",
            "// add margin, rebuild and re-sign the userOp",
            "// do not change gas limits after signing"
          ]
        }
      },
      {
        "h": "Optimizing validation logic",
        "p": [
          "Avoid loops, storage writes and expensive external calls inside validateUserOp or validatePaymasterUserOp. ERC-4337 rules forbid certain opcodes and storage access patterns, and bundlers limit validation gas. Cache verification results where possible, use efficient signature schemes and keep paymaster policy lookups O(1)."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does AA40 mean in ERC-4337?",
        "a": "The verification phase exceeded the UserOperation's verificationGasLimit, so validation ran out of gas."
      },
      {
        "q": "What does AA41 mean?",
        "a": "verificationGasLimit is too low for the required verification gas or for the EntryPoint's internal gas checks."
      },
      {
        "q": "How do I fix AA40 or AA41?",
        "a": "Increase verificationGasLimit based on the bundler's estimate with a margin, re-sign the UserOperation, and optimize expensive validation logic."
      },
      {
        "q": "Can I change gas limits after signing?",
        "a": "No. Gas fields are part of the userOpHash; changing them invalidates the account signature with AA24."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa23-reverted-or-oog.html",
        "t": "ERC-4337 AA23 validation revert or OOG",
        "d": "Validation running out of gas inside the account."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa31-paymaster-deposit-low.html",
        "t": "ERC-4337 AA31 paymaster deposit",
        "d": "How gas limits also affect the prefund check."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa51-prefund-below-actual.html",
        "t": "ERC-4337 AA51 prefund below actual",
        "d": "Settlement errors when actual cost exceeds the prefund."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc4337-aa51-prefund-below-actual",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ERC-4337",
    "question": "Why does ERC-4337 return AA51 prefund below actual gas cost?",
    "shortQ": "AA51 means that at settlement the UserOperation's actual gas cost was higher than the prefund collected from the sender or paymaster deposit, so the EntryPoint cannot pay the beneficiary. Fund the smart account or paymaster deposit more, lower gas limits or fee settings that over-promise, and check for a stale gas price on the chain.",
    "title": "ERC-4337 AA51: Prefund Below Actual Gas Cost | AutoCat",
    "desc": "ERC-4337 AA51 prefund below actual gas cost happens when the deposit cannot cover the final gas cost at settlement. Deposit more ETH for account or paymaster and review gas values.",
    "keywords": "ERC-4337 AA51, prefund below actualGasCost, entrypoint AA51, userOperation gas cost shortfall, smart account prefund 4337",
    "lede": "The EntryPoint collects a prefund before validation and refunds the difference after execution. During settlement it requires the deposit to cover the actual gas cost computed from gasUsed and the effective gas price. If the account or paymaster deposit is too low for that final amount, the operation reverts at settlement with AA51 prefund below actual gas cost. In v0.6 the related check mentions prefund below actualGasCost; the practical meaning is the same: not enough deposited to pay the bill.",
    "short": [
      {
        "b": "Deposit cannot cover final cost.",
        "t": "At settlement the sender or paymaster deposit is below actual gasUsed times gas price."
      },
      {
        "b": "Deposit more.",
        "t": "Top up the smart account balance (for self-funded ops) or the paymaster's EntryPoint deposit."
      },
      {
        "b": "Review gas and fees.",
        "t": "Overly tight prefund or fee settings and gas price spikes can cause shortfalls."
      }
    ],
    "blocks": [
      {
        "h": "How settlement works",
        "p": [
          "EntryPoint computes required prefund from gas limits and fee fields at the start, deducts it from the sender or paymaster, executes the operation and finalizes by charging actual gas used times the effective gas price. If the available deposit cannot cover the final charge, the settlement reverts with AA51. For a paymaster-sponsored op this usually means the paymaster deposit is nearly empty; for a self-funded account it means the account's balance in EntryPoint is low."
        ],
        "table": {
          "head": [
            "Sponsor",
            "Where funds must be",
            "Fix"
          ],
          "rows": [
            [
              "Paymaster",
              "Paymaster deposit in EntryPoint",
              "Deposit more via depositTo or paymaster.deposit"
            ],
            [
              "Smart account (self-funded)",
              "Smart account's EntryPoint deposit or balance",
              "Transfer ETH into the account or depositTo(account)"
            ],
            [
              "Coinbase / bundler",
              "Not the cause of AA51",
              "Review EntryPoint logs for which sponsor is short"
            ]
          ]
        }
      },
      {
        "h": "Checking balances and gas",
        "p": [
          "Read EntryPoint.balanceOf[sender] and balanceOf[paymaster] before sending. Compare with the max cost: verificationGasLimit + callGasLimit + preVerificationGas times maxFeePerGas (plus the L1 data fee component on L2s). On L2s base fees can change fast; adding a 20 to 30 percent buffer to the deposit avoids AA51 during spikes."
        ],
        "code": {
          "lines": [
            "const senderDeposit = await entryPoint.read.balanceOf([sender]);",
            "const paymasterDeposit = paymaster ? await entryPoint.read.balanceOf([paymaster]) : 0n;",
            "console.log(senderDeposit, paymasterDeposit);",
            "// top up paymaster: entryPoint.depositTo(paymaster, { value })"
          ]
        }
      },
      {
        "h": "Fixing recurring AA51",
        "p": [
          "A paymaster deposit that is close to zero causes sporadic AA51 as usage grows; set an alert threshold and automated top-ups. For self-funded accounts, ensure the account holds enough ETH or has a paymaster fallback. Also reduce unnecessary gas limits so the prefund is smaller and the deposit lasts longer."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does AA51 prefund below actual gas cost mean?",
        "a": "The deposit available from the smart account or paymaster was lower than the actual gas cost at settlement, so the EntryPoint reverted the operation."
      },
      {
        "q": "How do I fix AA51?",
        "a": "Deposit more ETH into the EntryPoint for the paymaster or smart account and review gas limits, fee settings and L2 fee spikes."
      },
      {
        "q": "Is AA51 about my smart account's wallet balance or EntryPoint deposit?",
        "a": "For a self-funded account, EntryPoint deducts from the account's balance or deposit; for a paymaster, from the paymaster's EntryPoint deposit."
      },
      {
        "q": "Why does AA51 happen intermittently?",
        "a": "Deposits drain over time and L2 fee spikes raise the actual cost; top up and monitor balances to prevent shortfalls."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa31-paymaster-deposit-low.html",
        "t": "ERC-4337 AA31 deposit too low",
        "d": "The prefund check before validation versus the settlement check."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa40-aa41-gas-limit.html",
        "t": "ERC-4337 AA40 and AA41 gas limits",
        "d": "Gas limit errors that inflate prefund."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa33-aa34-paymaster-reverted.html",
        "t": "ERC-4337 AA33 and AA34 paymaster errors",
        "d": "Paymaster validation failures before settlement."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-erc4337-aa94-aa95-gas-overflow",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · ERC-4337",
    "question": "What do ERC-4337 AA94 and AA95 mean?",
    "shortQ": "AA94 and AA95 are gas value overflow errors from the EntryPoint's validation of UserOperation gas and fee fields. They appear when gas limits or fee values are too large for the bit widths the EntryPoint packs and validates, often from a mis-scaled estimate or wrong EntryPoint/SDK version. Reduce gas values to realistic estimates and match the SDK to your EntryPoint version.",
    "title": "ERC-4337 AA94 and AA95: Gas Value Overflow | AutoCat",
    "desc": "ERC-4337 AA94 and AA95 gas value overflow mean the UserOperation's gas limits or fee fields exceed the bound the EntryPoint accepts. Re-estimate gas and match EntryPoint versions.",
    "keywords": "ERC-4337 AA94, ERC-4337 AA95, gas value overflow 4337, userOperation gas overflow, entrypoint v0.7 AA94",
    "lede": "ERC-4337 packs gas limits and fee values into compact bit fields for hashing and prefund math, and the EntryPoint validates that these values are within safe bounds. In EntryPoint v0.7, AA94 and AA95 are raised when a gas or fee value overflows the allowed range or causes an overflow in the internal cost computation. The transaction means your UserOperation's gas numbers are out of range, not that the account logic failed.",
    "short": [
      {
        "b": "Gas field values out of range.",
        "t": "One or more gas limits or fee fields exceed the width or bounds the EntryPoint supports."
      },
      {
        "b": "Common from bad scaling.",
        "t": "Multiplying fee estimates by the wrong unit or setting huge limits inflates values past the bound."
      },
      {
        "b": "Re-estimate and match versions.",
        "t": "Use bundler gas estimates and an SDK aligned with your EntryPoint version."
      }
    ],
    "blocks": [
      {
        "h": "What to check",
        "p": [
          "Compare each field (verificationGasLimit, callGasLimit, preVerificationGas, maxFeePerGas, maxPriorityFeePerGas and paymaster gas limits in v0.7) with a normal bundler estimate. Values like maxFeePerGas in wei computed with wrong decimals, or copy-pasted huge limits, overflow packed types. Also ensure your SDK builds UserOperations for the same EntryPoint version the account and bundler use, because v0.6 and v0.7 pack fields differently."
        ],
        "table": {
          "head": [
            "Field",
            "Typical issue"
          ],
          "rows": [
            [
              "verificationGasLimit",
              "Set absurdly high or overflowed during math"
            ],
            [
              "callGasLimit",
              "Wrong unit scaling"
            ],
            [
              "maxFeePerGas / maxPriorityFeePerGas",
              "Overflow from multiplying by extra factors"
            ],
            [
              "Paymaster gas limits (v0.7)",
              "Missing fields or huge defaults"
            ],
            [
              "SDK vs EntryPoint version",
              "Fields packed for wrong spec"
            ]
          ]
        },
        "code": {
          "lines": [
            "// re-estimate with the bundler and rebuild the userOp:",
            "// eth_estimateUserOperationGas -> verificationGasLimit, callGasLimit, preVerificationGas",
            "// maxFeePerGas from bundler's eth_maxPriorityFeePerGas and base fee",
            "// rebuild and re-sign the UserOperation"
          ]
        }
      },
      {
        "h": "Packing and prefund overflow",
        "p": [
          "The EntryPoint computes prefund using gas limits multiplied by max fee; if values are near the top of their bit width, multiplication can overflow uint256. Bundlers perform the same check in simulation and may return AA94/AA95 before sending. Keep a reasonable margin instead of maxing out fields, and make sure your account's deposit or balance can cover realistic costs."
        ]
      },
      {
        "h": "Fixing it in tooling",
        "p": [
          "Update to a maintained SDK or bundler client that constructs UserOperations for the EntryPoint version you deploy (v0.7 has different field names such as paymasterVerificationGasLimit, paymasterPostOpGasLimit and factory/factoryData). If you hand-build UserOperations, validate each field against the spec's bit widths before submission. Test the operation on a local fork with the matching EntryPoint deployed."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do AA94 and AA95 mean in ERC-4337?",
        "a": "Gas value overflow errors: a UserOperation's gas or fee field exceeded the range or packing bounds the EntryPoint accepts."
      },
      {
        "q": "How do I fix AA94 or AA95?",
        "a": "Re-estimate gas and fee values from the bundler, avoid absurd limits, and use an SDK matching your EntryPoint version."
      },
      {
        "q": "Why did it happen after upgrading EntryPoint?",
        "a": "EntryPoint v0.7 changed how gas fields are packed and validated; old SDKs built UserOperations for v0.6 layouts."
      },
      {
        "q": "Can I use max uint values to skip estimation?",
        "a": "No. EntryPoint rejects out-of-range values and prefund calculations overflow; realistic estimates with a margin are required."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-erc4337-aa40-aa41-gas-limit.html",
        "t": "ERC-4337 AA40 and AA41 gas limits",
        "d": "Verification gas limit errors from normal-sized operations."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa51-prefund-below-actual.html",
        "t": "ERC-4337 AA51 prefund below actual",
        "d": "Settlement shortfalls from gas cost math."
      },
      {
        "h": "/qa/crypto-evmdev-erc4337-aa10-sender-already-constructed.html",
        "t": "ERC-4337 AA10 sender already constructed",
        "d": "Another UserOperation construction error."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-mev-boost-relay-role-validator",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · MEV",
    "question": "What does MEV-Boost do for an Ethereum validator?",
    "shortQ": "MEV-Boost is sidecar software that connects a validator to trusted relays. Before proposing a block, the validator asks relays for the highest-paying block header, signs the best header and receives the full block from that relay. The validator earns the builder's payment (MEV) on top of consensus rewards, while the relay handles builder payment enforcement.",
    "title": "MEV-Boost: How a Validator Sells Block Space | AutoCat",
    "desc": "MEV-Boost lets Ethereum validators auction block space to builders through relays. The validator signs the best header and receives the block plus MEV payment in the block's fee recipient.",
    "keywords": "MEV-Boost, validator MEV, mev boost relay, ethereum validator block building, mev-boost proposer, builder payment validator",
    "lede": "Ethereum block production is slot-based: one validator proposes each block. Without MEV-Boost that validator builds the block locally and keeps priority fees. With MEV-Boost, the validator runs a sidecar that receives signed block headers bidding for its slot from relays connected to block builders. The highest valid bid wins, the validator signs the header, and receives the block body and payment.",
    "short": [
      {
        "b": "Validators outsource block building.",
        "t": "Relays present bids from builders; the validator chooses the highest paying block header."
      },
      {
        "b": "Payment comes in the block.",
        "t": "The builder's payment is a transaction to the validator's fee recipient inside the block."
      },
      {
        "b": "Relays enforce fairness.",
        "t": "The relay checks bids and delivers the block body; the validator trusts the relay to deliver a valid block."
      }
    ],
    "blocks": [
      {
        "h": "The MEV-Boost flow",
        "p": [
          "Builders assemble profitable blocks from the mempool and private order flow and send bids to relays. Relays verify the block and submit a signed header with the bid value to the validator's MEV-Boost client. MEV-Boost selects the highest bid and returns the signed blinded block to the relay, which publishes the full block and the payment transaction to the network. The validator's fee recipient receives the builder's payment."
        ],
        "table": {
          "head": [
            "Role",
            "Responsibility"
          ],
          "rows": [
            [
              "Validator / proposer",
              "Runs MEV-Boost sidecar, chooses the best bid, signs the block"
            ],
            [
              "Relay",
              "Verifies builder blocks, forwards bids, reveals block body and enforces payment"
            ],
            [
              "Builder",
              "Constructs block with MEV and includes payment to the fee recipient"
            ],
            [
              "MEV-Boost software",
              "Requests bids from multiple relays and selects the highest"
            ]
          ]
        }
      },
      {
        "h": "Rewards and risks",
        "p": [
          "MEV-Boost adds builder payments to normal staking rewards, often a significant share of validator income. Risks include relay outages or withholding (the validator may miss a slot if the chosen relay fails to reveal the body), centralization of block building around a few builders, and regulatory questions about certain MEV transactions. Running multiple relays and a fallback local builder mitigates availability risk."
        ]
      },
      {
        "h": "For stakers",
        "p": [
          "Staking pools and operators usually run MEV-Boost by default. The fee recipient address receives both priority fees and MEV payments; pools distribute these to stakers according to their rules. If you delegate stake, check whether the operator uses MEV-Boost and how MEV rewards are shared with delegators."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does MEV-Boost do?",
        "a": "It connects an Ethereum validator to relays that submit block headers from builders, letting the validator choose the highest-paying block and earn MEV."
      },
      {
        "q": "How does the validator get paid in MEV-Boost?",
        "a": "The builder includes a payment transaction to the validator's fee recipient inside the block; the payment is part of the block it receives."
      },
      {
        "q": "What happens if the relay fails to deliver the block body?",
        "a": "The validator may miss the slot's block proposal and lose rewards; running multiple relays and a local fallback reduces this risk."
      },
      {
        "q": "Do delegators share MEV-Boost rewards?",
        "a": "MEV payments go to the fee recipient configured by the operator, and pools share them with stakers according to their policies."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-pbs-proposer-builder-separation.html",
        "t": "Proposer-builder separation explained",
        "d": "The architecture behind MEV-Boost and relays."
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-builder-payment-proposer.html",
        "t": "Builder payment to the proposer",
        "d": "How the payment transaction enforces the bid."
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-relay-trust-header.html",
        "t": "Trust and blind block headers",
        "d": "Why the proposer signs a header without seeing the block body."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-pbs-proposer-builder-separation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · MEV",
    "question": "What is proposer-builder separation (PBS) on Ethereum?",
    "shortQ": "Proposer-builder separation splits block production into two roles: builders assemble the most profitable block from order flow and MEV, while proposers (validators) choose among bids and sign the block. In current Ethereum this happens off protocol through MEV-Boost and relays, with the proposer committing to a signed header before the builder reveals the block body.",
    "title": "Proposer-Builder Separation (PBS) Explained | AutoCat",
    "desc": "Proposer-builder separation divides Ethereum block building from proposing. Builders compete on bids, proposers sign the best header, and relays coordinate trust and payment.",
    "keywords": "proposer-builder separation, PBS ethereum, builder proposer separation explained, enshrined PBS, mev-boost pbs, block building market",
    "lede": "Block production has two parts: deciding which transactions go in and in what order (building), and signing the block as the slot's proposer (proposing). PBS separates these roles so that specialized builders compete to construct the most valuable block, and validators only select the highest bid. Since Ethereum's protocol does not natively support this auction yet, it is implemented through MEV-Boost and relays outside the protocol.",
    "short": [
      {
        "b": "Builders build, proposers choose.",
        "t": "Builders assemble blocks and bid; the validator proposer picks the best bid and signs."
      },
      {
        "b": "Implemented via relays today.",
        "t": "Current PBS uses MEV-Boost and relays rather than protocol-enforced rules."
      },
      {
        "b": "Enshrined PBS is a protocol goal.",
        "t": "Proposals exist to put PBS into the protocol to reduce trust in relays."
      }
    ],
    "blocks": [
      {
        "h": "Why separate the roles",
        "p": [
          "Building an optimal block requires sophisticated MEV search, order flow relationships and low-latency infrastructure. Proposing requires running a validator. PBS lets validators capture MEV value without becoming MEV experts, while builders compete, which can raise proposer revenue. It also aims to keep validators decentralized because running a validator no longer needs builder infrastructure."
        ],
        "table": {
          "head": [
            "Role",
            "Work",
            "Reward"
          ],
          "rows": [
            [
              "Builder",
              "Assemble block, include MEV and order flow, bid for slot",
              "Bid surplus minus payment"
            ],
            [
              "Relay",
              "Verify blocks, forward headers, reveal body",
              "Fees or grants from builders/ecosystem"
            ],
            [
              "Proposer / validator",
              "Select highest bid, sign block",
              "Consensus rewards plus builder payment"
            ]
          ]
        }
      },
      {
        "h": "Trust and criticism",
        "p": [
          "Today's PBS relies on relays as trusted intermediaries: the proposer signs a block header before seeing the body, trusting the relay to deliver the body and enforce payment. Critics point to relay and builder centralization, censorship risk from OFAC-compliant builders and relays, and the absence of protocol-level slashing for withheld blocks. Enshrined PBS proposals aim to move the auction into the protocol."
        ]
      },
      {
        "h": "Practical impact for users",
        "p": [
          "For everyday users PBS mostly changes transaction ordering and fee behavior: MEV extraction happens through builders' private order flow, relays publish blocks, and users can protect transactions with private RPCs or MEV sharing tools. Wallet and dApp developers should assume block building is competitive and that timing and slippage behavior depend on builder competition."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is proposer-builder separation?",
        "a": "A design where block builders construct blocks and bid for the slot, while the validator proposer only selects a bid and signs the block."
      },
      {
        "q": "Is PBS part of the Ethereum protocol?",
        "a": "Not yet. Current PBS is implemented outside the protocol through MEV-Boost and relays; enshrined PBS is under research."
      },
      {
        "q": "Why do relays exist in PBS?",
        "a": "They verify builder blocks, forward bids to proposers and reveal block bodies after the proposer signs, coordinating trust between builders and proposers."
      },
      {
        "q": "Does PBS affect stakers?",
        "a": "Yes. Staking operators use MEV-Boost to capture builder payments, and pools share these MEV rewards with delegators according to their policies."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-mev-boost-relay-role-validator.html",
        "t": "What MEV-Boost does for validators",
        "d": "The software implementing PBS for Ethereum validators today."
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-relay-trust-header.html",
        "t": "Relay trust and blind headers",
        "d": "Why the proposer signs a block header without seeing the body."
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-builder-payment-proposer.html",
        "t": "Builder payments to proposers",
        "d": "How the winning bid is paid on chain."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-mev-boost-relay-trust-header",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · MEV",
    "question": "Why does a validator trust a relay's block header in MEV-Boost?",
    "shortQ": "In MEV-Boost the validator receives only a block header and signs a blinded block before the relay reveals the body. The validator trusts the relay to deliver a valid block matching the header and containing the payment, because the header's block hash commits to the body. This is a trust trade-off: a misbehaving relay can cause a missed slot, so validators connect to several relays.",
    "title": "MEV-Boost Relays: Blind Block Headers and Trust | AutoCat",
    "desc": "MEV-Boost proposers sign blinded block headers before seeing the block body, trusting relays to reveal a matching valid block with payment. Block hash commitments limit relay abuse.",
    "keywords": "mev-boost blind block header, relay trust validator, blocks relay signed header, mev-boost relay withholding, blinded block proposer",
    "lede": "In a standard MEV-Boost block, the validator signs a header that commits to the block's body through its block hash, without seeing the transactions inside. The relay then publishes the full block. This blind signing protects the builder from the proposer stealing MEV, but it puts trust in the relay to deliver the body and not withhold it. The design balances these incentives with multiple relays, reputation and payment commitments.",
    "short": [
      {
        "b": "The proposer signs blind.",
        "t": "It signs a header's block hash without seeing the transactions in the block body."
      },
      {
        "b": "Hash commits to body.",
        "t": "The block hash in the header cryptographically fixes the block body and payment."
      },
      {
        "b": "Relays can withhold.",
        "t": "A failing or malicious relay could cause a missed slot, so validators use several relays."
      }
    ],
    "blocks": [
      {
        "h": "What the validator trusts and why",
        "p": [
          "The validator trusts that the relay verified the builder's block (valid transactions, correct parent, proper payment transaction to the fee recipient) and that the relay will reveal the matching body once the signed header is returned. If the relay goes offline after the signature, the proposer may not get the body in time and loses the block proposal for that slot; this is relay withholding risk."
        ],
        "table": {
          "head": [
            "Risk",
            "Mitigation"
          ],
          "rows": [
            [
              "Relay withholds body",
              "Use multiple relays; MEV-Boost picks the best among those available"
            ],
            [
              "Relay sends invalid bid",
              "Relays simulate and verify blocks before forwarding headers"
            ],
            [
              "Relay misses payment",
              "Payment is enforced by the block hash commitment and relay verification"
            ],
            [
              "Single relay centralization",
              "Validators connect to several relays and a local fallback builder"
            ]
          ]
        }
      },
      {
        "h": "Why the header is blind",
        "p": [
          "If the proposer could see the full block before signing, it could copy the transactions and build a competing block itself, stealing the builder's MEV. Blind signing prevents that: the proposer can only commit to a header value. The payment to the fee recipient is included in the block body and verified by the relay before bidding, so the proposer knows the bid amount from the header's transaction and value field."
        ]
      },
      {
        "h": "Real-world incidents and evolution",
        "p": [
          "Relay outages have caused missed slots, and late relay submissions have led to missed MEV. Some ecosystem efforts, including tighter relay monitoring and proposals for enshrined PBS or relay alternatives, aim to reduce trust. Operators should enable relay scoring in MEV-Boost and monitor relay health to avoid relying on a single relay."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the MEV-Boost proposer sign a block without seeing its body?",
        "a": "To prevent the proposer from stealing the builder's MEV by copying the transactions; the signed header commits only to the block hash."
      },
      {
        "q": "Can a relay steal funds from the proposer?",
        "a": "The payment transaction to the proposer is part of the body committed by the header hash, so the proposer gets paid if the valid block is revealed; the main risk is withholding or missing the slot."
      },
      {
        "q": "What happens if the relay does not reveal the block?",
        "a": "The validator may miss the proposal for that slot and lose rewards; connecting multiple relays reduces the risk."
      },
      {
        "q": "Does blind signing risk proposer orders?",
        "a": "No, the transactions are already built by the builder; the proposer commits to a header value without seeing their contents."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-mev-boost-relay-role-validator.html",
        "t": "MEV-Boost validator role",
        "d": "How the sidecar requests and selects relay bids."
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-builder-payment-proposer.html",
        "t": "Builder payments to the proposer",
        "d": "How the winning bid is settled inside the block."
      },
      {
        "h": "/qa/crypto-evmdev-pbs-proposer-builder-separation.html",
        "t": "Proposer-builder separation",
        "d": "The broader PBS architecture and its trust assumptions."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-mev-boost-builder-payment-proposer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · MEV",
    "question": "How does a block builder pay the proposer in MEV-Boost?",
    "shortQ": "The builder includes a transaction in the block that pays the proposer's fee recipient address, typically via priority fees or a direct transfer to the coinbase recipient. The relay simulates the block to verify the payment meets the bid before forwarding the header. When the proposer signs the header, the payment is locked inside the block committed by the header's block hash.",
    "title": "MEV-Boost: Builder Payments to the Proposer | AutoCat",
    "desc": "In MEV-Boost the winning builder pays the proposer through a transaction inside the block to the fee recipient. Relays verify the payment before forwarding the signed header bid.",
    "keywords": "mev-boost builder payment, proposer fee recipient payment, mev-boost bid value, builder block payment proposer, validator mev payment transaction",
    "lede": "In MEV-Boost the proposer does not sign a contract with the builder; the payment is part of the block itself. The builder sets the block's fee recipient to the proposer's registered address (via the builder's block header coinbase field) and includes a transaction that transfers the bid value to it, usually by paying high priority fees to coinbase at the end of the block. The relay checks this payment before bidding.",
    "short": [
      {
        "b": "Payment is inside the block.",
        "t": "The builder includes a transaction paying the proposer's fee recipient the agreed bid amount."
      },
      {
        "b": "Relay verifies the payment.",
        "t": "Before forwarding a bid, the relay simulates and checks that the payment meets the bid value."
      },
      {
        "b": "Header hash locks it in.",
        "t": "Once the proposer signs the header, the committed block contains the payment."
      }
    ],
    "blocks": [
      {
        "h": "How payment is enforced",
        "p": [
          "The proposer registers a fee recipient address with its validator client. Builders set the block coinbase to that address and add a payment transaction, often a direct transfer or priority fee payment, so the final transaction sends the bid value to the fee recipient. The relay runs the block, checks the payment against the bid value and forwards the header to MEV-Boost. The proposer does not need to trust the builder to e-transfer; it trusts the relay's check and the block hash commitment."
        ],
        "table": {
          "head": [
            "Step",
            "Who",
            "What happens"
          ],
          "rows": [
            [
              "Build block",
              "Builder",
              "Assembles MEV block with payment to proposer fee recipient"
            ],
            [
              "Verify and bid",
              "Relay",
              "Simulates block, verifies payment, forwards header with bid value"
            ],
            [
              "Select bid",
              "MEV-Boost",
              "Chooses highest valid bid across relays"
            ],
            [
              "Sign header",
              "Proposer",
              "Commits to block header and its block hash"
            ],
            [
              "Reveal and pay",
              "Relay / network",
              "Publishes block; payment transaction executes to fee recipient"
            ]
          ]
        }
      },
      {
        "h": "Where the money shows up",
        "p": [
          "The payment appears as an increase in the fee recipient address balance when the block executes, both from priority fees paid by MEV transactions and from the explicit payment transaction. Pools and operators track this against the block's bid value. If using a smoothing pool or mev-boost with relay monitoring, the fee recipient is set by the pool's contract."
        ]
      },
      {
        "h": "Failure cases",
        "p": [
          "If the relay's simulation is wrong or the builder sends an invalid block, the block can be missed. If the proposer's fee recipient is misconfigured (wrong address), payment goes to the wrong recipient even though the block is valid. Pools must ensure fee recipient addresses are correct in validator registrations because builders use the fee recipient from the registration, not an arbitrary address."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the proposer paid in MEV-Boost?",
        "a": "The builder includes a transaction paying the proposer's registered fee recipient address inside the block; the relay verifies the payment before bidding."
      },
      {
        "q": "Where is the fee recipient address configured?",
        "a": "The validator registration submits the fee recipient to relays; builders set the block coinbase to that address and pay it."
      },
      {
        "q": "Can the builder avoid paying after the proposer signs?",
        "a": "No. The signed header's block hash commits to the block body that includes the payment; a block without it does not match the header."
      },
      {
        "q": "What if the fee recipient is set to the wrong address?",
        "a": "The builder pays that wrong address in a valid block; the proposer still proposes but loses the payment, so verify registrations."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-mev-boost-relay-role-validator.html",
        "t": "MEV-Boost validator flow",
        "d": "How the proposer selects and signs the best bid."
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-relay-trust-header.html",
        "t": "Relay trust and blind headers",
        "d": "Why the header hash guarantees the payment is included."
      },
      {
        "h": "/qa/crypto-evmdev-pbs-proposer-builder-separation.html",
        "t": "Proposer-builder separation",
        "d": "The block building auction and roles behind builder payments."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-flashbots-protect-rpc-private-tx",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · MEV",
    "question": "How does the Flashbots Protect RPC hide a transaction from the mempool?",
    "shortQ": "When you set your wallet's RPC to Flashbots Protect, transactions are sent to Flashbots instead of the public mempool. They are forwarded privately to MEV-Boost builders, who include them in blocks without publicly exposing them, reducing sandwich and frontrunning attacks. Inclusion is not guaranteed and can be slower than public mempool broadcasting.",
    "title": "Flashbots Protect RPC: Private Transactions | AutoCat",
    "desc": "Flashbots Protect RPC sends transactions privately to builders instead of the public mempool, shielding them from frontrunning and sandwich attacks. Benefits, limits and trade-offs.",
    "keywords": "Flashbots Protect RPC, private transaction ethereum, hide transaction from mempool, flashbots protect, avoid sandwich attack rpc",
    "lede": "Public Ethereum transactions sit in the mempool where searchers can see and front-run them. Flashbots Protect is a custom RPC endpoint: when your wallet sends a transaction to it, Flashbots routes the transaction privately to builders rather than gossiping it publicly. Builders include it when profitable, so your swap executes without being visible to sandwich bots before inclusion.",
    "short": [
      {
        "b": "Not broadcast publicly.",
        "t": "Transactions sent to Protect skip the public mempool and go privately to builders."
      },
      {
        "b": "Less sandwich and frontrunning.",
        "t": "Searchers cannot see your pending swap to front-run or sandwich it."
      },
      {
        "b": "No inclusion guarantee.",
        "t": "If builders do not include it quickly, you may want to rebroadcast or wait; speed can be slower."
      }
    ],
    "blocks": [
      {
        "h": "Setting it up",
        "p": [
          "Add the Flashbots Protect RPC URL as a custom network RPC in your wallet, keeping the same chain ID so it is still Ethereum mainnet. Transactions signed from that wallet are sent to Protect. You can also use the Protect API directly from a script or bot by signing transactions and submitting them to the endpoint."
        ],
        "table": {
          "head": [
            "Feature",
            "Flashbots Protect"
          ],
          "rows": [
            [
              "Route",
              "Private to Flashbots builders"
            ],
            [
              "Public mempool exposure",
              "None by default"
            ],
            [
              "MEV protection",
              "Reduces frontrunning and sandwiching"
            ],
            [
              "Inclusion speed",
              "Usually next blocks but not guaranteed"
            ],
            [
              "Support",
              "Ethereum mainnet and some L2s"
            ]
          ]
        }
      },
      {
        "h": "Limitations and trade-offs",
        "p": [
          "Private order flow means transaction fees may be higher or inclusion slower if builders do not prioritize your transaction. If a transaction does not land, resending or switching to public may be needed, which exposes it. Some transactions (for example those relying on public mempool composition or contracts that need pending state) behave differently. Flashbots Protect also cannot protect against MEV that happens after your transaction lands."
        ]
      },
      {
        "h": "Alternatives",
        "p": [
          "MEV Blocker, MEV-Share and other private RPCs offer similar protection with different incentive models such as rebates. Some wallets have built-in MEV protection. For bots and advanced users, bundles via MEV-Boost relays or private transaction APIs provide more control over ordering and refunds."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Flashbots Protect prevent sandwich attacks?",
        "a": "It routes your transaction privately to builders instead of the public mempool, so searchers cannot see it before inclusion to front-run or sandwich it."
      },
      {
        "q": "Does Flashbots Protect guarantee my transaction lands?",
        "a": "No. Transactions are included if builders choose them; if not included promptly, you may need to resend or use another route."
      },
      {
        "q": "How do I use Flashbots Protect?",
        "a": "Set your wallet's custom RPC for Ethereum to the Flashbots Protect endpoint, or submit signed transactions to it programmatically."
      },
      {
        "q": "Is Flashbots Protect free?",
        "a": "Yes, it is a public good RPC; you still pay normal gas and any builder payment mechanics apply."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-mev-blocker-rpc-sandwich-protection.html",
        "t": "MEV Blocker RPC",
        "d": "Another private RPC with sandwich protection and rebates."
      },
      {
        "h": "/qa/crypto-evmdev-mev-share-order-flow-auction.html",
        "t": "MEV-Share order flow auction",
        "d": "Sharing transaction flow with searchers for a refund."
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-relay-role-validator.html",
        "t": "MEV-Boost and validators",
        "d": "How builders receive private transactions and include them in blocks."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-mev-blocker-rpc-sandwich-protection",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · MEV",
    "question": "How does MEV Blocker protect against sandwich attacks?",
    "shortQ": "MEV Blocker is a private RPC that sends your transactions to builders through an order flow auction so searchers cannot sandwich them in the public mempool. Instead of losing the MEV to bots, backrunning searchers bid and most of the profit is returned to you as a rebate. It protects pending transactions but does not guarantee faster inclusion.",
    "title": "MEV Blocker RPC: Rebates and Sandwich Protection | AutoCat",
    "desc": "MEV Blocker is a private RPC from CoW DAO that prevents sandwich attacks by routing transactions via an order flow auction and returning backrun profits to users as rebates.",
    "keywords": "MEV Blocker RPC, sandwich protection RPC, MEV rebate ethereum, Cow DAO MEV blocker, private transaction rpc",
    "lede": "MEV Blocker works like a private RPC: you set it as your wallet's network endpoint, and transactions go to a network of builders and searchers instead of the public mempool. Searchers can propose backruns that improve your execution, but they cannot front-run or sandwich your trade, and the bids they pay are returned to you as a rebate. It is run by CoW DAO and open source.",
    "short": [
      {
        "b": "No public mempool exposure.",
        "t": "Transactions are routed privately through MEV Blocker's order flow auction."
      },
      {
        "b": "Sandwich attacks blocked.",
        "t": "Searchers cannot front-run your swap because they never see it in the mempool."
      },
      {
        "b": "Backrun profits shared.",
        "t": "Valid backruns bid for inclusion and most of the bid is rebated to the user."
      }
    ],
    "blocks": [
      {
        "h": "How MEV Blocker differs from a basic private RPC",
        "p": [
          "A plain private RPC hides the transaction and gives the MEV value to builders. MEV Blocker auctions the right to backrun your transaction to searchers and returns the majority of the proceeds to you. This makes sandwiching unprofitable while compensating users for the unavoidable backrun MEV their trade creates."
        ],
        "table": {
          "head": [
            "Feature",
            "MEV Blocker"
          ],
          "rows": [
            [
              "Public mempool exposure",
              "None"
            ],
            [
              "Frontrun/sandwich protection",
              "Yes"
            ],
            [
              "Backrun MEV",
              "Auctioned and mostly rebated to the user"
            ],
            [
              "Inclusion",
              "Not guaranteed; standard builder inclusion"
            ],
            [
              "Chains",
              "Ethereum mainnet and supported rollups"
            ]
          ]
        }
      },
      {
        "h": "How to use it",
        "p": [
          "Add the MEV Blocker RPC URL as a custom RPC for Ethereum in your wallet, keeping the standard chain ID. Some wallets and apps integrate it as an option. Rebates are tracked by address and can be claimed through the MEV Blocker dashboard according to its current rules."
        ]
      },
      {
        "h": "Limits",
        "p": [
          "MEV Blocker cannot prevent someone from sandwiching your transaction if you broadcast it publicly through another route, so use it consistently for swaps. It also cannot protect against price movement or slippage unrelated to MEV. As with any private RPC, inclusion can occasionally be slower than the public mempool."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does MEV Blocker prevent sandwich attacks?",
        "a": "It routes transactions privately through an order flow auction instead of the public mempool, so sandwich bots never see the pending swap."
      },
      {
        "q": "How do I get rebates from MEV Blocker?",
        "a": "MEV Blocker auctions backrun rights and returns most proceeds to the sending address, claimable through its dashboard according to current rules."
      },
      {
        "q": "Is MEV Blocker free to use?",
        "a": "It is a free RPC; you pay normal gas and the service shares backrun revenue with users."
      },
      {
        "q": "Does MEV Blocker guarantee my transaction is included?",
        "a": "No. Inclusion still depends on builders; MEV Blocker focuses on protecting your order and sharing rebates."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-flashbots-protect-rpc-private-tx.html",
        "t": "Flashbots Protect RPC",
        "d": "Another private RPC that hides transactions from the mempool."
      },
      {
        "h": "/qa/crypto-evmdev-mev-share-order-flow-auction.html",
        "t": "MEV-Share order flow auctions",
        "d": "The auction concept behind sharing MEV with users."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-universal-router-too-little-received.html",
        "t": "Slippage reverts on swaps",
        "d": "Why slippage settings and sandwich protection work together."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-mev-share-order-flow-auction",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · MEV",
    "question": "What is MEV-Share and an order-flow auction?",
    "shortQ": "MEV-Share is a Flashbots protocol where users submit transactions with privacy hints to an order flow auction. Searchers see only the hints and bid to include backruns or arbitrage around the transaction, and the resulting MEV is shared back with the user and validator. An order flow auction turns the MEV your transaction creates into a rebate instead of a loss to bots.",
    "title": "MEV-Share: Order Flow Auctions Explained | AutoCat",
    "desc": "MEV-Share is Flashbots' order flow auction where users submit transactions with hints and searchers bid for backrun rights, sharing MEV with the user and block proposer.",
    "keywords": "MEV-Share, order flow auction, Flashbots MEV-Share hints, OFA ethereum, mev rebate user transaction",
    "lede": "Every transaction can create MEV opportunities, such as arbitrage after your swap moves a pool price. In a public mempool others capture that value. An order flow auction changes the default: the user submits their transaction with optional hints describing its effects, searchers compete with bids to build bundles that include the user's transaction, and a share of the payment is returned to the user through MEV-Share's refund mechanics.",
    "short": [
      {
        "b": "Users submit transactions with hints.",
        "t": "Hints reveal only selected details, enough for searchers to bid without exposing the whole transaction."
      },
      {
        "b": "Searchers bid to backrun.",
        "t": "They compete to include the user's transaction in profitable bundles."
      },
      {
        "b": "MEV is shared back.",
        "t": "Part of the searcher payment goes to the user and validator rather than only bots."
      }
    ],
    "blocks": [
      {
        "h": "How hints and bids work",
        "p": [
          "A hint is a partial description of your transaction: for example, logs that will be emitted, the pool or asset involved, or the calldata. Searchers use hints to estimate MEV without seeing who signed the transaction or all of its fields. They submit bundles (searcher transaction plus a backrun) to MEV-Boost relays, and the auction selects the highest value. The bundle payment can be configured to refund a portion to the user."
        ],
        "table": {
          "head": [
            "Component",
            "Role"
          ],
          "rows": [
            [
              "User",
              "Sends transaction with hints and optional refund settings"
            ],
            [
              "Matchmaker",
              "Collects hints, sends to searchers, receives bids"
            ],
            [
              "Searchers",
              "Build backrun bundles and bid for inclusion"
            ],
            [
              "Relay / builder",
              "Includes the winning bundle in a block"
            ],
            [
              "MEV-Share contract",
              "Distributes refund share to the user"
            ]
          ]
        }
      },
      {
        "h": "Why use it",
        "p": [
          "MEV-Share gives users a share of the MEV their trades generate, and privacy hints protect them from frontrunning and sandwiching while still allowing beneficial backruns. Integrators can enable refunds through SDK settings, and apps can offer MEV-protected transactions as a default without running their own searcher infrastructure."
        ]
      },
      {
        "h": "Design considerations",
        "p": [
          "Hints must be chosen carefully: more detail attracts higher bids but could reveal information useful to frontrunners if not structured correctly. MEV-Share only covers transactions submitted through its endpoint; it cannot capture MEV from public mempool transactions. Refund distribution depends on the current contract and settings, so read the latest Flashbots documentation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is MEV-Share?",
        "a": "A Flashbots system where users submit transactions with hints to an order flow auction and receive a share of the MEV searchers pay."
      },
      {
        "q": "What are hints in MEV-Share?",
        "a": "Partial transaction details, such as logs or pool addresses, shared with searchers so they can bid without seeing the full transaction."
      },
      {
        "q": "Does MEV-Share protect against sandwich attacks?",
        "a": "Yes. Searchers do not get the full transaction before inclusion and bids are structured as backruns, so frontrunning is not possible."
      },
      {
        "q": "Is MEV-Share only for developers?",
        "a": "No. Users can access it through supported wallets and RPCs, and developers can integrate it with the Flashbots SDK."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-flashbots-protect-rpc-private-tx.html",
        "t": "Flashbots Protect RPC",
        "d": "The private RPC route that avoids public mempool exposure."
      },
      {
        "h": "/qa/crypto-evmdev-mev-blocker-rpc-sandwich-protection.html",
        "t": "MEV Blocker RPC",
        "d": "Another order flow auction with rebates for users."
      },
      {
        "h": "/qa/crypto-evmdev-mev-boost-relay-role-validator.html",
        "t": "MEV-Boost relays",
        "d": "How bundles and blocks reach validators."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-l2-mev-sequencer-ordering",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · MEV",
    "question": "Is there MEV on Ethereum L2s, and how does sequencer ordering create it?",
    "shortQ": "Yes. L2 transactions are ordered by a sequencer, typically first-come-first-served with some priority fee influence, so those who arrive first or pay priority can front-run others. Activity concentrates on L2s with popular DEXes, creating sandwich and arbitrage opportunities, though the sequencer model and shorter block times change the dynamics. Some L2s explore fair ordering or encrypted mempools to reduce it.",
    "title": "L2 MEV: Sequencer Ordering and Priority Fees | AutoCat",
    "desc": "L2 sequencers order transactions, creating sandwich, arbitrage and liquidation MEV on deep DEX liquidity. See how ordering, priority fees and faster blocks change the economics.",
    "keywords": "L2 MEV, sequencer ordering MEV, arbitrum optimism MEV, L2 sandwich attack, priority fee L2 ordering, fair sequencing enshrined",
    "lede": "On rollups and L2s, a sequencer receives user transactions and commits them in an order to the L2 chain and to the L1 for settlement. Because the sequencer decides ordering, it can theoretically extract MEV and some ordering pressure exists among users and searchers. L2 block times are fast and fees are low, which lowers the profit per attack but also makes bots operate at higher frequency on active DEXes.",
    "short": [
      {
        "b": "Sequencer controls ordering.",
        "t": "The L2 sequencer orders transactions; first-come-first-served is common, with priority tips possible."
      },
      {
        "b": "MEV still exists.",
        "t": "Sandwiching, arbitrage and liquidation opportunities occur where liquidity is deep, especially on popular DEXes."
      },
      {
        "b": "Faster and cheaper, but not immune.",
        "t": "Short block times and low fees change economics; some L2s are researching fair ordering and encrypted mempools."
      }
    ],
    "blocks": [
      {
        "h": "How sequencer ordering creates MEV",
        "p": [
          "If the sequencer orders transactions by arrival time, bots watch the sequencer feed or mempool and get their frontrun transaction in before a victim's transaction. Some sequencers offer priority ordering or a time boost auction where users can bid for earlier inclusion. The sequencer also has an inherent advantage if it can reorder or insert its own transactions, which is why decentralization of sequencers is an active area."
        ],
        "table": {
          "head": [
            "L2 aspect",
            "Effect on MEV"
          ],
          "rows": [
            [
              "First-come-first-served ordering",
              "Latency race to front-run trades"
            ],
            [
              "Priority/time boost auctions",
              "Explicit fee for earlier ordering"
            ],
            [
              "Fast blocks",
              "Less time for public mempool frontrunning on some L2s"
            ],
            [
              "Sequencer centralization",
              "Operator could extract or reorder"
            ],
            [
              "L1 settlement costs",
              "Affects bundle economics for searchers"
            ]
          ]
        }
      },
      {
        "h": "Trade-offs for users",
        "p": [
          "L2 MEV tends to be smaller per trade because fees are low and block times fast, but slippage still matters on large swaps in thin pools. Searchers may backrun or arbitrage rather than sandwich when the L2 has fast sequencing and private order flow. Protection options include low slippage settings, private RPCs where available and routing through aggregators that optimize execution."
        ]
      },
      {
        "h": "What L2s are doing",
        "p": [
          "Projects are exploring fair ordering, threshold encryption of mempool transactions, sequencer decentralization and shared sequencer networks. Some L2s sell ordering rights via time boost auctions and use the revenue for their ecosystem. If you build on an L2, check its current sequencing policy and any ordering auctions because they change the MEV landscape."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there MEV on Ethereum L2s?",
        "a": "Yes. Sequencing order, latency races and deep DEX liquidity create sandwich, arbitrage and liquidation MEV on L2s, though the economics differ from L1."
      },
      {
        "q": "Who orders transactions on an L2?",
        "a": "A sequencer operated by the L2 project orders transactions and batches them for L1 settlement; some use first-come ordering or time boost auctions."
      },
      {
        "q": "Can users protect L2 transactions from MEV?",
        "a": "Using tight slippage, private RPCs where supported and smart routing helps; some L2s are researching encrypted mempools and fair ordering."
      },
      {
        "q": "Are L2 transactions cheaper because of less MEV?",
        "a": "L2 fees are low due to cheaper data and execution, not because MEV is absent; ordering and slippage still matter for large trades."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-mev-blocker-rpc-sandwich-protection.html",
        "t": "MEV Blocker sandwich protection",
        "d": "Private RPC approaches to avoid sandwiching on EVM chains."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-jit-liquidity-mev.html",
        "t": "Uniswap V3 JIT liquidity MEV",
        "d": "Another form of MEV that can appear on L2 DEXes."
      },
      {
        "h": "/qa/crypto-evmdev-flashbots-protect-rpc-private-tx.html",
        "t": "Flashbots Protect RPC",
        "d": "Private transaction routing available on supported networks."
      }
    ]
  },
  {
    "slug": "crypto-evmdev-uniswap-v3-jit-liquidity-mev",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "EVM · MEV",
    "question": "What is JIT (just-in-time) liquidity on Uniswap V3?",
    "shortQ": "Just-in-time liquidity is a strategy where a liquidity provider adds concentrated liquidity in the same block just before a large swap and removes it immediately after, capturing most of the swap fees while the position is active. It is formed as part of a block bundle, often by the block builder, and takes fees that existing LPs would otherwise earn, so it is treated as a form of MEV.",
    "title": "Uniswap V3 JIT Liquidity: A Form of MEV | AutoCat",
    "desc": "JIT liquidity means adding a concentrated Uniswap V3 position right before a large swap and removing it after, capturing the swap fees. It is MEV extracted inside block bundles.",
    "keywords": "JIT liquidity MEV, just in time liquidity uniswap v3, sandwich alternative LP MEV, concentrated liquidity fee capture, uniswap v3 JIT",
    "lede": "Uniswap V3 concentrated positions can be minted and burned in a single block. A JIT provider uses that flexibility and a builder bundle to place a narrow range around the current price right before a large swap, collect the fee on that swap, and burn the position in the same block. It provides real liquidity for that trade, so it is not an outright theft, but it crowds out passive LPs and is considered an MEV strategy.",
    "short": [
      {
        "b": "Liquidity only for one swap.",
        "t": "The LP mints a tight range before a large trade and burns it right after, all in one block."
      },
      {
        "b": "It captures the swap fees.",
        "t": "Active LPs lose the fees on that trade to the JIT provider."
      },
      {
        "b": "Executed via block bundles.",
        "t": "Searchers or builders order mint, swap and burn together in a block."
      }
    ],
    "blocks": [
      {
        "h": "How a JIT attack is structured",
        "p": [
          "A searcher sees a large pending swap and builds a bundle: mint a concentrated position around the current price, include the user's swap so the fee goes to that new position, then burn the position and collect fees and principal in the same block. The user may get a slightly better price due to added depth, while existing LPs miss the fees. Builders often capture this opportunity themselves or through searchers."
        ],
        "table": {
          "head": [
            "Participant",
            "Outcome"
          ],
          "rows": [
            [
              "JIT provider",
              "Earns swap fees on a large trade with little capital at risk"
            ],
            [
              "Passive LP",
              "Loses the fee income on that swap"
            ],
            [
              "Trader",
              "Often receives better execution due to added depth"
            ],
            [
              "Existing LPs in range",
              "Share fees only on the remaining volume"
            ]
          ]
        }
      },
      {
        "h": "Is JIT malicious?",
        "p": [
          "Unlike sandwiching, JIT liquidity does not worsen the trader's execution; it competes on fees for order flow and may improve price impact. However it is rent extraction from passive LPs and depends on being included in a block by a builder, so it is analyzed as part of MEV. Some protocols experiment with dynamic fees or auction mechanisms to reduce it."
        ]
      },
      {
        "h": "How LPs can respond",
        "p": [
          "Passive LPs on pairs with large frequent trades face more JIT competition. Choosing ranges, pools with fee tiers or protocols with dynamic fees can help. For traders, JIT is generally beneficial for execution; for LPs, understanding that fee income is shared with JIT providers in the same block avoids surprise at lower realized fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is JIT liquidity in Uniswap V3?",
        "a": "Adding a concentrated liquidity position just before a large swap and removing it right after, capturing the swap fee in the same block."
      },
      {
        "q": "Is JIT liquidity bad for traders?",
        "a": "Usually not; it adds liquidity at swap time and can improve price impact. It mainly reduces fee income for passive LPs."
      },
      {
        "q": "Why is it considered MEV?",
        "a": "It relies on block builders ordering mint, swap and burn in one bundle and extracts value from the order flow at the expense of existing LPs."
      },
      {
        "q": "How can liquidity providers reduce JIT competition?",
        "a": "Use fee structures that adapt to order flow, choose pools with more suitable fee tiers and monitor how much of the volume is captured by JIT positions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-pbs-proposer-builder-separation.html",
        "t": "Proposer-builder separation",
        "d": "Why block builders can order bundles that enable JIT liquidity."
      },
      {
        "h": "/qa/crypto-evmdev-l2-mev-sequencer-ordering.html",
        "t": "L2 MEV and sequencer ordering",
        "d": "How JIT and other MEV patterns appear on L2 DEXes."
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-tick-out-of-bounds.html",
        "t": "Uniswap V3 ticks and ranges",
        "d": "How concentrated liquidity positions define narrow ranges for JIT trades."
      }
    ]
  }
];
