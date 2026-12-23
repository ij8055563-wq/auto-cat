#!/usr/bin/env node
/* =====================================================================
   Batch 58 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000-b for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch41-50.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-sec-eth-sign-blind-sign-drainer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "Why does eth_sign let a drainer take funds while personal_sign does not?",
    "shortQ": "eth_sign signs a raw hash, and a malicious site can pass a transaction hash that is valid on chain, so the signature authorizes a transfer; personal_sign prefixes the message so the signature cannot be reused as a transaction signature. Wallets that block eth_sign are blocking the drainers' favourite primitive, and you should refuse any blind-signing request.",
    "title": "eth_sign vs personal_sign: Drainer Risk | AutoCat",
    "desc": "eth_sign signs a raw hash, and a malicious site can pass a transaction hash that is valid on chain, so the signature authorizes a transfer; personal_sign prefixes the message so the signature cannot…",
    "keywords": "crypto sec eth sign blind, security · drainers & phishing, why does eth_sign let a drainer take funds while personal_sign does not",
    "lede": "The difference is the prefix: eth_sign signs arbitrary 32-byte hashes that may be real transactions, while personal_sign wraps the message in a prefix that makes it unusable as a transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "eth_sign signs a raw hash, and a malicious site can pass a transaction hash that is valid on chain, so the signature authorizes a transfer; personal_sign prefixes the message so the signature cannot be reused as a transaction signature."
      },
      {
        "b": "Most common cause.",
        "t": "The site asked for an eth_sign with a 32-byte hex value and the user approved it."
      },
      {
        "b": "The fix.",
        "t": "Refuse eth_sign and blind-signing prompts from any site."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The difference is the prefix: eth_sign signs arbitrary 32-byte hashes that may be real transactions, while personal_sign wraps the message in a prefix that makes it unusable as a transaction."
        ],
        "code": {
          "lines": [
            "eth_sign(address, 32-byte hash) -> raw signature (dangerous)",
            "personal_sign(message, address) -> prefixed digest",
            "// drainer: eth_sign(txHash) -> signature -> settle tx"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The site asked for an eth_sign with a 32-byte hex value and the user approved it.",
          "The wallet showed a blind-sign prompt with a warning the user ignored.",
          "The signature was used to broadcast a transaction the user never saw."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Refuse eth_sign and blind-signing prompts from any site.",
          "Use a wallet that displays a clear warning and blocks raw hash signing.",
          "Check what the site wants to do before approving any signature."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does eth_sign let a drainer take funds while personal_sign does not?",
        "a": "eth_sign signs a raw hash, and a malicious site can pass a transaction hash that is valid on chain, so the signature authorizes a transfer; personal_sign prefixes the message so the signature cannot be reused as a transaction signature. Wallets that block eth_sign are blocking the drainers' favourite primitive, and you should refuse any blind-signing request."
      },
      {
        "q": "Is eth_sign ever legitimate?",
        "a": "Rare projects use it for message signing, but most legitimate apps use personal_sign or EIP-712."
      },
      {
        "q": "Can my wallet prevent it?",
        "a": "Many wallets disable eth_sign by default or show a strong warning."
      },
      {
        "q": "Does personal_sign protect funds?",
        "a": "Prefixing prevents the signature from being replayed as a transaction signature, so it is much safer."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-phishing-fake-exchange-login-email.html",
        "t": "How do I recognize a fake exchange login email?",
        "d": "Phishing emails impersonate exchanges with urgent messages ('suspicious login', 'withdrawal pending', 'KYC failed') and link to a lookalike…"
      },
      {
        "h": "/qa/crypto-phishing-fake-wallet-extension-chrome.html",
        "t": "How do I spot a fake MetaMask or Phantom extension in Chrome?",
        "d": "Fake wallet extensions appear in browser stores with names like 'MetaMask Wallet', copied logos and fake reviews; they steal the seed…"
      }
    ]
  },
  {
    "slug": "crypto-sec-walletconnect-session-hijack",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How can a WalletConnect session be hijacked?",
    "shortQ": "A WalletConnect session is authorized by a pairing between the dapp and your wallet, and if a session is still active a malicious site or a leaked session topic can send requests through it, or a fake dapp can get you to approve a session you do not recognize. Review active sessions in your wallet and disconnect unknown dapps, and never approve a session from a link you do not trust.",
    "title": "WalletConnect Session Hijacking Explained | AutoCat",
    "desc": "A WalletConnect session is authorized by a pairing between the dapp and your wallet, and if a session is still active a malicious site or a leaked session topic can send requests through it, or a…",
    "keywords": "crypto sec walletconnect session hijack, security · drainers & phishing, how can a walletconnect session be hijacked",
    "lede": "The session is a channel between wallet and dapp; anyone who can send requests over it can ask your wallet to sign, and the user decides each request.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A WalletConnect session is authorized by a pairing between the dapp and your wallet, and if a session is still active a malicious site or a leaked session topic can send requests through it, or a fake dapp can get you to approve a session you do not recognize."
      },
      {
        "b": "Why it happens.",
        "t": "An unknown WalletConnect session was active and sent requests the user had not initiated."
      },
      {
        "b": "What to do.",
        "t": "Review and disconnect active WalletConnect sessions you do not recognize."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The session is a channel between wallet and dapp; anyone who can send requests over it can ask your wallet to sign, and the user decides each request."
        ],
        "code": {
          "lines": [
            "// WalletConnect",
            "pair -> session (topic) -> requests sent over relay",
            "// wallet: active sessions list -> disconnect unknown",
            "// suspicious: session from an unknown dapp name"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An unknown WalletConnect session was active and sent requests the user had not initiated.",
          "A phishing site asked to connect and the user approved a dapp they did not recognize.",
          "A leaked session topic was used to send a sign request to the wallet."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Review and disconnect active WalletConnect sessions you do not recognize.",
          "Check the dapp domain and name in the approval dialog before connecting.",
          "Reject sign requests you did not initiate."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can a WalletConnect session be hijacked?",
        "a": "A WalletConnect session is authorized by a pairing between the dapp and your wallet, and if a session is still active a malicious site or a leaked session topic can send requests through it, or a fake dapp can get you to approve a session you do not recognize. Review active sessions in your wallet and disconnect unknown dapps, and never approve a session from a link you do not trust."
      },
      {
        "q": "Can a session drain funds automatically?",
        "a": "No, each request still needs your approval, but a malicious request can trick you into signing."
      },
      {
        "q": "How do I disconnect?",
        "a": "Open the wallet's WalletConnect sessions and disconnect the dapp."
      },
      {
        "q": "Does disconnecting revoke approvals?",
        "a": "No, it only closes the connection; on chain approvals must be revoked separately."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-scam-cloud-mining-daily-returns.html",
        "t": "Is a cloud mining contract that promises daily returns a scam?",
        "d": "Most offers advertising guaranteed daily cloud-mining income are scams or loss-making schemes: real mining revenue varies with hash price,…"
      },
      {
        "h": "/qa/crypto-scam-remote-access-screen-share-security.html",
        "t": "A 'security team' asked me to install AnyDesk or share my screen to fix my exchange — is that a scam?",
        "d": "Yes: no exchange, bank or wallet support asks you to install remote-access software such as AnyDesk, TeamViewer or QuickSupport, or to…"
      }
    ]
  },
  {
    "slug": "crypto-sec-fake-google-ads-wallet-drain",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "Why do fake Google Ads links for wallet sites drain funds?",
    "shortQ": "Attackers buy search ads that look like official wallet or protocol sites but point to cloned pages with a malicious download or a connect prompt, so users who click the top result get a fake site. Always type the official URL directly or use a bookmark, and verify the domain carefully before downloading anything or connecting a wallet.",
    "title": "Fake Google Ads Wallet Draining Links | AutoCat",
    "desc": "Attackers buy search ads that look like official wallet or protocol sites but point to cloned pages with a malicious download or a connect prompt, so users who click the top result get a fake site.",
    "keywords": "crypto sec fake google ads, security · drainers & phishing, why do fake google ads links for wallet sites drain funds",
    "lede": "The ad copy or display URL can look legitimate while the destination is a clone that tricks you into downloading malware or signing a malicious request.",
    "short": [
      {
        "b": "In short.",
        "t": "Attackers buy search ads that look like official wallet or protocol sites but point to cloned pages with a malicious download or a connect prompt, so users who click the top result get a fake site."
      },
      {
        "b": "Usual trigger.",
        "t": "The user clicked a sponsored search result for a wallet and downloaded a fake extension."
      },
      {
        "b": "How to resolve it.",
        "t": "Bookmark official sites and avoid clicking ads for crypto tools."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The ad copy or display URL can look legitimate while the destination is a clone that tricks you into downloading malware or signing a malicious request."
        ],
        "code": {
          "lines": [
            "// defense",
            "1. bookmark official URLs",
            "2. type the domain yourself",
            "3. check the real URL after clicking the ad",
            "// never download wallet software from an ad"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user clicked a sponsored search result for a wallet and downloaded a fake extension.",
          "The ad displayed the official domain but the landing URL was a lookalike.",
          "The cloned site asked to connect and the user signed a malicious request."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Bookmark official sites and avoid clicking ads for crypto tools.",
          "Check the actual URL in the address bar before downloading or connecting.",
          "Verify download links from the official documentation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do fake Google Ads links for wallet sites drain funds?",
        "a": "Attackers buy search ads that look like official wallet or protocol sites but point to cloned pages with a malicious download or a connect prompt, so users who click the top result get a fake site. Always type the official URL directly or use a bookmark, and verify the domain carefully before downloading anything or connecting a wallet."
      },
      {
        "q": "Can an ad show a fake display URL?",
        "a": "Ad display URLs can be masked with a path that looks like the real domain, so always check the actual destination."
      },
      {
        "q": "Is a verified ad badge safe?",
        "a": "It confirms the advertiser purchased the ad, not that the site is the real project."
      },
      {
        "q": "What if I already downloaded it?",
        "a": "Disconnect the device from the internet, move funds from a clean device, and reinstall."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-scam-ponzi-mlm-matrix.html",
        "t": "How do I spot a crypto Ponzi or MLM 'matrix' scheme?",
        "d": "Three signs repeat: a fixed daily or weekly return with no real business behind it, recruitment rewards where income depends on bringing in…"
      },
      {
        "h": "/qa/crypto-scam-collateral-loan-insurance-deposit.html",
        "t": "A crypto loan platform says I must pay an insurance deposit first — is it a scam?",
        "d": "Yes: a legitimate crypto-backed lender takes your collateral into an audited contract or regulated venue and never asks for an upfront…"
      }
    ]
  },
  {
    "slug": "crypto-sec-discord-moderator-compromise-phishing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do compromised Discord moderators phish wallets?",
    "shortQ": "When a project's Discord moderator account is compromised, the attacker posts fake announcements with a link to a phishing site or a malicious WalletConnect request that looks endorsed by the team. Treat sudden links in Discord, even from a moderator, as untrusted until confirmed through a second official channel, and never sign a request that asks for urgent action.",
    "title": "Discord Moderator Compromise: Wallet Phishing | AutoCat",
    "desc": "When a project's Discord moderator account is compromised, the attacker posts fake announcements with a link to a phishing site or a malicious WalletConnect request that looks endorsed by the team.",
    "keywords": "crypto sec discord moderator compromise, security · drainers & phishing, how do compromised discord moderators phish wallets",
    "lede": "The compromise borrows the project's credibility, so the phishing link comes from an account and server the community already trusts.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "When a project's Discord moderator account is compromised, the attacker posts fake announcements with a link to a phishing site or a malicious WalletConnect request that looks endorsed by the team."
      },
      {
        "b": "Common trigger.",
        "t": "A compromised moderator posted a fake airdrop link in announcements."
      },
      {
        "b": "What fixes it.",
        "t": "Confirm announcements through the project's official website or verified X account."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The compromise borrows the project's credibility, so the phishing link comes from an account and server the community already trusts."
        ],
        "code": {
          "lines": [
            "moderator account hacked -> fake announcement link",
            "// verify via official X account or website",
            "// never sign from a Discord link without checking"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A compromised moderator posted a fake airdrop link in announcements.",
          "The attacker DM'd community members with a support request and a malicious link.",
          "The user signed a connect request from the link and the wallet was drained."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Confirm announcements through the project's official website or verified X account.",
          "Never connect a wallet or sign from a link posted in chat.",
          "Accept help only through official support channels."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do compromised Discord moderators phish wallets?",
        "a": "When a project's Discord moderator account is compromised, the attacker posts fake announcements with a link to a phishing site or a malicious WalletConnect request that looks endorsed by the team. Treat sudden links in Discord, even from a moderator, as untrusted until confirmed through a second official channel, and never sign a request that asks for urgent action."
      },
      {
        "q": "Are announcements in Discord official?",
        "a": "They are posted by moderators, so if an account is compromised the announcement can be fake."
      },
      {
        "q": "What is a common lure?",
        "a": "A fake airdrop, migration or support DM asking you to connect or sign urgently."
      },
      {
        "q": "What do I do if I signed?",
        "a": "Revoke approvals, move remaining funds from a clean wallet and report to the project."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-phishing-fake-wallet-extension-chrome.html",
        "t": "How do I spot a fake MetaMask or Phantom extension in Chrome?",
        "d": "Fake wallet extensions appear in browser stores with names like 'MetaMask Wallet', copied logos and fake reviews; they steal the seed…"
      }
    ]
  },
  {
    "slug": "crypto-sec-hidden-malicious-address-simulation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do drainers hide a malicious address in a transaction that looks normal?",
    "shortQ": "A drainer contract can show a simulation or preview that looks like a normal swap while the actual call data sends your tokens to the attacker, or it can swap in a different address using a delegation or a proxy. Read the transaction's to address and the spender you approve, use a wallet that shows a readable simulation, and never approve a contract address you do not recognize.",
    "title": "Drainers Hide the Malicious Address | AutoCat",
    "desc": "A drainer contract can show a simulation or preview that looks like a normal swap while the actual call data sends your tokens to the attacker, or it can swap in a different address using a…",
    "keywords": "crypto sec hidden malicious address, security · drainers & phishing, how do drainers hide a malicious address in a transaction that looks normal",
    "lede": "The preview is built by the dapp, not the chain, so a deceptive site can present a harmless-looking description of a call that actually moves funds elsewhere.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A drainer contract can show a simulation or preview that looks like a normal swap while the actual call data sends your tokens to the attacker, or it can swap in a different address using a delegation or a proxy."
      },
      {
        "b": "Most common cause.",
        "t": "The site showed a swap preview but the signed transaction called transferFrom to the attacker."
      },
      {
        "b": "The fix.",
        "t": "Read the transaction's target address and function before signing."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The preview is built by the dapp, not the chain, so a deceptive site can present a harmless-looking description of a call that actually moves funds elsewhere."
        ],
        "code": {
          "lines": [
            "// check actual calldata",
            "to: contract you trust?",
            "selector: transferFrom / approve / setApprovalForAll?",
            "// simulate on a Tenderly or wallet preview, compare with the site's claims"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The site showed a swap preview but the signed transaction called transferFrom to the attacker.",
          "The approve spender was a contract the user did not recognize.",
          "The gas simulation looked normal because the approval itself is harmless until used."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the transaction's target address and function before signing.",
          "Verify the spender in an approval with the official app's documentation.",
          "Simulate and read the decoded call in your wallet; distrust the site's own preview."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do drainers hide a malicious address in a transaction that looks normal?",
        "a": "A drainer contract can show a simulation or preview that looks like a normal swap while the actual call data sends your tokens to the attacker, or it can swap in a different address using a delegation or a proxy. Read the transaction's to address and the spender you approve, use a wallet that shows a readable simulation, and never approve a contract address you do not recognize."
      },
      {
        "q": "Does simulation make a transaction safe?",
        "a": "It shows the effects, but a deceptive site can describe those effects misleadingly."
      },
      {
        "q": "What does an approval do?",
        "a": "It allows the spender to move your tokens up to the approved amount; it can be used later."
      },
      {
        "q": "How do I spot a proxy spender?",
        "a": "Check whether the spender is a verified contract and what its code does."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-pig-butchering-romance-investment-scam.html",
        "t": "What is a pig-butchering crypto scam, and what are the warning signs?",
        "d": "Pig butchering is a long-running investment scam: a stranger builds trust over dating apps, social media or a wrong-number text, introduces…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      }
    ]
  },
  {
    "slug": "crypto-sec-drainer-as-a-service",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "What is drainer-as-a-service and how do attackers use it?",
    "shortQ": "Drainer-as-a-service is a crime kit sold on Telegram and forums that gives attackers a ready phishing panel connecting to a wallet drainer contract for a share of the stolen funds, which lowered the skill needed for large wallet-draining campaigns. The kits rely on tricking users into signing approvals or permits, so the defenses are the usual ones: verified links, careful signing and regular revokes.",
    "title": "Drainer-as-a-Service Kits Explained | AutoCat",
    "desc": "Drainer-as-a-service is a crime kit sold on Telegram and forums that gives attackers a ready phishing panel connecting to a wallet drainer contract for a share of the stolen funds, which lowered the…",
    "keywords": "crypto sec drainer as a, security · drainers & phishing, what is drainer-as-a-service and how do attackers use it",
    "lede": "The kit is the tooling layer of a drainer: web page, wallet interaction and wallet-draining contracts, rented out for a cut of the proceeds.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Drainer-as-a-service is a crime kit sold on Telegram and forums that gives attackers a ready phishing panel connecting to a wallet drainer contract for a share of the stolen funds, which lowered the skill needed for large wallet-draining campaigns."
      },
      {
        "b": "Why it happens.",
        "t": "A phishing campaign used a common drainer kit and many wallets were drained in a day."
      },
      {
        "b": "What to do.",
        "t": "Do not interact with links from unsolicited messages or airdrops."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The kit is the tooling layer of a drainer: web page, wallet interaction and wallet-draining contracts, rented out for a cut of the proceeds."
        ],
        "code": {
          "lines": [
            "// kit components",
            "phishing site template + wallet connect + drainer contract",
            "// attacker pays fee % to kit operator",
            "// targets: sign / approve / permit / batch calls"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A phishing campaign used a common drainer kit and many wallets were drained in a day.",
          "The site asked for a signature with a permit that set an allowance for the attacker.",
          "The kit's page showed a fake mint button that called an approval."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Do not interact with links from unsolicited messages or airdrops.",
          "Check approvals and revoke unknown spenders regularly.",
          "Use a hardware wallet to read and confirm what the transaction does."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is drainer-as-a-service and how do attackers use it?",
        "a": "Drainer-as-a-service is a crime kit sold on Telegram and forums that gives attackers a ready phishing panel connecting to a wallet drainer contract for a share of the stolen funds, which lowered the skill needed for large wallet-draining campaigns. The kits rely on tricking users into signing approvals or permits, so the defenses are the usual ones: verified links, careful signing and regular revokes."
      },
      {
        "q": "Who operates drainer kits?",
        "a": "Criminals who sell the service to other attackers for a share of the stolen funds."
      },
      {
        "q": "Are drainer kits illegal?",
        "a": "Yes, using them to steal funds is a crime in most jurisdictions."
      },
      {
        "q": "Can antivirus catch the site?",
        "a": "Some phishing filters block known domains, but new clones appear constantly."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-scam-collateral-loan-insurance-deposit.html",
        "t": "A crypto loan platform says I must pay an insurance deposit first — is it a scam?",
        "d": "Yes: a legitimate crypto-backed lender takes your collateral into an audited contract or regulated venue and never asks for an upfront…"
      },
      {
        "h": "/qa/crypto-phishing-x-twitter-impersonation-support.html",
        "t": "How do I spot fake support accounts on X (Twitter) for crypto wallets?",
        "d": "Fake 'support' accounts on X reply to complaints with similar names/handles (extra letters, swapped characters), logos and urgency, then…"
      }
    ]
  },
  {
    "slug": "crypto-sec-clone-wallet-extension-store",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do clone wallet extensions in browser stores drain wallets?",
    "shortQ": "A clone extension copies a popular wallet's name, logo and permissions and once installed either requests your seed phrase or replaces transaction details before you sign them. Install only from the official link on the wallet's website, check the extension ID and publisher, and remember a legitimate wallet never asks for your seed phrase after installation.",
    "title": "Fake Wallet Extensions in Browser Stores | AutoCat",
    "desc": "A clone extension copies a popular wallet's name, logo and permissions and once installed either requests your seed phrase or replaces transaction details before you sign them.",
    "keywords": "crypto sec clone wallet extension, security · drainers & phishing, how do clone wallet extensions in browser stores drain wallets",
    "lede": "The clone sits inside the browser and reads or alters what you see, so it can collect your seed or swap the address and data you sign.",
    "short": [
      {
        "b": "In short.",
        "t": "A clone extension copies a popular wallet's name, logo and permissions and once installed either requests your seed phrase or replaces transaction details before you sign them."
      },
      {
        "b": "Usual trigger.",
        "t": "The user installed a lookalike extension and entered the seed phrase into it."
      },
      {
        "b": "How to resolve it.",
        "t": "Install wallet extensions only through the official website link."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The clone sits inside the browser and reads or alters what you see, so it can collect your seed or swap the address and data you sign."
        ],
        "code": {
          "lines": [
            "// verify extension",
            "official link from wallet's site -> store ID",
            "publisher and user count, reviews",
            "// legitimate wallets never ask seed after installation"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user installed a lookalike extension and entered the seed phrase into it.",
          "The cloned extension altered the recipient address in the transaction preview.",
          "An extension update turned malicious and asked to re-enter the seed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Install wallet extensions only through the official website link.",
          "Check the extension ID and publisher against the official documentation.",
          "Never enter a seed phrase into a browser extension prompt after setup."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do clone wallet extensions in browser stores drain wallets?",
        "a": "A clone extension copies a popular wallet's name, logo and permissions and once installed either requests your seed phrase or replaces transaction details before you sign them. Install only from the official link on the wallet's website, check the extension ID and publisher, and remember a legitimate wallet never asks for your seed phrase after installation."
      },
      {
        "q": "Can a wallet extension steal funds after setup?",
        "a": "It can if malicious: it can read what you sign or change the transaction."
      },
      {
        "q": "Does a verified publisher badge help?",
        "a": "It shows store verification, but clone extensions have used deceptive names before."
      },
      {
        "q": "What if I installed a clone?",
        "a": "Move funds from a clean device, remove the extension and reinstall the real wallet."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-phishing-google-ads-fake-site.html",
        "t": "Are Google search ads for crypto sites safe to click?",
        "d": "Paid search ads for wallets, exchanges, bridges and DeFi protocols are a frequent source of phishing: scammers buy ads (or hijack accounts)…"
      },
      {
        "h": "/qa/crypto-phishing-address-book-spoof-ledger.html",
        "t": "How does malware change a copied wallet address and how do I defend against it?",
        "d": "Clipboard-hijacking malware watches your clipboard and replaces a copied crypto address with the attacker's, so when you paste it into a…"
      }
    ]
  },
  {
    "slug": "crypto-sec-airdrop-dust-token-drainer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do unsolicited airdrop tokens drain wallets when you claim or sell them?",
    "shortQ": "An attacker sends a token to your wallet that appears valuable and a site says you must approve or swap it to claim a reward; the token contract or the approval then grants the attacker permission to move your real assets. Treat any unsolicited token with a value claim as bait, do not connect to sites linked from the token, and revoke any approvals you have given.",
    "title": "Airdrop Dust Token Drainer Explained | AutoCat",
    "desc": "An attacker sends a token to your wallet that appears valuable and a site says you must approve or swap it to claim a reward; the token contract or the approval then grants the attacker permission to…",
    "keywords": "crypto sec airdrop dust token, security · drainers & phishing, how do unsolicited airdrop tokens drain wallets when you claim or sell them",
    "lede": "The bait token is a lure to visit a draining site, and the contract can be written so the first approval or transfer hands over other tokens you hold.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An attacker sends a token to your wallet that appears valuable and a site says you must approve or swap it to claim a reward; the token contract or the approval then grants the attacker permission to move your real assets."
      },
      {
        "b": "Common trigger.",
        "t": "The user tried to sell an unsolicited token and the swap site asked to approve a malicious contract."
      },
      {
        "b": "What fixes it.",
        "t": "Do not interact with unsolicited tokens or the sites that promote them."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The bait token is a lure to visit a draining site, and the contract can be written so the first approval or transfer hands over other tokens you hold."
        ],
        "code": {
          "lines": [
            "// bait token appears in wallet",
            "claim/sell link -> connect + sign",
            "// malicious contract: transferFrom your valuable tokens",
            "// do not interact; hide the token; revoke approvals"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user tried to sell an unsolicited token and the swap site asked to approve a malicious contract.",
          "The token contract had a function that could move other tokens after an approval.",
          "The user hid the token in their wallet instead of interacting with it."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Do not interact with unsolicited tokens or the sites that promote them.",
          "Use your wallet's hide/spam feature for unknown tokens.",
          "Revoke approvals you gave to any site linked to a bait token."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do unsolicited airdrop tokens drain wallets when you claim or sell them?",
        "a": "An attacker sends a token to your wallet that appears valuable and a site says you must approve or swap it to claim a reward; the token contract or the approval then grants the attacker permission to move your real assets. Treat any unsolicited token with a value claim as bait, do not connect to sites linked from the token, and revoke any approvals you have given."
      },
      {
        "q": "If I just hide the token, is it safe?",
        "a": "Yes, as long as you do not approve or call the token contract."
      },
      {
        "q": "Can selling it on a DEX drain me?",
        "a": "A malicious token can abuse the approval you give the DEX to take other assets."
      },
      {
        "q": "Can I check the token contract?",
        "a": "Check the contract for suspicious functions and its holders before any interaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-scam-bitcoin-atm-payment.html",
        "t": "Someone told me to pay at a Bitcoin ATM to fix my account — is that a scam?",
        "d": "Yes: no exchange, bank, tax office or government agency ever asks you to deposit cash at a Bitcoin ATM, and a scammer who directs you to a…"
      },
      {
        "h": "/qa/crypto-scam-police-prosecutor-safety-account.html",
        "t": "Someone claiming to be police or a prosecutor says my account is linked to a crime and I must move my crypto to a 'safe account' — is it real?",
        "d": "No: police, prosecutors, courts and financial regulators never ask you to transfer your money or crypto to a 'safe account' or…"
      }
    ]
  },
  {
    "slug": "crypto-sec-vanity-create2-future-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "What is the future-address vanity drain attack?",
    "shortQ": "An attacker generates an address with matching leading and trailing characters and does not deploy it yet; because CREATE2 can deploy code there later, the attacker can hold that address and deploy a draining contract after you send funds to it. This is an evolution of address poisoning, so never send to an address copied from history or a new address based only on matching characters.",
    "title": "Vanity Address Future-Deploy Drain Explained | AutoCat",
    "desc": "An attacker generates an address with matching leading and trailing characters and does not deploy it yet; because CREATE2 can deploy code there later, the attacker can hold that address and deploy a…",
    "keywords": "crypto sec vanity create2 future, security · drainers & phishing, what is the future-address vanity drain attack",
    "lede": "CREATE2 lets a contract be deployed to a precomputed address at any time, so an unused lookalike address can later become an attacker contract.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An attacker generates an address with matching leading and trailing characters and does not deploy it yet; because CREATE2 can deploy code there later, the attacker can hold that address and deploy a draining contract after you send funds to it."
      },
      {
        "b": "Most common cause.",
        "t": "The user sent funds to a lookalike address from history and the attacker deployed a drainer there."
      },
      {
        "b": "The fix.",
        "t": "Compare the full address before sending, not only the first and last characters."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "CREATE2 lets a contract be deployed to a precomputed address at any time, so an unused lookalike address can later become an attacker contract."
        ],
        "code": {
          "lines": [
            "address = create2(deployer, salt, keccak256(initCode))  // precomputable",
            "// attacker generates vanity lookalike and waits",
            "// deploy draining code there after deposits arrive"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent funds to a lookalike address from history and the attacker deployed a drainer there.",
          "The address matched the first and last characters of a real counterparty and was not checked fully.",
          "The address was a counterfactual CREATE2 address that got code after the deposit."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare the full address before sending, not only the first and last characters.",
          "Use saved contacts and ENS so you never copy from transaction history.",
          "Check whether an unfamiliar destination has code or can receive code via CREATE2."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the future-address vanity drain attack?",
        "a": "An attacker generates an address with matching leading and trailing characters and does not deploy it yet; because CREATE2 can deploy code there later, the attacker can hold that address and deploy a draining contract after you send funds to it. This is an evolution of address poisoning, so never send to an address copied from history or a new address based only on matching characters."
      },
      {
        "q": "Is the funds transfer reversible?",
        "a": "No, the deposit is final once confirmed; the chain has no way to reverse it."
      },
      {
        "q": "How do I verify an address fully?",
        "a": "Compare every character or use an ENS name resolved in your wallet."
      },
      {
        "q": "Does this affect exchange addresses?",
        "a": "Mostly self-custody and history-based copying; exchange addresses are verified by the platform."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-scam-task-like-subscribe-deposit.html",
        "t": "Is a job paying me to like videos or complete tasks and then asking for a crypto deposit a scam?",
        "d": "Yes — this is a task scam (also called click-farming): the platform pays small commissions for likes, reviews or 'order boosting' to build…"
      },
      {
        "h": "/qa/crypto-scam-fake-kyc-deposit-unlock.html",
        "t": "A site says my account is frozen and I must deposit to complete KYC — is that real?",
        "d": "No: KYC identity verification is free on every legitimate exchange and is done inside the exchange's own app or website — a site or 'agent'…"
      }
    ]
  },
  {
    "slug": "crypto-sec-fake-revoke-site-phishing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do fake revoke sites phish users?",
    "shortQ": "A fake revoke site shows your approvals and asks you to 'revoke' by connecting and signing a transaction or message that actually grants the attacker an allowance or asks for your seed phrase. Use a reputable revoke tool you navigate to directly, check the transaction shows approve(spender, 0) for the right spender, and never enter a seed phrase into a revoke site.",
    "title": "Fake Revoke Sites: Phishing Risk | AutoCat",
    "desc": "A fake revoke site shows your approvals and asks you to 'revoke' by connecting and signing a transaction or message that actually grants the attacker an allowance or asks for your seed phrase.",
    "keywords": "crypto sec fake revoke site, security · drainers & phishing, how do fake revoke sites phish users",
    "lede": "The revoke flow needs a transaction; the attacker reverses its meaning in the UI so the signed call is an approval to them.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A fake revoke site shows your approvals and asks you to 'revoke' by connecting and signing a transaction or message that actually grants the attacker an allowance or asks for your seed phrase."
      },
      {
        "b": "Why it happens.",
        "t": "The user signed what the fake revoke site called a revoke and it was an approval to the attacker."
      },
      {
        "b": "What to do.",
        "t": "Navigate to a known revoke tool directly instead of a link from chat or search ads."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The revoke flow needs a transaction; the attacker reverses its meaning in the UI so the signed call is an approval to them."
        ],
        "code": {
          "lines": [
            "real revoke: approve(spender, 0) or setApprovalForAll(op, false)",
            "// fake: the signed tx is approve(attacker, max) or a seed prompt",
            "// verify decoded calldata in the wallet"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user signed what the fake revoke site called a revoke and it was an approval to the attacker.",
          "The fake site asked for a seed phrase to 'verify ownership' for the revoke.",
          "The revoke site was a lookalike domain of a known tool."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Navigate to a known revoke tool directly instead of a link from chat or search ads.",
          "Check the wallet's decoded call shows zero allowance for the right spender.",
          "Never type a seed phrase on a revoke site."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do fake revoke sites phish users?",
        "a": "A fake revoke site shows your approvals and asks you to 'revoke' by connecting and signing a transaction or message that actually grants the attacker an allowance or asks for your seed phrase. Use a reputable revoke tool you navigate to directly, check the transaction shows approve(spender, 0) for the right spender, and never enter a seed phrase into a revoke site."
      },
      {
        "q": "What does a real revoke look like?",
        "a": "An approve call with amount zero or setApprovalForAll with false for the spender."
      },
      {
        "q": "Do revoke sites need my seed?",
        "a": "No, a legitimate revoke site only needs a wallet connection and a signed transaction."
      },
      {
        "q": "Should I revoke from the original app?",
        "a": "Yes, revoking from the original app is the safest if it supports it."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-phishing-seed-qr-code-scanner.html",
        "t": "Is it safe to scan a QR code with my hardware wallet's camera?",
        "d": "Scanning a QR code with an air-gapped hardware wallet (Keystone, SafePal etc.) is safe when the QR is a transaction generated by your own…"
      },
      {
        "h": "/qa/crypto-scam-overpayment-refund-usdt.html",
        "t": "Someone sent me more USDT than agreed and asks me to send the difference back — scam?",
        "d": "Yes, this is an overpayment scam: the 'transfer' is fake (a screenshot or spoofed notice) or reversible, or the crypto came from a stolen…"
      }
    ]
  },
  {
    "slug": "crypto-sec-delegatecall-scam-token-router",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "Why do scam tokens ask for an approval to a router that uses delegatecall?",
    "shortQ": "An approval lets a spender call transferFrom on your tokens, and a router that uses delegatecall can execute code in its own context that interacts with other contracts you have approved; a malicious router can call any approved token's transferFrom using your allowance. Approve only verified routers with exact amounts, and check whether the spender is an audited contract.",
    "title": "Delegatecall Router Scam Approval Risk | AutoCat",
    "desc": "An approval lets a spender call transferFrom on your tokens, and a router that uses delegatecall can execute code in its own context that interacts with other contracts you have approved; a malicious…",
    "keywords": "crypto sec delegatecall scam token, security · drainers & phishing, why do scam tokens ask for an approval to a router that uses delegatecall",
    "lede": "The approval is a general permission tied to the spender's code, so if that code can be made to call token contracts it can use every allowance you gave it.",
    "short": [
      {
        "b": "In short.",
        "t": "An approval lets a spender call transferFrom on your tokens, and a router that uses delegatecall can execute code in its own context that interacts with other contracts you have approved; a malicious router can call any approved token's transferFrom using your allowance."
      },
      {
        "b": "Usual trigger.",
        "t": "The user approved an unknown router and it spent tokens from another approval."
      },
      {
        "b": "How to resolve it.",
        "t": "Approve exact amounts to verified routers only."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The approval is a general permission tied to the spender's code, so if that code can be made to call token contracts it can use every allowance you gave it."
        ],
        "code": {
          "lines": [
            "// approval danger surface",
            "token.approve(spender, amount) -> spender can call transferFrom",
            "delegatecall in router -> runs code with router's permissions",
            "// use exact approval, verified spender"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user approved an unknown router and it spent tokens from another approval.",
          "The router's code could call arbitrary contracts and used the user's permissions.",
          "The app asked for an unlimited approval to a newly deployed router."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Approve exact amounts to verified routers only.",
          "Check the spender's contract source and age before approving.",
          "Revoke unused approvals to routers you no longer use."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do scam tokens ask for an approval to a router that uses delegatecall?",
        "a": "An approval lets a spender call transferFrom on your tokens, and a router that uses delegatecall can execute code in its own context that interacts with other contracts you have approved; a malicious router can call any approved token's transferFrom using your allowance. Approve only verified routers with exact amounts, and check whether the spender is an audited contract."
      },
      {
        "q": "Does approving one token expose others?",
        "a": "Only if you also approved other tokens to the same malicious spender."
      },
      {
        "q": "Is an audited router safe?",
        "a": "Audits reduce but do not eliminate risk; exact approvals limit the damage."
      },
      {
        "q": "Can delegatecall be stopped?",
        "a": "You cannot stop the spender's code once approved; you can only limit the allowance."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-fake-staking-platform-withdrawal-fee.html",
        "t": "My staking platform says I must pay a fee or tax before withdrawing — is this a scam?",
        "d": "Yes. A real staking protocol pays yield from issuance or fees and never asks you to send more money to unlock your own balance; a platform…"
      },
      {
        "h": "/qa/crypto-scam-cloud-mining-daily-returns.html",
        "t": "Is a cloud mining contract that promises daily returns a scam?",
        "d": "Most offers advertising guaranteed daily cloud-mining income are scams or loss-making schemes: real mining revenue varies with hash price,…"
      }
    ]
  },
  {
    "slug": "crypto-sec-liquidity-lock-audit-scam",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "What do 'audit passed' and 'liquidity locked' badges actually prove in a new token scam?",
    "shortQ": "An audit badge only means some auditor reviewed a specific commit and found issues, and a liquidity lock only means the LP tokens are locked in a contract that may still have a withdraw or migration function; scammers can fake badges or change the code after the audit. Verify the audit report covers the deployed bytecode, check the lock's contract and who holds its keys, and treat the badges as weak signals.",
    "title": "Audit and Liquidity Lock Badges: What They Prove | AutoCat",
    "desc": "An audit badge only means some auditor reviewed a specific commit and found issues, and a liquidity lock only means the LP tokens are locked in a contract that may still have a withdraw or migration…",
    "keywords": "crypto sec liquidity lock audit, security · drainers & phishing, what do 'audit passed' and 'liquidity locked' badges actually prove in a new token scam",
    "lede": "Badges are claims about a snapshot of code and a lock contract, and both can be gamed unless you check the details yourself.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An audit badge only means some auditor reviewed a specific commit and found issues, and a liquidity lock only means the LP tokens are locked in a contract that may still have a withdraw or migration function; scammers can fake badges or change the code after the audit."
      },
      {
        "b": "Common trigger.",
        "t": "The token's deployed code differed from the audited commit and the audit badge was misleading."
      },
      {
        "b": "What fixes it.",
        "t": "Match the audit report to the deployed contract and check the commit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Badges are claims about a snapshot of code and a lock contract, and both can be gamed unless you check the details yourself."
        ],
        "code": {
          "lines": [
            "verify: audit report link + deployed contract address match",
            "lock: read lock contract, beneficiary, unlock time, owner privileges",
            "// bytecode hash may differ from audited commit"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token's deployed code differed from the audited commit and the audit badge was misleading.",
          "The liquidity lock contract had an owner who could withdraw the LP tokens.",
          "The audit report was a generic template for a different project."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Match the audit report to the deployed contract and check the commit.",
          "Read the liquidity lock contract for admin withdraw functions and ownership.",
          "Do not rely on badges alone for a new or unlisted token."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do 'audit passed' and 'liquidity locked' badges actually prove in a new token scam?",
        "a": "An audit badge only means some auditor reviewed a specific commit and found issues, and a liquidity lock only means the LP tokens are locked in a contract that may still have a withdraw or migration function; scammers can fake badges or change the code after the audit. Verify the audit report covers the deployed bytecode, check the lock's contract and who holds its keys, and treat the badges as weak signals."
      },
      {
        "q": "Are audits useless?",
        "a": "No, they raise the bar, but only if the audited code matches the deployed code."
      },
      {
        "q": "What is a real liquidity lock?",
        "a": "LP tokens held by a contract or time-lock with no owner path to withdraw them early."
      },
      {
        "q": "Can a lock be bypassed?",
        "a": "Yes, if the lock contract is upgradeable or has an owner privilege."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-phishing-x-twitter-impersonation-support.html",
        "t": "How do I spot fake support accounts on X (Twitter) for crypto wallets?",
        "d": "Fake 'support' accounts on X reply to complaints with similar names/handles (extra letters, swapped characters), logos and urgency, then…"
      },
      {
        "h": "/qa/crypto-phishing-fake-firmware-update-popup.html",
        "t": "What should I do if a website or popup says my hardware wallet needs a firmware update?",
        "d": "Websites, popups or emails claiming your Ledger/Trezor needs an 'urgent firmware update' to continue are phishing. Firmware updates are…"
      }
    ]
  },
  {
    "slug": "crypto-sec-hacked-x-account-drainer-links",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do hacked social media accounts promote wallet drainers?",
    "shortQ": "Attackers take over X or Telegram accounts of projects or influencers and post fake airdrops, migrations or urgent announcements with a link to a drainer site, relying on the account's followers to trust the post. Verify announcements against the project's website or another official channel, and never connect or sign from a social post link.",
    "title": "Hacked X Accounts Promoting Drainers | AutoCat",
    "desc": "Attackers take over X or Telegram accounts of projects or influencers and post fake airdrops, migrations or urgent announcements with a link to a drainer site, relying on the account's followers to…",
    "keywords": "crypto sec hacked x account, security · drainers & phishing, how do hacked social media accounts promote wallet drainers",
    "lede": "A compromised official account carries the project's reputation, so a consistent-looking post is the lure for a malicious link.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Attackers take over X or Telegram accounts of projects or influencers and post fake airdrops, migrations or urgent announcements with a link to a drainer site, relying on the account's followers to trust the post."
      },
      {
        "b": "Most common cause.",
        "t": "A hacked project account posted a fake airdrop and followers lost funds."
      },
      {
        "b": "The fix.",
        "t": "Cross-check announcements with the project's website and other channels."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "A compromised official account carries the project's reputation, so a consistent-looking post is the lure for a malicious link."
        ],
        "code": {
          "lines": [
            "compromised account -> fake announcement + link",
            "// verify on official website, second channel, or known team members",
            "// do not sign from social links"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A hacked project account posted a fake airdrop and followers lost funds.",
          "The attacker deleted the old posts and posted a single urgent announcement.",
          "The link led to a clone site that asked to sign a permit."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Cross-check announcements with the project's website and other channels.",
          "Be suspicious of sudden airdrops or migrations posted by any account.",
          "Do not connect a wallet from a social media link."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do hacked social media accounts promote wallet drainers?",
        "a": "Attackers take over X or Telegram accounts of projects or influencers and post fake airdrops, migrations or urgent announcements with a link to a drainer site, relying on the account's followers to trust the post. Verify announcements against the project's website or another official channel, and never connect or sign from a social post link."
      },
      {
        "q": "How do I know the account is hacked?",
        "a": "Sudden style changes, deleted posts or gap in activity can be signs; cross-check the official site."
      },
      {
        "q": "What do the attackers gain?",
        "a": "They earn fees from a drainer kit's share and take the stolen funds from victims."
      },
      {
        "q": "Can I report the post?",
        "a": "Yes, report it to the platform and warn the project's other channels."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-phishing-google-ads-fake-site.html",
        "t": "Are Google search ads for crypto sites safe to click?",
        "d": "Paid search ads for wallets, exchanges, bridges and DeFi protocols are a frequent source of phishing: scammers buy ads (or hijack accounts)…"
      },
      {
        "h": "/qa/crypto-pig-butchering-romance-investment-scam.html",
        "t": "What is a pig-butchering crypto scam, and what are the warning signs?",
        "d": "Pig butchering is a long-running investment scam: a stranger builds trust over dating apps, social media or a wrong-number text, introduces…"
      }
    ]
  },
  {
    "slug": "crypto-sec-calendar-invite-phishing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "Can calendar invites be used for crypto phishing?",
    "shortQ": "A calendar invite from an unknown sender can carry a phishing link or a meeting request that leads to a fake video call page which asks you to connect a wallet or install software, and because the invite appears in your calendar it can look more trustworthy than an email. Do not click links in unexpected invites and do not install anything from a meeting page.",
    "title": "Calendar Invite Phishing for Crypto Users | AutoCat",
    "desc": "A calendar invite from an unknown sender can carry a phishing link or a meeting request that leads to a fake video call page which asks you to connect a wallet or install software, and because the…",
    "keywords": "crypto sec calendar invite phishing, security · drainers & phishing, can calendar invites be used for crypto phishing",
    "lede": "Calendar invites are delivered into a trusted app and often bypass email filters, which makes the embedded link more convincing.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A calendar invite from an unknown sender can carry a phishing link or a meeting request that leads to a fake video call page which asks you to connect a wallet or install software, and because the invite appears in your calendar it can look more trustworthy than an email."
      },
      {
        "b": "Why it happens.",
        "t": "An unexpected invite led to a fake meeting page with a wallet connection request."
      },
      {
        "b": "What to do.",
        "t": "Do not click links or install apps from unexpected calendar invites."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Calendar invites are delivered into a trusted app and often bypass email filters, which makes the embedded link more convincing."
        ],
        "code": {
          "lines": [
            "invite from unknown sender -> link in description",
            "fake meeting page -> connect wallet / install app",
            "// verify the organizer via a known channel before clicking"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An unexpected invite led to a fake meeting page with a wallet connection request.",
          "The invite link downloaded a meeting app that was malware.",
          "The organizer's email address was a lookalike domain."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Do not click links or install apps from unexpected calendar invites.",
          "Verify the organizer through a known channel.",
          "Report and delete the invite."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can calendar invites be used for crypto phishing?",
        "a": "A calendar invite from an unknown sender can carry a phishing link or a meeting request that leads to a fake video call page which asks you to connect a wallet or install software, and because the invite appears in your calendar it can look more trustworthy than an email. Do not click links in unexpected invites and do not install anything from a meeting page."
      },
      {
        "q": "Does a meeting page need a wallet?",
        "a": "No legitimate video meeting asks you to connect a crypto wallet."
      },
      {
        "q": "Can the invite spam my calendar?",
        "a": "Yes, a common trick is the invite containing the phishing details in the description."
      },
      {
        "q": "What if I clicked?",
        "a": "Do not install anything, close the page, and check your device if you did."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-phishing-x-twitter-impersonation-support.html",
        "t": "How do I spot fake support accounts on X (Twitter) for crypto wallets?",
        "d": "Fake 'support' accounts on X reply to complaints with similar names/handles (extra letters, swapped characters), logos and urgency, then…"
      },
      {
        "h": "/qa/crypto-scam-overpayment-refund-usdt.html",
        "t": "Someone sent me more USDT than agreed and asks me to send the difference back — scam?",
        "d": "Yes, this is an overpayment scam: the 'transfer' is fake (a screenshot or spoofed notice) or reversible, or the crypto came from a stolen…"
      }
    ]
  },
  {
    "slug": "crypto-sec-fake-docusign-signature-phish",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do fake document-signing requests target crypto users?",
    "shortQ": "Attackers send emails that look like e-signature or invoice requests with a link to a fake document portal that asks you to sign in or connect a wallet; the page either harvests credentials or triggers a malicious signature request. Check the sender's actual address and the domain of the link, and never sign a crypto transaction from a document portal.",
    "title": "Fake e-Signature Requests: Crypto Phishing | AutoCat",
    "desc": "Attackers send emails that look like e-signature or invoice requests with a link to a fake document portal that asks you to sign in or connect a wallet; the page either harvests credentials or…",
    "keywords": "crypto sec fake docusign signature, security · drainers & phishing, how do fake document-signing requests target crypto users",
    "lede": "The e-signature theme explains why you would click a link and enter credentials or sign, which is the hook for the phishing page.",
    "short": [
      {
        "b": "In short.",
        "t": "Attackers send emails that look like e-signature or invoice requests with a link to a fake document portal that asks you to sign in or connect a wallet; the page either harvests credentials or triggers a malicious signature request."
      },
      {
        "b": "Usual trigger.",
        "t": "The fake docu-sign page asked the user to connect a wallet to sign."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the sender address and link domain carefully."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The e-signature theme explains why you would click a link and enter credentials or sign, which is the hook for the phishing page."
        ],
        "code": {
          "lines": [
            "email: 'document ready to sign' -> link -> fake portal",
            "// checks: sender domain, real URL, do not sign tx",
            "// verify document via a known contact"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The fake docu-sign page asked the user to connect a wallet to sign.",
          "The sender address looked similar to a partner's domain with one letter changed.",
          "The user entered their exchange password on a phishing portal."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the sender address and link domain carefully.",
          "Confirm the document with the sender through a known channel.",
          "Never connect a wallet or sign a transaction to sign a document."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do fake document-signing requests target crypto users?",
        "a": "Attackers send emails that look like e-signature or invoice requests with a link to a fake document portal that asks you to sign in or connect a wallet; the page either harvests credentials or triggers a malicious signature request. Check the sender's actual address and the domain of the link, and never sign a crypto transaction from a document portal."
      },
      {
        "q": "Do real e-sign services ask for a wallet?",
        "a": "No, they use email and passwords or a link; wallet connection is a red flag."
      },
      {
        "q": "What if I entered a password?",
        "a": "Change it immediately, enable 2FA and check the account for unauthorized activity."
      },
      {
        "q": "Can the link be safe if the email looks right?",
        "a": "Lookalike domains make email detection hard, so type the e-sign site's domain directly."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-scam-remote-access-screen-share-security.html",
        "t": "A 'security team' asked me to install AnyDesk or share my screen to fix my exchange — is that a scam?",
        "d": "Yes: no exchange, bank or wallet support asks you to install remote-access software such as AnyDesk, TeamViewer or QuickSupport, or to…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-sec-fake-job-interview-phishing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do fake job offers and interviews target crypto users?",
    "shortQ": "A fake recruiter offers a job and asks you to install a 'company app' or complete a coding task that contains malware or a seed-stealing prompt, or pays you in tokens that need a wallet approval to unlock. Verify the company and the recruiter, never install unverified software for an interview, and never import a wallet or enter a seed for a task.",
    "title": "Fake Crypto Job Offer Phishing | AutoCat",
    "desc": "A fake recruiter offers a job and asks you to install a 'company app' or complete a coding task that contains malware or a seed-stealing prompt, or pays you in tokens that need a wallet approval to…",
    "keywords": "crypto sec fake job interview, security · drainers & phishing, how do fake job offers and interviews target crypto users",
    "lede": "The job context is social engineering to get you to install software or sign something, because the request feels legitimate.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A fake recruiter offers a job and asks you to install a 'company app' or complete a coding task that contains malware or a seed-stealing prompt, or pays you in tokens that need a wallet approval to unlock."
      },
      {
        "b": "Common trigger.",
        "t": "The 'interview' required installing a chat app that was infostealer malware."
      },
      {
        "b": "What fixes it.",
        "t": "Verify the recruiter and company through official channels."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The job context is social engineering to get you to install software or sign something, because the request feels legitimate."
        ],
        "code": {
          "lines": [
            "recruiter -> 'install this app' or 'complete task'",
            "malware or malicious approval request",
            "// verify company domain and recruiter on official channels"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The 'interview' required installing a chat app that was infostealer malware.",
          "The signing bonus was a token that required approving a contract to claim.",
          "The recruiter's email domain was a lookalike of the company's real domain."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the recruiter and company through official channels.",
          "Never install unverified apps for an interview or coding task.",
          "Do not connect or import a wallet to receive a job payment."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do fake job offers and interviews target crypto users?",
        "a": "A fake recruiter offers a job and asks you to install a 'company app' or complete a coding task that contains malware or a seed-stealing prompt, or pays you in tokens that need a wallet approval to unlock. Verify the company and the recruiter, never install unverified software for an interview, and never import a wallet or enter a seed for a task."
      },
      {
        "q": "Is a coding task normal?",
        "a": "Tasks are normal, but they should run in a sandbox and not install random packages that access your wallet."
      },
      {
        "q": "What is the most common malware?",
        "a": "Infostealers delivered as fake apps that target browser wallet data and keys."
      },
      {
        "q": "What if I installed it?",
        "a": "Disconnect the device, move funds from another device and reinstall the OS."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-pig-butchering-romance-investment-scam.html",
        "t": "What is a pig-butchering crypto scam, and what are the warning signs?",
        "d": "Pig butchering is a long-running investment scam: a stranger builds trust over dating apps, social media or a wrong-number text, introduces…"
      },
      {
        "h": "/qa/crypto-phishing-google-ads-fake-site.html",
        "t": "Are Google search ads for crypto sites safe to click?",
        "d": "Paid search ads for wallets, exchanges, bridges and DeFi protocols are a frequent source of phishing: scammers buy ads (or hijack accounts)…"
      }
    ]
  },
  {
    "slug": "crypto-sec-otp-bot-brute-force",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do OTP bots brute force one-time codes?",
    "shortQ": "An OTP bot calls the victim posing as support and asks for the code while an automated system tries codes on the real login page, or uses a phishing page that relays the code in real time; because codes are short and valid for minutes, repeated tries can succeed. Never read a one-time code to anyone, and a real support agent will never ask for it.",
    "title": "OTP Bots: Brute-Forcing 2FA Codes | AutoCat",
    "desc": "An OTP bot calls the victim posing as support and asks for the code while an automated system tries codes on the real login page, or uses a phishing page that relays the code in real time; because…",
    "keywords": "crypto sec otp bot brute, security · drainers & phishing, how do otp bots brute force one-time codes",
    "lede": "The bot combines social engineering with automated retries to defeat SMS or authenticator codes that are not tied to a specific action.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An OTP bot calls the victim posing as support and asks for the code while an automated system tries codes on the real login page, or uses a phishing page that relays the code in real time; because codes are short and valid for minutes, repeated tries can succeed."
      },
      {
        "b": "Most common cause.",
        "t": "The user read a code to a caller posing as exchange support and the withdrawal went through."
      },
      {
        "b": "The fix.",
        "t": "Never share a one-time code with anyone, even support."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The bot combines social engineering with automated retries to defeat SMS or authenticator codes that are not tied to a specific action."
        ],
        "code": {
          "lines": [
            "phishing page / fake support call -> victim enters code -> bot uses it in real time",
            "// defense: never share OTP, use phishing-resistant passkeys",
            "// app-based 2FA with number matching"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user read a code to a caller posing as exchange support and the withdrawal went through.",
          "The phishing page relayed the OTP to the real site and the login succeeded.",
          "The user's SMS code was valid long enough for the bot to retry."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Never share a one-time code with anyone, even support.",
          "Use app-based 2FA or hardware keys, which resist OTP phishing.",
          "Hang up and call back on the official number if contacted by 'support'."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do OTP bots brute force one-time codes?",
        "a": "An OTP bot calls the victim posing as support and asks for the code while an automated system tries codes on the real login page, or uses a phishing page that relays the code in real time; because codes are short and valid for minutes, repeated tries can succeed. Never read a one-time code to anyone, and a real support agent will never ask for it."
      },
      {
        "q": "Does the exchange support always ask for codes?",
        "a": "No, legitimate exchange support never asks for a one-time code from a customer."
      },
      {
        "q": "Is an authenticator app code safe from bots?",
        "a": "It is harder but a real-time phishing relay can still capture it; passkeys are stronger."
      },
      {
        "q": "What is number matching?",
        "a": "A 2FA prompt that shows a number in your app to match, which blocks push-flood attacks."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-scam-whatsapp-telegram-vip-signal-group.html",
        "t": "Is a WhatsApp or Telegram 'VIP signal group' with a paid trading group a scam?",
        "d": "Most paid 'VIP signal' groups are pump-and-dump or subscription traps: admins buy before posting a call, members' buying pushes the price…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      }
    ]
  },
  {
    "slug": "crypto-sec-sim-swap-sms-otp",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "What is a SIM swap and how does it bypass SMS codes?",
    "shortQ": "In a SIM swap, an attacker convinces the mobile carrier to port your phone number to their SIM, so SMS codes and password resets go to their device and SMS-based 2FA is effectively bypassed. Protect against it with a carrier port-out PIN, app-based or hardware 2FA on exchanges, and by moving critical accounts away from SMS.",
    "title": "SIM Swap Attack and SMS 2FA Bypass | AutoCat",
    "desc": "In a SIM swap, an attacker convinces the mobile carrier to port your phone number to their SIM, so SMS codes and password resets go to their device and SMS-based 2FA is effectively bypassed.",
    "keywords": "crypto sec sim swap sms, security · drainers & phishing, what is a sim swap and how does it bypass sms codes",
    "lede": "The phone number, which SMS 2FA treats as a secret, moves to the attacker's SIM so they receive the codes and reset messages.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "In a SIM swap, an attacker convinces the mobile carrier to port your phone number to their SIM, so SMS codes and password resets go to their device and SMS-based 2FA is effectively bypassed."
      },
      {
        "b": "Why it happens.",
        "t": "The attacker ported the user's number and received the exchange SMS codes."
      },
      {
        "b": "What to do.",
        "t": "Set a carrier port-out PIN and a number lock where available."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The phone number, which SMS 2FA treats as a secret, moves to the attacker's SIM so they receive the codes and reset messages."
        ],
        "code": {
          "lines": [
            "attacker: port out number via carrier social engineering",
            "victim: SMS OTP now arrives on attacker SIM",
            "// defenses: carrier PIN, authenticator app, hardware key"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The attacker ported the user's number and received the exchange SMS codes.",
          "The carrier allowed the port with only the last four digits of an ID.",
          "The user had SMS-only 2FA on the exchange and lost funds in a sim swap."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set a carrier port-out PIN and a number lock where available.",
          "Replace SMS 2FA with an authenticator app or hardware key on exchanges and email.",
          "Watch for sudden loss of cellular service as a warning sign."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a SIM swap and how does it bypass SMS codes?",
        "a": "In a SIM swap, an attacker convinces the mobile carrier to port your phone number to their SIM, so SMS codes and password resets go to their device and SMS-based 2FA is effectively bypassed. Protect against it with a carrier port-out PIN, app-based or hardware 2FA on exchanges, and by moving critical accounts away from SMS."
      },
      {
        "q": "Is SMS 2FA better than nothing?",
        "a": "Yes, but it is the weakest second factor for crypto accounts because of SIM swaps."
      },
      {
        "q": "Does a carrier PIN stop it?",
        "a": "It makes porting harder but carrier employees can still be socially engineered."
      },
      {
        "q": "What is the best 2FA?",
        "a": "A hardware security key or passkey with number-matching prompts."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-scam-cloud-mining-daily-returns.html",
        "t": "Is a cloud mining contract that promises daily returns a scam?",
        "d": "Most offers advertising guaranteed daily cloud-mining income are scams or loss-making schemes: real mining revenue varies with hash price,…"
      },
      {
        "h": "/qa/crypto-scam-escrow-service-third-party.html",
        "t": "A trader in Telegram suggests a 'trusted escrow' middleman — is that safe?",
        "d": "Almost never: in a private crypto deal the 'trusted escrow' is usually the scammer's second account or a fake site they control, so the…"
      }
    ]
  },
  {
    "slug": "crypto-sec-fake-wallet-mobile-app",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do fake wallet apps on mobile app stores drain funds?",
    "shortQ": "Fake wallet apps copy the branding of a real wallet and either steal the seed phrase when you enter it or show fake balances and ask for deposits to 'verify' or 'unlock' an account. Install only through the official link on the wallet's website, check the developer name and review the app's requested permissions, and never import a seed into an app you found by search.",
    "title": "Fake Wallet Apps in App Stores | AutoCat",
    "desc": "Fake wallet apps copy the branding of a real wallet and either steal the seed phrase when you enter it or show fake balances and ask for deposits to 'verify' or 'unlock' an account.",
    "keywords": "crypto sec fake wallet mobile, security · drainers & phishing, how do fake wallet apps on mobile app stores drain funds",
    "lede": "The app store listing can look legitimate, but the app's code and developer are what decide whether your seed and funds are safe.",
    "short": [
      {
        "b": "In short.",
        "t": "Fake wallet apps copy the branding of a real wallet and either steal the seed phrase when you enter it or show fake balances and ask for deposits to 'verify' or 'unlock' an account."
      },
      {
        "b": "Usual trigger.",
        "t": "The user downloaded a lookalike wallet app from the store and entered the seed phrase."
      },
      {
        "b": "How to resolve it.",
        "t": "Use the official link on the wallet's site to find the app store listing."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The app store listing can look legitimate, but the app's code and developer are what decide whether your seed and funds are safe."
        ],
        "code": {
          "lines": [
            "verify: official site link -> store listing -> developer name",
            "// fake app: asks seed on first launch, fake balance",
            "// never 'verify' by depositing funds"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user downloaded a lookalike wallet app from the store and entered the seed phrase.",
          "The app showed a fake balance and asked for a deposit to unlock withdrawals.",
          "The developer name differed from the official wallet company."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the official link on the wallet's site to find the app store listing.",
          "Check the developer name and app permissions before installing.",
          "Never deposit funds to verify or unlock a wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do fake wallet apps on mobile app stores drain funds?",
        "a": "Fake wallet apps copy the branding of a real wallet and either steal the seed phrase when you enter it or show fake balances and ask for deposits to 'verify' or 'unlock' an account. Install only through the official link on the wallet's website, check the developer name and review the app's requested permissions, and never import a seed into an app you found by search."
      },
      {
        "q": "Can I trust app store search results?",
        "a": "Not blindly; clone apps have appeared in search results under similar names."
      },
      {
        "q": "What does a real wallet ask for on install?",
        "a": "A new seed generation or an import; it never asks for funds to unlock."
      },
      {
        "q": "What if I entered my seed?",
        "a": "Move your funds immediately using a clean device to a new seed."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-pig-butchering-romance-investment-scam.html",
        "t": "What is a pig-butchering crypto scam, and what are the warning signs?",
        "d": "Pig butchering is a long-running investment scam: a stranger builds trust over dating apps, social media or a wrong-number text, introduces…"
      },
      {
        "h": "/qa/crypto-scam-bitcoin-atm-payment.html",
        "t": "Someone told me to pay at a Bitcoin ATM to fix my account — is that a scam?",
        "d": "Yes: no exchange, bank, tax office or government agency ever asks you to deposit cash at a Bitcoin ATM, and a scammer who directs you to a…"
      }
    ]
  },
  {
    "slug": "crypto-sec-fake-hardware-wallet-site-seed",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do fake hardware wallet websites ship tampered devices?",
    "shortQ": "A fake reseller or website buys a real hardware wallet, pre-initialises it with a seed the attacker knows, reseals the box and sells it, so the buyer uses a wallet whose seed is known to the attacker. Buy directly from the official manufacturer, and if a device arrives with a pre-written recovery phrase or a scratch card seed, never use it; initialise the device yourself.",
    "title": "Fake Hardware Wallet Sites and Tampered Seeds | AutoCat",
    "desc": "A fake reseller or website buys a real hardware wallet, pre-initialises it with a seed the attacker knows, reseals the box and sells it, so the buyer uses a wallet whose seed is known to the attacker.",
    "keywords": "crypto sec fake hardware wallet, security · drainers & phishing, how do fake hardware wallet websites ship tampered devices",
    "lede": "The device is real, but a seed created by someone else means that person has the key, so the hardware wallet's security is bypassed.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A fake reseller or website buys a real hardware wallet, pre-initialises it with a seed the attacker knows, reseals the box and sells it, so the buyer uses a wallet whose seed is known to the attacker."
      },
      {
        "b": "Common trigger.",
        "t": "The reseller device came with a seed phrase card and was a scam."
      },
      {
        "b": "What fixes it.",
        "t": "Buy hardware wallets only from the manufacturer or an authorized reseller."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The device is real, but a seed created by someone else means that person has the key, so the hardware wallet's security is bypassed."
        ],
        "code": {
          "lines": [
            "// rule: you must generate the seed on device",
            "reject: pre-filled seed card, scratch-off phrase, device not in factory state",
            "// verify device integrity via official app"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The reseller device came with a seed phrase card and was a scam.",
          "The device arrived pre-initialised and the user used it anyway.",
          "The device was bought from an unofficial marketplace at a discount."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Buy hardware wallets only from the manufacturer or an authorized reseller.",
          "Generate the seed yourself and never use a pre-written phrase.",
          "Check the device's integrity with the manufacturer's official app."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do fake hardware wallet websites ship tampered devices?",
        "a": "A fake reseller or website buys a real hardware wallet, pre-initialises it with a seed the attacker knows, reseals the box and sells it, so the buyer uses a wallet whose seed is known to the attacker. Buy directly from the official manufacturer, and if a device arrives with a pre-written recovery phrase or a scratch card seed, never use it; initialise the device yourself."
      },
      {
        "q": "Can a hardware wallet be tampered?",
        "a": "Physical tampering is hard on good devices but the pre-seeded device trick bypasses it entirely."
      },
      {
        "q": "What if the box seal is broken?",
        "a": "Do not use it; return it to the manufacturer or the reseller and get a replacement."
      },
      {
        "q": "Does the scratch card seed ever come with a real device?",
        "a": "Legitimate devices let you generate the seed during setup; a printed seed is a red flag."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-scam-collateral-loan-insurance-deposit.html",
        "t": "A crypto loan platform says I must pay an insurance deposit first — is it a scam?",
        "d": "Yes: a legitimate crypto-backed lender takes your collateral into an audited contract or regulated venue and never asks for an upfront…"
      },
      {
        "h": "/qa/crypto-phishing-x-twitter-impersonation-support.html",
        "t": "How do I spot fake support accounts on X (Twitter) for crypto wallets?",
        "d": "Fake 'support' accounts on X reply to complaints with similar names/handles (extra letters, swapped characters), logos and urgency, then…"
      }
    ]
  },
  {
    "slug": "crypto-sec-infostealer-browser-wallet-data",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "What does an infostealer steal from a crypto user's computer?",
    "shortQ": "An infostealer copies browser data such as saved passwords, cookies, extension storage, wallet files and clipboard contents, and some capture screenshots or keystrokes, which can expose seeds, private keys and session tokens. Keep seeds off internet-connected machines, use a hardware wallet, keep browsers and extensions updated, and remove any extension you did not intentionally install.",
    "title": "Infostealer Malware and Crypto Wallets | AutoCat",
    "desc": "An infostealer copies browser data such as saved passwords, cookies, extension storage, wallet files and clipboard contents, and some capture screenshots or keystrokes, which can expose seeds,…",
    "keywords": "crypto sec infostealer browser wallet, security · drainers & phishing, what does an infostealer steal from a crypto user's computer",
    "lede": "The malware targets the places where crypto credentials live on a computer: browser profiles, wallet extensions and clipboard.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An infostealer copies browser data such as saved passwords, cookies, extension storage, wallet files and clipboard contents, and some capture screenshots or keystrokes, which can expose seeds, private keys and session tokens."
      },
      {
        "b": "Most common cause.",
        "t": "The user saved a seed phrase in browser notes and the infostealer took it."
      },
      {
        "b": "The fix.",
        "t": "Never store seed phrases or keys on an internet-connected machine."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The malware targets the places where crypto credentials live on a computer: browser profiles, wallet extensions and clipboard."
        ],
        "code": {
          "lines": [
            "// targeted",
            "browser login data, cookies, local extension storage",
            "wallet files, clipboard, notes, screenshots",
            "// defense: hardware wallet, seed offline, least extensions"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user saved a seed phrase in browser notes and the infostealer took it.",
          "A cracked software installer carried the stealer and it grabbed wallet extension data.",
          "The clipboard was monitored and a copied address was replaced."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Never store seed phrases or keys on an internet-connected machine.",
          "Use a hardware wallet and verify transactions on its screen.",
          "Install software only from official sources and audit browser extensions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does an infostealer steal from a crypto user's computer?",
        "a": "An infostealer copies browser data such as saved passwords, cookies, extension storage, wallet files and clipboard contents, and some capture screenshots or keystrokes, which can expose seeds, private keys and session tokens. Keep seeds off internet-connected machines, use a hardware wallet, keep browsers and extensions updated, and remove any extension you did not intentionally install."
      },
      {
        "q": "How do you know you were infected?",
        "a": "Often there are no clear signs until funds move; some stealers show crash reports or new processes."
      },
      {
        "q": "Does antivirus stop it?",
        "a": "Antivirus catches many stealers but new variants bypass it, so behavior matters more."
      },
      {
        "q": "What should I do after infection?",
        "a": "Assume keys on the device are compromised, move funds from a clean machine and reset the OS."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-scam-youtube-giveaway-doubling.html",
        "t": "Is a YouTube livestream crypto giveaway that doubles my BTC real?",
        "d": "No: fake giveaways impersonate Elon Musk, exchanges or a live event with a countdown, a QR code and a promise to send back twice what you…"
      },
      {
        "h": "/qa/crypto-phishing-telegram-bot-wallet-connect.html",
        "t": "Is it safe to connect my wallet through a Telegram bot?",
        "d": "Most 'wallet' or 'airdrop' Telegram bots that ask you to connect a wallet via WalletConnect, import a seed phrase or send funds to claim…"
      }
    ]
  },
  {
    "slug": "crypto-sec-lumma-stealer-crypto-targets",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "What does the Lumma stealer target on a crypto user's machine?",
    "shortQ": "Lumma is an infostealer sold as a service that targets browser saved passwords, cookies, crypto wallet extension data, file grepping for seed and key patterns, and sometimes clipboard monitoring. It spreads through fake websites, cracked software and malicious installers, so the defense is a hardware wallet, not keeping seeds on the PC, and careful downloading.",
    "title": "Lumma Stealer: Crypto Targets | AutoCat",
    "desc": "Lumma is an infostealer sold as a service that targets browser saved passwords, cookies, crypto wallet extension data, file grepping for seed and key patterns, and sometimes clipboard monitoring.",
    "keywords": "crypto sec lumma stealer crypto, security · drainers & phishing, what does the lumma stealer target on a crypto user's machine",
    "lede": "Lumma is one of several stealer families whose capability is to exfiltrate the browser and file data where crypto credentials are stored.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Lumma is an infostealer sold as a service that targets browser saved passwords, cookies, crypto wallet extension data, file grepping for seed and key patterns, and sometimes clipboard monitoring."
      },
      {
        "b": "Why it happens.",
        "t": "The user installed a cracked app from a video tutorial and the stealer ran."
      },
      {
        "b": "What to do.",
        "t": "Keep seeds offline and use a hardware wallet for signing."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Lumma is one of several stealer families whose capability is to exfiltrate the browser and file data where crypto credentials are stored."
        ],
        "code": {
          "lines": [
            "// skills included",
            "browser data, crypto extensions, file grabber, clipboard",
            "// distribution: fake downloads, cracked apps, phishing",
            "// defense: hardware wallet, offline seed, scan downloads"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user installed a cracked app from a video tutorial and the stealer ran.",
          "The stealer found a seed phrase saved in a text file on the desktop.",
          "A malicious download from a search ad installed the stealer."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep seeds offline and use a hardware wallet for signing.",
          "Avoid cracked software and downloads from unofficial sites.",
          "Run a reputable scanner and check for stealer indicators after risky installs."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the Lumma stealer target on a crypto user's machine?",
        "a": "Lumma is an infostealer sold as a service that targets browser saved passwords, cookies, crypto wallet extension data, file grepping for seed and key patterns, and sometimes clipboard monitoring. It spreads through fake websites, cracked software and malicious installers, so the defense is a hardware wallet, not keeping seeds on the PC, and careful downloading."
      },
      {
        "q": "Is Lumma sold to other criminals?",
        "a": "Yes, it is a stealer-as-a-service sold on criminal forums to other attackers."
      },
      {
        "q": "Does it target hardware wallets?",
        "a": "It can target desktop wallet apps, though a hardware wallet confirms each transaction on the device."
      },
      {
        "q": "How do I avoid it?",
        "a": "Avoid cracked software, verify downloads from official sites, and keep seeds off the computer."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-scam-overpayment-refund-usdt.html",
        "t": "Someone sent me more USDT than agreed and asks me to send the difference back — scam?",
        "d": "Yes, this is an overpayment scam: the 'transfer' is fake (a screenshot or spoofed notice) or reversible, or the crypto came from a stolen…"
      },
      {
        "h": "/qa/crypto-scam-mev-bot-frontrun-code.html",
        "t": "Is the 'MEV bot' or 'front-running bot' code on YouTube and GitHub a scam?",
        "d": "The 'free MEV / arbitrage bot' scripts shared in videos, Telegram groups and GitHub repos are almost always backdoors: the code calls an…"
      }
    ]
  },
  {
    "slug": "crypto-sec-homoglyph-ens-lookalike",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How do homoglyph ENS names and wallet aliases phish users?",
    "shortQ": "A homoglyph name uses visually similar characters, such as a Cyrillic letter or a dotless i, to create an ENS name or wallet alias that looks identical to a well-known one; sends meant for the real name go to the attacker. Verify the full resolved address rather than the name, be careful with names containing numbers or unusual characters, and use the address book.",
    "title": "Homoglyph ENS and Name Lookalikes | AutoCat",
    "desc": "A homoglyph name uses visually similar characters, such as a Cyrillic letter or a dotless i, to create an ENS name or wallet alias that looks identical to a well-known one; sends meant for the real…",
    "keywords": "crypto sec homoglyph ens lookalike, security · drainers & phishing, how do homoglyph ens names and wallet aliases phish users",
    "lede": "Names are only a human-friendly lookup, and the address the name resolves to is what actually receives the funds.",
    "short": [
      {
        "b": "In short.",
        "t": "A homoglyph name uses visually similar characters, such as a Cyrillic letter or a dotless i, to create an ENS name or wallet alias that looks identical to a well-known one; sends meant for the real name go to the attacker."
      },
      {
        "b": "Usual trigger.",
        "t": "The user sent to a lookalike ENS name that resolved to the attacker's address."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the resolved address of an ENS name before sending."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Names are only a human-friendly lookup, and the address the name resolves to is what actually receives the funds."
        ],
        "code": {
          "lines": [
            "// check: resolved address of the ENS name",
            "name.normalize + compare with the official name",
            "// unusual unicode / similar glyphs = red flag"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent to a lookalike ENS name that resolved to the attacker's address.",
          "The name difference was a single Cyrillic character indistinguishable at a glance.",
          "The exchange or wallet accepted the name and resolved it to a different address than the expected one."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the resolved address of an ENS name before sending.",
          "Prefer saving the address in your address book rather than typing the name.",
          "Be wary of names with unusual characters or fonts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do homoglyph ENS names and wallet aliases phish users?",
        "a": "A homoglyph name uses visually similar characters, such as a Cyrillic letter or a dotless i, to create an ENS name or wallet alias that looks identical to a well-known one; sends meant for the real name go to the attacker. Verify the full resolved address rather than the name, be careful with names containing numbers or unusual characters, and use the address book."
      },
      {
        "q": "Can a name resolve to different addresses?",
        "a": "A name is controlled by its owner and can be updated to point to another address."
      },
      {
        "q": "Do exchanges support ENS?",
        "a": "Some do; always compare the resolved address with the intended one."
      },
      {
        "q": "Is ENS safer than an address?",
        "a": "Only if you verify the resolved address; a lookalike name is as dangerous as a lookalike address."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-fake-ledger-live-popup-seed.html",
        "t": "Is a popup or email asking me to 'verify Ledger Live' or enter my recovery phrase a scam?",
        "d": "Ledger never asks for your 24-word recovery phrase and Ledger Live never shows a browser popup asking to verify your wallet; a fake Ledger…"
      },
      {
        "h": "/qa/crypto-scam-p2p-bank-transfer-screenshot.html",
        "t": "A P2P buyer sent a bank transfer screenshot — should I release the crypto?",
        "d": "No: a screenshot is not a payment — wait until the money appears in your own bank app with the amount and sender name matching the order…"
      }
    ]
  },
  {
    "slug": "crypto-sec-seed-phrase-verify-request-never-legit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "Is there ever a legitimate reason a site asks for my seed phrase to verify or restore?",
    "shortQ": "No legitimate wallet, exchange or support agent ever needs your seed phrase, because the seed is the key to your funds; the only place you enter it is inside your own wallet app when restoring your wallet on a device you control. Any site, email, popup or person asking for a seed phrase to verify, validate, restore or unlock is a phishing attempt or scam.",
    "title": "Seed Phrase Requests: Never Legitimate | AutoCat",
    "desc": "No legitimate wallet, exchange or support agent ever needs your seed phrase, because the seed is the key to your funds; the only place you enter it is inside your own wallet app when restoring your…",
    "keywords": "crypto sec seed phrase verify, security · drainers & phishing, is there ever a legitimate reason a site asks for my seed phrase to verify or restore",
    "lede": "The seed gives full control of the wallet, so anyone asking for it is asking for the funds themselves; no legitimate service needs it.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "No legitimate wallet, exchange or support agent ever needs your seed phrase, because the seed is the key to your funds; the only place you enter it is inside your own wallet app when restoring your wallet on a device you control."
      },
      {
        "b": "Common trigger.",
        "t": "A 'wallet validation' site asked the user to enter the seed phrase and then drained it."
      },
      {
        "b": "What fixes it.",
        "t": "Never enter a seed phrase on any website, chat or email."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The seed gives full control of the wallet, so anyone asking for it is asking for the funds themselves; no legitimate service needs it."
        ],
        "code": {
          "lines": [
            "// legitimate seed entry",
            "import into your own wallet app on your own device",
            "// never",
            "website form, chat, email, support call, popup"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A 'wallet validation' site asked the user to enter the seed phrase and then drained it.",
          "A fake support chat requested the seed to fix a stuck transaction.",
          "A browser popup asked to re-enter the seed to update the wallet."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Never enter a seed phrase on any website, chat or email.",
          "Enter it only inside your wallet app when restoring your own wallet.",
          "Anyone who asks for the seed is trying to steal your funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there ever a legitimate reason a site asks for my seed phrase to verify or restore?",
        "a": "No legitimate wallet, exchange or support agent ever needs your seed phrase, because the seed is the key to your funds; the only place you enter it is inside your own wallet app when restoring your wallet on a device you control. Any site, email, popup or person asking for a seed phrase to verify, validate, restore or unlock is a phishing attempt or scam."
      },
      {
        "q": "What if the site already has my other info?",
        "a": "A seed request is still a red flag; real services authenticate differently."
      },
      {
        "q": "What does support need to help?",
        "a": "A transaction hash or public address, never a seed phrase or private key."
      },
      {
        "q": "What if I already entered it?",
        "a": "Move all funds immediately to a newly generated wallet from a clean device."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-scam-bitcoin-atm-payment.html",
        "t": "Someone told me to pay at a Bitcoin ATM to fix my account — is that a scam?",
        "d": "Yes: no exchange, bank, tax office or government agency ever asks you to deposit cash at a Bitcoin ATM, and a scammer who directs you to a…"
      },
      {
        "h": "/qa/crypto-phishing-x-twitter-impersonation-support.html",
        "t": "How do I spot fake support accounts on X (Twitter) for crypto wallets?",
        "d": "Fake 'support' accounts on X reply to complaints with similar names/handles (extra letters, swapped characters), logos and urgency, then…"
      }
    ]
  },
  {
    "slug": "crypto-sec-android-accessibility-malware-wallet",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Drainers & Phishing",
    "question": "How does Android malware use accessibility permissions to drain wallets?",
    "shortQ": "An Android malware app asks for accessibility or screen-capture permissions, which let it read what is on the screen and tap buttons, so it can open your wallet app, read the seed phrase one screen at a time and approve transfers. Install apps only from the Play Store, avoid sideloaded APKs from chat groups, and review which apps have accessibility access in the settings.",
    "title": "Android Accessibility Malware and Wallet Drains | AutoCat",
    "desc": "An Android malware app asks for accessibility or screen-capture permissions, which let it read what is on the screen and tap buttons, so it can open your wallet app, read the seed phrase one screen…",
    "keywords": "crypto sec android accessibility malware, security · drainers & phishing, how does android malware use accessibility permissions to drain wallets",
    "lede": "Accessibility services are a legitimate tool for disability support, so once granted they give the malware the ability to observe and control other apps.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An Android malware app asks for accessibility or screen-capture permissions, which let it read what is on the screen and tap buttons, so it can open your wallet app, read the seed phrase one screen at a time and approve transfers."
      },
      {
        "b": "Most common cause.",
        "t": "A sideloaded app requested accessibility access and later drained the wallet."
      },
      {
        "b": "The fix.",
        "t": "Install apps only from the Play Store and avoid sideloaded APKs from chats."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Accessibility services are a legitimate tool for disability support, so once granted they give the malware the ability to observe and control other apps."
        ],
        "code": {
          "lines": [
            "// Android settings",
            "Settings > Accessibility > Installed services",
            "// remove unknown apps with accessibility/rescreen access",
            "// avoid sideloaded APKs; use Play Store"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A sideloaded app requested accessibility access and later drained the wallet.",
          "The malware recorded the screen while the user typed a recovery phrase.",
          "The user installed an APK from a Telegram group for a 'wallet update'."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Install apps only from the Play Store and avoid sideloaded APKs from chats.",
          "Review apps with accessibility permissions and remove unknown ones.",
          "Never type a seed phrase with unknown apps running on the phone."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Android malware use accessibility permissions to drain wallets?",
        "a": "An Android malware app asks for accessibility or screen-capture permissions, which let it read what is on the screen and tap buttons, so it can open your wallet app, read the seed phrase one screen at a time and approve transfers. Install apps only from the Play Store, avoid sideloaded APKs from chat groups, and review which apps have accessibility access in the settings."
      },
      {
        "q": "Can accessibility permission be abused by a legit app?",
        "a": "Yes, if the app is malicious or compromised, it can read other apps' screens."
      },
      {
        "q": "Is screen recording also a risk?",
        "a": "Yes, screen capture and overlay permissions can record your seed or approve actions."
      },
      {
        "q": "What if I already installed one?",
        "a": "Revoke the permission, uninstall the app and move funds from a clean device."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-scam-task-like-subscribe-deposit.html",
        "t": "Is a job paying me to like videos or complete tasks and then asking for a crypto deposit a scam?",
        "d": "Yes — this is a task scam (also called click-farming): the platform pays small commissions for likes, reviews or 'order boosting' to build…"
      },
      {
        "h": "/qa/crypto-fake-staking-platform-withdrawal-fee.html",
        "t": "My staking platform says I must pay a fee or tax before withdrawing — is this a scam?",
        "d": "Yes. A real staking protocol pays yield from issuance or fees and never asks you to send more money to unlock your own balance; a platform…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-erc20-approval-gas-payer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Who pays gas to revoke an ERC-20 approval?",
    "shortQ": "The account that sends the revoke transaction pays the gas: you call the token's approve function with the spender address and amount zero, or setApprovalForAll with false for an NFT operator. If you use a revoke tool that batches many revocations, each token call costs its own gas and the total is paid by your wallet in the transaction.",
    "title": "Who Pays Gas to Revoke an Approval | AutoCat",
    "desc": "The account that sends the revoke transaction pays the gas: you call the token's approve function with the spender address and amount zero, or setApprovalForAll with false for an NFT operator.",
    "keywords": "crypto revoke erc20 approval gas, security · approvals & revoke, who pays gas to revoke an erc-20 approval",
    "lede": "Revoking is just another transaction from the owner; the chain charges the sender for the changed allowance storage.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The account that sends the revoke transaction pays the gas: you call the token's approve function with the spender address and amount zero, or setApprovalForAll with false for an NFT operator."
      },
      {
        "b": "Why it happens.",
        "t": "The user expected the revoke to be free and was surprised by the gas fee."
      },
      {
        "b": "What to do.",
        "t": "Budget gas for each revoke: one transaction per token or a batch in one transaction."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Revoking is just another transaction from the owner; the chain charges the sender for the changed allowance storage."
        ],
        "code": {
          "lines": [
            "token.approve(spender, 0)",
            "nft.setApprovalForAll(operator, false)",
            "// batched revoke: one tx, several calls, one gas bill"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user expected the revoke to be free and was surprised by the gas fee.",
          "The revoke was batched with several tokens and the gas estimate was higher.",
          "The revoke transaction was sent from a different address than the owner and failed."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Budget gas for each revoke: one transaction per token or a batch in one transaction.",
          "Revoke when the base fee is low to reduce the cost.",
          "Check the spender address before revoking so you clear the right approval."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who pays gas to revoke an ERC-20 approval?",
        "a": "The account that sends the revoke transaction pays the gas: you call the token's approve function with the spender address and amount zero, or setApprovalForAll with false for an NFT operator. If you use a revoke tool that batches many revocations, each token call costs its own gas and the total is paid by your wallet in the transaction."
      },
      {
        "q": "Is revoking cheaper than approving?",
        "a": "It is similar or slightly cheaper because setting a non-zero allowance to zero gives a small refund."
      },
      {
        "q": "Can someone else pay for my revoke?",
        "a": "No, the transaction must be signed by the owner whose allowance is being cleared."
      },
      {
        "q": "Does a revoke cost a fixed amount?",
        "a": "It depends on the token implementation and current gas prices."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-permit2-allowance-transfer-expiry.html",
        "t": "How does Permit2's AllowanceTransfer expiration work?",
        "d": "Permit2 has two modes: SignatureTransfer (single-use, no stored allowance, nonce bitmap) and AllowanceTransfer (you sign a…"
      },
      {
        "h": "/qa/crypto-approval-usdc-transferwithauthorization-eip3009.html",
        "t": "What is EIP-3009 transferWithAuthorization and does USDC support it?",
        "d": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v,…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-setapprovalforall-gas",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "How much gas does revoking an NFT operator approval cost?",
    "shortQ": "Revoking an NFT operator is one setApprovalForAll call on the NFT contract with the operator and false, which flips a single storage slot, so the gas is around a few tens of thousands plus the access cost. If an address issued several operators or collections, each collection needs its own revoke call, and batching them in one transaction can save base fee overhead.",
    "title": "Revoking NFT setApprovalForAll Gas Cost | AutoCat",
    "desc": "Revoking an NFT operator is one setApprovalForAll call on the NFT contract with the operator and false, which flips a single storage slot, so the gas is around a few tens of thousands plus the access…",
    "keywords": "crypto revoke setapprovalforall gas, security · approvals & revoke, how much gas does revoking an nft operator approval cost",
    "lede": "An operator approval is a per-collection boolean, so clearing it is a single storage write per collection.",
    "short": [
      {
        "b": "In short.",
        "t": "Revoking an NFT operator is one setApprovalForAll call on the NFT contract with the operator and false, which flips a single storage slot, so the gas is around a few tens of thousands plus the access cost."
      },
      {
        "b": "Usual trigger.",
        "t": "The user revoked one collection and another collection's operator approval stayed active."
      },
      {
        "b": "How to resolve it.",
        "t": "Call setApprovalForAll(operator, false) on each NFT contract where the operator was approved."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "An operator approval is a per-collection boolean, so clearing it is a single storage write per collection."
        ],
        "code": {
          "lines": [
            "nft.setApprovalForAll(operator, false)",
            "// per collection: each NFT contract needs its own revoke call",
            "batch across collections in one transaction"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user revoked one collection and another collection's operator approval stayed active.",
          "The revoke call used true instead of false and did nothing to remove the approval.",
          "The contract was not a standard ERC-721 and the call reverted."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Call setApprovalForAll(operator, false) on each NFT contract where the operator was approved.",
          "Use a revoke tool that lists operator approvals by collection.",
          "Batch multiple collection revokes in one transaction when possible."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much gas does revoking an NFT operator approval cost?",
        "a": "Revoking an NFT operator is one setApprovalForAll call on the NFT contract with the operator and false, which flips a single storage slot, so the gas is around a few tens of thousands plus the access cost. If an address issued several operators or collections, each collection needs its own revoke call, and batching them in one transaction can save base fee overhead."
      },
      {
        "q": "Does revoking change ownership?",
        "a": "No, it only removes the operator's permission to transfer your NFTs."
      },
      {
        "q": "Is ERC-1155 revoked the same way?",
        "a": "Yes, with setApprovalForAll(operator, false) on the ERC-1155 contract."
      },
      {
        "q": "Can an operator re-approve itself?",
        "a": "No, only the token owner can grant an operator approval, and only the owner can revoke it as well."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      },
      {
        "h": "/qa/crypto-approval-address-poisoning-vanity-match.html",
        "t": "How does address poisoning use lookalike addresses in transaction history?",
        "d": "Address poisoning sends tiny zero-value or dust transactions from an attacker address that shares the first and last several characters…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-already-spent-approval",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Do I need to revoke an approval that was already fully spent?",
    "shortQ": "An exact allowance that has been fully spent goes to zero and needs no revoke; an unlimited allowance never decreases, so it remains open until you revoke it. Check the current allowance on chain, and revoke any spender that still has a non-zero limit you do not intend to keep, especially unlimited ones.",
    "title": "Already-Used Approval: Need to Revoke? | AutoCat",
    "desc": "An exact allowance that has been fully spent goes to zero and needs no revoke; an unlimited allowance never decreases, so it remains open until you revoke it.",
    "keywords": "crypto revoke already spent approval, security · approvals & revoke, do i need to revoke an approval that was already fully spent",
    "lede": "The allowance is the remaining permission; a spent exact amount is already zero, but an unlimited approval stays active after any use.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An exact allowance that has been fully spent goes to zero and needs no revoke; an unlimited allowance never decreases, so it remains open until you revoke it."
      },
      {
        "b": "Common trigger.",
        "t": "The user spent the exact approval and did not need to revoke it."
      },
      {
        "b": "What fixes it.",
        "t": "Check the allowance value on chain before revoking."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The allowance is the remaining permission; a spent exact amount is already zero, but an unlimited approval stays active after any use."
        ],
        "code": {
          "lines": [
            "token.allowance(owner, spender) == 0 -> nothing to revoke",
            "== maxUint256 -> unlimited, remains after spending",
            "// revoke: approve(spender, 0)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user spent the exact approval and did not need to revoke it.",
          "The approval was unlimited and remained open after many swaps.",
          "The user thought an approval was spent when the remaining allowance was still non-zero."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the allowance value on chain before revoking.",
          "Revoke unlimited approvals you no longer need even after they have been used.",
          "Prefer exact approvals so the allowance goes to zero on use."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to revoke an approval that was already fully spent?",
        "a": "An exact allowance that has been fully spent goes to zero and needs no revoke; an unlimited allowance never decreases, so it remains open until you revoke it. Check the current allowance on chain, and revoke any spender that still has a non-zero limit you do not intend to keep, especially unlimited ones."
      },
      {
        "q": "Does spending reduce an unlimited allowance?",
        "a": "No, spending any amount leaves the allowance at max uint256, so it stays open until you revoke it."
      },
      {
        "q": "How do I check the remaining amount?",
        "a": "Call allowance(owner, spender) on the token contract or use a revoke tool."
      },
      {
        "q": "Is an allowance below my balance a risk?",
        "a": "Yes, the spender can still take up to the remaining allowance even after partially using it."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      },
      {
        "h": "/qa/crypto-approval-revoke-multicall-batch-gas.html",
        "t": "Can I revoke several token approvals in one transaction?",
        "d": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-how-often-unlimited",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "How often should I revoke unlimited approvals?",
    "shortQ": "Revoke unlimited approvals after you finish using a dapp, when you stop using a protocol, and anytime you learn about an exploit or a compromised front end; there is no fixed schedule, but a periodic review of all approvals gives you the chance to clear forgotten ones. Keep approvals you still actively use and revoke everything else.",
    "title": "How Often to Revoke Unlimited Approvals | AutoCat",
    "desc": "Revoke unlimited approvals after you finish using a dapp, when you stop using a protocol, and anytime you learn about an exploit or a compromised front end; there is no fixed schedule, but a periodic…",
    "keywords": "crypto revoke how often unlimited, security · approvals & revoke, how often should i revoke unlimited approvals",
    "lede": "The right time to revoke is when the permission is no longer needed or the spender's safety becomes doubtful.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Revoke unlimited approvals after you finish using a dapp, when you stop using a protocol, and anytime you learn about an exploit or a compromised front end; there is no fixed schedule, but a periodic review of all approvals gives you the chance to clear forgotten ones."
      },
      {
        "b": "Most common cause.",
        "t": "The user had unlimited approvals to many old dapps from years ago."
      },
      {
        "b": "The fix.",
        "t": "Review approvals periodically and after finishing with a dapp."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The right time to revoke is when the permission is no longer needed or the spender's safety becomes doubtful."
        ],
        "code": {
          "lines": [
            "// review triggers",
            "after finishing with a dapp, protocol shutdown, exploit news, periodic review",
            "// keep active approvals, revoke the rest"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user had unlimited approvals to many old dapps from years ago.",
          "A protocol was exploited and users who had approved it needed to revoke quickly.",
          "The user kept an approval to a router they no longer trusted."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Review approvals periodically and after finishing with a dapp.",
          "Revoke quickly when an exploit or front-end compromise is reported.",
          "Keep approvals only for contracts you actively use and trust."
        ]
      }
    ],
    "faq": [
      {
        "q": "How often should I revoke unlimited approvals?",
        "a": "Revoke unlimited approvals after you finish using a dapp, when you stop using a protocol, and anytime you learn about an exploit or a compromised front end; there is no fixed schedule, but a periodic review of all approvals gives you the chance to clear forgotten ones. Keep approvals you still actively use and revoke everything else."
      },
      {
        "q": "Does revoking break the dapp?",
        "a": "If you revoke, you will need to approve again before the next trade."
      },
      {
        "q": "Should I revoke everything?",
        "a": "No, keep the approvals you actively use with audited contracts; revoke the rest."
      },
      {
        "q": "Is there a risk in revoking?",
        "a": "The only downsides are the gas cost and the need to approve the spender again before the next use."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-unlimited-vs-exact-allowance.html",
        "t": "Is an unlimited token approval dangerous?",
        "d": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until…"
      },
      {
        "h": "/qa/crypto-approval-permit-signature-nonce-replay.html",
        "t": "Why can't an EIP-2612 permit signature be replayed?",
        "d": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction. Replay is prevented by a per-owner nonce…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-permit2-allowance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "How do I revoke a Permit2 approval?",
    "shortQ": "Permit2 has its own allowance book, so revoking means calling Permit2's approve function with the token, the spender and an amount of zero, or lockdown(spender) to clear every token allowance that spender had inside Permit2. The ERC-20 approval to the Permit2 contract itself is separate and can be set to zero on the token if you want to disconnect completely.",
    "title": "Revoke Permit2 Approvals | AutoCat",
    "desc": "Permit2 has its own allowance book, so revoking means calling Permit2's approve function with the token, the spender and an amount of zero, or lockdown(spender) to clear every token allowance that…",
    "keywords": "crypto revoke permit2 allowance, security · approvals & revoke, how do i revoke a permit2 approval",
    "lede": "Two layers exist: the token's approval to the Permit2 contract and Permit2's approvals to spenders, and each is revoked separately.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Permit2 has its own allowance book, so revoking means calling Permit2's approve function with the token, the spender and an amount of zero, or lockdown(spender) to clear every token allowance that spender had inside Permit2."
      },
      {
        "b": "Why it happens.",
        "t": "The user revoked the ERC-20 approval to Permit2 but the spender still had a Permit2 allowance."
      },
      {
        "b": "What to do.",
        "t": "Use permit2.approve(token, spender, 0, 0) or lockdown for the spender."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Two layers exist: the token's approval to the Permit2 contract and Permit2's approvals to spenders, and each is revoked separately."
        ],
        "code": {
          "lines": [
            "permit2.approve(token, spender, 0, 0)",
            "permit2.lockdown(spender)  // clears all tokens for that spender",
            "token.approve(PERMIT2, 0)   // revoke layer 1"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user revoked the ERC-20 approval to Permit2 but the spender still had a Permit2 allowance.",
          "The revoke called the wrong Permit2 address and nothing changed.",
          "The spender had approvals on several tokens and only one was revoked."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use permit2.approve(token, spender, 0, 0) or lockdown for the spender.",
          "Also set the token's approval to Permit2 to zero for a full disconnect.",
          "Confirm with a revoke tool that no Permit2 allowances remain."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I revoke a Permit2 approval?",
        "a": "Permit2 has its own allowance book, so revoking means calling Permit2's approve function with the token, the spender and an amount of zero, or lockdown(spender) to clear every token allowance that spender had inside Permit2. The ERC-20 approval to the Permit2 contract itself is separate and can be set to zero on the token if you want to disconnect completely."
      },
      {
        "q": "Does lockdown clear all tokens?",
        "a": "Yes, it clears all Permit2 token approvals that one spender holds for the owner."
      },
      {
        "q": "Is the token approval to Permit2 separate?",
        "a": "Yes, that is an ERC-20 allowance on the token contract itself."
      },
      {
        "q": "Do I need to revoke every time?",
        "a": "Only when the allowance should no longer be usable; expired permits become invalid automatically."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/crypto-approval-address-poisoning-vanity-match.html",
        "t": "How does address poisoning use lookalike addresses in transaction history?",
        "d": "Address poisoning sends tiny zero-value or dust transactions from an attacker address that shares the first and last several characters…"
      },
      {
        "h": "/qa/crypto-approval-permit-signature-nonce-replay.html",
        "t": "Why can't an EIP-2612 permit signature be replayed?",
        "d": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction. Replay is prevented by a per-owner nonce…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-on-behalf-of-owner",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Can someone else revoke my approvals?",
    "shortQ": "No. An ERC-20 allowance or an NFT operator approval can only be changed by the owner, so only the owner's transaction can set it to zero unless the token has a special role. A service can prepare the revoke transaction for you, but your wallet still has to sign it, which is why a revoke site cannot clear approvals without your signature.",
    "title": "Can Someone Revoke My Approvals? | AutoCat",
    "desc": "No. An ERC-20 allowance or an NFT operator approval can only be changed by the owner, so only the owner's transaction can set it to zero unless the token has a special role.",
    "keywords": "crypto revoke on behalf of, security · approvals & revoke, can someone else revoke my approvals",
    "lede": "The allowance mapping is keyed by the owner and can only be written by the owner or via a spender function the owner authorized.",
    "short": [
      {
        "b": "In short.",
        "t": "No. An ERC-20 allowance or an NFT operator approval can only be changed by the owner, so only the owner's transaction can set it to zero unless the token has a special role."
      },
      {
        "b": "Usual trigger.",
        "t": "The user hoped support could revoke an approval on their behalf and it could not."
      },
      {
        "b": "How to resolve it.",
        "t": "Sign the revoke transaction from the owner wallet yourself."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The allowance mapping is keyed by the owner and can only be written by the owner or via a spender function the owner authorized."
        ],
        "code": {
          "lines": [
            "// allowance change authorization",
            "onlyOwner: msg.sender == owner",
            "// revoke tool: builds tx, owner signs"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user hoped support could revoke an approval on their behalf and it could not.",
          "A revoke tool asked the user to sign the transaction to clear the allowance.",
          "The token had a special operator role and only that role could clear the allowance without the owner."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Sign the revoke transaction from the owner wallet yourself.",
          "Use a revoke tool only to prepare the transaction and check what it does.",
          "If you lost the owner key, approvals cannot be revoked from that account; move the assets."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can someone else revoke my approvals?",
        "a": "No. An ERC-20 allowance or an NFT operator approval can only be changed by the owner, so only the owner's transaction can set it to zero unless the token has a special role. A service can prepare the revoke transaction for you, but your wallet still has to sign it, which is why a revoke site cannot clear approvals without your signature."
      },
      {
        "q": "What if the owner key is lost?",
        "a": "The approvals cannot be revoked, so moving any remaining assets to a new wallet is the priority."
      },
      {
        "q": "Can an exchange revoke for my custodial account?",
        "a": "Only through the exchange's own withdrawal or security tools."
      },
      {
        "q": "Do some tokens allow third-party revokes?",
        "a": "A few token designs have special roles for blacklisting or operator control."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Should I revoke unlimited token approvals, and how do I do it?",
        "d": "An unlimited approval lets a spender move that token forever; revoke it to zero when the dApp no longer needs it"
      },
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
        "d": "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-safe-multisig-approvals",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "How do I revoke approvals for a Safe multisig?",
    "shortQ": "A Safe's approvals are made from the Safe address, so revoking them means creating a transaction from the Safe that calls the token's approve with zero or the NFT's setApprovalForAll for the operator, and then collecting the required owner signatures. A revoke tool that connects the Safe as the signer or the Safe app can batch these calls into one Safe transaction.",
    "title": "Revoke Token Approvals for a Safe | AutoCat",
    "desc": "A Safe's approvals are made from the Safe address, so revoking them means creating a transaction from the Safe that calls the token's approve with zero or the NFT's setApprovalForAll for the…",
    "keywords": "crypto revoke safe multisig approvals, security · approvals & revoke, how do i revoke approvals for a safe multisig",
    "lede": "The Safe contract is the owner, so only a Safe transaction can change its approvals, and it needs the threshold of owner signatures.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A Safe's approvals are made from the Safe address, so revoking them means creating a transaction from the Safe that calls the token's approve with zero or the NFT's setApprovalForAll for the operator, and then collecting the required owner signatures."
      },
      {
        "b": "Common trigger.",
        "t": "The user connected an owner EOA to the revoke tool and cleared approvals on the wrong address."
      },
      {
        "b": "What fixes it.",
        "t": "Connect the Safe address itself as the owner and build a Safe transaction."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The Safe contract is the owner, so only a Safe transaction can change its approvals, and it needs the threshold of owner signatures."
        ],
        "code": {
          "lines": [
            "Safe tx: token.approve(spender, 0) for each spender",
            "// via Safe Transaction Builder / Zodiac Roles / revoke tool",
            "collect m-of-n owner signatures"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user connected an owner EOA to the revoke tool and cleared approvals on the wrong address.",
          "The Safe transaction needed more owner signatures and stayed pending.",
          "The revoke tool did not support the Safe's chain and the call was not built."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Connect the Safe address itself as the owner and build a Safe transaction.",
          "Batch several revoke calls in one Safe transaction using the Transaction Builder.",
          "Check the Safe's approvals separately from the owner EOAs' approvals."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I revoke approvals for a Safe multisig?",
        "a": "A Safe's approvals are made from the Safe address, so revoking them means creating a transaction from the Safe that calls the token's approve with zero or the NFT's setApprovalForAll for the operator, and then collecting the required owner signatures. A revoke tool that connects the Safe as the signer or the Safe app can batch these calls into one Safe transaction."
      },
      {
        "q": "Does revoking from an owner also revoke the Safe's approvals?",
        "a": "No, the Safe address is a separate owner with its own allowances."
      },
      {
        "q": "Can one Safe transaction batch revokes?",
        "a": "Yes, a Safe multicall such as the Transaction Builder can batch several revokes in one Safe transaction."
      },
      {
        "q": "Who signs the Safe revoke?",
        "a": "The Safe's owners need to reach the threshold for the transaction to execute."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      },
      {
        "h": "/qa/crypto-approval-usdc-transferwithauthorization-eip3009.html",
        "t": "What is EIP-3009 transferWithAuthorization and does USDC support it?",
        "d": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v,…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-batch-multiple-tokens",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "How do I batch revoke many approvals in one transaction?",
    "shortQ": "A batching tool sends one transaction that calls the token contracts' approve with zero for each spender, usually through a multicall contract or the revoke tool's own contract, which saves base fees compared with many separate transactions. Some tokens behave differently on approve, especially USDT with its zero-first rule, so the batch can fail on one token and revert the whole transaction unless it handles failures.",
    "title": "Batch Revoke Token Approvals | AutoCat",
    "desc": "A batching tool sends one transaction that calls the token contracts' approve with zero for each spender, usually through a multicall contract or the revoke tool's own contract, which saves base fees…",
    "keywords": "crypto revoke batch multiple tokens, security · approvals & revoke, how do i batch revoke many approvals in one transaction",
    "lede": "Batching reduces the per-transaction base cost, and the individual token calls still each cost their storage write.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A batching tool sends one transaction that calls the token contracts' approve with zero for each spender, usually through a multicall contract or the revoke tool's own contract, which saves base fees compared with many separate transactions."
      },
      {
        "b": "Most common cause.",
        "t": "One token's approve reverted and the whole batch transaction failed."
      },
      {
        "b": "The fix.",
        "t": "Use a batch tool that lists exact spender-token pairs and handles failing tokens."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Batching reduces the per-transaction base cost, and the individual token calls still each cost their storage write."
        ],
        "code": {
          "lines": [
            "multicall([tokenA.approve(spender,0), tokenB.approve(spender,0)])",
            "// one tx, multiple approve(0) calls",
            "// handle a failing token (non-standard approve) with try/catch in the batch contract"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "One token's approve reverted and the whole batch transaction failed.",
          "The batch tool used a spender list that did not match the actual approvals.",
          "The batch transaction cost less base fee but the per-token cost was the same."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a batch tool that lists exact spender-token pairs and handles failing tokens.",
          "Revoke in smaller batches if one token's approve may revert.",
          "Review the transaction's calls in the wallet before signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I batch revoke many approvals in one transaction?",
        "a": "A batching tool sends one transaction that calls the token contracts' approve with zero for each spender, usually through a multicall contract or the revoke tool's own contract, which saves base fees compared with many separate transactions. Some tokens behave differently on approve, especially USDT with its zero-first rule, so the batch can fail on one token and revert the whole transaction unless it handles failures."
      },
      {
        "q": "Does batching make revoking cheaper?",
        "a": "It saves base fees per transaction but each token write still costs gas."
      },
      {
        "q": "What if one token fails?",
        "a": "A batch that reverts undoes all revokes, so split or handle failures separately."
      },
      {
        "q": "Do all revoke tools batch safely?",
        "a": "Check the tool's contract and reputation; it will have permission to call tokens for your account during the transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/crypto-approval-erc20-allowance-read-onchain.html",
        "t": "How do I check the token allowance I've granted to a spender?",
        "d": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It…"
      },
      {
        "h": "/qa/crypto-approval-usdc-transferwithauthorization-eip3009.html",
        "t": "What is EIP-3009 transferWithAuthorization and does USDC support it?",
        "d": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v,…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-transaction-simulation-fail",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Why does my revoke transaction fail?",
    "shortQ": "A revoke transaction fails when the caller is not the owner of the allowance, when the token contract's approve has non-standard behaviour such as requiring zero first, when the spender address is wrong, or when the gas limit is too low for a complex token. Simulating the transaction and reading the revert reason usually points to the exact problem.",
    "title": "Revoke Transaction Failed: Common Causes | AutoCat",
    "desc": "A revoke transaction fails when the caller is not the owner of the allowance, when the token contract's approve has non-standard behaviour such as requiring zero first, when the spender address is…",
    "keywords": "crypto revoke transaction simulation fail, security · approvals & revoke, why does my revoke transaction fail",
    "lede": "A failing revoke is generally an authorization mismatch or a token-specific approve rule, not a network issue.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A revoke transaction fails when the caller is not the owner of the allowance, when the token contract's approve has non-standard behaviour such as requiring zero first, when the spender address is wrong, or when the gas limit is too low for a complex token."
      },
      {
        "b": "Why it happens.",
        "t": "The revoke was sent from a different address than the one that gave the approval."
      },
      {
        "b": "What to do.",
        "t": "Simulate the revoke and read the revert reason before sending."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "A failing revoke is generally an authorization mismatch or a token-specific approve rule, not a network issue."
        ],
        "code": {
          "lines": [
            "// check",
            "1. owner == wallet that signs",
            "2. spender address correct",
            "3. token.approve rule (USDT zero-first)",
            "4. gas limit / simulation revert reason"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The revoke was sent from a different address than the one that gave the approval.",
          "The token was USDT and the approve from a non-zero state did not behave as expected.",
          "The simulation was skipped and the transaction ran out of gas on a complex token."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Simulate the revoke and read the revert reason before sending.",
          "Sign with the owner address that made the original approval.",
          "Check the token's approve rules and use the tool's token-specific handling."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my revoke transaction fail?",
        "a": "A revoke transaction fails when the caller is not the owner of the allowance, when the token contract's approve has non-standard behaviour such as requiring zero first, when the spender address is wrong, or when the gas limit is too low for a complex token. Simulating the transaction and reading the revert reason usually points to the exact problem."
      },
      {
        "q": "Does a failed revoke cost gas?",
        "a": "Yes, the gas used up to the failure is charged even though the revoke did not succeed."
      },
      {
        "q": "What does 'not owner' mean in the revert?",
        "a": "It means the transaction signer is not the account that holds the allowance being revoked."
      },
      {
        "q": "Why would approve fail on a zero allowance?",
        "a": "Some tokens revert on approve to zero if there was no allowance or for other non-standard rules."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/crypto-approval-usdc-transferwithauthorization-eip3009.html",
        "t": "What is EIP-3009 transferWithAuthorization and does USDC support it?",
        "d": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v,…"
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Should I revoke unlimited token approvals, and how do I do it?",
        "d": "An unlimited approval lets a spender move that token forever; revoke it to zero when the dApp no longer needs it"
      }
    ]
  },
  {
    "slug": "crypto-revoke-kyber-exploit-approvals",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "What did the KyberSwap-style exploit mean for user approvals?",
    "shortQ": "The KyberSwap Elastic exploit drained liquidity pools through a price manipulation, and it also highlighted the approval risk for users who had approved the router: a compromised or buggy router contract can use existing allowances. After any exploit of a router or protocol, revoke your approvals to its contracts and avoid re-approving until the team and auditors confirm the fix.",
    "title": "KyberSwap Exploit and Token Approvals | AutoCat",
    "desc": "The KyberSwap Elastic exploit drained liquidity pools through a price manipulation, and it also highlighted the approval risk for users who had approved the router: a compromised or buggy router…",
    "keywords": "crypto revoke kyber exploit approvals, security · approvals & revoke, what did the kyberswap-style exploit mean for user approvals",
    "lede": "An exploit of a spender contract matters to users because their approvals to that contract remain live and may be used by an attacker.",
    "short": [
      {
        "b": "In short.",
        "t": "The KyberSwap Elastic exploit drained liquidity pools through a price manipulation, and it also highlighted the approval risk for users who had approved the router: a compromised or buggy router contract can use existing allowances."
      },
      {
        "b": "Usual trigger.",
        "t": "Users who had approved the exploited router revoke their allowances immediately."
      },
      {
        "b": "How to resolve it.",
        "t": "Revoke approvals to any contract involved in an exploit promptly."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "An exploit of a spender contract matters to users because their approvals to that contract remain live and may be used by an attacker."
        ],
        "code": {
          "lines": [
            "// after an exploit",
            "1. revoke approvals to the affected contracts",
            "2. do not use the front end until confirmed safe",
            "3. watch official channels for the fixed addresses"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Users who had approved the exploited router revoke their allowances immediately.",
          "The user re-approved the same router before the fix was confirmed.",
          "The protocol announced new contract addresses after the exploit."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Revoke approvals to any contract involved in an exploit promptly.",
          "Follow the protocol's official channels before using it again.",
          "Use exact approvals for new or recently exploited protocols."
        ]
      }
    ],
    "faq": [
      {
        "q": "What did the KyberSwap-style exploit mean for user approvals?",
        "a": "The KyberSwap Elastic exploit drained liquidity pools through a price manipulation, and it also highlighted the approval risk for users who had approved the router: a compromised or buggy router contract can use existing allowances. After any exploit of a router or protocol, revoke your approvals to its contracts and avoid re-approving until the team and auditors confirm the fix."
      },
      {
        "q": "Were user wallets directly drained?",
        "a": "The exploit targeted pools; user approval risk depended on whether the router could be abused."
      },
      {
        "q": "Do I need to revoke if I never used it?",
        "a": "Only if you approved the affected contract; users who never approved it are not affected."
      },
      {
        "q": "Is the protocol safe after a fix?",
        "a": "It depends on the audit and the incident review; check official statements."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-revoke-multicall-batch-gas.html",
        "t": "Can I revoke several token approvals in one transaction?",
        "d": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a…"
      },
      {
        "h": "/qa/crypto-approval-erc20-allowance-read-onchain.html",
        "t": "How do I check the token allowance I've granted to a spender?",
        "d": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-tool-safety",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "How do revoke tools work and are they safe to use?",
    "shortQ": "A revoke tool reads your token allowances and NFT operator approvals from the chain and builds transactions that call approve with zero or setApprovalForAll with false; a reputable tool never asks for your seed phrase and only needs a wallet connection to sign. Prefer one you navigate to directly, check that the transaction shows the expected zero approvals, and avoid lookalike domains.",
    "title": "Are Revoke Tools Safe? How They Work | AutoCat",
    "desc": "A revoke tool reads your token allowances and NFT operator approvals from the chain and builds transactions that call approve with zero or setApprovalForAll with false; a reputable tool never asks…",
    "keywords": "crypto revoke tool safety, security · approvals & revoke, how do revoke tools work and are they safe to use",
    "lede": "The tool's job is to read approvals and prepare revoke transactions; your wallet signs them, so the risk is a malicious or cloned tool.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A revoke tool reads your token allowances and NFT operator approvals from the chain and builds transactions that call approve with zero or setApprovalForAll with false; a reputable tool never asks for your seed phrase and only needs a wallet connection to sign."
      },
      {
        "b": "Common trigger.",
        "t": "A lookalike revoke site asked for a seed phrase and was a phishing page."
      },
      {
        "b": "What fixes it.",
        "t": "Navigate to a known revoke tool directly and bookmark it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The tool's job is to read approvals and prepare revoke transactions; your wallet signs them, so the risk is a malicious or cloned tool."
        ],
        "code": {
          "lines": [
            "revoke tool -> read allowances (eth_call) -> build tx list",
            "wallet signs approve(spender, 0)",
            "// never: seed phrase prompt, unlimited approval in a 'revoke' tx"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A lookalike revoke site asked for a seed phrase and was a phishing page.",
          "The tool's transaction showed an approval to a new spender instead of a zero approval.",
          "The tool connected to a different chain than the one where approvals existed."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Navigate to a known revoke tool directly and bookmark it.",
          "Read the transaction calls in your wallet before signing them.",
          "Never enter a seed phrase on a revoke site."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do revoke tools work and are they safe to use?",
        "a": "A revoke tool reads your token allowances and NFT operator approvals from the chain and builds transactions that call approve with zero or setApprovalForAll with false; a reputable tool never asks for your seed phrase and only needs a wallet connection to sign. Prefer one you navigate to directly, check that the transaction shows the expected zero approvals, and avoid lookalike domains."
      },
      {
        "q": "Do revoke tools store my keys?",
        "a": "A legitimate tool cannot see your keys; it only builds the transaction you sign."
      },
      {
        "q": "Are revoke tools free?",
        "a": "The tool is free; you still pay the network gas for the revoke transactions."
      },
      {
        "q": "Can a revoke tool be malicious?",
        "a": "A cloned or compromised tool can try to make you sign an approval instead of a revoke."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/crypto-approval-token-approval-deadline-swap.html",
        "t": "What is the deadline in a token swap and why did my swap expire?",
        "d": "A DEX swap transaction includes a deadline timestamp: if the transaction is mined after it, the swap reverts (Expired) and you only pay…"
      },
      {
        "h": "/qa/crypto-approval-unlimited-vs-exact-allowance.html",
        "t": "Is an unlimited token approval dangerous?",
        "d": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-telegram-bot-approvals",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "How do Telegram bots abuse token approvals?",
    "shortQ": "A Telegram bot or mini app can ask you to connect a wallet and approve a spending contract to 'verify', 'claim' or 'trade', and once approved the attacker's contract can use the allowance to move your tokens. Only connect wallets to Telegram mini apps you know, read the approval's spender and amount before signing, and revoke any approval given to a bot.",
    "title": "Telegram Bots Abusing Token Approvals | AutoCat",
    "desc": "A Telegram bot or mini app can ask you to connect a wallet and approve a spending contract to 'verify', 'claim' or 'trade', and once approved the attacker's contract can use the allowance to move…",
    "keywords": "crypto revoke telegram bot approvals, security · approvals & revoke, how do telegram bots abuse token approvals",
    "lede": "The approval is the attacker's opportunity: the bot itself cannot take tokens without the allowance your signature granted to its contract.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Telegram bot or mini app can ask you to connect a wallet and approve a spending contract to 'verify', 'claim' or 'trade', and once approved the attacker's contract can use the allowance to move your tokens."
      },
      {
        "b": "Most common cause.",
        "t": "The user approved a trading bot's spending contract and it took the tokens."
      },
      {
        "b": "The fix.",
        "t": "Check the spender address and approval amount before signing any bot request."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The approval is the attacker's opportunity: the bot itself cannot take tokens without the allowance your signature granted to its contract."
        ],
        "code": {
          "lines": [
            "bot asks connect wallet -> approval to bot's contract",
            "// check spender, amount; revoke if unknown",
            "// never approve max to an unknown bot"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user approved a trading bot's spending contract and it took the tokens.",
          "The bot's contract asked for an unlimited approval and the user signed it.",
          "The mini app was cloned and its contract address differed from the official one."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the spender address and approval amount before signing any bot request.",
          "Use exact approvals for bots you accept, and revoke them when done.",
          "Verify a mini app's official link before connecting a wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Telegram bots abuse token approvals?",
        "a": "A Telegram bot or mini app can ask you to connect a wallet and approve a spending contract to 'verify', 'claim' or 'trade', and once approved the attacker's contract can use the allowance to move your tokens. Only connect wallets to Telegram mini apps you know, read the approval's spender and amount before signing, and revoke any approval given to a bot."
      },
      {
        "q": "Can a bot steal funds without an approval?",
        "a": "No, it needs a signed transaction or an approval to move your tokens."
      },
      {
        "q": "Is the bot's own wallet at risk?",
        "a": "Its contract can only use the allowance or permissions you granted when you signed."
      },
      {
        "q": "How do I undo it?",
        "a": "Revoke the approval to the bot's spender using a revoke tool, then check that it is zero."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-usdc-transferwithauthorization-eip3009.html",
        "t": "What is EIP-3009 transferWithAuthorization and does USDC support it?",
        "d": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v,…"
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-approvals-follow-wallet",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Do token approvals follow me if I move to a new wallet or seed?",
    "shortQ": "Approvals are stored per address on the token contracts, so they stay with the old address and do not transfer to a new wallet or seed phrase. Moving to a new seed gives you a clean approval state, which is one reason to use a fresh wallet after a suspected compromise, while the old address's approvals remain until revoked or the assets are moved out.",
    "title": "Do Approvals Follow to a New Wallet? | AutoCat",
    "desc": "Approvals are stored per address on the token contracts, so they stay with the old address and do not transfer to a new wallet or seed phrase.",
    "keywords": "crypto revoke approvals follow wallet, security · approvals & revoke, do token approvals follow me if i move to a new wallet or seed",
    "lede": "The allowance mapping is keyed by the owner address, so a new address starts with no approvals at all.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Approvals are stored per address on the token contracts, so they stay with the old address and do not transfer to a new wallet or seed phrase."
      },
      {
        "b": "Why it happens.",
        "t": "The user created a new wallet and was surprised the old approvals did not appear."
      },
      {
        "b": "What to do.",
        "t": "Use a new seed if you want a clean approval state after a compromise."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The allowance mapping is keyed by the owner address, so a new address starts with no approvals at all."
        ],
        "code": {
          "lines": [
            "allowance[oldOwner][spender] remains on the token",
            "new address -> no approvals",
            "// after compromise: new wallet, move assets, revoke infra on old one if possible"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user created a new wallet and was surprised the old approvals did not appear.",
          "The old address still had an unlimited approval and the remaining assets were moved out.",
          "A user imported the same seed into a new wallet app and the approvals were still there, because the address was the same."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a new seed if you want a clean approval state after a compromise.",
          "Revoke or move assets out of the old address.",
          "Remember importing the same seed gives the same address and the same approvals."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do token approvals follow me if I move to a new wallet or seed?",
        "a": "Approvals are stored per address on the token contracts, so they stay with the old address and do not transfer to a new wallet or seed phrase. Moving to a new seed gives you a clean approval state, which is one reason to use a fresh wallet after a suspected compromise, while the old address's approvals remain until revoked or the assets are moved out."
      },
      {
        "q": "Does a new seed clear old approvals?",
        "a": "Yes, the new address has no allowances; the old address keeps its own."
      },
      {
        "q": "What about importing the same seed elsewhere?",
        "a": "It is the same address, so the same approvals and history apply to it."
      },
      {
        "q": "Should I revoke before abandoning an old wallet?",
        "a": "Move assets first, then revoke if the old address still has value or approvals."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-unlimited-vs-exact-allowance.html",
        "t": "Is an unlimited token approval dangerous?",
        "d": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until…"
      },
      {
        "h": "/qa/crypto-approval-permit-signature-nonce-replay.html",
        "t": "Why can't an EIP-2612 permit signature be replayed?",
        "d": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction. Replay is prevented by a per-owner nonce…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-approve-zero-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "What does approving the zero address do?",
    "shortQ": "Approving the zero address sets the allowance for the burn address, which no one can spend from, so it effectively removes the approval for the real spender only if you pass the actual spender with a zero amount; many tokens treat the zero address as a normal spender and the call does nothing to existing approvals. To revoke, call approve with the real spender address and amount zero, not the zero address.",
    "title": "Approve to the Zero Address: What It Does | AutoCat",
    "desc": "Approving the zero address sets the allowance for the burn address, which no one can spend from, so it effectively removes the approval for the real spender only if you pass the actual spender with a…",
    "keywords": "crypto revoke approve zero address, security · approvals & revoke, what does approving the zero address do",
    "lede": "The approve function sets the allowance for the spender argument, so the address you pass matters more than the amount.",
    "short": [
      {
        "b": "In short.",
        "t": "Approving the zero address sets the allowance for the burn address, which no one can spend from, so it effectively removes the approval for the real spender only if you pass the actual spender with a zero amount; many tokens treat the zero address as a normal spender and the call does nothing to existing approvals."
      },
      {
        "b": "Usual trigger.",
        "t": "The user approved the zero address thinking it revoked and the real spender still had an allowance."
      },
      {
        "b": "How to resolve it.",
        "t": "Revoke with approve(spender, 0), not the zero address."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The approve function sets the allowance for the spender argument, so the address you pass matters more than the amount."
        ],
        "code": {
          "lines": [
            "approve(0x0, amount) -> allowance for zero address (useless)",
            "approve(spender, 0) -> revokes spender",
            "// some tokens revert on spender == address(0)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user approved the zero address thinking it revoked and the real spender still had an allowance.",
          "The token reverted on the zero spender and the revoke failed.",
          "The revoke tool sent the correct spender address with zero amount and it worked."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Revoke with approve(spender, 0), not the zero address.",
          "Check the spender address in the revoke transaction before signing.",
          "Verify the allowance is zero after the transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does approving the zero address do?",
        "a": "Approving the zero address sets the allowance for the burn address, which no one can spend from, so it effectively removes the approval for the real spender only if you pass the actual spender with a zero amount; many tokens treat the zero address as a normal spender and the call does nothing to existing approvals. To revoke, call approve with the real spender address and amount zero, not the zero address."
      },
      {
        "q": "Can anyone spend from the zero address?",
        "a": "No, the zero address has no key, so its allowance is unusable."
      },
      {
        "q": "Why does the call exist?",
        "a": "Some tokens allow the zero address as a spender by default or revert on it."
      },
      {
        "q": "Is approving zero useful?",
        "a": "Not for revocation; use the actual spender address with amount zero."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-permit-signature-nonce-replay.html",
        "t": "Why can't an EIP-2612 permit signature be replayed?",
        "d": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction. Replay is prevented by a per-owner nonce…"
      },
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
        "d": "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-cancel-signed-permit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Can I cancel a permit signature I already signed but nobody used?",
    "shortQ": "There is no direct cancel for a signed permit; it stays valid until its deadline unless its nonce is used. You can neutralize it by consuming the nonce yourself with a permit call for a zero amount or by raising the token's nonce through another permit, or simply wait for the deadline; if the spender is malicious, revoke the allowance and avoid signing broad permits in the future.",
    "title": "Cancel an Unused Permit Signature | AutoCat",
    "desc": "There is no direct cancel for a signed permit; it stays valid until its deadline unless its nonce is used.",
    "keywords": "crypto revoke cancel signed permit, security · approvals & revoke, can i cancel a permit signature i already signed but nobody used",
    "lede": "A permit is an off-chain authorization that the token accepts while the nonce and deadline are valid; only time or nonce use ends it.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "There is no direct cancel for a signed permit; it stays valid until its deadline unless its nonce is used."
      },
      {
        "b": "Common trigger.",
        "t": "The user signed a permit for a site and then wanted to cancel it before the deadline."
      },
      {
        "b": "What fixes it.",
        "t": "Use a zero-amount permit call to consume the nonce if needed."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "A permit is an off-chain authorization that the token accepts while the nonce and deadline are valid; only time or nonce use ends it."
        ],
        "code": {
          "lines": [
            "// neutralize",
            "1. call permit yourself for amount 0 (uses nonce)",
            "2. or wait until deadline",
            "// check: token.nonces(owner)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user signed a permit for a site and then wanted to cancel it before the deadline.",
          "The permit's nonce was used by a zero permit call and the signed permit became invalid.",
          "The user simply revoked the allowance after the permit was used, which stopped further spending."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a zero-amount permit call to consume the nonce if needed.",
          "Set short deadlines on permits so unused signatures expire quickly.",
          "Revoke any allowance the permit created once the interaction is over."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I cancel a permit signature I already signed but nobody used?",
        "a": "There is no direct cancel for a signed permit; it stays valid until its deadline unless its nonce is used. You can neutralize it by consuming the nonce yourself with a permit call for a zero amount or by raising the token's nonce through another permit, or simply wait for the deadline; if the spender is malicious, revoke the allowance and avoid signing broad permits in the future."
      },
      {
        "q": "Does revoking the allowance cancel the permit?",
        "a": "No, the signed permit can still be submitted later until its nonce is used or the deadline passes."
      },
      {
        "q": "How do I check the nonce?",
        "a": "Call the token contract's nonces function for your address to read the current nonce."
      },
      {
        "q": "Can anyone submit the permit?",
        "a": "Yes, once signed, anyone holding it can submit it before the deadline."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Should I revoke unlimited token approvals, and how do I do it?",
        "d": "An unlimited approval lets a spender move that token forever; revoke it to zero when the dApp no longer needs it"
      },
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
        "d": "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-7702-delegation-approvals",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Does an EIP-7702 delegation affect my existing token approvals?",
    "shortQ": "Your token approvals stay the same because the address does not change with an EIP-7702 delegation; what changes is the code that runs for that address, so a malicious delegate implementation could use your approvals if it is authorized to make calls. Check the delegate's code and permissions, and revoke the delegation if you do not trust it.",
    "title": "EIP-7702 Delegation and Existing Approvals | AutoCat",
    "desc": "Your token approvals stay the same because the address does not change with an EIP-7702 delegation; what changes is the code that runs for that address, so a malicious delegate implementation could…",
    "keywords": "crypto revoke 7702 delegation approvals, security · approvals & revoke, does an eip-7702 delegation affect my existing token approvals",
    "lede": "The approval is a property of the address, and 7702 changes the code of that address, so the delegate's code can act with the account's existing authority.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Your token approvals stay the same because the address does not change with an EIP-7702 delegation; what changes is the code that runs for that address, so a malicious delegate implementation could use your approvals if it is authorized to make calls."
      },
      {
        "b": "Most common cause.",
        "t": "The user delegated to an implementation that could call any contract and it used existing approvals."
      },
      {
        "b": "The fix.",
        "t": "Check the delegate implementation's code and its ability to call arbitrary contracts."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The approval is a property of the address, and 7702 changes the code of that address, so the delegate's code can act with the account's existing authority."
        ],
        "code": {
          "lines": [
            "allowances unchanged by delegation",
            "delegated code can call token.transferFrom(sender=you, ...)",
            "// check delegate implementation for arbitrary calls"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user delegated to an implementation that could call any contract and it used existing approvals.",
          "The delegate was a legitimate smart wallet that only executed signed user intents.",
          "The user revoked the delegation and the address returned to a plain EOA with its approvals."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the delegate implementation's code and its ability to call arbitrary contracts.",
          "Use audited smart account implementations for 7702 delegation.",
          "Revoke the delegation with a zero-address authorization if unsure."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does an EIP-7702 delegation affect my existing token approvals?",
        "a": "Your token approvals stay the same because the address does not change with an EIP-7702 delegation; what changes is the code that runs for that address, so a malicious delegate implementation could use your approvals if it is authorized to make calls. Check the delegate's code and permissions, and revoke the delegation if you do not trust it."
      },
      {
        "q": "Do my approvals get reset on delegation?",
        "a": "No, the address is the same and its allowances are unchanged."
      },
      {
        "q": "Is the delegate able to move funds without my signature?",
        "a": "Only if its code includes such a path and someone can trigger it."
      },
      {
        "q": "What if I revoke the delegation?",
        "a": "The address goes back to a plain EOA and the delegate code no longer runs."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-erc20-allowance-read-onchain.html",
        "t": "How do I check the token allowance I've granted to a spender?",
        "d": "Read token.allowance(owner, spender) on the token's contract (via the explorer's Read Contract tab, eth_call, or a wallet/repo tool). It…"
      },
      {
        "h": "/qa/crypto-approval-revoke-multicall-batch-gas.html",
        "t": "Can I revoke several token approvals in one transaction?",
        "d": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-honeypot-approval",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Why can't I revoke an approval on a honeypot or scam token?",
    "shortQ": "Some scam tokens implement approve with a restriction such as blocking zero or blocking the owner after a first approval, so a revoke transaction reverts and the allowance stays; in the worst case the token contract's own logic traps transfers. You do not need to revoke a hostile token's allowance to protect yourself if you never approved it to a valuable spender, and you should not interact with the token at all.",
    "title": "Honeypot Token: Why Revoke Fails | AutoCat",
    "desc": "Some scam tokens implement approve with a restriction such as blocking zero or blocking the owner after a first approval, so a revoke transaction reverts and the allowance stays; in the worst case…",
    "keywords": "crypto revoke honeypot approval, security · approvals & revoke, why can't i revoke an approval on a honeypot or scam token",
    "lede": "The token contract controls its own allowance logic, so a malicious token can refuse the revoke call.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Some scam tokens implement approve with a restriction such as blocking zero or blocking the owner after a first approval, so a revoke transaction reverts and the allowance stays; in the worst case the token contract's own logic traps transfers."
      },
      {
        "b": "Why it happens.",
        "t": "The user tried to revoke an approval on a bait token and the transaction reverted."
      },
      {
        "b": "What to do.",
        "t": "Do not interact with suspicious tokens at all."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The token contract controls its own allowance logic, so a malicious token can refuse the revoke call."
        ],
        "code": {
          "lines": [
            "// scam token approve",
            "require(amount > 0) or require(!blocked[msg.sender])",
            "// revoke reverts; the token is malicious anyway",
            "// do not interact; revoke other real tokens"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user tried to revoke an approval on a bait token and the transaction reverted.",
          "The honeypot token blocked sells and the revoke as well.",
          "The user ignored the scam token and revoked approvals on real tokens they believed were at risk."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Do not interact with suspicious tokens at all.",
          "Check the real token contracts you hold and revoke approvals there.",
          "Treat a failed revoke on an unknown token as another sign it is malicious."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I revoke an approval on a honeypot or scam token?",
        "a": "Some scam tokens implement approve with a restriction such as blocking zero or blocking the owner after a first approval, so a revoke transaction reverts and the allowance stays; in the worst case the token contract's own logic traps transfers. You do not need to revoke a hostile token's allowance to protect yourself if you never approved it to a valuable spender, and you should not interact with the token at all."
      },
      {
        "q": "Can a scam token use my other tokens?",
        "a": "Not by itself, unless you approved a malicious spender that controls both."
      },
      {
        "q": "Is it dangerous to leave the approval?",
        "a": "The allowance only affects that malicious token, not your other assets."
      },
      {
        "q": "Should I still try to revoke?",
        "a": "If the revoke reverts, it is likely a scam token; focus on your real assets."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
        "d": "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance…"
      },
      {
        "h": "/qa/crypto-approval-permit-signature-nonce-replay.html",
        "t": "Why can't an EIP-2612 permit signature be replayed?",
        "d": "An EIP-2612 permit is an off-chain signature that approves a spender without a transaction. Replay is prevented by a per-owner nonce…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-expensive-token-approve",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Why is revoking some token approvals much more expensive?",
    "shortQ": "Revoke cost depends on the token's implementation: some tokens write extra storage or run hooks on every approve, and some first-time operations write a new slot, so the gas can be much higher than for a standard token. A revoke from zero to zero or on a token that never had an allowance can also behave differently, so check the estimate before sending.",
    "title": "Why Some Revokes Cost More Gas | AutoCat",
    "desc": "Revoke cost depends on the token's implementation: some tokens write extra storage or run hooks on every approve, and some first-time operations write a new slot, so the gas can be much higher than…",
    "keywords": "crypto revoke expensive token approve, security · approvals & revoke, why is revoking some token approvals much more expensive",
    "lede": "The approve function's code and the storage changes it makes decide the gas, not a single fixed revoke cost.",
    "short": [
      {
        "b": "In short.",
        "t": "Revoke cost depends on the token's implementation: some tokens write extra storage or run hooks on every approve, and some first-time operations write a new slot, so the gas can be much higher than for a standard token."
      },
      {
        "b": "Usual trigger.",
        "t": "The revoke on a rebasing token cost far more than a standard approve."
      },
      {
        "b": "How to resolve it.",
        "t": "Estimate the revoke transaction gas before sending."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The approve function's code and the storage changes it makes decide the gas, not a single fixed revoke cost."
        ],
        "code": {
          "lines": [
            "// gas drivers",
            "storage slot writes (20,000 each)",
            "hooks / fee logic on transfer or approve",
            "// estimate before sending the revoke tx"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The revoke on a rebasing token cost far more than a standard approve.",
          "The token's approve ran extra logic and the gas estimate was high.",
          "The token had no allowance and the approve still cost a full write."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Estimate the revoke transaction gas before sending.",
          "Revoke at low base fee times for expensive tokens.",
          "Batch revokes only if the failing token risk is low."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is revoking some token approvals much more expensive?",
        "a": "Revoke cost depends on the token's implementation: some tokens write extra storage or run hooks on every approve, and some first-time operations write a new slot, so the gas can be much higher than for a standard token. A revoke from zero to zero or on a token that never had an allowance can also behave differently, so check the estimate before sending."
      },
      {
        "q": "Does revoking always cost the same?",
        "a": "No, the gas depends on the token contract's implementation and how it stores allowances."
      },
      {
        "q": "Why is a rebasing token expensive?",
        "a": "It may update additional state on every approve or balance change."
      },
      {
        "q": "Can I avoid the cost?",
        "a": "If the allowance is small and the spender is trusted, you may choose not to revoke it."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-address-poisoning-vanity-match.html",
        "t": "How does address poisoning use lookalike addresses in transaction history?",
        "d": "Address poisoning sends tiny zero-value or dust transactions from an attacker address that shares the first and last several characters…"
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-check-multiple-wallets",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "How do I check approvals across several wallets?",
    "shortQ": "Approvals are per address on chain, so a revoke tool reads each wallet separately; connect each address in turn or use a portfolio tool that shows approvals for several addresses, and for each one list the token, the spender and the remaining allowance. For hardware or watch-only wallets, add the address as a watch address to inspect it without the key present.",
    "title": "Checking Approvals on Multiple Wallets | AutoCat",
    "desc": "Approvals are per address on chain, so a revoke tool reads each wallet separately; connect each address in turn or use a portfolio tool that shows approvals for several addresses, and for each one…",
    "keywords": "crypto revoke check multiple wallets, security · approvals & revoke, how do i check approvals across several wallets",
    "lede": "Each owner address has its own allowance entries, so there is no combined view unless a tool queries each address for you.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Approvals are per address on chain, so a revoke tool reads each wallet separately; connect each address in turn or use a portfolio tool that shows approvals for several addresses, and for each one list the token, the spender and the remaining allowance."
      },
      {
        "b": "Common trigger.",
        "t": "The user checked one wallet and forgot the approvals on another address they had used."
      },
      {
        "b": "What fixes it.",
        "t": "Inspect each address you have used for approvals."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Each owner address has its own allowance entries, so there is no combined view unless a tool queries each address for you."
        ],
        "code": {
          "lines": [
            "// per address",
            "for each token: allowance(owner, spender)",
            "// tools: revoke.cash / portfolio trackers with approvals view",
            "// watch-only: add address, no key needed to inspect"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user checked one wallet and forgot the approvals on another address they had used.",
          "The watch-only address showed approvals that the user had forgotten.",
          "The tool only showed the connected wallet and not the other addresses."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Inspect each address you have used for approvals.",
          "Add watch-only addresses to revoke tools to check without connecting keys.",
          "Record which wallet was approved to which dapp."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check approvals across several wallets?",
        "a": "Approvals are per address on chain, so a revoke tool reads each wallet separately; connect each address in turn or use a portfolio tool that shows approvals for several addresses, and for each one list the token, the spender and the remaining allowance. For hardware or watch-only wallets, add the address as a watch address to inspect it without the key present."
      },
      {
        "q": "Can I revoke from a watch-only address?",
        "a": "No, revoking needs the owner's signature; watch-only is for inspection."
      },
      {
        "q": "Do approvals exist on L2s separately?",
        "a": "Yes, each chain has its own token contracts and therefore separate approvals."
      },
      {
        "q": "Are old addresses still at risk?",
        "a": "Yes, if they hold assets or approved spenders that were exploited."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-permit2-allowance-transfer-expiry.html",
        "t": "How does Permit2's AllowanceTransfer expiration work?",
        "d": "Permit2 has two modes: SignatureTransfer (single-use, no stored allowance, nonce bitmap) and AllowanceTransfer (you sign a…"
      },
      {
        "h": "/qa/crypto-approval-token-approval-deadline-swap.html",
        "t": "What is the deadline in a token swap and why did my swap expire?",
        "d": "A DEX swap transaction includes a deadline timestamp: if the transaction is mined after it, the swap reverts (Expired) and you only pay…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-read-approval-log-spender",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "How do I read an approval transaction log to find the spender?",
    "shortQ": "An ERC-20 Approval event has the owner, the spender and the value as topics and data, and an ERC-721 ApprovalForAll event has the owner, the operator and a boolean, so the spender or operator is the address after the owner in the log. Look at the transaction that granted the approval on an explorer's logs tab and decode the event to see exactly which address was approved.",
    "title": "Read Approval Logs to Find Spender | AutoCat",
    "desc": "An ERC-20 Approval event has the owner, the spender and the value as topics and data, and an ERC-721 ApprovalForAll event has the owner, the operator and a boolean, so the spender or operator is the…",
    "keywords": "crypto revoke read approval log, security · approvals & revoke, how do i read an approval transaction log to find the spender",
    "lede": "The event emitted by approve records the spender, which is the address that needs to be passed to the revoke call.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An ERC-20 Approval event has the owner, the spender and the value as topics and data, and an ERC-721 ApprovalForAll event has the owner, the operator and a boolean, so the spender or operator is the address after the owner in the log."
      },
      {
        "b": "Most common cause.",
        "t": "The user read the approval log for a different token and revoked the wrong spender."
      },
      {
        "b": "The fix.",
        "t": "Open the approval transaction on the explorer and decode the Approval log."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The event emitted by approve records the spender, which is the address that needs to be passed to the revoke call."
        ],
        "code": {
          "lines": [
            "event Approval(address indexed owner, address indexed spender, uint256 value)",
            "topics[1] = owner, topics[2] = spender, data = value",
            "event ApprovalForAll(address indexed owner, address indexed operator, bool approved)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user read the approval log for a different token and revoked the wrong spender.",
          "The spender was a proxy contract and the approval event listed its address.",
          "The explorer was showing an internal call and the log was in the transaction's logs tab."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Open the approval transaction on the explorer and decode the Approval log.",
          "Use the spender address from the log in the revoke call.",
          "Check the token contract and the chain where the approval was made."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read an approval transaction log to find the spender?",
        "a": "An ERC-20 Approval event has the owner, the spender and the value as topics and data, and an ERC-721 ApprovalForAll event has the owner, the operator and a boolean, so the spender or operator is the address after the owner in the log. Look at the transaction that granted the approval on an explorer's logs tab and decode the event to see exactly which address was approved."
      },
      {
        "q": "Where is the spender in the log?",
        "a": "It is the second indexed topic after the owner for ERC-20 Approval events."
      },
      {
        "q": "What about unlimited approvals?",
        "a": "The value data shown is the max uint256 value, which means the approval is unlimited."
      },
      {
        "q": "Can a revoke use this log?",
        "a": "Yes, it is exactly the spender address you pass to approve(spender, 0)."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/crypto-approval-unlimited-vs-exact-allowance.html",
        "t": "Is an unlimited token approval dangerous?",
        "d": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until…"
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-approval-event-meaning",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "What does the Approval event in a transaction mean?",
    "shortQ": "The Approval event is emitted by the token when an allowance is set, showing the owner, the spender and the new amount, and it is the record of every approval change including revokes when the amount is zero. It does not mean tokens moved: a transferFrom emits Transfer, while Approval only says the permission changed.",
    "title": "ERC-20 Approval Event Explained | AutoCat",
    "desc": "The Approval event is emitted by the token when an allowance is set, showing the owner, the spender and the new amount, and it is the record of every approval change including revokes when the amount…",
    "keywords": "crypto revoke approval event meaning, security · approvals & revoke, what does the approval event in a transaction mean",
    "lede": "Approval is an allowance bookkeeping event, separate from a Transfer event that actually moves the tokens.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The Approval event is emitted by the token when an allowance is set, showing the owner, the spender and the new amount, and it is the record of every approval change including revokes when the amount is zero."
      },
      {
        "b": "Why it happens.",
        "t": "The user saw an Approval event and thought their tokens had been transferred."
      },
      {
        "b": "What to do.",
        "t": "Read Approval as a permission change and Transfer as actual movement."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Approval is an allowance bookkeeping event, separate from a Transfer event that actually moves the tokens."
        ],
        "code": {
          "lines": [
            "Approval(owner, spender, value) -> allowance set",
            "Transfer(from, to, value) -> tokens moved",
            "// a revoke emits Approval(owner, spender, 0)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user saw an Approval event and thought their tokens had been transferred.",
          "The Approval event had value zero and confirmed the revoke succeeded.",
          "The token emitted Approval during a transferFrom as it reduced the remaining allowance."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read Approval as a permission change and Transfer as actual movement.",
          "Check the amount in the event to see what the new allowance is.",
          "Watch for Approval events from unknown spenders as a warning sign."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the Approval event in a transaction mean?",
        "a": "The Approval event is emitted by the token when an allowance is set, showing the owner, the spender and the new amount, and it is the record of every approval change including revokes when the amount is zero. It does not mean tokens moved: a transferFrom emits Transfer, while Approval only says the permission changed."
      },
      {
        "q": "Does Approval move tokens?",
        "a": "No, it only sets the allowance; a Transfer event is emitted when tokens move."
      },
      {
        "q": "Does transferFrom emit Approval?",
        "a": "Many tokens emit an Approval with the reduced remaining allowance after a transferFrom."
      },
      {
        "q": "How do I see a revoke?",
        "a": "Look for an Approval event with value zero for that owner and spender."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-approval-token-approval-deadline-swap.html",
        "t": "What is the deadline in a token swap and why did my swap expire?",
        "d": "A DEX swap transaction includes a deadline timestamp: if the transaction is mined after it, the swap reverts (Expired) and you only pay…"
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-staking-contract-approval",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Do staking or restaking deposits leave token approvals behind?",
    "shortQ": "Depositing a liquid staking token or an ERC-20 into a staking or restaking contract usually requires an approve to that contract, and the allowance stays until used or revoked; if you approved an unlimited amount, the contract keeps the ability to pull more. After you finish with a protocol, check the allowance to its staking contract and revoke it if you will not use it again.",
    "title": "Staking Deposits: Approvals Left Behind | AutoCat",
    "desc": "Depositing a liquid staking token or an ERC-20 into a staking or restaking contract usually requires an approve to that contract, and the allowance stays until used or revoked; if you approved an…",
    "keywords": "crypto revoke staking contract approval, security · approvals & revoke, do staking or restaking deposits leave token approvals behind",
    "lede": "Staking is a spender action on your token, so the same allowance logic applies as with a DEX.",
    "short": [
      {
        "b": "In short.",
        "t": "Depositing a liquid staking token or an ERC-20 into a staking or restaking contract usually requires an approve to that contract, and the allowance stays until used or revoked; if you approved an unlimited amount, the contract keeps the ability to pull more."
      },
      {
        "b": "Usual trigger.",
        "t": "The user approved an unlimited amount to a restaking contract and left it after depositing."
      },
      {
        "b": "How to resolve it.",
        "t": "Use exact approvals for staking deposits and revoke leftover allowances."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Staking is a spender action on your token, so the same allowance logic applies as with a DEX."
        ],
        "code": {
          "lines": [
            "token.approve(stakingContract, amount)",
            "deposit -> transferFrom(stakingContract, amount)",
            "// unlimited approval remains after deposit; revoke when done"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user approved an unlimited amount to a restaking contract and left it after depositing.",
          "The protocol was exploited and the leftover allowance to its contract was revoked.",
          "An exact approval was spent on deposit and no revoke was needed."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use exact approvals for staking deposits and revoke leftover allowances.",
          "Review approvals to staking and restaking contracts after you exit.",
          "Prefer protocols that support permit-based deposits or exact approvals."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do staking or restaking deposits leave token approvals behind?",
        "a": "Depositing a liquid staking token or an ERC-20 into a staking or restaking contract usually requires an approve to that contract, and the allowance stays until used or revoked; if you approved an unlimited amount, the contract keeps the ability to pull more. After you finish with a protocol, check the allowance to its staking contract and revoke it if you will not use it again."
      },
      {
        "q": "Does the staking contract need an unlimited approval?",
        "a": "No, it only needs an allowance at least equal to the deposit amount."
      },
      {
        "q": "Does withdrawing need an approval?",
        "a": "No, withdrawing uses your staked token or receipt token, not an allowance to the staking contract."
      },
      {
        "q": "Can I revoke while staked?",
        "a": "Yes, revoking the leftover allowance does not affect your staked position."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/crypto-approval-address-poisoning-vanity-match.html",
        "t": "How does address poisoning use lookalike addresses in transaction history?",
        "d": "Address poisoning sends tiny zero-value or dust transactions from an attacker address that shares the first and last several characters…"
      },
      {
        "h": "/qa/crypto-approval-permit2-allowance-transfer-expiry.html",
        "t": "How does Permit2's AllowanceTransfer expiration work?",
        "d": "Permit2 has two modes: SignatureTransfer (single-use, no stored allowance, nonce bitmap) and AllowanceTransfer (you sign a…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-key-leaked-is-enough",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "My wallet key leaked; is revoking approvals enough?",
    "shortQ": "No. If the private key is compromised the attacker controls the address itself and can send all native tokens and tokens directly, so revoking approvals, moving ETH or changing settings does not stop them. Move everything of value to a new wallet generated on a clean device immediately, then revoke any remaining approvals from the old wallet once it is empty.",
    "title": "Key Leaked: Revoking Approvals Is Not Enough | AutoCat",
    "desc": "No. If the private key is compromised the attacker controls the address itself and can send all native tokens and tokens directly, so revoking approvals, moving ETH or changing settings does not stop…",
    "keywords": "crypto revoke key leaked is, security · approvals & revoke, my wallet key leaked; is revoking approvals enough",
    "lede": "A leaked key gives full control of the account, including direct transfers, so the only defense is moving funds to a fresh key.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "No. If the private key is compromised the attacker controls the address itself and can send all native tokens and tokens directly, so revoking approvals, moving ETH or changing settings does not stop…."
      },
      {
        "b": "Common trigger.",
        "t": "The user revoked approvals but the attacker still transferred the remaining tokens directly."
      },
      {
        "b": "What fixes it.",
        "t": "Create a new wallet on a clean device and move all assets to it immediately."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A leaked key gives full control of the account, including direct transfers, so the only defense is moving funds to a fresh key."
        ],
        "code": {
          "lines": [
            "// leaked key",
            "attacker signs any transaction from the address",
            "// action: new seed on clean device, transfer all assets out",
            "// old wallet: revoke/ignore after empty"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user revoked approvals but the attacker still transferred the remaining tokens directly.",
          "The user moved ETH but left ERC-20 tokens in the old wallet and they were taken.",
          "The new wallet was created on the same infected device and was also compromised."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Create a new wallet on a clean device and move all assets to it immediately.",
          "Do not reuse the leaked key for anything.",
          "After the old wallet is empty, you may revoke its approvals for hygiene."
        ]
      }
    ],
    "faq": [
      {
        "q": "My wallet key leaked; is revoking approvals enough?",
        "a": "No. If the private key is compromised the attacker controls the address itself and can send all native tokens and tokens directly, so revoking approvals, moving ETH or changing settings does not stop them. Move everything of value to a new wallet generated on a clean device immediately, then revoke any remaining approvals from the old wallet once it is empty."
      },
      {
        "q": "Can I change my key for the same address?",
        "a": "No, the address is derived from the key, so a new key means a new address."
      },
      {
        "q": "What about tokens in staking or vesting?",
        "a": "Claim or exit staked and vesting positions as fast as possible into the new wallet."
      },
      {
        "q": "Is a hardware wallet enough if the device is infected?",
        "a": "A hardware wallet generates keys on the device, so the seed is not exposed to the PC."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-usdc-transferwithauthorization-eip3009.html",
        "t": "What is EIP-3009 transferWithAuthorization and does USDC support it?",
        "d": "EIP-3009 lets a signer authorize a transfer with a signature: transferWithAuthorization(from, to, value, validAfter, validBefore, nonce, v,…"
      },
      {
        "h": "/qa/crypto-approval-revoke-multicall-batch-gas.html",
        "t": "Can I revoke several token approvals in one transaction?",
        "d": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-etherscan-approvals-view",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Does Etherscan show my token approvals?",
    "shortQ": "Etherscan has a token approvals page for an address that lists ERC-20 allowances and NFT operator approvals, and it lets you send the revoke transaction with a connected wallet. It is a read and transaction builder for the allowances already on chain, so the usual caution applies: verify the spender address and the transaction's approve amount before confirming.",
    "title": "Etherscan Token Approvals View | AutoCat",
    "desc": "Etherscan has a token approvals page for an address that lists ERC-20 allowances and NFT operator approvals, and it lets you send the revoke transaction with a connected wallet.",
    "keywords": "crypto revoke etherscan approvals view, security · approvals & revoke, does etherscan show my token approvals",
    "lede": "The explorer's approvals page reads the owner's allowances across tokens and builds revoke calls, which your wallet still signs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Etherscan has a token approvals page for an address that lists ERC-20 allowances and NFT operator approvals, and it lets you send the revoke transaction with a connected wallet."
      },
      {
        "b": "Most common cause.",
        "t": "The approvals page listed old spenders the user had forgotten about."
      },
      {
        "b": "The fix.",
        "t": "Use the explorer's approvals page to review spenders per address."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The explorer's approvals page reads the owner's allowances across tokens and builds revoke calls, which your wallet still signs."
        ],
        "code": {
          "lines": [
            "Etherscan: address > Token Approvals",
            "// lists token, spender, allowance",
            "// revoke -> wallet signs approve(spender,0)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The approvals page listed old spenders the user had forgotten about.",
          "The user revoked from the explorer with the wrong spender and nothing changed.",
          "The page did not show approvals on another chain."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the explorer's approvals page to review spenders per address.",
          "Verify the spender and confirm the revoke transaction in the wallet.",
          "Check each chain's explorer for approvals on that chain."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Etherscan show my token approvals?",
        "a": "Etherscan has a token approvals page for an address that lists ERC-20 allowances and NFT operator approvals, and it lets you send the revoke transaction with a connected wallet. It is a read and transaction builder for the allowances already on chain, so the usual caution applies: verify the spender address and the transaction's approve amount before confirming."
      },
      {
        "q": "Is the approvals page free to read?",
        "a": "Yes, reading approvals is free, while revoking still costs network gas."
      },
      {
        "q": "Does it cover L2s?",
        "a": "Each chain has its own explorer with a similar view for approvals on that chain."
      },
      {
        "q": "Can the page revoke without my signature?",
        "a": "No, the page only builds the transaction and your wallet still has to sign it."
      }
    ],
    "links": [
      {
        "h": "/glossary/permanent-delegate.html",
        "t": "Permanent delegate",
        "d": "The Token-2022 extension that keeps control after a transfer."
      },
      {
        "h": "/qa/crypto-approval-unlimited-vs-exact-allowance.html",
        "t": "Is an unlimited token approval dangerous?",
        "d": "An unlimited approval (allowance set to the max uint256) lets a spender move any amount of that token from your wallet at any time until…"
      },
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Why does Revoke.cash show a high gas estimate or fail when revoking an approval?",
        "d": "Revoke.cash builds a real on-chain transaction to reset each allowance; gas can be high because some tokens require setting the allowance…"
      }
    ]
  },
  {
    "slug": "crypto-revoke-approval-contract-upgrade-risk",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Approvals & Revoke",
    "question": "Why do approvals to upgradeable contracts carry extra risk?",
    "shortQ": "An approval to an upgradeable contract or a proxy stays valid when the implementation behind the proxy is upgraded, so new code can use your allowance even though you approved the old logic. Prefer exact approvals for upgradeable spenders, check who can upgrade the contract, and revoke if the project's ownership or implementation changes in a way you do not trust.",
    "title": "Approvals to Upgradeable Contracts: Extra Risk | AutoCat",
    "desc": "An approval to an upgradeable contract or a proxy stays valid when the implementation behind the proxy is upgraded, so new code can use your allowance even though you approved the old logic.",
    "keywords": "crypto revoke approval contract upgrade, security · approvals & revoke, why do approvals to upgradeable contracts carry extra risk",
    "lede": "The allowance is to the proxy address, and the proxy's code can change, so the permission follows whatever the new implementation does.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An approval to an upgradeable contract or a proxy stays valid when the implementation behind the proxy is upgraded, so new code can use your allowance even though you approved the old logic."
      },
      {
        "b": "Why it happens.",
        "t": "The protocol upgraded its proxy and the old unlimited approval was still valid for the new code."
      },
      {
        "b": "What to do.",
        "t": "Use exact approvals for upgradeable spenders."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The allowance is to the proxy address, and the proxy's code can change, so the permission follows whatever the new implementation does."
        ],
        "code": {
          "lines": [
            "token.approve(proxy, amount) -> allowance to proxy address",
            "proxy upgrades -> new implementation can call transferFrom",
            "// mitigation: exact approval, revoke on upgrade doubts"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The protocol upgraded its proxy and the old unlimited approval was still valid for the new code.",
          "The new implementation had a bug and existing approvals were at risk.",
          "The proxy's admin was a multisig that the user did not trust."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use exact approvals for upgradeable spenders.",
          "Check the proxy's admin and upgrade mechanism.",
          "Revoke approvals if an upgrade is announced and you no longer trust the project."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do approvals to upgradeable contracts carry extra risk?",
        "a": "An approval to an upgradeable contract or a proxy stays valid when the implementation behind the proxy is upgraded, so new code can use your allowance even though you approved the old logic. Prefer exact approvals for upgradeable spenders, check who can upgrade the contract, and revoke if the project's ownership or implementation changes in a way you do not trust."
      },
      {
        "q": "Does a new implementation change my allowance?",
        "a": "No, the allowance to the proxy address stays the same; the new code can use it."
      },
      {
        "q": "Can I block an upgrade?",
        "a": "Not as a user; you can only reduce your exposure by using exact approvals or revoking."
      },
      {
        "q": "Are all proxies upgradeable?",
        "a": "No, some contracts are immutable; check the code for an upgrade function."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval",
        "d": "What an allowance gives the spender and how to read it."
      },
      {
        "h": "/qa/crypto-approval-setapprovalforall-nft-revoke.html",
        "t": "How do I revoke setApprovalForAll on NFTs?",
        "d": "When you sell or use NFTs on a marketplace, you often call setApprovalForAll(marketplace, true), giving the marketplace operator the right…"
      },
      {
        "h": "/qa/crypto-approval-revoke-multicall-batch-gas.html",
        "t": "Can I revoke several token approvals in one transaction?",
        "d": "Yes, on the same chain you can batch multiple approve(spender, 0) calls using a multicall contract (such as Multicall3's aggregate) or a…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-seed-12-vs-24-words",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "Is a 12-word seed phrase less secure than 24 words?",
    "shortQ": "A 12-word BIP39 seed carries 128 bits of entropy and a 24-word seed carries 256 bits, and both are far beyond brute-force reach today, so the practical risk comes from how you store and enter the phrase, not from the word count. Most hardware wallets use 24 words by default, while 12 words is still considered secure and easier to back up.",
    "title": "12 vs 24 Word Seed Phrase Security | AutoCat",
    "desc": "A 12-word BIP39 seed carries 128 bits of entropy and a 24-word seed carries 256 bits, and both are far beyond brute-force reach today, so the practical risk comes from how you store and enter the…",
    "keywords": "crypto wallet seed 12 vs, security · seed & hardware wallets, is a 12-word seed phrase less secure than 24 words",
    "lede": "The word count sets the entropy: 12 words is 128 bits and 24 words is 256 bits, and both are practically unbreakable if kept secret.",
    "short": [
      {
        "b": "In short.",
        "t": "A 12-word BIP39 seed carries 128 bits of entropy and a 24-word seed carries 256 bits, and both are far beyond brute-force reach today, so the practical risk comes from how you store and enter the phrase, not from the word count."
      },
      {
        "b": "Usual trigger.",
        "t": "The user worried a 12-word seed could be brute forced and wanted to migrate."
      },
      {
        "b": "How to resolve it.",
        "t": "Use 24 words if the wallet offers it, but either length is secure if kept secret."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The word count sets the entropy: 12 words is 128 bits and 24 words is 256 bits, and both are practically unbreakable if kept secret."
        ],
        "code": {
          "lines": [
            "BIP39: 12 words -> 128 bits entropy (+4 checksum bits)",
            "24 words -> 256 bits entropy (+8 checksum bits)",
            "// attack risk is storage and phishing, not brute force"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user worried a 12-word seed could be brute forced and wanted to migrate.",
          "The 24-word seed was stored as a photo and the risk was the photo, not the length.",
          "The seed's word count was short because the device used a non-standard format."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use 24 words if the wallet offers it, but either length is secure if kept secret.",
          "Focus on backup storage and never entering the seed on a website.",
          "Back up the seed offline and verify the restore on a spare device."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a 12-word seed phrase less secure than 24 words?",
        "a": "A 12-word BIP39 seed carries 128 bits of entropy and a 24-word seed carries 256 bits, and both are far beyond brute-force reach today, so the practical risk comes from how you store and enter the phrase, not from the word count. Most hardware wallets use 24 words by default, while 12 words is still considered secure and easier to back up."
      },
      {
        "q": "Can a 12-word seed be brute forced?",
        "a": "Not with current computing; 128 bits of entropy is out of reach."
      },
      {
        "q": "Does word count affect transaction security?",
        "a": "No, signing security comes from the key and the device, not the phrase length."
      },
      {
        "q": "Should I split a 24-word seed?",
        "a": "If you split it, make sure a partial share cannot be used easily and the pieces are stored separately."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-keys-rogue-rpc-endpoint-simulation.html",
        "t": "Can a malicious RPC endpoint lie about my balance or a transaction simulation?",
        "d": "Yes: a custom RPC endpoint you add to your wallet (or a dApp uses) can return false data: wrong balances, fake token prices, fabricated…"
      },
      {
        "h": "/qa/crypto-ledger-paraswap-swap-sign.html",
        "t": "How do I sign a ParaSwap swap with a Ledger hardware wallet?",
        "d": "Swapping via ParaSwap (in Ledger Live Discover or the ParaSwap site) with a Ledger involves signing an ERC-20 approval for the spender (if…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-seed-checksum-invalid",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "Why does my seed phrase show an invalid checksum error?",
    "shortQ": "A BIP39 seed phrase includes a checksum derived from the words, so a single mistyped word, a wrong word order or a word from another language usually fails the checksum check. Re-check each word against your backup, verify the order and spelling, and be careful not to type the phrase into any online site while checking it.",
    "title": "Seed Phrase Invalid Checksum: Causes | AutoCat",
    "desc": "A BIP39 seed phrase includes a checksum derived from the words, so a single mistyped word, a wrong word order or a word from another language usually fails the checksum check.",
    "keywords": "crypto wallet seed checksum invalid, security · seed & hardware wallets, why does my seed phrase show an invalid checksum error",
    "lede": "The checksum is the last bits of the entropy hash encoded into the final word, so any error in the phrase makes the whole check fail.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A BIP39 seed phrase includes a checksum derived from the words, so a single mistyped word, a wrong word order or a word from another language usually fails the checksum check."
      },
      {
        "b": "Common trigger.",
        "t": "One word was mistyped and the restore failed the checksum."
      },
      {
        "b": "What fixes it.",
        "t": "Compare each word carefully with your offline backup and restore in your own wallet app."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The checksum is the last bits of the entropy hash encoded into the final word, so any error in the phrase makes the whole check fail."
        ],
        "code": {
          "lines": [
            "entropy -> words (11 bits each) + checksum bits in last word",
            "wrong word/order -> checksum mismatch",
            "// check offline: use your own wallet app or a hardware device"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "One word was mistyped and the restore failed the checksum.",
          "The words were in a different order than the original backup.",
          "The ledger backup used a different wordlist language than the restore app."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare each word carefully with your offline backup and restore in your own wallet app.",
          "Check the word list language matches the seed's language.",
          "Never enter the seed into an online site to check the checksum."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my seed phrase show an invalid checksum error?",
        "a": "A BIP39 seed phrase includes a checksum derived from the words, so a single mistyped word, a wrong word order or a word from another language usually fails the checksum check. Re-check each word against your backup, verify the order and spelling, and be careful not to type the phrase into any online site while checking it."
      },
      {
        "q": "Does an invalid checksum mean the seed is wrong?",
        "a": "Usually yes, a typo or wrong order; verify offline against the backup."
      },
      {
        "q": "Can a checksum error be ignored?",
        "a": "No, the wallet refuses to restore a phrase that fails its BIP39 checksum."
      },
      {
        "q": "What if the backup is damaged?",
        "a": "Recover the words from another copy or a backup method you used."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-keys-password-manager-master-password.html",
        "t": "How should I protect my password manager if it holds wallet passwords?",
        "d": "A password manager is useful for exchange passwords and notes, but its master password becomes a single point of failure: use a long,…"
      },
      {
        "h": "/qa/crypto-ledger-stax-screen-verify-address.html",
        "t": "How do I verify an address on a Ledger Stax before sending?",
        "d": "With Ledger Stax (and other Ledger devices) always compare the recipient address shown on the device's own screen with the one you intend…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-seed-word-not-in-list",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "Why is my seed word not in the BIP39 word list?",
    "shortQ": "BIP39 uses fixed wordlists per language and a word outside the list means it was misread from handwriting, misspelled, from a different language wordlist or the seed was generated by a non-BIP39 scheme. Check the spelling and the language, compare the word against the official list for that language, and restore on your own device rather than a website.",
    "title": "Seed Word Not in BIP39 Wordlist | AutoCat",
    "desc": "BIP39 uses fixed wordlists per language and a word outside the list means it was misread from handwriting, misspelled, from a different language wordlist or the seed was generated by a non-BIP39…",
    "keywords": "crypto wallet seed word not, security · seed & hardware wallets, why is my seed word not in the bip39 word list",
    "lede": "Only words from the official BIP39 list can appear in a valid phrase, so a word outside it points to a transcription or wordlist mismatch.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BIP39 uses fixed wordlists per language and a word outside the list means it was misread from handwriting, misspelled, from a different language wordlist or the seed was generated by a non-BIP39 scheme."
      },
      {
        "b": "Most common cause.",
        "t": "A handwritten word was misread and not in the list."
      },
      {
        "b": "The fix.",
        "t": "Check the word's spelling against the official BIP39 list for the right language."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Only words from the official BIP39 list can appear in a valid phrase, so a word outside it points to a transcription or wordlist mismatch."
        ],
        "code": {
          "lines": [
            "BIP39 wordlists: English, Japanese, Korean, Spanish, ...",
            "// 2048 words per list",
            "check word against the list for the seed's language"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A handwritten word was misread and not in the list.",
          "The seed used a language wordlist different from the restore wallet's default.",
          "The words were from a non-BIP39 wallet scheme and unsupported by the app."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the word's spelling against the official BIP39 list for the right language.",
          "Select the seed's language wordlist in the restore app.",
          "Verify the seed format from the device or wallet that created it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my seed word not in the BIP39 word list?",
        "a": "BIP39 uses fixed wordlists per language and a word outside the list means it was misread from handwriting, misspelled, from a different language wordlist or the seed was generated by a non-BIP39 scheme. Check the spelling and the language, compare the word against the official list for that language, and restore on your own device rather than a website."
      },
      {
        "q": "Does every wallet use BIP39?",
        "a": "Most modern wallets do, but some use other schemes like SLIP39 or legacy formats."
      },
      {
        "q": "Can I guess the intended word?",
        "a": "Compare the handwriting with the list and use the checksum to verify the candidate offline."
      },
      {
        "q": "Where do I find the official list?",
        "a": "The BIP39 specification publishes the wordlists for each language."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-trezor-bridge-device-not-recognized.html",
        "t": "Why does Trezor Suite say 'Device not recognized' or fail to connect on Windows or Linux?",
        "d": "Trezor Suite reaches the device through Trezor Bridge or WebUSB; a missing Bridge service, udev rules that deny USB access on Linux, a…"
      },
      {
        "h": "/qa/crypto-keys-rogue-rpc-endpoint-simulation.html",
        "t": "Can a malicious RPC endpoint lie about my balance or a transaction simulation?",
        "d": "Yes: a custom RPC endpoint you add to your wallet (or a dApp uses) can return false data: wrong balances, fake token prices, fabricated…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-bip39-passphrase-25th-word",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "What is a BIP39 passphrase (25th word)?",
    "shortQ": "A BIP39 passphrase is a user-chosen string combined with the seed to derive a completely different set of addresses, so the same seed with different passphrases gives different wallets, and without the passphrase only the empty-passphrase wallet is visible. It adds protection if the seed is found, but losing the passphrase loses the wallet, and many people lose funds by forgetting they ever set one.",
    "title": "BIP39 Passphrase: The 25th Word | AutoCat",
    "desc": "A BIP39 passphrase is a user-chosen string combined with the seed to derive a completely different set of addresses, so the same seed with different passphrases gives different wallets, and without…",
    "keywords": "crypto wallet bip39 passphrase 25th, security · seed & hardware wallets, what is a bip39 passphrase (25th word)",
    "lede": "The passphrase is an extra secret mixed into key derivation, creating a hidden wallet that exists only when the same passphrase is entered.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A BIP39 passphrase is a user-chosen string combined with the seed to derive a completely different set of addresses, so the same seed with different passphrases gives different wallets, and without the passphrase only the empty-passphrase wallet is visible."
      },
      {
        "b": "Why it happens.",
        "t": "The user set a passphrase and later could not remember it, losing the hidden wallet."
      },
      {
        "b": "What to do.",
        "t": "Record the passphrase securely together with the seed backup."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The passphrase is an extra secret mixed into key derivation, creating a hidden wallet that exists only when the same passphrase is entered."
        ],
        "code": {
          "lines": [
            "seed_word_list + passphrase -> BIP39 seed (512 bits) -> keys",
            "same words + different passphrase -> different wallet",
            "// lost passphrase -> the hidden wallet cannot be recovered"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user set a passphrase and later could not remember it, losing the hidden wallet.",
          "The passphrase was entered with a typo and a different wallet opened with no funds.",
          "The passphrase was stored separately from the seed and the backup was incomplete."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Record the passphrase securely together with the seed backup.",
          "Test the restore with the passphrase on a spare device before moving funds.",
          "Be very careful with the exact characters and spacing of the passphrase."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a BIP39 passphrase (25th word)?",
        "a": "A BIP39 passphrase is a user-chosen string combined with the seed to derive a completely different set of addresses, so the same seed with different passphrases gives different wallets, and without the passphrase only the empty-passphrase wallet is visible. It adds protection if the seed is found, but losing the passphrase loses the wallet, and many people lose funds by forgetting they ever set one."
      },
      {
        "q": "Is a passphrase the same as a password in the app?",
        "a": "No, it is part of key derivation and is needed on any wallet to recover the hidden wallet."
      },
      {
        "q": "Can someone brute force a weak passphrase?",
        "a": "Yes if they find the seed; use a strong passphrase or a hardware-stored one."
      },
      {
        "q": "Does the seed alone show the hidden wallet?",
        "a": "No, only the empty-passphrase wallet is derived from the seed alone."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-ledger-connect-kit-supply-chain-attack.html",
        "t": "What was the Ledger Connect Kit incident and what does it teach?",
        "d": "In December 2023 an attacker compromised a Ledger employee's npm account and published a malicious version of Ledger Connect Kit, a…"
      },
      {
        "h": "/qa/crypto-hw-ledger-live-missing-account-derivation.html",
        "t": "Why is my account or balance missing in Ledger Live after connecting my Ledger?",
        "d": "An account missing in Ledger Live usually means you are looking at the wrong wallet: a passphrase wallet was not attached, the coin app was…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-passphrase-lost-recovery",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "What happens if I lose a BIP39 passphrase?",
    "shortQ": "If you lost the passphrase, the wallet derived from it cannot be recovered by computing your way around it; the seed alone only gives the wallet with an empty passphrase. If you remember parts of it, trying variants on your own offline device can help, but a forgettable passphrase should be stored like the seed itself in a secure offline backup.",
    "title": "Lost BIP39 Passphrase: Recovery Rules | AutoCat",
    "desc": "If you lost the passphrase, the wallet derived from it cannot be recovered by computing your way around it; the seed alone only gives the wallet with an empty passphrase.",
    "keywords": "crypto wallet passphrase lost recovery, security · seed & hardware wallets, what happens if i lose a bip39 passphrase",
    "lede": "The passphrase is part of the key derivation input, so without it the hidden wallet's keys are as lost as a seed is.",
    "short": [
      {
        "b": "In short.",
        "t": "If you lost the passphrase, the wallet derived from it cannot be recovered by computing your way around it; the seed alone only gives the wallet with an empty passphrase."
      },
      {
        "b": "Usual trigger.",
        "t": "The user set a passphrase years ago and could not recall it."
      },
      {
        "b": "How to resolve it.",
        "t": "Store the passphrase in the same secure offline backup plan as the seed."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The passphrase is part of the key derivation input, so without it the hidden wallet's keys are as lost as a seed is."
        ],
        "code": {
          "lines": [
            "seed -> empty-passphrase wallet (visible)",
            "seed + passphrase P -> hidden wallet (not derivable without P)",
            "// no backdoor; variants must be tried offline"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user set a passphrase years ago and could not recall it.",
          "The passphrase was stored in a password manager that was lost.",
          "The user tried a few variants offline but did not find the one."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Store the passphrase in the same secure offline backup plan as the seed.",
          "Try plausible variants offline on your own device if you partially remember it.",
          "Do not use a passphrase without a reliable backup plan."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if I lose a BIP39 passphrase?",
        "a": "If you lost the passphrase, the wallet derived from it cannot be recovered by computing your way around it; the seed alone only gives the wallet with an empty passphrase. If you remember parts of it, trying variants on your own offline device can help, but a forgettable passphrase should be stored like the seed itself in a secure offline backup."
      },
      {
        "q": "Can the vendor help recover a passphrase?",
        "a": "No, only you can know the passphrase; the vendor has no recovery service for it."
      },
      {
        "q": "Is the empty-passphrase wallet still accessible?",
        "a": "Yes, the wallet derived with no passphrase is accessible from the seed alone."
      },
      {
        "q": "Should I use a passphrase at all?",
        "a": "It adds protection but only if you can reliably store and remember it."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-trezor-suite-bridge-troubleshoot.html",
        "t": "Why can't Trezor Suite find my device (bridge/connection error)?",
        "d": "Trezor Suite connects to the device via USB (WebUSB in browser or the Trezor Bridge service for the desktop app). If the device isn't…"
      },
      {
        "h": "/qa/crypto-keys-mnemonic-passphrase-derivation.html",
        "t": "How does BIP-39 derive a seed and wallet keys from a mnemonic?",
        "d": "BIP-39 converts the mnemonic words (plus optional passphrase) into a 512-bit seed using PBKDF2-HMAC-SHA512 with 2048 iterations and the…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-seed-language-wordlist",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "Does the language of a seed phrase matter?",
    "shortQ": "A seed generated with a non-English wordlist, such as Japanese, Korean or Spanish, must be restored with that language selected, because the same index in another list gives a different seed. Most wallets support the main BIP39 languages and ask you to choose the language during restore, so note the language with the backup.",
    "title": "Seed Phrase Language: Does It Matter | AutoCat",
    "desc": "A seed generated with a non-English wordlist, such as Japanese, Korean or Spanish, must be restored with that language selected, because the same index in another list gives a different seed.",
    "keywords": "crypto wallet seed language wordlist, security · seed & hardware wallets, does the language of a seed phrase matter",
    "lede": "Each BIP39 language is a different 2048-word list, and the words map to the same binary entropy only in the right list.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A seed generated with a non-English wordlist, such as Japanese, Korean or Spanish, must be restored with that language selected, because the same index in another list gives a different seed."
      },
      {
        "b": "Common trigger.",
        "t": "The restore app used English and could not find the Korean seed words."
      },
      {
        "b": "What fixes it.",
        "t": "Write the seed's language on the backup along with the words."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Each BIP39 language is a different 2048-word list, and the words map to the same binary entropy only in the right list."
        ],
        "code": {
          "lines": [
            "BIP39 lists: English, Japanese, Korean, French, Spanish, ...",
            "same words -> same seed only within the same language list",
            "// restore: select language"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The restore app used English and could not find the Korean seed words.",
          "The Japanese passphrase used full-width characters and the restore needed the Japanese list.",
          "The seed was generated in a language the user did not note down."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Write the seed's language on the backup along with the words.",
          "Select the same language when restoring in another wallet.",
          "Use a wallet that supports the wordlist language you choose."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the language of a seed phrase matter?",
        "a": "A seed generated with a non-English wordlist, such as Japanese, Korean or Spanish, must be restored with that language selected, because the same index in another list gives a different seed. Most wallets support the main BIP39 languages and ask you to choose the language during restore, so note the language with the backup."
      },
      {
        "q": "Can I convert a seed to English?",
        "a": "The words are different but the underlying entropy can be re-encoded using the right tool."
      },
      {
        "q": "Is a non-English seed less secure?",
        "a": "No, the entropy is the same; the language is just the encoding."
      },
      {
        "q": "What is the most supported language?",
        "a": "English is the most widely supported, and Japanese and Korean are supported by major wallets."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-trezor-passphrase-hidden-wallet.html",
        "t": "Why does my Trezor show an empty wallet after I enter my seed phrase or passphrase?",
        "d": "A passphrase opens a separate hidden wallet; the same seed with a different passphrase gives a different set of addresses"
      },
      {
        "h": "/qa/crypto-trezor-one-vs-safe-3.html",
        "t": "What is the difference between Trezor One and Trezor Safe 3?",
        "d": "Trezor One is the older, cheaper device with a small monochrome screen and two buttons, no secure element chip; Trezor Safe 3 (2024) adds a…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-seed-metal-plate-backup",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "Why use a metal plate to back up a seed phrase?",
    "shortQ": "A metal backup plate stamps the seed words into steel or titanium so the backup survives fire, water and physical damage that can destroy paper; it does not protect against a thief who finds it. Keep the plate somewhere secure and separate from the device, and choose a product that does not add a custom encoding you might not be able to decode later.",
    "title": "Metal Seed Plate Backups | AutoCat",
    "desc": "A metal backup plate stamps the seed words into steel or titanium so the backup survives fire, water and physical damage that can destroy paper; it does not protect against a thief who finds it.",
    "keywords": "crypto wallet seed metal plate, security · seed & hardware wallets, why use a metal plate to back up a seed phrase",
    "lede": "The risk a metal plate addresses is physical destruction of a paper backup, while theft and discovery risk must be handled by location and secrecy.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A metal backup plate stamps the seed words into steel or titanium so the backup survives fire, water and physical damage that can destroy paper; it does not protect against a thief who finds it."
      },
      {
        "b": "Most common cause.",
        "t": "The paper backup was damaged in a flood and the metal plate survived."
      },
      {
        "b": "The fix.",
        "t": "Use a metal plate for durability and store it securely away from the device."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The risk a metal plate addresses is physical destruction of a paper backup, while theft and discovery risk must be handled by location and secrecy."
        ],
        "code": {
          "lines": [
            "// threats",
            "paper: fire, water, ink fading",
            "metal plate: survives physical damage, still stealable",
            "// store it hidden/secure, separate from the device"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The paper backup was damaged in a flood and the metal plate survived.",
          "The metal plate was found by a thief and the seed was exposed.",
          "A custom plate scheme used an encoding the owner could not decode."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a metal plate for durability and store it securely away from the device.",
          "Choose a product that stamps the words directly so no custom decoding is needed.",
          "Consider splitting backups across locations if the risk model calls for it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why use a metal plate to back up a seed phrase?",
        "a": "A metal backup plate stamps the seed words into steel or titanium so the backup survives fire, water and physical damage that can destroy paper; it does not protect against a thief who finds it. Keep the plate somewhere secure and separate from the device, and choose a product that does not add a custom encoding you might not be able to decode later."
      },
      {
        "q": "Does a metal plate stop theft?",
        "a": "No, a thief who finds it has the words; physical security is still needed."
      },
      {
        "q": "Is titanium worth the cost?",
        "a": "It is stronger and more corrosion resistant than steel, but either improves on paper."
      },
      {
        "q": "Can I use a custom word encoding?",
        "a": "Only if you keep a clear recovery instruction; custom schemes risk losing access."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a hardware wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-hw-keystone-airgapped-qr-signing.html",
        "t": "How does a Keystone air-gapped wallet sign transactions with QR codes?",
        "d": "A Keystone hardware wallet has no USB, Wi-Fi or Bluetooth: the companion app on your phone builds a transaction and shows it as an animated…"
      },
      {
        "h": "/qa/crypto-trezor-firmware-verify-signature.html",
        "t": "How do I verify Trezor firmware is genuine before updating?",
        "d": "Trezor firmware is signed by SatoshiLabs; Trezor Suite verifies the signature before installing an update and shows the firmware…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-shamir-secret-sharing-seed",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "How does Shamir secret sharing split a seed phrase?",
    "shortQ": "Shamir secret sharing splits the secret into shares with a threshold, such as 3 of 5, so any threshold number of shares reconstructs the seed and fewer shares reveal nothing, and hardware wallets like Trezor and some seed backup products implement it. Choose the threshold so a loss of some shares is survivable but a theft of one location is not enough to recover.",
    "title": "Shamir Secret Sharing for Seed Backups | AutoCat",
    "desc": "Shamir secret sharing splits the secret into shares with a threshold, such as 3 of 5, so any threshold number of shares reconstructs the seed and fewer shares reveal nothing, and hardware wallets…",
    "keywords": "crypto wallet shamir secret sharing, security · seed & hardware wallets, how does shamir secret sharing split a seed phrase",
    "lede": "The secret is encoded as points on a polynomial, and any threshold of shares reconstructs it while fewer shares give no information about the secret.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Shamir secret sharing splits the secret into shares with a threshold, such as 3 of 5, so any threshold number of shares reconstructs the seed and fewer shares reveal nothing, and hardware wallets like Trezor and some seed backup products implement it."
      },
      {
        "b": "Why it happens.",
        "t": "The user chose 3 of 5 and stored all shares in one place, defeating the split."
      },
      {
        "b": "What to do.",
        "t": "Choose a threshold and distribution that matches your risk of loss and theft."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The secret is encoded as points on a polynomial, and any threshold of shares reconstructs it while fewer shares give no information about the secret."
        ],
        "code": {
          "lines": [
            "SLIP-39 / Shamir: split seed into n shares, threshold k",
            "any k shares -> reconstruct; k-1 shares -> no info",
            "// choose k of n: e.g. 2-of-3 or 3-of-5"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user chose 3 of 5 and stored all shares in one place, defeating the split.",
          "A share was lost and the remaining shares were still enough to recover.",
          "The shares were mislabeled and the restore failed until the correct set was used."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Choose a threshold and distribution that matches your risk of loss and theft.",
          "Store shares in separate secure locations and label them carefully.",
          "Test the recovery with the shares on a spare device before relying on it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Shamir secret sharing split a seed phrase?",
        "a": "Shamir secret sharing splits the secret into shares with a threshold, such as 3 of 5, so any threshold number of shares reconstructs the seed and fewer shares reveal nothing, and hardware wallets like Trezor and some seed backup products implement it. Choose the threshold so a loss of some shares is survivable but a theft of one location is not enough to recover."
      },
      {
        "q": "Is Shamir as secure as the seed itself?",
        "a": "It is as secure as the secrecy of the threshold number of shares."
      },
      {
        "q": "Can I use Shamir with any wallet?",
        "a": "The wallet must support the scheme, such as SLIP-39; otherwise you can restore by recomputing the seed."
      },
      {
        "q": "What if I lose more than n-k shares?",
        "a": "If fewer than k shares remain, the seed cannot be reconstructed and the wallet is unrecoverable."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a hardware wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-ledger-restore-24-words-process.html",
        "t": "How do I restore a Ledger wallet from its 24-word recovery phrase?",
        "d": "Restore on a Ledger: install Ledger Live (only from the official site), connect the device, choose 'Restore from recovery phrase' during…"
      },
      {
        "h": "/qa/crypto-seed-split-encrypted-usb-backup.html",
        "t": "Is an encrypted USB drive a good way to back up a seed phrase?",
        "d": "Storing an encrypted seed (e.g., VeraCrypt container, age/gpg-encrypted file with a strong passphrase) on a USB drive is possible but adds…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-seed-backup-multiple-locations",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "How should I store seed backups in multiple locations?",
    "shortQ": "Keep at least two backups in separate secure locations so a fire or flood cannot destroy all copies, and make sure a single thief cannot get enough information from one place to recover the seed; if any copy is partial, use a scheme like Shamir so one location is not enough. Never keep a digital photo or cloud note of the seed, since that is a single point of compromise.",
    "title": "Seed Backup: Multiple Locations Strategy | AutoCat",
    "desc": "Keep at least two backups in separate secure locations so a fire or flood cannot destroy all copies, and make sure a single thief cannot get enough information from one place to recover the seed; if…",
    "keywords": "crypto wallet seed backup multiple, security · seed & hardware wallets, how should i store seed backups in multiple locations",
    "lede": "Offline copies in separate physical locations protect against loss while the split of information protects against theft.",
    "short": [
      {
        "b": "In short.",
        "t": "Keep at least two backups in separate secure locations so a fire or flood cannot destroy all copies, and make sure a single thief cannot get enough information from one place to recover the seed; if any copy is partial, use a scheme like Shamir so one location is not enough."
      },
      {
        "b": "Usual trigger.",
        "t": "Both backups were in the same house and a fire destroyed them together."
      },
      {
        "b": "How to resolve it.",
        "t": "Store offline backups in multiple separate secure locations."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Offline copies in separate physical locations protect against loss while the split of information protects against theft."
        ],
        "code": {
          "lines": [
            "// strategy",
            "2+ offline backups, separate secure locations",
            "partial shares (Shamir) so one place is not enough",
            "// never: photo, cloud note, chat message"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Both backups were in the same house and a fire destroyed them together.",
          "One place held the whole seed and it was stolen.",
          "A digital photo of the seed in cloud storage was found in a breach."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Store offline backups in multiple separate secure locations.",
          "Use a split scheme so one location alone is not enough.",
          "Verify the backups are readable and restore on a spare device."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should I store seed backups in multiple locations?",
        "a": "Keep at least two backups in separate secure locations so a fire or flood cannot destroy all copies, and make sure a single thief cannot get enough information from one place to recover the seed; if any copy is partial, use a scheme like Shamir so one location is not enough. Never keep a digital photo or cloud note of the seed, since that is a single point of compromise."
      },
      {
        "q": "Is a bank safe deposit box a good location?",
        "a": "It is one option for a backup, though access and legal issues vary by jurisdiction."
      },
      {
        "q": "Should the backup be encrypted?",
        "a": "A full seed encryption adds a password you must also keep; split schemes are often simpler."
      },
      {
        "q": "How many copies are enough?",
        "a": "At least two, in separate locations, with your access plan in mind."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-ledger-stax-screen-verify-address.html",
        "t": "How do I verify an address on a Ledger Stax before sending?",
        "d": "With Ledger Stax (and other Ledger devices) always compare the recipient address shown on the device's own screen with the one you intend…"
      },
      {
        "h": "/qa/crypto-hw-ledger-firmware-update-interrupted.html",
        "t": "My Ledger firmware update was interrupted or failed — is my crypto safe?",
        "d": "Your funds are safe: the seed phrase lives in the device's secure element and is not erased by a failed update, so the device can usually…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-ledger-seed-import-hot-wallet",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "Can I import a hardware wallet seed into a hot wallet safely?",
    "shortQ": "Technically you can import the seed into a software wallet, but then the seed lives on an internet-connected device and the hardware wallet's security benefit is gone; anyone with that device can take the funds. If you need the same funds in a hot wallet, use a separate hot wallet with its own seed and transfer what you need, keeping the hardware seed offline.",
    "title": "Importing Hardware Wallet Seed to Hot Wallet | AutoCat",
    "desc": "Technically you can import the seed into a software wallet, but then the seed lives on an internet-connected device and the hardware wallet's security benefit is gone; anyone with that device can…",
    "keywords": "crypto wallet ledger seed import, security · seed & hardware wallets, can i import a hardware wallet seed into a hot wallet safely",
    "lede": "Importing moves the key material onto the computer or phone, which is exactly the exposure the hardware wallet was meant to avoid.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Technically you can import the seed into a software wallet, but then the seed lives on an internet-connected device and the hardware wallet's security benefit is gone; anyone with that device can take the funds."
      },
      {
        "b": "Common trigger.",
        "t": "The user imported the Ledger seed into a browser wallet and later lost funds to malware."
      },
      {
        "b": "What fixes it.",
        "t": "Never import a hardware wallet seed into a software wallet."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Importing moves the key material onto the computer or phone, which is exactly the exposure the hardware wallet was meant to avoid."
        ],
        "code": {
          "lines": [
            "// bad: hardware seed -> software wallet",
            "key now on internet-connected device",
            "// better: separate hot wallet seed, transfer small amounts as needed"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user imported the Ledger seed into a browser wallet and later lost funds to malware.",
          "The user restored the seed into a phone app to check balances and exposed it.",
          "The hardware seed was kept on the device and only a separate hot wallet was funded."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Never import a hardware wallet seed into a software wallet.",
          "Use a separate hot wallet with its own seed for daily spending.",
          "Keep the hardware wallet for long-term holdings and verify signing on the device."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I import a hardware wallet seed into a hot wallet safely?",
        "a": "Technically you can import the seed into a software wallet, but then the seed lives on an internet-connected device and the hardware wallet's security benefit is gone; anyone with that device can take the funds. If you need the same funds in a hot wallet, use a separate hot wallet with its own seed and transfer what you need, keeping the hardware seed offline."
      },
      {
        "q": "Can I view balances without importing?",
        "a": "Yes, use a watch-only address or connect the hardware wallet to the app."
      },
      {
        "q": "Is a hot wallet inherently unsafe?",
        "a": "It is exposed to malware and phishing, so it should hold only small spending amounts."
      },
      {
        "q": "What if I already imported it?",
        "a": "Move funds to a new seed on a hardware wallet and stop using the exposed one."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a hardware wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-hw-ledger-genuine-device-check.html",
        "t": "How do I check that a Ledger hardware wallet is genuine before using it?",
        "d": "Buy it from Ledger's official store or an authorised reseller, install Ledger Live from ledger.com, connect the device and run the genuine…"
      },
      {
        "h": "/qa/crypto-ledger-live-synchronization-error.html",
        "t": "How do I fix a Ledger Live synchronization error?",
        "d": "A sync error means Ledger Live cannot fetch your accounts from its blockchain explorers, not that your funds are gone"
      }
    ]
  },
  {
    "slug": "crypto-wallet-hardware-device-lost",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "What should I do if my hardware wallet is lost?",
    "shortQ": "If your hardware wallet is lost, your funds are still safe as long as your seed phrase is secure and the device PIN is not easily guessed, because the device alone does not contain the seed in usable form. Restore your seed on a new hardware wallet from the manufacturer, verify the addresses match your old ones, and consider moving funds to a new seed if you think the device could be cracked or the seed was exposed.",
    "title": "Hardware Wallet Lost: What to Do | AutoCat",
    "desc": "If your hardware wallet is lost, your funds are still safe as long as your seed phrase is secure and the device PIN is not easily guessed, because the device alone does not contain the seed in usable…",
    "keywords": "crypto wallet hardware device lost, security · seed & hardware wallets, what should i do if my hardware wallet is lost",
    "lede": "The hardware device is a signing tool with a PIN, while the seed is the real key; losing the device is not losing the funds unless the seed is also compromised.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If your hardware wallet is lost, your funds are still safe as long as your seed phrase is secure and the device PIN is not easily guessed, because the device alone does not contain the seed in usable form."
      },
      {
        "b": "Most common cause.",
        "t": "The user lost the device and restored the seed on a new one to access funds."
      },
      {
        "b": "The fix.",
        "t": "Restore the seed on a new hardware wallet and verify the addresses."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The hardware device is a signing tool with a PIN, while the seed is the real key; losing the device is not losing the funds unless the seed is also compromised."
        ],
        "code": {
          "lines": [
            "1. stay calm: funds are on chain, seed is the spare key",
            "2. restore seed on a new hardware wallet",
            "3. verify addresses match before transacting",
            "4. if PIN weak or seed exposed: move to new seed"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user lost the device and restored the seed on a new one to access funds.",
          "The lost device had a weak PIN and the user moved funds to a new seed.",
          "The user did not have the seed backup and could not recover."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Restore the seed on a new hardware wallet and verify the addresses.",
          "If the device had a short PIN or the seed may be exposed, generate a new seed and move funds.",
          "Keep the seed backup safe and offline at all times."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should I do if my hardware wallet is lost?",
        "a": "If your hardware wallet is lost, your funds are still safe as long as your seed phrase is secure and the device PIN is not easily guessed, because the device alone does not contain the seed in usable form. Restore your seed on a new hardware wallet from the manufacturer, verify the addresses match your old ones, and consider moving funds to a new seed if you think the device could be cracked or the seed was exposed."
      },
      {
        "q": "Should I report the lost device?",
        "a": "You can cancel the order card or report it, but the funds are secured by the seed and PIN."
      },
      {
        "q": "Is the device's PIN enough to protect funds if found?",
        "a": "A strong PIN makes a brute-force attack impractical, but it is a second layer, not the main protection."
      },
      {
        "q": "Do I need a new seed?",
        "a": "Not if the seed is secure and offline; if it was exposed or the PIN is weak, yes."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-hw-ledger-firmware-update-interrupted.html",
        "t": "My Ledger firmware update was interrupted or failed — is my crypto safe?",
        "d": "Your funds are safe: the seed phrase lives in the device's secure element and is not erased by a failed update, so the device can usually…"
      },
      {
        "h": "/qa/crypto-trezor-bridge-device-not-recognized.html",
        "t": "Why does Trezor Suite say 'Device not recognized' or fail to connect on Windows or Linux?",
        "d": "Trezor Suite reaches the device through Trezor Bridge or WebUSB; a missing Bridge service, udev rules that deny USB access on Linux, a…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-ledger-recovery-check-phrase",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "What does a hardware wallet's recovery check feature do?",
    "shortQ": "A recovery check lets the device verify that the words you enter match the seed currently stored on the device, without exposing the seed on the computer, so you can confirm your backup is correct. It is a read-only verification on the device screen and a good practice after setup or before relying on a backup for large balances.",
    "title": "Recovery Check: Verify Your Seed Backup | AutoCat",
    "desc": "A recovery check lets the device verify that the words you enter match the seed currently stored on the device, without exposing the seed on the computer, so you can confirm your backup is correct.",
    "keywords": "crypto wallet ledger recovery check, security · seed & hardware wallets, what does a hardware wallet's recovery check feature do",
    "lede": "The feature compares entered words against the device's stored seed in secure hardware and reports whether they match, rather than revealing the seed.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A recovery check lets the device verify that the words you enter match the seed currently stored on the device, without exposing the seed on the computer, so you can confirm your backup is correct."
      },
      {
        "b": "Why it happens.",
        "t": "The user ran the recovery check and discovered a word in the backup was wrong."
      },
      {
        "b": "What to do.",
        "t": "Run the recovery check after setup and after writing a backup."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The feature compares entered words against the device's stored seed in secure hardware and reports whether they match, rather than revealing the seed."
        ],
        "code": {
          "lines": [
            "device menu -> Recovery check / Verify backup",
            "enter seed words on device buttons",
            "// result: match / no match; seed stays on device"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user ran the recovery check and discovered a word in the backup was wrong.",
          "The device confirmed the backup matched before the user moved large funds.",
          "The recovery check required entering words on the device screen, not the computer."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Run the recovery check after setup and after writing a backup.",
          "Enter the words on the device itself, never on the computer.",
          "Repeat the check after any backup change."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a hardware wallet's recovery check feature do?",
        "a": "A recovery check lets the device verify that the words you enter match the seed currently stored on the device, without exposing the seed on the computer, so you can confirm your backup is correct. It is a read-only verification on the device screen and a good practice after setup or before relying on a backup for large balances."
      },
      {
        "q": "Does the recovery check reveal the seed?",
        "a": "No, it only confirms whether the words you enter match the stored seed."
      },
      {
        "q": "Is it the same as restoring?",
        "a": "No, restoring would wipe and re-import; the check just compares."
      },
      {
        "q": "Do all hardware wallets have it?",
        "a": "Many do, with names like Recovery Check or Backup Verification."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html",
        "t": "How do I spot a fake or tampered hardware wallet seed before the first withdrawal?",
        "d": "A genuine hardware wallet generates its seed on the device and never ships with a pre-written recovery phrase; a box with a scratch-off…"
      },
      {
        "h": "/qa/crypto-hw-ledger-passphrase-25th-word.html",
        "t": "What is a Ledger passphrase (the 25th word), and how do I not lose it?",
        "d": "A passphrase is an extra word or phrase you add to your 24-word seed: it creates a separate hidden wallet whose addresses exist only when…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-trezor-single-use-backup",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "What is a single-use seed backup on a hardware wallet?",
    "shortQ": "A single-use backup is a backup created once and then not shown again on the device, so the words are revealed only at that moment for you to record and the device never displays the full seed later. This limits shoulder-surfing and malware screen capture risk, and it makes your written backup the only way to recover, so store it carefully.",
    "title": "Single-Use Seed Backup Explained | AutoCat",
    "desc": "A single-use backup is a backup created once and then not shown again on the device, so the words are revealed only at that moment for you to record and the device never displays the full seed later.",
    "keywords": "crypto wallet trezor single use, security · seed & hardware wallets, what is a single-use seed backup on a hardware wallet",
    "lede": "Showing the seed only once reduces the chance of leaking it, but it also means a lost backup requires a new wallet.",
    "short": [
      {
        "b": "In short.",
        "t": "A single-use backup is a backup created once and then not shown again on the device, so the words are revealed only at that moment for you to record and the device never displays the full seed later."
      },
      {
        "b": "Usual trigger.",
        "t": "The user did not write the single-use backup down and could not recover it later."
      },
      {
        "b": "How to resolve it.",
        "t": "Write the seed carefully when it is shown once and verify it immediately."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Showing the seed only once reduces the chance of leaking it, but it also means a lost backup requires a new wallet."
        ],
        "code": {
          "lines": [
            "setup -> seed shown once -> record offline",
            "// device will not show the full seed again",
            "// recovery check can still verify without showing it"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user did not write the single-use backup down and could not recover it later.",
          "The words were shown once and recorded on the provided card.",
          "The device could verify a backup without displaying the seed again."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Write the seed carefully when it is shown once and verify it immediately.",
          "Use the recovery check to confirm the written backup is correct.",
          "Store the backup securely offline."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a single-use seed backup on a hardware wallet?",
        "a": "A single-use backup is a backup created once and then not shown again on the device, so the words are revealed only at that moment for you to record and the device never displays the full seed later. This limits shoulder-surfing and malware screen capture risk, and it makes your written backup the only way to recover, so store it carefully."
      },
      {
        "q": "Can I see the seed again later?",
        "a": "No, that is the point of a single-use backup; you can verify it with the recovery check instead."
      },
      {
        "q": "What if I need the seed to restore?",
        "a": "You restore the wallet using the written backup you recorded at the one-time display."
      },
      {
        "q": "Is this available on all devices?",
        "a": "It depends on the model and firmware; many hardware wallets offer a single-display setup."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-hw-ledger-recover-subscription-service.html",
        "t": "What is Ledger Recover, and should I subscribe to the seed backup service?",
        "d": "Ledger Recover is an optional paid subscription (provided by Coincover) that encrypts the entropy of your recovery phrase and splits it…"
      },
      {
        "h": "/qa/crypto-hw-keystone-airgapped-qr-signing.html",
        "t": "How does a Keystone air-gapped wallet sign transactions with QR codes?",
        "d": "A Keystone hardware wallet has no USB, Wi-Fi or Bluetooth: the companion app on your phone builds a transaction and shows it as an animated…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-hardware-clear-vs-blind-signing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "What is clear signing and why is blind signing riskier?",
    "shortQ": "With clear signing the hardware wallet's screen shows the transaction details, including the amount, the recipient and the contract function, so you can verify what you are approving; with blind signing it only shows a hash for a complex contract call that the device cannot parse. Blind signing shifts trust to the software that built the transaction, so prefer wallets and protocols that support clear signing and enable blind signing only when necessary.",
    "title": "Clear Signing vs Blind Signing on Hardware Wallets | AutoCat",
    "desc": "With clear signing the hardware wallet's screen shows the transaction details, including the amount, the recipient and the contract function, so you can verify what you are approving; with blind…",
    "keywords": "crypto wallet hardware clear vs, security · seed & hardware wallets, what is clear signing and why is blind signing riskier",
    "lede": "The device screen is the last place a malware on the computer cannot alter, so clear signing is what lets you verify the transaction yourself.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "With clear signing the hardware wallet's screen shows the transaction details, including the amount, the recipient and the contract function, so you can verify what you are approving; with blind signing it only shows a hash for a complex contract call that the device cannot parse."
      },
      {
        "b": "Common trigger.",
        "t": "The hardware wallet showed only a hash and the user signed without verifying the call."
      },
      {
        "b": "What fixes it.",
        "t": "Prefer wallets and dapps that support clear signing on your hardware device."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The device screen is the last place a malware on the computer cannot alter, so clear signing is what lets you verify the transaction yourself."
        ],
        "code": {
          "lines": [
            "// clear signing: device decodes and displays tx details",
            "// blind signing: device shows only a hash; computer builds the calldata",
            "// enable only when needed; read the hash source"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The hardware wallet showed only a hash and the user signed without verifying the call.",
          "A protocol supported clear signing and the device showed the amount and recipient.",
          "Blind signing was enabled by default and the user did not realize it."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Prefer wallets and dapps that support clear signing on your hardware device.",
          "Enable blind signing only for trusted contracts when necessary.",
          "Verify the recipient and amount on the device screen before approving."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is clear signing and why is blind signing riskier?",
        "a": "With clear signing the hardware wallet's screen shows the transaction details, including the amount, the recipient and the contract function, so you can verify what you are approving; with blind signing it only shows a hash for a complex contract call that the device cannot parse. Blind signing shifts trust to the software that built the transaction, so prefer wallets and protocols that support clear signing and enable blind signing only when necessary."
      },
      {
        "q": "Why does blind signing exist?",
        "a": "Some contract calls have data the device firmware cannot decode, so it asks you to trust the host computer."
      },
      {
        "q": "Can malware change the transaction with blind signing?",
        "a": "Yes, the host builds the calldata, so malware could substitute a different call and the device would only show a hash."
      },
      {
        "q": "How do I enable clear signing?",
        "a": "Use a hardware wallet and app that support it for the contract's function."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-ledger-live-synchronization-error.html",
        "t": "How do I fix a Ledger Live synchronization error?",
        "d": "A sync error means Ledger Live cannot fetch your accounts from its blockchain explorers, not that your funds are gone"
      },
      {
        "h": "/qa/crypto-keys-clipboard-clear-after-paste.html",
        "t": "Why should I clear the clipboard after copying a seed or private key?",
        "d": "Clipboard contents are readable by any app/extension on the device (and clipboard history/sync features on Windows, macOS, Android may…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-hardware-firmware-update-safety",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "Is it safe to update hardware wallet firmware?",
    "shortQ": "Firmware updates from the official wallet app are important security fixes and are safe when installed through the official app with the device connected directly, but you should never install firmware from a file or link sent by email or chat. Updates may require the seed for a restore only after a wipe, so keep your backup available and verify firmware signatures in the official app.",
    "title": "Hardware Wallet Firmware Updates: Safety | AutoCat",
    "desc": "Firmware updates from the official wallet app are important security fixes and are safe when installed through the official app with the device connected directly, but you should never install…",
    "keywords": "crypto wallet hardware firmware update, security · seed & hardware wallets, is it safe to update hardware wallet firmware",
    "lede": "Firmware is the device's operating code, and an update from the official signed source is how the manufacturer patches vulnerabilities.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Firmware updates from the official wallet app are important security fixes and are safe when installed through the official app with the device connected directly, but you should never install firmware from a file or link sent by email or chat."
      },
      {
        "b": "Most common cause.",
        "t": "The user received a fake firmware update email and did not install it."
      },
      {
        "b": "The fix.",
        "t": "Update only through the official app from the manufacturer's website."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Firmware is the device's operating code, and an update from the official signed source is how the manufacturer patches vulnerabilities."
        ],
        "code": {
          "lines": [
            "// safe update",
            "official app -> connect device -> verified firmware",
            "// never: firmware file from email/chat, unofficial app",
            "// have seed backup before a wipe-requiring update"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user received a fake firmware update email and did not install it.",
          "The update required a restore after a wipe and the seed backup was needed.",
          "The user updated through the official app and the firmware signature was verified."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Update only through the official app from the manufacturer's website.",
          "Never install firmware files from email, chat or unofficial links.",
          "Make sure the seed backup is available before any update that may wipe the device."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is it safe to update hardware wallet firmware?",
        "a": "Firmware updates from the official wallet app are important security fixes and are safe when installed through the official app with the device connected directly, but you should never install firmware from a file or link sent by email or chat. Updates may require the seed for a restore only after a wipe, so keep your backup available and verify firmware signatures in the official app."
      },
      {
        "q": "Can a firmware update steal the seed?",
        "a": "Official signed firmware does not; fake firmware from a phishing link can."
      },
      {
        "q": "Does updating reset the device?",
        "a": "Some major updates may require a restore, so keep the seed backup ready."
      },
      {
        "q": "How do I verify the firmware?",
        "a": "The official app checks the firmware signature before installing."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a hardware wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-slip39-shamir-shares-backup.html",
        "t": "What is SLIP-39 Shamir backup and how do shares work?",
        "d": "SLIP-39 splits a wallet seed into multiple share mnemonics (each 20 words) using Shamir's Secret Sharing: you choose a threshold (e.g.,…"
      },
      {
        "h": "/qa/crypto-hw-ledger-nano-wont-turn-on-charge.html",
        "t": "My Ledger Nano won't turn on or charge — what can I do?",
        "d": "Try the original cable in a direct powered USB port and leave it charging for about 30 minutes, hold the button and check whether the…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-ledger-address-change-firmware",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "Why did my hardware wallet address change after a firmware update or app change?",
    "shortQ": "A different address usually means a different derivation path, account index or passphrase state rather than a lost wallet, because firmware and app updates can change the default account or derivation setting shown in the interface. Check the derivation path and account in the app settings, confirm you are using the same seed and passphrase, and compare addresses before moving funds.",
    "title": "Why My Address Changed After an Update | AutoCat",
    "desc": "A different address usually means a different derivation path, account index or passphrase state rather than a lost wallet, because firmware and app updates can change the default account or…",
    "keywords": "crypto wallet ledger address change, security · seed & hardware wallets, why did my hardware wallet address change after a firmware update or app change",
    "lede": "The seed and derivation path decide the address, so a changed default path or account produces a different set of addresses from the same seed.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A different address usually means a different derivation path, account index or passphrase state rather than a lost wallet, because firmware and app updates can change the default account or derivation setting shown in the interface."
      },
      {
        "b": "Why it happens.",
        "t": "The app changed the default derivation path after an update and the address shown was different."
      },
      {
        "b": "What to do.",
        "t": "Check the derivation path, account index and passphrase setting in the app."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The seed and derivation path decide the address, so a changed default path or account produces a different set of addresses from the same seed."
        ],
        "code": {
          "lines": [
            "address = derive(seed, path like m/44'/60'/0'/0/0, account index)",
            "// check: app settings -> derivation path, account",
            "// passphrase on/off changes the whole wallet"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The app changed the default derivation path after an update and the address shown was different.",
          "The passphrase was off after an update and the empty-passphrase wallet was shown.",
          "The account index changed and the address was from another account."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the derivation path, account index and passphrase setting in the app.",
          "Verify the address against a known address from before the update.",
          "Test a small transfer before moving large funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my hardware wallet address change after a firmware update or app change?",
        "a": "A different address usually means a different derivation path, account index or passphrase state rather than a lost wallet, because firmware and app updates can change the default account or derivation setting shown in the interface. Check the derivation path and account in the app settings, confirm you are using the same seed and passphrase, and compare addresses before moving funds."
      },
      {
        "q": "Is my old address still accessible?",
        "a": "Yes, by selecting the original derivation path and account in the app."
      },
      {
        "q": "Could the update have changed my seed?",
        "a": "No, firmware cannot change the seed; the address difference is from the derivation settings."
      },
      {
        "q": "What if the passphrase was on before?",
        "a": "Enable the passphrase again to see the hidden wallet's addresses."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-keys-clipboard-clear-after-paste.html",
        "t": "Why should I clear the clipboard after copying a seed or private key?",
        "d": "Clipboard contents are readable by any app/extension on the device (and clipboard history/sync features on Windows, macOS, Android may…"
      },
      {
        "h": "/qa/crypto-hw-secure-element-chip-wallet.html",
        "t": "What is a secure element chip in a hardware wallet, and does it matter?",
        "d": "A secure element is a tamper-resistant chip that stores the seed and private keys and checks the PIN, designed to resist physical…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-passphrase-attached-to-pin",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "How does attaching a passphrase to a PIN on a hardware wallet work?",
    "shortQ": "Some hardware wallets let a BIP39 passphrase be attached to a second PIN, so entering that PIN opens the passphrase-protected wallet and the normal PIN opens the empty-passphrase wallet, which hides the existence of the hidden wallet. The passphrase is stored on the device in a protected form, so losing or wiping the device means you need the passphrase itself to restore the hidden wallet.",
    "title": "Passphrase Attached to a PIN on Hardware Wallet | AutoCat",
    "desc": "Some hardware wallets let a BIP39 passphrase be attached to a second PIN, so entering that PIN opens the passphrase-protected wallet and the normal PIN opens the empty-passphrase wallet, which hides…",
    "keywords": "crypto wallet passphrase attached to, security · seed & hardware wallets, how does attaching a passphrase to a pin on a hardware wallet work",
    "lede": "The PIN selects which passphrase to use, giving plausible deniability but requiring you to remember the passphrase for recovery.",
    "short": [
      {
        "b": "In short.",
        "t": "Some hardware wallets let a BIP39 passphrase be attached to a second PIN, so entering that PIN opens the passphrase-protected wallet and the normal PIN opens the empty-passphrase wallet, which hides the existence of the hidden wallet."
      },
      {
        "b": "Usual trigger.",
        "t": "The second PIN opened the passphrase wallet without typing the passphrase."
      },
      {
        "b": "How to resolve it.",
        "t": "Write the passphrase down in your secure backup even if it is attached to a PIN."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The PIN selects which passphrase to use, giving plausible deniability but requiring you to remember the passphrase for recovery."
        ],
        "code": {
          "lines": [
            "PIN 1 -> empty passphrase wallet",
            "PIN 2 -> passphrase P wallet (temporary or attached)",
            "// wipe/lost device: need the seed + P to restore"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The second PIN opened the passphrase wallet without typing the passphrase.",
          "The device was wiped and the passphrase was not written down anywhere.",
          "The user forgot which PIN was the passphrase one."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Write the passphrase down in your secure backup even if it is attached to a PIN.",
          "Use a strong second PIN distinct from the first.",
          "Test restoring the passphrase wallet on a spare device."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does attaching a passphrase to a PIN on a hardware wallet work?",
        "a": "Some hardware wallets let a BIP39 passphrase be attached to a second PIN, so entering that PIN opens the passphrase-protected wallet and the normal PIN opens the empty-passphrase wallet, which hides the existence of the hidden wallet. The passphrase is stored on the device in a protected form, so losing or wiping the device means you need the passphrase itself to restore the hidden wallet."
      },
      {
        "q": "Is the passphrase lost if the device breaks?",
        "a": "Yes, if you never recorded the passphrase itself, the hidden wallet cannot be restored."
      },
      {
        "q": "Does the device store the passphrase?",
        "a": "It stores it protected on the device when attached to a PIN, but recovery still needs the passphrase."
      },
      {
        "q": "Is this the same as a hidden wallet?",
        "a": "Yes, the passphrase defines the hidden wallet; the PIN just selects it conveniently."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-ledger-passphrase-pin-attached-temporary.html",
        "t": "What is the difference between a temporary and an attached passphrase on Ledger?",
        "d": "A Ledger passphrase adds a 25th word to the BIP-39 seed, creating a separate hidden wallet. 'Temporary' (attached to PIN at each session)…"
      },
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "I typed my seed phrase into a website — what should I do right now?",
        "d": "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does"
      }
    ]
  },
  {
    "slug": "crypto-wallet-keystore-json-password",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "What is a keystore JSON file and how does its password protect it?",
    "shortQ": "An Ethereum keystore JSON file contains the encrypted private key, protected by a password through a key derivation function, so an attacker with the file still needs the password and any password has to be tested offline against the file. Use a strong unique password, keep the file offline, and remember a keystore protects one private key, not a whole seed phrase.",
    "title": "Keystore JSON File and Password Protection | AutoCat",
    "desc": "An Ethereum keystore JSON file contains the encrypted private key, protected by a password through a key derivation function, so an attacker with the file still needs the password and any password…",
    "keywords": "crypto wallet keystore json password, security · seed & hardware wallets, what is a keystore json file and how does its password protect it",
    "lede": "The keystore is a password-encrypted private key file; its security depends on the password strength because the file can be attacked offline.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An Ethereum keystore JSON file contains the encrypted private key, protected by a password through a key derivation function, so an attacker with the file still needs the password and any password has to be tested offline against the file."
      },
      {
        "b": "Common trigger.",
        "t": "The password was weak and the keystore file could be brute forced."
      },
      {
        "b": "What fixes it.",
        "t": "Use a long, unique password for the keystore and store the file offline."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The keystore is a password-encrypted private key file; its security depends on the password strength because the file can be attacked offline."
        ],
        "code": {
          "lines": [
            "keystore.json: cipher, ciphertext, kdf (scrypt/pbkdf2), mac",
            "password + kdf -> decryption key",
            "// brute-forceable offline if password is weak"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The password was weak and the keystore file could be brute forced.",
          "The keystore file was stored in cloud storage and the password was weak.",
          "The keystore held one account key, and the other accounts' keys were separate."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a long, unique password for the keystore and store the file offline.",
          "Keep a backup of the JSON file and the password separately.",
          "Migrate long-term funds to a hardware wallet rather than a keystore file."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a keystore JSON file and how does its password protect it?",
        "a": "An Ethereum keystore JSON file contains the encrypted private key, protected by a password through a key derivation function, so an attacker with the file still needs the password and any password has to be tested offline against the file. Use a strong unique password, keep the file offline, and remember a keystore protects one private key, not a whole seed phrase."
      },
      {
        "q": "Does the keystore contain the seed phrase?",
        "a": "No, it encrypts a single private key derived from the account."
      },
      {
        "q": "Can the password be reset?",
        "a": "No, the password cannot be reset, so losing it means losing that private key."
      },
      {
        "q": "How strong should the password be?",
        "a": "It should resist offline brute force, so use a long random passphrase."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-trezor-passphrase-hidden-wallet.html",
        "t": "Why does my Trezor show an empty wallet after I enter my seed phrase or passphrase?",
        "d": "A passphrase opens a separate hidden wallet; the same seed with a different passphrase gives a different set of addresses"
      },
      {
        "h": "/qa/crypto-trezor-one-vs-safe-3.html",
        "t": "What is the difference between Trezor One and Trezor Safe 3?",
        "d": "Trezor One is the older, cheaper device with a small monochrome screen and two buttons, no secure element chip; Trezor Safe 3 (2024) adds a…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-seed-letter-scam-mail",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "Why do scammers mail physical letters asking to 'verify' my seed words?",
    "shortQ": "Attacks sometimes send physical letters or paper wallets that look like official notices asking you to verify, restore or claim funds by using a provided seed phrase or entering your own words on a site; the seed the letter provides is known to the attacker, and you should never use it or any site it links to. Legitimate manufacturers and exchanges never ask by mail for your seed phrase.",
    "title": "Physical Seed Phrase Scam Letters | AutoCat",
    "desc": "Attacks sometimes send physical letters or paper wallets that look like official notices asking you to verify, restore or claim funds by using a provided seed phrase or entering your own words on a…",
    "keywords": "crypto wallet seed letter scam, security · seed & hardware wallets, why do scammers mail physical letters asking to 'verify' my seed words",
    "lede": "The letter is the phishing message; the fake seed or the verification site is the trap that gives the attacker control.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Attacks sometimes send physical letters or paper wallets that look like official notices asking you to verify, restore or claim funds by using a provided seed phrase or entering your own words on a site; the seed the letter provides is known to the attacker, and you should never use it or any site it links to."
      },
      {
        "b": "Most common cause.",
        "t": "The user received a letter with a scratch card seed and did not use it."
      },
      {
        "b": "The fix.",
        "t": "Never use a seed phrase provided by anyone else."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The letter is the phishing message; the fake seed or the verification site is the trap that gives the attacker control."
        ],
        "code": {
          "lines": [
            "// red flags",
            "mail asking for seed words",
            "pre-printed seed or scratch card seed",
            "// legitimate: no seed requests by mail/email/phone"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user received a letter with a scratch card seed and did not use it.",
          "The letter asked to verify the seed on a website to claim a bonus.",
          "The fake seed was already known to the attacker and any deposit would be stolen."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Never use a seed phrase provided by anyone else.",
          "Treat any letter asking for seed words as a scam.",
          "Never enter a seed on a site linked from a letter."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do scammers mail physical letters asking to 'verify' my seed words?",
        "a": "Attacks sometimes send physical letters or paper wallets that look like official notices asking you to verify, restore or claim funds by using a provided seed phrase or entering your own words on a site; the seed the letter provides is known to the attacker, and you should never use it or any site it links to. Legitimate manufacturers and exchanges never ask by mail for your seed phrase."
      },
      {
        "q": "Is a pre-printed seed always a scam?",
        "a": "Yes, a wallet you did not generate yourself is controlled by whoever generated it."
      },
      {
        "q": "Can I claim rights to it?",
        "a": "No, the attacker knows the seed and will take any funds sent there."
      },
      {
        "q": "Where do I report it?",
        "a": "To the manufacturer and the relevant postal or consumer fraud authority."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-slip39-shamir-shares-backup.html",
        "t": "What is SLIP-39 Shamir backup and how do shares work?",
        "d": "SLIP-39 splits a wallet seed into multiple share mnemonics (each 20 words) using Shamir's Secret Sharing: you choose a threshold (e.g.,…"
      },
      {
        "h": "/qa/crypto-keystone-qr-airgapped-sign.html",
        "t": "How does QR-based air-gapped signing work on Keystone?",
        "d": "Keystone is an air-gapped hardware wallet: it never connects by USB/Bluetooth. To sign, the companion app (or Keystone's browser extension)…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-fake-firmware-update-email",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "How do fake 'important update' emails target hardware wallet owners?",
    "shortQ": "Phishing emails pretending to be from a hardware wallet company warn of a critical update or breach and link to a fake download or a site asking for your seed, often after a public data breach exposed customer email addresses. Never install firmware from an email link and never enter a seed on a site; update only through the official app and type the company's URL yourself.",
    "title": "Fake Firmware Update Emails: Phishing | AutoCat",
    "desc": "Phishing emails pretending to be from a hardware wallet company warn of a critical update or breach and link to a fake download or a site asking for your seed, often after a public data breach…",
    "keywords": "crypto wallet fake firmware update, security · seed & hardware wallets, how do fake 'important update' emails target hardware wallet owners",
    "lede": "The urgent update story is a lure to get you to a fake app or seed form, and the real manufacturer always updates through its own signed app.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Phishing emails pretending to be from a hardware wallet company warn of a critical update or breach and link to a fake download or a site asking for your seed, often after a public data breach exposed customer email addresses."
      },
      {
        "b": "Why it happens.",
        "t": "A fake update email linked to a site that asked for the seed phrase."
      },
      {
        "b": "What to do.",
        "t": "Ignore links in update emails and update only through the official app."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The urgent update story is a lure to get you to a fake app or seed form, and the real manufacturer always updates through its own signed app."
        ],
        "code": {
          "lines": [
            "// red flags",
            "email says urgent firmware update, links to download",
            "site asks seed to restore/verify",
            "// safe: official app only; type the URL yourself"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A fake update email linked to a site that asked for the seed phrase.",
          "The email came after a vendor data breach that exposed customer emails.",
          "The user went to the official site and updated through the app instead."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Ignore links in update emails and update only through the official app.",
          "Type the manufacturer's URL yourself or use a bookmark.",
          "Report the email to the manufacturer's security address."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do fake 'important update' emails target hardware wallet owners?",
        "a": "Phishing emails pretending to be from a hardware wallet company warn of a critical update or breach and link to a fake download or a site asking for your seed, often after a public data breach exposed customer email addresses. Never install firmware from an email link and never enter a seed on a site; update only through the official app and type the company's URL yourself."
      },
      {
        "q": "Do breaches make the device unsafe?",
        "a": "No, a data breach exposes contact info, not your keys or seed."
      },
      {
        "q": "Will the real vendor email me?",
        "a": "Vendors may send announcements, but they never ask for your seed or link to firmware files."
      },
      {
        "q": "What if I clicked?",
        "a": "Do not enter the seed; close the page and run a scan if you downloaded anything."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-safepal-airgapped-s1-wallet.html",
        "t": "How does SafePal's air-gapped S1 wallet work?",
        "d": "SafePal S1 is an air-gapped hardware wallet that communicates with the SafePal mobile app via QR codes (the device has a camera for…"
      },
      {
        "h": "/qa/crypto-hw-ledger-nano-wont-turn-on-charge.html",
        "t": "My Ledger Nano won't turn on or charge — what can I do?",
        "d": "Try the original cable in a direct powered USB port and leave it charging for about 30 minutes, hold the button and check whether the…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-ledger-breach-phishing-targeting",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "How did the Ledger data breach enable phishing?",
    "shortQ": "A breach exposed customer order details and email addresses from an e-commerce database (and later phone numbers and addresses), which attackers used for targeted phishing, fake support calls and threatening emails. The breach did not expose seed phrases or keys, so the right response is to ignore requests for seed words and verify any contact through the official site.",
    "title": "Ledger Data Breach: Phishing Risk | AutoCat",
    "desc": "A breach exposed customer order details and email addresses from an e-commerce database (and later phone numbers and addresses), which attackers used for targeted phishing, fake support calls and…",
    "keywords": "crypto wallet ledger breach phishing, security · seed & hardware wallets, how did the ledger data breach enable phishing",
    "lede": "The leaked contact and order data let attackers craft convincing support or update messages, but the device keys and seeds were never in that database.",
    "short": [
      {
        "b": "In short.",
        "t": "A breach exposed customer order details and email addresses from an e-commerce database (and later phone numbers and addresses), which attackers used for targeted phishing, fake support calls and threatening emails."
      },
      {
        "b": "Usual trigger.",
        "t": "The user received a fake 'Ledger support' call after the breach and hung up."
      },
      {
        "b": "How to resolve it.",
        "t": "Ignore unsolicited contacts asking for seed words or remote access."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The leaked contact and order data let attackers craft convincing support or update messages, but the device keys and seeds were never in that database."
        ],
        "code": {
          "lines": [
            "// breach exposure",
            "names, emails, phones, addresses, order details",
            "NOT: seed phrases, private keys, device contents"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user received a fake 'Ledger support' call after the breach and hung up.",
          "A threatening email cited the breach to extort funds and the user ignored it.",
          "The user verified a contact through the official site and confirmed it was phishing."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Ignore unsolicited contacts asking for seed words or remote access.",
          "Verify support through the manufacturer's official website.",
          "Recognize that contact data leaks do not mean keys are exposed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How did the Ledger data breach enable phishing?",
        "a": "A breach exposed customer order details and email addresses from an e-commerce database (and later phone numbers and addresses), which attackers used for targeted phishing, fake support calls and threatening emails. The breach did not expose seed phrases or keys, so the right response is to ignore requests for seed words and verify any contact through the official site."
      },
      {
        "q": "Should I replace my device after the breach?",
        "a": "No, the breach did not expose keys or seed; replacing the device is not needed."
      },
      {
        "q": "What did extortion emails claim?",
        "a": "They claimed access to personal data and demanded payment; they did not have seed or keys."
      },
      {
        "q": "How do I check if an email is real?",
        "a": "Contact the vendor through its official support page, not the email's link."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-hw-ledger-recover-subscription-service.html",
        "t": "What is Ledger Recover, and should I subscribe to the seed backup service?",
        "d": "Ledger Recover is an optional paid subscription (provided by Coincover) that encrypts the entropy of your recovery phrase and splits it…"
      },
      {
        "h": "/qa/crypto-trezor-hidden-wallet-passphrase.html",
        "t": "How does the hidden wallet passphrase work on Trezor?",
        "d": "On Trezor, enabling the passphrase feature creates a hidden wallet for each passphrase you enter: the same seed with a different passphrase…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-airgapped-hardware-signing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "What is an air-gapped hardware wallet?",
    "shortQ": "An air-gapped wallet has no USB, Bluetooth or Wi-Fi connection to the computer, so transactions move between the device and the host by QR code or microSD, which removes remote attack paths. It protects against a compromised computer only if you verify the details on the device screen and use a clean computer, since the transaction data can still be altered in transit.",
    "title": "Air-Gapped Hardware Wallets Explained | AutoCat",
    "desc": "An air-gapped wallet has no USB, Bluetooth or Wi-Fi connection to the computer, so transactions move between the device and the host by QR code or microSD, which removes remote attack paths.",
    "keywords": "crypto wallet airgapped hardware signing, security · seed & hardware wallets, what is an air-gapped hardware wallet",
    "lede": "The device never connects to the internet-capable host, so an attacker must go through the QR or SD data path and the device's screen verification.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An air-gapped wallet has no USB, Bluetooth or Wi-Fi connection to the computer, so transactions move between the device and the host by QR code or microSD, which removes remote attack paths."
      },
      {
        "b": "Common trigger.",
        "t": "The user signed on an air-gapped device without verifying the address shown."
      },
      {
        "b": "What fixes it.",
        "t": "Verify the transaction details on the device screen before signing."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The device never connects to the internet-capable host, so an attacker must go through the QR or SD data path and the device's screen verification."
        ],
        "code": {
          "lines": [
            "// air-gapped flow",
            "online device builds unsigned tx -> QR/SD -> wallet scans and signs on screen -> QR/SD -> broadcast",
            "// verify recipient/amount on the device"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user signed on an air-gapped device without verifying the address shown.",
          "The device was connected via USB to update firmware and briefly lost the air gap.",
          "The transaction data was moved by SD card and verified on the device screen."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the transaction details on the device screen before signing.",
          "Keep the device offline and never connect it to a computer during normal use.",
          "Use a clean computer for the online part and check the QR/SD flow carefully."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an air-gapped hardware wallet?",
        "a": "An air-gapped wallet has no USB, Bluetooth or Wi-Fi connection to the computer, so transactions move between the device and the host by QR code or microSD, which removes remote attack paths. It protects against a compromised computer only if you verify the details on the device screen and use a clean computer, since the transaction data can still be altered in transit."
      },
      {
        "q": "Is an air-gapped wallet hack-proof?",
        "a": "It removes remote attack paths, but the data path and user verification still matter."
      },
      {
        "q": "How do transactions get signed?",
        "a": "QR codes or SD card transfer the unsigned transaction to the device and the signed one back."
      },
      {
        "q": "Are air-gapped wallets more expensive?",
        "a": "They are specialized devices and often cost more than standard hardware wallets."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-safepal-airgapped-s1-wallet.html",
        "t": "How does SafePal's air-gapped S1 wallet work?",
        "d": "SafePal S1 is an air-gapped hardware wallet that communicates with the SafePal mobile app via QR codes (the device has a camera for…"
      },
      {
        "h": "/qa/crypto-ledger-stax-screen-verify-address.html",
        "t": "How do I verify an address on a Ledger Stax before sending?",
        "d": "With Ledger Stax (and other Ledger devices) always compare the recipient address shown on the device's own screen with the one you intend…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-multisig-seed-distribution",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "How does a multisig reduce seed phrase single-point-of-failure risk?",
    "shortQ": "A multisig wallet requires several independent keys to approve a transaction, so one stolen or lost seed does not allow theft and one lost key does not lose the funds if the threshold can still be met. Use keys from different manufacturers and locations, and set the threshold so a loss is recoverable but a single compromise is never enough.",
    "title": "Multisig: Reducing Seed Single-Point Risk | AutoCat",
    "desc": "A multisig wallet requires several independent keys to approve a transaction, so one stolen or lost seed does not allow theft and one lost key does not lose the funds if the threshold can still be…",
    "keywords": "crypto wallet multisig seed distribution, security · seed & hardware wallets, how does a multisig reduce seed phrase single-point-of-failure risk",
    "lede": "Multisig splits authority across multiple keys, so the compromise of one seed is insufficient to move funds.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A multisig wallet requires several independent keys to approve a transaction, so one stolen or lost seed does not allow theft and one lost key does not lose the funds if the threshold can still be met."
      },
      {
        "b": "Most common cause.",
        "t": "One signer's seed was stolen and the 2-of-3 multisig funds were safe."
      },
      {
        "b": "The fix.",
        "t": "Use keys from different vendors and store each in a different location."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Multisig splits authority across multiple keys, so the compromise of one seed is insufficient to move funds."
        ],
        "code": {
          "lines": [
            "e.g. 2-of-3 multisig: 3 keys at separate locations, any 2 can transact",
            "// lost 1 key -> still 2 keys recover; stolen 1 key -> attacker cannot move"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "One signer's seed was stolen and the 2-of-3 multisig funds were safe.",
          "One key was lost and the user migrated the remaining keys to a new multisig.",
          "Two keys were stored together and the single-location compromise defeated the multisig."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use keys from different vendors and store each in a different location.",
          "Choose a threshold that survives one loss without allowing a single compromise.",
          "Test signing a small transaction before moving large funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a multisig reduce seed phrase single-point-of-failure risk?",
        "a": "A multisig wallet requires several independent keys to approve a transaction, so one stolen or lost seed does not allow theft and one lost key does not lose the funds if the threshold can still be met. Use keys from different manufacturers and locations, and set the threshold so a loss is recoverable but a single compromise is never enough."
      },
      {
        "q": "Can a multisig lose funds if one key is lost?",
        "a": "Not if enough keys remain to meet the threshold; you should then replace the missing key."
      },
      {
        "q": "Is a multisig more complex?",
        "a": "Yes, setup and transaction signing involve multiple devices and coordination."
      },
      {
        "q": "Does a multisig remove the need for seed backup?",
        "a": "No, each signer's seed still needs its own secure backup even with a multisig."
      }
    ],
    "links": [
      {
        "h": "/glossary/vanity-address.html",
        "t": "Vanity address",
        "d": "How vanity addresses are generated and why the method matters."
      },
      {
        "h": "/qa/crypto-hw-ledger-live-missing-account-derivation.html",
        "t": "Why is my account or balance missing in Ledger Live after connecting my Ledger?",
        "d": "An account missing in Ledger Live usually means you are looking at the wrong wallet: a passphrase wallet was not attached, the coin app was…"
      },
      {
        "h": "/qa/crypto-hw-coldcard-airgapped-psbt-microsd.html",
        "t": "How does a Coldcard sign Bitcoin transactions air-gapped with a microSD card?",
        "d": "A Coldcard is a Bitcoin-only hardware wallet that works fully offline: a watch-only wallet on your computer (Sparrow, Electrum and others)…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-social-recovery-guardians",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "How does social recovery work for a wallet?",
    "shortQ": "In a social recovery wallet, trusted guardians hold recovery keys or the power to approve a new signer, so if you lose your key the guardians can help you recover access to the same wallet without a seed phrase. The model trades some self-sovereignty for easier recovery, and guardians can also collude, so choose a threshold and guardians you trust with strong security.",
    "title": "Social Recovery Wallets Explained | AutoCat",
    "desc": "In a social recovery wallet, trusted guardians hold recovery keys or the power to approve a new signer, so if you lose your key the guardians can help you recover access to the same wallet without a…",
    "keywords": "crypto wallet social recovery guardians, security · seed & hardware wallets, how does social recovery work for a wallet",
    "lede": "Recovery is delegated to a set of guardians whose threshold approval replaces the lost signer on the same account.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "In a social recovery wallet, trusted guardians hold recovery keys or the power to approve a new signer, so if you lose your key the guardians can help you recover access to the same wallet without a seed phrase."
      },
      {
        "b": "Why it happens.",
        "t": "The user lost the device and guardians recovered the smart account."
      },
      {
        "b": "What to do.",
        "t": "Choose guardians with independent security and at different locations."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Recovery is delegated to a set of guardians whose threshold approval replaces the lost signer on the same account."
        ],
        "code": {
          "lines": [
            "wallet has guardians (addresses) and a recovery threshold",
            "lost key -> guardians approve recovery -> new signer set",
            "// risk: guardian collusion or compromise above threshold"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user lost the device and guardians recovered the smart account.",
          "A guardian's key was compromised and the threshold blocked recovery.",
          "The guardian set included one person with several keys and the separation was weaker than expected."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Choose guardians with independent security and at different locations.",
          "Set the recovery threshold so collusion requires several entities.",
          "Test the recovery flow before you need it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does social recovery work for a wallet?",
        "a": "In a social recovery wallet, trusted guardians hold recovery keys or the power to approve a new signer, so if you lose your key the guardians can help you recover access to the same wallet without a seed phrase. The model trades some self-sovereignty for easier recovery, and guardians can also collude, so choose a threshold and guardians you trust with strong security."
      },
      {
        "q": "Does the wallet keep the same address?",
        "a": "Yes, the smart account address stays the same and the signer changes."
      },
      {
        "q": "Can guardians take my funds?",
        "a": "With enough colluding guardians they might change signers, which is why the threshold and trust matter."
      },
      {
        "q": "Is social recovery a seed phrase?",
        "a": "Some wallets combine both; social recovery replaces the seed as the backup."
      }
    ],
    "links": [
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing explained",
        "d": "What a hardware wallet shows when it cannot decode a call."
      },
      {
        "h": "/qa/crypto-ledger-forgot-pin-three-attempts.html",
        "t": "What happens if I forget my Ledger PIN or enter it wrong three times?",
        "d": "After three wrong PIN entries a Ledger wipes itself, but the wipe only erases the encrypted keys on the device — the crypto is still…"
      },
      {
        "h": "/qa/crypto-hw-ledger-passphrase-25th-word.html",
        "t": "What is a Ledger passphrase (the 25th word), and how do I not lose it?",
        "d": "A passphrase is an extra word or phrase you add to your 24-word seed: it creates a separate hidden wallet whose addresses exist only when…"
      }
    ]
  },
  {
    "slug": "crypto-wallet-inheritance-seed-planning",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Seed & Hardware Wallets",
    "question": "How should I plan crypto inheritance for seed phrases?",
    "shortQ": "Inheritance planning should make sure your heirs can access the assets without exposing the seed to them while you are alive: use a sealed instruction pack with the backup location and a multisig or a lawyer-held share, and avoid putting the full seed in a will that becomes public. Test that the plan works with the actual recovery process, and update it when wallets or devices change.",
    "title": "Crypto Inheritance and Seed Phrase Planning | AutoCat",
    "desc": "Inheritance planning should make sure your heirs can access the assets without exposing the seed to them while you are alive: use a sealed instruction pack with the backup location and a multisig or…",
    "keywords": "crypto wallet inheritance seed planning, security · seed & hardware wallets, how should i plan crypto inheritance for seed phrases",
    "lede": "The plan has to balance access for heirs with secrecy during your life, so splits, sealed instructions and trusted intermediaries help.",
    "short": [
      {
        "b": "In short.",
        "t": "Inheritance planning should make sure your heirs can access the assets without exposing the seed to them while you are alive: use a sealed instruction pack with the backup location and a multisig or a lawyer-held share, and avoid putting the full seed in a will that becomes public."
      },
      {
        "b": "Usual trigger.",
        "t": "The seed was written in a will filed publicly and could be exposed."
      },
      {
        "b": "How to resolve it.",
        "t": "Write instructions on how to recover without putting the full seed in a public document."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The plan has to balance access for heirs with secrecy during your life, so splits, sealed instructions and trusted intermediaries help."
        ],
        "code": {
          "lines": [
            "// inheritance plan",
            "1. clear written instructions, not the seed in a public will",
            "2. seed or shares in a safe/trusted lawyer or multisig",
            "3. test the recovery path with a small amount"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The seed was written in a will filed publicly and could be exposed.",
          "The heirs had the seed but no instructions on the hardware wallet and passphrase.",
          "The user tested a recovery instruction with a small wallet."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Write instructions on how to recover without putting the full seed in a public document.",
          "Use a split scheme or a lawyer/trusted custodian for access after death.",
          "Test the process and update it when devices or settings change."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should I plan crypto inheritance for seed phrases?",
        "a": "Inheritance planning should make sure your heirs can access the assets without exposing the seed to them while you are alive: use a sealed instruction pack with the backup location and a multisig or a lawyer-held share, and avoid putting the full seed in a will that becomes public. Test that the plan works with the actual recovery process, and update it when wallets or devices change."
      },
      {
        "q": "Should I put the seed in my will?",
        "a": "A will is often filed publicly, so the seed should be stored separately with instructions."
      },
      {
        "q": "Can a lawyer hold the seed?",
        "a": "You can give a share or sealed instruction to a lawyer or custodian as part of the plan."
      },
      {
        "q": "Does a hardware wallet help heirs?",
        "a": "Yes, if they have the seed and instructions on the PIN and any passphrase."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-keystone-qr-airgapped-sign.html",
        "t": "How does QR-based air-gapped signing work on Keystone?",
        "d": "Keystone is an air-gapped hardware wallet: it never connects by USB/Bluetooth. To sign, the companion app (or Keystone's browser extension)…"
      },
      {
        "h": "/qa/crypto-hw-same-seed-two-hardware-wallets.html",
        "t": "Can I use the same seed phrase on two hardware wallets, and is that a backup?",
        "d": "Technically yes: a BIP-39 phrase or SLIP-39 shares restore the same wallet on a second compatible hardware wallet, and many keep a second…"
      }
    ]
  },
  {
    "slug": "crypto-incident-first-30-minutes-drained-wallet",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "What should I do in the first minutes after my wallet is drained?",
    "shortQ": "Act quickly in a fixed order: revoke approvals and move any remaining assets from the compromised wallet using a clean device and a fresh address, then collect the transaction hashes and attacker addresses as evidence. Do not enter your seed anywhere online, change passwords from the clean device, and contact the exchanges where the funds may be deposited.",
    "title": "Wallet Drained: First Steps to Take | AutoCat",
    "desc": "Act quickly in a fixed order: revoke approvals and move any remaining assets from the compromised wallet using a clean device and a fresh address, then collect the transaction hashes and attacker…",
    "keywords": "crypto incident first 30 minutes, security · incident & forensics, what should i do in the first minutes after my wallet is drained",
    "lede": "The first minutes decide how much can be saved: stop further loss on the compromised wallet, then secure evidence and get support working on exchanges.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Act quickly in a fixed order: revoke approvals and move any remaining assets from the compromised wallet using a clean device and a fresh address, then collect the transaction hashes and attacker addresses as evidence."
      },
      {
        "b": "Common trigger.",
        "t": "The user moved remaining assets from a clean device and saved part of the funds."
      },
      {
        "b": "What fixes it.",
        "t": "Use a clean device and a new wallet to move any remaining assets immediately."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The first minutes decide how much can be saved: stop further loss on the compromised wallet, then secure evidence and get support working on exchanges."
        ],
        "code": {
          "lines": [
            "1. clean device + new wallet, move remaining assets",
            "2. revoke approvals, record tx hashes & attacker addresses",
            "3. contact exchanges, report address on chainabuse/explorer"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user moved remaining assets from a clean device and saved part of the funds.",
          "The user kept using the compromised device and lost more funds.",
          "The user recorded the attacker's address and reported it before contacting exchanges."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a clean device and a new wallet to move any remaining assets immediately.",
          "Record the transaction hashes and attacker addresses as evidence.",
          "Report the attacker address and contact exchanges where the funds could arrive."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should I do in the first minutes after my wallet is drained?",
        "a": "Act quickly in a fixed order: revoke approvals and move any remaining assets from the compromised wallet using a clean device and a fresh address, then collect the transaction hashes and attacker addresses as evidence. Do not enter your seed anywhere online, change passwords from the clean device, and contact the exchanges where the funds may be deposited."
      },
      {
        "q": "Should I revoke approvals first?",
        "a": "Move remaining assets first; revoking costs gas and time and the attacker may have direct key control."
      },
      {
        "q": "What if the wallet had a seed leak?",
        "a": "The attacker can sign any transaction, so moving to a new wallet is the only protection."
      },
      {
        "q": "Should I post the attacker address online?",
        "a": "Sharing it with the community and explorer reports can help flag it; keep official evidence private from scammers."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large movements of stolen funds."
      },
      {
        "h": "/qa/crypto-forensic-testimony-expert-witness-crypto.html",
        "t": "When is a blockchain forensic expert needed in court?",
        "d": "A blockchain expert is useful when a court or an opposing party disputes how an address is linked to a person, whether a transaction caused…"
      },
      {
        "h": "/qa/crypto-incident-document-theft-insurance-tax.html",
        "t": "How do I document a crypto theft for an insurance or tax claim?",
        "d": "Document the theft with a police report, the transaction hashes, the wallet export, the value of each asset at the time of the loss and…"
      }
    ]
  },
  {
    "slug": "crypto-incident-preserve-evidence-before-moving",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "Should I move funds before gathering evidence after a hack?",
    "shortQ": "Save the evidence first because it cannot be recreated: export the transaction hashes, the attacker addresses, the approval logs and screenshots of the wallet history, then move any remaining assets from a clean device. Moving funds does not erase the past transactions on chain, so the evidence stays in the blockchain, but the way the funds were taken and the transaction context are easier to document immediately.",
    "title": "Evidence First or Move Funds First After a Hack | AutoCat",
    "desc": "Save the evidence first because it cannot be recreated: export the transaction hashes, the attacker addresses, the approval logs and screenshots of the wallet history, then move any remaining assets…",
    "keywords": "crypto incident preserve evidence before, security · incident & forensics, should i move funds before gathering evidence after a hack",
    "lede": "On-chain history is permanent, but the wallet state, prompts and approvals that explain the drain should be captured while they are still visible.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Save the evidence first because it cannot be recreated: export the transaction hashes, the attacker addresses, the approval logs and screenshots of the wallet history, then move any remaining assets from a clean device."
      },
      {
        "b": "Most common cause.",
        "t": "The user exported the history and transaction hashes before moving remaining funds."
      },
      {
        "b": "The fix.",
        "t": "Export transaction hashes, logs and history before changing the wallet."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "On-chain history is permanent, but the wallet state, prompts and approvals that explain the drain should be captured while they are still visible."
        ],
        "code": {
          "lines": [
            "// capture first (a few minutes)",
            "tx hashes, attacker addresses, approval logs, wallet history",
            "// then move remaining assets from a clean device"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user exported the history and transaction hashes before moving remaining funds.",
          "The user cleaned the wallet and lost the local screenshots of the malicious prompt.",
          "The on-chain records remained available on the explorer for the police report."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Export transaction hashes, logs and history before changing the wallet.",
          "Take screenshots of the malicious site and prompt if they are still open.",
          "Then move remaining assets and revoke approvals."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I move funds before gathering evidence after a hack?",
        "a": "Save the evidence first because it cannot be recreated: export the transaction hashes, the attacker addresses, the approval logs and screenshots of the wallet history, then move any remaining assets from a clean device. Moving funds does not erase the past transactions on chain, so the evidence stays in the blockchain, but the way the funds were taken and the transaction context are easier to document immediately."
      },
      {
        "q": "Does moving funds destroy evidence?",
        "a": "No, on-chain transactions remain, but local wallet history and prompts may change."
      },
      {
        "q": "What evidence matters most?",
        "a": "The transaction hashes, attacker addresses and the approval event logs."
      },
      {
        "q": "Should I reset the device before saving evidence?",
        "a": "Save the evidence first, then reset from a clean device if malware is suspected."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-incident-seed-screenshot-cloud-exposed.html",
        "t": "Is a seed phrase screenshot stored in the cloud compromised?",
        "d": "Treat a seed phrase screenshot in iCloud, Google Photos, a chat backup or a cloud note as compromised. Cloud accounts get phished, synced…"
      },
      {
        "h": "/qa/crypto-incident-negotiate-with-attacker.html",
        "t": "Should a crypto theft victim negotiate with the attacker?",
        "d": "Negotiating directly with an attacker is risky and usually should be done only through legal counsel or law enforcement. Paying a ransom or…"
      }
    ]
  },
  {
    "slug": "crypto-incident-exchange-support-message",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "What should I include in a message to exchange support after a hack?",
    "shortQ": "Write a clear, factual message with the attacker's addresses, the transaction hashes, the chains, the amounts, the time and how the funds were taken, and ask the exchange to flag the address if a deposit arrives. Attach a short timeline and the explorer links, and do not overstate; the exchange compliance team needs the dates and addresses to trace the deposit.",
    "title": "Exchange Support Message After a Hack | AutoCat",
    "desc": "Write a clear, factual message with the attacker's addresses, the transaction hashes, the chains, the amounts, the time and how the funds were taken, and ask the exchange to flag the address if a…",
    "keywords": "crypto incident exchange support message, security · incident & forensics, what should i include in a message to exchange support after a hack",
    "lede": "Exchange compliance staff act on concrete addresses and transaction hashes, so a precise, concise report gets a faster response than a long narrative.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Write a clear, factual message with the attacker's addresses, the transaction hashes, the chains, the amounts, the time and how the funds were taken, and ask the exchange to flag the address if a deposit arrives."
      },
      {
        "b": "Why it happens.",
        "t": "The user's report included the attacker addresses and the exchange flagged them."
      },
      {
        "b": "What to do.",
        "t": "Send a concise report with attacker addresses, transaction hashes, chains and times."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Exchange compliance staff act on concrete addresses and transaction hashes, so a precise, concise report gets a faster response than a long narrative."
        ],
        "code": {
          "lines": [
            "// report template",
            "attacker addresses: ...",
            "tx hashes (with chain): ...",
            "amounts and time (UTC): ...",
            "how taken: approval / seed/ permit"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user's report included the attacker addresses and the exchange flagged them.",
          "The message had no transaction hashes and support could not trace the funds.",
          "The user reported to the wrong exchange's support channel."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Send a concise report with attacker addresses, transaction hashes, chains and times.",
          "Ask the exchange's compliance or security team to monitor or flag the addresses.",
          "File a police report and include its reference number if available."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should I include in a message to exchange support after a hack?",
        "a": "Write a clear, factual message with the attacker's addresses, the transaction hashes, the chains, the amounts, the time and how the funds were taken, and ask the exchange to flag the address if a deposit arrives. Attach a short timeline and the explorer links, and do not overstate; the exchange compliance team needs the dates and addresses to trace the deposit."
      },
      {
        "q": "Will the exchange freeze an attacker's account?",
        "a": "It can flag deposits and may freeze funds with a valid legal request, but it cannot guarantee a recovery."
      },
      {
        "q": "Is there a time limit?",
        "a": "Act as soon as possible; exchanges can only act on funds that are still in accounts they control."
      },
      {
        "q": "Should I include my seed?",
        "a": "Never include a seed phrase; give only public addresses and transaction hashes."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-forensic-rugpull-liquidity-removal-trace.html",
        "t": "How do I trace a rug pull's liquidity removal?",
        "d": "Find the liquidity pool or bonding-curve address and look at who held the LP tokens or the pool authority. The removal transaction burns or…"
      },
      {
        "h": "/qa/crypto-forensic-coin-mixing-legal-risks-victim.html",
        "t": "Can a scam victim use a mixer to recover funds?",
        "d": "No. A victim cannot use a mixer to recover funds, and doing so can be a crime or an obstruction risk. Mixing stolen funds or tainted coins…"
      }
    ]
  },
  {
    "slug": "crypto-incident-new-addresses-after-compromise",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "Should I generate new addresses after a wallet compromise?",
    "shortQ": "Yes. Generate a brand new seed on a clean device and move all remaining and future funds to addresses from that seed; add a small first transfer to verify the new device and seed backup work. Do not reuse addresses from the compromised wallet, and if the compromise came from a leaked key, the old address must be treated as permanently unsafe.",
    "title": "New Addresses After a Wallet Compromise | AutoCat",
    "desc": "Yes. Generate a brand new seed on a clean device and move all remaining and future funds to addresses from that seed; add a small first transfer to verify the new device and seed backup work.",
    "keywords": "crypto incident new addresses after, security · incident & forensics, should i generate new addresses after a wallet compromise",
    "lede": "A new seed gives fresh keys with no exposure to the attacker and no shared approval history, so it is the cleanest reset after a compromise.",
    "short": [
      {
        "b": "In short.",
        "t": "Yes. Generate a brand new seed on a clean device and move all remaining and future funds to addresses from that seed; add a small first transfer to verify the new device and seed backup work."
      },
      {
        "b": "Usual trigger.",
        "t": "The user generated a new seed on a clean device and moved funds to it."
      },
      {
        "b": "How to resolve it.",
        "t": "Generate a new seed on a clean device and use new addresses."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "A new seed gives fresh keys with no exposure to the attacker and no shared approval history, so it is the cleanest reset after a compromise."
        ],
        "code": {
          "lines": [
            "1. clean device -> new seed -> new addresses",
            "2. verify seed backup and address",
            "3. move remaining funds; update exchange whitelists to new address (after cool-down)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user generated a new seed on a clean device and moved funds to it.",
          "The user reused an old address that had been exposed and funds were taken again.",
          "The new address was added to the exchange whitelist and the withdrawal was delayed by the cool-down."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Generate a new seed on a clean device and use new addresses.",
          "Verify the backup before moving large amounts.",
          "Update exchange withdrawal whitelists to the new address, planning for the cool-down."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I generate new addresses after a wallet compromise?",
        "a": "Yes. Generate a brand new seed on a clean device and move all remaining and future funds to addresses from that seed; add a small first transfer to verify the new device and seed backup work. Do not reuse addresses from the compromised wallet, and if the compromise came from a leaked key, the old address must be treated as permanently unsafe."
      },
      {
        "q": "Can I reuse the same seed with a new passphrase?",
        "a": "A new passphrase derives a different wallet, but a new seed on a clean device is clearer after a compromise."
      },
      {
        "q": "Do approvals follow the new seed?",
        "a": "No, the new address is a different key, so it starts with no approvals at all."
      },
      {
        "q": "Does the exchange need to know my new address?",
        "a": "Only to update your withdrawal whitelist; otherwise the exchange does not need your new address."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-forensic-law-enforcement-mutual-legal-assistance.html",
        "t": "How does a cross-border MLAT help recover stolen crypto?",
        "d": "A Mutual Legal Assistance Treaty (MLAT) is the formal channel a country uses to ask another country for evidence or action in a criminal…"
      },
      {
        "h": "/qa/crypto-incident-reach-exchange-compliance-fraud-team.html",
        "t": "How do I reach an exchange's compliance or fraud team?",
        "d": "Use the exchange's official fraud or compliance contact published on its website, usually a security help page, an in-app chat or a…"
      }
    ]
  },
  {
    "slug": "crypto-incident-seed-vs-approval-drained",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "How do I tell whether my seed was stolen or just an approval was drained?",
    "shortQ": "If the attacker moved your native ETH or multiple unrelated tokens without a transaction from you, the seed or private key is likely compromised; if only specific tokens with an existing approval moved via transferFrom, an approval or permit was abused. Check the attacker's transaction method and whether other accounts from the same seed were also hit, and act accordingly.",
    "title": "Seed Stolen or Approval Drained? How to Tell | AutoCat",
    "desc": "If the attacker moved your native ETH or multiple unrelated tokens without a transaction from you, the seed or private key is likely compromised; if only specific tokens with an existing approval…",
    "keywords": "crypto incident seed vs approval, security · incident & forensics, how do i tell whether my seed was stolen or just an approval was drained",
    "lede": "The transaction method reveals the path: transferFrom spending an allowance means an approval abuse, while direct transfers mean key control.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "If the attacker moved your native ETH or multiple unrelated tokens without a transaction from you, the seed or private key is likely compromised; if only specific tokens with an existing approval moved via transferFrom, an approval or permit was abused."
      },
      {
        "b": "Common trigger.",
        "t": "The drain used transferFrom on one token and the seed was still safe, so the user revoked."
      },
      {
        "b": "What fixes it.",
        "t": "Read the drain transaction method to identify approval versus key compromise."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The transaction method reveals the path: transferFrom spending an allowance means an approval abuse, while direct transfers mean key control."
        ],
        "code": {
          "lines": [
            "// check the drain tx",
            "transferFrom(owner, attacker, amount) -> approval/permit abused",
            "direct transfer to attacker -> key/seed compromised",
            "// seed compromised -> new seed; approval -> revoke + move assets"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The drain used transferFrom on one token and the seed was still safe, so the user revoked.",
          "ETH and several tokens moved directly and the seed was compromised, requiring a new wallet.",
          "Several accounts from the same seed were drained, confirming key compromise."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the drain transaction method to identify approval versus key compromise.",
          "If the key is compromised, create a new seed on a clean device and move funds.",
          "If an approval was abused, revoke it and move remaining assets to be safe."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I tell whether my seed was stolen or just an approval was drained?",
        "a": "If the attacker moved your native ETH or multiple unrelated tokens without a transaction from you, the seed or private key is likely compromised; if only specific tokens with an existing approval moved via transferFrom, an approval or permit was abused. Check the attacker's transaction method and whether other accounts from the same seed were also hit, and act accordingly."
      },
      {
        "q": "Could both happen at once?",
        "a": "Yes, a drainer can use an approval and also a permit or signature abuse; treat key compromise as possible until ruled out."
      },
      {
        "q": "Does moving tokens prove the seed is safe?",
        "a": "Only if the attacker never had the key; if in doubt, treat the seed as exposed."
      },
      {
        "q": "Are other accounts from the same seed at risk?",
        "a": "Yes, the same seed derives every account, so check all of them for unauthorized activity."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-forensic-phishing-site-registrar-whois.html",
        "t": "How do I find who registered a phishing crypto website?",
        "d": "Look up the domain in a WHOIS or RDAP tool to see the creation date, registrar and registrant details, though privacy services often hide…"
      },
      {
        "h": "/qa/crypto-forensic-solana-transaction-inner-instructions.html",
        "t": "How do I read Solana inner instructions during a theft investigation?",
        "d": "A Solana transaction's top-level instructions can call a program that then calls other programs, and those nested calls are recorded as…"
      }
    ]
  },
  {
    "slug": "crypto-incident-report-time-limit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "Is there a time limit to report stolen crypto?",
    "shortQ": "There is no universal deadline to report a theft, but time matters practically: exchanges can only freeze funds still in accounts they control, law enforcement cases have their own procedures and statutes of limitation vary by jurisdiction. Report quickly to the exchanges and police so the addresses are flagged while the funds may still be traceable, and keep all the evidence.",
    "title": "Reporting Stolen Crypto: Time Limits | AutoCat",
    "desc": "There is no universal deadline to report a theft, but time matters practically: exchanges can only freeze funds still in accounts they control, law enforcement cases have their own procedures and…",
    "keywords": "crypto incident report time limit, security · incident & forensics, is there a time limit to report stolen crypto",
    "lede": "Legal deadlines vary, but the operational window to recover funds is much shorter because stolen funds move through exchanges quickly.",
    "short": [
      {
        "b": "The short answer.",
        "t": "There is no universal deadline to report a theft, but time matters practically: exchanges can only freeze funds still in accounts they control, law enforcement cases have their own procedures and statutes of limitation vary by jurisdiction."
      },
      {
        "b": "Most common cause.",
        "t": "The user reported the theft a week later and the funds had already moved through an exchange."
      },
      {
        "b": "The fix.",
        "t": "Report to exchanges and police as soon as possible after the theft."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Legal deadlines vary, but the operational window to recover funds is much shorter because stolen funds move through exchanges quickly."
        ],
        "code": {
          "lines": [
            "// act early",
            "1. contact exchanges (flag attacker deposit addresses)",
            "2. police report / cybercrime report",
            "3. explorer and blocklist reports"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user reported the theft a week later and the funds had already moved through an exchange.",
          "The police report was filed early and the exchange could act on the flag.",
          "The complaint was filed months later and the statute of limitation issue was raised."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Report to exchanges and police as soon as possible after the theft.",
          "Keep the transaction hashes, addresses and timeline in one document.",
          "Ask a lawyer about limitation periods in your jurisdiction for civil claims."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there a time limit to report stolen crypto?",
        "a": "There is no universal deadline to report a theft, but time matters practically: exchanges can only freeze funds still in accounts they control, law enforcement cases have their own procedures and statutes of limitation vary by jurisdiction. Report quickly to the exchanges and police so the addresses are flagged while the funds may still be traceable, and keep all the evidence."
      },
      {
        "q": "Does law enforcement recover funds often?",
        "a": "Recovery rates are low, but early reports give the best chance of freezing funds at an exchange."
      },
      {
        "q": "Should I hire a forensic firm?",
        "a": "It can help trace the funds, but check the cost and reputation before paying anyone."
      },
      {
        "q": "Is a report useful if the funds are gone?",
        "a": "Yes, it creates a record and can support exchange freezes and insurance claims."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large movements of stolen funds."
      },
      {
        "h": "/qa/crypto-incident-stolen-usdc-circle-freeze.html",
        "t": "How does Circle freeze and return stolen USDC?",
        "d": "Circle can blocklist a USDC address under its contract's admin controls. A theft victim can report the theft with transaction hashes,…"
      },
      {
        "h": "/qa/crypto-forensic-reentrancy-attack-call-trace.html",
        "t": "How do I read a reentrancy exploit's internal call trace?",
        "d": "A reentrancy exploit calls back into the vulnerable contract before it has updated its internal balance. In the transaction trace you see…"
      }
    ]
  },
  {
    "slug": "crypto-incident-report-scam-address-explorer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "How do I report a scam or attacker address to a block explorer?",
    "shortQ": "Most major explorers, such as Etherscan and Solscan, have a report or flag form where you submit an address with the reason and evidence, and approved flags show a warning label to other users. The report does not recover funds, but it can warn other victims and strengthen the record for exchanges and investigators.",
    "title": "Report a Scam Address to Block Explorers | AutoCat",
    "desc": "Most major explorers, such as Etherscan and Solscan, have a report or flag form where you submit an address with the reason and evidence, and approved flags show a warning label to other users.",
    "keywords": "crypto incident report scam address, security · incident & forensics, how do i report a scam or attacker address to a block explorer",
    "lede": "Explorer labels are a public warning layer, not a recovery mechanism, and they rely on reviewer approval and evidence.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Most major explorers, such as Etherscan and Solscan, have a report or flag form where you submit an address with the reason and evidence, and approved flags show a warning label to other users."
      },
      {
        "b": "Why it happens.",
        "t": "The attacker address received a public scam label after the explorer review."
      },
      {
        "b": "What to do.",
        "t": "Submit the report on the explorer for the chain the address is on."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Explorer labels are a public warning layer, not a recovery mechanism, and they rely on reviewer approval and evidence."
        ],
        "code": {
          "lines": [
            "explorer address page -> report / flag -> category + description + tx hashes",
            "// approved -> public warning label",
            "// also: chainabuse, blocklist communities"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The attacker address received a public scam label after the explorer review.",
          "The report lacked evidence and was rejected by the reviewer.",
          "The user reported to the wrong explorer for that chain."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Submit the report on the explorer for the chain the address is on.",
          "Include transaction hashes and a short description as evidence.",
          "Also report on community blocklists and to the recipient exchanges."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I report a scam or attacker address to a block explorer?",
        "a": "Most major explorers, such as Etherscan and Solscan, have a report or flag form where you submit an address with the reason and evidence, and approved flags show a warning label to other users. The report does not recover funds, but it can warn other victims and strengthen the record for exchanges and investigators."
      },
      {
        "q": "Does a report freeze the address?",
        "a": "No, a report adds a public warning label to the address page but does not freeze funds."
      },
      {
        "q": "Can the attacker remove the label?",
        "a": "Only if the review finds the report invalid; labels persist otherwise."
      },
      {
        "q": "Does the label help recovery?",
        "a": "It can alert exchanges and users, which may support recovery efforts."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-incident-revoke-walletconnect-sessions.html",
        "t": "How do I revoke WalletConnect sessions after a compromise?",
        "d": "Open the wallet's WalletConnect or connected-apps list and disconnect every session you do not recognise, especially any opened around the…"
      },
      {
        "h": "/qa/crypto-forensic-chain-analytics-vendors.html",
        "t": "What can Chainalysis, TRM or Elliptic data actually show?",
        "d": "Chainalysis, TRM Labs and Elliptic provide labels, clustering and risk scores for blockchain addresses. They can show that an address is…"
      }
    ]
  },
  {
    "slug": "crypto-incident-chainabuse-report",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "What is Chainabuse and how do I file a report there?",
    "shortQ": "Chainabuse is a community reporting platform where victims and investigators submit scam addresses and transaction details so other people and exchanges can see them, and reports can be verified by multiple submissions. A report is not a recovery action, but it adds to the public record and can support the case for an exchange or law enforcement to act.",
    "title": "Chainabuse: Filing a Crypto Scam Report | AutoCat",
    "desc": "Chainabuse is a community reporting platform where victims and investigators submit scam addresses and transaction details so other people and exchanges can see them, and reports can be verified by…",
    "keywords": "crypto incident chainabuse report, security · incident & forensics, what is chainabuse and how do i file a report there",
    "lede": "Chainabuse aggregates victim reports into a shared database that warns users and gives investigators a starting point.",
    "short": [
      {
        "b": "In short.",
        "t": "Chainabuse is a community reporting platform where victims and investigators submit scam addresses and transaction details so other people and exchanges can see them, and reports can be verified by multiple submissions."
      },
      {
        "b": "Usual trigger.",
        "t": "The user filed a report with the attacker's address and the transaction hashes."
      },
      {
        "b": "How to resolve it.",
        "t": "File a report with as many details as possible: address, chain, tx hashes, timeline."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Chainabuse aggregates victim reports into a shared database that warns users and gives investigators a starting point."
        ],
        "code": {
          "lines": [
            "chainabuse -> report -> address, category, description, tx hashes",
            "// multiple reports -> higher confidence",
            "// free; not a police report"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user filed a report with the attacker's address and the transaction hashes.",
          "The report was reviewed and the address appeared in search results with warnings.",
          "The user expected Chainabuse to recover funds and was disappointed."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "File a report with as many details as possible: address, chain, tx hashes, timeline.",
          "Encourage other victims to report the same address for confirmation.",
          "Pair it with police and exchange reports for official action."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Chainabuse and how do I file a report there?",
        "a": "Chainabuse is a community reporting platform where victims and investigators submit scam addresses and transaction details so other people and exchanges can see them, and reports can be verified by multiple submissions. A report is not a recovery action, but it adds to the public record and can support the case for an exchange or law enforcement to act."
      },
      {
        "q": "Does Chainabuse freeze funds?",
        "a": "No, it is a reporting and awareness platform, not a custodian."
      },
      {
        "q": "Is it free to report?",
        "a": "Yes, reporting a scam address on Chainabuse is free for anyone."
      },
      {
        "q": "Who can see reports?",
        "a": "The public and investigators can search reported addresses on the platform."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large movements of stolen funds."
      },
      {
        "h": "/qa/crypto-incident-create-fresh-wallet-securely.html",
        "t": "How do I create a clean replacement wallet after a hack?",
        "d": "Generate a brand-new seed phrase on a clean device or hardware wallet, never reuse the old words, and write the new seed offline. Update…"
      },
      {
        "h": "/qa/crypto-forensic-ethereum-token-transfer-logs.html",
        "t": "How do I read ERC-20 transfer logs for stolen tokens?",
        "d": "Open the token contract on Etherscan and use the Events or Logs tab, filtering by the Transfer event and the victim or thief address. Each…"
      }
    ]
  },
  {
    "slug": "crypto-incident-korea-cybercrime-report",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "How do I report crypto fraud to the police in Korea?",
    "shortQ": "In Korea you can file a cybercrime report through the National Police Agency's online cyber crime reporting system (ECRM) or by calling 112 or visiting a local police station, and attach the transaction records and exchange communication. Also report the involved bank or exchange account to the relevant financial and investigative bodies so the payment can be traced if it has not moved.",
    "title": "Report Crypto Fraud to Korean Police | AutoCat",
    "desc": "In Korea you can file a cybercrime report through the National Police Agency's online cyber crime reporting system (ECRM) or by calling 112 or visiting a local police station, and attach the…",
    "keywords": "crypto incident korea cybercrime report, security · incident & forensics, how do i report crypto fraud to the police in korea",
    "lede": "The report needs the transaction records, the timeline and the counterparty's account or wallet details; the police and financial agencies can then request exchange and bank records.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "In Korea you can file a cybercrime report through the National Police Agency's online cyber crime reporting system (ECRM) or by calling 112 or visiting a local police station, and attach the transaction records and exchange communication."
      },
      {
        "b": "Common trigger.",
        "t": "The victim submitted the transaction records and chat logs through the online report."
      },
      {
        "b": "What fixes it.",
        "t": "File the report with transaction hashes, transfer records and chat logs."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The report needs the transaction records, the timeline and the counterparty's account or wallet details; the police and financial agencies can then request exchange and bank records."
        ],
        "code": {
          "lines": [
            "// Korea report routes",
            "ECRM (online cyber crime report) / 112 / local police station",
            "// attach: tx hashes, bank transfer, chat logs",
            "// financial body: request payment stop"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The victim submitted the transaction records and chat logs through the online report.",
          "The bank transfer was still recent and the victim asked the bank to stop the payment.",
          "The report lacked the recipient account details and could not be matched."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "File the report with transaction hashes, transfer records and chat logs.",
          "Request a payment stop through the bank if it is a fiat transfer.",
          "Get the complaint reference number and share it with the exchange's compliance team."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I report crypto fraud to the police in Korea?",
        "a": "In Korea you can file a cybercrime report through the National Police Agency's online cyber crime reporting system (ECRM) or by calling 112 or visiting a local police station, and attach the transaction records and exchange communication. Also report the involved bank or exchange account to the relevant financial and investigative bodies so the payment can be traced if it has not moved."
      },
      {
        "q": "Is the online report enough?",
        "a": "It starts the complaint; you may need to visit a station or submit additional evidence."
      },
      {
        "q": "What if it was a crypto-to-crypto theft?",
        "a": "File the cybercrime report and contact the exchanges holding the funds."
      },
      {
        "q": "Can I get the funds back?",
        "a": "Recovery depends on freezing the funds in time, and success is not guaranteed."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-incident-clipboard-hijacker-check.html",
        "t": "How do I check my computer for a crypto clipboard hijacker?",
        "d": "Copy a wallet address you know into a plain text editor and compare it character by character with the original. A clipboard hijacker…"
      },
      {
        "h": "/qa/crypto-incident-squads-remove-compromised-signer.html",
        "t": "How do I remove a compromised signer from a Squads multisig?",
        "d": "Use Squads to create a config transaction that removes the compromised member and adds a new member from a fresh hardware wallet. Gather…"
      }
    ]
  },
  {
    "slug": "crypto-incident-ic3-fbi-report",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "How do I file a crypto scam complaint with the FBI IC3?",
    "shortQ": "The FBI's Internet Crime Complaint Center (IC3) accepts online complaints about internet-enabled crypto fraud, and you should include the attacker addresses, transaction hashes, dates, amounts and any communication. IC3 does not recover funds directly, but it feeds investigations and can help coordinate freezes through its network; for schemes in progress, contact your bank and exchanges immediately as well.",
    "title": "Filing a Crypto Scam Complaint with IC3 | AutoCat",
    "desc": "The FBI's Internet Crime Complaint Center (IC3) accepts online complaints about internet-enabled crypto fraud, and you should include the attacker addresses, transaction hashes, dates, amounts and…",
    "keywords": "crypto incident ic3 fbi report, security · incident & forensics, how do i file a crypto scam complaint with the fbi ic3",
    "lede": "IC3 is a central intake for cybercrime complaints that supports law enforcement investigations and coordination with exchanges.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The FBI's Internet Crime Complaint Center (IC3) accepts online complaints about internet-enabled crypto fraud, and you should include the attacker addresses, transaction hashes, dates, amounts and any communication."
      },
      {
        "b": "Most common cause.",
        "t": "The user filed an IC3 complaint and added the attacker's wallet addresses and the exchange deposit address."
      },
      {
        "b": "The fix.",
        "t": "File the IC3 complaint with specific dates, amounts and addresses."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "IC3 is a central intake for cybercrime complaints that supports law enforcement investigations and coordination with exchanges."
        ],
        "code": {
          "lines": [
            "ic3.gov -> complaint -> category (crypto fraud)",
            "// include: dates, amounts, addresses, tx hashes, communications",
            "// follow up: local police report + bank/exchange reports"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user filed an IC3 complaint and added the attacker's wallet addresses and the exchange deposit address.",
          "The complaint was filed months later and the funds had already moved.",
          "The user also filed a report with the receiving exchange's compliance team."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "File the IC3 complaint with specific dates, amounts and addresses.",
          "Contact the receiving exchange and your bank in parallel.",
          "Keep the complaint reference number for follow-up."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I file a crypto scam complaint with the FBI IC3?",
        "a": "The FBI's Internet Crime Complaint Center (IC3) accepts online complaints about internet-enabled crypto fraud, and you should include the attacker addresses, transaction hashes, dates, amounts and any communication. IC3 does not recover funds directly, but it feeds investigations and can help coordinate freezes through its network; for schemes in progress, contact your bank and exchanges immediately as well."
      },
      {
        "q": "Does IC3 freeze the funds?",
        "a": "No, it collects the complaint and refers it to investigators, who may request freezes from exchanges or banks."
      },
      {
        "q": "Can non-US residents file?",
        "a": "Yes, IC3 accepts reports from anywhere, though jurisdiction and action depend on the case."
      },
      {
        "q": "What details matter most?",
        "a": "The exact transaction hashes, addresses, times and amount, plus any communications from the scammer."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-forensic-chainalysis-react-submission.html",
        "t": "What information do analytics vendors need from a theft victim?",
        "d": "Analytics vendors and their victim portals need the incident date, the victim's wallet addresses, the transaction hashes of the theft, the…"
      },
      {
        "h": "/qa/crypto-forensic-memo-and-transfer-instruction.html",
        "t": "How do I find a memo or transfer instruction in a Solana transaction?",
        "d": "Open the transaction in Solscan or Solana Explorer and expand the instructions. A memo appears as an instruction from the Memo program,…"
      }
    ]
  },
  {
    "slug": "crypto-incident-whitehat-bounty-recovery",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "Can a whitehat or security firm recover funds after an exploit?",
    "shortQ": "In some exploits, whitehat security firms or researchers front-run the attacker and move the funds to a safe place, later returning them to the project for a negotiated bounty of around 10 percent by convention. This usually happens at the protocol or contract level before funds reach the attacker, so individual wallets drained by a phishing signature rarely get this outcome.",
    "title": "Whitehat Bounty Recovery After an Exploit | AutoCat",
    "desc": "In some exploits, whitehat security firms or researchers front-run the attacker and move the funds to a safe place, later returning them to the project for a negotiated bounty of around 10 percent by…",
    "keywords": "crypto incident whitehat bounty recovery, security · incident & forensics, can a whitehat or security firm recover funds after an exploit",
    "lede": "Bounties work when funds are still in a contract or attacker wallet the whitehat can access or block; most wallet drains exit immediately.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "In some exploits, whitehat security firms or researchers front-run the attacker and move the funds to a safe place, later returning them to the project for a negotiated bounty of around 10 percent by convention."
      },
      {
        "b": "Why it happens.",
        "t": "A whitehat rescued part of an exploited protocol's funds and returned them for a bounty."
      },
      {
        "b": "What to do.",
        "t": "For protocol exploits, contact whitehats and the chain's security community quickly."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Bounties work when funds are still in a contract or attacker wallet the whitehat can access or block; most wallet drains exit immediately."
        ],
        "code": {
          "lines": [
            "// whitehat flow (protocol exploits)",
            "front-run or rescue funds -> negotiate bounty -> return",
            "// wallet drains by signature: attacker exits instantly, rare recovery"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A whitehat rescued part of an exploited protocol's funds and returned them for a bounty.",
          "The user's wallet was drained by a signature and the funds left immediately through a mixer.",
          "The project asked the attacker to keep a bounty and return the rest."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "For protocol exploits, contact whitehats and the chain's security community quickly.",
          "Negotiate a clear bounty agreement in writing for any return.",
          "For individual wallet drains, focus on exchange flags rather than expecting a whitehat rescue."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a whitehat or security firm recover funds after an exploit?",
        "a": "In some exploits, whitehat security firms or researchers front-run the attacker and move the funds to a safe place, later returning them to the project for a negotiated bounty of around 10 percent by convention. This usually happens at the protocol or contract level before funds reach the attacker, so individual wallets drained by a phishing signature rarely get this outcome."
      },
      {
        "q": "Is a 10 percent bounty a rule?",
        "a": "It is a convention often cited in negotiations, not a legal requirement or rule."
      },
      {
        "q": "Can whitehats recover funds from a mixer?",
        "a": "Generally not once funds enter a mixer or bridge to an anonymous chain."
      },
      {
        "q": "Should I pay someone who promises recovery?",
        "a": "Be cautious: recovery scam offers are common, especially after a well-publicized drain."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large movements of stolen funds."
      },
      {
        "h": "/qa/crypto-incident-stolen-usdc-circle-freeze.html",
        "t": "How does Circle freeze and return stolen USDC?",
        "d": "Circle can blocklist a USDC address under its contract's admin controls. A theft victim can report the theft with transaction hashes,…"
      },
      {
        "h": "/qa/crypto-incident-remove-malicious-chrome-extension.html",
        "t": "How do I find and remove a malicious browser extension?",
        "d": "Open the browser's extensions page and review every extension, especially any with permission to read and change all data on websites, to…"
      }
    ]
  },
  {
    "slug": "crypto-incident-mixer-taint-exchange-freeze",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "Why can an exchange freeze my account because of mixer taint?",
    "shortQ": "Exchanges use blockchain analytics to score the risk of deposits, and funds that pass through mixers, sanctioned services or known hack addresses carry a high risk score, so the exchange can freeze the account and ask for proof of source. Having a clear record of where you got the assets and what the transfer was for helps resolve a freeze request.",
    "title": "Mixer Taint and Exchange Account Freezes | AutoCat",
    "desc": "Exchanges use blockchain analytics to score the risk of deposits, and funds that pass through mixers, sanctioned services or known hack addresses carry a high risk score, so the exchange can freeze…",
    "keywords": "crypto incident mixer taint exchange, security · incident & forensics, why can an exchange freeze my account because of mixer taint",
    "lede": "The exchange's compliance checks screen incoming funds against risk databases, and tainted funds can trigger a hold or freeze to avoid facilitating money laundering.",
    "short": [
      {
        "b": "In short.",
        "t": "Exchanges use blockchain analytics to score the risk of deposits, and funds that pass through mixers, sanctioned services or known hack addresses carry a high risk score, so the exchange can freeze the account and ask for proof of source."
      },
      {
        "b": "Usual trigger.",
        "t": "The user received USDT tied to a mixer and the exchange froze the deposit pending review."
      },
      {
        "b": "How to resolve it.",
        "t": "Keep records of where your funds came from and what transfers were for."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The exchange's compliance checks screen incoming funds against risk databases, and tainted funds can trigger a hold or freeze to avoid facilitating money laundering."
        ],
        "code": {
          "lines": [
            "exchange -> analytics provider -> risk score per deposit",
            "high risk -> account hold / source-of-funds request",
            "// keep: receipts, exchange withdrawal history, invoices"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user received USDT tied to a mixer and the exchange froze the deposit pending review.",
          "The account was unfrozen after the user provided the source documents.",
          "A payment from a darknet-tainted address was flagged and the funds were frozen for law enforcement."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep records of where your funds came from and what transfers were for.",
          "Avoid using mixers that carry sanction or high-risk taint.",
          "Respond to the exchange's request with clear documentation promptly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can an exchange freeze my account because of mixer taint?",
        "a": "Exchanges use blockchain analytics to score the risk of deposits, and funds that pass through mixers, sanctioned services or known hack addresses carry a high risk score, so the exchange can freeze the account and ask for proof of source. Having a clear record of where you got the assets and what the transfer was for helps resolve a freeze request."
      },
      {
        "q": "Can the freeze be permanent?",
        "a": "It can be if the exchange receives a legal order or cannot verify the source."
      },
      {
        "q": "Do all mixers carry taint?",
        "a": "Some are sanctioned or widely flagged by analytics providers, so their output is often high risk."
      },
      {
        "q": "What documents help?",
        "a": "Exchange withdrawal records, invoices, contract or payment agreements and a clear explanation of the transfer."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large movements of stolen funds."
      },
      {
        "h": "/qa/crypto-incident-hardware-wallet-reset-after-phishing.html",
        "t": "Should I reset my hardware wallet after a phishing approval?",
        "d": "If you only signed a malicious token approval with the hardware wallet and the seed never left the device, the device is not compromised;…"
      },
      {
        "h": "/qa/crypto-recovery-seed-missing-last-word-brute.html",
        "t": "Can I recover a seed phrase if one word is missing or wrong?",
        "d": "If you know the position of the missing word, it can often be recovered: try all 2048 BIP-39 words at that position and check the BIP-39…"
      }
    ]
  },
  {
    "slug": "crypto-incident-debug-solana-drain-transaction",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "How do I find what drained my Solana wallet?",
    "shortQ": "Look at the transaction that moved your tokens on Solscan and read its inner instructions and logs, because a drainer usually shows an approval or a delegate set earlier and then a transfer or transferChecked to the attacker's token account. Check the token account's delegate and close authority, the transaction's signers, and any prior setAuthority or approve transactions to find the root cause.",
    "title": "Find What Drained Your Solana Wallet | AutoCat",
    "desc": "Look at the transaction that moved your tokens on Solscan and read its inner instructions and logs, because a drainer usually shows an approval or a delegate set earlier and then a transfer or…",
    "keywords": "crypto incident debug solana drain, security · incident & forensics, how do i find what drained my solana wallet",
    "lede": "Solana drains leave a clear trail of instructions and inner instructions, so reading the earlier approve or authority change reveals the attacker's path.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Look at the transaction that moved your tokens on Solscan and read its inner instructions and logs, because a drainer usually shows an approval or a delegate set earlier and then a transfer or transferChecked to the attacker's token account."
      },
      {
        "b": "Common trigger.",
        "t": "The drain transaction showed a transferChecked from the user's token account to the attacker."
      },
      {
        "b": "What fixes it.",
        "t": "Read the drain transaction's instructions and inner instructions on Solscan."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Solana drains leave a clear trail of instructions and inner instructions, so reading the earlier approve or authority change reveals the attacker's path."
        ],
        "code": {
          "lines": [
            "// read on Solscan",
            "signers, instructions, inner instructions, logs",
            "// earlier tx: Approve / SetAuthority / delegate set",
            "getTokenAccountsByOwner -> check delegate & closeAuthority"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The drain transaction showed a transferChecked from the user's token account to the attacker.",
          "An earlier transaction had set the token account delegate to the attacker's program.",
          "The wallet's SOL was transferred directly in a single transaction without an approval."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the drain transaction's instructions and inner instructions on Solscan.",
          "Check token account delegates and authorities with getTokenAccountsByOwner.",
          "Revoke delegates and move remaining tokens to a new wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find what drained my Solana wallet?",
        "a": "Look at the transaction that moved your tokens on Solscan and read its inner instructions and logs, because a drainer usually shows an approval or a delegate set earlier and then a transfer or transferChecked to the attacker's token account. Check the token account's delegate and close authority, the transaction's signers, and any prior setAuthority or approve transactions to find the root cause."
      },
      {
        "q": "What is an inner instruction?",
        "a": "It is a program call made by another program during the transaction, such as a token transfer inside a swap."
      },
      {
        "q": "Can I revoke a token delegate on Solana?",
        "a": "Yes, with a revoke instruction on the token account for the delegate, signed by the owner."
      },
      {
        "q": "Does a drained SOL wallet mean the seed leaked?",
        "a": "It can mean the key or seed is compromised, so create a new wallet on a clean device."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-forensic-cctp-bridge-attestation-trace.html",
        "t": "How do I trace stolen USDC across chains with CCTP?",
        "d": "Circle's Cross-Chain Transfer Protocol burns USDC on the source chain and mints it on the destination chain after a Circle attestation.…"
      },
      {
        "h": "/qa/crypto-incident-revoke-walletconnect-sessions.html",
        "t": "How do I revoke WalletConnect sessions after a compromise?",
        "d": "Open the wallet's WalletConnect or connected-apps list and disconnect every session you do not recognise, especially any opened around the…"
      }
    ]
  },
  {
    "slug": "crypto-incident-sweeper-bot-gas-drain",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "How do sweeper bots drain a compromised wallet within seconds?",
    "shortQ": "Once a key or seed is compromised, attackers run bots that watch the address and immediately send any incoming native token or transfer out tokens the moment a transaction is signed, so sending gas to that wallet just gets it swept. You cannot use the compromised address again; transfer assets to a new wallet and, if you must pay gas to move tokens, use a relay or a transaction that moves the tokens in the same transaction as the funding.",
    "title": "Sweeper Bots Draining Wallets Automatically | AutoCat",
    "desc": "Once a key or seed is compromised, attackers run bots that watch the address and immediately send any incoming native token or transfer out tokens the moment a transaction is signed, so sending gas…",
    "keywords": "crypto incident sweeper bot gas, security · incident & forensics, how do sweeper bots drain a compromised wallet within seconds",
    "lede": "The sweeper monitors the compromised address and competes to spend any balance that arrives, which is why topping it up for gas fails.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Once a key or seed is compromised, attackers run bots that watch the address and immediately send any incoming native token or transfer out tokens the moment a transaction is signed, so sending gas to that wallet just gets it swept."
      },
      {
        "b": "Most common cause.",
        "t": "The user sent ETH for gas to a compromised wallet and the bot swept it in the same block."
      },
      {
        "b": "The fix.",
        "t": "Do not send gas or funds to a compromised address; it will be swept."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The sweeper monitors the compromised address and competes to spend any balance that arrives, which is why topping it up for gas fails."
        ],
        "code": {
          "lines": [
            "bot watches address balance -> sends out instantly on deposit",
            "// topping up gas gets swept before your tx lands",
            "// recovery: new wallet, or a single tx that moves tokens using a sponsored gas/relayer"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent ETH for gas to a compromised wallet and the bot swept it in the same block.",
          "The attacker swept tokens immediately after an approval was abused.",
          "The user moved the assets to a new wallet without ever funding the compromised one again."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Do not send gas or funds to a compromised address; it will be swept.",
          "Move assets to a new wallet from a clean device.",
          "For stuck tokens, use a gasless relay or a transaction that moves the token in one step."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do sweeper bots drain a compromised wallet within seconds?",
        "a": "Once a key or seed is compromised, attackers run bots that watch the address and immediately send any incoming native token or transfer out tokens the moment a transaction is signed, so sending gas to that wallet just gets it swept. You cannot use the compromised address again; transfer assets to a new wallet and, if you must pay gas to move tokens, use a relay or a transaction that moves the tokens in the same transaction as the funding."
      },
      {
        "q": "Can I outrun the sweeper bot?",
        "a": "Usually not, because it is automated and watching the address every block."
      },
      {
        "q": "Does the sweeper take native tokens too?",
        "a": "Yes, native ETH is swept as fast as any token once the bot sees the balance."
      },
      {
        "q": "What about staked tokens?",
        "a": "If the staked position is controlled by the compromised address, the attacker can claim or withdraw them."
      }
    ],
    "links": [
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How a claim page gets a wallet to sign a drainer call."
      },
      {
        "h": "/qa/crypto-incident-exchange-frozen-after-theft-report.html",
        "t": "Why did my exchange freeze my account after I reported a theft?",
        "d": "An exchange may restrict your account while it reviews a theft report, because transactions involving your account are now part of an…"
      },
      {
        "h": "/qa/crypto-forensic-reentrancy-attack-call-trace.html",
        "t": "How do I read a reentrancy exploit's internal call trace?",
        "d": "A reentrancy exploit calls back into the vulnerable contract before it has updated its internal balance. In the transaction trace you see…"
      }
    ]
  },
  {
    "slug": "crypto-incident-tether-freeze-stolen-usdt",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "Can Tether freeze stolen USDT?",
    "shortQ": "Tether can freeze USDT held in an address it controls as the token's administrator, and it has done so on law enforcement or security requests, but the company is not obligated to freeze for every report and its decisions may be tied to legal procedures. If your stolen USDT is still at an address that has not moved, contact Tether, your local police and the exchanges with the transaction details and police reference number.",
    "title": "Tether Freezing Stolen USDT | AutoCat",
    "desc": "Tether can freeze USDT held in an address it controls as the token's administrator, and it has done so on law enforcement or security requests, but the company is not obligated to freeze for every…",
    "keywords": "crypto incident tether freeze stolen, security · incident & forensics, can tether freeze stolen usdt",
    "lede": "The issuer can add an address to its blacklist, which stops the USDT from moving, but only the issuer decides and typically needs a legal basis.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Tether can freeze USDT held in an address it controls as the token's administrator, and it has done so on law enforcement or security requests, but the company is not obligated to freeze for every report and its decisions may be tied to legal procedures."
      },
      {
        "b": "Why it happens.",
        "t": "The stolen USDT was frozen by Tether after a police request."
      },
      {
        "b": "What to do.",
        "t": "File a police report and send it with the transaction details to the stablecoin issuer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The issuer can add an address to its blacklist, which stops the USDT from moving, but only the issuer decides and typically needs a legal basis."
        ],
        "code": {
          "lines": [
            "USDT contract: addToBlacklist(address) by issuer owner",
            "// frozen address: transfer reverts",
            "// request: police report + evidence to the issuer"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The stolen USDT was frozen by Tether after a police request.",
          "The attacker moved the USDT to a DEX before any freeze and the funds were gone.",
          "The report was sent to the exchange but not to Tether and the USDT remained movable."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "File a police report and send it with the transaction details to the stablecoin issuer.",
          "Ask the receiving exchange's compliance team to flag the address.",
          "Act before the attacker moves the USDT, as freezes only work while funds are in the address."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can Tether freeze stolen USDT?",
        "a": "Tether can freeze USDT held in an address it controls as the token's administrator, and it has done so on law enforcement or security requests, but the company is not obligated to freeze for every report and its decisions may be tied to legal procedures. If your stolen USDT is still at an address that has not moved, contact Tether, your local police and the exchanges with the transaction details and police reference number."
      },
      {
        "q": "Does Tether freeze for anyone who asks?",
        "a": "No, its blacklist decisions follow its own policies and legal procedures."
      },
      {
        "q": "What happens to frozen funds?",
        "a": "Generally they remain frozen until a court or law enforcement order resolves the case."
      },
      {
        "q": "What if the USDT was bridged?",
        "a": "The issuer's control applies to the contract it administers, so the chain and token matter."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-forensic-circle-usdc-freeze-request.html",
        "t": "How can a theft victim ask Circle or Tether to freeze stolen stablecoins?",
        "d": "USDC and USDT contracts give the issuer the power to blocklist an address. A victim can report stolen stablecoins to Circle or Tether with…"
      },
      {
        "h": "/qa/crypto-incident-signed-unknown-transaction-response.html",
        "t": "I signed an unknown transaction — what can I do now?",
        "d": "Open the transaction hash and read what it actually did: a token approval, a transfer or a contract call. If it granted an approval, revoke…"
      }
    ]
  },
  {
    "slug": "crypto-incident-usdc-blacklist-freeze",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "How does Circle's USDC blacklist apply to stolen funds?",
    "shortQ": "Circle's USDC contract has a blacklist function controlled by the issuer, so a stolen USDC balance at a flagged address can be frozen for transfers until a legal order or resolution; Circle does not freeze on request alone and requires a verified request, usually through law enforcement. Report the theft to police and send the case details to Circle for a review.",
    "title": "Circle USDC Blacklist and Stolen Funds | AutoCat",
    "desc": "Circle's USDC contract has a blacklist function controlled by the issuer, so a stolen USDC balance at a flagged address can be frozen for transfers until a legal order or resolution; Circle does not…",
    "keywords": "crypto incident usdc blacklist freeze, security · incident & forensics, how does circle's usdc blacklist apply to stolen funds",
    "lede": "Blacklisting is an issuer-level control on the USDC contract, so whether it helps depends on the funds still being in an address and on the issuer's process.",
    "short": [
      {
        "b": "In short.",
        "t": "Circle's USDC contract has a blacklist function controlled by the issuer, so a stolen USDC balance at a flagged address can be frozen for transfers until a legal order or resolution; Circle does not freeze on request alone and requires a verified request, usually through law enforcement."
      },
      {
        "b": "Usual trigger.",
        "t": "The stolen USDC was frozen after the police case was submitted to Circle."
      },
      {
        "b": "How to resolve it.",
        "t": "File a police report first, then submit the case to the stablecoin issuer with evidence."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Blacklisting is an issuer-level control on the USDC contract, so whether it helps depends on the funds still being in an address and on the issuer's process."
        ],
        "code": {
          "lines": [
            "USDC: blacklist(address) by issuer admin",
            "// blacklisted: transfer/transferFrom/mint blocked",
            "// request with police case + tx hashes to the issuer"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The stolen USDC was frozen after the police case was submitted to Circle.",
          "The USDC was swapped to a privacy asset before any review and the funds were gone.",
          "The user asked the issuer directly and was told to go through law enforcement."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "File a police report first, then submit the case to the stablecoin issuer with evidence.",
          "Report to the receiving exchange's compliance team as well.",
          "Act quickly before the funds are swapped or bridged."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Circle's USDC blacklist apply to stolen funds?",
        "a": "Circle's USDC contract has a blacklist function controlled by the issuer, so a stolen USDC balance at a flagged address can be frozen for transfers until a legal order or resolution; Circle does not freeze on request alone and requires a verified request, usually through law enforcement. Report the theft to police and send the case details to Circle for a review."
      },
      {
        "q": "Does the blacklist apply across chains?",
        "a": "Each chain has its own USDC contract and blacklist state, so a freeze applies per chain."
      },
      {
        "q": "Can the issuer unfreeze funds?",
        "a": "Yes, the issuer can remove an address from the blacklist after the case is resolved."
      },
      {
        "q": "Will Circle help individual users?",
        "a": "Circle's process usually requires a legal process or law enforcement coordination."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-incident-laptop-stolen-wallet-extension.html",
        "t": "My laptop with a wallet extension was stolen — what do I do?",
        "d": "Change the passwords on your email and exchange accounts from another device, revoke all sessions and move any self-custody funds whose…"
      },
      {
        "h": "/qa/crypto-forensic-fbi-ic3-report-crypto.html",
        "t": "How do I file a crypto crime report with the FBI's IC3?",
        "d": "Go to ic3.gov and file a complaint with the Internet Crime Complaint Center. Give the dates, the wallet addresses, the transaction hashes,…"
      }
    ]
  },
  {
    "slug": "crypto-incident-cashing-out-stolen-crypto",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "Why is it hard for attackers to cash out stolen crypto?",
    "shortQ": "Stolen funds have to pass through an exchange or a service that converts them to fiat, and those platforms run blockchain analytics and know-your-customer checks, so tainted addresses trigger holds, freezes and account closures. Attackers use chain-hopping, bridges, mixers and other obfuscation to break the trail, which is why speed in reporting and exchange flags matters.",
    "title": "Why Stolen Crypto Is Hard to Cash Out | AutoCat",
    "desc": "Stolen funds have to pass through an exchange or a service that converts them to fiat, and those platforms run blockchain analytics and know-your-customer checks, so tainted addresses trigger holds,…",
    "keywords": "crypto incident cashing out stolen, security · incident & forensics, why is it hard for attackers to cash out stolen crypto",
    "lede": "The choke points are the regulated on and off-ramps, where the identity of the account holder and the source of funds are checked against the funds' history.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Stolen funds have to pass through an exchange or a service that converts them to fiat, and those platforms run blockchain analytics and know-your-customer checks, so tainted addresses trigger holds, freezes and account closures."
      },
      {
        "b": "Common trigger.",
        "t": "The attacker's deposit was flagged and frozen when it reached an exchange."
      },
      {
        "b": "What fixes it.",
        "t": "Report the attacker addresses to exchanges and tracing platforms quickly."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "The choke points are the regulated on and off-ramps, where the identity of the account holder and the source of funds are checked against the funds' history."
        ],
        "code": {
          "lines": [
            "stolen funds -> bridge/mixer -> exchange deposit -> KYC/analytics -> freeze",
            "// reporting addresses early -> exchange flags the deposit"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The attacker's deposit was flagged and frozen when it reached an exchange.",
          "The funds were bridged and mixed, lengthening the trace.",
          "The victim reported early and the exchange could flag the deposit address."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Report the attacker addresses to exchanges and tracing platforms quickly.",
          "Provide the police report to exchanges so they can act on a freeze request.",
          "Understand that once funds pass through the off-ramp's KYC, recovery chances drop."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is it hard for attackers to cash out stolen crypto?",
        "a": "Stolen funds have to pass through an exchange or a service that converts them to fiat, and those platforms run blockchain analytics and know-your-customer checks, so tainted addresses trigger holds, freezes and account closures. Attackers use chain-hopping, bridges, mixers and other obfuscation to break the trail, which is why speed in reporting and exchange flags matters."
      },
      {
        "q": "Can an attacker use a no-KYC exchange?",
        "a": "Some services exist, but liquidity and the size of amounts limit them, and many are flagged by analytics."
      },
      {
        "q": "Do exchanges freeze funds without a court order?",
        "a": "They can hold deposits and ask for verification, and often freeze when a police case is provided."
      },
      {
        "q": "What is chain-hopping?",
        "a": "Moving funds across chains and bridges to make tracing harder."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large movements of stolen funds."
      },
      {
        "h": "/qa/crypto-forensic-garantex-no-kyc-exchange-trace.html",
        "t": "How do I trace funds sent to a no-KYC exchange?",
        "d": "A no-KYC exchange does not ask for identity, so the deposit address alone will not give you a name. You can still record the deposit and…"
      },
      {
        "h": "/qa/crypto-incident-notify-exchange-stolen-deposit.html",
        "t": "How do I tell an exchange that a deposit came from stolen funds?",
        "d": "Contact the exchange's compliance or fraud team through its official form and give the deposit transaction hash, the receiving address, the…"
      }
    ]
  },
  {
    "slug": "crypto-incident-whitehat-bounty-negotiation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "What is the norm for a whitehat bounty after an exploit?",
    "shortQ": "The informal norm is that an attacker or whitehat who returns exploited funds keeps a bounty of around 10 percent, and projects often publicly offer such a bounty in exchange for the rest. There is no legal rule that sets the percentage, so the return usually depends on negotiation through a trusted intermediary or on-chain message, and the attacker may face legal consequences regardless of the bounty.",
    "title": "Whitehat Bounty Norms After an Exploit | AutoCat",
    "desc": "The informal norm is that an attacker or whitehat who returns exploited funds keeps a bounty of around 10 percent, and projects often publicly offer such a bounty in exchange for the rest.",
    "keywords": "crypto incident whitehat bounty negotiation, security · incident & forensics, what is the norm for a whitehat bounty after an exploit",
    "lede": "The 10 percent figure is a convention that gives the holder of the funds an incentive to return them while the project avoids a total loss.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The informal norm is that an attacker or whitehat who returns exploited funds keeps a bounty of around 10 percent, and projects often publicly offer such a bounty in exchange for the rest."
      },
      {
        "b": "Most common cause.",
        "t": "The attacker returned most of the funds and kept a 10 percent bounty."
      },
      {
        "b": "The fix.",
        "t": "Send a clear on-chain message offering a bounty and a deadline."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The 10 percent figure is a convention that gives the holder of the funds an incentive to return them while the project avoids a total loss."
        ],
        "code": {
          "lines": [
            "// typical process",
            "on-chain message to attacker: 10% bounty if returned",
            "trusted intermediary or whitehat -> negotiation -> return",
            "// no legal guarantee; attacker may still be prosecuted"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The attacker returned most of the funds and kept a 10 percent bounty.",
          "The project offered a bounty in an on-chain message and the negotiation succeeded.",
          "The attacker did not respond and the funds stayed at the address."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send a clear on-chain message offering a bounty and a deadline.",
          "Use a trusted intermediary or law enforcement when negotiating.",
          "Understand that a bounty does not guarantee legal immunity for the attacker."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the norm for a whitehat bounty after an exploit?",
        "a": "The informal norm is that an attacker or whitehat who returns exploited funds keeps a bounty of around 10 percent, and projects often publicly offer such a bounty in exchange for the rest. There is no legal rule that sets the percentage, so the return usually depends on negotiation through a trusted intermediary or on-chain message, and the attacker may face legal consequences regardless of the bounty."
      },
      {
        "q": "Is 10 percent a law?",
        "a": "No, it is a widely cited convention, not a legal requirement."
      },
      {
        "q": "Can I demand fund return?",
        "a": "You can offer an incentive; the holder chooses whether to return and may be prosecuted either way."
      },
      {
        "q": "Should I involve police?",
        "a": "Yes, involving police alongside negotiation is advisable, especially for large amounts."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large movements of stolen funds."
      },
      {
        "h": "/qa/crypto-incident-lending-bad-debt-user-response.html",
        "t": "My lending protocol has bad debt after a crash — what should I do?",
        "d": "Check the protocol's official dashboard and governance forum for the bad-debt amount, which markets are affected and the proposed fix. If…"
      },
      {
        "h": "/qa/crypto-incident-same-seed-other-wallets-risk.html",
        "t": "Other wallets use the same seed phrase as my drained wallet. Are they at risk?",
        "d": "Yes. If the seed phrase was exposed, every wallet derived from that seed phrase is at risk, including accounts at different derivation…"
      }
    ]
  },
  {
    "slug": "crypto-incident-email-hacked-crypto-checklist",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "What should I do if my email account was hacked and my crypto accounts use it?",
    "shortQ": "If your email is compromised, assume every account tied to it is at risk: change the email password from a clean device, revoke sessions and app passwords, enable strong 2FA, then check and secure exchange, wallet and password manager accounts and look for forwarding rules the attacker added. Then review withdrawals and API keys on the exchanges linked to that email.",
    "title": "Email Hacked: Crypto Account Checklist | AutoCat",
    "desc": "If your email is compromised, assume every account tied to it is at risk: change the email password from a clean device, revoke sessions and app passwords, enable strong 2FA, then check and secure…",
    "keywords": "crypto incident email hacked crypto, security · incident & forensics, what should i do if my email account was hacked and my crypto accounts use it",
    "lede": "The email is often the password reset and confirmation channel for exchange accounts, so a compromise there can unlock withdrawals and account recovery.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "If your email is compromised, assume every account tied to it is at risk: change the email password from a clean device, revoke sessions and app passwords, enable strong 2FA, then check and secure exchange, wallet and password manager accounts and look for forwarding rules the attacker added."
      },
      {
        "b": "Why it happens.",
        "t": "The attacker added a forwarding rule to the email and used it to reset exchange passwords."
      },
      {
        "b": "What to do.",
        "t": "Change the email password and revoke all sessions from a clean device."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "The email is often the password reset and confirmation channel for exchange accounts, so a compromise there can unlock withdrawals and account recovery."
        ],
        "code": {
          "lines": [
            "1. clean device, new email password, revoke sessions",
            "2. remove forwarding/filter rules, enable strong 2FA",
            "3. check exchanges: API keys, withdrawal whitelists, recent activity",
            "4. check password manager and recovery options"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The attacker added a forwarding rule to the email and used it to reset exchange passwords.",
          "The user revoked sessions and enabled hardware-key 2FA and no withdrawals occurred.",
          "The exchange API key was created from the compromised email and was deleted."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Change the email password and revoke all sessions from a clean device.",
          "Remove malicious forwarding rules and check account recovery settings.",
          "Review exchange API keys, whitelists and recent withdrawals."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should I do if my email account was hacked and my crypto accounts use it?",
        "a": "If your email is compromised, assume every account tied to it is at risk: change the email password from a clean device, revoke sessions and app passwords, enable strong 2FA, then check and secure exchange, wallet and password manager accounts and look for forwarding rules the attacker added. Then review withdrawals and API keys on the exchanges linked to that email."
      },
      {
        "q": "Can the attacker still access after a password change?",
        "a": "If session tokens or app passwords remain, they can; revoke them all."
      },
      {
        "q": "How do I know if a forwarding rule was added?",
        "a": "Check the email settings for filters and forwarding addresses you did not create."
      },
      {
        "q": "Should I change my exchange password?",
        "a": "Yes, and enable a separate 2FA with an authenticator or hardware key."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large movements of stolen funds."
      },
      {
        "h": "/qa/crypto-forensic-garantex-no-kyc-exchange-trace.html",
        "t": "How do I trace funds sent to a no-KYC exchange?",
        "d": "A no-KYC exchange does not ask for identity, so the deposit address alone will not give you a name. You can still record the deposit and…"
      },
      {
        "h": "/qa/crypto-incident-wallet-exchange-insurance-claim.html",
        "t": "Does wallet or exchange insurance cover a stolen crypto loss?",
        "d": "Most self-custody wallet losses are not covered by insurance. A hardware wallet maker does not insure the coins, and a software wallet's…"
      }
    ]
  },
  {
    "slug": "crypto-incident-check-device-infection",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "How do I check whether my computer is infected after a wallet drain?",
    "shortQ": "Look for signs of an infostealer: unknown extensions, new startup programs, unusual processes, clipboard replacements, browser policy changes or recently installed cracked software, and scan with a reputable security tool. The safest response is to assume the device is untrusted, move any remaining funds from a clean device and reinstall the operating system before using it for crypto again.",
    "title": "Check for Malware After a Wallet Drain | AutoCat",
    "desc": "Look for signs of an infostealer: unknown extensions, new startup programs, unusual processes, clipboard replacements, browser policy changes or recently installed cracked software, and scan with a…",
    "keywords": "crypto incident check device infection, security · incident & forensics, how do i check whether my computer is infected after a wallet drain",
    "lede": "Modern stealers hide well, so absence of obvious signs does not prove the device is clean; a clean reinstall and a new wallet are the reliable response.",
    "short": [
      {
        "b": "In short.",
        "t": "Look for signs of an infostealer: unknown extensions, new startup programs, unusual processes, clipboard replacements, browser policy changes or recently installed cracked software, and scan with a reputable security tool."
      },
      {
        "b": "Usual trigger.",
        "t": "The user found a browser extension they did not install and removed it."
      },
      {
        "b": "How to resolve it.",
        "t": "Scan with a reputable tool and check extensions, startup items and browser policies."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Modern stealers hide well, so absence of obvious signs does not prove the device is clean; a clean reinstall and a new wallet are the reliable response."
        ],
        "code": {
          "lines": [
            "// checks",
            "browser extensions, startup items, scheduled tasks, browser policies",
            "recent installers, unusual network connections",
            "// safe path: clean OS reinstall + new wallet"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user found a browser extension they did not install and removed it.",
          "The device showed no signs but the user reinstalled the OS and created a new wallet.",
          "The stealer came from a cracked app installed a week earlier."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Scan with a reputable tool and check extensions, startup items and browser policies.",
          "Treat the device as untrusted and move funds from a clean device.",
          "Reinstall the operating system and create fresh wallets."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check whether my computer is infected after a wallet drain?",
        "a": "Look for signs of an infostealer: unknown extensions, new startup programs, unusual processes, clipboard replacements, browser policy changes or recently installed cracked software, and scan with a reputable security tool. The safest response is to assume the device is untrusted, move any remaining funds from a clean device and reinstall the operating system before using it for crypto again."
      },
      {
        "q": "Is an antivirus scan enough?",
        "a": "It catches known malware but new stealers can evade it, so a clean reinstall is safer."
      },
      {
        "q": "Can a browser extension steal seeds?",
        "a": "Yes, a malicious extension can read what you type or replace addresses."
      },
      {
        "q": "Should I change passwords from the infected device?",
        "a": "No, change them from a clean device after resetting the infected one."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-forensic-ethereum-token-transfer-logs.html",
        "t": "How do I read ERC-20 transfer logs for stolen tokens?",
        "d": "Open the token contract on Etherscan and use the Events or Logs tab, filtering by the Transfer event and the victim or thief address. Each…"
      },
      {
        "h": "/qa/crypto-forensic-solana-transaction-inner-instructions.html",
        "t": "How do I read Solana inner instructions during a theft investigation?",
        "d": "A Solana transaction's top-level instructions can call a program that then calls other programs, and those nested calls are recorded as…"
      }
    ]
  },
  {
    "slug": "crypto-incident-fork-reorg-reverse-stolen",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "Can a chain reorg reverse stolen crypto transactions?",
    "shortQ": "In theory a reorganization could replace blocks that contain a theft, but reorgs only happen at shallow depth for technical reasons and miners or validators will not reorg deep history to undo a user's loss because it breaks finality. A protocol or team requesting a chain rollback for an exploit is rare and controversial, and for an individual wallet drain the funds should be considered final.",
    "title": "Can a Chain Reorg Reverse Stolen Funds? | AutoCat",
    "desc": "In theory a reorganization could replace blocks that contain a theft, but reorgs only happen at shallow depth for technical reasons and miners or validators will not reorg deep history to undo a…",
    "keywords": "crypto incident fork reorg reverse, security · incident & forensics, can a chain reorg reverse stolen crypto transactions",
    "lede": "Finality is the promise that a confirmed transaction cannot be changed, so chain reorganizations are limited to very recent blocks and are not a recovery tool.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "In theory a reorganization could replace blocks that contain a theft, but reorgs only happen at shallow depth for technical reasons and miners or validators will not reorg deep history to undo a user's loss because it breaks finality."
      },
      {
        "b": "Common trigger.",
        "t": "The user asked whether the chain could roll back the theft and learned it could not."
      },
      {
        "b": "What fixes it.",
        "t": "Do not count on a chain reorg to recover stolen funds."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Finality is the promise that a confirmed transaction cannot be changed, so chain reorganizations are limited to very recent blocks and are not a recovery tool."
        ],
        "code": {
          "lines": [
            "// finality: confirmed blocks are not reorged arbitrarily",
            "shallow reorg possible in seconds/minutes (technical reasons)",
            "// deep reorg to reverse theft: breaks trust, extremely rare"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user asked whether the chain could roll back the theft and learned it could not.",
          "A protocol considered a rollback after a huge exploit and the community rejected it.",
          "The stolen transaction was confirmed and irreversible."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Do not count on a chain reorg to recover stolen funds.",
          "Focus on exchange flags, law enforcement and stablecoin issuer freezes.",
          "Report quickly while funds are still in traceable addresses."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a chain reorg reverse stolen crypto transactions?",
        "a": "In theory a reorganization could replace blocks that contain a theft, but reorgs only happen at shallow depth for technical reasons and miners or validators will not reorg deep history to undo a user's loss because it breaks finality. A protocol or team requesting a chain rollback for an exploit is rare and controversial, and for an individual wallet drain the funds should be considered final."
      },
      {
        "q": "Has any chain reversed a hack?",
        "a": "Some projects have discussed or performed rollbacks/rescue forks in extreme cases, but it is rare and controversial."
      },
      {
        "q": "What is finality?",
        "a": "It is the point where a confirmed transaction is considered irreversible."
      },
      {
        "q": "Can validators censor the attacker?",
        "a": "Some chains have censorship mechanisms, but they do not reverse past transactions."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-incident-move-remaining-funds-fresh-wallet.html",
        "t": "Where should I move remaining funds after a wallet compromise?",
        "d": "Move the remaining funds to a new wallet created on a different, clean device with a new seed phrase that was never typed into a computer…"
      },
      {
        "h": "/qa/crypto-forensic-address-clustering-common-input.html",
        "t": "What is address clustering and how does it work for crypto tracing?",
        "d": "Address clustering groups blockchain addresses that are likely controlled by the same person or entity. The classic method is common-input…"
      }
    ]
  },
  {
    "slug": "crypto-incident-insurance-crypto-loss",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "Are crypto losses covered by insurance?",
    "shortQ": "Most personal wallet losses from phishing, seed theft or a hack are not covered by consumer insurance, though some custodial exchanges carry insurance for certain cold-storage hacks and some DeFi protocols buy coverage. Review the exchange's terms and any optional insurance product for what is excluded: usually user error, phishing, unauthorized key use and market losses are not covered.",
    "title": "Crypto Loss Insurance: What Is Covered | AutoCat",
    "desc": "Most personal wallet losses from phishing, seed theft or a hack are not covered by consumer insurance, though some custodial exchanges carry insurance for certain cold-storage hacks and some DeFi…",
    "keywords": "crypto incident insurance crypto loss, security · incident & forensics, are crypto losses covered by insurance",
    "lede": "Coverage depends on the policy and who holds the assets, and phishing or key compromise losses are commonly excluded.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Most personal wallet losses from phishing, seed theft or a hack are not covered by consumer insurance, though some custodial exchanges carry insurance for certain cold-storage hacks and some DeFi protocols buy coverage."
      },
      {
        "b": "Most common cause.",
        "t": "The user assumed the exchange's insurance covered a phishing loss and it did not."
      },
      {
        "b": "The fix.",
        "t": "Read the exchange's terms and insurance details before relying on coverage."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Coverage depends on the policy and who holds the assets, and phishing or key compromise losses are commonly excluded."
        ],
        "code": {
          "lines": [
            "// coverage check",
            "custodial exchange policy / DeFi coverage product / travel or home policy riders",
            "// common exclusions: phishing, seed loss, user error, market loss"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user assumed the exchange's insurance covered a phishing loss and it did not.",
          "A DeFi coverage product paid for a smart contract exploit but not for a wallet drain.",
          "The exchange terms excluded losses caused by compromised credentials."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the exchange's terms and insurance details before relying on coverage.",
          "Check exclusions for phishing, key compromise and user error.",
          "For large holdings, consider a dedicated custody or coverage product."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are crypto losses covered by insurance?",
        "a": "Most personal wallet losses from phishing, seed theft or a hack are not covered by consumer insurance, though some custodial exchanges carry insurance for certain cold-storage hacks and some DeFi protocols buy coverage. Review the exchange's terms and any optional insurance product for what is excluded: usually user error, phishing, unauthorized key use and market losses are not covered."
      },
      {
        "q": "Does FDIC or deposit insurance cover crypto?",
        "a": "No, those schemes generally do not cover crypto asset losses."
      },
      {
        "q": "Are DeFi cover products reliable?",
        "a": "They cover specific events and have capacity limits and exclusions."
      },
      {
        "q": "What does insurance usually cover?",
        "a": "Some custodial hacks of cold storage and specific smart contract exploits, depending on the policy."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large movements of stolen funds."
      },
      {
        "h": "/qa/crypto-forensic-exchange-freeze-request-letter.html",
        "t": "How do I write an exchange freeze request for stolen funds?",
        "d": "An exchange freeze request should be short and factual: who you are, the date and time of the theft, the transaction hashes and the deposit…"
      },
      {
        "h": "/qa/crypto-incident-stolen-usdc-circle-freeze.html",
        "t": "How does Circle freeze and return stolen USDC?",
        "d": "Circle can blocklist a USDC address under its contract's admin controls. A theft victim can report the theft with transaction hashes,…"
      }
    ]
  },
  {
    "slug": "crypto-incident-report-stolen-deposit-exchange",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "How do I report a stolen deposit to an exchange like Binance?",
    "shortQ": "Contact the exchange's official support or compliance channel with the transaction hashes, the attacker addresses, amounts, chains and times, and the police report number if you have one, and ask them to flag the deposit address. Use only the exchange's official support page, because scammers pose as exchange recovery agents in messages after a reported loss.",
    "title": "Report Stolen Funds to an Exchange | AutoCat",
    "desc": "Contact the exchange's official support or compliance channel with the transaction hashes, the attacker addresses, amounts, chains and times, and the police report number if you have one, and ask…",
    "keywords": "crypto incident report stolen deposit, security · incident & forensics, how do i report a stolen deposit to an exchange like binance",
    "lede": "Exchanges act on deposits they can see with clear evidence, and official support channels are the only safe place to submit the report.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Contact the exchange's official support or compliance channel with the transaction hashes, the attacker addresses, amounts, chains and times, and the police report number if you have one, and ask them to flag the deposit address."
      },
      {
        "b": "Why it happens.",
        "t": "The exchange flagged the attacker's deposit address after the police report was provided."
      },
      {
        "b": "What to do.",
        "t": "Submit the report through the exchange's official support or compliance page."
      }
    ],
    "blocks": [
      {
        "h": "How the signature or key is used",
        "p": [
          "Exchanges act on deposits they can see with clear evidence, and official support channels are the only safe place to submit the report."
        ],
        "code": {
          "lines": [
            "// report contents",
            "attacker address, tx hashes, chain, amount, time, police ref",
            "// official support form only; never a 'recovery agent' DM"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The exchange flagged the attacker's deposit address after the police report was provided.",
          "The user was contacted by a fake 'Binance recovery' agent and ignored it.",
          "The report lacked on-chain evidence and was returned for more details."
        ]
      },
      {
        "h": "Steps that protect you",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Submit the report through the exchange's official support or compliance page.",
          "Include the police report number and the on-chain evidence.",
          "Ignore unsolicited recovery agents who contact you."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I report a stolen deposit to an exchange like Binance?",
        "a": "Contact the exchange's official support or compliance channel with the transaction hashes, the attacker addresses, amounts, chains and times, and the police report number if you have one, and ask them to flag the deposit address. Use only the exchange's official support page, because scammers pose as exchange recovery agents in messages after a reported loss."
      },
      {
        "q": "Will the exchange return my funds?",
        "a": "If the stolen funds reached the exchange and are frozen with a valid legal request, they may be returned after the process."
      },
      {
        "q": "How long does it take?",
        "a": "There is no fixed time; compliance and law enforcement processes can take months."
      },
      {
        "q": "Is there a fee?",
        "a": "Official exchange support does not charge a recovery fee; anyone asking for one is a scammer."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large movements of stolen funds."
      },
      {
        "h": "/qa/crypto-forensic-dusting-attack-paper-trail.html",
        "t": "What is a dusting attack and how can I trace it?",
        "d": "A dusting attack sends tiny amounts of crypto to many addresses to link them or to make a lookalike address appear in your history. It does…"
      },
      {
        "h": "/qa/crypto-forensic-coin-mixing-legal-risks-victim.html",
        "t": "Can a scam victim use a mixer to recover funds?",
        "d": "No. A victim cannot use a mixer to recover funds, and doing so can be a crime or an obstruction risk. Mixing stolen funds or tainted coins…"
      }
    ]
  },
  {
    "slug": "crypto-incident-txhash-vs-screenshot-evidence",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "Why is a transaction hash better than a screenshot as evidence?",
    "shortQ": "A transaction hash points to the authoritative, immutable record on the blockchain with the sender, recipient, amount and timestamp, while a screenshot can be edited or misread and has no proof. Use both: the hash and explorer link are the evidence the exchange, police and analysts can verify, and the screenshot helps explain the context and the messages you received.",
    "title": "Transaction Hash vs Screenshot as Evidence | AutoCat",
    "desc": "A transaction hash points to the authoritative, immutable record on the blockchain with the sender, recipient, amount and timestamp, while a screenshot can be edited or misread and has no proof.",
    "keywords": "crypto incident txhash vs screenshot, security · incident & forensics, why is a transaction hash better than a screenshot as evidence",
    "lede": "The blockchain is the authoritative ledger, so a hash is verifiable evidence, while screenshots are context that can be fabricated.",
    "short": [
      {
        "b": "In short.",
        "t": "A transaction hash points to the authoritative, immutable record on the blockchain with the sender, recipient, amount and timestamp, while a screenshot can be edited or misread and has no proof."
      },
      {
        "b": "Usual trigger.",
        "t": "The exchange asked for the transaction hash and the account list, not screenshots alone."
      },
      {
        "b": "How to resolve it.",
        "t": "Provide the transaction hash, chain and explorer link as primary evidence."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The blockchain is the authoritative ledger, so a hash is verifiable evidence, while screenshots are context that can be fabricated."
        ],
        "code": {
          "lines": [
            "evidence = tx hash + chain + explorer link",
            "screenshot = context (prompts, chat)",
            "// send both; hash is what investigators verify"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The exchange asked for the transaction hash and the account list, not screenshots alone.",
          "The screenshot showed the malicious prompt that explained the approval.",
          "The victim gave only a screenshot and the investigator could not find the transaction."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Provide the transaction hash, chain and explorer link as primary evidence.",
          "Attach screenshots of the site, prompt and chat as context.",
          "Keep the full timeline with times in UTC."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is a transaction hash better than a screenshot as evidence?",
        "a": "A transaction hash points to the authoritative, immutable record on the blockchain with the sender, recipient, amount and timestamp, while a screenshot can be edited or misread and has no proof. Use both: the hash and explorer link are the evidence the exchange, police and analysts can verify, and the screenshot helps explain the context and the messages you received."
      },
      {
        "q": "Can a screenshot be forged?",
        "a": "Yes, it can be edited, so investigators rely on the on-chain record."
      },
      {
        "q": "What if the transaction is on an L2?",
        "a": "Give the L2 explorer link and the hash; the L1 settlement can also be referenced."
      },
      {
        "q": "Do I need the block number?",
        "a": "The hash is enough to look it up, and the block number helps confirm the timestamp."
      }
    ],
    "links": [
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What it means when an approval or authority is set to none."
      },
      {
        "h": "/qa/crypto-recovery-seed-checksum-verify-word.html",
        "t": "How do I verify a seed phrase checksum is valid?",
        "d": "A BIP-39 seed phrase includes a checksum: the last word's some bits (4 bits for 12 words, 8 bits for 24 words) are derived from the SHA-256…"
      },
      {
        "h": "/qa/crypto-incident-move-remaining-funds-fresh-wallet.html",
        "t": "Where should I move remaining funds after a wallet compromise?",
        "d": "Move the remaining funds to a new wallet created on a different, clean device with a new seed phrase that was never typed into a computer…"
      }
    ]
  },
  {
    "slug": "crypto-incident-sequencer-censor-attacker",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Security · Incident & Forensics",
    "question": "Can an L2 sequencer censor an attacker's transaction?",
    "shortQ": "An L2 sequencer can refuse to include a specific transaction for a time, and some chains have used this to delay an attacker's withdrawal, but users can usually force inclusion through the L1 bridge's forced transaction path, so the effect is limited to a delay. It is not a practical recovery tool for a stolen-wallet drain, where funds leave through cross-chain bridges and exchanges instead.",
    "title": "L2 Sequencer Censorship and Stolen Funds | AutoCat",
    "desc": "An L2 sequencer can refuse to include a specific transaction for a time, and some chains have used this to delay an attacker's withdrawal, but users can usually force inclusion through the L1…",
    "keywords": "crypto incident sequencer censor attacker, security · incident & forensics, can an l2 sequencer censor an attacker's transaction",
    "lede": "Censorship at the sequencer is temporary because the L1 escape hatch lets users submit transactions directly, so it can only slow an attacker, not stop them.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An L2 sequencer can refuse to include a specific transaction for a time, and some chains have used this to delay an attacker's withdrawal, but users can usually force inclusion through the L1 bridge's forced transaction path, so the effect is limited to a delay."
      },
      {
        "b": "Common trigger.",
        "t": "The project asked the sequencer to delay the attacker's withdrawal and the attacker forced it via L1."
      },
      {
        "b": "What fixes it.",
        "t": "Do not rely on sequencer censorship to recover funds."
      }
    ],
    "blocks": [
      {
        "h": "What the wallet or tool checks",
        "p": [
          "Censorship at the sequencer is temporary because the L1 escape hatch lets users submit transactions directly, so it can only slow an attacker, not stop them."
        ],
        "code": {
          "lines": [
            "// force inclusion",
            "L1 -> deposit/forced tx to L2 (delayed but permissionless)",
            "// sequencer can delay, not permanently block"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The project asked the sequencer to delay the attacker's withdrawal and the attacker forced it via L1.",
          "The attacker bridged the funds to another chain and the censorship was irrelevant.",
          "The forced inclusion transaction took longer but was eventually processed."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Do not rely on sequencer censorship to recover funds.",
          "Focus on exchange flags, bridges and stablecoin issuers for intervention.",
          "Understand the L1 forced-inclusion path exists to prevent permanent censorship."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an L2 sequencer censor an attacker's transaction?",
        "a": "An L2 sequencer can refuse to include a specific transaction for a time, and some chains have used this to delay an attacker's withdrawal, but users can usually force inclusion through the L1 bridge's forced transaction path, so the effect is limited to a delay. It is not a practical recovery tool for a stolen-wallet drain, where funds leave through cross-chain bridges and exchanges instead."
      },
      {
        "q": "Can the sequencer stop an attacker forever?",
        "a": "No, the forced inclusion path through the L1 bridge prevents permanent exclusion."
      },
      {
        "q": "Who controls the sequencer?",
        "a": "The L2 operator runs the sequencer; on many chains it is a centralized component."
      },
      {
        "q": "Would a sequencer even help?",
        "a": "It is a temporary delay at best and may not be used for individual theft cases."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large movements of stolen funds."
      },
      {
        "h": "/qa/crypto-forensic-honeypot-token-deployer-wallet.html",
        "t": "How do I find the deployer of a honeypot token?",
        "d": "Open the token's creation transaction on the explorer to see the deployer address, then compare it with the mint authority, the freeze…"
      },
      {
        "h": "/qa/crypto-incident-notify-exchange-stolen-deposit.html",
        "t": "How do I tell an exchange that a deposit came from stolen funds?",
        "d": "Contact the exchange's compliance or fraud team through its official form and give the deposit transaction hash, the receiving address, the…"
      }
    ]
  }
];
