#!/usr/bin/env node
/* =====================================================================
   Batch 48 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000 for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch39/batch40.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-metamask-siwe-sign-in-message",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "What is a Sign-In with Ethereum (SIWE) message and is it safe to sign?",
    "shortQ": "Sign-In with Ethereum (EIP-4361) is a standard message format a website asks you to sign to prove you control a wallet address without a password: it includes the domain, your address, a statement, URI, version, chain ID, nonce and issued-at time. The signature costs no gas and doesn't move funds, but a SIWE prompt should match the site's domain and purpose; signing a SIWE message does not grant token approvals or transactions, so if the prompt asks for a transaction or approval, it is not a plain login.",
    "title": "Sign-In with Ethereum (EIP-4361): SIWE Message Fields | AutoCat",
    "desc": "Sign-In with Ethereum (EIP-4361) is a standard message format a website asks you to sign to prove you control a wallet address without a password: it includes the domain, your address, a statement,…",
    "keywords": "crypto metamask siwe sign in, wallet · metamask & rabby, what is a sign-in with ethereum (siwe) message and is it safe to sign",
    "lede": "SIWE uses personal_sign over a structured plain-text message; the server verifies the signature and nonce to create a session.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Sign-In with Ethereum (EIP-4361) is a standard message format a website asks you to sign to prove you control a wallet address without a password: it includes the domain, your address, a statement, URI, version, chain ID, nonce and issued-at time."
      },
      {
        "b": "Most common cause.",
        "t": "A SIWE-looking message with an approval or transaction attached is signed without checking."
      },
      {
        "b": "The fix.",
        "t": "Read the domain, URI and statement before signing."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "SIWE uses personal_sign over a structured plain-text message; the server verifies the signature and nonce to create a session."
        ],
        "code": {
          "lines": [
            "example.site wants you to sign in with your Ethereum account:",
            "0xabc...",
            "Statement...",
            "URI: example.site (the site's origin)",
            "Version: 1",
            "Chain ID: 1",
            "Nonce: 8x2k...",
            "Issued At: ..."
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A SIWE-looking message with an approval or transaction attached is signed without checking.",
          "The domain in the message differs from the site's actual domain.",
          "The signed message is reused/replayed elsewhere because the nonce isn't single-use."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the domain, URI and statement before signing.",
          "Confirm wallet popups show 'Signature request' not a transaction.",
          "Log out by revoking sessions on the site if a message was suspicious."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Sign-In with Ethereum (SIWE) message and is it safe to sign?",
        "a": "Sign-In with Ethereum (EIP-4361) is a standard message format a website asks you to sign to prove you control a wallet address without a password: it includes the domain, your address, a statement, URI, version, chain ID, nonce and issued-at time. The signature costs no gas and doesn't move funds, but a SIWE prompt should match the site's domain and purpose; signing a SIWE message does not grant token approvals or transactions, so if the prompt asks for a transaction or approval, it is not a plain login."
      },
      {
        "q": "Does signing a SIWE message cost gas?",
        "a": "No. Signing a SIWE message is an off-chain signature and costs no gas; it only proves you control the address to that site."
      },
      {
        "q": "Can a SIWE signature drain my wallet?",
        "a": "A pure SIWE message cannot move funds or approvals; but phishing sites can show a fake SIWE then request a harmful signature or tx."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rabby-wallet-simulation-mismatch.html",
        "t": "Why does Rabby's simulation show a different result from what happens on-chain?",
        "d": "Rabby runs an eth_call against the latest block, so a transaction that lands later, reads block data, or interacts with a proxy or fee…"
      },
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
        "d": "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance…"
      }
    ]
  },
  {
    "slug": "crypto-metamask-multiple-secret-recovery-phrases",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "Can MetaMask hold more than one secret recovery phrase?",
    "shortQ": "MetaMask supports multiple Secret Recovery Phrases (SRPs) in one installation: the original SRP creates the first set of accounts, and you can add another SRP via Settings → Security → Secret Recovery Phrase (multiple SRPs) and import its accounts. Each SRP is independent and needs its own backup; the vault password encrypts all of them locally. Losing one SRP's words means losing the accounts derived from it even if the others are fine.",
    "title": "MetaMask Multiple SRPs: Import and Manage Several Seed Phrases | AutoCat",
    "desc": "MetaMask supports multiple Secret Recovery Phrases (SRPs) in one installation: the original SRP creates the first set of accounts, and you can add another SRP via Settings → Security → Secret…",
    "keywords": "crypto metamask multiple secret recovery, wallet · metamask & rabby, can metamask hold more than one secret recovery phrase",
    "lede": "Each SRP is a separate BIP-32 seed; MetaMask stores multiple encrypted seeds in its vault and derives accounts per seed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "MetaMask supports multiple Secret Recovery Phrases (SRPs) in one installation: the original SRP creates the first set of accounts, and you can add another SRP via Settings → Security → Secret Recovery Phrase (multiple SRPs) and import its accounts."
      },
      {
        "b": "Most common cause.",
        "t": "The first SRP is assumed to back up all accounts; each additional SRP needs its own backup."
      },
      {
        "b": "The fix.",
        "t": "Back up each SRP separately and label which accounts come from it."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Each SRP is a separate BIP-32 seed; MetaMask stores multiple encrypted seeds in its vault and derives accounts per seed."
        ],
        "code": {
          "lines": [
            "// Settings -> Security -> Secret Recovery Phrase -> Add another SRP",
            "// accounts per SRP: 'Account 1', 'Account 2' ...",
            "// each SRP backed up separately"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The first SRP is assumed to back up all accounts; each additional SRP needs its own backup.",
          "Accounts are confused between SRPs and funds are sent to the wrong address.",
          "The SRP is shared with a 'support' person to fix something."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Back up each SRP separately and label which accounts come from it.",
          "Use a hardware wallet for the main SRP.",
          "Never share any SRP with anyone."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can MetaMask hold more than one secret recovery phrase?",
        "a": "MetaMask supports multiple Secret Recovery Phrases (SRPs) in one installation: the original SRP creates the first set of accounts, and you can add another SRP via Settings → Security → Secret Recovery Phrase (multiple SRPs) and import its accounts. Each SRP is independent and needs its own backup; the vault password encrypts all of them locally. Losing one SRP's words means losing the accounts derived from it even if the others are fine."
      },
      {
        "q": "Does importing an SRP in MetaMask affect other wallets?",
        "a": "No. Importing another SRP only affects that MetaMask installation; other wallets and devices keep their own accounts until you import it there."
      },
      {
        "q": "Can I remove an SRP?",
        "a": "Yes, you can remove imported accounts/SRPs from the UI; the funds stay on-chain and can be re-imported with the SRP."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-token-not-showing-import.html",
        "t": "How do I add a token to MetaMask that isn't showing?",
        "d": "Switch to the token's network and import its contract in Manage Tokens"
      },
      {
        "h": "/qa/crypto-metamask-portfolio-bridge-pending.html",
        "t": "Why is my MetaMask Portfolio bridge still pending, and what can I do?",
        "d": "MetaMask Portfolio's bridge is an aggregator quote over third-party bridges; a pending status means a step on the source chain has not…"
      }
    ]
  },
  {
    "slug": "crypto-metamask-smart-account-eip7702",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "What is a MetaMask Smart Account and how does EIP-7702 upgrade work?",
    "shortQ": "MetaMask's Smart Account feature uses EIP-7702 to let an existing EOA (your normal MetaMask address) delegate its code to a smart account contract, enabling features like batching, gas sponsorship (paymasters) and passkey/social recovery without changing your address. The upgrade is a signed EIP-7702 authorization tuple that sets a delegation designator for your account; revoking it means signing a new authorization to the zero address. Once delegated, your account's behavior depends on the smart account code.",
    "title": "MetaMask Smart Account: EIP-7702 Delegation for EOAs | AutoCat",
    "desc": "MetaMask's Smart Account feature uses EIP-7702 to let an existing EOA (your normal MetaMask address) delegate its code to a smart account contract, enabling features like batching, gas sponsorship…",
    "keywords": "crypto metamask smart account eip7702, wallet · metamask & rabby, what is a metamask smart account and how does eip-7702 upgrade work",
    "lede": "EIP-7702 adds an authorization list to type 4 transactions: the account's code is set to 0xef0100 || delegate address, so calls to the EOA execute the delegate's code.",
    "short": [
      {
        "b": "The short answer.",
        "t": "MetaMask's Smart Account feature uses EIP-7702 to let an existing EOA (your normal MetaMask address) delegate its code to a smart account contract, enabling features like batching, gas sponsorship (paymasters) and passkey/social recovery without changing your address."
      },
      {
        "b": "Most common cause.",
        "t": "Delegating is assumed irreversible; you can revoke by authorizing the zero address."
      },
      {
        "b": "The fix.",
        "t": "Only sign EIP-7702 authorizations from the official wallet UI you trust."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "EIP-7702 adds an authorization list to type 4 transactions: the account's code is set to 0xef0100 || delegate address, so calls to the EOA execute the delegate's code."
        ],
        "code": {
          "lines": [
            "// EIP-7702 delegation",
            "address code = 0xef0100 || delegate",
            "// authorization tuple signed by the EOA",
            "// revoke: authorize zero delegate",
            "// features: batch, paymaster, passkey"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Delegating is assumed irreversible; you can revoke by authorizing the zero address.",
          "A malicious site gets an EIP-7702 authorization signed and takes control of the account.",
          "The smart account upgrade is assumed to change the address; the address stays the same."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Only sign EIP-7702 authorizations from the official wallet UI you trust.",
          "Check the delegate contract address in the prompt.",
          "Understand how to revoke the delegation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a MetaMask Smart Account and how does EIP-7702 upgrade work?",
        "a": "MetaMask's Smart Account feature uses EIP-7702 to let an existing EOA (your normal MetaMask address) delegate its code to a smart account contract, enabling features like batching, gas sponsorship (paymasters) and passkey/social recovery without changing your address. The upgrade is a signed EIP-7702 authorization tuple that sets a delegation designator for your account; revoking it means signing a new authorization to the zero address. Once delegated, your account's behavior depends on the smart account code."
      },
      {
        "q": "Does my address change with a smart account?",
        "a": "No. EIP-7702 keeps the same address and balance; it only sets delegation code on the account so calls execute the smart account logic."
      },
      {
        "q": "Is EIP-7702 safe?",
        "a": "It adds features but also risk: a malicious delegation can drain the account, so verify what you authorize."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      },
      {
        "h": "/qa/crypto-metamask-unrecognized-chain-id.html",
        "t": "How do I fix “Unrecognized chain ID” in MetaMask?",
        "d": "The network is not added to MetaMask, or its chain ID does not match its RPC"
      }
    ]
  },
  {
    "slug": "crypto-metamask-swap-slippage-settings",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "How do I set slippage for a MetaMask swap and what is safe?",
    "shortQ": "MetaMask's swap has a slippage setting (often defaulting to 0.5% or 3% depending on the token's volatility/tax flags) that defines the minimum amount received before the swap reverts. A low slippage (0.5-1%) protects against MEV/sandwich but may fail in volatile or low-liquidity tokens; a high slippage (5%+) makes you an easy sandwich target. For tokens with transfer taxes, MetaMask may raise slippage automatically; check the quote and the minimum received before confirming.",
    "title": "MetaMask Swap Slippage: Default, Custom and Max Settings | AutoCat",
    "desc": "MetaMask's swap has a slippage setting (often defaulting to 0.5% or 3% depending on the token's volatility/tax flags) that defines the minimum amount received before the swap reverts.",
    "keywords": "crypto metamask swap slippage settings, wallet · metamask & rabby, how do i set slippage for a metamask swap and what is safe",
    "lede": "Slippage is enforced as amountOutMinimum in the swap router call; the aggregator's quote and route determine the price impact separately.",
    "short": [
      {
        "b": "The short answer.",
        "t": "MetaMask's swap has a slippage setting (often defaulting to 0.5% or 3% depending on the token's volatility/tax flags) that defines the minimum amount received before the swap reverts."
      },
      {
        "b": "Most common cause.",
        "t": "Slippage is set to 10-50% to force a trade and a sandwich takes the difference."
      },
      {
        "b": "The fix.",
        "t": "Keep slippage at 0.5-1% for liquid pairs, 1-2% for volatile ones."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Slippage is enforced as amountOutMinimum in the swap router call; the aggregator's quote and route determine the price impact separately."
        ],
        "code": {
          "lines": [
            "// swap settings",
            "slippage: 0.5% / 1% / 2% / 3% / custom",
            "minReceived = quotedOut * (1 - slippage)",
            "// high tax token -> auto higher slippage"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Slippage is set to 10-50% to force a trade and a sandwich takes the difference.",
          "Slippage is set to 0.1% and volatile pairs fail repeatedly.",
          "Price impact is confused with slippage."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep slippage at 0.5-1% for liquid pairs, 1-2% for volatile ones.",
          "Check price impact and route before confirming.",
          "For tax tokens, understand the tax before raising slippage."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set slippage for a MetaMask swap and what is safe?",
        "a": "MetaMask's swap has a slippage setting (often defaulting to 0.5% or 3% depending on the token's volatility/tax flags) that defines the minimum amount received before the swap reverts. A low slippage (0.5-1%) protects against MEV/sandwich but may fail in volatile or low-liquidity tokens; a high slippage (5%+) makes you an easy sandwich target. For tokens with transfer taxes, MetaMask may raise slippage automatically; check the quote and the minimum received before confirming."
      },
      {
        "q": "What happens if a swap fails due to slippage?",
        "a": "The transaction reverts and you pay gas only (the trade doesn't happen)."
      },
      {
        "q": "Does higher slippage mean more profit?",
        "a": "No; it just accepts a worse price, increasing loss to MEV or price impact."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-execution-reverted.html",
        "t": "What does “execution reverted” mean in MetaMask?",
        "d": "The contract rejected the call; the reason is in the revert data"
      },
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
        "d": "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance…"
      }
    ]
  },
  {
    "slug": "crypto-metamask-bridge-fee-route",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "Why does the MetaMask Bridge quote include several fees?",
    "shortQ": "The MetaMask Bridge (Portfolio Bridge) routes a cross-chain transfer through third-party bridge providers and shows a breakdown: the gas/network fee on the source chain, the bridge/protocol fee charged by the provider, slippage on the bridge swap, and sometimes a destination gas fee or relayer fee. The final amount received is net of these. MetaMask compares routes; a quote can change as liquidity/fees update, so check the final 'receive' amount before confirming.",
    "title": "MetaMask Bridge Fees: Network, Bridge and Slippage Costs | AutoCat",
    "desc": "The MetaMask Bridge (Portfolio Bridge) routes a cross-chain transfer through third-party bridge providers and shows a breakdown: the gas/network fee on the source chain, the bridge/protocol fee…",
    "keywords": "crypto metamask bridge fee route, wallet · metamask & rabby, why does the metamask bridge quote include several fees",
    "lede": "Bridge aggregators quote routes across multiple protocols; each route has its own fee structure and delivery time, and the cheapest is not always the fastest.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The MetaMask Bridge (Portfolio Bridge) routes a cross-chain transfer through third-party bridge providers and shows a breakdown: the gas/network fee on the source chain, the bridge/protocol fee charged by the provider, slippage on the bridge swap, and sometimes a destination gas fee or relayer fee."
      },
      {
        "b": "Most common cause.",
        "t": "The quoted amount is assumed to be received exactly; fees and slippage reduce it."
      },
      {
        "b": "The fix.",
        "t": "Compare 'you receive' across routes and check the fee breakdown."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Bridge aggregators quote routes across multiple protocols; each route has its own fee structure and delivery time, and the cheapest is not always the fastest."
        ],
        "code": {
          "lines": [
            "// fee breakdown",
            "network fee (source chain gas)",
            "bridge fee (provider % + fixed)",
            "slippage / price impact",
            "// final receive amount = amount - fees"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The quoted amount is assumed to be received exactly; fees and slippage reduce it.",
          "The destination chain gas is ignored when the route needs it.",
          "The route is assumed instant; some routes take minutes."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare 'you receive' across routes and check the fee breakdown.",
          "Same-chain swaps are usually cheaper than bridging.",
          "Verify the destination token address and chain."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the MetaMask Bridge quote include several fees?",
        "a": "The MetaMask Bridge (Portfolio Bridge) routes a cross-chain transfer through third-party bridge providers and shows a breakdown: the gas/network fee on the source chain, the bridge/protocol fee charged by the provider, slippage on the bridge swap, and sometimes a destination gas fee or relayer fee. The final amount received is net of these. MetaMask compares routes; a quote can change as liquidity/fees update, so check the final 'receive' amount before confirming."
      },
      {
        "q": "Is the MetaMask Bridge a bridge itself?",
        "a": "It's an aggregator that routes through partners (e.g., Squid and bridge protocols)."
      },
      {
        "q": "Can a bridge transfer fail mid-way?",
        "a": "Source transactions can fail/revert; destination delivery depends on the bridge's relayer, and stuck transfers need the bridge's explorer to track."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
        "d": "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance…"
      },
      {
        "h": "/qa/crypto-metamask-pending-transaction-cancel-nonce.html",
        "t": "How do I cancel or speed up a stuck pending MetaMask transaction?",
        "d": "Replace it with a new transaction using the same nonce and a higher gas fee, or a 0-value transfer to yourself to cancel"
      }
    ]
  },
  {
    "slug": "crypto-metamask-hardware-wallet-wrong-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "Why does MetaMask show different addresses for my Ledger/Trezor than Ledger Live?",
    "shortQ": "The same hardware wallet seed derives different addresses depending on the derivation path. Ledger Live uses m/44'/60'/0'/0/i, while older MetaMask/MEW paths use m/44'/60'/0'/i (or m/44'/60'/0'/0/0 vs Legacy). When connecting in MetaMask you choose 'Ledger Live' or 'Legacy' account paths; the wrong choice shows different addresses and zero balances. Select the same path the wallet was originally used with or add accounts from the other path.",
    "title": "MetaMask Hardware Wallet Address: Derivation Path Mismatch | AutoCat",
    "desc": "The same hardware wallet seed derives different addresses depending on the derivation path.",
    "keywords": "crypto metamask hardware wallet wrong, wallet · metamask & rabby, why does metamask show different addresses for my ledger/trezor than ledger live",
    "lede": "BIP-44 derivation paths determine which child keys are shown; MetaMask's hardware wallet flow lets you pick between Ledger Live and legacy paths.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The same hardware wallet seed derives different addresses depending on the derivation path."
      },
      {
        "b": "Most common cause.",
        "t": "Addresses differ and the user thinks the hardware wallet is reset or empty."
      },
      {
        "b": "The fix.",
        "t": "Use 'Add hardware wallet' and select the right derivation path/account index."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "BIP-44 derivation paths determine which child keys are shown; MetaMask's hardware wallet flow lets you pick between Ledger Live and legacy paths."
        ],
        "code": {
          "lines": [
            "Ledger Live: m/44'/60'/0'/0/i",
            "Legacy MEW/old: m/44'/60'/0'/i",
            "// MetaMask: Add hardware wallet -> Select an account -> choose path",
            "// Trezor: same BIP44 path usually m/44'/60'/0'/0/i"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Addresses differ and the user thinks the hardware wallet is reset or empty.",
          "The hardware wallet is imported as a new seed in MetaMask instead of 'Add hardware wallet'.",
          "The wrong account index is selected in the list."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use 'Add hardware wallet' and select the right derivation path/account index.",
          "Compare with the address shown in Ledger Live.",
          "Send a small test transaction if unsure."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does MetaMask show different addresses for my Ledger/Trezor than Ledger Live?",
        "a": "The same hardware wallet seed derives different addresses depending on the derivation path. Ledger Live uses m/44'/60'/0'/0/i, while older MetaMask/MEW paths use m/44'/60'/0'/i (or m/44'/60'/0'/0/0 vs Legacy). When connecting in MetaMask you choose 'Ledger Live' or 'Legacy' account paths; the wrong choice shows different addresses and zero balances. Select the same path the wallet was originally used with or add accounts from the other path."
      },
      {
        "q": "Why does the seed derive multiple addresses?",
        "a": "BIP-32/BIP-44 derives many accounts from one seed using different path indices."
      },
      {
        "q": "Does every address have the same funds?",
        "a": "No; funds are on the addresses where you received them; choosing the right path shows them."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-portfolio-bridge-pending.html",
        "t": "Why is my MetaMask Portfolio bridge still pending, and what can I do?",
        "d": "MetaMask Portfolio's bridge is an aggregator quote over third-party bridges; a pending status means a step on the source chain has not…"
      },
      {
        "h": "/qa/crypto-metamask-pending-transaction-cancel-nonce.html",
        "t": "How do I cancel or speed up a stuck pending MetaMask transaction?",
        "d": "Replace it with a new transaction using the same nonce and a higher gas fee, or a 0-value transfer to yourself to cancel"
      }
    ]
  },
  {
    "slug": "crypto-metamask-legacy-vs-eip1559-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "Why does MetaMask show a legacy gas price instead of EIP-1559 fees?",
    "shortQ": "MetaMask uses EIP-1559 (max base fee + priority fee) on networks that support it, which is most EVM chains now. On chains that don't support EIP-1559 (some older or custom networks) or when 'Advanced gas fee' is set to legacy, it falls back to a single gas price. If you send on a mainnet chain and see a legacy gas price, check the network settings and the 'Improve fee estimate' / advanced options; legacy transactions work but don't benefit from EIP-1559's base fee mechanics.",
    "title": "MetaMask Gas: EIP-1559 vs Legacy Transactions on Some Chains | AutoCat",
    "desc": "MetaMask uses EIP-1559 (max base fee + priority fee) on networks that support it, which is most EVM chains now.",
    "keywords": "crypto metamask legacy vs eip1559, wallet · metamask & rabby, why does metamask show a legacy gas price instead of eip-1559 fees",
    "lede": "EIP-1559 requires the network's base fee mechanism; MetaMask detects the chain's support via the block headers and uses either type 2 or legacy type 0 transactions.",
    "short": [
      {
        "b": "The short answer.",
        "t": "MetaMask uses EIP-1559 (max base fee + priority fee) on networks that support it, which is most EVM chains now."
      },
      {
        "b": "Most common cause.",
        "t": "Legacy gas is assumed to mean the chain is broken; it's just a transaction type."
      },
      {
        "b": "The fix.",
        "t": "Let MetaMask estimate fees; use 'Low/Market/Aggressive' presets."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "EIP-1559 requires the network's base fee mechanism; MetaMask detects the chain's support via the block headers and uses either type 2 or legacy type 0 transactions."
        ],
        "code": {
          "lines": [
            "// EIP-1559: maxFeePerGas, maxPriorityFeePerGas",
            "// legacy: gasPrice",
            "// Settings -> Advanced -> Advanced gas fee settings",
            "// network support determined by baseFeePerGas in blocks"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Legacy gas is assumed to mean the chain is broken; it's just a transaction type.",
          "Only the gas price is set on an EIP-1559 chain and the tx gets stuck when the base fee rises.",
          "The network is a rollup with different fee components (L1 data fee) and the legacy setting ignores it."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Let MetaMask estimate fees; use 'Low/Market/Aggressive' presets.",
          "For custom networks, check the chain supports EIP-1559.",
          "On rollups check the L1 fee shown in the confirmation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does MetaMask show a legacy gas price instead of EIP-1559 fees?",
        "a": "MetaMask uses EIP-1559 (max base fee + priority fee) on networks that support it, which is most EVM chains now. On chains that don't support EIP-1559 (some older or custom networks) or when 'Advanced gas fee' is set to legacy, it falls back to a single gas price. If you send on a mainnet chain and see a legacy gas price, check the network settings and the 'Improve fee estimate' / advanced options; legacy transactions work but don't benefit from EIP-1559's base fee mechanics."
      },
      {
        "q": "Is a legacy transaction invalid on Ethereum?",
        "a": "No; legacy transactions are still accepted but EIP-1559 is more predictable."
      },
      {
        "q": "Why is my fee higher than the gas price shows?",
        "a": "On rollups the total includes an L1 data fee separate from the L2 gas price."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      },
      {
        "h": "/qa/crypto-metamask-execution-reverted.html",
        "t": "What does “execution reverted” mean in MetaMask?",
        "d": "The contract rejected the call; the reason is in the revert data"
      }
    ]
  },
  {
    "slug": "crypto-metamask-import-token-custom-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "How do I add a custom token to MetaMask correctly?",
    "shortQ": "To add a token in MetaMask, paste its contract address from the official source (not a search result or a chat message) on the correct network; MetaMask fetches the symbol and decimals. If the symbol/decimals look wrong or the balance is zero, the token may be on a different network or a fake contract with the same symbol. You can edit token details in the token page (Advanced) and verify you're not confusing bridged/native tokens with similar symbols.",
    "title": "MetaMask Import Token: Contract Address, Decimals and Network | AutoCat",
    "desc": "To add a token in MetaMask, paste its contract address from the official source (not a search result or a chat message) on the correct network; MetaMask fetches the symbol and decimals.",
    "keywords": "crypto metamask import token custom, wallet · metamask & rabby, how do i add a custom token to metamask correctly",
    "lede": "ERC-20 tokens are identified by contract address; wallets display balances by querying balanceOf on that contract. Symbols are user-facing metadata that can be spoofed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To add a token in MetaMask, paste its contract address from the official source (not a search result or a chat message) on the correct network; MetaMask fetches the symbol and decimals."
      },
      {
        "b": "Most common cause.",
        "t": "A token contract address from a random website is used and a fake token is imported."
      },
      {
        "b": "The fix.",
        "t": "Copy the contract address from the official token page or the block explorer's verified contract."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "ERC-20 tokens are identified by contract address; wallets display balances by querying balanceOf on that contract. Symbols are user-facing metadata that can be spoofed."
        ],
        "code": {
          "lines": [
            "// Import tokens -> Custom token",
            "address: 0x... (from official docs/explorer)",
            "symbol/decimals: auto-filled",
            "// verify on the block explorer"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A token contract address from a random website is used and a fake token is imported.",
          "The wrong network is selected and the token contract doesn't exist there.",
          "Two tokens with the same symbol are confused (e.g., USDC vs USDC.e)."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Copy the contract address from the official token page or the block explorer's verified contract.",
          "Check the symbol, decimals and network.",
          "Revoke/discard suspicious airdropped tokens you didn't ask for."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I add a custom token to MetaMask correctly?",
        "a": "To add a token in MetaMask, paste its contract address from the official source (not a search result or a chat message) on the correct network; MetaMask fetches the symbol and decimals. If the symbol/decimals look wrong or the balance is zero, the token may be on a different network or a fake contract with the same symbol. You can edit token details in the token page (Advanced) and verify you're not confusing bridged/native tokens with similar symbols."
      },
      {
        "q": "Why does my token show zero balance?",
        "a": "Wrong network, wrong contract address, or the tokens are on another address; check the explorer."
      },
      {
        "q": "Are airdropped unknown tokens safe?",
        "a": "No; interacting with unknown tokens can trigger malicious approvals or links; ignore/hide them."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      },
      {
        "h": "/qa/crypto-rabby-wallet-simulation-mismatch.html",
        "t": "Why does Rabby's simulation show a different result from what happens on-chain?",
        "d": "Rabby runs an eth_call against the latest block, so a transaction that lands later, reads block data, or interacts with a proxy or fee…"
      }
    ]
  },
  {
    "slug": "crypto-metamask-reset-account-activity",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "What does clearing MetaMask's activity tab data do?",
    "shortQ": "Settings → Advanced → Clear activity tab data resets MetaMask's local transaction history and nonce tracking for the selected account, which fixes stuck 'pending' transactions that the network has already dropped or replaced. It does not cancel a transaction on-chain and does not affect funds; it just makes MetaMask re-read the account's nonce from the network. Use it only when a transaction is confirmed or dropped on the explorer but MetaMask still shows pending.",
    "title": "MetaMask Clear Activity Tab: Resetting Nonce and Pending History | AutoCat",
    "desc": "Settings → Advanced → Clear activity tab data resets MetaMask's local transaction history and nonce tracking for the selected account, which fixes stuck 'pending' transactions that the network has…",
    "keywords": "crypto metamask reset account activity, wallet · metamask & rabby, what does clearing metamask's activity tab data do",
    "lede": "MetaMask computes the next nonce from its local history; clearing resets that view so it re-fetches the pending nonce from the node.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Settings → Advanced → Clear activity tab data resets MetaMask's local transaction history and nonce tracking for the selected account, which fixes stuck 'pending' transactions that the network has already dropped or replaced."
      },
      {
        "b": "Most common cause.",
        "t": "Clearing is assumed to cancel the stuck transaction; it only clears local data."
      },
      {
        "b": "The fix.",
        "t": "Check the explorer: confirmed or dropped? Then clear activity if MetaMask is out of sync."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "MetaMask computes the next nonce from its local history; clearing resets that view so it re-fetches the pending nonce from the node."
        ],
        "code": {
          "lines": [
            "// Settings -> Advanced -> Clear activity tab data",
            "// then Activity shows 'reset' and new txs use the network nonce",
            "// does not cancel any on-chain tx"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Clearing is assumed to cancel the stuck transaction; it only clears local data.",
          "It is cleared while a transaction is still pending and the user sends a new one with the same nonce (creating a replacement).",
          "The wrong account's data is cleared."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the explorer: confirmed or dropped? Then clear activity if MetaMask is out of sync.",
          "Don't clear while a valid transaction is still pending in the mempool.",
          "For real cancellation, send a same-nonce replacement."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does clearing MetaMask's activity tab data do?",
        "a": "Settings → Advanced → Clear activity tab data resets MetaMask's local transaction history and nonce tracking for the selected account, which fixes stuck 'pending' transactions that the network has already dropped or replaced. It does not cancel a transaction on-chain and does not affect funds; it just makes MetaMask re-read the account's nonce from the network. Use it only when a transaction is confirmed or dropped on the explorer but MetaMask still shows pending."
      },
      {
        "q": "Will clearing lose my funds?",
        "a": "No; funds are on-chain, only the local history display is reset."
      },
      {
        "q": "Will it cancel my pending tx?",
        "a": "No; use speed up/cancel with a same-nonce transaction to replace it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
        "d": "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance…"
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      }
    ]
  },
  {
    "slug": "crypto-metamask-ens-name-resolution",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "How does MetaMask resolve ENS names when I send to someone?",
    "shortQ": "When you type a name like alice.eth in MetaMask, it resolves it through the ENS registry (read from Ethereum mainnet, or an ENS-compatible L2 resolver) to the address stored in the name's resolver record. ENS names expire and the address record can be updated by the owner; a name can also point to a different address than expected. Always confirm the resolved 0x address and check the name's expiry; ENS reverse resolution (showing a name for an address) is also just a record set by the owner.",
    "title": "MetaMask ENS Resolution: Network, Expiry and Reverse Records | AutoCat",
    "desc": "When you type a name like alice.eth in MetaMask, it resolves it through the ENS registry (read from Ethereum mainnet, or an ENS-compatible L2 resolver) to the address stored in the name's resolver…",
    "keywords": "crypto metamask ens name resolution, wallet · metamask & rabby, how does metamask resolve ens names when i send to someone",
    "lede": "ENS is a set of contracts on Ethereum that map names to resolver records (address, text, etc.); wallets query the name's resolver for its addr record.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When you type a name like alice.eth in MetaMask, it resolves it through the ENS registry (read from Ethereum mainnet, or an ENS-compatible L2 resolver) to the address stored in the name's resolver record."
      },
      {
        "b": "Most common cause.",
        "t": "An ENS name is treated as permanent; it can expire and be re-registered by someone else."
      },
      {
        "b": "The fix.",
        "t": "Verify the 0x address that the name resolves to matches the person you mean."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "ENS is a set of contracts on Ethereum that map names to resolver records (address, text, etc.); wallets query the name's resolver for its addr record."
        ],
        "code": {
          "lines": [
            "alice.eth -> resolver.addr(namehash) -> 0x...",
            "// check expiry: name's expiration timestamp",
            "// reverse: addr.reverse record set by the owner"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An ENS name is treated as permanent; it can expire and be re-registered by someone else.",
          "The reverse record (display name) is trusted without checking the forward resolution.",
          "The name is resolved on the wrong chain/registry or a lookalike name is used."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the 0x address that the name resolves to matches the person you mean.",
          "Check the name's expiry date.",
          "For large payments, confirm the address on a second channel."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does MetaMask resolve ENS names when I send to someone?",
        "a": "When you type a name like alice.eth in MetaMask, it resolves it through the ENS registry (read from Ethereum mainnet, or an ENS-compatible L2 resolver) to the address stored in the name's resolver record. ENS names expire and the address record can be updated by the owner; a name can also point to a different address than expected. Always confirm the resolved 0x address and check the name's expiry; ENS reverse resolution (showing a name for an address) is also just a record set by the owner."
      },
      {
        "q": "Can an expired ENS name be taken by someone else?",
        "a": "Yes; after expiry it can be re-registered, so an old saved name may point to a different address."
      },
      {
        "q": "Does ENS work on L2s?",
        "a": "ENS resolution is on mainnet; some wallets support ENS lookups for L2 addresses via records, but check your wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-snap-permission-blocked.html",
        "t": "Why does MetaMask say a Snap is blocked or I don't have permission?",
        "d": "A Snap runs only after the user installs it for the site and grants its permissions; a dApp that calls a Snap without approval, or a Snap…"
      },
      {
        "h": "/qa/crypto-metamask-pending-transaction-cancel-nonce.html",
        "t": "How do I cancel or speed up a stuck pending MetaMask transaction?",
        "d": "Replace it with a new transaction using the same nonce and a higher gas fee, or a 0-value transfer to yourself to cancel"
      }
    ]
  },
  {
    "slug": "crypto-metamask-auto-lock-timer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "How do I set MetaMask's auto-lock timer and why does it matter?",
    "shortQ": "MetaMask has an auto-lock timer in Settings → Security (or Advanced) that locks the extension after a set period of inactivity (e.g., 15 minutes) so someone using your computer can't access your accounts. When locked, the password is required to unlock. Keep the timer short on shared computers, and note the extension is unlocked while the browser profile is open; a malicious browser extension or malware can still act while unlocked, so keep the browser clean.",
    "title": "MetaMask Auto-Lock: Lock Timer and Extension Security | AutoCat",
    "desc": "MetaMask has an auto-lock timer in Settings → Security (or Advanced) that locks the extension after a set period of inactivity (e.g., 15 minutes) so someone using your computer can't access your…",
    "keywords": "crypto metamask auto lock timer, wallet · metamask & rabby, how do i set metamask's auto-lock timer and why does it matter",
    "lede": "The vault is encrypted with the password; auto-lock clears the decrypted key from memory after the timer expires.",
    "short": [
      {
        "b": "The short answer.",
        "t": "MetaMask has an auto-lock timer in Settings → Security (or Advanced) that locks the extension after a set period of inactivity (e.g., 15 minutes) so someone using your computer can't access your accounts."
      },
      {
        "b": "Most common cause.",
        "t": "The auto-lock timer is ignored and the extension stays unlocked on a shared PC."
      },
      {
        "b": "The fix.",
        "t": "Set a short auto-lock timer and lock manually when leaving."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The vault is encrypted with the password; auto-lock clears the decrypted key from memory after the timer expires."
        ],
        "code": {
          "lines": [
            "// Settings -> Security -> Auto-lock timer",
            "// e.g., 15 minutes / 1 hour",
            "// lock now: click the lock icon / Ctrl+Shift+L"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The auto-lock timer is ignored and the extension stays unlocked on a shared PC.",
          "Password is reused from another site and leaked.",
          "The extension is assumed safe because it's locked; malware can be persistent."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set a short auto-lock timer and lock manually when leaving.",
          "Use a strong unique password and a hardware wallet for large funds.",
          "Review installed browser extensions regularly."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set MetaMask's auto-lock timer and why does it matter?",
        "a": "MetaMask has an auto-lock timer in Settings → Security (or Advanced) that locks the extension after a set period of inactivity (e.g., 15 minutes) so someone using your computer can't access your accounts. When locked, the password is required to unlock. Keep the timer short on shared computers, and note the extension is unlocked while the browser profile is open; a malicious browser extension or malware can still act while unlocked, so keep the browser clean."
      },
      {
        "q": "Can I unlock MetaMask on another computer with the password?",
        "a": "No; the vault is local. You restore with the secret recovery phrase on another device."
      },
      {
        "q": "Does auto-lock log me out of websites?",
        "a": "Dapps see the disconnect only when the site's session/connection ends; you may need to disconnect them manually."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-token-not-showing-import.html",
        "t": "How do I add a token to MetaMask that isn't showing?",
        "d": "Switch to the token's network and import its contract in Manage Tokens"
      },
      {
        "h": "/qa/crypto-metamask-unrecognized-chain-id.html",
        "t": "How do I fix “Unrecognized chain ID” in MetaMask?",
        "d": "The network is not added to MetaMask, or its chain ID does not match its RPC"
      }
    ]
  },
  {
    "slug": "crypto-metamask-phishing-warning-missed",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "Why didn't MetaMask warn me about a phishing site?",
    "shortQ": "MetaMask warns on known phishing sites using blocklists (from MetaMask/Blockaid and community lists) and checks the site you're on. Newly registered scam sites, ads for fake sites, or sites accessed through a dApp link can slip through before being listed; the warning is a helpful filter, not a guarantee. Never disable the phishing detection, and treat any unexpected request to enter a seed phrase or sign an unfamiliar approval as phishing even with no warning.",
    "title": "MetaMask Phishing Detection: Blocklists and Their Limits | AutoCat",
    "desc": "MetaMask warns on known phishing sites using blocklists (from MetaMask/Blockaid and community lists) and checks the site you're on.",
    "keywords": "crypto metamask phishing warning missed, wallet · metamask & rabby, why didn't metamask warn me about a phishing site",
    "lede": "Phishing detection matches the visited domain against periodically updated lists and a security provider; novel domains may not be listed yet.",
    "short": [
      {
        "b": "The short answer.",
        "t": "MetaMask warns on known phishing sites using blocklists (from MetaMask/Blockaid and community lists) and checks the site you're on."
      },
      {
        "b": "Most common cause.",
        "t": "No warning is taken as proof the site is safe."
      },
      {
        "b": "The fix.",
        "t": "Verify the site's URL/domain independently (bookmark official links)."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Phishing detection matches the visited domain against periodically updated lists and a security provider; novel domains may not be listed yet."
        ],
        "code": {
          "lines": [
            "// wallet warning: 'Deceptive site' / Blockaid",
            "// lists updated regularly but not instantly",
            "// never enter seed in a website; never sign unknown approvals"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "No warning is taken as proof the site is safe.",
          "The user clicks 'proceed anyway' on a warning without reading it.",
          "Phishing detection is disabled to stop annoying warnings."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the site's URL/domain independently (bookmark official links).",
          "Don't trust ads for wallet/exchange sites.",
          "If seed phrase was entered, move funds immediately and reset the wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why didn't MetaMask warn me about a phishing site?",
        "a": "MetaMask warns on known phishing sites using blocklists (from MetaMask/Blockaid and community lists) and checks the site you're on. Newly registered scam sites, ads for fake sites, or sites accessed through a dApp link can slip through before being listed; the warning is a helpful filter, not a guarantee. Never disable the phishing detection, and treat any unexpected request to enter a seed phrase or sign an unfamiliar approval as phishing even with no warning."
      },
      {
        "q": "Can a phishing site look exactly like the real one?",
        "a": "Yes; clones of exchange/wallet sites are common. Check the domain character by character."
      },
      {
        "q": "Does MetaMask scan transactions?",
        "a": "MetaMask and security integrations provide some transaction simulation/security alerts, but they are imperfect."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
        "d": "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance…"
      },
      {
        "h": "/qa/crypto-metamask-token-not-showing-import.html",
        "t": "How do I add a token to MetaMask that isn't showing?",
        "d": "Switch to the token's network and import its contract in Manage Tokens"
      }
    ]
  },
  {
    "slug": "crypto-metamask-snap-install-permissions",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "Is it safe to install a MetaMask Snap? What permissions does it get?",
    "shortQ": "Snaps are plugins for MetaMask that add features (e.g., different chains, security checks). On installation MetaMask shows the requested permissions (e.g., managing keys, transacting, accessing network) and the snap runs in an isolated environment; a malicious snap could request permissions to create keys or sign transactions, so only install well-known, audited snaps from the official directory and review the permissions. A phishing site can push you to install a malicious snap — MetaMask warns when a site requests it.",
    "title": "MetaMask Snaps: Permissions, Isolation and Risk | AutoCat",
    "desc": "Snaps are plugins for MetaMask that add features (e.g., different chains, security checks).",
    "keywords": "crypto metamask snap install permissions, wallet · metamask & rabby, is it safe to install a metamask snap? what permissions does it get",
    "lede": "Snaps are sandboxed JavaScript modules installed in MetaMask; they don't get direct access to your seed phrase but can manage new keys or request signatures through the wallet UI within granted permissions.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Snaps are plugins for MetaMask that add features (e.g., different chains, security checks)."
      },
      {
        "b": "Most common cause.",
        "t": "A snap is assumed to have full access to the wallet's seed."
      },
      {
        "b": "The fix.",
        "t": "Install only from MetaMask's official directory and known publishers."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Snaps are sandboxed JavaScript modules installed in MetaMask; they don't get direct access to your seed phrase but can manage new keys or request signatures through the wallet UI within granted permissions."
        ],
        "code": {
          "lines": [
            "// Settings -> Snaps -> browse directory",
            "// install prompt lists permissions",
            "// Snap can derive keys it manages / request txs"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A snap is assumed to have full access to the wallet's seed.",
          "A snap requested by an unknown site is installed without review.",
          "Snaps are assumed free of bugs and phishing risks."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Install only from MetaMask's official directory and known publishers.",
          "Read the permissions list before confirming.",
          "Remove snaps you no longer use."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is it safe to install a MetaMask Snap? What permissions does it get?",
        "a": "Snaps are plugins for MetaMask that add features (e.g., different chains, security checks). On installation MetaMask shows the requested permissions (e.g., managing keys, transacting, accessing network) and the snap runs in an isolated environment; a malicious snap could request permissions to create keys or sign transactions, so only install well-known, audited snaps from the official directory and review the permissions. A phishing site can push you to install a malicious snap — MetaMask warns when a site requests it."
      },
      {
        "q": "Can a Snap steal my existing accounts' funds?",
        "a": "A snap cannot read your seed, but with broad permissions it can request signatures/transactions that you approve in MetaMask; a malicious snap may trick you into approving them."
      },
      {
        "q": "Are snap keys backed up by the SRP?",
        "a": "Snaps that manage their own keys have their own backup/recovery process; check the snap's docs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
        "d": "Nonce too low means the slot is used; underpriced means a pending tx holds it"
      },
      {
        "h": "/qa/crypto-metamask-portfolio-bridge-pending.html",
        "t": "Why is my MetaMask Portfolio bridge still pending, and what can I do?",
        "d": "MetaMask Portfolio's bridge is an aggregator quote over third-party bridges; a pending status means a step on the source chain has not…"
      }
    ]
  },
  {
    "slug": "crypto-metamask-ledger-live-bridge-conflict",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "Why does MetaMask say it can't connect to my Ledger while Ledger Live is open?",
    "shortQ": "MetaMask connects to Ledger devices via WebHID or U2F in the browser, while Ledger Live uses its own bridge; if Ledger Live is open and connected to the device (or another tab holds the USB connection), MetaMask may fail to see it. Close Ledger Live, unplug/replug the device, open the Ethereum app on the device, and ensure you choose 'Add hardware wallet → Ledger' in MetaMask; browser permissions for USB/HID must be allowed.",
    "title": "MetaMask Ledger Connection: WebHID vs Ledger Live Bridge | AutoCat",
    "desc": "MetaMask connects to Ledger devices via WebHID or U2F in the browser, while Ledger Live uses its own bridge; if Ledger Live is open and connected to the device (or another tab holds the USB…",
    "keywords": "crypto metamask ledger live bridge, wallet · metamask & rabby, why does metamask say it can't connect to my ledger while ledger live is open",
    "lede": "USB devices on Windows/Linux/macOS can be claimed by one application at a time; browsers expose HID devices to pages with user permission.",
    "short": [
      {
        "b": "The short answer.",
        "t": "MetaMask connects to Ledger devices via WebHID or U2F in the browser, while Ledger Live uses its own bridge; if Ledger Live is open and connected to the device (or another tab holds the USB connection), MetaMask may fail to see it."
      },
      {
        "b": "Most common cause.",
        "t": "Ledger Live stays open in the background and blocks the connection."
      },
      {
        "b": "The fix.",
        "t": "Close Ledger Live and other wallet apps before connecting."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "USB devices on Windows/Linux/macOS can be claimed by one application at a time; browsers expose HID devices to pages with user permission."
        ],
        "code": {
          "lines": [
            "// steps",
            "1. close Ledger Live",
            "2. open Ethereum app on device",
            "3. MetaMask -> Add hardware wallet -> Ledger",
            "4. allow USB/HID permission in browser"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Ledger Live stays open in the background and blocks the connection.",
          "The device is on the home screen without the Ethereum app open.",
          "The user selects 'Trezor' or 'Lattice' in MetaMask instead of Ledger."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Close Ledger Live and other wallet apps before connecting.",
          "Open the Ethereum app on the device.",
          "Replug the cable and retry; use a data-capable cable."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does MetaMask say it can't connect to my Ledger while Ledger Live is open?",
        "a": "MetaMask connects to Ledger devices via WebHID or U2F in the browser, while Ledger Live uses its own bridge; if Ledger Live is open and connected to the device (or another tab holds the USB connection), MetaMask may fail to see it. Close Ledger Live, unplug/replug the device, open the Ethereum app on the device, and ensure you choose 'Add hardware wallet → Ledger' in MetaMask; browser permissions for USB/HID must be allowed."
      },
      {
        "q": "Do I need Ledger Live to use MetaMask with Ledger?",
        "a": "No; MetaMask talks to the device directly via the browser. Ledger Live is only needed for firmware/apps/settings."
      },
      {
        "q": "Why does the device show 'busy'?",
        "a": "Another application claimed the USB connection; close it and replug."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
        "d": "Nonce too low means the slot is used; underpriced means a pending tx holds it"
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      }
    ]
  },
  {
    "slug": "crypto-metamask-forgot-vault-password",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "I forgot my MetaMask password — how do I get back in?",
    "shortQ": "MetaMask cannot reset your password or recover your wallet: it's non-custodial. The only way back into an existing wallet is to restore it from the secret recovery phrase (SRP) on a fresh install; you choose a new password then. Without the SRP the encrypted vault cannot be decrypted (the password is the key). 'Vault decryptor' tools only work if you already have the encrypted vault file and remember the password; they cannot crack it for you, and anyone promising recovery for a fee is a scam.",
    "title": "MetaMask Forgot Password: Restore With Secret Recovery Phrase | AutoCat",
    "desc": "MetaMask cannot reset your password or recover your wallet: it's non-custodial. The only way back into an existing wallet is to restore it from the secret recovery phrase (SRP) on a fresh install;…",
    "keywords": "crypto metamask forgot vault password, wallet · metamask & rabby, i forgot my metamask password — how do i get back in",
    "lede": "The vault is encrypted locally with a key derived from the password; losing the password means losing the decryption key, and the SRP is the wallet's backup.",
    "short": [
      {
        "b": "The short answer.",
        "t": "MetaMask cannot reset your password or recover your wallet: it's non-custodial."
      },
      {
        "b": "Most common cause.",
        "t": "Support can reset the password; they can't."
      },
      {
        "b": "The fix.",
        "t": "Restore with the SRP you backed up offline."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The vault is encrypted locally with a key derived from the password; losing the password means losing the decryption key, and the SRP is the wallet's backup."
        ],
        "code": {
          "lines": [
            "// restore",
            "1. reinstall MetaMask / another browser",
            "2. Import an existing wallet -> SRP",
            "3. set a new password",
            "// no password reset exists"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Support can reset the password; they can't.",
          "A paid 'recovery service' can decrypt the vault without the password; a scam.",
          "The SRP is stored only on the device that was reset."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Restore with the SRP you backed up offline.",
          "If SRP is also lost, the funds are unrecoverable.",
          "Check browser downloads/documents for an old backup file you made."
        ]
      }
    ],
    "faq": [
      {
        "q": "I forgot my MetaMask password — how do I get back in?",
        "a": "MetaMask cannot reset your password or recover your wallet: it's non-custodial. The only way back into an existing wallet is to restore it from the secret recovery phrase (SRP) on a fresh install; you choose a new password then. Without the SRP the encrypted vault cannot be decrypted (the password is the key). 'Vault decryptor' tools only work if you already have the encrypted vault file and remember the password; they cannot crack it for you, and anyone promising recovery for a fee is a scam."
      },
      {
        "q": "Can MetaMask support recover my wallet?",
        "a": "No. MetaMask is non-custodial and has no access to your password, vault or secret recovery phrase; nobody can reset the password for you."
      },
      {
        "q": "Does the vault file plus guessing work?",
        "a": "A weak password can be brute-forced offline from the vault file by an attacker; use a strong password and a hardware wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-pending-transaction-cancel-nonce.html",
        "t": "How do I cancel or speed up a stuck pending MetaMask transaction?",
        "d": "Replace it with a new transaction using the same nonce and a higher gas fee, or a 0-value transfer to yourself to cancel"
      },
      {
        "h": "/qa/crypto-metamask-unrecognized-chain-id.html",
        "t": "How do I fix “Unrecognized chain ID” in MetaMask?",
        "d": "The network is not added to MetaMask, or its chain ID does not match its RPC"
      }
    ]
  },
  {
    "slug": "crypto-metamask-custom-nonce-replace-pending",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "How do I use a custom nonce in MetaMask to replace a pending transaction?",
    "shortQ": "MetaMask has a custom nonce option (Settings → Advanced → Customize transaction nonce) that lets you send a transaction with a specific nonce. To cancel a pending transaction, send a 0-value self-transfer with the same nonce and a higher fee (≥10% bump); to speed it up, resend the same transaction with the same nonce and higher fees. MetaMask also has Speed Up/Cancel buttons for pending transactions when the original signals replacement. If the nonce is lower than the network's pending nonce, the transaction is rejected.",
    "title": "MetaMask Custom Nonce: Speed Up, Cancel and Replace | AutoCat",
    "desc": "MetaMask has a custom nonce option (Settings → Advanced → Customize transaction nonce) that lets you send a transaction with a specific nonce.",
    "keywords": "crypto metamask custom nonce replace, wallet · metamask & rabby, how do i use a custom nonce in metamask to replace a pending transaction",
    "lede": "A nonce identifies the sender's transaction sequence; replacing a pending transaction means sending another with the same nonce and a higher fee so miners prefer it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "MetaMask has a custom nonce option (Settings → Advanced → Customize transaction nonce) that lets you send a transaction with a specific nonce."
      },
      {
        "b": "Most common cause.",
        "t": "A new nonce is used for the replacement and both transactions stay pending."
      },
      {
        "b": "The fix.",
        "t": "Turn on custom nonce only when replacing; turn it off after."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "A nonce identifies the sender's transaction sequence; replacing a pending transaction means sending another with the same nonce and a higher fee so miners prefer it."
        ],
        "code": {
          "lines": [
            "// Settings -> Advanced -> Customize transaction nonce: ON",
            "// cancel: send 0 to self with the stuck nonce, higher fee",
            "// speed up: same tx, same nonce, higher fee",
            "// bump >= 10%"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A new nonce is used for the replacement and both transactions stay pending.",
          "The fee isn't bumped enough and the replacement is rejected.",
          "Custom nonce is left on and later transactions get wrong nonces (nonce too low)."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Turn on custom nonce only when replacing; turn it off after.",
          "Use MetaMask's Speed Up/Cancel when available.",
          "Check the transaction on the explorer after replacement."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use a custom nonce in MetaMask to replace a pending transaction?",
        "a": "MetaMask has a custom nonce option (Settings → Advanced → Customize transaction nonce) that lets you send a transaction with a specific nonce. To cancel a pending transaction, send a 0-value self-transfer with the same nonce and a higher fee (≥10% bump); to speed it up, resend the same transaction with the same nonce and higher fees. MetaMask also has Speed Up/Cancel buttons for pending transactions when the original signals replacement. If the nonce is lower than the network's pending nonce, the transaction is rejected."
      },
      {
        "q": "What happens to the original pending transaction if the replacement confirms?",
        "a": "The original becomes invalid (nonce already used) and is dropped from mempools."
      },
      {
        "q": "Can I replace a transaction after it confirmed?",
        "a": "No; confirmed transactions can't be replaced without a reorg."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
        "d": "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance…"
      },
      {
        "h": "/qa/crypto-metamask-snap-permission-blocked.html",
        "t": "Why does MetaMask say a Snap is blocked or I don't have permission?",
        "d": "A Snap runs only after the user installs it for the site and grants its permissions; a dApp that calls a Snap without approval, or a Snap…"
      }
    ]
  },
  {
    "slug": "crypto-rabby-wallet-simulation-popup",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "What does Rabby's transaction simulation popup show and can I trust it?",
    "shortQ": "Rabby Wallet simulates a transaction before signing and shows the expected balance changes (what you lose/gain), asset changes, and warnings for risky operations such as unlimited approvals, unknown contracts or mismatched recipients. It's a strong safety feature, but the simulation is only as good as the state it runs against and can miss contracts that behave differently on-chain (e.g., hidden fees, state-dependent logic). Always read the details: the 'expected' changes and the spender/recipient addresses.",
    "title": "Rabby Simulation: Balance Changes and Approval Warnings | AutoCat",
    "desc": "Rabby Wallet simulates a transaction before signing and shows the expected balance changes (what you lose/gain), asset changes, and warnings for risky operations such as unlimited approvals, unknown…",
    "keywords": "crypto rabby wallet simulation popup, wallet · metamask & rabby, what does rabby's transaction simulation popup show and can i trust it",
    "lede": "The wallet runs an eth_call/simulation of the transaction against a node/fork and diffs token/native balances to estimate the outcome.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Rabby Wallet simulates a transaction before signing and shows the expected balance changes (what you lose/gain), asset changes, and warnings for risky operations such as unlimited approvals, unknown contracts or mismatched recipients."
      },
      {
        "b": "Most common cause.",
        "t": "The simulation is assumed to guarantee the on-chain result."
      },
      {
        "b": "The fix.",
        "t": "Check the balance changes match what you expect."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The wallet runs an eth_call/simulation of the transaction against a node/fork and diffs token/native balances to estimate the outcome."
        ],
        "code": {
          "lines": [
            "// simulation output",
            "- 1.5 ETH  (you send)",
            "+ 2,400 USDC (you receive)",
            "approval: spender 0x... unlimited",
            "warnings: price impact / trusted / risky"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The simulation is assumed to guarantee the on-chain result.",
          "A popup for a signature (not a transaction) is assumed to have no risk; signing can authorize approvals.",
          "One-click 'confirm' is pressed without reading addresses."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the balance changes match what you expect.",
          "Confirm the recipient/spender addresses.",
          "Treat simulation warnings about unlimited approvals as red flags."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Rabby's transaction simulation popup show and can I trust it?",
        "a": "Rabby Wallet simulates a transaction before signing and shows the expected balance changes (what you lose/gain), asset changes, and warnings for risky operations such as unlimited approvals, unknown contracts or mismatched recipients. It's a strong safety feature, but the simulation is only as good as the state it runs against and can miss contracts that behave differently on-chain (e.g., hidden fees, state-dependent logic). Always read the details: the 'expected' changes and the spender/recipient addresses."
      },
      {
        "q": "Does Rabby simulation work on all chains?",
        "a": "It works on supported EVM chains with simulation backends; coverage varies."
      },
      {
        "q": "Can a scam pass simulation?",
        "a": "Yes; a contract may behave differently when called on-chain or after approval, so simulation is a safeguard, not a guarantee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-snap-permission-blocked.html",
        "t": "Why does MetaMask say a Snap is blocked or I don't have permission?",
        "d": "A Snap runs only after the user installs it for the site and grants its permissions; a dApp that calls a Snap without approval, or a Snap…"
      },
      {
        "h": "/qa/crypto-metamask-unrecognized-chain-id.html",
        "t": "How do I fix “Unrecognized chain ID” in MetaMask?",
        "d": "The network is not added to MetaMask, or its chain ID does not match its RPC"
      }
    ]
  },
  {
    "slug": "crypto-rabby-approvals-dashboard-revoke",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "How do I use Rabby's approval dashboard to revoke token allowances?",
    "shortQ": "Rabby has an Approvals page that lists your ERC-20 token and NFT approvals across supported chains and lets you revoke them (one by one or batch) by sending approve(spender, 0) / setApprovalForAll(false) transactions. Revoking costs gas on that chain; it's worth doing for old or risky spenders, for unlimited approvals you no longer need, and for contracts from abandoned protocols. Check the spender name and chain before revoking; keep approvals you actively use.",
    "title": "Rabby Approvals Dashboard: Revoke Across Chains | AutoCat",
    "desc": "Rabby has an Approvals page that lists your ERC-20 token and NFT approvals across supported chains and lets you revoke them (one by one or batch) by sending approve(spender, 0) /…",
    "keywords": "crypto rabby approvals dashboard revoke, wallet · metamask & rabby, how do i use rabby's approval dashboard to revoke token allowances",
    "lede": "Approvals are allowances stored in token contracts; the wallet reads approval events/logs to find them and sends revoke transactions to reset them to zero.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Rabby has an Approvals page that lists your ERC-20 token and NFT approvals across supported chains and lets you revoke them (one by one or batch) by sending approve(spender, 0) / setApprovalForAll(false) transactions."
      },
      {
        "b": "Most common cause.",
        "t": "Revoking is assumed free; each revoke is an on-chain transaction with gas."
      },
      {
        "b": "The fix.",
        "t": "Review approvals per chain and revoke old/unlimited ones."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Approvals are allowances stored in token contracts; the wallet reads approval events/logs to find them and sends revoke transactions to reset them to zero."
        ],
        "code": {
          "lines": [
            "// Rabby -> More -> Approvals",
            "// list: token, spender, allowance, chain",
            "// revoke: approve(spender, 0) tx; NFT: setApprovalForAll(false)",
            "// batch revoke on the same chain"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Revoking is assumed free; each revoke is an on-chain transaction with gas.",
          "The approvals are on a different chain and the user only checks Ethereum.",
          "Revoke is done for the wrong spender or active protocol."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Review approvals per chain and revoke old/unlimited ones.",
          "Keep approvals for active protocols you trust.",
          "Use batch revoke where available to save time."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use Rabby's approval dashboard to revoke token allowances?",
        "a": "Rabby has an Approvals page that lists your ERC-20 token and NFT approvals across supported chains and lets you revoke them (one by one or batch) by sending approve(spender, 0) / setApprovalForAll(false) transactions. Revoking costs gas on that chain; it's worth doing for old or risky spenders, for unlimited approvals you no longer need, and for contracts from abandoned protocols. Check the spender name and chain before revoking; keep approvals you actively use."
      },
      {
        "q": "Do I need to revoke approvals if I still use the protocol?",
        "a": "You can keep exact-amount approvals for active protocols; revoke ones you don't use or that are unlimited/unknown."
      },
      {
        "q": "Does revoking prevent future exploits?",
        "a": "It reduces exposure: if a spender is compromised, it can only move tokens within its allowance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      },
      {
        "h": "/qa/crypto-rabby-wallet-simulation-mismatch.html",
        "t": "Why does Rabby's simulation show a different result from what happens on-chain?",
        "d": "Rabby runs an eth_call against the latest block, so a transaction that lands later, reads block data, or interacts with a proxy or fee…"
      }
    ]
  },
  {
    "slug": "crypto-rabby-chain-aggregation-swap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "What does Rabby's multi-chain swap aggregation mean?",
    "shortQ": "Rabby's built-in swap aggregates quotes from multiple DEXs and also searches routes across chains (bridge + swap in one flow) so you can swap a token on chain A for a token on chain B. It shows the best route, price impact, fees and estimated time, and routes may split across several DEXs. Cross-chain routes add bridge risk and delivery time; same-chain aggregation is usually cheaper and faster. Check the route, destination address and fees before confirming.",
    "title": "Rabby Swap: Cross-Chain Aggregated Quotes Across DEXs | AutoCat",
    "desc": "Rabby's built-in swap aggregates quotes from multiple DEXs and also searches routes across chains (bridge + swap in one flow) so you can swap a token on chain A for a token on chain B.",
    "keywords": "crypto rabby chain aggregation swap, wallet · metamask & rabby, what does rabby's multi-chain swap aggregation mean",
    "lede": "The wallet aggregator compares quotes from DEX routers and bridge providers, then encodes the selected route into transactions (possibly two: source and destination).",
    "short": [
      {
        "b": "The short answer.",
        "t": "Rabby's built-in swap aggregates quotes from multiple DEXs and also searches routes across chains (bridge + swap in one flow) so you can swap a token on chain A for a token on chain B."
      },
      {
        "b": "Most common cause.",
        "t": "A cross-chain route is treated like a same-chain swap with the same speed and risk."
      },
      {
        "b": "The fix.",
        "t": "Verify the destination token contract and chain."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The wallet aggregator compares quotes from DEX routers and bridge providers, then encodes the selected route into transactions (possibly two: source and destination)."
        ],
        "code": {
          "lines": [
            "// swap screen",
            "from: token on chain A -> to: token on chain B",
            "route: DEX1 + DEX2 / bridge provider",
            "price impact, fees, est. time",
            "// same-chain: cheaper, faster"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A cross-chain route is treated like a same-chain swap with the same speed and risk.",
          "The destination token/address is not checked and a lookalike token is received.",
          "Price impact and bridge fees are ignored in route selection."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Verify the destination token contract and chain.",
          "Compare cross-chain vs bridge-then-swap costs.",
          "Check price impact; split large trades."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Rabby's multi-chain swap aggregation mean?",
        "a": "Rabby's built-in swap aggregates quotes from multiple DEXs and also searches routes across chains (bridge + swap in one flow) so you can swap a token on chain A for a token on chain B. It shows the best route, price impact, fees and estimated time, and routes may split across several DEXs. Cross-chain routes add bridge risk and delivery time; same-chain aggregation is usually cheaper and faster. Check the route, destination address and fees before confirming."
      },
      {
        "q": "Is Rabby's swap the same as Rabby's bridge?",
        "a": "They are combined in one UI: same-chain routes use DEXs; cross-chain routes add a bridge provider."
      },
      {
        "q": "Are the swap fees charged by Rabby?",
        "a": "The DEX/bridge fees apply; check whether Rabby adds a fee displayed in the quote."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      },
      {
        "h": "/qa/crypto-rabby-wallet-simulation-mismatch.html",
        "t": "Why does Rabby's simulation show a different result from what happens on-chain?",
        "d": "Rabby runs an eth_call against the latest block, so a transaction that lands later, reads block data, or interacts with a proxy or fee…"
      }
    ]
  },
  {
    "slug": "crypto-rabby-import-metamask-accounts",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · MetaMask & Rabby",
    "question": "How do I import my MetaMask accounts into Rabby Wallet?",
    "shortQ": "Rabby does not read the MetaMask extension's data directly; to use the same accounts you import them into Rabby by entering the secret recovery phrase (which derives the same addresses using the same paths, so Account 1, 2... match) or by importing individual private keys. After import, Rabby will show the same addresses and balances; always verify the first address matches MetaMask's before using it, and never type the seed phrase into an unverified copy of the app (install from the official site/stores).",
    "title": "Rabby Import: Secret Recovery Phrase vs Private Key | AutoCat",
    "desc": "Rabby does not read the MetaMask extension's data directly; to use the same accounts you import them into Rabby by entering the secret recovery phrase (which derives the same addresses using the same…",
    "keywords": "crypto rabby import metamask accounts, wallet · metamask & rabby, how do i import my metamask accounts into rabby wallet",
    "lede": "Both wallets follow BIP-44 with the same Ethereum derivation path m/44'/60'/0'/0/i, so the same seed phrase yields the same addresses.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Rabby does not read the MetaMask extension's data directly; to use the same accounts you import them into Rabby by entering the secret recovery phrase (which derives the same addresses using the same paths, so Account 1, 2..."
      },
      {
        "b": "Most common cause.",
        "t": "The seed phrase is typed into a fake Rabby site/app and stolen."
      },
      {
        "b": "The fix.",
        "t": "Install Rabby from the official source and verify the extension ID/developer."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Both wallets follow BIP-44 with the same Ethereum derivation path m/44'/60'/0'/0/i, so the same seed phrase yields the same addresses."
        ],
        "code": {
          "lines": [
            "// Rabby -> Add address -> Import via Secret Recovery Phrase",
            "// or Import Private Key for single accounts",
            "// verify address matches MetaMask's Account 1",
            "// run both wallets on the same seed = same addresses"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The seed phrase is typed into a fake Rabby site/app and stolen.",
          "Rabby is expected to auto-sync from MetaMask without any import.",
          "A different derivation path/account index is chosen and the addresses differ."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Install Rabby from the official source and verify the extension ID/developer.",
          "Import the seed phrase offline and check the derived address.",
          "Consider using a hardware wallet connected to Rabby for large funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I import my MetaMask accounts into Rabby Wallet?",
        "a": "Rabby does not read the MetaMask extension's data directly; to use the same accounts you import them into Rabby by entering the secret recovery phrase (which derives the same addresses using the same paths, so Account 1, 2... match) or by importing individual private keys. After import, Rabby will show the same addresses and balances; always verify the first address matches MetaMask's before using it, and never type the seed phrase into an unverified copy of the app (install from the official site/stores)."
      },
      {
        "q": "Can I use MetaMask and Rabby at the same time with the same seed?",
        "a": "Yes; they derive the same addresses, but running both on one seed spreads the risk surface. A hardware wallet is safer."
      },
      {
        "q": "Does Rabby import my custom networks and tokens?",
        "a": "Networks/Rabby token lists are separate; add custom networks and tokens again as needed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "How do I fix “insufficient funds for gas * price + value” in MetaMask?",
        "d": "The wallet needs the chain's native coin for the maximum fee plus the value sent"
      },
      {
        "h": "/qa/crypto-metamask-snap-permission-blocked.html",
        "t": "Why does MetaMask say a Snap is blocked or I don't have permission?",
        "d": "A Snap runs only after the user installs it for the site and grants its permissions; a dApp that calls a Snap without approval, or a Snap…"
      }
    ]
  },
  {
    "slug": "crypto-ledger-restore-24-words-process",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "How do I restore a Ledger wallet from its 24-word recovery phrase?",
    "shortQ": "Restore on a Ledger: install Ledger Live (only from the official site), connect the device, choose 'Restore from recovery phrase' during the device setup wizard (not 'Set up as new device'), enter the 24 words on the device screen/buttons in the correct order (12/18-word phrases are also accepted), then set a PIN. After restore, connect to Ledger Live and add accounts; the restored addresses must match the ones you used before. If the phrase is lost, Ledger cannot recover the wallet.",
    "title": "Ledger Restore: 24-Word Recovery Phrase Setup Steps | AutoCat",
    "desc": "Restore on a Ledger: install Ledger Live (only from the official site), connect the device, choose 'Restore from recovery phrase' during the device setup wizard (not 'Set up as new device'), enter…",
    "keywords": "crypto ledger restore 24 words, wallet · hardware & backup, how do i restore a ledger wallet from its 24-word recovery phrase",
    "lede": "The recovery phrase is the BIP-39 backup of the master seed; restoring it into any compatible device re-derives the same private keys and addresses.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Restore on a Ledger: install Ledger Live (only from the official site), connect the device, choose 'Restore from recovery phrase' during the device setup wizard (not 'Set up as new device'), enter the 24 words on the device screen/buttons in the correct order (12/18-word phrases are also accepted), then set a PIN."
      },
      {
        "b": "Most common cause.",
        "t": "The phrase is typed into a website or computer instead of the device."
      },
      {
        "b": "The fix.",
        "t": "Restore only on a new/reset genuine device bought from Ledger."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The recovery phrase is the BIP-39 backup of the master seed; restoring it into any compatible device re-derives the same private keys and addresses."
        ],
        "code": {
          "lines": [
            "// Ledger Live -> device -> Restore from recovery phrase",
            "// enter 24 words on device, verify order",
            "// set PIN",
            "// add accounts in Ledger Live; addresses must match"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The phrase is typed into a website or computer instead of the device.",
          "Words are restored in the wrong order and the addresses don't match.",
          "The user buys a used device that came pre-initialized."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Restore only on a new/reset genuine device bought from Ledger.",
          "Enter the phrase only on the device (never a website/app).",
          "Compare the restored first address with the old one before moving funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I restore a Ledger wallet from its 24-word recovery phrase?",
        "a": "Restore on a Ledger: install Ledger Live (only from the official site), connect the device, choose 'Restore from recovery phrase' during the device setup wizard (not 'Set up as new device'), enter the 24 words on the device screen/buttons in the correct order (12/18-word phrases are also accepted), then set a PIN. After restore, connect to Ledger Live and add accounts; the restored addresses must match the ones you used before. If the phrase is lost, Ledger cannot recover the wallet."
      },
      {
        "q": "Can 12 or 18 words be restored to Ledger?",
        "a": "Yes. Ledger devices accept 12, 18 and 24-word BIP-39 recovery phrases; use the same word count as the original wallet."
      },
      {
        "q": "How long does restore take?",
        "a": "A few minutes of entering words, then account sync in Ledger Live."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-trezor-shamir-backup-shares.html",
        "t": "What is a Trezor Shamir backup, and how do the share words work?",
        "d": "Trezor's Shamir Backup uses SLIP-39 to split the wallet seed into several share cards instead of one phrase: a single-share setup gives one…"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device,…"
      }
    ]
  },
  {
    "slug": "crypto-ledger-passphrase-pin-attached-temporary",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "What is the difference between a temporary and an attached passphrase on Ledger?",
    "shortQ": "A Ledger passphrase adds a 25th word to the BIP-39 seed, creating a separate hidden wallet. 'Temporary' (attached to PIN at each session) requires you to enter the passphrase each time you unlock with that option and is not stored; 'attached to PIN' associates a passphrase with a specific PIN so unlocking with that PIN loads the passphrase, storing its hash on the device. Multiple PINs can exist on newer Ledger devices (primary + hidden PIN), each attached to a different passphrase. A lost or mistyped passphrase opens a different empty wallet.",
    "title": "Ledger Passphrase: Temporary (Each Use) vs Attached to PIN | AutoCat",
    "desc": "A Ledger passphrase adds a 25th word to the BIP-39 seed, creating a separate hidden wallet.",
    "keywords": "crypto ledger passphrase pin attached, wallet · hardware & backup, what is the difference between a temporary and an attached passphrase on ledger",
    "lede": "BIP-39 derives the seed from mnemonic + passphrase; the device never stores the passphrase permanently in temporary mode, only a hash if attached to a PIN.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Ledger passphrase adds a 25th word to the BIP-39 seed, creating a separate hidden wallet."
      },
      {
        "b": "Most common cause.",
        "t": "The passphrase is forgotten and the hidden wallet's funds are inaccessible."
      },
      {
        "b": "The fix.",
        "t": "Write the passphrase backup separately from the 24 words."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "BIP-39 derives the seed from mnemonic + passphrase; the device never stores the passphrase permanently in temporary mode, only a hash if attached to a PIN."
        ],
        "code": {
          "lines": [
            "// settings -> security -> passphrase",
            "temporary: enter each session",
            "attached to PIN: new PIN + passphrase stored as hash",
            "// wrong passphrase -> different (empty) wallet"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The passphrase is forgotten and the hidden wallet's funds are inaccessible.",
          "The passphrase is typed on a computer screen (host) when 'on device' is preferred.",
          "The user assumes the primary PIN also unlocks the passphrase wallet."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Write the passphrase backup separately from the 24 words.",
          "Use on-device passphrase entry when available.",
          "Test the restore with both PIN(s) and passphrase before funding."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between a temporary and an attached passphrase on Ledger?",
        "a": "A Ledger passphrase adds a 25th word to the BIP-39 seed, creating a separate hidden wallet. 'Temporary' (attached to PIN at each session) requires you to enter the passphrase each time you unlock with that option and is not stored; 'attached to PIN' associates a passphrase with a specific PIN so unlocking with that PIN loads the passphrase, storing its hash on the device. Multiple PINs can exist on newer Ledger devices (primary + hidden PIN), each attached to a different passphrase. A lost or mistyped passphrase opens a different empty wallet."
      },
      {
        "q": "Is the passphrase stored on Ledger in temporary mode?",
        "a": "No. In temporary mode the passphrase is entered each time you unlock and is not stored on the device, so it must be re-entered every session."
      },
      {
        "q": "Can a passphrase be brute-forced?",
        "a": "A weak passphrase can be brute-forced offline by anyone with the 24 words; use a strong one."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "How do I check that a Ledger hardware wallet is genuine before using it?",
        "d": "Buy it from Ledger's official store or an authorised reseller, install Ledger Live from ledger.com, connect the device and run the genuine…"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device,…"
      }
    ]
  },
  {
    "slug": "crypto-ledger-recover-subscription-service",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "What is Ledger Recover and do I have to use it?",
    "shortQ": "Ledger Recover is an optional paid subscription service that backs up your seed: the device encrypts shards of your seed and sends them to three independent custodians (with KYC/identity verification), and you can restore if you lose the device and phrase. It is opt-in and requires firmware support, an ID and a subscription; it is not enabled by default. It adds a custodial recovery path, so decide whether that trade-off is acceptable for your threat model.",
    "title": "Ledger Recover: Optional Encrypted Seed Backup Subscription | AutoCat",
    "desc": "Ledger Recover is an optional paid subscription service that backs up your seed: the device encrypts shards of your seed and sends them to three independent custodians (with KYC/identity…",
    "keywords": "crypto ledger recover subscription service, wallet · hardware & backup, what is ledger recover and do i have to use it",
    "lede": "Shamir-style secret sharing splits an encrypted seed backup among custodians so no single custodian has enough to reconstruct it; identity checks gate recovery.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Ledger Recover is an optional paid subscription service that backs up your seed: the device encrypts shards of your seed and sends them to three independent custodians (with KYC/identity verification), and you can restore if you lose the device and phrase."
      },
      {
        "b": "Most common cause.",
        "t": "Recover is assumed to be on by default; it's opt-in."
      },
      {
        "b": "The fix.",
        "t": "Understand the subscription cost and KYC requirements before enabling."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Shamir-style secret sharing splits an encrypted seed backup among custodians so no single custodian has enough to reconstruct it; identity checks gate recovery."
        ],
        "code": {
          "lines": [
            "// Ledger Recover",
            "opt-in, paid subscription, KYC required",
            "seed shards -> 3 custodians (encrypted)",
            "// not enabled by default"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Recover is assumed to be on by default; it's opt-in.",
          "The service is assumed to let Ledger access your funds; the shards are encrypted and require ID.",
          "The subscription is forgotten and recovery fails later."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Understand the subscription cost and KYC requirements before enabling.",
          "If you prefer self-custody only, keep offline backups and don't subscribe.",
          "Keep the 24-word backup even if you use Recover."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Ledger Recover and do I have to use it?",
        "a": "Ledger Recover is an optional paid subscription service that backs up your seed: the device encrypts shards of your seed and sends them to three independent custodians (with KYC/identity verification), and you can restore if you lose the device and phrase. It is opt-in and requires firmware support, an ID and a subscription; it is not enabled by default. It adds a custodial recovery path, so decide whether that trade-off is acceptable for your threat model."
      },
      {
        "q": "Does Ledger Recover store my seed in plaintext?",
        "a": "No; shards are encrypted and split across custodians; but the service is a custodial recovery path with identity verification."
      },
      {
        "q": "Can I cancel?",
        "a": "Yes; check Ledger's terms for cancellation and what happens to the stored shards."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "How do I restore my Ledger wallet to a new device with the 24-word phrase?",
        "d": "On a genuine new Ledger, open Ledger Live, choose 'Restore from backup' and enter the 24 words in order on the device's own screen with its…"
      },
      {
        "h": "/qa/crypto-hardware-wallet-contract-data-disabled.html",
        "t": "Why does my hardware wallet say contract data or blind signing is disabled?",
        "d": "The Ethereum app keeps clear-signing and blind-signing switches off until you enable them on the device"
      }
    ]
  },
  {
    "slug": "crypto-ledger-connect-kit-supply-chain-attack",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "What was the Ledger Connect Kit incident and what does it teach?",
    "shortQ": "In December 2023 an attacker compromised a Ledger employee's npm account and published a malicious version of Ledger Connect Kit, a JavaScript library used by many dApps to connect Ledger wallets. The malicious code showed a fake 'connect wallet' prompt that drained funds from users who signed in (losses were limited and the malicious code was replaced within hours). The lesson: the security of a hardware wallet also depends on the software supply chain of the dApps and libraries you use; verify sites, and remember a hardware wallet never asks you to enter your seed.",
    "title": "Ledger Connect Kit Attack: Supply Chain Risk for Wallet Users | AutoCat",
    "desc": "In December 2023 an attacker compromised a Ledger employee's npm account and published a malicious version of Ledger Connect Kit, a JavaScript library used by many dApps to connect Ledger wallets.",
    "keywords": "crypto ledger connect kit supply, wallet · hardware & backup, what was the ledger connect kit incident and what does it teach",
    "lede": "Supply chain attacks compromise build/deploy credentials of a library, injecting malicious code into legitimate sites; hardware wallets protect keys only if you verify each transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In December 2023 an attacker compromised a Ledger employee's npm account and published a malicious version of Ledger Connect Kit, a JavaScript library used by many dApps to connect Ledger wallets."
      },
      {
        "b": "Most common cause.",
        "t": "Hardware wallets are assumed to make every dApp safe regardless of site compromise."
      },
      {
        "b": "The fix.",
        "t": "Verify the site URL and check transactions on the device screen."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Supply chain attacks compromise build/deploy credentials of a library, injecting malicious code into legitimate sites; hardware wallets protect keys only if you verify each transaction."
        ],
        "code": {
          "lines": [
            "// lesson",
            "hardware wallet protects the key, not the signing decisions",
            "verify dApp URLs & transaction details",
            "// never enter seed into any site"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Hardware wallets are assumed to make every dApp safe regardless of site compromise.",
          "Users approve transactions from a compromised site thinking the hardware wallet verifies the site.",
          "Seed phrase entry into a popup is believed to be part of wallet connection."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the site URL and check transactions on the device screen.",
          "Don't sign transactions you don't understand even on popular sites.",
          "If you approved something on a malicious site, revoke approvals and move funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "What was the Ledger Connect Kit incident and what does it teach?",
        "a": "In December 2023 an attacker compromised a Ledger employee's npm account and published a malicious version of Ledger Connect Kit, a JavaScript library used by many dApps to connect Ledger wallets. The malicious code showed a fake 'connect wallet' prompt that drained funds from users who signed in (losses were limited and the malicious code was replaced within hours). The lesson: the security of a hardware wallet also depends on the software supply chain of the dApps and libraries you use; verify sites, and remember a hardware wallet never asks you to enter your seed."
      },
      {
        "q": "Did the exploit steal hardware wallets' seeds?",
        "a": "No; it tricked users into signing transactions through a fake connect prompt."
      },
      {
        "q": "How was it fixed?",
        "a": "Ledger and the dApps replaced the malicious package with a clean version within hours and traced the attacker's address."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "How do I check that a Ledger hardware wallet is genuine before using it?",
        "d": "Buy it from Ledger's official store or an authorised reseller, install Ledger Live from ledger.com, connect the device and run the genuine…"
      },
      {
        "h": "/qa/crypto-hw-trezor-shamir-backup-shares.html",
        "t": "What is a Trezor Shamir backup, and how do the share words work?",
        "d": "Trezor's Shamir Backup uses SLIP-39 to split the wallet seed into several share cards instead of one phrase: a single-share setup gives one…"
      }
    ]
  },
  {
    "slug": "crypto-ledger-stax-screen-verify-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "How do I verify an address on a Ledger Stax before sending?",
    "shortQ": "With Ledger Stax (and other Ledger devices) always compare the recipient address shown on the device's own screen with the one you intend to send to before approving: the device displays the address in a readable format (and on Stax you can scroll the long address with the touch screen). 'Verify' on the device defeats clipboard/malware attacks that alter addresses on the computer. Also check the network, amount and fees on the device, not only on the computer screen.",
    "title": "Ledger Stax: On-Device Address Verification and Touch Screen | AutoCat",
    "desc": "With Ledger Stax (and other Ledger devices) always compare the recipient address shown on the device's own screen with the one you intend to send to before approving: the device displays the address…",
    "keywords": "crypto ledger stax screen verify, wallet · hardware & backup, how do i verify an address on a ledger stax before sending",
    "lede": "Hardware wallets display transaction details from the device's own firmware/screen so a compromised computer cannot alter what you approve.",
    "short": [
      {
        "b": "The short answer.",
        "t": "With Ledger Stax (and other Ledger devices) always compare the recipient address shown on the device's own screen with the one you intend to send to before approving: the device displays the address in a readable format (and on Stax you can scroll the long address with the touch screen)."
      },
      {
        "b": "Most common cause.",
        "t": "The address on the computer screen is trusted without checking the device display."
      },
      {
        "b": "The fix.",
        "t": "Check the full address on the device screen before approving."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Hardware wallets display transaction details from the device's own firmware/screen so a compromised computer cannot alter what you approve."
        ],
        "code": {
          "lines": [
            "// steps",
            "1. enter address in app",
            "2. device shows address (scroll full address)",
            "3. compare first+last chars and full string with the source",
            "4. approve on device"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The address on the computer screen is trusted without checking the device display.",
          "Only the first and last characters are compared and the middle is altered by malware.",
          "The device is set to blind signing and data isn't shown."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the full address on the device screen before approving.",
          "Send a small test transaction to a new address first.",
          "Disable blind signing unless required."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I verify an address on a Ledger Stax before sending?",
        "a": "With Ledger Stax (and other Ledger devices) always compare the recipient address shown on the device's own screen with the one you intend to send to before approving: the device displays the address in a readable format (and on Stax you can scroll the long address with the touch screen). 'Verify' on the device defeats clipboard/malware attacks that alter addresses on the computer. Also check the network, amount and fees on the device, not only on the computer screen."
      },
      {
        "q": "What is address verification?",
        "a": "Reading the destination address on the hardware wallet's screen to confirm it matches your intent, rather than trusting the computer."
      },
      {
        "q": "Can the device display be spoofed?",
        "a": "The device's firmware is signed and the display is driven directly by it; a compromised USB/browser cannot change what the device shows."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "How do I check that a Ledger hardware wallet is genuine before using it?",
        "d": "Buy it from Ledger's official store or an authorised reseller, install Ledger Live from ledger.com, connect the device and run the genuine…"
      },
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "How do I restore my Ledger wallet to a new device with the 24-word phrase?",
        "d": "On a genuine new Ledger, open Ledger Live, choose 'Restore from backup' and enter the 24 words in order on the device's own screen with its…"
      }
    ]
  },
  {
    "slug": "crypto-ledger-paraswap-swap-sign",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "How do I sign a ParaSwap swap with a Ledger hardware wallet?",
    "shortQ": "Swapping via ParaSwap (in Ledger Live Discover or the ParaSwap site) with a Ledger involves signing an ERC-20 approval for the spender (if not already approved) and then a swap transaction with the route; the device shows the approval (spender, amount) and the swap details. Some ParaSwap/aggregator transactions use complex contract calls that the device may show as 'blind' or contract data — enable blind signing only for this transaction if needed, verify the spender address, and prefer exact-amount approvals over unlimited ones.",
    "title": "Ledger ParaSwap: Swap Signing and Approval Screens | AutoCat",
    "desc": "Swapping via ParaSwap (in Ledger Live Discover or the ParaSwap site) with a Ledger involves signing an ERC-20 approval for the spender (if not already approved) and then a swap transaction with the…",
    "keywords": "crypto ledger paraswap swap sign, wallet · hardware & backup, how do i sign a paraswap swap with a ledger hardware wallet",
    "lede": "Aggregator swaps are router calls with encoded routes; the hardware wallet decodes the outer function and shows limited details, so trust in the dApp/router matters.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Swapping via ParaSwap (in Ledger Live Discover or the ParaSwap site) with a Ledger involves signing an ERC-20 approval for the spender (if not already approved) and then a swap transaction with the route; the device shows the approval (spender, amount) and the swap details."
      },
      {
        "b": "Most common cause.",
        "t": "An unlimited approval is signed for an unknown spender."
      },
      {
        "b": "The fix.",
        "t": "Check the spender is ParaSwap's router/executor and the network."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Aggregator swaps are router calls with encoded routes; the hardware wallet decodes the outer function and shows limited details, so trust in the dApp/router matters."
        ],
        "code": {
          "lines": [
            "// steps",
            "1. approve spender (token) - check spender address",
            "2. swap tx - check amount, min received",
            "3. verify on device; sign",
            "4. reset approval if unlimited"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An unlimited approval is signed for an unknown spender.",
          "Blind signing is left on permanently.",
          "The minimum received/slippage is high and the swap is sandwiched."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the spender is ParaSwap's router/executor and the network.",
          "Use exact approvals when possible.",
          "Verify min received and slippage before signing; turn off blind signing after."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I sign a ParaSwap swap with a Ledger hardware wallet?",
        "a": "Swapping via ParaSwap (in Ledger Live Discover or the ParaSwap site) with a Ledger involves signing an ERC-20 approval for the spender (if not already approved) and then a swap transaction with the route; the device shows the approval (spender, amount) and the swap details. Some ParaSwap/aggregator transactions use complex contract calls that the device may show as 'blind' or contract data — enable blind signing only for this transaction if needed, verify the spender address, and prefer exact-amount approvals over unlimited ones."
      },
      {
        "q": "Why does the device say 'blind signing'?",
        "a": "The contract call data isn't fully decodable by the device; you enable blind signing to hash-sign the data shown by the app."
      },
      {
        "q": "Is ParaSwap a DEX?",
        "a": "It's an aggregator that routes across DEXs; the router contract is the spender."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ledger-forgot-pin-three-attempts.html",
        "t": "What happens if I forget my Ledger PIN or enter it wrong three times?",
        "d": "After three wrong PIN entries a Ledger wipes itself, but the wipe only erases the encrypted keys on the device — the crypto is still…"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device,…"
      }
    ]
  },
  {
    "slug": "crypto-trezor-one-vs-safe-3",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "What is the difference between Trezor One and Trezor Safe 3?",
    "shortQ": "Trezor One is the older, cheaper device with a small monochrome screen and two buttons, no secure element chip; Trezor Safe 3 (2024) adds a secure element (certified chip for protecting the PIN/keys), a USB-C connector, a slightly larger screen, support for more coins (Solana, Tron etc.) and a similar button layout. Trezor Safe 5 (2024) adds a touchscreen. Both are open-source and use Trezor Suite; choose based on budget, coin support and touchscreen preference.",
    "title": "Trezor One vs Safe 3: Secure Element, USB-C and Coins | AutoCat",
    "desc": "Trezor One is the older, cheaper device with a small monochrome screen and two buttons, no secure element chip; Trezor Safe 3 (2024) adds a secure element (certified chip for protecting the…",
    "keywords": "crypto trezor one vs safe, wallet · hardware & backup, what is the difference between trezor one and trezor safe 3",
    "lede": "Trezor devices store keys in the device's memory; the secure element in Safe 3/5 adds hardware protection against physical extraction attacks.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Trezor One is the older, cheaper device with a small monochrome screen and two buttons, no secure element chip; Trezor Safe 3 (2024) adds a secure element (certified chip for protecting the PIN/keys), a USB-C connector, a slightly larger screen, support for more coins (Solana, Tron etc.) and a similar button layout."
      },
      {
        "b": "Most common cause.",
        "t": "Trezor One is assumed to support every new coin; check the supported assets list."
      },
      {
        "b": "The fix.",
        "t": "Buy from the official store; verify the holographic seal."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Trezor devices store keys in the device's memory; the secure element in Safe 3/5 adds hardware protection against physical extraction attacks."
        ],
        "code": {
          "lines": [
            "Trezor One: buttons, no SE, USB-A/C via adapter",
            "Safe 3: SE chip, USB-C, more assets",
            "Safe 5: touchscreen, SE",
            "// Suite supports all"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Trezor One is assumed to support every new coin; check the supported assets list.",
          "A used device is bought and used without resetting it.",
          "The secure element is assumed to replace the seed backup."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Buy from the official store; verify the holographic seal.",
          "Check coin support in the Trezor app list.",
          "Back up the seed offline regardless of the model."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between Trezor One and Trezor Safe 3?",
        "a": "Trezor One is the older, cheaper device with a small monochrome screen and two buttons, no secure element chip; Trezor Safe 3 (2024) adds a secure element (certified chip for protecting the PIN/keys), a USB-C connector, a slightly larger screen, support for more coins (Solana, Tron etc.) and a similar button layout. Trezor Safe 5 (2024) adds a touchscreen. Both are open-source and use Trezor Suite; choose based on budget, coin support and touchscreen preference."
      },
      {
        "q": "Does Safe 3 use Shamir backup?",
        "a": "Trezor supports single-seed and (on supported models) Shamir SLIP-39 multi-share backup; check the model's firmware."
      },
      {
        "q": "Is the secure element open-source?",
        "a": "Trezor uses an Optiga chip with an open-source implementation for its usage; firmware is open-source."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-trezor-shamir-backup-shares.html",
        "t": "What is a Trezor Shamir backup, and how do the share words work?",
        "d": "Trezor's Shamir Backup uses SLIP-39 to split the wallet seed into several share cards instead of one phrase: a single-share setup gives one…"
      },
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "How do I restore my Ledger wallet to a new device with the 24-word phrase?",
        "d": "On a genuine new Ledger, open Ledger Live, choose 'Restore from backup' and enter the 24 words in order on the device's own screen with its…"
      }
    ]
  },
  {
    "slug": "crypto-trezor-hidden-wallet-passphrase",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "How does the hidden wallet passphrase work on Trezor?",
    "shortQ": "On Trezor, enabling the passphrase feature creates a hidden wallet for each passphrase you enter: the same seed with a different passphrase gives an entirely different set of addresses. Trezor Suite asks for the passphrase at unlock; you can choose 'on device' entry (safer, keeps it off the computer) or 'on host' (keyboard on the computer). Without the passphrase you only see the standard wallet; the passphrase isn't backed up in the seed, so losing it loses the hidden wallet.",
    "title": "Trezor Hidden Wallet: Passphrase Entry on Device vs Host | AutoCat",
    "desc": "On Trezor, enabling the passphrase feature creates a hidden wallet for each passphrase you enter: the same seed with a different passphrase gives an entirely different set of addresses.",
    "keywords": "crypto trezor hidden wallet passphrase, wallet · hardware & backup, how does the hidden wallet passphrase work on trezor",
    "lede": "BIP-39 passphrase derives a different seed; Trezor treats each passphrase as a separate hidden wallet and doesn't store it unless you use a passphrase-enabled session setting.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On Trezor, enabling the passphrase feature creates a hidden wallet for each passphrase you enter: the same seed with a different passphrase gives an entirely different set of addresses."
      },
      {
        "b": "Most common cause.",
        "t": "The passphrase is forgotten and the hidden wallet funds are lost."
      },
      {
        "b": "The fix.",
        "t": "Back up the passphrase separately and test restore."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "BIP-39 passphrase derives a different seed; Trezor treats each passphrase as a separate hidden wallet and doesn't store it unless you use a passphrase-enabled session setting."
        ],
        "code": {
          "lines": [
            "// Suite -> unlock -> Passphrase (hidden wallet)",
            "// enter passphrase -> different wallet/addresses",
            "// entry: on device (safer) or on host",
            "// passphrase not recoverable from seed"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The passphrase is forgotten and the hidden wallet funds are lost.",
          "The passphrase is entered on the host computer with a keylogger present.",
          "The hidden wallet is expected to appear automatically at unlock without the passphrase."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Back up the passphrase separately and test restore.",
          "Prefer on-device entry.",
          "Use a strong passphrase; weak ones are brute-forceable from the seed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the hidden wallet passphrase work on Trezor?",
        "a": "On Trezor, enabling the passphrase feature creates a hidden wallet for each passphrase you enter: the same seed with a different passphrase gives an entirely different set of addresses. Trezor Suite asks for the passphrase at unlock; you can choose 'on device' entry (safer, keeps it off the computer) or 'on host' (keyboard on the computer). Without the passphrase you only see the standard wallet; the passphrase isn't backed up in the seed, so losing it loses the hidden wallet."
      },
      {
        "q": "Is a hidden wallet the same as a second seed?",
        "a": "It's a separate wallet derived from the same seed plus passphrase; restore needs both."
      },
      {
        "q": "Can Trezor Suite remember the passphrase?",
        "a": "There's a session toggle to use a passphrase; check the model's firmware options."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "How do I restore my Ledger wallet to a new device with the 24-word phrase?",
        "d": "On a genuine new Ledger, open Ledger Live, choose 'Restore from backup' and enter the 24 words in order on the device's own screen with its…"
      },
      {
        "h": "/qa/crypto-trezor-passphrase-hidden-wallet.html",
        "t": "Why does my Trezor show an empty wallet after I enter my seed phrase or passphrase?",
        "d": "A passphrase opens a separate hidden wallet; the same seed with a different passphrase gives a different set of addresses"
      }
    ]
  },
  {
    "slug": "crypto-trezor-firmware-verify-signature",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "How do I verify Trezor firmware is genuine before updating?",
    "shortQ": "Trezor firmware is signed by SatoshiLabs; Trezor Suite verifies the signature before installing an update and shows the firmware version/fingerprint. Updates should be done only through Trezor Suite (official download) or the official web wallet, never from email links or third-party sites. Trezor Suite also checks the device's bootloader/secure element (Safe models) authenticity; a firmware that fails verification is not installed.",
    "title": "Trezor Firmware Verification: Signed Firmware and Fingerprints | AutoCat",
    "desc": "Trezor firmware is signed by SatoshiLabs; Trezor Suite verifies the signature before installing an update and shows the firmware version/fingerprint.",
    "keywords": "crypto trezor firmware verify signature, wallet · hardware & backup, how do i verify trezor firmware is genuine before updating",
    "lede": "Each firmware image carries a signature checked against SatoshiLabs' public keys in the bootloader; the device refuses unsigned or wrongly signed firmware.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Trezor firmware is signed by SatoshiLabs; Trezor Suite verifies the signature before installing an update and shows the firmware version/fingerprint."
      },
      {
        "b": "Most common cause.",
        "t": "Firmware is downloaded from a random site/Telegram link and flashed."
      },
      {
        "b": "The fix.",
        "t": "Download only from trezor.io / official Trezor Suite."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Each firmware image carries a signature checked against SatoshiLabs' public keys in the bootloader; the device refuses unsigned or wrongly signed firmware."
        ],
        "code": {
          "lines": [
            "// update flow",
            "Trezor Suite -> Settings -> Firmware -> Update",
            "// signature verified automatically",
            "// never install firmware from email/links"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Firmware is downloaded from a random site/Telegram link and flashed.",
          "The device prompts for a firmware update unexpectedly and the user accepts.",
          "The Suite app is a fake copy that asks for the seed."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Download only from trezor.io / official Trezor Suite.",
          "Read the update changelog and verify version numbers.",
          "If a device asks for seed words during an update, stop — it's a scam."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I verify Trezor firmware is genuine before updating?",
        "a": "Trezor firmware is signed by SatoshiLabs; Trezor Suite verifies the signature before installing an update and shows the firmware version/fingerprint. Updates should be done only through Trezor Suite (official download) or the official web wallet, never from email links or third-party sites. Trezor Suite also checks the device's bootloader/secure element (Safe models) authenticity; a firmware that fails verification is not installed."
      },
      {
        "q": "Can firmware be downgraded?",
        "a": "Trezor firmware generally prevents downgrading to older signed versions; check the official docs."
      },
      {
        "q": "What if verification fails?",
        "a": "Don't install; contact official support and check your Suite download."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ledger-forgot-pin-three-attempts.html",
        "t": "What happens if I forget my Ledger PIN or enter it wrong three times?",
        "d": "After three wrong PIN entries a Ledger wipes itself, but the wipe only erases the encrypted keys on the device — the crypto is still…"
      },
      {
        "h": "/qa/crypto-trezor-passphrase-hidden-wallet.html",
        "t": "Why does my Trezor show an empty wallet after I enter my seed phrase or passphrase?",
        "d": "A passphrase opens a separate hidden wallet; the same seed with a different passphrase gives a different set of addresses"
      }
    ]
  },
  {
    "slug": "crypto-trezor-suite-bridge-troubleshoot",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "Why can't Trezor Suite find my device (bridge/connection error)?",
    "shortQ": "Trezor Suite connects to the device via USB (WebUSB in browser or the Trezor Bridge service for the desktop app). If the device isn't found: use a data-capable USB cable and direct port (avoid hubs), close other apps using the device, install/restart Trezor Bridge if the app asks, update Suite, or try the web app at the official site. On Linux you may need udev rules; on Windows, drivers may need reinstalling. A fake Suite/bridge download is a common scam vector, so download only from the official site.",
    "title": "Trezor Suite Bridge: Connection Troubleshooting Steps | AutoCat",
    "desc": "Trezor Suite connects to the device via USB (WebUSB in browser or the Trezor Bridge service for the desktop app).",
    "keywords": "crypto trezor suite bridge troubleshoot, wallet · hardware & backup, why can't trezor suite find my device (bridge/connection error)",
    "lede": "The host communicates with the device over USB HID; Bridge is a small native service that relays browser requests to the device.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Trezor Suite connects to the device via USB (WebUSB in browser or the Trezor Bridge service for the desktop app)."
      },
      {
        "b": "Most common cause.",
        "t": "A bridge installer is downloaded from a search ad and is malware."
      },
      {
        "b": "The fix.",
        "t": "Use the official Suite and Bridge from trezor.io."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The host communicates with the device over USB HID; Bridge is a small native service that relays browser requests to the device."
        ],
        "code": {
          "lines": [
            "// troubleshooting",
            "cable/port -> close other apps -> install Bridge -> restart",
            "// Linux: udev rules; Windows: drivers",
            "// official Suite only"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A bridge installer is downloaded from a search ad and is malware.",
          "A charge-only cable is used and the device never appears.",
          "Another wallet app is holding the USB connection."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the official Suite and Bridge from trezor.io.",
          "Try a different cable/port; close Ledger Live or other wallet apps.",
          "Check the Suite/bridge version and Linux udev rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't Trezor Suite find my device (bridge/connection error)?",
        "a": "Trezor Suite connects to the device via USB (WebUSB in browser or the Trezor Bridge service for the desktop app). If the device isn't found: use a data-capable USB cable and direct port (avoid hubs), close other apps using the device, install/restart Trezor Bridge if the app asks, update Suite, or try the web app at the official site. On Linux you may need udev rules; on Windows, drivers may need reinstalling. A fake Suite/bridge download is a common scam vector, so download only from the official site."
      },
      {
        "q": "Do I need Trezor Bridge?",
        "a": "The web app uses WebUSB; the desktop app may use Bridge depending on the platform/version."
      },
      {
        "q": "Is my device broken?",
        "a": "Try another computer/cable first; devices rarely fail from connection errors."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ledger-live-synchronization-error.html",
        "t": "How do I fix a Ledger Live synchronization error?",
        "d": "A sync error means Ledger Live cannot fetch your accounts from its blockchain explorers, not that your funds are gone"
      },
      {
        "h": "/qa/crypto-trezor-passphrase-hidden-wallet.html",
        "t": "Why does my Trezor show an empty wallet after I enter my seed phrase or passphrase?",
        "d": "A passphrase opens a separate hidden wallet; the same seed with a different passphrase gives a different set of addresses"
      }
    ]
  },
  {
    "slug": "crypto-keystone-qr-airgapped-sign",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "How does QR-based air-gapped signing work on Keystone?",
    "shortQ": "Keystone is an air-gapped hardware wallet: it never connects by USB/Bluetooth. To sign, the companion app (or Keystone's browser extension) creates a transaction/PSBT and displays it as an animated QR code; you scan the QR with the Keystone camera, review and confirm on its screen, and the device displays a signed QR code that the app scans back and broadcasts. The private key never touches an online device, which reduces remote attack risk; you must verify the details on the Keystone screen because the QR could carry a manipulated transaction.",
    "title": "Keystone Wallet: Air-Gapped QR Signing Flow | AutoCat",
    "desc": "Keystone is an air-gapped hardware wallet: it never connects by USB/Bluetooth. To sign, the companion app (or Keystone's browser extension) creates a transaction/PSBT and displays it as an animated…",
    "keywords": "crypto keystone qr airgapped sign, wallet · hardware & backup, how does qr-based air-gapped signing work on keystone",
    "lede": "Air-gapped devices exchange data optically via QR codes; the signing device holds the keys and returns signed payloads without any network connection.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Keystone is an air-gapped hardware wallet: it never connects by USB/Bluetooth."
      },
      {
        "b": "Most common cause.",
        "t": "The user approves the QR without reviewing details on the device screen."
      },
      {
        "b": "The fix.",
        "t": "Verify recipient, amount and fee on the Keystone screen."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Air-gapped devices exchange data optically via QR codes; the signing device holds the keys and returns signed payloads without any network connection."
        ],
        "code": {
          "lines": [
            "// flow",
            "app builds tx/PSBT -> QR -> Keystone scans",
            "Keystone review & sign -> QR -> app scans",
            "app broadcasts",
            "// supports BTC PSBT, ETH, more"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user approves the QR without reviewing details on the device screen.",
          "The firmware is not updated from the official source.",
          "The QR is scanned from a screenshot of a different transaction."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Verify recipient, amount and fee on the Keystone screen.",
          "Update firmware from the official site only.",
          "Use the Keystone companion app/extension from the official source."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does QR-based air-gapped signing work on Keystone?",
        "a": "Keystone is an air-gapped hardware wallet: it never connects by USB/Bluetooth. To sign, the companion app (or Keystone's browser extension) creates a transaction/PSBT and displays it as an animated QR code; you scan the QR with the Keystone camera, review and confirm on its screen, and the device displays a signed QR code that the app scans back and broadcasts. The private key never touches an online device, which reduces remote attack risk; you must verify the details on the Keystone screen because the QR could carry a manipulated transaction."
      },
      {
        "q": "Is air-gapped completely safe?",
        "a": "It reduces remote attack surface, but physical theft, phishing of the seed at setup and firmware supply chain risks remain."
      },
      {
        "q": "Does Keystone support Ethereum?",
        "a": "Yes, via the companion app/extension; check the supported chains and app version."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ledger-live-synchronization-error.html",
        "t": "How do I fix a Ledger Live synchronization error?",
        "d": "A sync error means Ledger Live cannot fetch your accounts from its blockchain explorers, not that your funds are gone"
      },
      {
        "h": "/qa/crypto-trezor-passphrase-hidden-wallet.html",
        "t": "Why does my Trezor show an empty wallet after I enter my seed phrase or passphrase?",
        "d": "A passphrase opens a separate hidden wallet; the same seed with a different passphrase gives a different set of addresses"
      }
    ]
  },
  {
    "slug": "crypto-ellipal-airgapped-qr",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "How does Ellipal's air-gapped wallet work?",
    "shortQ": "Ellipal's hardware wallets are air-gapped: the device has no network modules (no Wi-Fi, Bluetooth, USB data) and exchanges transaction data with the Ellipal mobile app via QR codes. You build the transaction in the app, scan the QR on the device, confirm, then scan the signed QR back into the app to broadcast. Ellipal emphasizes full isolation and a tamper-resistant design; the trade-off is a more manual flow and reliance on the app's supported coins and firmware.",
    "title": "Ellipal Titan: Air-Gapped QR Wallet and App | AutoCat",
    "desc": "Ellipal's hardware wallets are air-gapped: the device has no network modules (no Wi-Fi, Bluetooth, USB data) and exchanges transaction data with the Ellipal mobile app via QR codes.",
    "keywords": "crypto ellipal airgapped qr, wallet · hardware & backup, how does ellipal's air-gapped wallet work",
    "lede": "Like other air-gapped wallets, Ellipal moves data only via camera/QR, so the private keys stay on the device offline.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Ellipal's hardware wallets are air-gapped: the device has no network modules (no Wi-Fi, Bluetooth, USB data) and exchanges transaction data with the Ellipal mobile app via QR codes."
      },
      {
        "b": "Most common cause.",
        "t": "The seed is entered on the phone app instead of the device."
      },
      {
        "b": "The fix.",
        "t": "Generate/restore the seed only on the device."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Like other air-gapped wallets, Ellipal moves data only via camera/QR, so the private keys stay on the device offline."
        ],
        "code": {
          "lines": [
            "// flow",
            "app -> QR -> Ellipal device -> sign -> QR -> app broadcast",
            "// no USB/WiFi/Bluetooth on device",
            "// supported coins via Ellipal app"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The seed is entered on the phone app instead of the device.",
          "A coin isn't supported in the app and the user sends to an unsupported address.",
          "The QR is signed without checking the device screen."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Generate/restore the seed only on the device.",
          "Verify recipients and amounts on the device screen.",
          "Download the app from official stores and keep firmware updated via official files."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Ellipal's air-gapped wallet work?",
        "a": "Ellipal's hardware wallets are air-gapped: the device has no network modules (no Wi-Fi, Bluetooth, USB data) and exchanges transaction data with the Ellipal mobile app via QR codes. You build the transaction in the app, scan the QR on the device, confirm, then scan the signed QR back into the app to broadcast. Ellipal emphasizes full isolation and a tamper-resistant design; the trade-off is a more manual flow and reliance on the app's supported coins and firmware."
      },
      {
        "q": "Can Ellipal be hacked remotely?",
        "a": "The device has no network connection; remote risk comes through the phone app and QR payloads."
      },
      {
        "q": "Does Ellipal support staking?",
        "a": "Check the app's supported coins/features, which vary by version."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "How do I restore my Ledger wallet to a new device with the 24-word phrase?",
        "d": "On a genuine new Ledger, open Ledger Live, choose 'Restore from backup' and enter the 24 words in order on the device's own screen with its…"
      },
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "How do I check that a Ledger hardware wallet is genuine before using it?",
        "d": "Buy it from Ledger's official store or an authorised reseller, install Ledger Live from ledger.com, connect the device and run the genuine…"
      }
    ]
  },
  {
    "slug": "crypto-safepal-airgapped-s1-wallet",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "How does SafePal's air-gapped S1 wallet work?",
    "shortQ": "SafePal S1 is an air-gapped hardware wallet that communicates with the SafePal mobile app via QR codes (the device has a camera for scanning and a screen for displaying QR); keys are generated and stored on the device, and the app builds/broadcasts transactions. It supports many coins, has a tamper-proof self-destruct mechanism (opening the device wipes keys), and uses a seed phrase backup. As with any air-gapped device, verify details on the S1 screen and download the app/updates from official sources.",
    "title": "SafePal S1: Air-Gapped QR Wallet With Mobile App | AutoCat",
    "desc": "SafePal S1 is an air-gapped hardware wallet that communicates with the SafePal mobile app via QR codes (the device has a camera for scanning and a screen for displaying QR); keys are generated and…",
    "keywords": "crypto safepal airgapped s1 wallet, wallet · hardware & backup, how does safepal's air-gapped s1 wallet work",
    "lede": "The S1 never connects to a network; transactions are exchanged optically via QR between the phone app and the device.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SafePal S1 is an air-gapped hardware wallet that communicates with the SafePal mobile app via QR codes (the device has a camera for scanning and a screen for displaying QR); keys are generated and stored on the device, and the app builds/broadcasts transactions."
      },
      {
        "b": "Most common cause.",
        "t": "The seed is imported into the phone app instead of the device."
      },
      {
        "b": "The fix.",
        "t": "Set up and back up the seed on the S1 itself."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The S1 never connects to a network; transactions are exchanged optically via QR between the phone app and the device."
        ],
        "code": {
          "lines": [
            "// flow",
            "app builds tx -> QR -> S1 scans & signs -> QR -> app broadcasts",
            "// seed backed up on device setup",
            "// tamper self-destruct"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The seed is imported into the phone app instead of the device.",
          "S1 firmware/app updates are installed from unofficial links.",
          "Users skip checking the device screen before signing."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set up and back up the seed on the S1 itself.",
          "Verify transaction details on the device display.",
          "Use official SafePal app and firmware update files."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does SafePal's air-gapped S1 wallet work?",
        "a": "SafePal S1 is an air-gapped hardware wallet that communicates with the SafePal mobile app via QR codes (the device has a camera for scanning and a screen for displaying QR); keys are generated and stored on the device, and the app builds/broadcasts transactions. It supports many coins, has a tamper-proof self-destruct mechanism (opening the device wipes keys), and uses a seed phrase backup. As with any air-gapped device, verify details on the S1 screen and download the app/updates from official sources."
      },
      {
        "q": "Does S1 need a battery?",
        "a": "Yes, it is a battery-powered device charged by USB; data is only exchanged via QR."
      },
      {
        "q": "Can I recover the wallet if the device is lost?",
        "a": "Yes, with the seed phrase on a replacement compatible wallet; the seed is the backup."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ledger-forgot-pin-three-attempts.html",
        "t": "What happens if I forget my Ledger PIN or enter it wrong three times?",
        "d": "After three wrong PIN entries a Ledger wipes itself, but the wipe only erases the encrypted keys on the device — the crypto is still…"
      },
      {
        "h": "/qa/crypto-trezor-passphrase-hidden-wallet.html",
        "t": "Why does my Trezor show an empty wallet after I enter my seed phrase or passphrase?",
        "d": "A passphrase opens a separate hidden wallet; the same seed with a different passphrase gives a different set of addresses"
      }
    ]
  },
  {
    "slug": "crypto-slip39-shamir-shares-backup",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "What is SLIP-39 Shamir backup and how do shares work?",
    "shortQ": "SLIP-39 splits a wallet seed into multiple share mnemonics (each 20 words) using Shamir's Secret Sharing: you choose a threshold (e.g., 2-of-3 or 3-of-5) and any threshold number of shares reconstruct the seed; fewer shares reveal nothing. It's supported by Trezor (on supported models), Keystone and some others. It reduces single-point failure (one backup lost/stolen) but adds complexity: you must store shares separately, label groups/thresholds correctly, and test recovery.",
    "title": "SLIP-39 Shamir Backup: Threshold Shares for Seed Recovery | AutoCat",
    "desc": "SLIP-39 splits a wallet seed into multiple share mnemonics (each 20 words) using Shamir's Secret Sharing: you choose a threshold (e.g., 2-of-3 or 3-of-5) and any threshold number of shares…",
    "keywords": "crypto slip39 shamir shares backup, wallet · hardware & backup, what is slip-39 shamir backup and how do shares work",
    "lede": "Shamir's Secret Sharing generates a polynomial with the secret as the constant term; each share is a point and any threshold points reconstruct the secret.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SLIP-39 splits a wallet seed into multiple share mnemonics (each 20 words) using Shamir's Secret Sharing: you choose a threshold (e.g., 2-of-3 or 3-of-5) and any threshold number of shares reconstruct the seed; fewer shares reveal nothing."
      },
      {
        "b": "Most common cause.",
        "t": "All shares are stored in the same place, defeating the purpose."
      },
      {
        "b": "The fix.",
        "t": "Store shares in separate secure locations."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Shamir's Secret Sharing generates a polynomial with the secret as the constant term; each share is a point and any threshold points reconstruct the secret."
        ],
        "code": {
          "lines": [
            "// SLIP-39 example: 2-of-3 shares",
            "share1 (20 words), share2, share3",
            "any 2 -> recover seed; 1 share -> nothing",
            "// single-share: 'Single' or 'Basic' backup mode"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "All shares are stored in the same place, defeating the purpose.",
          "The threshold/group metadata is lost and shares can't be combined.",
          "Shares are mixed between different seeds."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Store shares in separate secure locations.",
          "Record the threshold and share identifiers with the backup.",
          "Test recovery with the shares before relying on it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is SLIP-39 Shamir backup and how do shares work?",
        "a": "SLIP-39 splits a wallet seed into multiple share mnemonics (each 20 words) using Shamir's Secret Sharing: you choose a threshold (e.g., 2-of-3 or 3-of-5) and any threshold number of shares reconstruct the seed; fewer shares reveal nothing. It's supported by Trezor (on supported models), Keystone and some others. It reduces single-point failure (one backup lost/stolen) but adds complexity: you must store shares separately, label groups/thresholds correctly, and test recovery."
      },
      {
        "q": "Is SLIP-39 the same as BIP-39?",
        "a": "No; SLIP-39 is a Shamir multi-share backup for the master secret; BIP-39 is a single mnemonic."
      },
      {
        "q": "Do all wallets support SLIP-39?",
        "a": "No; check compatibility. SLIP-39 shares require a wallet that supports SLIP-39 to restore."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-trezor-shamir-backup-shares.html",
        "t": "What is a Trezor Shamir backup, and how do the share words work?",
        "d": "Trezor's Shamir Backup uses SLIP-39 to split the wallet seed into several share cards instead of one phrase: a single-share setup gives one…"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device,…"
      }
    ]
  },
  {
    "slug": "crypto-steel-plate-seed-stamp-guide",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "How do I back up a seed phrase on a steel plate safely?",
    "shortQ": "A steel plate backup stamps or engraves the seed words (or part of them) into metal so it survives fire/flood. Do it yourself with letter punches and blank plates, or use a product where you assemble letters yourself; never use a commercial engraving service that sees your words, and never type the seed into a website to order a custom plate. Include the first 4 letters of each BIP-39 word (enough for unique identification), keep the plate stored somewhere separate from the device, and test that you can read it back.",
    "title": "Steel Plate Seed Backup: Stamping Words Without Exposure | AutoCat",
    "desc": "A steel plate backup stamps or engraves the seed words (or part of them) into metal so it survives fire/flood.",
    "keywords": "crypto steel plate seed stamp, wallet · hardware & backup, how do i back up a seed phrase on a steel plate safely",
    "lede": "Metal backups protect against physical destruction; the seed's secrecy depends on nobody else seeing it during creation or storage.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A steel plate backup stamps or engraves the seed words (or part of them) into metal so it survives fire/flood."
      },
      {
        "b": "Most common cause.",
        "t": "An online custom engraving service receives the full seed."
      },
      {
        "b": "The fix.",
        "t": "Stamp it yourself with punches on a blank steel plate."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Metal backups protect against physical destruction; the seed's secrecy depends on nobody else seeing it during creation or storage."
        ],
        "code": {
          "lines": [
            "// DIY steel backup",
            "BIP-39 words unique in 4 letters",
            "stamp letters with punches, no photo/phone",
            "store in a safe/fireproof box off-site"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An online custom engraving service receives the full seed.",
          "The plate is stored next to the hardware wallet and both are stolen.",
          "Only the first 3 letters are stamped and two words share a prefix."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Stamp it yourself with punches on a blank steel plate.",
          "Use the 4-letter prefix of each BIP-39 word.",
          "Store the plate hidden and separate from the device."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I back up a seed phrase on a steel plate safely?",
        "a": "A steel plate backup stamps or engraves the seed words (or part of them) into metal so it survives fire/flood. Do it yourself with letter punches and blank plates, or use a product where you assemble letters yourself; never use a commercial engraving service that sees your words, and never type the seed into a website to order a custom plate. Include the first 4 letters of each BIP-39 word (enough for unique identification), keep the plate stored somewhere separate from the device, and test that you can read it back."
      },
      {
        "q": "Are 4 letters enough for each word?",
        "a": "Yes for BIP-39 English words: 4 letters uniquely identify each word in the list."
      },
      {
        "q": "Do I need to stamp the word index numbers?",
        "a": "Yes. Stamp the word index numbers alongside the words so the order of the 24 words is preserved and can be read back correctly."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "How do I restore my Ledger wallet to a new device with the 24-word phrase?",
        "d": "On a genuine new Ledger, open Ledger Live, choose 'Restore from backup' and enter the 24 words in order on the device's own screen with its…"
      },
      {
        "h": "/qa/crypto-ledger-forgot-pin-three-attempts.html",
        "t": "What happens if I forget my Ledger PIN or enter it wrong three times?",
        "d": "After three wrong PIN entries a Ledger wipes itself, but the wipe only erases the encrypted keys on the device — the crypto is still…"
      }
    ]
  },
  {
    "slug": "crypto-inheritance-crypto-seed-plan",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "How do I set up a crypto inheritance plan for my seed phrase?",
    "shortQ": "An inheritance plan lets someone you trust access funds if you die or become incapacitated: leave clear instructions (what exists, where the hardware wallet/seed backup is, how to restore it) with a lawyer or a safe, and consider technical designs like a multisig with an heir/lawyer as one key, or time-locked recovery (a dead-man switch service). Plain seed backups stored with instructions are simplest but risky if the holder is untrusted; don't put the seed in a will/widely-read document, and rehearse the recovery steps with a small test amount.",
    "title": "Crypto Inheritance: Instructions, Multisig or Timelock for Heirs | AutoCat",
    "desc": "An inheritance plan lets someone you trust access funds if you die or become incapacitated: leave clear instructions (what exists, where the hardware wallet/seed backup is, how to restore it) with a…",
    "keywords": "crypto inheritance crypto seed plan, wallet · hardware & backup, how do i set up a crypto inheritance plan for my seed phrase",
    "lede": "Heirs need both access to the keys and the knowledge of how to use them; technical designs trade trust in a third party for security of the seed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An inheritance plan lets someone you trust access funds if you die or become incapacitated: leave clear instructions (what exists, where the hardware wallet/seed backup is, how to restore it) with a lawyer or a safe, and consider technical designs like a multisig with an heir/lawyer as one key, or time-locked recovery (a dead-man switch service)."
      },
      {
        "b": "Most common cause.",
        "t": "The seed is written in a public will and leaked."
      },
      {
        "b": "The fix.",
        "t": "Document the steps and locations, store securely."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Heirs need both access to the keys and the knowledge of how to use them; technical designs trade trust in a third party for security of the seed."
        ],
        "code": {
          "lines": [
            "// plan components",
            "1. written instructions (not the seed itself)",
            "2. location of device/backup & passphrase",
            "3. multisig / timelock option",
            "4. rehearsal with small amount"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The seed is written in a public will and leaked.",
          "Instructions exist but the heir doesn't know how to restore or which passphrase to use.",
          "A 'recovery service' inherits the seed and can drain it."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Document the steps and locations, store securely.",
          "Consider multisig where an heir/attorney holds one key.",
          "Test the recovery plan with a small amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set up a crypto inheritance plan for my seed phrase?",
        "a": "An inheritance plan lets someone you trust access funds if you die or become incapacitated: leave clear instructions (what exists, where the hardware wallet/seed backup is, how to restore it) with a lawyer or a safe, and consider technical designs like a multisig with an heir/lawyer as one key, or time-locked recovery (a dead-man switch service). Plain seed backups stored with instructions are simplest but risky if the holder is untrusted; don't put the seed in a will/widely-read document, and rehearse the recovery steps with a small test amount."
      },
      {
        "q": "Should the seed be in a will?",
        "a": "Not the seed itself in a widely probated document; leave instructions to a secure location or split control with multisig."
      },
      {
        "q": "Can a time-locked service help?",
        "a": "Dead-man switches can release instructions later, but they add a third party you must trust."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hardware-wallet-contract-data-disabled.html",
        "t": "Why does my hardware wallet say contract data or blind signing is disabled?",
        "d": "The Ethereum app keeps clear-signing and blind-signing switches off until you enable them on the device"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device,…"
      }
    ]
  },
  {
    "slug": "crypto-memorizing-seed-phrase-danger",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "Can I just memorize my seed phrase instead of writing it down?",
    "shortQ": "Memorizing a 12 or 24-word phrase is unreliable: under stress, injury or after years, word order is easy to forget or mix up, and there is no safe reset. Human memory also doesn't handle partial theft (someone can coerce you). Treat memorization as an extra check at most, not the primary backup: write/stamp the seed offline and store it securely, and use a passphrase or multisig for added protection.",
    "title": "Memorizing a Seed Phrase: Why Offline Backups Still Matter | AutoCat",
    "desc": "Memorizing a 12 or 24-word phrase is unreliable: under stress, injury or after years, word order is easy to forget or mix up, and there is no safe reset.",
    "keywords": "crypto memorizing seed phrase danger, wallet · hardware & backup, can i just memorize my seed phrase instead of writing it down",
    "lede": "The seed phrase is the sole key to the wallet; losing any part means permanent loss of funds, and memory is not a reliable storage medium.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Memorizing a 12 or 24-word phrase is unreliable: under stress, injury or after years, word order is easy to forget or mix up, and there is no safe reset."
      },
      {
        "b": "Most common cause.",
        "t": "The seed is only memorized and then forgotten after an accident."
      },
      {
        "b": "The fix.",
        "t": "Write the seed offline and verify a restore."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The seed phrase is the sole key to the wallet; losing any part means permanent loss of funds, and memory is not a reliable storage medium."
        ],
        "code": {
          "lines": [
            "// bad idea",
            "memorize only -> high risk of loss",
            "// better",
            "offline written/steel backup + secure location",
            "// extra: passphrase/multisig"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The seed is only memorized and then forgotten after an accident.",
          "Word order is remembered incorrectly and the checksum fails.",
          "The phrase is recorded in a cloud note/phone for convenience."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Write the seed offline and verify a restore.",
          "Store backups in secure, separate locations.",
          "Consider multisig for large amounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I just memorize my seed phrase instead of writing it down?",
        "a": "Memorizing a 12 or 24-word phrase is unreliable: under stress, injury or after years, word order is easy to forget or mix up, and there is no safe reset. Human memory also doesn't handle partial theft (someone can coerce you). Treat memorization as an extra check at most, not the primary backup: write/stamp the seed offline and store it securely, and use a passphrase or multisig for added protection."
      },
      {
        "q": "What if I forget one word?",
        "a": "A checksum-valid guess can sometimes be brute-forced for a single missing word, but multiple missing words/order are practically unrecoverable."
      },
      {
        "q": "Is online storage safe?",
        "a": "Cloud notes/email/photos are a primary target for hackers; keep seeds offline."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device,…"
      },
      {
        "h": "/qa/crypto-ledger-forgot-pin-three-attempts.html",
        "t": "What happens if I forget my Ledger PIN or enter it wrong three times?",
        "d": "After three wrong PIN entries a Ledger wipes itself, but the wipe only erases the encrypted keys on the device — the crypto is still…"
      }
    ]
  },
  {
    "slug": "crypto-seed-split-encrypted-usb-backup",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Wallet · Hardware & Backup",
    "question": "Is an encrypted USB drive a good way to back up a seed phrase?",
    "shortQ": "Storing an encrypted seed (e.g., VeraCrypt container, age/gpg-encrypted file with a strong passphrase) on a USB drive is possible but adds failure modes: drives fail/corrupt, encryption tools and password must also survive, and malware on a computer you use to decrypt can capture the seed. It's better than a plaintext text file but worse than an offline steel/paper backup; if used, make two copies in separate locations, use a strong passphrase you don't reuse, and verify a restore before relying on it.",
    "title": "Encrypted USB Seed Backup: Risks of Digital Copies | AutoCat",
    "desc": "Storing an encrypted seed (e.g., VeraCrypt container, age/gpg-encrypted file with a strong passphrase) on a USB drive is possible but adds failure modes: drives fail/corrupt, encryption tools and…",
    "keywords": "crypto seed split encrypted usb, wallet · hardware & backup, is an encrypted usb drive a good way to back up a seed phrase",
    "lede": "Digital copies inherit the security of the device and software; encryption protects against theft of the drive but not against malware/keyloggers at decryption time.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Storing an encrypted seed (e.g., VeraCrypt container, age/gpg-encrypted file with a strong passphrase) on a USB drive is possible but adds failure modes: drives fail/corrupt, encryption tools and password must also survive, and malware on a computer you use to decrypt can capture the seed."
      },
      {
        "b": "Most common cause.",
        "t": "A single USB is the only backup and it stops working."
      },
      {
        "b": "The fix.",
        "t": "Prefer offline steel/paper; if digital, encrypt and duplicate across locations."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Digital copies inherit the security of the device and software; encryption protects against theft of the drive but not against malware/keyloggers at decryption time."
        ],
        "code": {
          "lines": [
            "// risk list",
            "drive failure / lost password / malware / file corruption",
            "// if using: 2 copies, strong passphrase, test restore",
            "// prefer offline steel/paper for the seed"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A single USB is the only backup and it stops working.",
          "The seed file is stored unencrypted on the computer/cloud.",
          "The decryption passphrase is stored in a password manager with the same computer compromised."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Prefer offline steel/paper; if digital, encrypt and duplicate across locations.",
          "Test the restore before relying on it.",
          "Use a trusted, offline machine to decrypt when needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is an encrypted USB drive a good way to back up a seed phrase?",
        "a": "Storing an encrypted seed (e.g., VeraCrypt container, age/gpg-encrypted file with a strong passphrase) on a USB drive is possible but adds failure modes: drives fail/corrupt, encryption tools and password must also survive, and malware on a computer you use to decrypt can capture the seed. It's better than a plaintext text file but worse than an offline steel/paper backup; if used, make two copies in separate locations, use a strong passphrase you don't reuse, and verify a restore before relying on it."
      },
      {
        "q": "Is an encrypted file safe from thieves?",
        "a": "Yes if the passphrase is strong and not stored with it, but a keylogger/malware at decryption time can still capture the seed."
      },
      {
        "q": "What if the USB drive is lost?",
        "a": "If encrypted with a strong passphrase, the seed is not exposed; if not, it's gone to whoever finds it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-ledger-restore-new-device-24-words.html",
        "t": "How do I restore my Ledger wallet to a new device with the 24-word phrase?",
        "d": "On a genuine new Ledger, open Ledger Live, choose 'Restore from backup' and enter the 24 words in order on the device's own screen with its…"
      },
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "How do I check that a Ledger hardware wallet is genuine before using it?",
        "d": "Buy it from Ledger's official store or an authorised reseller, install Ledger Live from ledger.com, connect the device and run the genuine…"
      }
    ]
  },
  {
    "slug": "crypto-approval-revoke-multicall-batch-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "Can I revoke several token approvals in one transaction?",
    "shortQ": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a revoke tool that groups them, paying one base transaction cost plus per-call gas (each ERC-20 approve is roughly 20-50k gas depending on whether the slot goes to zero). Batch tools may not work for non-standard tokens (e.g., USDT's approve requires resetting to 0 before setting a new value, but 0→0 is fine) or for NFTs, and each chain needs its own revoke transaction. Revoking is on-chain and costs gas.",
    "title": "Batch Revoke Approvals: Multicall and Gas per Approval | AutoCat",
    "desc": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a revoke tool that groups them, paying one base transaction cost…",
    "keywords": "crypto approval revoke multicall batch, security · phishing & approvals, can i revoke several token approvals in one transaction",
    "lede": "Revoking sets the allowance storage slot back to zero; multicall bundles several such calls into a single transaction from the owner's address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a revoke tool that groups them, paying one base transaction cost plus per-call gas (each ERC-20 approve is roughly 20-50k gas depending on whether the slot goes to zero)."
      },
      {
        "b": "Most common cause.",
        "t": "Revoking is assumed free or batched across chains automatically."
      },
      {
        "b": "The fix.",
        "t": "Batch revokes per chain and check each spender."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Revoking sets the allowance storage slot back to zero; multicall bundles several such calls into a single transaction from the owner's address."
        ],
        "code": {
          "lines": [
            "// Multicall3",
            "aggregate([",
            "  tokenA.approve(spenderA, 0),",
            "  tokenB.approve(spenderB, 0)",
            "])",
            "// revoke.cash / Rabby approvals: batch on one chain"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Revoking is assumed free or batched across chains automatically.",
          "USDT approval is attempted from non-zero to non-zero without resetting to zero.",
          "The batch fails entirely if one call reverts (check the aggregation method)."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Batch revokes per chain and check each spender.",
          "Keep approvals you use; revoke old/unlimited ones.",
          "Confirm the revoke transaction on the explorer."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I revoke several token approvals in one transaction?",
        "a": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a revoke tool that groups them, paying one base transaction cost plus per-call gas (each ERC-20 approve is roughly 20-50k gas depending on whether the slot goes to zero). Batch tools may not work for non-standard tokens (e.g., USDT's approve requires resetting to 0 before setting a new value, but 0→0 is fine) or for NFTs, and each chain needs its own revoke transaction. Revoking is on-chain and costs gas."
      },
      {
        "q": "Does a failed batch revoke leave some approvals revoked?",
        "a": "With aggregate (non-revert-tolerant) the whole transaction reverts; tryAggregate/individual calls may allow partial success."
      },
      {
        "q": "Are NFT approvals included?",
        "a": "ERC-721/1155 use setApprovalForAll per collection; they need separate calls."
      }
    ],
    "links": [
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
    "slug": "crypto-approval-unlimited-vs-exact-allowance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "Is an unlimited token approval dangerous?",
    "shortQ": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until you revoke it; it saves transactions but if the spender contract is exploited or malicious, all your tokens of that type can be drained. An exact approval only allows the amount of the current transaction and is safer; some tokens (USDT) require resetting an existing non-zero allowance to zero before setting a new value. For active protocols, exact approvals per transaction or periodic limits are safer.",
    "title": "Unlimited vs Exact Token Approvals: Risk and USDT Reset Rule | AutoCat",
    "desc": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until you revoke it; it saves transactions but if the spender…",
    "keywords": "crypto approval unlimited vs exact, security · phishing & approvals, is an unlimited token approval dangerous",
    "lede": "ERC-20 allowances persist in contract storage; a spender can call transferFrom up to the allowance until it's changed or revoked.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until you revoke it; it saves transactions but if the spender contract is exploited or malicious, all your tokens of that type can be drained."
      },
      {
        "b": "Most common cause.",
        "t": "Unlimited approval is given to an unknown/new protocol."
      },
      {
        "b": "The fix.",
        "t": "Prefer exact approvals; use unlimited only for trusted, battle-tested contracts you use often."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "ERC-20 allowances persist in contract storage; a spender can call transferFrom up to the allowance until it's changed or revoked."
        ],
        "code": {
          "lines": [
            "token.approve(spender, MaxUint256)   // unlimited",
            "token.approve(spender, amount)       // exact",
            "// USDT: approve(spender, 0) then approve(spender, amount)",
            "// read: token.allowance(owner, spender)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Unlimited approval is given to an unknown/new protocol.",
          "USDT second approve fails because the allowance isn't reset first.",
          "Approvals are assumed to expire after the transaction."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Prefer exact approvals; use unlimited only for trusted, battle-tested contracts you use often.",
          "Revoke unlimited approvals you no longer need.",
          "Use a hardware wallet or a separate wallet with small balances for risky dApps."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is an unlimited token approval dangerous?",
        "a": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until you revoke it; it saves transactions but if the spender contract is exploited or malicious, all your tokens of that type can be drained. An exact approval only allows the amount of the current transaction and is safer; some tokens (USDT) require resetting an existing non-zero allowance to zero before setting a new value. For active protocols, exact approvals per transaction or periodic limits are safer."
      },
      {
        "q": "Does an unlimited approval let the spender take my whole balance?",
        "a": "Yes. An unlimited approval lets the spender transfer any amount of that token from your wallet, up to your full balance, until you change or revoke the allowance."
      },
      {
        "q": "Can I set a custom max limit?",
        "a": "Yes; any amount below the max is an 'exact' style approval, e.g., $1,000."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-sign-typed-data-message-phishing.html",
        "t": "Is signing a message with my wallet dangerous? What is the difference between sign-in and typed data?",
        "d": "A plain message signature used for sign-in proves you own an address and cannot move funds by itself, so 'Sign in with Ethereum' is usually…"
      },
      {
        "h": "/qa/crypto-sec-phishing-email-display-name-spoof.html",
        "t": "The email says it's from my exchange — how can I tell it's fake if the sender name looks right?",
        "d": "The sender name in an email is just text the sender types: a phishing message can display 'Binance Support' while the actual address is…"
      }
    ]
  },
  {
    "slug": "crypto-approval-permit-signature-nonce-replay",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "Why can't an EIP-2612 permit signature be replayed?",
    "shortQ": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction. Replay is prevented by a per-owner nonce (incremented after each permit succeeds), a deadline after which the permit is invalid, and the EIP-712 domain separator that includes the token contract address and chain ID (so a signature on one token/chain is invalid on another). The spender submits the permit (owner, spender, value, deadline, v, r, s) and anyone can use it before the deadline, so treat a signed permit as a live approval.",
    "title": "EIP-2612 Permit: Nonce, Deadline and Domain Replay Protection | AutoCat",
    "desc": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction.",
    "keywords": "crypto approval permit signature nonce, security · phishing & approvals, why can't an eip-2612 permit signature be replayed",
    "lede": "Permit uses the EIP-712 structured signature hash with a domain (contract, chainId) and a nonce; the token contract verifies and increments the nonce.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction."
      },
      {
        "b": "Most common cause.",
        "t": "The permit's spender is not checked and a malicious contract receives the approval."
      },
      {
        "b": "The fix.",
        "t": "Verify the spender address and value before signing a permit."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Permit uses the EIP-712 structured signature hash with a domain (contract, chainId) and a nonce; the token contract verifies and increments the nonce."
        ],
        "code": {
          "lines": [
            "permit(owner, spender, value, deadline, v, r, s)",
            "// nonce = token.nonces(owner)",
            "// domain: { name, version, chainId, verifyingContract }",
            "// deadline in unix seconds"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The permit's spender is not checked and a malicious contract receives the approval.",
          "The deadline is far in the future and the signature can be used later.",
          "The signature is shared publicly before being submitted and is front-run."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Verify the spender address and value before signing a permit.",
          "Use short deadlines.",
          "Revoke permit-induced allowances after use if needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't an EIP-2612 permit signature be replayed?",
        "a": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction. Replay is prevented by a per-owner nonce (incremented after each permit succeeds), a deadline after which the permit is invalid, and the EIP-712 domain separator that includes the token contract address and chain ID (so a signature on one token/chain is invalid on another). The spender submits the permit (owner, spender, value, deadline, v, r, s) and anyone can use it before the deadline, so treat a signed permit as a live approval."
      },
      {
        "q": "Is a permit signature the same as a transaction?",
        "a": "No; it's off-chain, but once submitted it has the same effect as an approve transaction."
      },
      {
        "q": "Can a permit signature be revoked?",
        "a": "Only by spending the allowance or changing it with a transaction; a permit itself can be used until nonce/deadline prevent it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-address-poisoning-invoice-history.html",
        "t": "Why does a lookalike address appear in my transaction history, and could it redirect a payment?",
        "d": "Address poisoning sends a zero-value or tiny transfer from an address sharing the first and last characters with one of yours, so the fake…"
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Should I revoke unlimited token approvals, and how do I do it?",
        "d": "An unlimited approval lets a spender move that token forever; revoke it to zero when the dApp no longer needs it"
      }
    ]
  },
  {
    "slug": "crypto-approval-erc20-allowance-read-onchain",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "How do I check the token allowance I've granted to a spender?",
    "shortQ": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It returns the remaining allowance in the token's smallest units (scale by decimals); an unlimited approval shows a huge number like 2^256−1 (or the max value used by the app). Explorers also show approval events, and revoke tools list approvals by scanning history. Check the spender name/address to know which protocol it is.",
    "title": "Reading ERC-20 Allowance On-Chain and on Explorers | AutoCat",
    "desc": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool).",
    "keywords": "crypto approval erc20 allowance read, security · phishing & approvals, how do i check the token allowance i've granted to a spender",
    "lede": "Allowance is a mapping (owner => spender => amount) in the ERC-20 contract; transferFrom decrements it (unless unlimited style tokens ignore it).",
    "short": [
      {
        "b": "The short answer.",
        "t": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool)."
      },
      {
        "b": "Most common cause.",
        "t": "The raw allowance number is read as whole tokens (forgot decimals)."
      },
      {
        "b": "The fix.",
        "t": "Use the explorer's token approvals page or a revoke tool to see all approvals."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Allowance is a mapping (owner => spender => amount) in the ERC-20 contract; transferFrom decrements it (unless unlimited style tokens ignore it)."
        ],
        "code": {
          "lines": [
            "// function allowance(address owner, address spender) view returns (uint256)",
            "token.allowance(you, spender) // e.g. 115792089... = unlimited",
            "// scale: amount / 10^decimals",
            "// explorer: Token Approvals page / Read Contract"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The raw allowance number is read as whole tokens (forgot decimals).",
          "Max uint256 is interpreted as a small number.",
          "The allowance is checked on the wrong chain."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the explorer's token approvals page or a revoke tool to see all approvals.",
          "Scale by decimals; max uint represents unlimited.",
          "Revoke or adjust allowances not needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check the token allowance I've granted to a spender?",
        "a": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It returns the remaining allowance in the token's smallest units (scale by decimals); an unlimited approval shows a huge number like 2^256−1 (or the max value used by the app). Explorers also show approval events, and revoke tools list approvals by scanning history. Check the spender name/address to know which protocol it is."
      },
      {
        "q": "Do allowances expire automatically?",
        "a": "No; they stay until changed or revoked (unless the token has special logic)."
      },
      {
        "q": "What does a decrementing allowance look like?",
        "a": "Some tokens reduce the allowance on each transferFrom; others (USDT) only reduce for exact approvals."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-sec-qr-code-phishing-wallet.html",
        "t": "Can a QR code in an email or a sticker steal crypto? How do I check before scanning?",
        "d": "A QR code is only text — an address, a WalletConnect pair or a web link — so an attacker can put a fake one on a payment counter, paste it…"
      }
    ]
  },
  {
    "slug": "crypto-approval-permit2-allowance-transfer-expiry",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "How does Permit2's AllowanceTransfer expiration work?",
    "shortQ": "Permit2 has two modes: SignatureTransfer (single-use, no stored allowance, nonce bitmap) and AllowanceTransfer (you sign a PermitSingle/PermitBatch with details: token, amount, expiration timestamp and nonce, and a spender). The AllowanceTransfer stores the allowance in Permit2 with an expiration; after expiration the spender can't use it, and each permit increments the nonce. Apps like Uniswap use it so you approve Permit2 once per token. A malicious signature can still transfer up to the amount before expiration, so check the spender, amount and expiration.",
    "title": "Permit2 AllowanceTransfer: Expiration, Nonce and Spender Limits | AutoCat",
    "desc": "Permit2 has two modes: SignatureTransfer (single-use, no stored allowance, nonce bitmap) and AllowanceTransfer (you sign a PermitSingle/PermitBatch with details: token, amount, expiration timestamp…",
    "keywords": "crypto approval permit2 allowance transfer, security · phishing & approvals, how does permit2's allowancetransfer expiration work",
    "lede": "Permit2 is an approval proxy: your token approval goes to Permit2, and dApps receive time-limited allowances via signatures stored in Permit2.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Permit2 has two modes: SignatureTransfer (single-use, no stored allowance, nonce bitmap) and AllowanceTransfer (you sign a PermitSingle/PermitBatch with details: token, amount, expiration timestamp and nonce, and a spender)."
      },
      {
        "b": "Most common cause.",
        "t": "The expiration is set very far in the future and the allowance stays live."
      },
      {
        "b": "The fix.",
        "t": "Check spender, amount and expiration in the signature prompt."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Permit2 is an approval proxy: your token approval goes to Permit2, and dApps receive time-limited allowances via signatures stored in Permit2."
        ],
        "code": {
          "lines": [
            "// PermitSingle",
            "details: { token, amount, expiration, nonce }",
            "spender, sigDeadline",
            "permit(owner, permitSingle, signature)",
            "",
            "// SignatureTransfer: permitTransferFrom with nonce + deadline"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The expiration is set very far in the future and the allowance stays live.",
          "The spender is a malicious contract.",
          "Permit2 approval is given to a token but you forget Permit2 itself holds the approval."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check spender, amount and expiration in the signature prompt.",
          "Use short expirations for one-off apps.",
          "Revoke Permit2 allowances on revoke tools (they support Permit2)."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Permit2's AllowanceTransfer expiration work?",
        "a": "Permit2 has two modes: SignatureTransfer (single-use, no stored allowance, nonce bitmap) and AllowanceTransfer (you sign a PermitSingle/PermitBatch with details: token, amount, expiration timestamp and nonce, and a spender). The AllowanceTransfer stores the allowance in Permit2 with an expiration; after expiration the spender can't use it, and each permit increments the nonce. Apps like Uniswap use it so you approve Permit2 once per token. A malicious signature can still transfer up to the amount before expiration, so check the spender, amount and expiration."
      },
      {
        "q": "What happens when the allowance expires?",
        "a": "The spender can't transfer more than the remaining allowance after the expiration timestamp; you can sign a new permit."
      },
      {
        "q": "Is the Permit2 approval unlimited even if the signature isn't?",
        "a": "Approval to Permit2 may be unlimited, but the dApp's ability to use it is limited by the signed allowance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-telegram-airdrop-connect-wallet-sign.html",
        "t": "Is a Telegram airdrop that asks me to connect my wallet and sign a message a scam?",
        "d": "Almost always: a real airdrop does not ask you to connect a wallet and sign from a Telegram link — the 'claim' page is a drainer that…"
      },
      {
        "h": "/qa/crypto-fake-ledger-live-popup-seed.html",
        "t": "Is a popup or email asking me to 'verify Ledger Live' or enter my recovery phrase a scam?",
        "d": "Ledger never asks for your 24-word recovery phrase and Ledger Live never shows a browser popup asking to verify your wallet; a fake Ledger…"
      }
    ]
  },
  {
    "slug": "crypto-approval-usdc-transferwithauthorization-eip3009",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "What is EIP-3009 transferWithAuthorization and does USDC support it?",
    "shortQ": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v, r, s) moves tokens from the signer's address to a recipient without the signer sending a transaction. USDC (native, not bridged) implements it, used by x402 and other gasless flows; USDT does not. A signed authorization is a live instruction to transfer funds to the given recipient until validBefore, so a phishing request for such a signature can move your USDC without an approval.",
    "title": "EIP-3009: USDC transferWithAuthorization Signatures Explained | AutoCat",
    "desc": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v, r, s) moves tokens from the signer's address to a recipient…",
    "keywords": "crypto approval usdc transferwithauthorization eip3009, security · phishing & approvals, what is eip-3009 transferwithauthorization and does usdc support it",
    "lede": "EIP-3009 authorizes a specific transfer (from, to, value, time window, nonce) rather than an approval; the contract verifies the signature and the nonce.",
    "short": [
      {
        "b": "The short answer.",
        "t": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v, r, s) moves tokens from the signer's address to a recipient without the signer sending a transaction."
      },
      {
        "b": "Most common cause.",
        "t": "An EIP-3009 signature is assumed harmless like a login message."
      },
      {
        "b": "The fix.",
        "t": "Read the from/to/value/window before signing an EIP-3009 authorization."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "EIP-3009 authorizes a specific transfer (from, to, value, time window, nonce) rather than an approval; the contract verifies the signature and the nonce."
        ],
        "code": {
          "lines": [
            "transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v, r, s)",
            "// from signs; anyone can submit before validBefore",
            "// nonce prevents replay",
            "// USDC supports; USDT does not"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An EIP-3009 signature is assumed harmless like a login message.",
          "The recipient address is not checked and funds go to the attacker.",
          "validBefore is long and the signature stays usable."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the from/to/value/window before signing an EIP-3009 authorization.",
          "Treat it like a payment, not a login.",
          "Set short validity windows in your own apps."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is EIP-3009 transferWithAuthorization and does USDC support it?",
        "a": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v, r, s) moves tokens from the signer's address to a recipient without the signer sending a transaction. USDC (native, not bridged) implements it, used by x402 and other gasless flows; USDT does not. A signed authorization is a live instruction to transfer funds to the given recipient until validBefore, so a phishing request for such a signature can move your USDC without an approval."
      },
      {
        "q": "Does USDT have transferWithAuthorization?",
        "a": "No. USDT does not implement EIP-3009 transferWithAuthorization, and it also lacks ERC-2612 permit; those signature-based flows are USDC features."
      },
      {
        "q": "Can anyone submit the authorization?",
        "a": "Yes; the signature authorizes the transfer and a relayer can submit it before the expiry."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-address-poisoning-invoice-history.html",
        "t": "Why does a lookalike address appear in my transaction history, and could it redirect a payment?",
        "d": "Address poisoning sends a zero-value or tiny transfer from an address sharing the first and last characters with one of yours, so the fake…"
      },
      {
        "h": "/qa/crypto-forensic-phishing-site-registrar-whois.html",
        "t": "How do I find who registered a phishing crypto website?",
        "d": "Look up the domain in a WHOIS or RDAP tool to see the creation date, registrar and registrant details, though privacy services often hide…"
      }
    ]
  },
  {
    "slug": "crypto-approval-setapprovalforall-nft-revoke",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "How do I revoke setApprovalForAll on NFTs?",
    "shortQ": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right to transfer any NFT from that collection in your wallet. Revoke it by calling setApprovalForAll(operator, false) on the NFT contract (Etherscan Write Contract, revoke tools, or Rabby/MetaMask approvals pages). Leaving it on means a compromised marketplace/operator can take all your NFTs from that collection; revoking costs gas on that chain.",
    "title": "Revoke NFT Approval: setApprovalForAll(false) Steps | AutoCat",
    "desc": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right to transfer any NFT from that collection in your wallet.",
    "keywords": "crypto approval setapprovalforall nft revoke, security · phishing & approvals, how do i revoke setapprovalforall on nfts",
    "lede": "setApprovalForAll is a per-collection operator approval (ERC-721/1155); the operator can transfer all of the owner's tokens in that collection until revoked.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right to transfer any NFT from that collection in your wallet."
      },
      {
        "b": "Most common cause.",
        "t": "An NFT is assumed safe because each token isn't individually approved; operator approval covers all."
      },
      {
        "b": "The fix.",
        "t": "Revoke old marketplace operator approvals you don't use."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "setApprovalForAll is a per-collection operator approval (ERC-721/1155); the operator can transfer all of the owner's tokens in that collection until revoked."
        ],
        "code": {
          "lines": [
            "nft.setApprovalForAll(operator, false)",
            "// revoke tools list operator approvals per collection",
            "// verify on the NFT contract's Read Contract isApprovedForAll(owner, op)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An NFT is assumed safe because each token isn't individually approved; operator approval covers all.",
          "Revoking is done on the wrong chain.",
          "Sell approval is given to a phishing 'marketplace' contract."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Revoke old marketplace operator approvals you don't use.",
          "Check the contract address of the marketplace before approving.",
          "Use a separate wallet for risky NFT minting."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I revoke setApprovalForAll on NFTs?",
        "a": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right to transfer any NFT from that collection in your wallet. Revoke it by calling setApprovalForAll(operator, false) on the NFT contract (Etherscan Write Contract, revoke tools, or Rabby/MetaMask approvals pages). Leaving it on means a compromised marketplace/operator can take all your NFTs from that collection; revoking costs gas on that chain."
      },
      {
        "q": "Does revoking affect my listings?",
        "a": "Active listings on that marketplace may fail after revoking; relist when you want to sell."
      },
      {
        "q": "Can an operator transfer NFTs without my approval per token?",
        "a": "Yes, with setApprovalForAll they can transfer any token in the collection from your wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-permit2-signature-phishing.html",
        "t": "What is a malicious Permit2 signature, and how do I recognise one?",
        "d": "Permit2 is Uniswap's token-approval contract that lets an approval be granted by an off-chain signature instead of a gas transaction: a…"
      },
      {
        "h": "/qa/crypto-eip-7702-delegation-phishing-sweep.html",
        "t": "What is an EIP-7702 delegation sweep, and how do I revoke a malicious delegation?",
        "d": "EIP-7702 lets an ordinary Ethereum account set code that points at a smart-contract implementation; a phishing signature can delegate your…"
      }
    ]
  },
  {
    "slug": "crypto-approval-token-approval-deadline-swap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "What is the deadline in a token swap and why did my swap expire?",
    "shortQ": "A DEX swap transaction includes a deadline timestamp: if the transaction is mined after it, the swap reverts (Expired) and you only pay gas. The deadline protects you from a pending transaction being executed later at a stale price during volatility. Wallets/apps set it (often 10-30 minutes); if your transaction takes longer due to low gas or congestion, it expires and you must resubmit. A very long deadline gives MEV bots more opportunity to hold and sandwich your swap.",
    "title": "Swap Deadline: Transaction Expiry and Slippage Protection | AutoCat",
    "desc": "A DEX swap transaction includes a deadline timestamp: if the transaction is mined after it, the swap reverts (Expired) and you only pay gas.",
    "keywords": "crypto approval token approval deadline, security · phishing & approvals, what is the deadline in a token swap and why did my swap expire",
    "lede": "The router checks require(block.timestamp <= deadline, 'EXPIRED'); it is a UX/safety parameter, not a slippage limit.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A DEX swap transaction includes a deadline timestamp: if the transaction is mined after it, the swap reverts (Expired) and you only pay gas."
      },
      {
        "b": "Most common cause.",
        "t": "The deadline is set to 0 or very long and the tx can be sandwiched later."
      },
      {
        "b": "The fix.",
        "t": "Use a sensible deadline (10-30 minutes) for manual trades."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The router checks require(block.timestamp <= deadline, 'EXPIRED'); it is a UX/safety parameter, not a slippage limit."
        ],
        "code": {
          "lines": [
            "// router call",
            "swapExactTokensForTokens(amountIn, amountOutMin, path, to, deadline)",
            "// deadline = unix timestamp",
            "// Expired revert -> resubmit"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The deadline is set to 0 or very long and the tx can be sandwiched later.",
          "The user resubmits at a worse price without checking slippage.",
          "The deadline is confused with slippage tolerance."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a sensible deadline (10-30 minutes) for manual trades.",
          "If expired, re-quote and resubmit.",
          "Check slippage/minReceived separately."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the deadline in a token swap and why did my swap expire?",
        "a": "A DEX swap transaction includes a deadline timestamp: if the transaction is mined after it, the swap reverts (Expired) and you only pay gas. The deadline protects you from a pending transaction being executed later at a stale price during volatility. Wallets/apps set it (often 10-30 minutes); if your transaction takes longer due to low gas or congestion, it expires and you must resubmit. A very long deadline gives MEV bots more opportunity to hold and sandwich your swap."
      },
      {
        "q": "Does an expired swap cost me funds?",
        "a": "No. An expired swap reverts and you only lose the gas spent on the failed transaction; the tokens stay in your wallet."
      },
      {
        "q": "Is a longer deadline safer?",
        "a": "No; it lets the transaction sit and execute later at a stale price."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-ledger-live-popup-seed.html",
        "t": "Is a popup or email asking me to 'verify Ledger Live' or enter my recovery phrase a scam?",
        "d": "Ledger never asks for your 24-word recovery phrase and Ledger Live never shows a browser popup asking to verify your wallet; a fake Ledger…"
      },
      {
        "h": "/qa/crypto-eip-7702-delegation-phishing-sweep.html",
        "t": "What is an EIP-7702 delegation sweep, and how do I revoke a malicious delegation?",
        "d": "EIP-7702 lets an ordinary Ethereum account set code that points at a smart-contract implementation; a phishing signature can delegate your…"
      }
    ]
  },
  {
    "slug": "crypto-phishing-punycode-homograph-domain",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "What is a punycode homograph domain attack and how do I spot it?",
    "shortQ": "A homograph attack registers a domain using lookalike Unicode characters (e.g., Cyrillic 'а' instead of Latin 'a') so it visually resembles a real site; browsers display it as punycode (xn--...) in the address bar, but some display the Unicode form which looks identical. Defenses: check the address bar's punycode form, use bookmarks for wallet/exchange sites, avoid clicking links in emails/ads/DMs, and verify the domain's certificate/registrar or use a password manager that won't autofill on the wrong domain.",
    "title": "Punycode Phishing: Lookalike Characters in Domain Names | AutoCat",
    "desc": "A homograph attack registers a domain using lookalike Unicode characters (e.g., Cyrillic 'а' instead of Latin 'a') so it visually resembles a real site; browsers display it as punycode (xn--...) in…",
    "keywords": "crypto phishing punycode homograph domain, security · phishing & approvals, what is a punycode homograph domain attack and how do i spot it",
    "lede": "IDN (internationalized domain names) are encoded as xn-- payloads in DNS; a homograph uses characters from another script to mimic ASCII letters.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A homograph attack registers a domain using lookalike Unicode characters (e.g., Cyrillic 'а' instead of Latin 'a') so it visually resembles a real site; browsers display it as punycode (xn--...) in the address bar, but some display the Unicode form which looks identical."
      },
      {
        "b": "Most common cause.",
        "t": "The site looks identical and the user connects/signs."
      },
      {
        "b": "The fix.",
        "t": "Type or bookmark official URLs."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "IDN (internationalized domain names) are encoded as xn-- payloads in DNS; a homograph uses characters from another script to mimic ASCII letters."
        ],
        "code": {
          "lines": [
            "real: app.uniswap.org",
            "fake: xn--... (looks like uniswap)",
            "// check address bar for xn-- prefix",
            "// bookmark official URLs; don't autofill passwords"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The site looks identical and the user connects/signs.",
          "The link comes from a search ad and the domain is a lookalike.",
          "The wallet shows the site name (ENS/app logo) and it's trusted without checking the URL."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Type or bookmark official URLs.",
          "Check for xn-- in the address bar.",
          "Don't enter seed or sign unusual approvals on any site reached via a link."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a punycode homograph domain attack and how do I spot it?",
        "a": "A homograph attack registers a domain using lookalike Unicode characters (e.g., Cyrillic 'а' instead of Latin 'a') so it visually resembles a real site; browsers display it as punycode (xn--...) in the address bar, but some display the Unicode form which looks identical. Defenses: check the address bar's punycode form, use bookmarks for wallet/exchange sites, avoid clicking links in emails/ads/DMs, and verify the domain's certificate/registrar or use a password manager that won't autofill on the wrong domain."
      },
      {
        "q": "Does HTTPS prevent punycode phishing?",
        "a": "No. Certificate authorities issue certificates to IDN punycode domains as well, so a padlock does not prove the domain is the real one."
      },
      {
        "q": "Does a password manager autofill on lookalikes?",
        "a": "Good password managers match the exact registrable domain, which helps you notice when autofill doesn't happen."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-telegram-airdrop-connect-wallet-sign.html",
        "t": "Is a Telegram airdrop that asks me to connect my wallet and sign a message a scam?",
        "d": "Almost always: a real airdrop does not ask you to connect a wallet and sign from a Telegram link — the 'claim' page is a drainer that…"
      },
      {
        "h": "/qa/crypto-sec-qr-code-phishing-wallet.html",
        "t": "Can a QR code in an email or a sticker steal crypto? How do I check before scanning?",
        "d": "A QR code is only text — an address, a WalletConnect pair or a web link — so an attacker can put a fake one on a payment counter, paste it…"
      }
    ]
  },
  {
    "slug": "crypto-phishing-fake-wallet-extension-chrome",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "How do I spot a fake MetaMask or Phantom extension in Chrome?",
    "shortQ": "Fake wallet extensions appear in browser stores with names like 'MetaMask Wallet', copied logos and fake reviews; they steal the seed phrase you enter. Check the developer/owner name and the extension ID against the official site, the number of users/reviews and the listing's update history; the official MetaMask extension ID is the same one linked from metamask.io. Better: install from the official website's link, and use a hardware wallet or the mobile app for anything large.",
    "title": "Fake Wallet Extensions: Store Listing Red Flags | AutoCat",
    "desc": "Fake wallet extensions appear in browser stores with names like 'MetaMask Wallet', copied logos and fake reviews; they steal the seed phrase you enter.",
    "keywords": "crypto phishing fake wallet extension, security · phishing & approvals, how do i spot a fake metamask or phantom extension in chrome",
    "lede": "Browser extensions run with broad permissions and can read/alter pages and access stored data; a fake extension can capture seed phrases entered into its popup.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Fake wallet extensions appear in browser stores with names like 'MetaMask Wallet', copied logos and fake reviews; they steal the seed phrase you enter."
      },
      {
        "b": "Most common cause.",
        "t": "The extension is installed from a sponsored search result/ad."
      },
      {
        "b": "The fix.",
        "t": "Install only via the official site link and check the developer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Browser extensions run with broad permissions and can read/alter pages and access stored data; a fake extension can capture seed phrases entered into its popup."
        ],
        "code": {
          "lines": [
            "// verify",
            "official site -> 'Install for Chrome' link -> store listing",
            "// check developer name & extension ID",
            "// never enter seed into an extension you installed from a search result"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The extension is installed from a sponsored search result/ad.",
          "A popup extension asks to 'verify/restore' the wallet with a seed phrase.",
          "The extension has a similar name but a different developer."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Install only via the official site link and check the developer.",
          "Remove suspicious extensions and rescan the browser.",
          "Move funds if a seed was entered into an untrusted extension."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I spot a fake MetaMask or Phantom extension in Chrome?",
        "a": "Fake wallet extensions appear in browser stores with names like 'MetaMask Wallet', copied logos and fake reviews; they steal the seed phrase you enter. Check the developer/owner name and the extension ID against the official site, the number of users/reviews and the listing's update history; the official MetaMask extension ID is the same one linked from metamask.io. Better: install from the official website's link, and use a hardware wallet or the mobile app for anything large."
      },
      {
        "q": "Can a fake extension steal my seed?",
        "a": "Yes; that's its main purpose. It can also replace addresses in transactions."
      },
      {
        "q": "Are browser store reviews reliable?",
        "a": "No; fake reviews can be bought. Check developer identity and the official site."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-sign-typed-data-message-phishing.html",
        "t": "Is signing a message with my wallet dangerous? What is the difference between sign-in and typed data?",
        "d": "A plain message signature used for sign-in proves you own an address and cannot move funds by itself, so 'Sign in with Ethereum' is usually…"
      },
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "I typed my seed phrase into a website — what should I do right now?",
        "d": "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does"
      }
    ]
  },
  {
    "slug": "crypto-phishing-google-ads-fake-site",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "Are Google search ads for crypto sites safe to click?",
    "shortQ": "Paid search ads for wallets, exchanges, bridges and DeFi protocols are a frequent source of phishing: scammers buy ads (or hijack accounts) showing the real brand name but linking to lookalike domains that ask you to connect a wallet or enter a seed. Even top-position ads can be malicious. Use bookmarks or type the official URL, avoid clicking sponsored links for crypto services, and check the displayed domain in the ad and in the address bar after clicking.",
    "title": "Search Ad Phishing: Sponsored Links to Fake Crypto Sites | AutoCat",
    "desc": "Paid search ads for wallets, exchanges, bridges and DeFi protocols are a frequent source of phishing: scammers buy ads (or hijack accounts) showing the real brand name but linking to lookalike…",
    "keywords": "crypto phishing google ads fake, security · phishing & approvals, are google search ads for crypto sites safe to click",
    "lede": "Search ads show a display URL and landing URL; the landing URL can be a different lookalike domain, and ad platforms do not fully verify brand ownership.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Paid search ads for wallets, exchanges, bridges and DeFi protocols are a frequent source of phishing: scammers buy ads (or hijack accounts) showing the real brand name but linking to lookalike domains that ask you to connect a wallet or enter a seed."
      },
      {
        "b": "Most common cause.",
        "t": "The first search result is assumed to be the official site."
      },
      {
        "b": "The fix.",
        "t": "Bookmark official sites and use them."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Search ads show a display URL and landing URL; the landing URL can be a different lookalike domain, and ad platforms do not fully verify brand ownership."
        ],
        "code": {
          "lines": [
            "// red flags",
            "sponsored ad, display URL looks right, landing domain differs",
            "// use bookmarks / official app store",
            "// check address bar after click"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The first search result is assumed to be the official site.",
          "The ad's display URL is trusted without checking the landing domain.",
          "The fake site looks identical and the wallet is connected."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Bookmark official sites and use them.",
          "Don't click ads for crypto exchanges/wallets/bridges.",
          "If you connected to a fake site, revoke approvals and check for transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are Google search ads for crypto sites safe to click?",
        "a": "Paid search ads for wallets, exchanges, bridges and DeFi protocols are a frequent source of phishing: scammers buy ads (or hijack accounts) showing the real brand name but linking to lookalike domains that ask you to connect a wallet or enter a seed. Even top-position ads can be malicious. Use bookmarks or type the official URL, avoid clicking sponsored links for crypto services, and check the displayed domain in the ad and in the address bar after clicking."
      },
      {
        "q": "Can the fake site drain funds just by connecting?",
        "a": "Connecting alone doesn't drain; signing a transaction/permit or approving does. Never sign from a site you reached via an ad."
      },
      {
        "q": "Does the ad have the real brand name?",
        "a": "Yes. Scammers copy the real brand name and logo in the ad copy while the landing page uses a lookalike domain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-permit2-signature-phishing.html",
        "t": "What is a malicious Permit2 signature, and how do I recognise one?",
        "d": "Permit2 is Uniswap's token-approval contract that lets an approval be granted by an off-chain signature instead of a gas transaction: a…"
      },
      {
        "h": "/qa/crypto-sec-2fa-code-share-phishing.html",
        "t": "Someone asked me to read out my 2FA code to verify a transaction — should I?",
        "d": "No. A one-time code is the key to the transaction or login it was issued for, and support staff never need it: a caller claiming to be from…"
      }
    ]
  },
  {
    "slug": "crypto-phishing-fake-job-interview-escrow",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "How does the fake job interview / task scam work?",
    "shortQ": "Fake job scams recruit people through LinkedIn/Telegram/WhatsApp for 'crypto analyst', 'community manager' or 'data entry' roles, then ask them to deposit funds to an account/wallet to 'unlock tasks' or 'verify' and promise high payouts. Early small withdrawals may succeed to build trust, then larger deposits are refused with excuses (tax, verification). Others ask you to receive and forward stolen funds (money mule, criminal liability). Legitimate employers never ask you to pay to work or deposit crypto.",
    "title": "Fake Job Scam: Task Payments, Escrow and Withdrawal Fees | AutoCat",
    "desc": "Fake job scams recruit people through LinkedIn/Telegram/WhatsApp for 'crypto analyst', 'community manager' or 'data entry' roles, then ask them to deposit funds to an account/wallet to 'unlock tasks'…",
    "keywords": "crypto phishing fake job interview, security · phishing & approvals, how does the fake job interview / task scam work",
    "lede": "These are advance-fee / task scams: the victims' deposits are the profit, not the work; the platform is fake or a disguised gambling/Ponzi app.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Fake job scams recruit people through LinkedIn/Telegram/WhatsApp for 'crypto analyst', 'community manager' or 'data entry' roles, then ask them to deposit funds to an account/wallet to 'unlock tasks' or 'verify' and promise high payouts."
      },
      {
        "b": "Most common cause.",
        "t": "A 'salary' is promised for simple tasks (likes, reviews) with deposits."
      },
      {
        "b": "The fix.",
        "t": "Never pay to work or deposit funds for a job."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "These are advance-fee / task scams: the victims' deposits are the profit, not the work; the platform is fake or a disguised gambling/Ponzi app."
        ],
        "code": {
          "lines": [
            "// red flags",
            "pay to unlock tasks / deposit for verification",
            "recruiter on Telegram/WhatsApp only",
            "requests to receive/transfer funds",
            "// small withdrawal works, larger blocked"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A 'salary' is promised for simple tasks (likes, reviews) with deposits.",
          "The victim forwards received crypto to another address (money mule).",
          "The scam is treated as a legit freelance job because of a company logo."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Never pay to work or deposit funds for a job.",
          "Verify the company independently (official site, not the recruiter's link).",
          "Refuse to forward crypto for someone else."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the fake job interview / task scam work?",
        "a": "Fake job scams recruit people through LinkedIn/Telegram/WhatsApp for 'crypto analyst', 'community manager' or 'data entry' roles, then ask them to deposit funds to an account/wallet to 'unlock tasks' or 'verify' and promise high payouts. Early small withdrawals may succeed to build trust, then larger deposits are refused with excuses (tax, verification). Others ask you to receive and forward stolen funds (money mule, criminal liability). Legitimate employers never ask you to pay to work or deposit crypto."
      },
      {
        "q": "Can I get my deposit back?",
        "a": "Rarely; report to police and the platform, and watch for 'recovery' scams."
      },
      {
        "q": "Is it safe to receive crypto and send it on?",
        "a": "No; you may be handling stolen funds and have your bank/accounts frozen or face criminal liability."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-phishing-email-display-name-spoof.html",
        "t": "The email says it's from my exchange — how can I tell it's fake if the sender name looks right?",
        "d": "The sender name in an email is just text the sender types: a phishing message can display 'Binance Support' while the actual address is…"
      },
      {
        "h": "/qa/crypto-forensic-phishing-site-registrar-whois.html",
        "t": "How do I find who registered a phishing crypto website?",
        "d": "Look up the domain in a WHOIS or RDAP tool to see the creation date, registrar and registrant details, though privacy services often hide…"
      }
    ]
  },
  {
    "slug": "crypto-phishing-seed-qr-code-scanner",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "Is it safe to scan a QR code with my hardware wallet's camera?",
    "shortQ": "Scanning a QR code with an air-gapped hardware wallet (Keystone, SafePal etc.) is safe when the QR is a transaction generated by your own app; but scammers send QR codes claiming to be a 'wallet sync', 'airdrop claim' or 'KYC' that ask you to display your seed QR or scan something that installs a malicious prompt. Never show your seed phrase QR to anyone or any site, and verify what the device displays after scanning (recipient, amount) before approving.",
    "title": "QR Code Phishing: Fake Seed Sync and Wallet Connect Requests | AutoCat",
    "desc": "Scanning a QR code with an air-gapped hardware wallet (Keystone, SafePal etc.) is safe when the QR is a transaction generated by your own app; but scammers send QR codes claiming to be a 'wallet…",
    "keywords": "crypto phishing seed qr code, security · phishing & approvals, is it safe to scan a qr code with my hardware wallet's camera",
    "lede": "QR codes are just data; the risk is what the payload asks the device to do — a signed transaction, an unknown address, or (fake flow) reading a seed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Scanning a QR code with an air-gapped hardware wallet (Keystone, SafePal etc.) is safe when the QR is a transaction generated by your own app; but scammers send QR codes claiming to be a 'wallet sync', 'airdrop claim' or 'KYC' that ask you to display your seed QR or scan something that installs a malicious prompt."
      },
      {
        "b": "Most common cause.",
        "t": "A seed QR is scanned/shown to a 'support' agent or site."
      },
      {
        "b": "The fix.",
        "t": "Scan only QRs generated by your own trusted app/browser extension."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "QR codes are just data; the risk is what the payload asks the device to do — a signed transaction, an unknown address, or (fake flow) reading a seed."
        ],
        "code": {
          "lines": [
            "// safe: your app's tx QR -> device shows tx details",
            "// unsafe: 'scan to sync/verify your wallet' from a stranger",
            "// seed QR: never share; no legit service asks for it"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A seed QR is scanned/shown to a 'support' agent or site.",
          "An unknown QR is scanned and signed without reading the device screen.",
          "A QR for a different wallet's transaction is substituted."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Scan only QRs generated by your own trusted app/browser extension.",
          "Verify the details on the device screen.",
          "Never display a seed phrase QR to anyone."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is it safe to scan a QR code with my hardware wallet's camera?",
        "a": "Scanning a QR code with an air-gapped hardware wallet (Keystone, SafePal etc.) is safe when the QR is a transaction generated by your own app; but scammers send QR codes claiming to be a 'wallet sync', 'airdrop claim' or 'KYC' that ask you to display your seed QR or scan something that installs a malicious prompt. Never show your seed phrase QR to anyone or any site, and verify what the device displays after scanning (recipient, amount) before approving."
      },
      {
        "q": "Do any wallets use a seed QR?",
        "a": "Some wallets offer a seed QR for backup/import; it must be treated like the seed phrase itself and never shown online or to others."
      },
      {
        "q": "Can a QR contain malware?",
        "a": "A QR itself is data; it can link to a malicious site/app or carry a malicious transaction — verify before acting."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-phishing-email-display-name-spoof.html",
        "t": "The email says it's from my exchange — how can I tell it's fake if the sender name looks right?",
        "d": "The sender name in an email is just text the sender types: a phishing message can display 'Binance Support' while the actual address is…"
      },
      {
        "h": "/qa/crypto-eip-7702-delegation-phishing-sweep.html",
        "t": "What is an EIP-7702 delegation sweep, and how do I revoke a malicious delegation?",
        "d": "EIP-7702 lets an ordinary Ethereum account set code that points at a smart-contract implementation; a phishing signature can delegate your…"
      }
    ]
  },
  {
    "slug": "crypto-phishing-address-book-spoof-ledger",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "How does malware change a copied wallet address and how do I defend against it?",
    "shortQ": "Clipboard-hijacking malware watches your clipboard and replaces a copied crypto address with the attacker's, so when you paste it into a wallet the funds go to the attacker. Defense: verify the pasted address against the intended one (full string or first/last characters and checksum), use your hardware wallet's screen to verify the recipient address, use an address book/ENS after confirming, and send a small test transaction first for large amounts. A hardware wallet stops the attack if you compare the address on its screen.",
    "title": "Clipboard Address Hijacking: Verify Address on Hardware Wallet | AutoCat",
    "desc": "Clipboard-hijacking malware watches your clipboard and replaces a copied crypto address with the attacker's, so when you paste it into a wallet the funds go to the attacker.",
    "keywords": "crypto phishing address book spoof, security · phishing & approvals, how does malware change a copied wallet address and how do i defend against it",
    "lede": "The malware operates on the computer between copy and paste; the hardware wallet's signed transaction includes the address you approved on the device, so the device check catches the swap.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Clipboard-hijacking malware watches your clipboard and replaces a copied crypto address with the attacker's, so when you paste it into a wallet the funds go to the attacker."
      },
      {
        "b": "Most common cause.",
        "t": "Only the first few characters are checked and the attacker's address matches them."
      },
      {
        "b": "The fix.",
        "t": "Verify the full address on the hardware wallet display."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The malware operates on the computer between copy and paste; the hardware wallet's signed transaction includes the address you approved on the device, so the device check catches the swap."
        ],
        "code": {
          "lines": [
            "// malware: copy 0xABC... -> paste 0xATTACKER...",
            "// defense: verify on device screen",
            "// send test amount first for big transfers",
            "// checksum (EIP-55) differs for attacker's address"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only the first few characters are checked and the attacker's address matches them.",
          "The address is pasted and approved without checking the hardware wallet screen.",
          "A newly received 'updated address' message is trusted."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the full address on the hardware wallet display.",
          "Use a password manager/address book with saved addresses.",
          "Test with a small amount first; check the explorer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does malware change a copied wallet address and how do I defend against it?",
        "a": "Clipboard-hijacking malware watches your clipboard and replaces a copied crypto address with the attacker's, so when you paste it into a wallet the funds go to the attacker. Defense: verify the pasted address against the intended one (full string or first/last characters and checksum), use your hardware wallet's screen to verify the recipient address, use an address book/ENS after confirming, and send a small test transaction first for large amounts. A hardware wallet stops the attack if you compare the address on its screen."
      },
      {
        "q": "Does a hardware wallet prevent clipboard malware?",
        "a": "Yes if you verify the address on the device screen; the computer can't change what the device displays for the tx."
      },
      {
        "q": "Why do attackers' addresses look similar?",
        "a": "Some use vanity addresses matching the first/last characters to fool partial checks; compare the whole address."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-forensic-phishing-site-registrar-whois.html",
        "t": "How do I find who registered a phishing crypto website?",
        "d": "Look up the domain in a WHOIS or RDAP tool to see the creation date, registrar and registrant details, though privacy services often hide…"
      },
      {
        "h": "/qa/crypto-sec-address-poisoning-invoice-history.html",
        "t": "Why does a lookalike address appear in my transaction history, and could it redirect a payment?",
        "d": "Address poisoning sends a zero-value or tiny transfer from an address sharing the first and last characters with one of yours, so the fake…"
      }
    ]
  },
  {
    "slug": "crypto-phishing-fake-firmware-update-popup",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "What should I do if a website or popup says my hardware wallet needs a firmware update?",
    "shortQ": "Websites, popups or emails claiming your Ledger/Trezor needs an 'urgent firmware update' to continue are phishing. Firmware updates are done only in the official apps (Ledger Live, Trezor Suite), which verify the firmware signature; no legitimate update asks for your 24-word seed phrase or directs you to download a file from a random link. Close the popup, don't download anything, and open the official app yourself to check the firmware version.",
    "title": "Fake Firmware Update Popup: Only Update via Official Apps | AutoCat",
    "desc": "Websites, popups or emails claiming your Ledger/Trezor needs an 'urgent firmware update' to continue are phishing.",
    "keywords": "crypto phishing fake firmware update, security · phishing & approvals, what should i do if a website or popup says my hardware wallet needs a firmware update",
    "lede": "Official firmware is signed by the vendor and installed through the vendor's app; a seed phrase is never needed for a firmware update (the device keeps the seed).",
    "short": [
      {
        "b": "The short answer.",
        "t": "Websites, popups or emails claiming your Ledger/Trezor needs an 'urgent firmware update' to continue are phishing."
      },
      {
        "b": "Most common cause.",
        "t": "A popup asks for the recovery phrase to 'verify before updating'."
      },
      {
        "b": "The fix.",
        "t": "Close the popup and open the official app to check the version."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Official firmware is signed by the vendor and installed through the vendor's app; a seed phrase is never needed for a firmware update (the device keeps the seed)."
        ],
        "code": {
          "lines": [
            "// only: Ledger Live / Trezor Suite -> firmware update",
            "// never: seed phrase entry for an update",
            "// never: download from email/popup link"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A popup asks for the recovery phrase to 'verify before updating'.",
          "A download from a link installs malware or a fake wallet app.",
          "The user believes the device is at risk of losing funds without the update."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Close the popup and open the official app to check the version.",
          "Never enter the seed phrase for an update.",
          "Verify the app's download from the official site."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should I do if a website or popup says my hardware wallet needs a firmware update?",
        "a": "Websites, popups or emails claiming your Ledger/Trezor needs an 'urgent firmware update' to continue are phishing. Firmware updates are done only in the official apps (Ledger Live, Trezor Suite), which verify the firmware signature; no legitimate update asks for your 24-word seed phrase or directs you to download a file from a random link. Close the popup, don't download anything, and open the official app yourself to check the firmware version."
      },
      {
        "q": "Does a firmware update erase my funds?",
        "a": "No; the seed stays on the device (after major updates you may need to re-enter the seed on the device if reset, but never on a website)."
      },
      {
        "q": "Can the device update itself over the internet?",
        "a": "No. The device has no network access; firmware is installed only through the connected computer and the vendor's official app."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-address-poisoning-invoice-history.html",
        "t": "Why does a lookalike address appear in my transaction history, and could it redirect a payment?",
        "d": "Address poisoning sends a zero-value or tiny transfer from an address sharing the first and last characters with one of yours, so the fake…"
      },
      {
        "h": "/qa/crypto-sec-sign-typed-data-message-phishing.html",
        "t": "Is signing a message with my wallet dangerous? What is the difference between sign-in and typed data?",
        "d": "A plain message signature used for sign-in proves you own an address and cannot move funds by itself, so 'Sign in with Ethereum' is usually…"
      }
    ]
  },
  {
    "slug": "crypto-phishing-telegram-bot-wallet-connect",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "Is it safe to connect my wallet through a Telegram bot?",
    "shortQ": "Most 'wallet' or 'airdrop' Telegram bots that ask you to connect a wallet via WalletConnect, import a seed phrase or send funds to claim rewards are scams. Legitimate Telegram wallets (like Telegram's built-in wallet/third-party custodial bots) don't ask for your main wallet's seed phrase; connecting your main wallet to a random bot exposes you to malicious signature requests. If you must interact, use a fresh burner wallet with minimal funds and check every signature request.",
    "title": "Telegram Wallet Bots: Seed Requests and WalletConnect Phishing | AutoCat",
    "desc": "Most 'wallet' or 'airdrop' Telegram bots that ask you to connect a wallet via WalletConnect, import a seed phrase or send funds to claim rewards are scams.",
    "keywords": "crypto phishing telegram bot wallet, security · phishing & approvals, is it safe to connect my wallet through a telegram bot",
    "lede": "Telegram bots are third-party programs; a WalletConnect session gives the bot's dApp the ability to request signatures/transactions from your wallet.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Most 'wallet' or 'airdrop' Telegram bots that ask you to connect a wallet via WalletConnect, import a seed phrase or send funds to claim rewards are scams."
      },
      {
        "b": "Most common cause.",
        "t": "The seed phrase or private key is entered into a bot."
      },
      {
        "b": "The fix.",
        "t": "Never enter a seed phrase or private key into Telegram."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Telegram bots are third-party programs; a WalletConnect session gives the bot's dApp the ability to request signatures/transactions from your wallet."
        ],
        "code": {
          "lines": [
            "// red flags",
            "bot asks to import seed / private key",
            "airdrop claim requires wallet connect + signature",
            "// use a burner wallet; never seed"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The seed phrase or private key is entered into a bot.",
          "A WalletConnect session is approved for a bot and a malicious tx is signed.",
          "Official-looking bot name/username with a fake 'support' accounting."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Never enter a seed phrase or private key into Telegram.",
          "Use a burner wallet for risky claims.",
          "Check the session and disconnect in wallet settings after use."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is it safe to connect my wallet through a Telegram bot?",
        "a": "Most 'wallet' or 'airdrop' Telegram bots that ask you to connect a wallet via WalletConnect, import a seed phrase or send funds to claim rewards are scams. Legitimate Telegram wallets (like Telegram's built-in wallet/third-party custodial bots) don't ask for your main wallet's seed phrase; connecting your main wallet to a random bot exposes you to malicious signature requests. If you must interact, use a fresh burner wallet with minimal funds and check every signature request."
      },
      {
        "q": "Can a bot drain my wallet just from WalletConnect?",
        "a": "Only if you sign a transaction/approval it requests; it can't sign for you. Review each prompt."
      },
      {
        "q": "Is Telegram's own wallet safe?",
        "a": "Telegram's built-in/custodial options are separate, but any request to import your hardware/seed wallet is a red flag."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-qr-code-phishing-wallet.html",
        "t": "Can a QR code in an email or a sticker steal crypto? How do I check before scanning?",
        "d": "A QR code is only text — an address, a WalletConnect pair or a web link — so an attacker can put a fake one on a payment counter, paste it…"
      },
      {
        "h": "/qa/crypto-sec-2fa-code-share-phishing.html",
        "t": "Someone asked me to read out my 2FA code to verify a transaction — should I?",
        "d": "No. A one-time code is the key to the transaction or login it was issued for, and support staff never need it: a caller claiming to be from…"
      }
    ]
  },
  {
    "slug": "crypto-phishing-x-twitter-impersonation-support",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "How do I spot fake support accounts on X (Twitter) for crypto wallets?",
    "shortQ": "Fake 'support' accounts on X reply to complaints with similar names/handles (extra letters, swapped characters), logos and urgency, then ask you to DM or click a link to 'restore your wallet', where they request your seed phrase or a signature. Official wallet/exchange support never asks for a seed phrase or password, and rarely DMs first; check the verified handle, the account's history, and contact support only through the official website's help page. Report and block the impersonators.",
    "title": "X Support Impersonation: Fake Help Accounts Stealing Seeds | AutoCat",
    "desc": "Fake 'support' accounts on X reply to complaints with similar names/handles (extra letters, swapped characters), logos and urgency, then ask you to DM or click a link to 'restore your wallet', where…",
    "keywords": "crypto phishing x twitter impersonation, security · phishing & approvals, how do i spot fake support accounts on x (twitter) for crypto wallets",
    "lede": "Impersonation exploits the public conversation where users already ask for help; the real support channel is the vendor's official site, not a reply on X.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Fake 'support' accounts on X reply to complaints with similar names/handles (extra letters, swapped characters), logos and urgency, then ask you to DM or click a link to 'restore your wallet', where they request your seed phrase or a signature."
      },
      {
        "b": "Most common cause.",
        "t": "The user DMs the fake support and shares the seed phrase."
      },
      {
        "b": "The fix.",
        "t": "Never share seed phrase/password with anyone, including support."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Impersonation exploits the public conversation where users already ask for help; the real support channel is the vendor's official site, not a reply on X."
        ],
        "code": {
          "lines": [
            "// red flags",
            "reply asks you to DM/click link",
            "handle differs by one character",
            "asks for seed/decrypt/remote access",
            "// official support via vendor site"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user DMs the fake support and shares the seed phrase.",
          "A 'verification' link downloads a fake wallet app.",
          "A remote-access screen-share is used to view the seed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Never share seed phrase/password with anyone, including support.",
          "Reach support only through the official site's help pages.",
          "Report impersonators and ignore unsolicited DMs."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I spot fake support accounts on X (Twitter) for crypto wallets?",
        "a": "Fake 'support' accounts on X reply to complaints with similar names/handles (extra letters, swapped characters), logos and urgency, then ask you to DM or click a link to 'restore your wallet', where they request your seed phrase or a signature. Official wallet/exchange support never asks for a seed phrase or password, and rarely DMs first; check the verified handle, the account's history, and contact support only through the official website's help page. Report and block the impersonators."
      },
      {
        "q": "Do real support accounts ever DM first?",
        "a": "Rarely, and never to ask for a seed phrase; treat any DM asking for keys as a scam."
      },
      {
        "q": "What if I already shared the seed?",
        "a": "Immediately move funds to a new wallet and reset/abandon the compromised one."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-ledger-live-popup-seed.html",
        "t": "Is a popup or email asking me to 'verify Ledger Live' or enter my recovery phrase a scam?",
        "d": "Ledger never asks for your 24-word recovery phrase and Ledger Live never shows a browser popup asking to verify your wallet; a fake Ledger…"
      },
      {
        "h": "/qa/crypto-scam-telegram-airdrop-connect-wallet-sign.html",
        "t": "Is a Telegram airdrop that asks me to connect my wallet and sign a message a scam?",
        "d": "Almost always: a real airdrop does not ask you to connect a wallet and sign from a Telegram link — the 'claim' page is a drainer that…"
      }
    ]
  },
  {
    "slug": "crypto-phishing-fake-exchange-login-email",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "How do I recognize a fake exchange login email?",
    "shortQ": "Phishing emails impersonate exchanges with urgent messages ('suspicious login', 'withdrawal pending', 'KYC failed') and link to a lookalike login page that steals your password and 2FA code. Check the sender's actual address and domain (not just the display name), avoid clicking links (type the exchange's URL or use the app), and remember a real exchange will never ask for your password, 2FA code, or seed phrase by email. Enable withdrawal whitelist/2FA app and review login history if unsure.",
    "title": "Fake Exchange Email: Lookalike Domains and Login Links | AutoCat",
    "desc": "Phishing emails impersonate exchanges with urgent messages ('suspicious login', 'withdrawal pending', 'KYC failed') and link to a lookalike login page that steals your password and 2FA code.",
    "keywords": "crypto phishing fake exchange login, security · phishing & approvals, how do i recognize a fake exchange login email",
    "lede": "Email display names and 'From' headers can be spoofed; the link's domain is what matters. Real exchanges communicate through their app/site; you should verify via official channels.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Phishing emails impersonate exchanges with urgent messages ('suspicious login', 'withdrawal pending', 'KYC failed') and link to a lookalike login page that steals your password and 2FA code."
      },
      {
        "b": "Most common cause.",
        "t": "The email's display name is trusted and the link clicked."
      },
      {
        "b": "The fix.",
        "t": "Go to the exchange via app/bookmark, not the email link."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Email display names and 'From' headers can be spoofed; the link's domain is what matters. Real exchanges communicate through their app/site; you should verify via official channels."
        ],
        "code": {
          "lines": [
            "// check: sender domain, link domain (hover/on mobile long-press)",
            "// don't click; type the URL or use the app",
            "// support never asks for password/2FA/seed"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The email's display name is trusted and the link clicked.",
          "The user enters password + 2FA on the fake page (attacker uses them live).",
          "The sender domain is a lookalike (e.g., blnance.com)."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Go to the exchange via app/bookmark, not the email link.",
          "Check the sender address and links.",
          "Turn on withdrawal address whitelisting and app-based 2FA."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I recognize a fake exchange login email?",
        "a": "Phishing emails impersonate exchanges with urgent messages ('suspicious login', 'withdrawal pending', 'KYC failed') and link to a lookalike login page that steals your password and 2FA code. Check the sender's actual address and domain (not just the display name), avoid clicking links (type the exchange's URL or use the app), and remember a real exchange will never ask for your password, 2FA code, or seed phrase by email. Enable withdrawal whitelist/2FA app and review login history if unsure."
      },
      {
        "q": "Does 2FA protect against phishing?",
        "a": "Not if you type the code on a fake page in real time; app/site verification and not clicking links is key."
      },
      {
        "q": "What if I entered credentials?",
        "a": "Change the password from the official app/site, revoke sessions, disable withdrawals/check API keys."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-forensic-crypto-drainer-approval-transaction.html",
        "t": "How do I find which token approval a crypto drainer used?",
        "d": "Look at the compromised address's approval transactions and the token-transfer events after the drain. A drainer either uses an existing…"
      }
    ]
  },
  {
    "slug": "crypto-approval-address-poisoning-vanity-match",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "How does address poisoning use lookalike addresses in transaction history?",
    "shortQ": "Address poisoning sends tiny zero-value or dust transactions from an attacker address that shares the first and last several characters with an address you often use (e.g., your friend's or your own), so it appears in your transaction history. If you copy the address from history by matching only a few characters, you may pick the attacker's. Defense: verify the full address (or use your address book/ENS), check the middle characters, and ignore unknown dust transfers; use a hardware wallet to verify the destination.",
    "title": "Address Poisoning: Vanity-Matched Addresses in History | AutoCat",
    "desc": "Address poisoning sends tiny zero-value or dust transactions from an attacker address that shares the first and last several characters with an address you often use (e.g., your friend's or your…",
    "keywords": "crypto approval address poisoning vanity, security · phishing & approvals, how does address poisoning use lookalike addresses in transaction history",
    "lede": "The attacker exploits users who copy addresses from transaction history and verify only prefixes/suffixes; the lookalike address must be generated by vanity mining.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Address poisoning sends tiny zero-value or dust transactions from an attacker address that shares the first and last several characters with an address you often use (e.g., your friend's or your own), so it appears in your transaction history."
      },
      {
        "b": "Most common cause.",
        "t": "Only first/last characters are compared and the attacker address is used."
      },
      {
        "b": "The fix.",
        "t": "Verify the full address or use a saved contact/ENS."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The attacker exploits users who copy addresses from transaction history and verify only prefixes/suffixes; the lookalike address must be generated by vanity mining."
        ],
        "code": {
          "lines": [
            "// poison: 0-value tx from 0x1234...abcd (same 4+4 chars as your friend)",
            "// defense: check full address, use address book/ENS",
            "// hardware wallet: verify full address on screen"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Only first/last characters are compared and the attacker address is used.",
          "The dust transaction is treated as a legitimate payment.",
          "The address book is not used and history is copied from."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Verify the full address or use a saved contact/ENS.",
          "Don't copy addresses from transaction history without checking.",
          "Send a small test amount first."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does address poisoning use lookalike addresses in transaction history?",
        "a": "Address poisoning sends tiny zero-value or dust transactions from an attacker address that shares the first and last several characters with an address you often use (e.g., your friend's or your own), so it appears in your transaction history. If you copy the address from history by matching only a few characters, you may pick the attacker's. Defense: verify the full address (or use your address book/ENS), check the middle characters, and ignore unknown dust transfers; use a hardware wallet to verify the destination."
      },
      {
        "q": "Can address poisoning steal funds directly?",
        "a": "No; it relies on you copying the wrong address. It's a social/UI trick."
      },
      {
        "q": "Should I return the dust?",
        "a": "No; ignore it — interacting could link you to the attacker or waste gas."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-address-poisoning-invoice-history.html",
        "t": "Why does a lookalike address appear in my transaction history, and could it redirect a payment?",
        "d": "Address poisoning sends a zero-value or tiny transfer from an address sharing the first and last characters with one of yours, so the fake…"
      },
      {
        "h": "/qa/crypto-sec-sign-typed-data-message-phishing.html",
        "t": "Is signing a message with my wallet dangerous? What is the difference between sign-in and typed data?",
        "d": "A plain message signature used for sign-in proves you own an address and cannot move funds by itself, so 'Sign in with Ethereum' is usually…"
      }
    ]
  },
  {
    "slug": "crypto-phishing-walletconnect-session-scam",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Phishing & Approvals",
    "question": "What is a malicious WalletConnect session and how do I revoke it?",
    "shortQ": "WalletConnect lets a dApp connect to your wallet by scanning a QR code or clicking a deep link; once connected, the dApp can send signature and transaction requests to your wallet for you to approve. Scammers make fake sites/bots show a WalletConnect QR that connects your wallet to their dApp, then request approvals or signatures. A WalletConnect session alone can't move funds without your approval, but you should review the dApp's domain in the prompt, reject unknown requests, and disconnect/revoke sessions in your wallet's connected-apps list when done.",
    "title": "WalletConnect Phishing: Unknown Dapp Session and Disconnect | AutoCat",
    "desc": "WalletConnect lets a dApp connect to your wallet by scanning a QR code or clicking a deep link; once connected, the dApp can send signature and transaction requests to your wallet for you to approve.",
    "keywords": "crypto phishing walletconnect session scam, security · phishing & approvals, what is a malicious walletconnect session and how do i revoke it",
    "lede": "WalletConnect is a relay that passes dApp requests to the wallet; the session is authorized per domain and can be disconnected from the wallet.",
    "short": [
      {
        "b": "The short answer.",
        "t": "WalletConnect lets a dApp connect to your wallet by scanning a QR code or clicking a deep link; once connected, the dApp can send signature and transaction requests to your wallet for you to approve."
      },
      {
        "b": "Most common cause.",
        "t": "An unknown QR code is scanned and the session connects to a malicious dApp."
      },
      {
        "b": "The fix.",
        "t": "Verify the dApp URL shown in the wallet prompt."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "WalletConnect is a relay that passes dApp requests to the wallet; the session is authorized per domain and can be disconnected from the wallet."
        ],
        "code": {
          "lines": [
            "// check the domain in the WC prompt",
            "// wallet -> Settings -> Connected apps -> disconnect",
            "// reject unknown signature/tx requests"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An unknown QR code is scanned and the session connects to a malicious dApp.",
          "The user approves a 'login' signature that is actually a permit/approval.",
          "The session stays connected and requests keep arriving."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the dApp URL shown in the wallet prompt.",
          "Disconnect sessions you don't recognize.",
          "Use a burner wallet for unknown dApps."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a malicious WalletConnect session and how do I revoke it?",
        "a": "WalletConnect lets a dApp connect to your wallet by scanning a QR code or clicking a deep link; once connected, the dApp can send signature and transaction requests to your wallet for you to approve. Scammers make fake sites/bots show a WalletConnect QR that connects your wallet to their dApp, then request approvals or signatures. A WalletConnect session alone can't move funds without your approval, but you should review the dApp's domain in the prompt, reject unknown requests, and disconnect/revoke sessions in your wallet's connected-apps list when done."
      },
      {
        "q": "Can a WalletConnect session drain funds without a signature?",
        "a": "No; every transaction/approval needs your confirmation in the wallet."
      },
      {
        "q": "How do I disconnect?",
        "a": "In MetaMask/Rabby/Trust etc., go to Settings → Connected sites/apps and disconnect the session."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-2fa-code-share-phishing.html",
        "t": "Someone asked me to read out my 2FA code to verify a transaction — should I?",
        "d": "No. A one-time code is the key to the transaction or login it was issued for, and support staff never need it: a caller claiming to be from…"
      },
      {
        "h": "/qa/crypto-forensic-crypto-drainer-approval-transaction.html",
        "t": "How do I find which token approval a crypto drainer used?",
        "d": "Look at the compromised address's approval transactions and the token-transfer events after the drain. A drainer either uses an existing…"
      }
    ]
  },
  {
    "slug": "crypto-safe-tx-hash-signature-verify",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "How do I verify a Safe transaction hash before signing?",
    "shortQ": "A Safe transaction is hashed with EIP-712: the domain includes the Safe contract address and chain ID, and the message includes to, value, data, operation (call or delegatecall), safeTxGas, baseGas, gasPrice, gasToken, refundReceiver and nonce. Before signing, compare the transaction details (the actual decoded call, recipient, amount, nonce) in the Safe UI or another signing device and confirm the hash matches what the app displays; hardware wallets can show the SafeTx hash for blind signing. If the details or hash differ, don't sign.",
    "title": "Safe Transaction Hash: EIP-712 Verify Before Signing | AutoCat",
    "desc": "A Safe transaction is hashed with EIP-712: the domain includes the Safe contract address and chain ID, and the message includes to, value, data, operation (call or delegatecall), safeTxGas, baseGas,…",
    "keywords": "crypto safe tx hash signature, security · multisig & recovery, how do i verify a safe transaction hash before signing",
    "lede": "Safe owners sign the SafeTx EIP-712 hash; the Safe contract validates signatures against that hash when executing, so a different transaction means a different hash.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Safe transaction is hashed with EIP-712: the domain includes the Safe contract address and chain ID, and the message includes to, value, data, operation (call or delegatecall), safeTxGas, baseGas, gasPrice, gasToken, refundReceiver and nonce."
      },
      {
        "b": "Most common cause.",
        "t": "The signer trusts the Safe UI queue without decoding the data field."
      },
      {
        "b": "The fix.",
        "t": "Decode the transaction data before signing."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Safe owners sign the SafeTx EIP-712 hash; the Safe contract validates signatures against that hash when executing, so a different transaction means a different hash."
        ],
        "code": {
          "lines": [
            "// EIP-712 domain: { chainId, verifyingContract: safeAddress }",
            "// message: to, value, data, operation, safeTxGas, baseGas, gasPrice, gasToken, refundReceiver, nonce",
            "// hash = EIP-712 typed data hash",
            "// verify decoded data matches intent"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The signer trusts the Safe UI queue without decoding the data field.",
          "The chain ID/Safe address in the hash is wrong (e.g., a different Safe deployment) and the signature fails.",
          "A transaction is signed with operation=delegatecall to a contract that changes owners."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Decode the transaction data before signing.",
          "Verify the hash/the details on a hardware wallet or a second device.",
          "Check the nonce and recipient; confirm no delegatecall to unknown contracts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I verify a Safe transaction hash before signing?",
        "a": "A Safe transaction is hashed with EIP-712: the domain includes the Safe contract address and chain ID, and the message includes to, value, data, operation (call or delegatecall), safeTxGas, baseGas, gasPrice, gasToken, refundReceiver and nonce. Before signing, compare the transaction details (the actual decoded call, recipient, amount, nonce) in the Safe UI or another signing device and confirm the hash matches what the app displays; hardware wallets can show the SafeTx hash for blind signing. If the details or hash differ, don't sign."
      },
      {
        "q": "What is operation=delegatecall?",
        "a": "A low-level call executed in the Safe's context that can modify the Safe's storage (including owners); treat it with extra caution."
      },
      {
        "q": "Do all signers need to verify?",
        "a": "Ideally yes; at least one trusted signer should fully decode the setup."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-multisig-signer-compromised.html",
        "t": "One signer on a multisig is compromised — what should I do?",
        "d": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer,…"
      },
      {
        "h": "/qa/crypto-incident-hardware-wallet-reset-after-phishing.html",
        "t": "Should I reset my hardware wallet after a phishing approval?",
        "d": "If you only signed a malicious token approval with the hardware wallet and the seed never left the device, the device is not compromised;…"
      }
    ]
  },
  {
    "slug": "crypto-safe-owner-addition-phishing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "How can a Safe multisig be phished by adding an attacker owner?",
    "shortQ": "A common multisig attack: signers are asked to sign a transaction that looks like a routine operation but actually calls addOwnerWithThreshold(attacker, ...) on the Safe (or swaps a guard/module), adding an attacker as owner so they could eventually pass transactions. Defenses: check the Safe's owners and threshold before/after, decode transactions (not just the to address), use the 'Verified' source or a simulation, and treat any unexpected owner/module/guard change as a red alert. Hardware wallets and a signing policy help.",
    "title": "Safe Owner Addition Attack: addOwnerWithThreshold Phishing | AutoCat",
    "desc": "A common multisig attack: signers are asked to sign a transaction that looks like a routine operation but actually calls addOwnerWithThreshold(attacker, ...) on the Safe (or swaps a guard/module),…",
    "keywords": "crypto safe owner addition phishing, security · multisig & recovery, how can a safe multisig be phished by adding an attacker owner",
    "lede": "Safe owners can execute arbitrary calls as the Safe; a call to the Safe's own addOwnerWithThreshold with a malicious owner gives the attacker signing power.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A common multisig attack: signers are asked to sign a transaction that looks like a routine operation but actually calls addOwnerWithThreshold(attacker, ...) on the Safe (or swaps a guard/module), adding an attacker as owner so they could eventually pass transactions."
      },
      {
        "b": "Most common cause.",
        "t": "The signer only checks the 'to' address is the Safe and approves."
      },
      {
        "b": "The fix.",
        "t": "Decode every Safe transaction's data and review owner/module/threshold changes."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Safe owners can execute arbitrary calls as the Safe; a call to the Safe's own addOwnerWithThreshold with a malicious owner gives the attacker signing power."
        ],
        "code": {
          "lines": [
            "// attack tx: to = Safe (self-call)",
            "data = addOwnerWithThreshold(attacker, threshold)",
            "// defense: decode data; compare owners/threshold on-chain",
            "safe.getOwners(), safe.getThreshold()"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The signer only checks the 'to' address is the Safe and approves.",
          "The signer assumes transactions from the queue are safe because another signer created them.",
          "No post-transaction check of the owners list."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Decode every Safe transaction's data and review owner/module/threshold changes.",
          "Use simulation (Tenderly) and compare the state diff.",
          "Check getOwners/getThreshold after executing; act immediately if unexpected."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can a Safe multisig be phished by adding an attacker owner?",
        "a": "A common multisig attack: signers are asked to sign a transaction that looks like a routine operation but actually calls addOwnerWithThreshold(attacker, ...) on the Safe (or swaps a guard/module), adding an attacker as owner so they could eventually pass transactions. Defenses: check the Safe's owners and threshold before/after, decode transactions (not just the to address), use the 'Verified' source or a simulation, and treat any unexpected owner/module/guard change as a red alert. Hardware wallets and a signing policy help."
      },
      {
        "q": "Can a non-owner add themselves?",
        "a": "No; it requires the Safe to execute the call, which needs the threshold of owner signatures (or a malicious module/guard)."
      },
      {
        "q": "What if one signer's key is compromised?",
        "a": "With a high threshold the attacker still needs more signatures; a timelock gives time to react."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-multisig-signer-compromised.html",
        "t": "One signer on a multisig is compromised — what should I do?",
        "d": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer,…"
      },
      {
        "h": "/qa/crypto-safe-multisig-threshold-not-met.html",
        "t": "Why can't a Safe multisig transaction execute — what does “threshold not met” mean?",
        "d": "A Safe executes only with at least the threshold number of valid owner signatures over the exact transaction; fewer, duplicate or non-owner…"
      }
    ]
  },
  {
    "slug": "crypto-safe-guard-delegatecall-risk",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "What is a Safe Guard and why is a malicious guard dangerous?",
    "shortQ": "A Safe Guard is a contract that checks or blocks Safe transactions before/after execution (pre-execution and post-execution hooks). It's a security feature (e.g., blocking interactions with blacklisted addresses, requiring extra checks), but a malicious or buggy guard can block all transactions, modify execution behavior, or in some designs steal funds. Only owners can set the guard; review the guard's code/audit before enabling, and if a guard is set unexpectedly, remove it in a normal Safe transaction (which may require disabling it via the same path).",
    "title": "Safe Guard: Transaction Hooks and Malicious Guard Risk | AutoCat",
    "desc": "A Safe Guard is a contract that checks or blocks Safe transactions before/after execution (pre-execution and post-execution hooks).",
    "keywords": "crypto safe guard delegatecall risk, security · multisig & recovery, what is a safe guard and why is a malicious guard dangerous",
    "lede": "Guards are called by the Safe on every transaction; a guard that reverts blocks execution, and a malicious guard can manipulate what the Safe does.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Safe Guard is a contract that checks or blocks Safe transactions before/after execution (pre-execution and post-execution hooks)."
      },
      {
        "b": "Most common cause.",
        "t": "Any contract is set as a guard without an audit."
      },
      {
        "b": "The fix.",
        "t": "Review guard code/audit before setting; prefer well-known audited guards."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Guards are called by the Safe on every transaction; a guard that reverts blocks execution, and a malicious guard can manipulate what the Safe does."
        ],
        "code": {
          "lines": [
            "// safe.setGuard(guardAddress)  (owner-only tx)",
            "// guard.checkTransaction(...) / checkAfterExecution(...)",
            "// remove: safe.setGuard(address(0))",
            "// verify: safe.getGuard()"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Any contract is set as a guard without an audit.",
          "A guard blocks transactions and the team can't execute the removal tx (because the guard rejects it).",
          "A malicious guard is installed through a phishing transaction."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Review guard code/audit before setting; prefer well-known audited guards.",
          "Check getGuard() if transactions suddenly fail.",
          "Ensure removal is possible (guard's own rules may allow disabling)."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Safe Guard and why is a malicious guard dangerous?",
        "a": "A Safe Guard is a contract that checks or blocks Safe transactions before/after execution (pre-execution and post-execution hooks). It's a security feature (e.g., blocking interactions with blacklisted addresses, requiring extra checks), but a malicious or buggy guard can block all transactions, modify execution behavior, or in some designs steal funds. Only owners can set the guard; review the guard's code/audit before enabling, and if a guard is set unexpectedly, remove it in a normal Safe transaction (which may require disabling it via the same path)."
      },
      {
        "q": "Can a guard steal funds directly?",
        "a": "A guard cannot move funds by itself, but it can alter/deny transactions and in combination with delegatecall or other features create risk; its code must be trusted."
      },
      {
        "q": "How do I remove a guard?",
        "a": "Execute a Safe transaction calling setGuard(0); if the guard blocks it, you may need the guard's own disable function."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-multisig-signer-compromised.html",
        "t": "One signer on a multisig is compromised — what should I do?",
        "d": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer,…"
      },
      {
        "h": "/qa/crypto-safe-multisig-threshold-not-met.html",
        "t": "Why can't a Safe multisig transaction execute — what does “threshold not met” mean?",
        "d": "A Safe executes only with at least the threshold number of valid owner signatures over the exact transaction; fewer, duplicate or non-owner…"
      }
    ]
  },
  {
    "slug": "crypto-safe-recovery-module-upside",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "How does a Safe recovery module help if an owner key is lost?",
    "shortQ": "A recovery module (e.g., the Safe Recovery Module or Zodiac's recovery) lets a trusted guardian (or several) initiate a recovery transaction to replace a lost owner key or recover access after a delay, without giving the guardian the ability to move funds directly. The Safe's owners enable the module and set the guardian; a recovery request waits through a delay during which owners can cancel it. It's a social-recovery trade-off: the guardian can replace owners if you're inactive, so choose guardians carefully.",
    "title": "Safe Recovery Module: Guardian-Initiated Owner Recovery | AutoCat",
    "desc": "A recovery module (e.g., the Safe Recovery Module or Zodiac's recovery) lets a trusted guardian (or several) initiate a recovery transaction to replace a lost owner key or recover access after a…",
    "keywords": "crypto safe recovery module upside, security · multisig & recovery, how does a safe recovery module help if an owner key is lost",
    "lede": "The module is an enabled Safe module with its own rules; it can execute only the recovery actions it defines (e.g., changing owners), after a delay, not arbitrary transfers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A recovery module (e.g., the Safe Recovery Module or Zodiac's recovery) lets a trusted guardian (or several) initiate a recovery transaction to replace a lost owner key or recover access after a delay, without giving the guardian the ability to move funds directly."
      },
      {
        "b": "Most common cause.",
        "t": "A recovery module is enabled with no delay and the guardian can replace owners instantly."
      },
      {
        "b": "The fix.",
        "t": "Use an audited recovery module with a delay and owner cancellation."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The module is an enabled Safe module with its own rules; it can execute only the recovery actions it defines (e.g., changing owners), after a delay, not arbitrary transfers."
        ],
        "code": {
          "lines": [
            "// enable module on the Safe (owner tx)",
            "// guardian: addRecoveryModule / executeRecovery after delay",
            "// owners can cancel pending recovery during delay",
            "// check: safe.isModuleEnabled(module)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A recovery module is enabled with no delay and the guardian can replace owners instantly.",
          "The guardian key is compromised and the attackers recover the Safe.",
          "The module has broader permissions than recovery only."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use an audited recovery module with a delay and owner cancellation.",
          "Choose multiple independent guardians.",
          "Review enabled modules periodically."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Safe recovery module help if an owner key is lost?",
        "a": "A recovery module (e.g., the Safe Recovery Module or Zodiac's recovery) lets a trusted guardian (or several) initiate a recovery transaction to replace a lost owner key or recover access after a delay, without giving the guardian the ability to move funds directly. The Safe's owners enable the module and set the guardian; a recovery request waits through a delay during which owners can cancel it. It's a social-recovery trade-off: the guardian can replace owners if you're inactive, so choose guardians carefully."
      },
      {
        "q": "Does a recovery module let a guardian steal funds?",
        "a": "A properly scoped recovery module only changes owners after a delay that owners can cancel; read its code/audit."
      },
      {
        "q": "How do I enable/disable it?",
        "a": "Owners execute enableModule/disableModule transactions on the Safe."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html",
        "t": "Why is my Safe (Gnosis Safe) transaction stuck because of a nonce out of order?",
        "d": "A Safe executes its transactions strictly in nonce order; a transaction with nonce N waits until every lower nonce has executed, and a lost…"
      },
      {
        "h": "/qa/crypto-incident-multisig-signer-compromised.html",
        "t": "One signer on a multisig is compromised — what should I do?",
        "d": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer,…"
      }
    ]
  },
  {
    "slug": "crypto-safe-create2-deterministic-deploy",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "Why does my Safe have the same address on every chain?",
    "shortQ": "Safe addresses are deployed via the SafeProxyFactory using CREATE2 with a deterministic salt (derived from the singleton, initializer and a nonce), so the same owners/threshold and salt produce the same Safe address on every EVM network where the factory exists. This is handy (same address across chains) but also means you must verify the Safe's deployment and owner set on each chain before sending funds; a Safe 'existing' at an address on a new chain may not be deployed there yet.",
    "title": "Safe CREATE2: Deterministic Address Across Networks | AutoCat",
    "desc": "Safe addresses are deployed via the SafeProxyFactory using CREATE2 with a deterministic salt (derived from the singleton, initializer and a nonce), so the same owners/threshold and salt produce the…",
    "keywords": "crypto safe create2 deterministic deploy, security · multisig & recovery, why does my safe have the same address on every chain",
    "lede": "CREATE2 address = hash(factory, salt, initcodeHash); the Safe proxy's initcode and salt are deterministic, giving the same address across chains.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Safe addresses are deployed via the SafeProxyFactory using CREATE2 with a deterministic salt (derived from the singleton, initializer and a nonce), so the same owners/threshold and salt produce the same Safe address on every EVM network where the factory exists."
      },
      {
        "b": "Most common cause.",
        "t": "A Safe address is assumed to exist on a chain where it is not deployed."
      },
      {
        "b": "The fix.",
        "t": "Check the Safe deployment and owners on each chain before using it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "CREATE2 address = hash(factory, salt, initcodeHash); the Safe proxy's initcode and salt are deterministic, giving the same address across chains."
        ],
        "code": {
          "lines": [
            "// SafeProxyFactory.createProxyWithNonce(singleton, initializer, saltNonce)",
            "// address deterministic across chains",
            "// check deployed: safe.code? getOwners() on that chain"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A Safe address is assumed to exist on a chain where it is not deployed.",
          "Different owners on different chains are assumed to be the same Safe.",
          "Funds are sent to a Safe address on a chain without confirming the owner set."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the Safe deployment and owners on each chain before using it.",
          "Deploy the Safe on a new chain with the same setup if needed.",
          "Verify the address from the Safe UI's chain selector."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Safe have the same address on every chain?",
        "a": "Safe addresses are deployed via the SafeProxyFactory using CREATE2 with a deterministic salt (derived from the singleton, initializer and a nonce), so the same owners/threshold and salt produce the same Safe address on every EVM network where the factory exists. This is handy (same address across chains) but also means you must verify the Safe's deployment and owner set on each chain before sending funds; a Safe 'existing' at an address on a new chain may not be deployed there yet."
      },
      {
        "q": "Does the Safe have the same owners on every chain?",
        "a": "Only if it was deployed with the same initializer; otherwise a Safe at the same address elsewhere can have different owners or not exist."
      },
      {
        "q": "Can I deploy the Safe at the same address later?",
        "a": "Yes. Deploying through the same factory with the same salt and initializer under CREATE2 produces the same address on that chain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Why does Sparrow Wallet reject my multisig PSBT, or say it is missing a signature?",
        "d": "A multisig PSBT has to be built from the same descriptor, with the same xpubs and derivation paths, as the wallet that holds it; Sparrow…"
      },
      {
        "h": "/qa/crypto-incident-reset-passwords-2fa-after-hack.html",
        "t": "Which passwords and 2FA should I reset after a crypto hack?",
        "d": "Reset the passwords on your email, exchange accounts, wallet apps and any site that uses the same password, starting with the email account…"
      }
    ]
  },
  {
    "slug": "crypto-safe-nonce-increment-cancel-tx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "How do I cancel a pending Safe transaction?",
    "shortQ": "Safe transactions have sequential nonces: to cancel a pending transaction (e.g., created by a compromised signer), other owners can create a replacement transaction with the same nonce and execute it: a 0-value self-transfer (to an owner address, no data) signed by the threshold. When that executes, the nonce advances and the original transaction becomes invalid. Safe UI has a 'Cancel' option that builds this replacement; a malicious queued tx can be replaced before it collects enough signatures.",
    "title": "Cancel Safe Transaction: Same-Nonce Replacement and Signers | AutoCat",
    "desc": "Safe transactions have sequential nonces: to cancel a pending transaction (e.g., created by a compromised signer), other owners can create a replacement transaction with the same nonce and execute…",
    "keywords": "crypto safe nonce increment cancel, security · multisig & recovery, how do i cancel a pending safe transaction",
    "lede": "The Safe tracks an execution nonce; each executed transaction increments it, so only one transaction per nonce can execute.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Safe transactions have sequential nonces: to cancel a pending transaction (e.g., created by a compromised signer), other owners can create a replacement transaction with the same nonce and execute it: a 0-value self-transfer (to an owner address, no data) signed by the threshold."
      },
      {
        "b": "Most common cause.",
        "t": "A cancel transaction is created with the next nonce and doesn't invalidate the original."
      },
      {
        "b": "The fix.",
        "t": "Act quickly: create a same-nonce cancel tx and gather signatures."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The Safe tracks an execution nonce; each executed transaction increments it, so only one transaction per nonce can execute."
        ],
        "code": {
          "lines": [
            "// cancel: build tx with same nonce",
            "to = owner address, value = 0, data = 0x",
            "// collect threshold signatures and execute",
            "safe.nonce() -> should advance"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A cancel transaction is created with the next nonce and doesn't invalidate the original.",
          "The users wait for the malicious tx to be signed by others and then can't cancel.",
          "The cancel tx itself requires threshold signatures, which may not be available."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Act quickly: create a same-nonce cancel tx and gather signatures.",
          "Remove a compromised owner via a Safe tx (needs threshold).",
          "Use a timelock module to add reaction time."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I cancel a pending Safe transaction?",
        "a": "Safe transactions have sequential nonces: to cancel a pending transaction (e.g., created by a compromised signer), other owners can create a replacement transaction with the same nonce and execute it: a 0-value self-transfer (to an owner address, no data) signed by the threshold. When that executes, the nonce advances and the original transaction becomes invalid. Safe UI has a 'Cancel' option that builds this replacement; a malicious queued tx can be replaced before it collects enough signatures."
      },
      {
        "q": "Can a single owner cancel a transaction?",
        "a": "No; a cancellation needs the threshold signatures to execute, just like any Safe tx."
      },
      {
        "q": "What if the malicious tx already executed?",
        "a": "Then you need to rotate owners/keys and check the damage; a timelock would have prevented instant execution."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Why does Sparrow Wallet reject my multisig PSBT, or say it is missing a signature?",
        "d": "A multisig PSBT has to be built from the same descriptor, with the same xpubs and derivation paths, as the wallet that holds it; Sparrow…"
      },
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      }
    ]
  },
  {
    "slug": "crypto-multisig-3-of-5-signer-loss",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "What happens if I lose signer keys in a 3-of-5 multisig?",
    "shortQ": "In a 3-of-5 multisig, funds are safe as long as at least 3 of the 5 keys are available to sign. Losing one or two signer keys is recoverable: the remaining 3 can sign a transaction to replace the lost owner(s) and keep the threshold. Losing 3 or more means the threshold can't be reached and funds are frozen; no one can recover them unless a recovery mechanism (social recovery, timelock module with a guardian) was set up beforehand. So back up each signer (seed + hardware wallet) and keep geographic separation.",
    "title": "Multisig Signer Loss: Threshold and Recovery in 3-of-5 | AutoCat",
    "desc": "In a 3-of-5 multisig, funds are safe as long as at least 3 of the 5 keys are available to sign.",
    "keywords": "crypto multisig 3 of 5, security · multisig & recovery, what happens if i lose signer keys in a 3-of-5 multisig",
    "lede": "Multisig execution requires m-of-n valid signatures; owner replacement is itself a multisig transaction, so it needs the remaining threshold.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In a 3-of-5 multisig, funds are safe as long as at least 3 of the 5 keys are available to sign."
      },
      {
        "b": "Most common cause.",
        "t": "A 3-of-5 is assumed to survive losing 3 keys (it cannot)."
      },
      {
        "b": "The fix.",
        "t": "Keep backups of each signer device/seed separate."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Multisig execution requires m-of-n valid signatures; owner replacement is itself a multisig transaction, so it needs the remaining threshold."
        ],
        "code": {
          "lines": [
            "// 3-of-5: lose 1-2 -> remaining >= 3 can sign owner swap",
            "// lose 3 -> threshold unreachable",
            "// recovery: social recovery module / timelock guardian"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A 3-of-5 is assumed to survive losing 3 keys (it cannot).",
          "Backups are all in one place and lost together.",
          "Signer keys are not replaced promptly after a loss (risk remains)."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep backups of each signer device/seed separate.",
          "Replace lost signers while you still have the threshold.",
          "Consider a recovery module for extra resilience."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if I lose signer keys in a 3-of-5 multisig?",
        "a": "In a 3-of-5 multisig, funds are safe as long as at least 3 of the 5 keys are available to sign. Losing one or two signer keys is recoverable: the remaining 3 can sign a transaction to replace the lost owner(s) and keep the threshold. Losing 3 or more means the threshold can't be reached and funds are frozen; no one can recover them unless a recovery mechanism (social recovery, timelock module with a guardian) was set up beforehand. So back up each signer (seed + hardware wallet) and keep geographic separation."
      },
      {
        "q": "Can a lost signer be removed without their key?",
        "a": "Yes; the remaining threshold can sign a transaction to remove the lost owner and add a new one."
      },
      {
        "q": "Is 5-of-7 safer than 3-of-5?",
        "a": "It changes the trade-off: higher threshold is harder to compromise but easier to lose access. Choose based on your risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-seed-phrase-leaked-what-to-do.html",
        "t": "My seed phrase is leaked — what should I do right now?",
        "d": "Treat the wallet as already compromised. On a clean device, create a new wallet with a brand-new seed phrase and move every asset to it…"
      },
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and…"
      }
    ]
  },
  {
    "slug": "crypto-multisig-key-rotation-procedure",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "How do I rotate a signer key in a multisig safely?",
    "shortQ": "Rotate a multisig signer key: generate a new key on a clean device (hardware wallet), add the new owner to the multisig via a transaction signed by the current threshold, then remove the old owner in a second transaction (some contracts allow swapOwner in one step), and verify the new owner list/threshold. Handle the old key as compromised (never reuse) and confirm each step on-chain; test with a small transaction from the new signer. For Safe, addOwnerWithThreshold and removeOwner/swapOwner are owner transactions.",
    "title": "Multisig Key Rotation: Add New, Remove Old, Verify | AutoCat",
    "desc": "Rotate a multisig signer key: generate a new key on a clean device (hardware wallet), add the new owner to the multisig via a transaction signed by the current threshold, then remove the old owner in…",
    "keywords": "crypto multisig key rotation procedure, security · multisig & recovery, how do i rotate a signer key in a multisig safely",
    "lede": "Multisig owners are stored on-chain and can be changed only by the multisig executing an owner-management call; both adding and removing need the threshold.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Rotate a multisig signer key: generate a new key on a clean device (hardware wallet), add the new owner to the multisig via a transaction signed by the current threshold, then remove the old owner in a second transaction (some contracts allow swapOwner in one step), and verify the new owner list/threshold."
      },
      {
        "b": "Most common cause.",
        "t": "The old key is removed before the new one works and the threshold drops."
      },
      {
        "b": "The fix.",
        "t": "Add the new signer first and verify it can sign."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Multisig owners are stored on-chain and can be changed only by the multisig executing an owner-management call; both adding and removing need the threshold."
        ],
        "code": {
          "lines": [
            "// Safe: 1) addOwnerWithThreshold(newOwner, threshold)",
            "//       2) removeOwner(prevOwner, oldOwner, threshold) or swapOwner",
            "// 3) verify getOwners() / getThreshold()",
            "// 4) test tx with new signer"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The old key is removed before the new one works and the threshold drops.",
          "The prevOwner pointer in removeOwner is wrong and the call reverts.",
          "The new signer's key isn't backed up."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add the new signer first and verify it can sign.",
          "Then remove the old signer with prevOwner correctly set.",
          "Back up the new key offline; verify owners/threshold after."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I rotate a signer key in a multisig safely?",
        "a": "Rotate a multisig signer key: generate a new key on a clean device (hardware wallet), add the new owner to the multisig via a transaction signed by the current threshold, then remove the old owner in a second transaction (some contracts allow swapOwner in one step), and verify the new owner list/threshold. Handle the old key as compromised (never reuse) and confirm each step on-chain; test with a small transaction from the new signer. For Safe, addOwnerWithThreshold and removeOwner/swapOwner are owner transactions."
      },
      {
        "q": "What is swapOwner?",
        "a": "A Safe function replacing one owner with another in a single transaction, preserving the threshold."
      },
      {
        "q": "Should I rotate keys after an employee leaves?",
        "a": "Yes. Any key that could have been exposed, such as a departed employee key or a suspected compromise, should be rotated by replacing it with a new owner."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Why does Sparrow Wallet reject my multisig PSBT, or say it is missing a signature?",
        "d": "A multisig PSBT has to be built from the same descriptor, with the same xpubs and derivation paths, as the wallet that holds it; Sparrow…"
      },
      {
        "h": "/qa/crypto-incident-multisig-signer-compromised.html",
        "t": "One signer on a multisig is compromised — what should I do?",
        "d": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer,…"
      }
    ]
  },
  {
    "slug": "crypto-multisig-timelock-delay-benefit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "Why add a timelock to a multisig treasury?",
    "shortQ": "A timelock module (e.g., Zodiac Delay, Safe's timelock) makes every multisig transaction wait a delay (hours/days) after signing before execution. That gives owners time to notice and cancel a malicious or mistaken transaction (e.g., if a signer is compromised) and adds safety for large treasuries and protocols. The trade-off: slower operations, and the delay must be manageable (the guardian/cancellers must be responsive). Timelocks are standard for DAOs and protocol admin keys.",
    "title": "Multisig Timelock: Delay Window to React to Malicious Txs | AutoCat",
    "desc": "A timelock module (e.g., Zodiac Delay, Safe's timelock) makes every multisig transaction wait a delay (hours/days) after signing before execution.",
    "keywords": "crypto multisig timelock delay benefit, security · multisig & recovery, why add a timelock to a multisig treasury",
    "lede": "The timelock sits between the Safe and execution: a queued transaction can be executed only after the delay, and can be cancelled by authorized parties during that window.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A timelock module (e.g., Zodiac Delay, Safe's timelock) makes every multisig transaction wait a delay (hours/days) after signing before execution."
      },
      {
        "b": "Most common cause.",
        "t": "A timelock is added without a cancel function and can't stop a bad transaction."
      },
      {
        "b": "The fix.",
        "t": "Use an audited timelock module with a cancel path."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The timelock sits between the Safe and execution: a queued transaction can be executed only after the delay, and can be cancelled by authorized parties during that window."
        ],
        "code": {
          "lines": [
            "// enable Delay module (Zodiac) on Safe",
            "// tx queued -> delay (e.g., 24h) -> execute",
            "// cancel during delay: owner/canceller tx",
            "// choose delay vs responsiveness"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A timelock is added without a cancel function and can't stop a bad transaction.",
          "The delay is too short (minutes) to react.",
          "Everyone assumes the timelock is active but it's not enabled."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use an audited timelock module with a cancel path.",
          "Set a delay proportional to the treasury size and response time.",
          "Monitor queued transactions (alerts) and rehearse cancellation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why add a timelock to a multisig treasury?",
        "a": "A timelock module (e.g., Zodiac Delay, Safe's timelock) makes every multisig transaction wait a delay (hours/days) after signing before execution. That gives owners time to notice and cancel a malicious or mistaken transaction (e.g., if a signer is compromised) and adds safety for large treasuries and protocols. The trade-off: slower operations, and the delay must be manageable (the guardian/cancellers must be responsive). Timelocks are standard for DAOs and protocol admin keys."
      },
      {
        "q": "Does a timelock prevent a compromised signer?",
        "a": "It doesn't prevent signing but gives the honest owners time to cancel before execution."
      },
      {
        "q": "Does a timelock slow down operations?",
        "a": "Yes; plan for the delay in operations, and keep a fast path only for small amounts if needed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-safe-module-guard-malicious.html",
        "t": "What do I do if a Safe module or guard is malicious?",
        "d": "A Safe module can execute transactions without the normal owner signatures, and a guard can inspect or block them. If an unknown module is…"
      },
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Why does Sparrow Wallet reject my multisig PSBT, or say it is missing a signature?",
        "d": "A multisig PSBT has to be built from the same descriptor, with the same xpubs and derivation paths, as the wallet that holds it; Sparrow…"
      }
    ]
  },
  {
    "slug": "crypto-multisig-keys-geography-split",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "Should multisig signer keys be stored in different locations?",
    "shortQ": "Yes: a multisig's security assumes the keys aren't compromised together: if all signers/backups are in one place (same person, same house, same cloud account), a single theft, fire or compromise defeats the threshold. Best practice: signers are different people or devices in different locations, backups are stored separately (steel plates/safes off-site), and no single person holds enough keys to meet the threshold. For institutional setups, use hardware wallets, signing policies and separation of duties.",
    "title": "Multisig Key Distribution: Separate Keys by Location | AutoCat",
    "desc": "Yes: a multisig's security assumes the keys aren't compromised together: if all signers/backups are in one place (same person, same house, same cloud account), a single theft, fire or compromise…",
    "keywords": "crypto multisig keys geography split, security · multisig & recovery, should multisig signer keys be stored in different locations",
    "lede": "The m-of-n threshold only helps if the n keys are independent; correlated storage makes a single event catastrophic.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes: a multisig's security assumes the keys aren't compromised together: if all signers/backups are in one place (same person, same house, same cloud account), a single theft, fire or compromise defeats the threshold."
      },
      {
        "b": "Most common cause.",
        "t": "All 5 seeds are in one safe deposit box and the box is lost."
      },
      {
        "b": "The fix.",
        "t": "Distribute signers and backups across locations/people."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The m-of-n threshold only helps if the n keys are independent; correlated storage makes a single event catastrophic."
        ],
        "code": {
          "lines": [
            "// good: 3-of-5 signers in different people/cities",
            "// backups off-site, separate from devices",
            "// no person holds >= threshold keys",
            "// document signer roles and recovery"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "All 5 seeds are in one safe deposit box and the box is lost.",
          "One person holds 3 of 5 keys (equal to the threshold) and can act alone.",
          "Signers share a single password manager."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Distribute signers and backups across locations/people.",
          "Ensure no single person/device holds threshold keys.",
          "Document recovery procedures for signers."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should multisig signer keys be stored in different locations?",
        "a": "Yes: a multisig's security assumes the keys aren't compromised together: if all signers/backups are in one place (same person, same house, same cloud account), a single theft, fire or compromise defeats the threshold. Best practice: signers are different people or devices in different locations, backups are stored separately (steel plates/safes off-site), and no single person holds enough keys to meet the threshold. For institutional setups, use hardware wallets, signing policies and separation of duties."
      },
      {
        "q": "Is 2-of-3 with keys in one house safe?",
        "a": "It protects against one device being lost but not against theft/fire of the house affecting all keys."
      },
      {
        "q": "Do signers need to know each other?",
        "a": "Independent signers who verify transactions add security; collusion is the main risk to manage."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-seed-phrase-leaked-what-to-do.html",
        "t": "My seed phrase is leaked — what should I do right now?",
        "d": "Treat the wallet as already compromised. On a clean device, create a new wallet with a brand-new seed phrase and move every asset to it…"
      },
      {
        "h": "/qa/crypto-incident-reset-passwords-2fa-after-hack.html",
        "t": "Which passwords and 2FA should I reset after a crypto hack?",
        "d": "Reset the passwords on your email, exchange accounts, wallet apps and any site that uses the same password, starting with the email account…"
      }
    ]
  },
  {
    "slug": "crypto-multisig-signing-ceremony-secure",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "How do I run a secure multisig signing ceremony?",
    "shortQ": "A signing ceremony is a controlled process for approving a multisig transaction: one person prepares the transaction and shares the decoded details (to, data, value, nonce, hash) out-of-band; signers independently decode/verify the data and simulate it (state diff), sign on hardware wallets, collect signatures, and execute while watching the result. High-value transactions should be reviewed live on a call with screen sharing of the decoded data, and the prepared transaction should be checked against the original request to prevent address/data substitution.",
    "title": "Multisig Signing Ceremony: Verify, Simulate, Execute Live | AutoCat",
    "desc": "A signing ceremony is a controlled process for approving a multisig transaction: one person prepares the transaction and shares the decoded details (to, data, value, nonce, hash) out-of-band; signers…",
    "keywords": "crypto multisig signing ceremony secure, security · multisig & recovery, how do i run a secure multisig signing ceremony",
    "lede": "Multisig security depends on signers verifying what they sign; the ceremony reduces the chance of a malicious or mistaken transaction being approved.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A signing ceremony is a controlled process for approving a multisig transaction: one person prepares the transaction and shares the decoded details (to, data, value, nonce, hash) out-of-band; signers independently decode/verify the data and simulate it (state diff), sign on hardware wallets, collect signatures, and execute while watching the result."
      },
      {
        "b": "Most common cause.",
        "t": "Signers sign without decoding because the proposer is trusted."
      },
      {
        "b": "The fix.",
        "t": "Use a written checklist and independent verification."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Multisig security depends on signers verifying what they sign; the ceremony reduces the chance of a malicious or mistaken transaction being approved."
        ],
        "code": {
          "lines": [
            "// ceremony checklist",
            "1. decoded tx details + hash shared",
            "2. independent decode & simulation",
            "3. hardware wallet signing",
            "4. execute & verify on-chain",
            "5. confirm state changes"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Signers sign without decoding because the proposer is trusted.",
          "The transaction is modified between proposal and signing.",
          "The executed transaction is not verified after execution."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a written checklist and independent verification.",
          "Simulate and compare state diffs.",
          "Verify after execution (owners, balances, events)."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I run a secure multisig signing ceremony?",
        "a": "A signing ceremony is a controlled process for approving a multisig transaction: one person prepares the transaction and shares the decoded details (to, data, value, nonce, hash) out-of-band; signers independently decode/verify the data and simulate it (state diff), sign on hardware wallets, collect signatures, and execute while watching the result. High-value transactions should be reviewed live on a call with screen sharing of the decoded data, and the prepared transaction should be checked against the original request to prevent address/data substitution."
      },
      {
        "q": "Do we need to meet live?",
        "a": "For large transfers, live review is safer; small routine transactions can use a documented policy."
      },
      {
        "q": "What should be shared out-of-band?",
        "a": "The transaction hash and decoded summary through a different channel from the signing app, to catch tampering."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-multisig-signer-compromised.html",
        "t": "One signer on a multisig is compromised — what should I do?",
        "d": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer,…"
      },
      {
        "h": "/qa/crypto-incident-seed-phrase-leaked-what-to-do.html",
        "t": "My seed phrase is leaked — what should I do right now?",
        "d": "Treat the wallet as already compromised. On a clean device, create a new wallet with a brand-new seed phrase and move every asset to it…"
      }
    ]
  },
  {
    "slug": "crypto-multisig-erc1271-contract-signature",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "How does a multisig sign messages for dApps (ERC-1271)?",
    "shortQ": "Contracts like Safe can't produce an ECDSA private-key signature, so they use ERC-1271: the contract implements isValidSignature(bytes32 hash, bytes signature) and returns the magic value 0x1626ba7e when the signature (e.g., multiple owner signatures collected) is valid. dApps supporting ERC-1271 can verify a Safe's off-chain signatures for logins, permits or orders; signatures are assembled as owner signatures packed/ordered per the Safe's format, which is why multisig sign-in needs the owners' approval.",
    "title": "ERC-1271: Smart Contract Signature Validation for Safes | AutoCat",
    "desc": "Contracts like Safe can't produce an ECDSA private-key signature, so they use ERC-1271: the contract implements isValidSignature(bytes32 hash, bytes signature) and returns the magic value 0x1626ba7e…",
    "keywords": "crypto multisig erc1271 contract signature, security · multisig & recovery, how does a multisig sign messages for dapps (erc-1271)",
    "lede": "ERC-1271 lets a contract act as a signer: the verifier calls isValidSignature on the contract, which checks the provided signatures against its owner/threshold logic.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Contracts like Safe can't produce an ECDSA private-key signature, so they use ERC-1271: the contract implements isValidSignature(bytes32 hash, bytes signature) and returns the magic value 0x1626ba7e when the signature (e.g., multiple owner signatures collected) is valid."
      },
      {
        "b": "Most common cause.",
        "t": "A dApp only supports EOA signatures and rejects the Safe."
      },
      {
        "b": "The fix.",
        "t": "Use the Safe app/SDK to collect and format signatures."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "ERC-1271 lets a contract act as a signer: the verifier calls isValidSignature on the contract, which checks the provided signatures against its owner/threshold logic."
        ],
        "code": {
          "lines": [
            "interface IERC1271 { isValidSignature(bytes32 hash, bytes signature) view returns (bytes4); }",
            "// magic value: 0x1626ba7e",
            "// Safe signatures: sorted owner signatures + threshold check",
            "// dApp must support ERC-1271 for smart contract wallets"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A dApp only supports EOA signatures and rejects the Safe.",
          "The signature bytes are not ordered correctly (Safe expects sorted by owner address).",
          "A single owner signature is assumed valid for the whole Safe."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Safe app/SDK to collect and format signatures.",
          "Check the dApp supports ERC-1271 contract wallets.",
          "Verify threshold signatures are included."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a multisig sign messages for dApps (ERC-1271)?",
        "a": "Contracts like Safe can't produce an ECDSA private-key signature, so they use ERC-1271: the contract implements isValidSignature(bytes32 hash, bytes signature) and returns the magic value 0x1626ba7e when the signature (e.g., multiple owner signatures collected) is valid. dApps supporting ERC-1271 can verify a Safe's off-chain signatures for logins, permits or orders; signatures are assembled as owner signatures packed/ordered per the Safe's format, which is why multisig sign-in needs the owners' approval."
      },
      {
        "q": "Is an ERC-1271 signature valid on-chain?",
        "a": "Yes. Any contract or dApp can call isValidSignature on the Safe contract to verify an ERC-1271 signature on-chain."
      },
      {
        "q": "Can Safe sign EIP-712 typed data this way?",
        "a": "Yes; the hash signed is the EIP-712 digest of the typed data, verified via ERC-1271."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-multisig-signer-compromised.html",
        "t": "One signer on a multisig is compromised — what should I do?",
        "d": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer,…"
      },
      {
        "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html",
        "t": "Why is my Safe (Gnosis Safe) transaction stuck because of a nonce out of order?",
        "d": "A Safe executes its transactions strictly in nonce order; a transaction with nonce N waits until every lower nonce has executed, and a lost…"
      }
    ]
  },
  {
    "slug": "crypto-multisig-guardian-social-recovery",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "How does guardian-based social recovery work for a wallet?",
    "shortQ": "Social recovery uses trusted guardians (people or institutions) who can help you regain access if you lose your key: you designate guardians at setup, and if you lose access a threshold of guardians signs a recovery request that replaces the lost key/owner after a delay. During the delay the current owner can cancel the request (so a malicious recovery can be stopped). Smart account wallets (Argent, Safe modules, Coinbase Smart Wallet) implement this with different thresholds; guardians never get direct access to your funds.",
    "title": "Social Recovery: Guardians, Delay and Cancel Window | AutoCat",
    "desc": "Social recovery uses trusted guardians (people or institutions) who can help you regain access if you lose your key: you designate guardians at setup, and if you lose access a threshold of guardians…",
    "keywords": "crypto multisig guardian social recovery, security · multisig & recovery, how does guardian-based social recovery work for a wallet",
    "lede": "Recovery is a special contract function callable by the guardian set after a timelock; the delay protects the real owner from malicious recovery.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Social recovery uses trusted guardians (people or institutions) who can help you regain access if you lose your key: you designate guardians at setup, and if you lose access a threshold of guardians signs a recovery request that replaces the lost key/owner after a delay."
      },
      {
        "b": "Most common cause.",
        "t": "Guardians can execute recovery with no delay and take over."
      },
      {
        "b": "The fix.",
        "t": "Choose independent guardians with a delay and cancel window."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Recovery is a special contract function callable by the guardian set after a timelock; the delay protects the real owner from malicious recovery."
        ],
        "code": {
          "lines": [
            "// setup: owner + guardians (e.g., 2 of 3)",
            "// guardian recovery -> delay (e.g., 24-48h) -> new owner",
            "// owner can cancel during delay",
            "// guardians cannot transfer funds directly"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Guardians can execute recovery with no delay and take over.",
          "The owner doesn't monitor recovery requests and a malicious one completes.",
          "Guardians are all the same person/company (correlated)."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Choose independent guardians with a delay and cancel window.",
          "Monitor for recovery requests (alerts).",
          "Test the recovery flow before relying on it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does guardian-based social recovery work for a wallet?",
        "a": "Social recovery uses trusted guardians (people or institutions) who can help you regain access if you lose your key: you designate guardians at setup, and if you lose access a threshold of guardians signs a recovery request that replaces the lost key/owner after a delay. During the delay the current owner can cancel the request (so a malicious recovery can be stopped). Smart account wallets (Argent, Safe modules, Coinbase Smart Wallet) implement this with different thresholds; guardians never get direct access to your funds."
      },
      {
        "q": "Can guardians steal funds?",
        "a": "In a proper design they can only initiate recovery to a new owner after a delay you can cancel; they cannot move funds directly."
      },
      {
        "q": "What if a guardian loses their key?",
        "a": "Choose a threshold that tolerates guardian loss and replace lost guardians."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html",
        "t": "Why is my Safe (Gnosis Safe) transaction stuck because of a nonce out of order?",
        "d": "A Safe executes its transactions strictly in nonce order; a transaction with nonce N waits until every lower nonce has executed, and a lost…"
      },
      {
        "h": "/qa/crypto-incident-multisig-signer-compromised.html",
        "t": "One signer on a multisig is compromised — what should I do?",
        "d": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer,…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-wallet-drainer-agent-scam",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "Is a 'crypto recovery agent' or 'hacker for hire' ever legitimate?",
    "shortQ": "No: online 'recovery agents', 'blockchain hackers', 'fund recovery experts' and people on Telegram/Reddit who claim they can recover stolen crypto for an upfront fee or a share are almost always second-stage scams targeting victims again. Once a transaction is confirmed on a public blockchain, there is no technical way to reverse it without the private key or the recipient's cooperation; legitimate help is limited to reporting to police/cybercrime units, exchanges (if funds hit a KYC exchange), and blockchain analytics firms working with law enforcement.",
    "title": "Crypto Recovery Scams: Fake Recovery Agents and Hackers | AutoCat",
    "desc": "No: online 'recovery agents', 'blockchain hackers', 'fund recovery experts' and people on Telegram/Reddit who claim they can recover stolen crypto for an upfront fee or a share are almost always…",
    "keywords": "crypto recovery wallet drainer agent, security · multisig & recovery, is a 'crypto recovery agent' or 'hacker for hire' ever legitimate",
    "lede": "Blockchain transactions are irreversible by design; recovery of stolen funds depends on identifying and legally seizing the recipient's assets, which only law enforcement/exchanges can do.",
    "short": [
      {
        "b": "The short answer.",
        "t": "No: online 'recovery agents', 'blockchain hackers', 'fund recovery experts' and people on Telegram/Reddit who claim they can recover stolen crypto for an upfront fee or a share are almost always second-stage scams targeting victims again."
      },
      {
        "b": "Most common cause.",
        "t": "A 'recovery fee' is paid and the scammer disappears."
      },
      {
        "b": "The fix.",
        "t": "Report to police (cybercrime unit) and the exchanges/analytics firms that trace funds."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Blockchain transactions are irreversible by design; recovery of stolen funds depends on identifying and legally seizing the recipient's assets, which only law enforcement/exchanges can do."
        ],
        "code": {
          "lines": [
            "// red flags",
            "upfront fee / 'recovery gas' payment",
            "asks for seed phrase or remote access",
            "promises 100% recovery or 'hacking the blockchain'",
            "// real: police report, exchange abuse report, analytics"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A 'recovery fee' is paid and the scammer disappears.",
          "The victim gives the seed phrase to the 'recovery expert'.",
          "Threats to 'hack the scammer' lead to another scam."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Report to police (cybercrime unit) and the exchanges/analytics firms that trace funds.",
          "Don't pay anyone promising recovery for a fee or seed.",
          "Document the evidence (tx hashes, addresses, chats)."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a 'crypto recovery agent' or 'hacker for hire' ever legitimate?",
        "a": "No: online 'recovery agents', 'blockchain hackers', 'fund recovery experts' and people on Telegram/Reddit who claim they can recover stolen crypto for an upfront fee or a share are almost always second-stage scams targeting victims again. Once a transaction is confirmed on a public blockchain, there is no technical way to reverse it without the private key or the recipient's cooperation; legitimate help is limited to reporting to police/cybercrime units, exchanges (if funds hit a KYC exchange), and blockchain analytics firms working with law enforcement."
      },
      {
        "q": "Can funds sent to a scammer ever be recovered?",
        "a": "Only if they reach a centralized exchange/authority that can freeze them and follow legal process."
      },
      {
        "q": "Are 'fund recovery' ads on search legitimate?",
        "a": "Assume not; they are commonly scams targeting victims a second time."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-safe-multisig-threshold-not-met.html",
        "t": "Why can't a Safe multisig transaction execute — what does “threshold not met” mean?",
        "d": "A Safe executes only with at least the threshold number of valid owner signatures over the exact transaction; fewer, duplicate or non-owner…"
      },
      {
        "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html",
        "t": "Why is my Safe (Gnosis Safe) transaction stuck because of a nonce out of order?",
        "d": "A Safe executes its transactions strictly in nonce order; a transaction with nonce N waits until every lower nonce has executed, and a lost…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-seed-missing-last-word-brute",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "Can I recover a seed phrase if one word is missing or wrong?",
    "shortQ": "If you know the position of the missing word, it can often be recovered: try all 2048 BIP-39 words at that position and check the BIP-39 checksum (for 12 words, 4 checksum bits means about 1 in 16 candidates passes; for 24 words, 8 bits means 1 in 256). You may need to test a few candidates against a known address. If multiple words or the order are unknown, brute force is infeasible. Use a reputable offline tool or a wallet's import (it will reject checksum-invalid phrases) and never enter your seed into an online recovery website.",
    "title": "Missing Seed Word: BIP-39 Checksum and Brute-Force Limits | AutoCat",
    "desc": "If you know the position of the missing word, it can often be recovered: try all 2048 BIP-39 words at that position and check the BIP-39 checksum (for 12 words, 4 checksum bits means about 1 in 16…",
    "keywords": "crypto recovery seed missing last, security · multisig & recovery, can i recover a seed phrase if one word is missing or wrong",
    "lede": "BIP-39 adds checksum bits derived from the entropy; a wrong word usually fails the checksum, letting brute-force find a single missing word.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If you know the position of the missing word, it can often be recovered: try all 2048 BIP-39 words at that position and check the BIP-39 checksum (for 12 words, 4 checksum bits means about 1 in 16 candidates passes; for 24 words, 8 bits means 1 in 256)."
      },
      {
        "b": "Most common cause.",
        "t": "The seed is pasted into an online 'recovery' tool and stolen."
      },
      {
        "b": "The fix.",
        "t": "Use an offline, open-source tool or import into an air-gapped hardware wallet."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "BIP-39 adds checksum bits derived from the entropy; a wrong word usually fails the checksum, letting brute-force find a single missing word."
        ],
        "code": {
          "lines": [
            "// one missing word at known position",
            "for w in bip39_words: phrase[i]=w; if checksum_ok(phrase) -> candidate",
            "// 12-word: ~1/16 pass checksum; 24-word: ~1/256",
            "// verify address matches"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The seed is pasted into an online 'recovery' tool and stolen.",
          "Two or more missing words are assumed solvable (not practical).",
          "The word is ordered wrong and the checksum fails."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use an offline, open-source tool or import into an air-gapped hardware wallet.",
          "Verify the recovered phrase by checking the first address matches.",
          "Move funds to a new wallet if the phrase was exposed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I recover a seed phrase if one word is missing or wrong?",
        "a": "If you know the position of the missing word, it can often be recovered: try all 2048 BIP-39 words at that position and check the BIP-39 checksum (for 12 words, 4 checksum bits means about 1 in 16 candidates passes; for 24 words, 8 bits means 1 in 256). You may need to test a few candidates against a known address. If multiple words or the order are unknown, brute force is infeasible. Use a reputable offline tool or a wallet's import (it will reject checksum-invalid phrases) and never enter your seed into an online recovery website."
      },
      {
        "q": "What if I swapped two words?",
        "a": "Try the swaps and check the checksum; if the checksum passes, verify addresses."
      },
      {
        "q": "Can a seed with one wrong word be found by a wallet?",
        "a": "Some wallets/tools offer a 'check word' or seed repair; only for single-word errors."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-safe-module-guard-malicious.html",
        "t": "What do I do if a Safe module or guard is malicious?",
        "d": "A Safe module can execute transactions without the normal owner signatures, and a guard can inspect or block them. If an unknown module is…"
      },
      {
        "h": "/qa/crypto-safe-multisig-threshold-not-met.html",
        "t": "Why can't a Safe multisig transaction execute — what does “threshold not met” mean?",
        "d": "A Safe executes only with at least the threshold number of valid owner signatures over the exact transaction; fewer, duplicate or non-owner…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-wallet-dat-brute-force-password",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "Why is a weak password on a wallet.dat or keystore file so dangerous?",
    "shortQ": "Encrypted wallet files (Bitcoin Core wallet.dat, Ethereum keystore JSON, MetaMask vault) are protected only by your password: an attacker who gets the file can run offline brute-force/dictionary attacks at high speed. A weak password (short, common phrases) can be cracked, giving access to the funds; a strong random password (long, unique) makes cracking infeasible. Once you know the password you can import the file; if you forgot it, cracking tools exist but are slow and only succeed for weak passwords.",
    "title": "Encrypted Wallet Files: Offline Password Cracking Risk | AutoCat",
    "desc": "Encrypted wallet files (Bitcoin Core wallet.dat, Ethereum keystore JSON, MetaMask vault) are protected only by your password: an attacker who gets the file can run offline brute-force/dictionary…",
    "keywords": "crypto recovery wallet dat brute, security · multisig & recovery, why is a weak password on a wallet.dat or keystore file so dangerous",
    "lede": "The encrypted file uses the password (via KDF) as the key; offline attacks try password guesses without rate limits.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Encrypted wallet files (Bitcoin Core wallet.dat, Ethereum keystore JSON, MetaMask vault) are protected only by your password: an attacker who gets the file can run offline brute-force/dictionary attacks at high speed."
      },
      {
        "b": "Most common cause.",
        "t": "A short/'memorable' password is assumed safe for an encrypted file."
      },
      {
        "b": "The fix.",
        "t": "Use a long random passphrase for wallet file encryption."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The encrypted file uses the password (via KDF) as the key; offline attacks try password guesses without rate limits."
        ],
        "code": {
          "lines": [
            "// file + password -> key",
            "// KDF: scrypt/PBKDF2 (slows attacks but weak passwords still fall)",
            "// strong random passphrase + secure backup",
            "// never store file + password together"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A short/'memorable' password is assumed safe for an encrypted file.",
          "The wallet file is kept in a cloud drive/email with the password nearby.",
          "Someone promises to crack a strong password quickly."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a long random passphrase for wallet file encryption.",
          "Store the file and password separately and offline.",
          "Prefer hardware wallets/seed backups over encrypted files."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is a weak password on a wallet.dat or keystore file so dangerous?",
        "a": "Encrypted wallet files (Bitcoin Core wallet.dat, Ethereum keystore JSON, MetaMask vault) are protected only by your password: an attacker who gets the file can run offline brute-force/dictionary attacks at high speed. A weak password (short, common phrases) can be cracked, giving access to the funds; a strong random password (long, unique) makes cracking infeasible. Once you know the password you can import the file; if you forgot it, cracking tools exist but are slow and only succeed for weak passwords."
      },
      {
        "q": "Can a strong password be brute-forced?",
        "a": "Not practically; use 6+ random words or 20+ random characters."
      },
      {
        "q": "My wallet.dat is corrupted — can it be recovered?",
        "a": "Tools (pywallet/bitcoin-core salvage) may recover keys from partial corruption; keep backups."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-safe-module-guard-malicious.html",
        "t": "What do I do if a Safe module or guard is malicious?",
        "d": "A Safe module can execute transactions without the normal owner signatures, and a guard can inspect or block them. If an unknown module is…"
      },
      {
        "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html",
        "t": "Why is my Safe (Gnosis Safe) transaction stuck because of a nonce out of order?",
        "d": "A Safe executes its transactions strictly in nonce order; a transaction with nonce N waits until every lower nonce has executed, and a lost…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-shamir-shares-distribute",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "How should I distribute Shamir backup shares to family or an executor?",
    "shortQ": "With a Shamir/SLIP-39 backup, distribute shares so no single person or location has enough to reconstruct the secret (e.g., 2-of-3: one share with a lawyer, one with a family member, one in a safe), and ensure your instructions explain the threshold, the group/share IDs and how to combine them. Each holder should know what to do only when the threshold condition applies (e.g., after death/incapacity); avoid giving one person multiple shares, and test combining shares with a small test wallet beforehand.",
    "title": "Shamir Shares Distribution: Threshold, Trust and Instructions | AutoCat",
    "desc": "With a Shamir/SLIP-39 backup, distribute shares so no single person or location has enough to reconstruct the secret (e.g., 2-of-3: one share with a lawyer, one with a family member, one in a safe),…",
    "keywords": "crypto recovery shamir shares distribute, security · multisig & recovery, how should i distribute shamir backup shares to family or an executor",
    "lede": "Shamir sharing tolerates loss/theft of some shares; security depends on shares being independent and the reconstruction procedure being documented.",
    "short": [
      {
        "b": "The short answer.",
        "t": "With a Shamir/SLIP-39 backup, distribute shares so no single person or location has enough to reconstruct the secret (e.g., 2-of-3: one share with a lawyer, one with a family member, one in a safe), and ensure your instructions explain the threshold, the group/share IDs and how to combine them."
      },
      {
        "b": "Most common cause.",
        "t": "Two shares are kept by the same person and that person has the full secret."
      },
      {
        "b": "The fix.",
        "t": "Distribute shares to independent holders/locations."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Shamir sharing tolerates loss/theft of some shares; security depends on shares being independent and the reconstruction procedure being documented."
        ],
        "code": {
          "lines": [
            "// e.g., 2-of-3 shares",
            "share A: family member, share B: attorney, share C: bank safe",
            "// instructions: threshold, group id, combine tool",
            "// test reconstruct with a test seed first"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Two shares are kept by the same person and that person has the full secret.",
          "Holders don't know the group/threshold metadata and can't combine.",
          "The instructions are lost with the seed owner."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Distribute shares to independent holders/locations.",
          "Document the threshold/group IDs and recovery tool.",
          "Rehearse the reconstruction with a small test amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should I distribute Shamir backup shares to family or an executor?",
        "a": "With a Shamir/SLIP-39 backup, distribute shares so no single person or location has enough to reconstruct the secret (e.g., 2-of-3: one share with a lawyer, one with a family member, one in a safe), and ensure your instructions explain the threshold, the group/share IDs and how to combine them. Each holder should know what to do only when the threshold condition applies (e.g., after death/incapacity); avoid giving one person multiple shares, and test combining shares with a small test wallet beforehand."
      },
      {
        "q": "Can one holder reconstruct the secret?",
        "a": "No. As long as the threshold is greater than one and the shares are split properly, a single holder cannot reconstruct the secret."
      },
      {
        "q": "What if one holder disappears?",
        "a": "With a threshold lower than the total (e.g., 2-of-3), the remaining shares can still recover."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-hardware-wallet-reset-after-phishing.html",
        "t": "Should I reset my hardware wallet after a phishing approval?",
        "d": "If you only signed a malicious token approval with the hardware wallet and the seed never left the device, the device is not compromised;…"
      },
      {
        "h": "/qa/crypto-incident-safe-module-guard-malicious.html",
        "t": "What do I do if a Safe module or guard is malicious?",
        "d": "A Safe module can execute transactions without the normal owner signatures, and a guard can inspect or block them. If an unknown module is…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-exchange-frozen-funds-proof",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "My exchange account is frozen — how do I prove the funds are mine?",
    "shortQ": "If an exchange freezes funds (KYC/AML review, suspicious login, legal request), recovery is through the exchange's support/compliance process: you'll be asked for identity verification (KYC documents), and sometimes proof of account control such as a signed message from the deposit address, transaction hashes, or the source of funds. Withdrawals of deposited crypto go to the address you control after account recovery. Keep your KYC info, deposit transaction records and 2FA backups; use official support channels only (never a 'support agent' on Telegram).",
    "title": "Frozen Exchange Funds: KYC, Proof of Ownership and Support | AutoCat",
    "desc": "If an exchange freezes funds (KYC/AML review, suspicious login, legal request), recovery is through the exchange's support/compliance process: you'll be asked for identity verification (KYC…",
    "keywords": "crypto recovery exchange frozen funds, security · multisig & recovery, my exchange account is frozen — how do i prove the funds are mine",
    "lede": "Exchanges are custodial and regulated: frozen funds are held under their compliance rules, and identity/proof-of-control evidence is what unlocks them.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If an exchange freezes funds (KYC/AML review, suspicious login, legal request), recovery is through the exchange's support/compliance process: you'll be asked for identity verification (KYC documents), and sometimes proof of account control such as a signed message from the deposit address, transaction hashes, or the source of funds."
      },
      {
        "b": "Most common cause.",
        "t": "A 'support agent' on Telegram asks for a fee or seed phrase."
      },
      {
        "b": "The fix.",
        "t": "Submit a ticket via the exchange's official site/app with documents."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Exchanges are custodial and regulated: frozen funds are held under their compliance rules, and identity/proof-of-control evidence is what unlocks them."
        ],
        "code": {
          "lines": [
            "// documents typically requested",
            "ID/KYC, proof of address, source of funds",
            "signed message / tx hashes from your wallet",
            "// official support ticket only"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A 'support agent' on Telegram asks for a fee or seed phrase.",
          "The user has no record of deposit tx hashes or KYC docs.",
          "The wrong email/phone on the account blocks recovery."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Submit a ticket via the exchange's official site/app with documents.",
          "Provide tx hashes and a signed message proving wallet ownership.",
          "Keep records and disable/backup 2FA properly."
        ]
      }
    ],
    "faq": [
      {
        "q": "My exchange account is frozen — how do I prove the funds are mine?",
        "a": "If an exchange freezes funds (KYC/AML review, suspicious login, legal request), recovery is through the exchange's support/compliance process: you'll be asked for identity verification (KYC documents), and sometimes proof of account control such as a signed message from the deposit address, transaction hashes, or the source of funds. Withdrawals of deposited crypto go to the address you control after account recovery. Keep your KYC info, deposit transaction records and 2FA backups; use official support channels only (never a 'support agent' on Telegram)."
      },
      {
        "q": "Can an exchange freeze funds indefinitely?",
        "a": "Regulated exchanges must follow legal/AML processes; timelines vary and may require escalation or a complaint to a regulator."
      },
      {
        "q": "Should I give my seed to prove ownership?",
        "a": "No; a signed message from the wallet address proves control without revealing the seed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-multisig-signer-compromised.html",
        "t": "One signer on a multisig is compromised — what should I do?",
        "d": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer,…"
      },
      {
        "h": "/qa/crypto-incident-seed-phrase-leaked-what-to-do.html",
        "t": "My seed phrase is leaked — what should I do right now?",
        "d": "Treat the wallet as already compromised. On a clean device, create a new wallet with a brand-new seed phrase and move every asset to it…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-paper-wallet-sweep-funds",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "How do I safely sweep funds from an old paper wallet?",
    "shortQ": "If you have an old paper wallet (private key printed/QR), first check whether its key was ever generated by a risky method (online generator, brainwallet, weak randomness) or exposed (photos, email, cloud); if so, treat it as compromised and sweep the funds immediately to a new wallet generated with a hardware wallet/trusted RNG. Sweep with a wallet that lets you import the key (offline if possible), set a fee that confirms, and verify the destination address on-device; afterwards don't reuse the old key.",
    "title": "Paper Wallet Sweep: Import Key and Move to a New Seed Wallet | AutoCat",
    "desc": "If you have an old paper wallet (private key printed/QR), first check whether its key was ever generated by a risky method (online generator, brainwallet, weak randomness) or exposed (photos, email,…",
    "keywords": "crypto recovery paper wallet sweep, security · multisig & recovery, how do i safely sweep funds from an old paper wallet",
    "lede": "A private key gives full control of the address; sweeping = sending the balance to a new address whose key you control securely.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If you have an old paper wallet (private key printed/QR), first check whether its key was ever generated by a risky method (online generator, brainwallet, weak randomness) or exposed (photos, email, cloud); if so, treat it as compromised and sweep the funds immediately to a new wallet generated with a hardware wallet/trusted RNG."
      },
      {
        "b": "Most common cause.",
        "t": "A photo of the paper key was uploaded to cloud/email and it was stolen."
      },
      {
        "b": "The fix.",
        "t": "Assume any exposed/weakly-generated paper key is compromised and sweep now."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "A private key gives full control of the address; sweeping = sending the balance to a new address whose key you control securely."
        ],
        "code": {
          "lines": [
            "// steps",
            "1. verify the paper key generation method & exposure",
            "2. generate a new wallet (hardware) with fresh seed",
            "3. import/sweep paper key -> new address",
            "4. verify receipt; discard old key"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A photo of the paper key was uploaded to cloud/email and it was stolen.",
          "The sweep transaction fee is too low and it sits unconfirmed.",
          "The old key is reused for new funds after being exposed."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Assume any exposed/weakly-generated paper key is compromised and sweep now.",
          "Use a fresh hardware-wallet seed for the destination.",
          "Verify the destination address on the hardware screen."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I safely sweep funds from an old paper wallet?",
        "a": "If you have an old paper wallet (private key printed/QR), first check whether its key was ever generated by a risky method (online generator, brainwallet, weak randomness) or exposed (photos, email, cloud); if so, treat it as compromised and sweep the funds immediately to a new wallet generated with a hardware wallet/trusted RNG. Sweep with a wallet that lets you import the key (offline if possible), set a fee that confirms, and verify the destination address on-device; afterwards don't reuse the old key."
      },
      {
        "q": "Why 'sweep' instead of importing and keeping it?",
        "a": "Sweeping moves the funds to a new, safe key; the old key may be compromised."
      },
      {
        "q": "Do paper wallets use compressed or uncompressed keys?",
        "a": "Both exist; make sure the wallet supports the key format, or funds may not appear."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-hardware-wallet-reset-after-phishing.html",
        "t": "Should I reset my hardware wallet after a phishing approval?",
        "d": "If you only signed a malicious token approval with the hardware wallet and the seed never left the device, the device is not compromised;…"
      },
      {
        "h": "/qa/crypto-incident-multisig-signer-compromised.html",
        "t": "One signer on a multisig is compromised — what should I do?",
        "d": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer,…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-seed-checksum-verify-word",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Multisig & Recovery",
    "question": "How do I verify a seed phrase checksum is valid?",
    "shortQ": "A BIP-39 seed phrase includes a checksum: the last word's some bits (4 bits for 12 words, 8 bits for 24 words) are derived from the SHA-256 of the entropy. Wallets check the checksum when importing and reject phrases with an invalid word or wrong order. You can verify offline with a BIP-39 tool (or by importing into an air-gapped wallet): if the checksum fails, a word is misspelled, out of order, or from another word list. Never verify on a website that asks for the seed.",
    "title": "BIP-39 Checksum: Validating a 12 or 24-Word Seed Phrase | AutoCat",
    "desc": "A BIP-39 seed phrase includes a checksum: the last word's some bits (4 bits for 12 words, 8 bits for 24 words) are derived from the SHA-256 of the entropy.",
    "keywords": "crypto recovery seed checksum verify, security · multisig & recovery, how do i verify a seed phrase checksum is valid",
    "lede": "The mnemonic encodes entropy + checksum; the checksum is computed from the entropy and appended as the low bits of the final word.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A BIP-39 seed phrase includes a checksum: the last word's some bits (4 bits for 12 words, 8 bits for 24 words) are derived from the SHA-256 of the entropy."
      },
      {
        "b": "Most common cause.",
        "t": "The phrase is pasted into an online 'checker' and stolen."
      },
      {
        "b": "The fix.",
        "t": "Verify with an offline tool or air-gapped hardware wallet."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The mnemonic encodes entropy + checksum; the checksum is computed from the entropy and appended as the low bits of the final word."
        ],
        "code": {
          "lines": [
            "entropy = first (128 or 256) bits",
            "checksum = first 4/8 bits of sha256(entropy)",
            "mnemonic = entropy||checksum -> 11-bit groups -> words",
            "// verify offline only"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The phrase is pasted into an online 'checker' and stolen.",
          "The word is from another language list (e.g., Spanish BIP-39 list) and fails.",
          "The user has an extra/missing word and expects the wallet to fix it."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify with an offline tool or air-gapped hardware wallet.",
          "Check the word list language matches.",
          "If a wallet rejects it, re-check word order and spelling."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I verify a seed phrase checksum is valid?",
        "a": "A BIP-39 seed phrase includes a checksum: the last word's some bits (4 bits for 12 words, 8 bits for 24 words) are derived from the SHA-256 of the entropy. Wallets check the checksum when importing and reject phrases with an invalid word or wrong order. You can verify offline with a BIP-39 tool (or by importing into an air-gapped wallet): if the checksum fails, a word is misspelled, out of order, or from another word list. Never verify on a website that asks for the seed."
      },
      {
        "q": "Can a valid checksum phrase still be wrong?",
        "a": "Yes; a checksum-valid phrase could still be a different seed if words were swapped in a way that passes the checksum (rare); verify addresses."
      },
      {
        "q": "Does BIP-39 checksum protect against theft?",
        "a": "No. The BIP-39 checksum only detects typing errors in the phrase; it provides no protection against theft or brute force."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-multisig-signer-compromised.html",
        "t": "One signer on a multisig is compromised — what should I do?",
        "d": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer,…"
      },
      {
        "h": "/qa/crypto-gnosis-safe-nonce-out-of-order.html",
        "t": "Why is my Safe (Gnosis Safe) transaction stuck because of a nonce out of order?",
        "d": "A Safe executes its transactions strictly in nonce order; a transaction with nonce N waits until every lower nonce has executed, and a lost…"
      }
    ]
  },
  {
    "slug": "crypto-signing-siwe-eip4361-nonce",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "How does the nonce prevent replay in Sign-In with Ethereum (EIP-4361)?",
    "shortQ": "In SIWE, the backend generates a random nonce and includes it in the message the user signs; the server stores the nonce with an expiry and accepts the signature only once. If an attacker replays a captured SIWE signature, the nonce is already used or expired, so it's rejected. The nonce also prevents precomputing signatures; it should be long (e.g., 8+ bytes random), time-limited and tied to the session/user, and the server should verify domain, URI, address and chainId as well.",
    "title": "SIWE Nonce: Server-Issued Single-Use Challenge for Login | AutoCat",
    "desc": "In SIWE, the backend generates a random nonce and includes it in the message the user signs; the server stores the nonce with an expiry and accepts the signature only once.",
    "keywords": "crypto signing siwe eip4361 nonce, security · signing & keys, how does the nonce prevent replay in sign-in with ethereum (eip-4361)",
    "lede": "EIP-4361 includes a nonce field in the signed message; the verifier treats it as a challenge-response value to prevent replay.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In SIWE, the backend generates a random nonce and includes it in the message the user signs; the server stores the nonce with an expiry and accepts the signature only once."
      },
      {
        "b": "Most common cause.",
        "t": "A static nonce is used and login signatures can be replayed."
      },
      {
        "b": "The fix.",
        "t": "Issue random, single-use, expiring nonces per login attempt."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "EIP-4361 includes a nonce field in the signed message; the verifier treats it as a challenge-response value to prevent replay."
        ],
        "code": {
          "lines": [
            "// server: nonce = randomBytes(16).toString('hex'); store with expiry",
            "// client: sign SIWE message with nonce",
            "// server: verify sig + nonce unused + domain + expiry -> consume nonce"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A static nonce is used and login signatures can be replayed.",
          "The server doesn't consume the nonce after use.",
          "Nonce expiry is too long or missing."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Issue random, single-use, expiring nonces per login attempt.",
          "Verify all fields (domain, uri, chainId, address).",
          "Store used nonces to reject replays."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the nonce prevent replay in Sign-In with Ethereum (EIP-4361)?",
        "a": "In SIWE, the backend generates a random nonce and includes it in the message the user signs; the server stores the nonce with an expiry and accepts the signature only once. If an attacker replays a captured SIWE signature, the nonce is already used or expired, so it's rejected. The nonce also prevents precomputing signatures; it should be long (e.g., 8+ bytes random), time-limited and tied to the session/user, and the server should verify domain, URI, address and chainId as well."
      },
      {
        "q": "Does SIWE require a transaction?",
        "a": "No. SIWE is an off-chain signature login; it proves you control the address to the site without sending a transaction or paying gas."
      },
      {
        "q": "Can a SIWE nonce be reused for a different site?",
        "a": "The domain is part of the signed message, so a signature for site A shouldn't verify on site B."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ecdsa-invalid-signature-recover.html",
        "t": "Why does ECDSA.recover revert with 'invalid signature'?",
        "d": "OpenZeppelin ECDSA.recover reverts with 'invalid signature' when the signature bytes are not a valid secp256k1 signature under its rules:…"
      },
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "Why does my EIP-2612 permit signature fail with 'expired deadline' or 'invalid signature'?",
        "d": "An EIP-2612 permit signs a spender, amount, nonce and a unix timestamp deadline against the token's EIP-712 domain (name, version, chain ID…"
      }
    ]
  },
  {
    "slug": "crypto-signing-eip712-domain-chainid-verify",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "Why does the EIP-712 domain include chainId and verifyingContract?",
    "shortQ": "EIP-712 typed-data signatures include a domain separator built from name, version, chainId, verifyingContract and optional salt. Including chainId prevents a signature from being replayed on another chain, and verifyingContract prevents it from being used against a different contract deployment (e.g., an attacker's lookalike contract). When verifying typed data off-chain (e.g., permit/orders), use the exact domain and types the contract uses; a mismatch makes the signature invalid or, worse, valid for an unintended contract.",
    "title": "EIP-712 Domain Separator: chainId and verifyingContract Binding | AutoCat",
    "desc": "EIP-712 typed-data signatures include a domain separator built from name, version, chainId, verifyingContract and optional salt.",
    "keywords": "crypto signing eip712 domain chainid, security · signing & keys, why does the eip-712 domain include chainid and verifyingcontract",
    "lede": "The domain separator is hashed into the EIP-712 digest; the contract's ecrecover checks the digest computed with its own domain, so the same message signed for another contract/chain won't verify.",
    "short": [
      {
        "b": "The short answer.",
        "t": "EIP-712 typed-data signatures include a domain separator built from name, version, chainId, verifyingContract and optional salt."
      },
      {
        "b": "Most common cause.",
        "t": "The domain omits chainId and signatures can be replayed on forks/other chains."
      },
      {
        "b": "The fix.",
        "t": "Pass the exact domain the contract uses (including chainId)."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The domain separator is hashed into the EIP-712 digest; the contract's ecrecover checks the digest computed with its own domain, so the same message signed for another contract/chain won't verify."
        ],
        "code": {
          "lines": [
            "domain = { name, version, chainId, verifyingContract, salt? }",
            "digest = keccak256('0x1901' || domainSeparator || structHash)",
            "// ethers.verifyTypedData(domain, types, value, signature)",
            "// check chainId & contract address in domain"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The domain omits chainId and signatures can be replayed on forks/other chains.",
          "The verifyingContract is a different deployment than the one verifying.",
          "The types/field order differ from the contract's struct and hashing is wrong."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass the exact domain the contract uses (including chainId).",
          "Verify signatures with ethers/viem verifyTypedData.",
          "On the signing side, read the domain in the wallet prompt."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the EIP-712 domain include chainId and verifyingContract?",
        "a": "EIP-712 typed-data signatures include a domain separator built from name, version, chainId, verifyingContract and optional salt. Including chainId prevents a signature from being replayed on another chain, and verifyingContract prevents it from being used against a different contract deployment (e.g., an attacker's lookalike contract). When verifying typed data off-chain (e.g., permit/orders), use the exact domain and types the contract uses; a mismatch makes the signature invalid or, worse, valid for an unintended contract."
      },
      {
        "q": "Can a permit for one token be used on another token?",
        "a": "No if the domain includes the token's verifyingContract; that's the point."
      },
      {
        "q": "What if chainId changes after a fork?",
        "a": "Signatures are chain-specific; each chain has its own chainId and domain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "Why does my EIP-2612 permit signature fail with 'expired deadline' or 'invalid signature'?",
        "d": "An EIP-2612 permit signs a spender, amount, nonce and a unix timestamp deadline against the token's EIP-712 domain (name, version, chain ID…"
      },
      {
        "h": "/qa/crypto-stable-usdc-eip-2612-permit-support.html",
        "t": "Does USDC support permit() (EIP-2612), and how does it differ from EIP-3009?",
        "d": "Yes. USDC's contract implements EIP-2612 permit(owner, spender, value, deadline, v, r, s), which lets the owner sign an approval so a…"
      }
    ]
  },
  {
    "slug": "crypto-signing-personal-sign-prefix-hash",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "What does personal_sign actually sign?",
    "shortQ": "personal_sign signs a message with a prefix: the hash is keccak256(\"\\x19Ethereum Signed Message:\\n\" + length(message) + message). The prefix prevents a signed message from being a valid transaction hash (which is signed without the prefix), so a login signature can't be replayed as a transaction. When verifying, use the same prefix (wallets and libraries handle it), and be aware that a dApp asking for personal_sign of a 32-byte value should not be confused with signing a raw transaction hash.",
    "title": "personal_sign: Ethereum Signed Message Prefix and Hash | AutoCat",
    "desc": "personal_sign signs a message with a prefix: the hash is keccak256(\"\\x19Ethereum Signed Message:\\n\" + length(message) + message).",
    "keywords": "crypto signing personal sign prefix, security · signing & keys, what does personal_sign actually sign",
    "lede": "The prefix domain-separates message signatures from transaction signatures; wallets display the text message to the user before signing.",
    "short": [
      {
        "b": "The short answer.",
        "t": "personal_sign signs a message with a prefix: the hash is keccak256(\"\\x19Ethereum Signed Message:\\n\" + length(message) + message)."
      },
      {
        "b": "Most common cause.",
        "t": "The verify code hashes the raw message without the prefix and recovery fails."
      },
      {
        "b": "The fix.",
        "t": "Use ethers.verifyMessage/viem verifyMessage which apply the prefix."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The prefix domain-separates message signatures from transaction signatures; wallets display the text message to the user before signing."
        ],
        "code": {
          "lines": [
            "hash = keccak256('\\x19Ethereum Signed Message:\\n' + len(msg) + msg)",
            "sig = sign(hash, privkey)",
            "// verify: recoverAddress(hash, sig) == signer",
            "// ethers.verifyMessage(message, sig)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The verify code hashes the raw message without the prefix and recovery fails.",
          "A malicious dApp asks for personal_sign with opaque hex and the user approves without reading.",
          "personal_sign is confused with eth_sign (which signs raw hashes and should be disabled)."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use ethers.verifyMessage/viem verifyMessage which apply the prefix.",
          "Read the message text in the wallet prompt.",
          "Disable eth_sign / raw hash signing in wallets."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does personal_sign actually sign?",
        "a": "personal_sign signs a message with a prefix: the hash is keccak256(\"\\x19Ethereum Signed Message:\\n\" + length(message) + message). The prefix prevents a signed message from being a valid transaction hash (which is signed without the prefix), so a login signature can't be replayed as a transaction. When verifying, use the same prefix (wallets and libraries handle it), and be aware that a dApp asking for personal_sign of a 32-byte value should not be confused with signing a raw transaction hash."
      },
      {
        "q": "Is personal_sign safe to use for logins?",
        "a": "Yes, it's off-chain and can't move funds; but review the message (SIWE) and don't sign unknown permits."
      },
      {
        "q": "What is eth_sign?",
        "a": "A legacy method to sign an arbitrary 32-byte hash without the prefix; risky and often disabled."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "Why does my EIP-2612 permit signature fail with 'expired deadline' or 'invalid signature'?",
        "d": "An EIP-2612 permit signs a spender, amount, nonce and a unix timestamp deadline against the token's EIP-712 domain (name, version, chain ID…"
      }
    ]
  },
  {
    "slug": "crypto-signing-eip712-blind-signing-fields",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "Why does my hardware wallet show 'blind signing' for EIP-712 typed data?",
    "shortQ": "Hardware wallets can only display fields they can parse: simple typed data (permits, orders) may show structured fields, while complex or unknown types may show a hash ('blind signing'). Blind signing means you approve a digest without seeing the details; only enable it for a specific transaction from a trusted app and disable it afterwards. Before enabling, verify the EIP-712 domain, types and values in the app (Rabby/MetaMask/Tenderly simulation) and check the contract address you are authorizing.",
    "title": "EIP-712 Blind Signing on Hardware Wallets: Read the Domain | AutoCat",
    "desc": "Hardware wallets can only display fields they can parse: simple typed data (permits, orders) may show structured fields, while complex or unknown types may show a hash ('blind signing').",
    "keywords": "crypto signing eip712 blind signing, security · signing & keys, why does my hardware wallet show 'blind signing' for eip-712 typed data",
    "lede": "The device decodes typed data when it knows the schema; unknown schemas require hashing, and the user's only check is the app's display.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hardware wallets can only display fields they can parse: simple typed data (permits, orders) may show structured fields, while complex or unknown types may show a hash ('blind signing')."
      },
      {
        "b": "Most common cause.",
        "t": "Blind signing is left enabled permanently."
      },
      {
        "b": "The fix.",
        "t": "Review the typed data in the app (domain, types, values) before signing."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The device decodes typed data when it knows the schema; unknown schemas require hashing, and the user's only check is the app's display."
        ],
        "code": {
          "lines": [
            "// device display",
            "known types -> field list (spender, value, deadline)",
            "unknown types -> hash only (blind signing)",
            "// check domain + fields in app; enable blind signing briefly"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Blind signing is left enabled permanently.",
          "A malicious dApp sends an unknown typed-data schema and the user blind signs an approval.",
          "The app's displayed fields don't match the typed data (spoofed UI)."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Review the typed data in the app (domain, types, values) before signing.",
          "Use hardware wallets/apps with clear-signing support (EIP-712).",
          "Turn off blind signing when not needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my hardware wallet show 'blind signing' for EIP-712 typed data?",
        "a": "Hardware wallets can only display fields they can parse: simple typed data (permits, orders) may show structured fields, while complex or unknown types may show a hash ('blind signing'). Blind signing means you approve a digest without seeing the details; only enable it for a specific transaction from a trusted app and disable it afterwards. Before enabling, verify the EIP-712 domain, types and values in the app (Rabby/MetaMask/Tenderly simulation) and check the contract address you are authorizing."
      },
      {
        "q": "Can blind signing be avoided?",
        "a": "Yes for common types (permits, Seaport, 7702) supported by clear-signing firmware/apps; complex DeFi calls may still need it."
      },
      {
        "q": "Does Rabby simulate EIP-712?",
        "a": "Rabby shows the decoded typed data and effects of permits/orders; use it to review."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device,…"
      },
      {
        "h": "/qa/crypto-sec-password-manager-seed-storage.html",
        "t": "Is it safe to keep my crypto seed phrase in a password manager?",
        "d": "A password manager is built for passwords, not for the master key to a wallet: storing a seed phrase there makes the vault a single point…"
      }
    ]
  },
  {
    "slug": "crypto-signing-permit2-witness-transfer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "What is Permit2's witness transfer signature (PermitWitnessTransferFrom)?",
    "shortQ": "PermitWitnessTransferFrom extends Permit2's SignatureTransfer with a witness: extra data (for example an order's auction details, recipient, or nonce) is hashed into the signed struct via a custom witness type string, so the spender can only use the permit together with that exact witness. It's used by intent/order protocols (e.g., UniswapX) where the signature authorizes a specific trade. For the signer, the risk is like any permit: check the spender, token, amount, witness contents and deadline.",
    "title": "Permit2 Witness: Binding Extra Order Data Into the Signature | AutoCat",
    "desc": "PermitWitnessTransferFrom extends Permit2's SignatureTransfer with a witness: extra data (for example an order's auction details, recipient, or nonce) is hashed into the signed struct via a custom…",
    "keywords": "crypto signing permit2 witness transfer, security · signing & keys, what is permit2's witness transfer signature (permitwitnesstransferfrom)",
    "lede": "The witness is appended to the Permit2 struct and included in the EIP-712 hash, binding the signature to both the transfer and the order details.",
    "short": [
      {
        "b": "The short answer.",
        "t": "PermitWitnessTransferFrom extends Permit2's SignatureTransfer with a witness: extra data (for example an order's auction details, recipient, or nonce) is hashed into the signed struct via a custom witness type string, so the spender can only use the permit together with that exact witness."
      },
      {
        "b": "Most common cause.",
        "t": "The witness contents are not checked and the signature authorizes an unintended trade."
      },
      {
        "b": "The fix.",
        "t": "Decode the typed data including witness fields before signing."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The witness is appended to the Permit2 struct and included in the EIP-712 hash, binding the signature to both the transfer and the order details."
        ],
        "code": {
          "lines": [
            "PermitWitnessTransferFrom(permitted, spender, nonce, deadline, witness, witnessTypeString)",
            "// witness: e.g., order info (outputs, recipient, decay)",
            "// hashed in EIP-712 type hash"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The witness contents are not checked and the signature authorizes an unintended trade.",
          "The witness type string/order mismatch and the signature is invalid.",
          "The deadline is long and the order stays live."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Decode the typed data including witness fields before signing.",
          "Check the spender contract is the expected protocol.",
          "Use short deadlines and exact amounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Permit2's witness transfer signature (PermitWitnessTransferFrom)?",
        "a": "PermitWitnessTransferFrom extends Permit2's SignatureTransfer with a witness: extra data (for example an order's auction details, recipient, or nonce) is hashed into the signed struct via a custom witness type string, so the spender can only use the permit together with that exact witness. It's used by intent/order protocols (e.g., UniswapX) where the signature authorizes a specific trade. For the signer, the risk is like any permit: check the spender, token, amount, witness contents and deadline."
      },
      {
        "q": "Is a witness permit the same as a limit order?",
        "a": "It can power off-chain orders/intents; the signature authorizes a trade within the specified parameters."
      },
      {
        "q": "Can the spender change the witness?",
        "a": "No; the witness is part of the signed hash, so changing it invalidates the signature."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
        "d": "Nonce too low means the slot is used; underpriced means a pending tx holds it"
      },
      {
        "h": "/qa/crypto-sec-password-manager-seed-storage.html",
        "t": "Is it safe to keep my crypto seed phrase in a password manager?",
        "d": "A password manager is built for passwords, not for the master key to a wallet: storing a seed phrase there makes the vault a single point…"
      }
    ]
  },
  {
    "slug": "crypto-signing-eip7702-authorization-tuple",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "What does signing an EIP-7702 authorization actually let someone do?",
    "shortQ": "An EIP-7702 authorization is a tuple (chain_id, address = delegate contract, nonce) signed by your EOA; when included in a type 4 transaction, it sets your account's code to point to that delegate contract, after which calls to your address execute the delegate's code. Signing an authorization for a malicious delegate gives that contract control of everything your EOA can do (transfers, approvals). Legitimate wallets use audited delegates for smart account features; only sign authorizations from your wallet's own upgrade flow, and verify the delegate address and chain id (0 means all chains).",
    "title": "EIP-7702 Authorization: Delegate Code to Your EOA | AutoCat",
    "desc": "An EIP-7702 authorization is a tuple (chain_id, address = delegate contract, nonce) signed by your EOA; when included in a type 4 transaction, it sets your account's code to point to that delegate…",
    "keywords": "crypto signing eip7702 authorization tuple, security · signing & keys, what does signing an eip-7702 authorization actually let someone do",
    "lede": "The authorization is a signed permission to change the account's code pointer; the tx sender pays gas and submits a list of authorizations.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An EIP-7702 authorization is a tuple (chain_id, address = delegate contract, nonce) signed by your EOA; when included in a type 4 transaction, it sets your account's code to point to that delegate contract, after which calls to your address execute the delegate's code."
      },
      {
        "b": "Most common cause.",
        "t": "A dApp asks for an 'upgrade' signature and installs a drainer delegate."
      },
      {
        "b": "The fix.",
        "t": "Only sign 7702 authorizations through your wallet's official smart account flow."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The authorization is a signed permission to change the account's code pointer; the tx sender pays gas and submits a list of authorizations."
        ],
        "code": {
          "lines": [
            "authorization = { chainId, address (delegate), nonce, yParity, r, s }",
            "// signed by the EOA (authority)",
            "// chainId 0 = valid on all chains",
            "// after: account code = 0xef0100 || delegate"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A dApp asks for an 'upgrade' signature and installs a drainer delegate.",
          "chainId 0 authorization is signed and valid on all chains.",
          "The delegate contract is not audited/verified."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Only sign 7702 authorizations through your wallet's official smart account flow.",
          "Check the delegate address and chainId.",
          "Revoke by authorizing a zero delegate if needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does signing an EIP-7702 authorization actually let someone do?",
        "a": "An EIP-7702 authorization is a tuple (chain_id, address = delegate contract, nonce) signed by your EOA; when included in a type 4 transaction, it sets your account's code to point to that delegate contract, after which calls to your address execute the delegate's code. Signing an authorization for a malicious delegate gives that contract control of everything your EOA can do (transfers, approvals). Legitimate wallets use audited delegates for smart account features; only sign authorizations from your wallet's own upgrade flow, and verify the delegate address and chain id (0 means all chains)."
      },
      {
        "q": "Does a 7702 authorization move funds by itself?",
        "a": "No; it changes your account's code. A malicious delegate can then move funds when your account executes calls or receives them."
      },
      {
        "q": "Can I revoke the delegation?",
        "a": "Yes, sign a new authorization with the zero address as delegate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
        "d": "Nonce too low means the slot is used; underpriced means a pending tx holds it"
      },
      {
        "h": "/qa/crypto-sec-password-manager-seed-storage.html",
        "t": "Is it safe to keep my crypto seed phrase in a password manager?",
        "d": "A password manager is built for passwords, not for the master key to a wallet: storing a seed phrase there makes the vault a single point…"
      }
    ]
  },
  {
    "slug": "crypto-signing-session-key-account-permissions",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "What is a session key in a smart account wallet?",
    "shortQ": "A session key is a temporary key given limited permissions on a smart account: it can call only allowed contracts/functions, spend up to a limit, and expires at a set time. It lets apps (games, trading bots) act on your behalf without the main key or repeated approvals, while capping what a leaked session key can do. The permissions are enforced by the account contract; revoke sessions when done, and treat a session key with broad permissions (any contract, high spend, no expiry) like a full key.",
    "title": "Session Keys: Scoped Permissions for Smart Accounts | AutoCat",
    "desc": "A session key is a temporary key given limited permissions on a smart account: it can call only allowed contracts/functions, spend up to a limit, and expires at a set time.",
    "keywords": "crypto signing session key account, security · signing & keys, what is a session key in a smart account wallet",
    "lede": "Smart accounts (ERC-4337/7702) validate session keys against a policy module; the account checks the allowed calls/spend/expiry on each operation signed by the session key.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A session key is a temporary key given limited permissions on a smart account: it can call only allowed contracts/functions, spend up to a limit, and expires at a set time."
      },
      {
        "b": "Most common cause.",
        "t": "A session key is granted unlimited permissions and never revoked."
      },
      {
        "b": "The fix.",
        "t": "Scope sessions to specific contracts, spend limits and short expiry."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Smart accounts (ERC-4337/7702) validate session keys against a policy module; the account checks the allowed calls/spend/expiry on each operation signed by the session key."
        ],
        "code": {
          "lines": [
            "// session policy",
            "allowedTargets: [contractA]",
            "allowedSelectors, spendLimit, validUntil",
            "// session key signs userOps; account enforces policy"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A session key is granted unlimited permissions and never revoked.",
          "The session key is stored in plaintext in a web app.",
          "The policy module has a bug that lets calls bypass limits."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Scope sessions to specific contracts, spend limits and short expiry.",
          "Revoke sessions in the wallet when finished.",
          "Review the policy module/audit for the wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a session key in a smart account wallet?",
        "a": "A session key is a temporary key given limited permissions on a smart account: it can call only allowed contracts/functions, spend up to a limit, and expires at a set time. It lets apps (games, trading bots) act on your behalf without the main key or repeated approvals, while capping what a leaked session key can do. The permissions are enforced by the account contract; revoke sessions when done, and treat a session key with broad permissions (any contract, high spend, no expiry) like a full key."
      },
      {
        "q": "Can a session key drain my account?",
        "a": "Only within its policy limits (targets, spend, expiry); if scoped properly the damage is bounded."
      },
      {
        "q": "Are session keys ERC-4337 specific?",
        "a": "They can be implemented on 4337 or 7702 smart accounts via permission modules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "I took a screenshot of my seed phrase — is it still safe after I delete it?",
        "d": "No: a screenshot of a seed phrase is copied into the photo library, synced to iCloud or Google Photos, and a deleted photo stays in the…"
      },
      {
        "h": "/qa/crypto-sec-password-manager-seed-storage.html",
        "t": "Is it safe to keep my crypto seed phrase in a password manager?",
        "d": "A password manager is built for passwords, not for the master key to a wallet: storing a seed phrase there makes the vault a single point…"
      }
    ]
  },
  {
    "slug": "crypto-signing-batch-signature-requests-wallet",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "Why does a site send several signature requests in a row?",
    "shortQ": "A legitimate flow may ask for multiple signatures (e.g., login message, then a permit, then a swap transaction), but scammers chain requests to slip a harmful one in after you've relaxed: the first is a harmless login, the next an approval or permit that drains. Each signature request is independent — read the details of every prompt (typed data fields, spender, amount) and reject anything that doesn't match what you're doing. Closing the tab is fine; a partial flow doesn't need to be completed.",
    "title": "Batch Signature Requests: Review Each One Separately | AutoCat",
    "desc": "A legitimate flow may ask for multiple signatures (e.g., login message, then a permit, then a swap transaction), but scammers chain requests to slip a harmful one in after you've relaxed: the first…",
    "keywords": "crypto signing batch signature requests, security · signing & keys, why does a site send several signature requests in a row",
    "lede": "Wallets queue or sequence requests from a dApp; each signature/tx is a separate cryptographic authorization and should be judged on its own.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A legitimate flow may ask for multiple signatures (e.g., login message, then a permit, then a swap transaction), but scammers chain requests to slip a harmful one in after you've relaxed: the first is a harmless login, the next an approval or permit that drains."
      },
      {
        "b": "Most common cause.",
        "t": "The user approves all prompts after a login to 'finish' the process."
      },
      {
        "b": "The fix.",
        "t": "Read every prompt's fields; approve only what matches your intent."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Wallets queue or sequence requests from a dApp; each signature/tx is a separate cryptographic authorization and should be judged on its own."
        ],
        "code": {
          "lines": [
            "// possible sequence",
            "1. personal_sign (login) - harmless",
            "2. eth_signTypedData permit - check spender/amount",
            "3. sendTransaction - check to/value/data",
            "// reject any you don't understand"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user approves all prompts after a login to 'finish' the process.",
          "The second prompt is a permit and the user thinks it is another login.",
          "The wallet batch-approves without showing details (rare; usually each shown)."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read every prompt's fields; approve only what matches your intent.",
          "Close the tab rather than finishing a suspicious flow.",
          "Use a hardware wallet to see what is being signed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a site send several signature requests in a row?",
        "a": "A legitimate flow may ask for multiple signatures (e.g., login message, then a permit, then a swap transaction), but scammers chain requests to slip a harmful one in after you've relaxed: the first is a harmless login, the next an approval or permit that drains. Each signature request is independent — read the details of every prompt (typed data fields, spender, amount) and reject anything that doesn't match what you're doing. Closing the tab is fine; a partial flow doesn't need to be completed."
      },
      {
        "q": "Can a single signature include multiple actions?",
        "a": "Yes, via typed data (e.g., batch permits) or contracts; check the explicit contents."
      },
      {
        "q": "Does rejecting a signature break anything?",
        "a": "No. Rejecting a signature request breaks nothing; you can start the flow again later or use a different app or wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "Why does my EIP-2612 permit signature fail with 'expired deadline' or 'invalid signature'?",
        "d": "An EIP-2612 permit signs a spender, amount, nonce and a unix timestamp deadline against the token's EIP-712 domain (name, version, chain ID…"
      },
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
        "d": "Nonce too low means the slot is used; underpriced means a pending tx holds it"
      }
    ]
  },
  {
    "slug": "crypto-signing-seaport-offer-counter",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "How does the Seaport counter invalidate NFT orders?",
    "shortQ": "Seaport (OpenSea's marketplace protocol) signs orders off-chain; the maker's 'counter' is part of the signed order hash. Incrementing your counter on-chain (incrementCounter) invalidates all previously signed orders with the old counter, letting you cancel many listings at once. If you've signed orders you no longer trust (e.g., from a phishing site or a hacked session), increment the counter is the quick fix; also revoke setApprovalForAll approvals if needed. Orders also expire via their endTime.",
    "title": "Seaport Counter: Cancel All Off-Chain NFT Orders at Once | AutoCat",
    "desc": "Seaport (OpenSea's marketplace protocol) signs orders off-chain; the maker's 'counter' is part of the signed order hash.",
    "keywords": "crypto signing seaport offer counter, security · signing & keys, how does the seaport counter invalidate nft orders",
    "lede": "Seaport stores a per-user counter; orders include it in their hash, so after it increments old signatures no longer match the on-chain state.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Seaport (OpenSea's marketplace protocol) signs orders off-chain; the maker's 'counter' is part of the signed order hash."
      },
      {
        "b": "Most common cause.",
        "t": "Off-chain orders (signature listings) are assumed not to be dangerous; they can be filled later."
      },
      {
        "b": "The fix.",
        "t": "Increment the Seaport counter if you signed unexpected orders."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Seaport stores a per-user counter; orders include it in their hash, so after it increments old signatures no longer match the on-chain state."
        ],
        "code": {
          "lines": [
            "// Seaport",
            "incrementCounter()  // invalidates all prior orders",
            "// orders signed with counter N become invalid",
            "// revoke setApprovalForAll for extra safety"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Off-chain orders (signature listings) are assumed not to be dangerous; they can be filled later.",
          "The user doesn't know about the counter and waits for old orders to expire.",
          "Approvals remain and the attacker fills other orders."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Increment the Seaport counter if you signed unexpected orders.",
          "Revoke token approvals (setApprovalForAll) too.",
          "Review signature requests before signing listings."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Seaport counter invalidate NFT orders?",
        "a": "Seaport (OpenSea's marketplace protocol) signs orders off-chain; the maker's 'counter' is part of the signed order hash. Incrementing your counter on-chain (incrementCounter) invalidates all previously signed orders with the old counter, letting you cancel many listings at once. If you've signed orders you no longer trust (e.g., from a phishing site or a hacked session), increment the counter is the quick fix; also revoke setApprovalForAll approvals if needed. Orders also expire via their endTime."
      },
      {
        "q": "Does incrementCounter cost gas?",
        "a": "Yes, it is an on-chain transaction, cheap on Arbitrum/Base but costs on Ethereum."
      },
      {
        "q": "Does cancelling a single order require a transaction?",
        "a": "Cancelling a specific order can be an on-chain call, but incrementing the counter cancels all at once."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device,…"
      },
      {
        "h": "/qa/crypto-sec-password-manager-seed-storage.html",
        "t": "Is it safe to keep my crypto seed phrase in a password manager?",
        "d": "A password manager is built for passwords, not for the master key to a wallet: storing a seed phrase there makes the vault a single point…"
      }
    ]
  },
  {
    "slug": "crypto-signing-counterfactual-eip6492-verification",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "How can a dApp verify a signature from a smart wallet that isn't deployed yet?",
    "shortQ": "Smart accounts can have an address before deployment (counterfactual) and sign messages before their contract exists, so ERC-1271 verification can't call the contract. EIP-6492 wraps the signature together with the factory/deployment data and a magic suffix; a verifier that sees the suffix deploys (or simulates deployment of) the account and then calls ERC-1271 isValidSignature. Libraries (viem, ethers plugins, permissionless) support EIP-6492; without it, those signatures verify as invalid.",
    "title": "EIP-6492: Verifying Counterfactual Smart Account Signatures | AutoCat",
    "desc": "Smart accounts can have an address before deployment (counterfactual) and sign messages before their contract exists, so ERC-1271 verification can't call the contract.",
    "keywords": "crypto signing counterfactual eip6492 verification, security · signing & keys, how can a dapp verify a signature from a smart wallet that isn't deployed yet",
    "lede": "EIP-6492 signature = abi.encode(factory, factoryCalldata, innerSig) || magicValue; verifiers detect the suffix and deploy the account before checking.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Smart accounts can have an address before deployment (counterfactual) and sign messages before their contract exists, so ERC-1271 verification can't call the contract."
      },
      {
        "b": "Most common cause.",
        "t": "The dApp only supports EOA ecrecover and rejects smart-wallet signatures."
      },
      {
        "b": "The fix.",
        "t": "Use a library supporting ERC-1271 + EIP-6492 for wallet sign-in."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "EIP-6492 signature = abi.encode(factory, factoryCalldata, innerSig) || magicValue; verifiers detect the suffix and deploy the account before checking."
        ],
        "code": {
          "lines": [
            "// sig6492 = abi.encode(factory, factoryCalldata, sig) || 0x6492...",
            "// verifier: if ends with magic -> deploy account -> isValidSignature(hash, sig)",
            "// libraries: viem verifyMessage / universal verification"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The dApp only supports EOA ecrecover and rejects smart-wallet signatures.",
          "The verifier calls the undeployed address and gets empty return data.",
          "The magic suffix is stripped and verification fails."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a library supporting ERC-1271 + EIP-6492 for wallet sign-in.",
          "Check account deployment or simulate deployment.",
          "Confirm the account factory is canonical."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can a dApp verify a signature from a smart wallet that isn't deployed yet?",
        "a": "Smart accounts can have an address before deployment (counterfactual) and sign messages before their contract exists, so ERC-1271 verification can't call the contract. EIP-6492 wraps the signature together with the factory/deployment data and a magic suffix; a verifier that sees the suffix deploys (or simulates deployment of) the account and then calls ERC-1271 isValidSignature. Libraries (viem, ethers plugins, permissionless) support EIP-6492; without it, those signatures verify as invalid."
      },
      {
        "q": "What is ERC-1271?",
        "a": "The contract signature validation standard (isValidSignature returns 0x1626ba7e)."
      },
      {
        "q": "Is EIP-6492 final?",
        "a": "It is a widely implemented draft used by smart wallet providers; check the library version."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-password-manager-seed-storage.html",
        "t": "Is it safe to keep my crypto seed phrase in a password manager?",
        "d": "A password manager is built for passwords, not for the master key to a wallet: storing a seed phrase there makes the vault a single point…"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "I took a screenshot of my seed phrase — is it still safe after I delete it?",
        "d": "No: a screenshot of a seed phrase is copied into the photo library, synced to iCloud or Google Photos, and a deleted photo stays in the…"
      }
    ]
  },
  {
    "slug": "crypto-signing-verify-message-ethers-viem",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "How do I verify a signed message in code (ethers / viem)?",
    "shortQ": "For plain messages use ethers.verifyMessage(message, signature) or viem's verifyMessage({ address, message, signature }) which apply the personal_sign prefix; for EIP-712 use ethers.verifyTypedData(domain, types, value, signature) or viem verifyTypedData. These functions recover the signer address and compare it to the expected one (or throw). Always compare the recovered address case-insensitively to the expected signer (checksummed), verify the nonce/domain and never trust a signature without checking its message contents.",
    "title": "Verify Signature: ethers.verifyMessage vs verifyTypedData | AutoCat",
    "desc": "For plain messages use ethers.verifyMessage(message, signature) or viem's verifyMessage({ address, message, signature }) which apply the personal_sign prefix; for EIP-712 use…",
    "keywords": "crypto signing verify message ethers, security · signing & keys, how do i verify a signed message in code (ethers / viem)",
    "lede": "ECDSA recovery derives the public key/address from the hash and signature; verification checks the recovered address equals the expected signer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For plain messages use ethers.verifyMessage(message, signature) or viem's verifyMessage({ address, message, signature }) which apply the personal_sign prefix; for EIP-712 use ethers.verifyTypedData(domain, types, value, signature) or viem verifyTypedData."
      },
      {
        "b": "Most common cause.",
        "t": "The raw message hash is used without the personal_sign prefix and recovery fails."
      },
      {
        "b": "The fix.",
        "t": "Use the library helpers for prefix/typed data."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "ECDSA recovery derives the public key/address from the hash and signature; verification checks the recovered address equals the expected signer."
        ],
        "code": {
          "lines": [
            "// ethers v6",
            "const signer = ethers.verifyMessage(message, signature);",
            "if (signer.toLowerCase() !== expected.toLowerCase()) throw ...",
            "// typed data",
            "ethers.verifyTypedData(domain, types, value, signature)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The raw message hash is used without the personal_sign prefix and recovery fails.",
          "The recovered address is compared with checksummed casing via === and mismatches.",
          "The signature is verified but the message/nonce isn't checked for replay."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the library helpers for prefix/typed data.",
          "Compare addresses lowercased.",
          "Check nonce/expiry/domain as part of verification."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I verify a signed message in code (ethers / viem)?",
        "a": "For plain messages use ethers.verifyMessage(message, signature) or viem's verifyMessage({ address, message, signature }) which apply the personal_sign prefix; for EIP-712 use ethers.verifyTypedData(domain, types, value, signature) or viem verifyTypedData. These functions recover the signer address and compare it to the expected one (or throw). Always compare the recovered address case-insensitively to the expected signer (checksummed), verify the nonce/domain and never trust a signature without checking its message contents."
      },
      {
        "q": "What if verifyMessage throws?",
        "a": "The signature is malformed or the signer is a contract account (ERC-1271) — handle those separately."
      },
      {
        "q": "Can a signature be verified without the original message?",
        "a": "No. You need the original message or typed data to recompute the hash; the signature alone cannot tell you what was signed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-ecdsa-invalid-signature-recover.html",
        "t": "Why does ECDSA.recover revert with 'invalid signature'?",
        "d": "OpenZeppelin ECDSA.recover reverts with 'invalid signature' when the signature bytes are not a valid secp256k1 signature under its rules:…"
      },
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "Why does my EIP-2612 permit signature fail with 'expired deadline' or 'invalid signature'?",
        "d": "An EIP-2612 permit signs a spender, amount, nonce and a unix timestamp deadline against the token's EIP-712 domain (name, version, chain ID…"
      }
    ]
  },
  {
    "slug": "crypto-signing-recover-address-from-signature",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "How do I recover a wallet address from a signature?",
    "shortQ": "Given the message (or its hash) and the signature (r, s, v), ecrecover (Solidity) or the library's recoverAddress/signatureToAddress computes the signer's address. For a personal_sign message you must hash with the EIP-191 prefix first; for typed data, hash with the EIP-712 digest. If the signature is over a transaction hash, you recover the sender. Recovery only works for ECDSA/EOA signatures; contract wallets need ERC-1271.",
    "title": "Address Recovery: ecrecover and Public Key From Signature | AutoCat",
    "desc": "Given the message (or its hash) and the signature (r, s, v), ecrecover (Solidity) or the library's recoverAddress/signatureToAddress computes the signer's address.",
    "keywords": "crypto signing recover address from, security · signing & keys, how do i recover a wallet address from a signature",
    "lede": "ECDSA signatures contain a point R and scalar s; recovery uses v to pick the public key candidate that verifies, then derives the address as the last 20 bytes of keccak256(pubkey).",
    "short": [
      {
        "b": "The short answer.",
        "t": "Given the message (or its hash) and the signature (r, s, v), ecrecover (Solidity) or the library's recoverAddress/signatureToAddress computes the signer's address."
      },
      {
        "b": "Most common cause.",
        "t": "The raw message is passed instead of the prefixed hash and a wrong address is recovered."
      },
      {
        "b": "The fix.",
        "t": "Hash personal messages with the EIP-191 prefix before recovery."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "ECDSA signatures contain a point R and scalar s; recovery uses v to pick the public key candidate that verifies, then derives the address as the last 20 bytes of keccak256(pubkey)."
        ],
        "code": {
          "lines": [
            "// Solidity",
            "address signer = ecrecover(hash, v, r, s);",
            "// ethers",
            "ethers.recoverAddress(ethers.hashMessage(msg), sig)",
            "// viem: recoverMessageAddress({ message, signature })"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The raw message is passed instead of the prefixed hash and a wrong address is recovered.",
          "The v value is 0/1 instead of 27/28 for ecrecover and recovery fails.",
          "The signature is from a smart contract wallet and ecrecover returns garbage."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Hash personal messages with the EIP-191 prefix before recovery.",
          "Normalize v (27/28) for ecrecover.",
          "For contract wallets, use ERC-1271 verification."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I recover a wallet address from a signature?",
        "a": "Given the message (or its hash) and the signature (r, s, v), ecrecover (Solidity) or the library's recoverAddress/signatureToAddress computes the signer's address. For a personal_sign message you must hash with the EIP-191 prefix first; for typed data, hash with the EIP-712 digest. If the signature is over a transaction hash, you recover the sender. Recovery only works for ECDSA/EOA signatures; contract wallets need ERC-1271."
      },
      {
        "q": "Can the same signature recover two addresses?",
        "a": "With a valid v there's one candidate that verifies; invalid v gives a wrong/non-signer address."
      },
      {
        "q": "Is the recovered address proof of ownership?",
        "a": "Yes for ECDSA: only the private key holder can produce a signature that recovers to that address (for the exact hash)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
        "d": "Nonce too low means the slot is used; underpriced means a pending tx holds it"
      },
      {
        "h": "/qa/crypto-stable-usdc-eip-2612-permit-support.html",
        "t": "Does USDC support permit() (EIP-2612), and how does it differ from EIP-3009?",
        "d": "Yes. USDC's contract implements EIP-2612 permit(owner, spender, value, deadline, v, r, s), which lets the owner sign an approval so a…"
      }
    ]
  },
  {
    "slug": "crypto-signing-compromised-key-sweep-priority",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "My private key is compromised — how do I sweep funds before the attacker?",
    "shortQ": "If a private key is exposed, treat the wallet as compromised: immediately create a fresh wallet offline (hardware wallet/new seed), then send all assets (native + tokens + NFTs) out to it, starting with the highest value, using a fee high enough to confirm fast; bots watching the address may compete. Revoke approvals (the attacker may use them), check for sweeps of tokens paid as gas, and never reuse the compromised address. If the key was for a seed phrase, all derived accounts are compromised — move them all.",
    "title": "Compromised Key Sweep: Move Funds to a Fresh Wallet Now | AutoCat",
    "desc": "If a private key is exposed, treat the wallet as compromised: immediately create a fresh wallet offline (hardware wallet/new seed), then send all assets (native + tokens + NFTs) out to it, starting…",
    "keywords": "crypto signing compromised key sweep, security · signing & keys, my private key is compromised — how do i sweep funds before the attacker",
    "lede": "Anyone with the private key can sign transactions from the address; racing means your sweep transaction must confirm before the attacker's.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If a private key is exposed, treat the wallet as compromised: immediately create a fresh wallet offline (hardware wallet/new seed), then send all assets (native + tokens + NFTs) out to it, starting with the highest value, using a fee high enough to confirm fast; bots watching the address may compete."
      },
      {
        "b": "Most common cause.",
        "t": "The user sends tokens to the compromised address again or waits to 'see'."
      },
      {
        "b": "The fix.",
        "t": "Generate a new wallet offline and sweep immediately."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Anyone with the private key can sign transactions from the address; racing means your sweep transaction must confirm before the attacker's."
        ],
        "code": {
          "lines": [
            "// steps",
            "1. new wallet generated offline",
            "2. sweep native + tokens + NFTs (highest value first)",
            "3. high gas to confirm quickly",
            "4. revoke approvals; don't reuse the address"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sends tokens to the compromised address again or waits to 'see'.",
          "The gas fee is too low and the attacker's tx with higher fee lands first.",
          "Only the main account is swept and other derived accounts or approved tokens are forgotten."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Generate a new wallet offline and sweep immediately.",
          "Prioritize funds and use priority fees.",
          "Revoke approvals for the compromised address and check all accounts derived from the same seed."
        ]
      }
    ],
    "faq": [
      {
        "q": "My private key is compromised — how do I sweep funds before the attacker?",
        "a": "If a private key is exposed, treat the wallet as compromised: immediately create a fresh wallet offline (hardware wallet/new seed), then send all assets (native + tokens + NFTs) out to it, starting with the highest value, using a fee high enough to confirm fast; bots watching the address may compete. Revoke approvals (the attacker may use them), check for sweeps of tokens paid as gas, and never reuse the compromised address. If the key was for a seed phrase, all derived accounts are compromised — move them all."
      },
      {
        "q": "Can I recover funds after the attacker sweeps?",
        "a": "Rarely; act before them and consider reporting. Prevention (hardware wallet, no seed sharing) is far better."
      },
      {
        "q": "Are approvals still valid after I move my tokens?",
        "a": "Approvals let the attacker move any tokens you later receive to that address; revoke them."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "Why does my EIP-2612 permit signature fail with 'expired deadline' or 'invalid signature'?",
        "d": "An EIP-2612 permit signs a spender, amount, nonce and a unix timestamp deadline against the token's EIP-712 domain (name, version, chain ID…"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "I took a screenshot of my seed phrase — is it still safe after I delete it?",
        "d": "No: a screenshot of a seed phrase is copied into the photo library, synced to iCloud or Google Photos, and a deleted photo stays in the…"
      }
    ]
  },
  {
    "slug": "crypto-signing-eip55-checksum-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "What is an EIP-55 checksummed address and why does capitalization matter?",
    "shortQ": "EIP-55 encodes a checksum into the capitalization of an Ethereum address: the address's keccak256 hash determines which hex letters are uppercase. A correctly checksummed address (e.g., 0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed) passes validation; changing one character almost always makes the checksum invalid, catching typos. Many wallets require the pasted address to have a valid checksum (all-lowercase is accepted by some); always compare the checksummed address and beware of lookalike addresses with valid checksums.",
    "title": "EIP-55 Checksum: Mixed-Case Ethereum Address Validation | AutoCat",
    "desc": "EIP-55 encodes a checksum into the capitalization of an Ethereum address: the address's keccak256 hash determines which hex letters are uppercase.",
    "keywords": "crypto signing eip55 checksum address, security · signing & keys, what is an eip-55 checksummed address and why does capitalization matter",
    "lede": "EIP-55 uses the keccak256 hash of the lowercase address to decide letter case; it's an error-detection code, not a security guarantee.",
    "short": [
      {
        "b": "The short answer.",
        "t": "EIP-55 encodes a checksum into the capitalization of an Ethereum address: the address's keccak256 hash determines which hex letters are uppercase."
      },
      {
        "b": "Most common cause.",
        "t": "A copied address with one typo passes because the user only checks the first/last characters."
      },
      {
        "b": "The fix.",
        "t": "Use EIP-55 checksummed addresses everywhere; reject invalid checksums."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "EIP-55 uses the keccak256 hash of the lowercase address to decide letter case; it's an error-detection code, not a security guarantee."
        ],
        "code": {
          "lines": [
            "// checksummed address: mixed case",
            "// validate: keccak256(lower(address)) bits -> case pattern",
            "// all-lowercase = no checksum (some wallets accept)",
            "// ethers.getAddress(addr) returns checksummed or throws"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A copied address with one typo passes because the user only checks the first/last characters.",
          "All-lowercase addresses skip checksum validation.",
          "A checksummed lookalike (vanity) address is trusted without full comparison."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use EIP-55 checksummed addresses everywhere; reject invalid checksums.",
          "Compare the full address, not just a few characters.",
          "Use a hardware wallet to verify the address on the device."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an EIP-55 checksummed address and why does capitalization matter?",
        "a": "EIP-55 encodes a checksum into the capitalization of an Ethereum address: the address's keccak256 hash determines which hex letters are uppercase. A correctly checksummed address (e.g., 0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed) passes validation; changing one character almost always makes the checksum invalid, catching typos. Many wallets require the pasted address to have a valid checksum (all-lowercase is accepted by some); always compare the checksummed address and beware of lookalike addresses with valid checksums."
      },
      {
        "q": "Does a valid checksum mean the address is the right person?",
        "a": "No; it only confirms no typo. A phishing/vanity address can have a valid checksum."
      },
      {
        "q": "Why do some addresses appear all lowercase?",
        "a": "Wallets/explorers sometimes display/lowercase them; checksum validation only applies to mixed-case."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-passkey-security-key-exchange.html",
        "t": "Should I use a passkey or security key to log in to my crypto exchange?",
        "d": "Yes, where the exchange supports FIDO2/WebAuthn: a security key or passkey signs a challenge bound to the exchange's exact domain, so a…"
      },
      {
        "h": "/qa/crypto-sec-private-key-seed-keystore-difference.html",
        "t": "What is the difference between a private key, a seed phrase and a keystore JSON file?",
        "d": "A private key is a single secret number that controls one address; a seed phrase is the 12 or 24 English words that encode the random seed…"
      }
    ]
  },
  {
    "slug": "crypto-keys-password-manager-master-password",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "How should I protect my password manager if it holds wallet passwords?",
    "shortQ": "A password manager is useful for exchange passwords and notes, but its master password becomes a single point of failure: use a long, unique passphrase (not reused anywhere), enable 2FA (hardware key/TOTP) on the vault, lock it automatically, and never store the wallet's seed phrase in it unless you accept the risk (cloud-synced vaults mean the seed is stored remotely encrypted). Best practice: keep the seed offline, use the manager for passwords/2FA backup codes, and separate the email account (which can reset other accounts) with its own strong protection.",
    "title": "Password Manager Security: Master Password and 2FA for Crypto | AutoCat",
    "desc": "A password manager is useful for exchange passwords and notes, but its master password becomes a single point of failure: use a long, unique passphrase (not reused anywhere), enable 2FA (hardware…",
    "keywords": "crypto keys password manager master, security · signing & keys, how should i protect my password manager if it holds wallet passwords",
    "lede": "The vault encrypts entries with a key derived from the master password; whoever has the vault file and master password (or a session) gets all entries.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A password manager is useful for exchange passwords and notes, but its master password becomes a single point of failure: use a long, unique passphrase (not reused anywhere), enable 2FA (hardware key/TOTP) on the vault, lock it automatically, and never store the wallet's seed phrase in it unless you accept the risk (cloud-synced vaults mean the seed is stored remotely encrypted)."
      },
      {
        "b": "Most common cause.",
        "t": "The master password is reused or short and the vault is breached."
      },
      {
        "b": "The fix.",
        "t": "Use a strong unique master password and 2FA."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The vault encrypts entries with a key derived from the master password; whoever has the vault file and master password (or a session) gets all entries."
        ],
        "code": {
          "lines": [
            "// settings",
            "long unique master passphrase",
            "2FA on the vault",
            "auto-lock + clear clipboard",
            "// seed phrase: keep offline, not in the cloud vault"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The master password is reused or short and the vault is breached.",
          "The seed phrase is stored in the cloud-synced vault AND used for hardware wallets.",
          "The email account is weakly protected and resets exchange passwords."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a strong unique master password and 2FA.",
          "Keep seed phrases offline; store only passwords/2FA backups in the manager.",
          "Secure the email account first."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should I protect my password manager if it holds wallet passwords?",
        "a": "A password manager is useful for exchange passwords and notes, but its master password becomes a single point of failure: use a long, unique passphrase (not reused anywhere), enable 2FA (hardware key/TOTP) on the vault, lock it automatically, and never store the wallet's seed phrase in it unless you accept the risk (cloud-synced vaults mean the seed is stored remotely encrypted). Best practice: keep the seed offline, use the manager for passwords/2FA backup codes, and separate the email account (which can reset other accounts) with its own strong protection."
      },
      {
        "q": "Is it safe to store seed phrases in a password manager?",
        "a": "It's better than plaintext but exposes the seed to the vault/cloud and your device; offline backup is the safer standard for seeds."
      },
      {
        "q": "What if my master password is compromised?",
        "a": "Change it immediately, rotate passwords, and assume the entries were exposed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-erc1271-contract-signature.html",
        "t": "How does a smart contract wallet validate a signature with ERC-1271?",
        "d": "ERC-1271 adds isValidSignature(bytes32 hash, bytes signature) to a contract, which returns the magic value 0x1626ba7e when the signature is…"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "I took a screenshot of my seed phrase — is it still safe after I delete it?",
        "d": "No: a screenshot of a seed phrase is copied into the photo library, synced to iCloud or Google Photos, and a deleted photo stays in the…"
      }
    ]
  },
  {
    "slug": "crypto-keys-browser-extension-isolation-profile",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "Should I use a separate browser profile for crypto wallets?",
    "shortQ": "Using a dedicated browser profile for crypto (only wallet extensions, no random extensions, separate bookmarks, no daily browsing) reduces the attack surface: malicious extensions installed for other purposes, history-based phishing suggestions and clipboard tools don't run in the same profile. Keep the wallet extension installed only there, don't install unknown extensions, and lock/close the profile when not in use. For large funds, a hardware wallet and a separate device/computer is even stronger.",
    "title": "Browser Profile Isolation: A Dedicated Crypto Profile | AutoCat",
    "desc": "Using a dedicated browser profile for crypto (only wallet extensions, no random extensions, separate bookmarks, no daily browsing) reduces the attack surface: malicious extensions installed for other…",
    "keywords": "crypto keys browser extension isolation, security · signing & keys, should i use a separate browser profile for crypto wallets",
    "lede": "Browser extensions and pages share the profile's context; isolating crypto tools in a clean profile limits the reach of compromised extensions and tabs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Using a dedicated browser profile for crypto (only wallet extensions, no random extensions, separate bookmarks, no daily browsing) reduces the attack surface: malicious extensions installed for other purposes, history-based phishing suggestions and clipboard tools don't run in the same profile."
      },
      {
        "b": "Most common cause.",
        "t": "The crypto profile still has many unrelated extensions installed."
      },
      {
        "b": "The fix.",
        "t": "Create a clean crypto profile with only trusted extensions."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Browser extensions and pages share the profile's context; isolating crypto tools in a clean profile limits the reach of compromised extensions and tabs."
        ],
        "code": {
          "lines": [
            "// setup",
            "new browser profile 'crypto'",
            "only wallet extension + hardware wallet app",
            "bookmark official sites",
            "// no other extensions"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The crypto profile still has many unrelated extensions installed.",
          "The same browser password manager/autofill is shared across profiles.",
          "The profile is used for random dApp browsing and the wallet is exposed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Create a clean crypto profile with only trusted extensions.",
          "Keep other browsing in a separate profile.",
          "Use hardware wallets for significant funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I use a separate browser profile for crypto wallets?",
        "a": "Using a dedicated browser profile for crypto (only wallet extensions, no random extensions, separate bookmarks, no daily browsing) reduces the attack surface: malicious extensions installed for other purposes, history-based phishing suggestions and clipboard tools don't run in the same profile. Keep the wallet extension installed only there, don't install unknown extensions, and lock/close the profile when not in use. For large funds, a hardware wallet and a separate device/computer is even stronger."
      },
      {
        "q": "Does a separate profile stop all malware?",
        "a": "No; OS-level malware or a compromised extension can still affect the browser. It reduces the risk from other extensions/tabs."
      },
      {
        "q": "Do browser wallets need to be in the daily profile?",
        "a": "No. Keep the dedicated crypto profile only for wallet and DeFi use and do your daily browsing in a separate profile."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-private-key-seed-keystore-difference.html",
        "t": "What is the difference between a private key, a seed phrase and a keystore JSON file?",
        "d": "A private key is a single secret number that controls one address; a seed phrase is the 12 or 24 English words that encode the random seed…"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device,…"
      }
    ]
  },
  {
    "slug": "crypto-keys-clipboard-clear-after-paste",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "Why should I clear the clipboard after copying a seed or private key?",
    "shortQ": "Clipboard contents are readable by any app/extension on the device (and clipboard history/sync features on Windows, macOS, Android may store them in the cloud). Copying a seed phrase or private key exposes it to clipboard managers, sync and malware. Better: never copy seeds to the clipboard; if you must copy an address, verify it; and clear the clipboard after sensitive operations. Disable clipboard sync/history while handling crypto, and check what apps can read the clipboard.",
    "title": "Clipboard Security: Clear After Copying Sensitive Data | AutoCat",
    "desc": "Clipboard contents are readable by any app/extension on the device (and clipboard history/sync features on Windows, macOS, Android may store them in the cloud).",
    "keywords": "crypto keys clipboard clear after, security · signing & keys, why should i clear the clipboard after copying a seed or private key",
    "lede": "The OS clipboard is a shared buffer; apps with clipboard access (including browser extensions) can read recent contents, and clipboard history/sync persists it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Clipboard contents are readable by any app/extension on the device (and clipboard history/sync features on Windows, macOS, Android may store them in the cloud)."
      },
      {
        "b": "Most common cause.",
        "t": "A seed phrase is copied from a password manager and stays in clipboard history."
      },
      {
        "b": "The fix.",
        "t": "Avoid copying seeds/private keys; enter them on the device directly."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The OS clipboard is a shared buffer; apps with clipboard access (including browser extensions) can read recent contents, and clipboard history/sync persists it."
        ],
        "code": {
          "lines": [
            "// risks",
            "clipboard managers, cloud clipboard sync, malware",
            "// rules",
            "never copy seed/private key",
            "clear clipboard after copy; disable clipboard history"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A seed phrase is copied from a password manager and stays in clipboard history.",
          "Clipboard sync sends it to other devices/cloud.",
          "A clipboard-hijacking malware swaps copied addresses."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Avoid copying seeds/private keys; enter them on the device directly.",
          "Clear the clipboard and disable clipboard history/sync.",
          "Verify addresses after pasting."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why should I clear the clipboard after copying a seed or private key?",
        "a": "Clipboard contents are readable by any app/extension on the device (and clipboard history/sync features on Windows, macOS, Android may store them in the cloud). Copying a seed phrase or private key exposes it to clipboard managers, sync and malware. Better: never copy seeds to the clipboard; if you must copy an address, verify it; and clear the clipboard after sensitive operations. Disable clipboard sync/history while handling crypto, and check what apps can read the clipboard."
      },
      {
        "q": "Does Windows clipboard history store copied seeds?",
        "a": "Yes if enabled (Win+V history); disable it while handling secrets."
      },
      {
        "q": "Is copying an address safe?",
        "a": "Copying an address is fine if you verify the pasted address (clipboard hijackers swap addresses)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "Why does my EIP-2612 permit signature fail with 'expired deadline' or 'invalid signature'?",
        "d": "An EIP-2612 permit signs a spender, amount, nonce and a unix timestamp deadline against the token's EIP-712 domain (name, version, chain ID…"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "I took a screenshot of my seed phrase — is it still safe after I delete it?",
        "d": "No: a screenshot of a seed phrase is copied into the photo library, synced to iCloud or Google Photos, and a deleted photo stays in the…"
      }
    ]
  },
  {
    "slug": "crypto-keys-rogue-rpc-endpoint-simulation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "Can a malicious RPC endpoint lie about my balance or a transaction simulation?",
    "shortQ": "Yes: a custom RPC endpoint you add to your wallet (or a dApp uses) can return false data: wrong balances, fake token prices, fabricated simulations ('you receive 100 USDC') or hide a transaction's real effect, and it can see your addresses and transactions (privacy). Use reputable RPC providers or your own node, verify critical balances/transactions on an independent explorer or hardware wallet, and avoid RPC URLs from random dApps/tutorials. Wallet simulation is only as trustworthy as the RPC.",
    "title": "Rogue RPC: Fake Balances, Simulation and Chain Data | AutoCat",
    "desc": "Yes: a custom RPC endpoint you add to your wallet (or a dApp uses) can return false data: wrong balances, fake token prices, fabricated simulations ('you receive 100 USDC') or hide a transaction's…",
    "keywords": "crypto keys rogue rpc endpoint, security · signing & keys, can a malicious rpc endpoint lie about my balance or a transaction simulation",
    "lede": "The wallet/dApp trusts the RPC for chain state and eth_call simulation results; a malicious server can return anything.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes: a custom RPC endpoint you add to your wallet (or a dApp uses) can return false data: wrong balances, fake token prices, fabricated simulations ('you receive 100 USDC') or hide a transaction's real effect, and it can see your addresses and transactions (privacy)."
      },
      {
        "b": "Most common cause.",
        "t": "A custom RPC from an unknown site is added for 'faster' access and returns fake simulation."
      },
      {
        "b": "The fix.",
        "t": "Use well-known RPC providers or your own node."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The wallet/dApp trusts the RPC for chain state and eth_call simulation results; a malicious server can return anything."
        ],
        "code": {
          "lines": [
            "// rogue RPC could return",
            "fake balance, fake simulation result",
            "hide tx effect",
            "log your IP/addresses",
            "// use trusted RPC; cross-check on explorer/device"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A custom RPC from an unknown site is added for 'faster' access and returns fake simulation.",
          "The wallet's simulation is trusted without hardware wallet/explorer check.",
          "The RPC logs the user's addresses/activities."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use well-known RPC providers or your own node.",
          "Cross-check large transactions on an explorer and hardware wallet screen.",
          "Remove unknown custom RPCs from your wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a malicious RPC endpoint lie about my balance or a transaction simulation?",
        "a": "Yes: a custom RPC endpoint you add to your wallet (or a dApp uses) can return false data: wrong balances, fake token prices, fabricated simulations ('you receive 100 USDC') or hide a transaction's real effect, and it can see your addresses and transactions (privacy). Use reputable RPC providers or your own node, verify critical balances/transactions on an independent explorer or hardware wallet, and avoid RPC URLs from random dApps/tutorials. Wallet simulation is only as trustworthy as the RPC."
      },
      {
        "q": "Does a rogue RPC let the attacker steal funds directly?",
        "a": "Not by itself; it can mislead you into signing a bad transaction or approve a wrong address."
      },
      {
        "q": "Can MetaMask use multiple RPCs?",
        "a": "You can switch RPCs; favor reputable ones and check the network."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-passkey-security-key-exchange.html",
        "t": "Should I use a passkey or security key to log in to my crypto exchange?",
        "d": "Yes, where the exchange supports FIDO2/WebAuthn: a security key or passkey signs a challenge bound to the exchange's exact domain, so a…"
      },
      {
        "h": "/qa/crypto-evmdev-ecdsa-invalid-signature-recover.html",
        "t": "Why does ECDSA.recover revert with 'invalid signature'?",
        "d": "OpenZeppelin ECDSA.recover reverts with 'invalid signature' when the signature bytes are not a valid secp256k1 signature under its rules:…"
      }
    ]
  },
  {
    "slug": "crypto-keys-passkey-credential-backup",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "How are passkeys backed up and what happens if I lose my device?",
    "shortQ": "Passkeys (WebAuthn/FIDO2 credentials) for wallet apps/smart accounts are usually synced through the platform's credential manager (iCloud Keychain on Apple, Google Password Manager on Android/Chrome) so they're available on your other devices; some are device-bound (hardware security keys). If you lose a device, synced passkeys can be restored via your platform account (protected by that account's 2FA/passcode); device-bound keys need a backup key or a recovery method (seed, guardian). Losing all passkey copies without a recovery path locks you out of the smart wallet.",
    "title": "Passkey Backup: Synced Credentials vs Device-Bound Keys | AutoCat",
    "desc": "Passkeys (WebAuthn/FIDO2 credentials) for wallet apps/smart accounts are usually synced through the platform's credential manager (iCloud Keychain on Apple, Google Password Manager on Android/Chrome)…",
    "keywords": "crypto keys passkey credential backup, security · signing & keys, how are passkeys backed up and what happens if i lose my device",
    "lede": "Passkeys are private keys stored in a secure enclave/keychain; sync services replicate them end-to-end encrypted to the user's other devices.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Passkeys (WebAuthn/FIDO2 credentials) for wallet apps/smart accounts are usually synced through the platform's credential manager (iCloud Keychain on Apple, Google Password Manager on Android/Chrome) so they're available on your other devices; some are device-bound (hardware security keys)."
      },
      {
        "b": "Most common cause.",
        "t": "The passkey is assumed to be portable to any wallet app; it's tied to the relying party (rpId/domain)."
      },
      {
        "b": "The fix.",
        "t": "Add a second passkey on another device or hardware key."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Passkeys are private keys stored in a secure enclave/keychain; sync services replicate them end-to-end encrypted to the user's other devices."
        ],
        "code": {
          "lines": [
            "// sync",
            "iCloud Keychain / Google Password Manager / 1Password",
            "// device-bound",
            "security key (YubiKey) or platform authenticator",
            "// backup: second passkey device / guardian / seed"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The passkey is assumed to be portable to any wallet app; it's tied to the relying party (rpId/domain).",
          "All passkeys are on one device that is lost, with no recovery.",
          "The platform account (Apple/Google) is not secured with 2FA."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Add a second passkey on another device or hardware key.",
          "Secure the platform account that syncs passkeys with 2FA.",
          "Set up the wallet's recovery method (guardian/seed)."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are passkeys backed up and what happens if I lose my device?",
        "a": "Passkeys (WebAuthn/FIDO2 credentials) for wallet apps/smart accounts are usually synced through the platform's credential manager (iCloud Keychain on Apple, Google Password Manager on Android/Chrome) so they're available on your other devices; some are device-bound (hardware security keys). If you lose a device, synced passkeys can be restored via your platform account (protected by that account's 2FA/passcode); device-bound keys need a backup key or a recovery method (seed, guardian). Losing all passkey copies without a recovery path locks you out of the smart wallet."
      },
      {
        "q": "Can I use a passkey from another wallet app?",
        "a": "Passkeys are bound to the app's relying party/domain; they can't be used on a different domain."
      },
      {
        "q": "Are passkeys safer than seed phrases?",
        "a": "They avoid seed phishing/typos and use secure hardware, but rely on the platform's account security and wallet recovery design."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-password-manager-seed-storage.html",
        "t": "Is it safe to keep my crypto seed phrase in a password manager?",
        "d": "A password manager is built for passwords, not for the master key to a wallet: storing a seed phrase there makes the vault a single point…"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "I took a screenshot of my seed phrase — is it still safe after I delete it?",
        "d": "No: a screenshot of a seed phrase is copied into the photo library, synced to iCloud or Google Photos, and a deleted photo stays in the…"
      }
    ]
  },
  {
    "slug": "crypto-keys-hardware-wallet-sign-typed-data",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "How do hardware wallets sign EIP-712 typed data vs raw hashes?",
    "shortQ": "For EIP-712 typed data, modern hardware wallets/firmware can show the domain and fields (clear signing) when the schema is known, or a hash when not. 'Sign hash' (eth_sign / raw digest) signs an arbitrary 32-byte hash with no readable content; it should be avoided since it can be any transaction or delegation. Before signing, verify the typed data in the companion app (spender, amount, domain, chainId), and only use blind/hash signing temporarily with apps you trust.",
    "title": "Hardware Wallet Signing: EIP-712 Clear Signing vs Hash Signing | AutoCat",
    "desc": "For EIP-712 typed data, modern hardware wallets/firmware can show the domain and fields (clear signing) when the schema is known, or a hash when not.",
    "keywords": "crypto keys hardware wallet sign, security · signing & keys, how do hardware wallets sign eip-712 typed data vs raw hashes",
    "lede": "Hardware wallets display what their firmware can decode; EIP-712 clear signing requires firmware and host app support for the specific types.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For EIP-712 typed data, modern hardware wallets/firmware can show the domain and fields (clear signing) when the schema is known, or a hash when not."
      },
      {
        "b": "Most common cause.",
        "t": "A raw hash signature is approved without understanding what it is."
      },
      {
        "b": "The fix.",
        "t": "Prefer EIP-712 clear signing in the app; verify fields."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Hardware wallets display what their firmware can decode; EIP-712 clear signing requires firmware and host app support for the specific types."
        ],
        "code": {
          "lines": [
            "// sign typed data",
            "eth_signTypedData_v4(domain, types, value)",
            "// device shows fields if supported, else hash",
            "// eth_sign / sign hash: avoid; can sign any digest"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A raw hash signature is approved without understanding what it is.",
          "The app's displayed fields differ from the typed data sent to the device.",
          "Blind signing is left on."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Prefer EIP-712 clear signing in the app; verify fields.",
          "Avoid eth_sign/raw hash signing.",
          "Keep firmware updated for clear-signing support."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do hardware wallets sign EIP-712 typed data vs raw hashes?",
        "a": "For EIP-712 typed data, modern hardware wallets/firmware can show the domain and fields (clear signing) when the schema is known, or a hash when not. 'Sign hash' (eth_sign / raw digest) signs an arbitrary 32-byte hash with no readable content; it should be avoided since it can be any transaction or delegation. Before signing, verify the typed data in the companion app (spender, amount, domain, chainId), and only use blind/hash signing temporarily with apps you trust."
      },
      {
        "q": "Why is eth_sign dangerous?",
        "a": "It signs an arbitrary hash that could be a transaction or authorization crafted by a malicious app."
      },
      {
        "q": "Does Ledger support EIP-712?",
        "a": "Yes; Ledger and Trezor support typed data signing with varying clear-signing coverage."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "I took a screenshot of my seed phrase — is it still safe after I delete it?",
        "d": "No: a screenshot of a seed phrase is copied into the photo library, synced to iCloud or Google Photos, and a deleted photo stays in the…"
      },
      {
        "h": "/qa/crypto-incident-revoke-walletconnect-sessions.html",
        "t": "How do I revoke WalletConnect sessions after a compromise?",
        "d": "Open the wallet's WalletConnect or connected-apps list and disconnect every session you do not recognise, especially any opened around the…"
      }
    ]
  },
  {
    "slug": "crypto-keys-mnemonic-passphrase-derivation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "How does BIP-39 derive a seed and wallet keys from a mnemonic?",
    "shortQ": "BIP-39 converts the mnemonic words (plus optional passphrase) into a 512-bit seed using PBKDF2-HMAC-SHA512 with 2048 iterations and the salt \"mnemonic\" + passphrase. BIP-32 then derives the master private key from the seed and child keys by path (e.g., m/44'/60'/0'/0/0 for Ethereum). Wallets using different derivation paths or coin types derive different addresses from the same seed; SLIP-39 and Electrum seeds use different schemes, so compatibility depends on the standard.",
    "title": "BIP-39 Derivation: Mnemonic to Seed to HD Keys | AutoCat",
    "desc": "BIP-39 converts the mnemonic words (plus optional passphrase) into a 512-bit seed using PBKDF2-HMAC-SHA512 with 2048 iterations and the salt \"mnemonic\" + passphrase.",
    "keywords": "crypto keys mnemonic passphrase derivation, security · signing & keys, how does bip-39 derive a seed and wallet keys from a mnemonic",
    "lede": "The mnemonic encodes entropy; PBKDF2 stretches it to a seed; BIP-32 hierarchical derivation produces keys for each path; address format follows the coin/script.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BIP-39 converts the mnemonic words (plus optional passphrase) into a 512-bit seed using PBKDF2-HMAC-SHA512 with 2048 iterations and the salt \"mnemonic\" + passphrase."
      },
      {
        "b": "Most common cause.",
        "t": "Changing the passphrase or path is expected to give the same addresses."
      },
      {
        "b": "The fix.",
        "t": "Restore with the same wallet/derivation path used originally."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The mnemonic encodes entropy; PBKDF2 stretches it to a seed; BIP-32 hierarchical derivation produces keys for each path; address format follows the coin/script."
        ],
        "code": {
          "lines": [
            "seed = PBKDF2-HMAC-SHA512(mnemonic, 'mnemonic'+passphrase, 2048, 64 bytes)",
            "masterKey = HMAC-SHA512('Bitcoin seed', seed)",
            "path: m/44'/60'/0'/0/0 (ETH)",
            "// same mnemonic + different path -> different address"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Changing the passphrase or path is expected to give the same addresses.",
          "The same 12 words imported into a wallet with a different derivation scheme show different balances.",
          "The PBKDF2 salt/prefix is assumed to be something else."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Restore with the same wallet/derivation path used originally.",
          "Record the wallet type/path with the seed backup.",
          "Use standard paths (BIP-44/49/84/86) for EVM/Bitcoin."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does BIP-39 derive a seed and wallet keys from a mnemonic?",
        "a": "BIP-39 converts the mnemonic words (plus optional passphrase) into a 512-bit seed using PBKDF2-HMAC-SHA512 with 2048 iterations and the salt \"mnemonic\" + passphrase. BIP-32 then derives the master private key from the seed and child keys by path (e.g., m/44'/60'/0'/0/0 for Ethereum). Wallets using different derivation paths or coin types derive different addresses from the same seed; SLIP-39 and Electrum seeds use different schemes, so compatibility depends on the standard."
      },
      {
        "q": "Can I derive Ethereum addresses from a Bitcoin seed?",
        "a": "Yes, using the Ethereum derivation path; the seed is chain-agnostic."
      },
      {
        "q": "Does the passphrase change the words?",
        "a": "No; it changes the seed/addresses derived, not the mnemonic itself."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device,…"
      },
      {
        "h": "/qa/crypto-incident-revoke-walletconnect-sessions.html",
        "t": "How do I revoke WalletConnect sessions after a compromise?",
        "d": "Open the wallet's WalletConnect or connected-apps list and disconnect every session you do not recognise, especially any opened around the…"
      }
    ]
  },
  {
    "slug": "crypto-keys-airgap-qr-signing-ethereum",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Signing & Keys",
    "question": "How does air-gapped QR signing work for an Ethereum transaction?",
    "shortQ": "With an air-gapped wallet (Keystone, SafePal, Ellipal) and Ethereum, the companion app builds the unsigned transaction (to, value, data, nonce, gas, chainId) and shows it as an animated QR; the hardware device scans the QR, decodes and displays the transaction details, you confirm, and the device shows a signed QR that the app scans and broadcasts. Because there's no USB/network, malware on the computer can't reach the device, but you must verify the decoded details on the device screen (especially contract calls/data) before confirming.",
    "title": "Air-Gapped Ethereum Signing: QR Between App and Device | AutoCat",
    "desc": "With an air-gapped wallet (Keystone, SafePal, Ellipal) and Ethereum, the companion app builds the unsigned transaction (to, value, data, nonce, gas, chainId) and shows it as an animated QR; the…",
    "keywords": "crypto keys airgap qr signing, security · signing & keys, how does air-gapped qr signing work for an ethereum transaction",
    "lede": "The QR encodes the RLP/EIP-2718 transaction payload; the device signs with its key and returns the signature, which the app combines and broadcasts.",
    "short": [
      {
        "b": "The short answer.",
        "t": "With an air-gapped wallet (Keystone, SafePal, Ellipal) and Ethereum, the companion app builds the unsigned transaction (to, value, data, nonce, gas, chainId) and shows it as an animated QR; the hardware device scans the QR, decodes and displays the transaction details, you confirm, and the device shows a signed QR that the app scans and broadcasts."
      },
      {
        "b": "Most common cause.",
        "t": "The QR is signed without checking the contract data field (a malicious approval)."
      },
      {
        "b": "The fix.",
        "t": "Verify recipient, value and contract data on the device display."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The QR encodes the RLP/EIP-2718 transaction payload; the device signs with its key and returns the signature, which the app combines and broadcasts."
        ],
        "code": {
          "lines": [
            "// flow",
            "app: build unsigned tx (chainId, nonce, gas, to, value, data)",
            "QR -> device: decode & show -> confirm -> signed QR -> app broadcast",
            "// verify contract call data on device"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The QR is signed without checking the contract data field (a malicious approval).",
          "The chainId in the unsigned tx is wrong and the signature is invalid for the network.",
          "The app is a fake/unofficial app showing fabricated details."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify recipient, value and contract data on the device display.",
          "Use the official companion app/extension.",
          "Test with a small transaction first."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does air-gapped QR signing work for an Ethereum transaction?",
        "a": "With an air-gapped wallet (Keystone, SafePal, Ellipal) and Ethereum, the companion app builds the unsigned transaction (to, value, data, nonce, gas, chainId) and shows it as an animated QR; the hardware device scans the QR, decodes and displays the transaction details, you confirm, and the device shows a signed QR that the app scans and broadcasts. Because there's no USB/network, malware on the computer can't reach the device, but you must verify the decoded details on the device screen (especially contract calls/data) before confirming."
      },
      {
        "q": "Is air-gapped signing safe for DeFi contract calls?",
        "a": "It removes remote attack, but complex contract data may be hard to verify on the device; use with trusted apps and simulations."
      },
      {
        "q": "Can QR codes carry large transactions?",
        "a": "Yes, animated multi-frame QR (UR/BC-UR) handles large payloads."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "Why does MetaMask say \"nonce too low\" or \"replacement transaction underpriced\"?",
        "d": "Nonce too low means the slot is used; underpriced means a pending tx holds it"
      },
      {
        "h": "/qa/crypto-evmdev-ecdsa-invalid-signature-recover.html",
        "t": "Why does ECDSA.recover revert with 'invalid signature'?",
        "d": "OpenZeppelin ECDSA.recover reverts with 'invalid signature' when the signature bytes are not a valid secp256k1 signature under its rules:…"
      }
    ]
  }
];
